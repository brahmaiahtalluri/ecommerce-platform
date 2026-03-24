package com.ecommerce.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // This encrypts passwords so they aren't saved as plain text in MySQL!
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) 
            .authorizeHttpRequests(auth -> auth
                // RULE 1: EVERYONE can view products (GET requests)
                .requestMatchers(HttpMethod.GET, "/api/products/**").permitAll()
                
                // RULE 2: ONLY the ADMIN can add or delete products (POST/DELETE requests)
                .requestMatchers(HttpMethod.POST, "/api/products/**").hasAuthority("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/products/**").hasAuthority("ADMIN")
                
                // Anything else requires a login
                .anyRequest().authenticated() 
            )
            // This turns on Basic Auth so we can easily test with Thunder Client
            .httpBasic(Customizer.withDefaults());
            
        return http.build();
    }
}