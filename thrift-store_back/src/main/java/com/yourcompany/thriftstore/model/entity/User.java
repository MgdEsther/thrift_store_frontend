package com.yourcompany.thriftstore.model.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;
import java.time.LocalDateTime;
import java.util.Random;

@Document(collection = "users")
public class User {
    @Id
    private String id;
    
    private String firstName;
    private String lastName;
    
    @Indexed(unique = true)
    private String email;
    
    private String phone;
    
    @JsonIgnore
    private String password;
    
    private String twoFactorCode;
    private LocalDateTime twoFactorExpiry;
    private boolean emailVerified = false;
    
    private UserRole role = UserRole.USER;
    
    // Embedded address (MongoDB style)
    private Address address;
    
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private String emailVerificationCode;
    private LocalDateTime emailVerificationExpiry;
    private String passwordResetCode;
    private LocalDateTime passwordResetExpiry;
    
    public User() {}
    
    public User(String firstName, String lastName, String email) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
    }
    
    public void generateEmailVerificationCode() {
        this.emailVerificationCode = String.format("%06d", new Random().nextInt(999999));
        this.emailVerificationExpiry = LocalDateTime.now().plusMinutes(15);
    }

    public boolean isEmailVerificationCodeValid(String code) {
        return emailVerificationCode != null && 
               emailVerificationCode.equals(code) && 
               emailVerificationExpiry != null && 
               emailVerificationExpiry.isAfter(LocalDateTime.now());
    }

    public void generatePasswordResetCode() {
        this.passwordResetCode = String.format("%06d", new Random().nextInt(999999));
        this.passwordResetExpiry = LocalDateTime.now().plusMinutes(15);
    }

    public boolean isPasswordResetCodeValid(String code) {
        return passwordResetCode != null && 
               passwordResetCode.equals(code) && 
               passwordResetExpiry != null && 
               passwordResetExpiry.isAfter(LocalDateTime.now());
    }
    
    public void generate2FACode() {
        this.twoFactorCode = String.format("%06d", (int)(Math.random() * 1000000));
        this.twoFactorExpiry = LocalDateTime.now().plusMinutes(10);
    }
    
    public boolean is2FACodeValid(String code) {
        if (twoFactorCode == null || twoFactorExpiry == null) return false;
        return twoFactorCode.equals(code) && LocalDateTime.now().isBefore(twoFactorExpiry);
    }
    
    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getTwoFactorCode() { return twoFactorCode; }
    public void setTwoFactorCode(String twoFactorCode) { this.twoFactorCode = twoFactorCode; }
    public LocalDateTime getTwoFactorExpiry() { return twoFactorExpiry; }
    public void setTwoFactorExpiry(LocalDateTime twoFactorExpiry) { this.twoFactorExpiry = twoFactorExpiry; }
    public boolean isEmailVerified() { return emailVerified; }
    public void setEmailVerified(boolean emailVerified) { this.emailVerified = emailVerified; }
    public UserRole getRole() { return role; }
    public void setRole(UserRole role) { this.role = role; }
    public Address getAddress() { return address; }
    public void setAddress(Address address) { this.address = address; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getEmailVerificationCode() { return emailVerificationCode; }
    public void setEmailVerificationCode(String code) { this.emailVerificationCode = code; }
    public void setEmailVerificationExpiry(LocalDateTime expiry) { this.emailVerificationExpiry = expiry; }
    public String getPasswordResetCode() { return passwordResetCode; }
    public void setPasswordResetCode(String code) { this.passwordResetCode = code; }
    public void setPasswordResetExpiry(LocalDateTime expiry) { this.passwordResetExpiry = expiry; }
}