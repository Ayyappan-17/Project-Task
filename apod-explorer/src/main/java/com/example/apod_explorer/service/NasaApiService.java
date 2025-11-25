package com.example.apod_explorer.service;

import com.example.apod_explorer.model.ApodResponse;  // ✅ Correct
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
public class NasaApiService {

    @Value("${nasa.api.base-url}")
    private String baseUrl;

    @Value("${nasa.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate;

    public NasaApiService() {
        this.restTemplate = new RestTemplate();
    }

    /**
     * Get APOD for today
     */
    @Cacheable(value = "apod", key = "'today'")
    public ApodResponse getApodToday() {
        String url = buildUrl(null);
        return restTemplate.getForObject(url, ApodResponse.class);
    }

    /**
     * Get APOD for a specific date
     */
    @Cacheable(value = "apod", key = "#date")
    public ApodResponse getApodByDate(String date) {
        validateDate(date);
        String url = buildUrl(date);
        return restTemplate.getForObject(url, ApodResponse.class);
    }

    /**
     * Get APOD for a date range
     */
    @Cacheable(value = "apod", key = "'range-' + #startDate + '-' + #endDate")
    public ApodResponse[] getApodByDateRange(String startDate, String endDate) {
        validateDate(startDate);
        validateDate(endDate);

        String url = UriComponentsBuilder.fromHttpUrl(baseUrl)
                .queryParam("api_key", apiKey)
                .queryParam("start_date", startDate)
                .queryParam("end_date", endDate)
                .toUriString();

        return restTemplate.getForObject(url, ApodResponse[].class);
    }

    /**
     * Build URL with optional date parameter
     */
    private String buildUrl(String date) {
        UriComponentsBuilder builder = UriComponentsBuilder.fromHttpUrl(baseUrl)
                .queryParam("api_key", apiKey);

        if (date != null && !date.isEmpty()) {
            builder.queryParam("date", date);
        }

        return builder.toUriString();
    }

    /**
     * Validate date format (YYYY-MM-DD)
     */
    private void validateDate(String date) {
        try {
            LocalDate.parse(date, DateTimeFormatter.ISO_LOCAL_DATE);
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid date format. Use YYYY-MM-DD");
        }
    }
}