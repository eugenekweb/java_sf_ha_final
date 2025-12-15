package com.highload.service.service;

import com.highload.service.model.Metric;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
public class RedisService {
    private static final String METRIC_KEY_PREFIX = "metric:";
    private static final long CACHE_TTL_SECONDS = 300; // 5 минут

    private static final Logger log = LoggerFactory.getLogger(RedisService.class);

    private final RedisTemplate<String, Object> redisTemplate;

    public RedisService(RedisTemplate<String, Object> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    public void cacheMetric(String key, Metric metric) {
        String fullKey = METRIC_KEY_PREFIX + key;
        try {
            redisTemplate.opsForValue().set(fullKey, metric, CACHE_TTL_SECONDS, TimeUnit.SECONDS);
        } catch (DataAccessException e) {
            log.warn("Redis unavailable, skip cacheMetric key={}", fullKey);
        }
    }

    public Metric getCachedMetric(String key) {
        String fullKey = METRIC_KEY_PREFIX + key;
        try {
            Object value = redisTemplate.opsForValue().get(fullKey);
            if (value instanceof Metric) {
                return (Metric) value;
            }
        } catch (DataAccessException e) {
            log.warn("Redis unavailable, skip getCachedMetric key={}", fullKey);
        }
        return null;
    }

    public void cacheAnalytics(String key, Object analytics) {
        String fullKey = "analytics:" + key;
        try {
            redisTemplate.opsForValue().set(fullKey, analytics, CACHE_TTL_SECONDS, TimeUnit.SECONDS);
        } catch (DataAccessException e) {
            log.warn("Redis unavailable, skip cacheAnalytics key={}", fullKey);
        }
    }

    public Object getCachedAnalytics(String key) {
        String fullKey = "analytics:" + key;
        try {
            return redisTemplate.opsForValue().get(fullKey);
        } catch (DataAccessException e) {
            log.warn("Redis unavailable, skip getCachedAnalytics key={}", fullKey);
            return null;
        }
    }
}

