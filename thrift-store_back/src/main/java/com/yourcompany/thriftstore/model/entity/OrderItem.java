package com.yourcompany.thriftstore.model.entity;

import java.math.BigDecimal;

// Embedded in Order (MongoDB style)
public class OrderItem {
    private String productId;
    private String productName;
    private String sellerId;
    private int quantity;
    private BigDecimal price;
    
    public OrderItem() {}
    
    // Getters and Setters
    public String getProductId() { return productId; }
    public void setProductId(String productId) { this.productId = productId; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public String getSellerId() { return sellerId; }
    public void setSellerId(String sellerId) { this.sellerId = sellerId; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }
}