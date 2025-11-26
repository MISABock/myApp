package com.myapp.demo.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.myapp.demo.service.GetFinancialNewsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/financialNews")
public class FinancialNewsController {

    private final GetFinancialNewsService newsService;

    public FinancialNewsController(GetFinancialNewsService newsService) {
        this.newsService = newsService;
    }

    // Beispiel Aufruf
    // GET http://localhost:8080/api/financialNews/AAPL.US
    // GET http://localhost:8080/api/financialNews/AAPL.US?limit=5&offset=0
    @GetMapping("/{symbol}")
    public JsonNode getFinancialNews(
            @PathVariable String symbol,
            @RequestParam(required = false) Integer limit,
            @RequestParam(required = false) Integer offset
    ) throws Exception {
        return newsService.getNewsForSymbol(symbol, limit, offset);
    }
}
