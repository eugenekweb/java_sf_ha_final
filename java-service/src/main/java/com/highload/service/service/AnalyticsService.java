package com.highload.service.service;

import com.highload.service.model.Metric;
import io.micrometer.core.instrument.Counter;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {
    private static final int WINDOW_SIZE = 50;
    private static final double Z_SCORE_THRESHOLD = 2.0;

    private final List<Metric> metricsWindow = new CopyOnWriteArrayList<>();
    private final ExecutorService executorService = Executors.newFixedThreadPool(4);
    private final Counter anomalyCounter;
    private final AtomicLong rollingAverageValue;
    private final AtomicInteger anomalyRate;
    private final AtomicInteger anomaliesLastMinute = new AtomicInteger(0);

    public AnalyticsService(
            @Qualifier("anomalyDetectedTotal") Counter anomalyCounter,
            @Qualifier("rollingAverageValue") AtomicLong rollingAverageValue,
            @Qualifier("anomalyRate") AtomicInteger anomalyRate) {
        this.anomalyCounter = anomalyCounter;
        this.rollingAverageValue = rollingAverageValue;
        this.anomalyRate = anomalyRate;
        
        // Периодический сброс счетчика аномалий за минуту
        ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(1);
        scheduler.scheduleAtFixedRate(() -> {
            int current = anomaliesLastMinute.getAndSet(0);
            anomalyRate.set(current);
        }, 60, 60, TimeUnit.SECONDS);
    }

    /**
     * Добавляет метрику и вычисляет аналитику асинхронно
     */
    public CompletableFuture<AnalyticsResult> processMetric(Metric metric) {
        return CompletableFuture.supplyAsync(() -> {
            synchronized (metricsWindow) {
                metricsWindow.add(metric);
                if (metricsWindow.size() > WINDOW_SIZE) {
                    metricsWindow.remove(0);
                }
            }

            double rollingAvg = calculateRollingAverage();
            boolean isAnomaly = detectAnomaly(metric, rollingAvg);

            if (isAnomaly) {
                anomalyCounter.increment();
                anomaliesLastMinute.incrementAndGet();
            }

            rollingAverageValue.set((long) rollingAvg);

            return new AnalyticsResult(rollingAvg, isAnomaly, metricsWindow.size());
        }, executorService);
    }

    /**
     * Вычисляет rolling average по окну из 50 последних событий
     */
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

    /**
     * Детекция аномалий по z-score (threshold > 2σ)
     */
    private boolean detectAnomaly(Metric currentMetric, double rollingAvg) {
        synchronized (metricsWindow) {
            if (metricsWindow.size() < 10) {
                return false; // Недостаточно данных для статистики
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

    /**
     * Получить текущую аналитику
     */
    public AnalyticsResult getCurrentAnalytics() {
        synchronized (metricsWindow) {
            double rollingAvg = calculateRollingAverage();
            return new AnalyticsResult(
                    rollingAvg,
                    false, // Для общего запроса не определяем аномалию
                    metricsWindow.size()
            );
        }
    }

    /**
     * Результат аналитики
     */
    public static class AnalyticsResult {
        private final double rollingAverage;
        private final boolean isAnomaly;
        private final int windowSize;

        public AnalyticsResult(double rollingAverage, boolean isAnomaly, int windowSize) {
            this.rollingAverage = rollingAverage;
            this.isAnomaly = isAnomaly;
            this.windowSize = windowSize;
        }

        public double getRollingAverage() {
            return rollingAverage;
        }

        public boolean isAnomaly() {
            return isAnomaly;
        }

        public int getWindowSize() {
            return windowSize;
        }
    }
}

