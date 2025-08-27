package com.caremanagement.controller;

import com.caremanagement.model.User;
import com.caremanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public String register(@RequestParam String email,
                          @RequestParam String password,
                          @RequestParam String firstName,
                          @RequestParam String lastName,
                          @RequestParam(required = false) String phone) {
        try {
            if (userRepository.findByEmail(email) != null) {
                return "User already exists.";
            }
            String hash = BCrypt.hashpw(password, BCrypt.gensalt());
            User user = new User(email, hash, firstName, lastName, phone, false);
            userRepository.save(user);
            if (phone != null && !phone.isEmpty()) {
                // Simulate sending verification code
                // In production, send SMS and store code
                return "Registration successful. Phone verification code sent.";
            }
            return "Registration successful.";
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    @PostMapping("/login")
    public String login(@RequestParam String email, @RequestParam String password) {
        try {
            User user = userRepository.findByEmail(email);
            if (user == null) {
                return "Invalid credentials.";
            }
            if (BCrypt.checkpw(password, user.getPasswordHash())) {
                return "Login successful.";
            } else {
                return "Invalid credentials.";
            }
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    @PostMapping("/verify-phone")
    public String verifyPhone(@RequestParam String email, @RequestParam String code) {
        // Simulate code check (always accept for demo)
        try {
            User user = userRepository.findByEmail(email);
            if (user == null) {
                return "User not found.";
            }
            user.setPhoneVerified(true);
            userRepository.save(user);
            return "Phone number verified.";
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }
}
