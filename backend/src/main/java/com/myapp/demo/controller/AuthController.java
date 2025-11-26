package com.myapp.demo.controller;

import com.myapp.demo.service.StockPriceService;
import com.fasterxml.jackson.databind.JsonNode;
import com.myapp.demo.dto.StockQuote;
import com.myapp.demo.model.User;
import com.myapp.demo.repository.UserRepository;


import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public String postMethodName(@RequestBody User user) {

        if (userRepository.findByUsername(user.getUsername()) != null) {        
            return "Fehler: Benutzername existiert bereits";    
        }

        String encodedPassword = "{noop}" + user.getPassword();
         user.setPassword(encodedPassword);

        userRepository.save(user);

        return "Benutzer erfolgreich registriert";
    }
}
