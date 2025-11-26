package com.myapp.demo.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class GetFinancialNewsService {

    private final RestTemplate rest = new RestTemplate();
    private final ObjectMapper mapper = new ObjectMapper();

    // Optional kannst du das als Konstante rausziehen oder aus config holen
    private static final String API_TOKEN = "69246b9adbd9a0.53978027";

    public JsonNode getNewsForSymbol(String symbol, Integer limit, Integer offset) throws Exception {

        // wie bei getHistory: wenn kein Punkt drin ist, als US Ticker interpretieren
        String eodSymbol = symbol.contains(".") ? symbol : symbol + ".US";

        if (limit == null) {
            limit = 5;
        }
        if (offset == null) {
            offset = 0;
        }

        String url = "https://eodhd.com/api/news"
                + "?s=" + eodSymbol
                + "&offset=" + offset
                + "&limit=" + limit
                + "&api_token=" + API_TOKEN
                + "&fmt=json";

        System.out.println("Hole Financial News von URL: " + url);

        String response = rest.getForObject(url, String.class);

        return mapper.readTree(response);
    }
}
