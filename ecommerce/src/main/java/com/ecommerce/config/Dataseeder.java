package com.ecommerce.config;

import com.ecommerce.model.User;
import com.ecommerce.Repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class Dataseeder {

    @Bean
    public CommandLineRunner seedDatabase(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            
            // Check if the database already has users. If not, create our two required accounts!
            if (userRepository.count() == 0) {
                
                // 1. Create the Admin Account (Can add/delete products)
                User admin = new User();
                admin.setUsername("admin");
                admin.setEmail("admin@store.com");
                admin.setPassword(passwordEncoder.encode("admin123")); 
                admin.setRole("ADMIN");
                admin.setAuthProvider("LOCAL");
                userRepository.save(admin);

                // 2. Create the Standard User Account (Can only view products)
                User standardUser = new User();
                standardUser.setUsername("user");
                standardUser.setEmail("user@store.com");
                standardUser.setPassword(passwordEncoder.encode("user123"));
                standardUser.setRole("USER");
                standardUser.setAuthProvider("LOCAL");
                userRepository.save(standardUser);
                
                System.out.println("✅ Security Check: Admin and User accounts successfully created!");
            } else {
                System.out.println("⚡ Users already exist. Skipping seed.");
            }
            
            // Notice we completely removed the Product Seeder so your inventory stays dynamic!
        };
    }
}