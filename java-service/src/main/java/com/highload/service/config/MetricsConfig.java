package com.highload.service.config;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.Gauge;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.beans.factory.annotation.Qualifier;

import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

@Configuration
public class MetricsConfig {

    @Bean(name = "httpRequestsTotal")
    public Counter httpRequestsTotal(MeterRegistry registry) {
        return Counter.builder("http_requests_total")
                .description("Total number of HTTP requests")
                .register(registry);
    }

    @Bean(name = "anomalyDetectedTotal")
    public Counter anomalyDetectedTotal(MeterRegistry registry) {
        return Counter.builder("anomaly_detected_total")
                .description("Total number of detected anomalies")
                .register(registry);
    }

    @Bean(name = "rollingAverageValue")
    public AtomicLong rollingAverageValue() {
        return new AtomicLong(0);
    }

    @Bean
    public Gauge rollingAverageGauge(MeterRegistry registry,
                                     @Qualifier("rollingAverageValue") AtomicLong rollingAverageValue) {
        return Gauge.builder("rolling_average_value", rollingAverageValue, AtomicLong::doubleValue)
                .description("Current rolling average value")
                .register(registry);
    }

    @Bean(name = "anomalyRate")
    public AtomicInteger anomalyRate() {
        return new AtomicInteger(0);
    }

    @Bean
    public Gauge anomalyRateGauge(MeterRegistry registry,
                                  @Qualifier("anomalyRate") AtomicInteger anomalyRate) {
        return Gauge.builder("anomaly_rate", anomalyRate, AtomicInteger::doubleValue)
                .description("Current anomaly rate per minute")
                .register(registry);
    }
}

