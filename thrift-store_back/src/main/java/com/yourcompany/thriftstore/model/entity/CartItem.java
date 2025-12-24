package com.yourcompany.thriftstore.model.entity;

import java.math.BigDecimal;

// Embedded in Cart (MongoDB style)
public class CartItem {
    private String productId;
    private String productName;
    private int quantity;
    private BigDecimal price;
    
    public CartItem() {}
    
    // Getters and Setters
    public String getProductId() { return productId; }
    public void setProductId(String productId) { this.productId = productId; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }
}