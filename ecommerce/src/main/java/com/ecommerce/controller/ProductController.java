package com.ecommerce.controller;

import com.ecommerce.model.Product;
import com.ecommerce.Repository.Productrepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
// import org.springframework.security.core.parameters;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173") // This allows React to talk to Spring Boot!
public class ProductController {

    @Autowired
    private Productrepository productRepository;

    // 🟢 GET: Fetch all products to show on the React dashboard
    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // 🔵 POST: Add a brand new product to the database
    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        return productRepository.save(product);
    }

    // 🔴 DELETE: Remove a product using its ID
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        if(productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return ResponseEntity.ok().body("Product deleted successfully!");
        }
        return ResponseEntity.notFound().build();
    }
}
