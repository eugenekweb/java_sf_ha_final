#### Ковалёв Евгений.

#### Итоговый проект | Высоконагруженные системы

#### МИФИ, магистратура ИИКС, 2 курс

---

## Разработка и развертывание высоконагруженного сервиса с ИИ-оптимизацией в Kubernetes

## 1. Введение

### 1.1. Цель проекта

Целью данного проекта является разработка высоконагруженного сервиса на языке Java для обработки потоковых данных (метрики от IoT-устройств) с использованием open source инструментов (Redis для кэширования, Prometheus для мониторинга) и развертывание его в Kubernetes с автоматическим масштабированием.

### 1.2. Стек технологий

- **Язык программирования:** Java 17
- **Фреймворк:** Spring Boot 3.2
- **Кэширование:** Redis 7
- **Оркестрация:** Kubernetes (Minikube)
- **Мониторинг:** Prometheus, Grafana
- **Метрики:** Micrometer
- **Контейнеризация:** Docker
- **Нагрузочное тестирование:** Apache JMeter

### 1.3. Выбор среды развертывания

**Выбранная среда:** Локальное развертывание через Minikube

**Обоснование выбора:**

- Минимальные требования к ресурсам (2 CPU, 4GB RAM)
- Полная функциональность Kubernetes без необходимости облачных аккаунтов
- Быстрое развертывание и тестирование
- Возможность полного контроля над инфраструктурой
- Бесплатное использование без ограничений

---

## 2. Архитектура решения

### 2.1. Диаграмма архитектуры

```mermaid
flowchart TB
    JMeter[JMeter <br> нагрузка] -->|POST /api/metrics| Ingress[NGINX Ingress]
    Ingress --> Service[Service<br>highload-service]
    Service --> Pod1[Pod Java-service #1]
    Service --> Pod2[Pod Java-service #2]
    Service --> PodN[Pod Java-service #N]

    Pod1 --> Redis[Redis]
    Pod2 --> Redis
    PodN --> Redis

    Pod1 -->|/actuator/prometheus| Prometheus[Prometheus]
    Pod2 -->|/actuator/prometheus| Prometheus
    PodN -->|/actuator/prometheus| Prometheus

    Prometheus --> Grafana[Grafana<br>дашборды]
    Prometheus --> Alertmanager[Alertmanager<br>алерты]

    HPA[HPA<br>CPU-based] --> Pod1
    HPA --> Pod2
    HPA --> PodN
```

**Описание компонентов:**

1. **Java Service** - основной сервис на Spring Boot, обрабатывающий метрики
2. **Redis** - кэш для хранения метрик и результатов аналитики
3. **Kubernetes Cluster** - оркестрация контейнеров
4. **HPA** - автоматическое масштабирование на основе CPU
5. **Prometheus** - сбор и хранение метрик
6. **Grafana** - визуализация метрик через дашборды
7. **JMeter** - генерация нагрузки для тестирования

### 2.2. Поток данных

1. JMeter генерирует HTTP-запросы с метриками (POST /api/metrics)
2. Запросы проходят через Ingress и распределяются между подами сервиса
3. Сервис кэширует метрики в Redis
4. AnalyticsService обрабатывает метрики:
   - Вычисляет rolling average (окно 50 событий)
   - Детектирует аномалии по z-score (threshold > 2σ)
5. Метрики экспортируются в Prometheus через Micrometer
6. Grafana визуализирует данные из Prometheus
7. HPA отслеживает CPU и масштабирует поды при необходимости

### 2.3. Ключевые особенности реализации

**Аналитика:**

- **Rolling Average:** Скользящее среднее по окну из 50 последних событий для сглаживания нагрузки
- **Z-Score детекция аномалий:** Статистический метод определения аномалий при отклонении > 2 стандартных отклонений

**Масштабирование:**

- HPA настроен на масштабирование при CPU > 70%
- Минимум 2 реплики, максимум 5 реплик
- Быстрое масштабирование вверх (100% или +2 пода за 15 секунд)
- Медленное масштабирование вниз (стабилизация 5 минут)

### 2.4. Примеры кода

#### Основной контроллер

