package com.sitemind.test;

import com.sitemind.common.security.CurrentUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
@RequiredArgsConstructor
public class TestController {

    private final CurrentUserService currentUserService;

    @GetMapping("/company")
    public String company() {

        return currentUserService
                .getCurrentCompany()
                .getCompanyName();
    }
}