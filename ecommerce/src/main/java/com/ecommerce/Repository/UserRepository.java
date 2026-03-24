package com.ecommerce.Repository;

import com.ecommerce.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Spring Boot is so smart, just naming the method like this 
    // tells it to automatically write the SQL to search by username!
    Optional<User> findByUsername(String username);
    
    Optional<User> findByEmail(String email);
}