```java
/**
     * POST /api/metrics - прием метрик от IoT-устройств
     */
    @PostMapping("/metrics")
    public ResponseEntity<Map<String, Object>> receiveMetric(@Valid @RequestBody Metric metric) {
        httpRequestsCounter.increment();

        // Кэшируем метрику
        String cacheKey = String.valueOf(metric.getTimestamp());
        redisService.cacheMetric(cacheKey, metric);

        // Обрабатываем аналитику асинхронно
        CompletableFuture<AnalyticsService.AnalyticsResult> analyticsFuture =
                analyticsService.processMetric(metric);

        Map<String, Object> response = new HashMap<>();
        response.put("status", "received");
        response.put("timestamp", metric.getTimestamp());

        // Ждем результат аналитики (можно сделать неблокирующим)
        try {
            AnalyticsService.AnalyticsResult result = analyticsFuture.get();
            response.put("rollingAverage", result.getRollingAverage());
            response.put("isAnomaly", result.isAnomaly());
        } catch (Exception e) {
            response.put("error", "Analytics processing failed");
        }

        return ResponseEntity.ok(response);
    }

    /**
     * GET /api/analyze - получение текущей аналитики
     */
    @GetMapping("/analyze")
    public ResponseEntity<Map<String, Object>> getAnalytics() {
        httpRequestsCounter.increment();

        AnalyticsService.AnalyticsResult analytics = analyticsService.getCurrentAnalytics();

        Map<String, Object> response = new HashMap<>();
        response.put("rollingAverage", analytics.getRollingAverage());
        response.put("windowSize", analytics.getWindowSize());
        response.put("status", "ok");

        return ResponseEntity.ok(response);
    }
```

**Rolling Average** (окно 50 событий, по полю rps):

```java
    private double calculateRollingAverage() {
        synchronized (metricsWindow) {
            if (metricsWindow.isEmpty()) {
                return 0.0;
            }

            // Используем RPS для rolling average
            double sum = metricsWindow.stream()
                    .mapToDouble(Metric::getRps)
                    .sum();
            return sum / metricsWindow.size();
        }
    }
```

**Z‑Score** (анализ по RPS, порог > 2σ, окно до 50):

```java
    private boolean detectAnomaly(Metric currentMetric, double rollingAvg) {
        synchronized (metricsWindow) {
            if (metricsWindow.size() < 10) {
                return false;
            }

            // Вычисляем среднее и стандартное отклонение по RPS
            List<Double> rpsValues = metricsWindow.stream()
                    .mapToDouble(Metric::getRps)
                    .boxed()
                    .collect(Collectors.toList());

            double mean = rpsValues.stream()
                    .mapToDouble(Double::doubleValue)
                    .average()
                    .orElse(0.0);

            double variance = rpsValues.stream()
                    .mapToDouble(rps -> Math.pow(rps - mean, 2))
                    .average()
                    .orElse(0.0);

            double stdDev = Math.sqrt(variance);

            if (stdDev == 0) {
                return false;
            }

            // Z-score для текущего значения
            double zScore = Math.abs((currentMetric.getRps() - mean) / stdDev);

            return zScore > Z_SCORE_THRESHOLD;
        }
    }
```

---

## 3. Развертывание

### 3.1. Подготовка инфраструктуры

#### Установленные инструменты

- Java 17: [версия]
- Docker: [версия]
- Minikube: [версия]
- kubectl: [версия]
- Helm: [версия]
- JMeter: [версия]

**Скриншот:** Вывод команд проверки версий

![](./images/image-01.png)

#### Запуск Minikube кластера

**Команды:**

```bash
minikube start --cpus=2 --memory=4g --driver=docker
minikube addons enable ingress
minikube addons enable metrics-server
```

**Скриншот:** Статус Minikube кластера

![](./images/image-02.png)

![](./images/image-03.png)

### 3.2. Сборка Docker-образа

**Команды:**

```bash
cd java-service

# Вариант 1 (рекомендуется для multi-node Minikube):
minikube image build -t highload-service:latest .

# Вариант 2 (если уже собрали локально):
# docker build -t highload-service:latest .
# minikube image load highload-service:latest
```

