package com.yourcompany.thriftstore.controller;

import com.yourcompany.thriftstore.model.entity.Product;
import com.yourcompany.thriftstore.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    @Autowired private ProductRepository productRepository;
    @Autowired private MongoTemplate mongoTemplate;
    
    @PostMapping
    public Product createProduct(@RequestBody Product product) { 
        return productRepository.save(product); 
    }
    
    @GetMapping
    public ResponseEntity<?> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(defaultValue = "false") boolean startsWith) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            Query query = new Query();
            
            if (search != null && !search.trim().isEmpty()) {
                String regex = startsWith ? "^" + search : search;
                query.addCriteria(Criteria.where("name").regex(regex, "i"));
            }
            
            if (category != null && !category.trim().isEmpty() && !"all".equalsIgnoreCase(category)) {
                query.addCriteria(Criteria.where("category").is(category));
            }
            
            if (minPrice != null || maxPrice != null) {
                Criteria priceCriteria = Criteria.where("price");
                if (minPrice != null) priceCriteria.gte(minPrice);
                if (maxPrice != null) priceCriteria.lte(maxPrice);
                query.addCriteria(priceCriteria);
            }
            
            long total = mongoTemplate.count(query, Product.class);
            List<Product> products = mongoTemplate.find(query.with(pageable), Product.class);
            
            Map<String, Object> response = new HashMap<>();
            response.put("products", products);
            response.put("currentPage", page);
            response.put("totalItems", total);
            response.put("totalPages", (int) Math.ceil((double) total / size));
            return ResponseEntity.ok(response);
        } catch (Exception e) { 
            return ResponseEntity.badRequest().body("Error: " + e.getMessage()); 
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable String id) {
        Optional<Product> product = productRepository.findById(id);
        return product.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable String id, @RequestBody Product productDetails) {
        Optional<Product> product = productRepository.findById(id);
        if (product.isPresent()) {
            Product existingProduct = product.get();
            existingProduct.setName(productDetails.getName());
            existingProduct.setDescription(productDetails.getDescription());
            existingProduct.setPrice(productDetails.getPrice());
            existingProduct.setCategory(productDetails.getCategory());
            existingProduct.setAvailable(productDetails.isAvailable());
            return ResponseEntity.ok(productRepository.save(existingProduct));
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable String id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam String query) {
        return productRepository.findByNameContainingIgnoreCase(query);
    }
}