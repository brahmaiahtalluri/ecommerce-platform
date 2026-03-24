package com.ecommerce.controller;

import com.ecommerce.model.User;
import com.ecommerce.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // 🟢 GET: Fetch the profile of the currently logged-in user
    @GetMapping("/me")
    public ResponseEntity<User> getCurrentProfile(Authentication authentication) {
        // Spring Security automatically knows WHO is making this request based on their login!
        String username = authentication.getName();
        Optional<User> user = userRepository.findByUsername(username);
        
        return user.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // 🔵 PUT: Update the user's email or password
    @PutMapping("/me")
    public ResponseEntity<?> updateProfile(Authentication authentication, @RequestBody User updatedUser) {
        String username = authentication.getName();
        Optional<User> existingUserOpt = userRepository.findByUsername(username);

        if (existingUserOpt.isPresent()) {
            User existingUser = existingUserOpt.get();
            
            // Update email if they typed a new one
            if (updatedUser.getEmail() != null && !updatedUser.getEmail().isEmpty()) {
                existingUser.setEmail(updatedUser.getEmail());
            }
            
            // Update password if they typed a new one (and encrypt it!)
            if (updatedUser.getPassword() != null && !updatedUser.getPassword().isEmpty()) {
                existingUser.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
            }
            
            userRepository.save(existingUser);
            return ResponseEntity.ok().body("{\"message\": \"Profile updated successfully!\"}");
        }
        return ResponseEntity.notFound().build();
    }
}