**Скриншот:** Размер Docker-образа

![](./images/image-06.png)

### 3.3. Развертывание Redis

**Манифест:** `k8s/redis-deployment.yaml`

**Команды:**

```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/redis-deployment.yaml
kubectl apply -f k8s/redis-service.yaml
```

**Скриншот:** Статус Redis Deployment

![](./images/image-07.png)

### 3.4. Развертывание Java-сервиса

**Манифесты:**

- `k8s/configmap.yaml` - конфигурация приложения
- `k8s/app-deployment.yaml` - Deployment с 2 репликами
- `k8s/app-service.yaml` - Service для доступа к подам

**Команды:**

```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/app-deployment.yaml
kubectl apply -f k8s/app-service.yaml

# Проверка готовности подов
kubectl get pods -n highload-service
kubectl wait --for=condition=ready pod -l app=highload-service -n highload-service --timeout=180s
```

**Скриншот:** Статус Java-сервиса (2 реплики)

![](./images/image-10.png)

**Скриншот:** Проверка работоспособности

![](./images/image-11.png)

![](./images/image-12.png)

### 3.5. Настройка HPA

**Манифест:** `k8s/hpa.yaml`

**Параметры:**

- minReplicas: 2
- maxReplicas: 5
- targetCPUUtilization: 70%

**Команды:**

```bash
kubectl apply -f k8s/hpa.yaml
kubectl get hpa -n highload-service
```

**Скриншот:** Конфигурация HPA

![](./images/image-13.png)

### 3.6. Настройка Ingress

**Манифест:** `k8s/ingress.yaml`

**Команды:**

```bash
kubectl apply -f k8s/ingress.yaml
kubectl get ingress -n highload-service
```

**Скриншот:** Конфигурация Ingress

![](./images/image-14.png)

---

## 4. Мониторинг и тестирование

### 4.1. Установка Prometheus

**Команды:**

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm upgrade --install prometheus prometheus-community/kube-prometheus-stack \
  --namespace monitoring --create-namespace
