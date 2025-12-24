package com.yourcompany.thriftstore.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendVerificationEmail(String toEmail, String code) {
        String subject = "Verify your email - Thrift Store";
        String content = "Your verification code is: " + code;
        sendEmail(toEmail, subject, content);
    }

    public void send2FACode(String toEmail, String code) {
        String subject = "Login Verification Code - Thrift Store";
        String content = "Your login code is: " + code;
        sendEmail(toEmail, subject, content);
    }

    public void sendPasswordResetEmail(String toEmail, String code) {
        String subject = "Password Reset - Thrift Store";
        String content = "Your password reset code is: " + code;
        sendEmail(toEmail, subject, content);
    }

    private void sendEmail(String to, String subject, String text) {
        System.out.println("🚀 Attempting to send email to: [" + to + "] using [" + fromEmail + "]");
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            mailSender.send(message);
            System.out.println("✅ Email sent successfully to " + to);
        } catch (Exception e) {
            System.err.println("❌ Failed to send email to " + to);
            System.err.println("Error Type: " + e.getClass().getName());
            System.err.println("Error Message: " + e.getMessage());
            if (e.getCause() != null) {
                System.err.println("Cause: " + e.getCause().getMessage());
            }
            // Log to console for debugging if mail server is not configured
            System.out.println("DEBUG CODE (if mail fails): " + text);
        }
    }
}