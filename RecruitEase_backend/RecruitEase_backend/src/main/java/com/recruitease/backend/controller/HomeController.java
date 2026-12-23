
package com.recruitease.backend.controller;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public Map<String, String> home() {

        return Map.of(
            "application", "RecruitEase Backend",
            "status", "Running Successfully",
            "message", "Welcome to RecruitEase API"
        );
    }
}