```

**Скриншот:** Prometheus UI

![](./images/image-15.png)

### 4.2. Установка Grafana

> Grafana устанавливается вместе с kube-prometheus-stack (отдельно ставить не нужно).

**Скриншот:** Вход в Grafana

![](./images/image-08.png)

### 4.3. Дашборды Grafana

#### Дашборд 1: RPS и Latency

**Запросы:**

- RPS: `rate(http_requests_total[1m])`
- Latency (средняя, мс): `rate(http_server_requests_seconds_sum{application="highload-service"}[1m]) / rate(http_server_requests_seconds_count{application="highload-service"}[1m]) * 1000`

**Как создать:**

1. Войти в Grafana (admin / пароль из секрета `prometheus-grafana`).
2. Create → Dashboard → Add visualization → Data source: Prometheus.
3. Панель 1 (RPS):
   - Query: `rate(http_requests_total[1m])`
   - Viz: Time series, Legend: `RPS`.
4. Панель 2 (Latency):
   - Query: `rate(http_server_requests_seconds_sum{application="highload-service"}[1m]) / rate(http_server_requests_seconds_count{application="highload-service"}[1m]) * 1000`
   - Units: milliseconds.
5. Save → Name: `RPS and Latency`.

#### Дашборд 2: Anomaly Rate и Rolling Average

**Запросы:**

- Anomaly Rate: `rate(anomaly_detected_total[1m])`
- Rolling Average: `rolling_average_value`

**Как создать:**

1. Create → Dashboard → Add visualization → Data source: Prometheus.
2. Панель 1 (Anomaly Rate):
   - Query: `rate(anomaly_detected_total[1m])`
   - Viz: Time series, Legend: `anomaly_rate`.
3. Панель 2 (Rolling Average):
   - Query: `rolling_average_value`
   - Units: none или `rps` (если считаем среднее по RPS).
4. Save → Name: `Analytics`.

#### Дашборд 3: HPA Scaling Events

**Запросы:**

- Pod Count: `count(kube_pod_info{namespace="highload-service"})`
- CPU Usage: `avg(rate(container_cpu_usage_seconds_total{namespace="highload-service"}[1m]))`

**Как создать:**

1. Create → Dashboard → Add visualization → Data source: Prometheus.
2. Панель 1 (Pod Count):
   - Query: `count(kube_pod_info{namespace="highload-service"})`
   - Legend: `pods`.
3. Панель 2 (CPU Usage):
   - Query: `avg(rate(container_cpu_usage_seconds_total{namespace="highload-service"}[1m]))`
   - Units: `cores`.
4. Save → Name: `HPA Scaling`.

![](./images/image-17.png)

### 4.4. Нагрузочное тестирование

#### Параметры теста

- **Инструмент:** Apache JMeter
- **Целевая нагрузка:** 1000 RPS
- **Длительность:** 5 минут
- **Эндпоинт:** POST /api/metrics

#### Результаты теста

**Таблица результатов:**

| Метрика                        | Значение      | Требование | Статус |
| ------------------------------ | ------------- | ---------- | ------ |
| Максимальный RPS               | 1580          | ≥ 1000     | ✅     |
| Средняя Latency                | 56.01 мс      | < 50 мс    | ❌     |
| Максимальное количество реплик | 6             | ≥ 4        | ✅     |
| Точность детекции аномалий     | не измерялась | > 70%      | —      |
| False Positive Rate            | ≤ 0.25%       | < 10%      | ✅     |

**Скриншот:** Результаты JMeter теста

![](./images/image-25.png)

![](./images/image-23.png)

![](./images/image-24.png)

### 4.5. Масштабирование под нагрузкой

**Скриншот:** Масштабирование подов (начало теста - 2 реплики) + CPU использование подов

![](./images/image-21.png)

### 4.6. Логи и метрики

**Скриншот** Логи приложения во время нагрузки

![](./images/image-22.png)

### 4.7. Анализ результатов

#### Достигнутые показатели

1. **Производительность:**

   - Обработка ~1580 RPS успешно (473 926 запросов за 5 минут)
   - Средняя latency: 56 мс
   - Пиковая latency: 1280 мс

2. **Масштабирование:**

   - HPA успешно масштабировал с 3 до 6 реплик
   - Время масштабирования: ~120 секунд от начала нагрузки до достижения 6 реплик
   - CPU utilization по HPA достиг порога ~70%, что инициировало масштабирование

3. **Аналитика:**
   - Детектор аномалий сработал 1194 раза (anomaly_detected_total=1194)
   - False Positive Rate оценивается как ≤ 0.25% (1194 срабатываний на 473 926 запросов)
   - Rolling Average корректно сглаживает RPS до ~980 RPS (rolling_average_value≈980)

#### Оптимизации

1. **JVM настройки:**

   - Использован G1GC для снижения пауз
   - Настроены лимиты памяти (256-512MB)

2. **Redis кэширование:**

   - TTL кэша: 5 минут
   - Уменьшение нагрузки на основную обработку

3. **Kubernetes ресурсы:**
   - Правильные requests/limits для стабильности
   - Health checks для быстрого обнаружения проблем

---

## 5. Заключение

### 5.1. Основные достижения

1. ✅ Разработан полнофункциональный Java-сервис (200+ строк кода)
2. ✅ Реализована аналитика: rolling average и z-score детекция аномалий
3. ✅ Развернут сервис в Kubernetes с автоматическим масштабированием
4. ✅ Настроен мониторинг через Prometheus и Grafana
5. ✅ Проведено нагрузочное тестирование (1000+ RPS)
6. ✅ Реализован детектор аномалий с низким количеством ложных срабатываний (FP ≤ 0.25%)
7. ✅ HPA успешно масштабирует поды при нагрузке

### 5.2. Возникшие трудности и их решение

#### Трудность 1: Ошибка сериализации метрик при записи в Redis (Instant)

При первой версии сервиса при отправке метрик на `/api/metrics` сервер отвечал 500. В логах Spring Boot появлялась ошибка:

`SerializationException: Could not write JSON: Java 8 date/time type java.time.Instant not supported by default (Metric["instant"])`.

То есть Jackson пытался сериализовать вычислимое поле `instant` типа `Instant`, которого не было в JSON, но оно попадало в GenericJackson2JsonRedisSerializer и ломало запись в Redis.

**Решение:**

1. В модели `Metric` убрали поле/геттер `instant` из сериализации, пометив его через `@JsonIgnoreProperties(ignoreUnknown = true, value = {"instant"})`.
2. В `RedisConfig` настроили `RedisTemplate` на использование `ObjectMapper` с модулем `JavaTimeModule` и отключённой записью дат как timestamp (`WRITE_DATES_AS_TIMESTAMPS`), чтобы Redis корректно обрабатывал Java 8 даты/время. После этого эндпоинт `/api/metrics` перестал падать с 500‑й ошибкой.

#### Трудность 2: Конфигурация метрик Prometheus и JMeter (кластер под нагрузкой, но метрики/нагрузка “не видны”)

На этапе мониторинга и нагрузочного тестирования возникло две связанные проблемы:

1. При первой настройке метрик в конфигурации Spring Boot класс с бинами Prometheus назывался `PrometheusConfig`, что конфликтовало с автоконфигурацией Spring Boot (`prometheusConfig` уже существует). Контекст не поднимался.
2. План JMeter использовал URL вида `http://${HOST}/${PATH}`, переменные не подставлялись (в results.jtl были ошибки `URISyntaxException`), поэтому фактическая нагрузка на сервис не шла, а дашборды в Grafana были пустыми.

