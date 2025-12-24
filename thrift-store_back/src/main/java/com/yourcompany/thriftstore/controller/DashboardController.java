package com.yourcompany.thriftstore.controller;

import com.yourcompany.thriftstore.model.entity.Order;
import com.yourcompany.thriftstore.model.entity.Product;
import com.yourcompany.thriftstore.repository.OrderRepository;
import com.yourcompany.thriftstore.repository.ProductRepository;
import com.yourcompany.thriftstore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired private ProductRepository productRepository;
    @Autowired private OrderRepository orderRepository;
    @Autowired private UserRepository userRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getStats(
            @RequestParam String role,
            @RequestParam String userId) {
        
        Map<String, Object> stats = new HashMap<>();
        
        try {
            if ("ADMIN".equals(role)) {
                stats.put("totalProducts", productRepository.count());
                stats.put("totalUsers", userRepository.count());
                stats.put("pendingOrders", orderRepository.findByStatus("PENDING").size());
                
                List<Order> allOrders = orderRepository.findAll();
                BigDecimal totalRevenue = allOrders.stream()
                        .filter(o -> !"CANCELLED".equals(o.getStatus()))
                        .map(Order::getTotalAmount)
                        .reduce(BigDecimal.ZERO, BigDecimal::add);
                stats.put("totalRevenue", totalRevenue);
                
            } else if ("SELLER".equals(role)) {
                List<Product> sellerProducts = productRepository.findByUserId(userId);
                stats.put("totalProducts", sellerProducts.size());
                
                List<Order> sellerOrders = orderRepository.findByItemsSellerId(userId);
                stats.put("pendingOrders", sellerOrders.stream()
                        .filter(o -> "PENDING".equals(o.getStatus()))
                        .count());
                
                BigDecimal totalRevenue = sellerOrders.stream()
                        .filter(o -> !"CANCELLED".equals(o.getStatus()))
                        .flatMap(o -> o.getItems().stream())
                        .filter(item -> userId.equals(item.getSellerId()))
                        .map(item -> item.getPrice().multiply(new BigDecimal(item.getQuantity())))
                        .reduce(BigDecimal.ZERO, BigDecimal::add);
                stats.put("totalRevenue", totalRevenue);
                
            } else { // USER
                List<Order> userOrders = orderRepository.findByUserId(userId);
                stats.put("totalOrders", userOrders.size());
                stats.put("pendingOrders", userOrders.stream()
                        .filter(o -> "PENDING".equals(o.getStatus()))
                        .count());
                
                BigDecimal totalSpent = userOrders.stream()
                        .filter(o -> !"CANCELLED".equals(o.getStatus()))
                        .map(Order::getTotalAmount)
                        .reduce(BigDecimal.ZERO, BigDecimal::add);
                stats.put("totalSpent", totalSpent);
            }
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}
