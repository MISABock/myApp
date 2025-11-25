package com.myapp.demo.service;

import com.myapp.demo.model.Stock;
import com.myapp.demo.repository.StockRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

@Service
public class EuStockImportService {

    private final StockRepository stockRepository;

    public EuStockImportService(StockRepository stockRepository) {
        this.stockRepository = stockRepository;
    }

    @PostConstruct
    public void init() {
        try {
            add("UBS", "UBS Group AG");
            add("NVS", "Novartis AG");
            add("SAP", "SAP SE");
            add("NESN.SW", "Nestlé AG");    // falls du später doch SW willst (für Yahoo/EODHD)
            add("NOVN.SW", "Novartis AG Schweiz");
            add("NVO", "Novo Nordisk");

            // du kannst hier beliebig viele Aktien hinzufügen
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private void add(String symbol, String name) {

        if (stockRepository.findBySymbol(symbol).isEmpty()) {

            Stock stock = new Stock();
            stock.setSymbol(symbol);
            stock.setName(name);
            stock.setExchange("US Börse");  // exchange wird nicht benötigt, aber wir füllen etwas rein

            stockRepository.save(stock);

            System.out.println("Gespeichert: " + symbol);
        }
    }
}