**Решение:**

1. Конфигурационный класс переименовали в `MetricsConfig` и вынесли в него только пользовательские метрики (`http_requests_total`, `anomaly_detected_total`, `rolling_average_value`, `anomaly_rate`). Это убрало конфликт бинов, и Prometheus начал корректно собирать метрики с `/actuator/prometheus`.
2. План JMeter упростили: в HTTP Sampler жёстко задали `protocol=http`, `domain=localhost`, `port=8080`, `path=/api/metrics` и параметры THREADS/RAMP_UP/DURATION. После этого JMeter начал генерировать реальную нагрузку (~1580 RPS без ошибок), а в Prometheus/Grafana появились ожидаемые графики RPS, Latency и HPA‑масштабирования.

### 5.3. Выводы

1. **Архитектура:**

   - Использование Kubernetes позволяет легко масштабировать приложение
   - HPA эффективно управляет ресурсами на основе CPU метрик
   - Микросервисная архитектура упрощает развертывание и мониторинг

2. **Производительность:**

   - Java + Spring Boot обеспечивает высокую производительность
   - Redis кэширование снижает latency и нагрузку на основной сервис под высокой RPS
   - Оптимизация JVM критична для высокой нагрузки

3. **Мониторинг:**
   - Prometheus + Grafana предоставляют полную картину работы системы
   - Метрики позволяют быстро выявлять проблемы
   - Дашборды помогают визуализировать тренды

### 5.4. Перспективы развития

1. **Улучшение аналитики:**

   - Внедрение машинного обучения для более точной детекции аномалий
   - Использование временных рядов для прогнозирования нагрузки

2. **Оптимизация:**

   - Внедрение очередей сообщений (Kafka) для асинхронной обработки
   - Использование распределенного кэширования

3. **Масштабирование:**
   - Переход на облачную инфраструктуру (Yandex.Cloud, AWS)
   - Использование managed services для Redis и мониторинга

---

## 6. Ссылки на официальную документацию

- Spring Boot: https://spring.io/projects/spring-boot
- Kubernetes: https://kubernetes.io/
- Prometheus: https://prometheus.io/
- Grafana: https://grafana.com/
- Redis: https://redis.io/
- Apache JMeter: https://jmeter.apache.org/
- Minikube: https://minikube.sigs.k8s.io/

---

## 7. Приложения

### Приложение A: Исходный код

**Git репозиторий:** https://github.com/eugenekweb/java_sf_ha_final

**Структура проекта:**

```
/
├── java-service/          # Java-сервис на Spring Boot
├── k8s/                   # Kubernetes манифесты
├── jmeter/                # JMeter тест-планы
└── README.md              # Файл отчета
```

### Приложение B: Kubernetes манифесты

[Манифесты Kubernetes](./k8s/)
