package com.taskmanager.taskmanager.controller;

import org.springframework.web.bind.annotation.*;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Welcome to the Task Manager API!";
    }
    @GetMapping("/health")
    public String health() {
        return "Service is healthy";
    }
}