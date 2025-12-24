package com.yourcompany.thriftstore.controller;

import com.yourcompany.thriftstore.model.entity.User;
import com.yourcompany.thriftstore.model.entity.UserRole;
import com.yourcompany.thriftstore.model.entity.Address;
import com.yourcompany.thriftstore.repository.UserRepository;
import com.yourcompany.thriftstore.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private UserRepository userRepository;
    @Autowired private EmailService emailService;
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email").trim().toLowerCase();
            if (userRepository.existsByEmail(email)) {
                return ResponseEntity.badRequest().body("Email already exists");
            }
            
            User user = new User();
            user.setFirstName(request.get("firstName"));
            user.setLastName(request.get("lastName"));
            user.setEmail(email);
            user.setPhone(request.get("phone"));
            user.setPassword(request.get("password").trim());
            
            String role = request.get("role");
            if (role == null || (!role.equals("SELLER") && !role.equals("USER"))) {
                role = "USER";
            }
            user.setRole(UserRole.valueOf(role));
            
            // Handle Address
            Address address = new Address();
            address.setProvinceName(request.get("province"));
            address.setDistrictName(request.get("district"));
            address.setSectorName(request.get("sector"));
            address.setCellName(request.get("cell"));
            address.setVillageName(request.get("village"));
            user.setAddress(address);
            
            // Generate EMAIL VERIFICATION code
            user.generateEmailVerificationCode();
            user.setEmailVerified(false);
            
            User savedUser = userRepository.save(user);
            
            // Send EMAIL VERIFICATION
            emailService.sendVerificationEmail(email, savedUser.getEmailVerificationCode());
            
            return ResponseEntity.ok(Map.of(
                "success", true, 
                "message", "Please verify your email address",
                "userId", savedUser.getId()
            ));
        } catch (Exception e) { 
            return ResponseEntity.badRequest().body("Error: " + e.getMessage()); 
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email").trim().toLowerCase();
            String password = request.get("password").trim();
            
            System.out.println("Attempting login for: '" + email + "'");
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (userOpt.isEmpty()) {
                System.out.println("LOGIN FAILED: User not found for email: " + email);
                return ResponseEntity.badRequest().body("User not found with this email");
            }
            
            User user = userOpt.get();
            
            // Check password
            if (!password.equals(user.getPassword())) {
                System.out.println("LOGIN FAILED: Password mismatch for user: " + email);
                return ResponseEntity.badRequest().body("Incorrect password");
            }
            
            // Check if email is verified
            if (!user.isEmailVerified()) {
                System.out.println("LOGIN FAILED: Email not verified for user: " + email);
                return ResponseEntity.badRequest().body("Email not verified. Please check your inbox.");
            }
            
            // ALL USERS require 2FA for login
            user.generate2FACode();
            userRepository.save(user);
            
            // Send 2FA code for login
            emailService.send2FACode(email, user.getTwoFactorCode());
            
            System.out.println("LOGIN SUCCESS (2FA sent) for: " + email);
            
            return ResponseEntity.ok(Map.of(
                "requires2FA", true, 
                "tempToken", user.getId(), 
                "email", user.getEmail(),
                "message", "2FA code sent to your email"
            ));
            
        } catch (Exception e) { 
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage()); 
        }
    }
    
    @PostMapping("/verify-2fa")
    public ResponseEntity<?> verify2FA(@RequestBody Map<String, String> request) {
        try {
            String tempToken = request.get("tempToken");
            String code = request.get("code");
            
            Optional<User> userOpt = userRepository.findById(tempToken);
            if (userOpt.isEmpty()) {
                return ResponseEntity.badRequest().body("Invalid token");
            }
            
            User user = userOpt.get();
            
            if (!user.is2FACodeValid(code)) {
                return ResponseEntity.badRequest().body("Invalid or expired 2FA code");
            }
            
            // Clear 2FA code after successful verification
            user.setTwoFactorCode(null);
            user.setTwoFactorExpiry(null);
            userRepository.save(user);
            
            // Generate login token
            String token = "token-" + user.getId() + "-" + System.currentTimeMillis();
            
            return ResponseEntity.ok(Map.of(
                "token", token, 
                "user", Map.of(
                    "id", user.getId(), 
                    "firstName", user.getFirstName(), 
                    "lastName", user.getLastName(),
                    "email", user.getEmail(), 
                    "role", user.getRole().name()
                )
            ));
        } catch (Exception e) { 
            return ResponseEntity.badRequest().body("Error: " + e.getMessage()); 
        }
    }
    
    @PostMapping("/verify-email")
    public ResponseEntity<?> verifyEmail(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            String code = request.get("code");
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (userOpt.isEmpty()) {
                return ResponseEntity.badRequest().body("User not found");
            }
            
            User user = userOpt.get();
            
            if (!user.isEmailVerificationCodeValid(code)) {
                return ResponseEntity.badRequest().body("Invalid or expired verification code");
            }
            
            user.setEmailVerified(true);
            user.setEmailVerificationCode(null);
            user.setEmailVerificationExpiry(null);
            userRepository.save(user);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Email verified successfully"
            ));
        } catch (Exception e) { 
            return ResponseEntity.badRequest().body("Error: " + e.getMessage()); 
        }
    }
    
    @PostMapping("/resend-verification")
    public ResponseEntity<?> resendVerification(@RequestParam String email) {
        try {
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (userOpt.isEmpty()) {
                return ResponseEntity.badRequest().body("User not found");
            }
            
            User user = userOpt.get();
            
            if (user.isEmailVerified()) {
                return ResponseEntity.badRequest().body("Email already verified");
            }
            
            user.generateEmailVerificationCode();
            userRepository.save(user);
            
            emailService.sendVerificationEmail(email, user.getEmailVerificationCode());
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "New verification code sent"
            ));
        } catch (Exception e) { 
            return ResponseEntity.badRequest().body("Error: " + e.getMessage()); 
        }
    }
    
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestParam String email) {
        try {
            Optional<User> userOpt = userRepository.findByEmail(email);
            
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                user.generatePasswordResetCode();
                userRepository.save(user);
                emailService.sendPasswordResetEmail(email, user.getPasswordResetCode());
            }
            
            return ResponseEntity.ok(Map.of(
                "message", "If the email exists, a password reset code has been sent"
            ));
        } catch (Exception e) { 
            return ResponseEntity.badRequest().body("Error: " + e.getMessage()); 
        }
    }
    
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            String code = request.get("code");
            String newPassword = request.get("newPassword");
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (userOpt.isEmpty()) {
                return ResponseEntity.badRequest().body("Invalid request");
            }
            
            User user = userOpt.get();
            
            if (!user.isPasswordResetCodeValid(code)) {
                return ResponseEntity.badRequest().body("Invalid or expired reset code");
            }
            
            user.setPassword(newPassword);
            user.setPasswordResetCode(null);
            user.setPasswordResetExpiry(null);
            userRepository.save(user);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Password reset successfully"
            ));
        } catch (Exception e) { 
            return ResponseEntity.badRequest().body("Error: " + e.getMessage()); 
        }
    }
}