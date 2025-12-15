package com.highload.service.controller;

import com.highload.service.model.Metric;
import com.highload.service.service.AnalyticsService;
import com.highload.service.service.RedisService;
import io.micrometer.core.instrument.Counter;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.CompletableFuture;

@RestController
@RequestMapping("/api")
public class MetricsController {
    private final AnalyticsService analyticsService;
    private final RedisService redisService;
    private final Counter httpRequestsCounter;

    public MetricsController(
            AnalyticsService analyticsService,
            RedisService redisService,
            @Qualifier("httpRequestsTotal") Counter httpRequestsCounter) {
        this.analyticsService = analyticsService;
        this.redisService = redisService;
        this.httpRequestsCounter = httpRequestsCounter;
    }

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

    /**
     * GET /actuator/metrics - Prometheus метрики (доступны через Spring Actuator)
     * Этот эндпоинт уже настроен в application.yml
     */
}

