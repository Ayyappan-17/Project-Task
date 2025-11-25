package com.example.apod_explorer.controller;

import com.example.apod_explorer.model.ApodResponse;
import com.example.apod_explorer.model.ApiError;
import com.example.apod_explorer.service.NasaApiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;

@RestController
@RequestMapping("/api/apod")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5500", "http://127.0.0.1:5500"})
public class ApodController {

    private final NasaApiService nasaApiService;

    @Autowired
    public ApodController(NasaApiService nasaApiService) {
        this.nasaApiService = nasaApiService;
    }

    /**
     * GET /api/apod/today
     * Get today's Astronomy Picture of the Day
     */
    @GetMapping("/today")
    public ResponseEntity<?> getApodToday() {
        try {
            ApodResponse apod = nasaApiService.getApodToday();
            return ResponseEntity.ok(apod);
        } catch (HttpClientErrorException e) {
            ApiError error = new ApiError(
                    e.getStatusCode().value(),
                    "NASA API Error",
                    e.getMessage(),
                    "/api/apod/today"
            );
            return ResponseEntity.status(e.getStatusCode()).body(error);
        } catch (Exception e) {
            ApiError error = new ApiError(
                    HttpStatus.INTERNAL_SERVER_ERROR.value(),
                    "Internal Server Error",
                    e.getMessage(),
                    "/api/apod/today"
            );
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * GET /api/apod/date/{date}
     * Get APOD for a specific date (format: YYYY-MM-DD)
     */
    @GetMapping("/date/{date}")
    public ResponseEntity<?> getApodByDate(@PathVariable String date) {
        try {
            ApodResponse apod = nasaApiService.getApodByDate(date);
            return ResponseEntity.ok(apod);
        } catch (IllegalArgumentException e) {
            ApiError error = new ApiError(
                    HttpStatus.BAD_REQUEST.value(),
                    "Bad Request",
                    e.getMessage(),
                    "/api/apod/date/" + date
            );
            return ResponseEntity.badRequest().body(error);
        } catch (HttpClientErrorException e) {
            ApiError error = new ApiError(
                    e.getStatusCode().value(),
                    "NASA API Error",
                    e.getMessage(),
                    "/api/apod/date/" + date
            );
            return ResponseEntity.status(e.getStatusCode()).body(error);
        } catch (Exception e) {
            ApiError error = new ApiError(
                    HttpStatus.INTERNAL_SERVER_ERROR.value(),
                    "Internal Server Error",
                    e.getMessage(),
                    "/api/apod/date/" + date
            );
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * GET /api/apod/range?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD
     * Get APOD for a date range (max 100 days)
     */
    @GetMapping("/range")
    public ResponseEntity<?> getApodByDateRange(
            @RequestParam("start_date") String startDate,
            @RequestParam("end_date") String endDate) {
        try {
            ApodResponse[] apods = nasaApiService.getApodByDateRange(startDate, endDate);
            return ResponseEntity.ok(apods);
        } catch (IllegalArgumentException e) {
            ApiError error = new ApiError(
                    HttpStatus.BAD_REQUEST.value(),
                    "Bad Request",
                    e.getMessage(),
                    "/api/apod/range"
            );
            return ResponseEntity.badRequest().body(error);
        } catch (HttpClientErrorException e) {
            ApiError error = new ApiError(
                    e.getStatusCode().value(),
                    "NASA API Error",
                    e.getMessage(),
                    "/api/apod/range"
            );
            return ResponseEntity.status(e.getStatusCode()).body(error);
        } catch (Exception e) {
            ApiError error = new ApiError(
                    HttpStatus.INTERNAL_SERVER_ERROR.value(),
                    "Internal Server Error",
                    e.getMessage(),
                    "/api/apod/range"
            );
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * GET /api/apod/health
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("NASA APOD API is running!");
    }
}