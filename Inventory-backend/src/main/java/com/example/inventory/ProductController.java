package com.example.inventory;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    @Autowired
    private ProductRepository repo;
    
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/addItem")
    public String addItem(
            @RequestHeader(value = "Authorization", required = false) String token,
            @RequestBody Product product) {

        if (token == null || !token.startsWith("Bearer ")) {
            throw new RuntimeException("Unauthorized");
        }

        token = token.substring(7);

        if (!jwtUtil.validateToken(token)) {
            throw new RuntimeException("Unauthorized");
        }

        product.setValue(product.getPrice() * product.getQuantity());
        product.setStatus(product.getQuantity() <= 10 ? "Low Stock" : "In Stock");
        product.setLastUpdated(LocalDate.now().toString());

        repo.save(product);
        return "Item Saved";
    }

    
    
    @PutMapping("/product/{id}")
    public String updateProduct(
        @RequestHeader("Authorization") String token,
        @PathVariable("id") Long id,
        @RequestBody Product product
    ) {

        token = token.replace("Bearer ", "");
        if (!jwtUtil.validateToken(token)) {
            throw new RuntimeException("Unauthorized");
        }

        product.setValue(product.getPrice() * product.getQuantity());
        product.setStatus(product.getQuantity() <= 10 ? "Low Stock" : "In Stock");
        product.setLastUpdated(java.time.LocalDate.now().toString());

        int rows = repo.updateProduct(id, product);

        if (rows == 0) {
            throw new RuntimeException("Product not found");
        }

        return "Updated successfully";
    }
    
    @DeleteMapping("/product/{id}")
    public String deleteProduct(
            @RequestHeader("Authorization") String token,
            @PathVariable("id") Long id) {

        token = token.replace("Bearer ", "");
        if (!jwtUtil.validateToken(token)) {
            throw new RuntimeException("Unauthorized");
        }
        
        int rows = repo.deleteById(id);

        if (rows == 0) {
            throw new RuntimeException("Product not found");
        }

        return "Deleted successfully";
    }
    

    @GetMapping("/products")
    public List<Product> getProducts() {
        return repo.findAll();
    }
}
