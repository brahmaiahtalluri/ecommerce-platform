package com.ecommerce.Repository;

import com.ecommerce.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface Productrepository extends JpaRepository<Product, Long> {
    // JpaRepository already includes findAll(), findById(), save(), and deleteById()!
}