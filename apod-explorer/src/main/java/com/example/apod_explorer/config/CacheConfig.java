package com.example.apod_explorer.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.concurrent.TimeUnit;

@Configuration
@EnableCaching
public class CacheConfig {

    @Value("${cache.expiry.minutes:60}")
    private int cacheExpiryMinutes;

    @Value("${cache.max.size:100}")
    private int cacheMaxSize;

    @Bean
    public CacheManager cacheManager() {
        CaffeineCacheManager cacheManager = new CaffeineCacheManager("apod");
        cacheManager.setCaffeine(Caffeine.newBuilder()
                .expireAfterWrite(cacheExpiryMinutes, TimeUnit.MINUTES)
                .maximumSize(cacheMaxSize)
                .recordStats());
        return cacheManager;
    }
}