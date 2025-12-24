package com.yourcompany.thriftstore.controller;

import com.yourcompany.thriftstore.model.entity.Order;
import com.yourcompany.thriftstore.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @Autowired private OrderRepository orderRepository;
    
    @PostMapping
    public Order createOrder(@RequestBody Order order) { 
        System.out.println("Creating order for user: " + order.getUserId() + " with " + (order.getItems() != null ? order.getItems().size() : 0) + " items");
        Order saved = orderRepository.save(order); 
        System.out.println("Order saved with ID: " + saved.getId());
        return saved;
    }
    
    @GetMapping
    public List<Order> getAllOrders() { 
        System.out.println("Fetching all orders (Admin)");
        return orderRepository.findAll(); 
    }
    
    @GetMapping("/user/{userId}")
    public List<Order> getOrdersByUser(@PathVariable String userId) {
        System.out.println("Fetching orders for user: " + userId);
        List<Order> orders = orderRepository.findByUserId(userId);
        System.out.println("Found " + orders.size() + " orders");
        return orders;
    }
    
    @GetMapping("/seller/{sellerId}")
    public List<Order> getOrdersBySeller(@PathVariable String sellerId) {
        System.out.println("Fetching orders for seller: " + sellerId);
        List<Order> orders = orderRepository.findByItemsSellerId(sellerId);
        System.out.println("Found " + orders.size() + " orders for seller");
        return orders;
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable String id) {
        Optional<Order> order = orderRepository.findById(id);
        return order.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable String id, @RequestParam String status) {
        Optional<Order> order = orderRepository.findById(id);
        if (order.isPresent()) {
            Order existingOrder = order.get();
            existingOrder.setStatus(status);
            return ResponseEntity.ok(orderRepository.save(existingOrder));
        }
        return ResponseEntity.notFound().build();
    }
}
