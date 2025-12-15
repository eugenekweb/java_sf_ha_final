# Multi-stage build для уменьшения размера образа
FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

# Копируем pom.xml и загружаем зависимости (кэширование слоя)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Копируем исходный код и собираем приложение
COPY src ./src
RUN mvn clean package -DskipTests

# Финальный образ (легкий alpine)
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

# Устанавливаем wget для health check
RUN apk add --no-cache wget

# Создаем непривилегированного пользователя
RUN addgroup -S appuser && adduser -S -G appuser appuser

# Копируем JAR из stage сборки
COPY --from=build /app/target/*.jar app.jar

# Оптимизация JVM для высокой нагрузки
ENV JAVA_OPTS="-Xms256m -Xmx512m -XX:+UseG1GC -XX:MaxGCPauseMillis=200 -XX:+UseContainerSupport"

# Меняем владельца файлов
RUN chown -R appuser:appuser /app

USER appuser

EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:8080/actuator/health || exit 1

ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]

