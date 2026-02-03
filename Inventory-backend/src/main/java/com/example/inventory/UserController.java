package com.example.inventory;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping("/signup")
    public User signup(@RequestBody User user) {
        return userRepository.save(user); 
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    @PostMapping("/login")
    
    public String loginUser(@RequestBody User user) {
    	
    	User existingUser = userRepository.findByEmailAndPassword(
    			user.getEmail(),
    			user.getPassword()
    			);
    	if(existingUser == null) {
    		return "Invalid";
    	}
    	return jwtUtil.generateToken(existingUser.getEmail());
    }
}


