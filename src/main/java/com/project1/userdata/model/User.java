package com.project1.userdata.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

//user entity that is mapped to the users table in the database
@Entity
@Table(name = "users")
public class User {
    //key that auto-increments for each new user
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //store user details
    private String name;
    private String email;
    private String phone;

    //default constructor 
    public User() {}

    //contructor for object creation
    public User(String name, String email, String phone) {
        this.name = name; 
        this.email = email; 
        this.phone = phone;
    }

    // getters + setters
    public Long getId() { 
        return id; 
    }

    public void setId(Long id) { 
        this.id = id; 
    }

    public String getName() { 
        return name; 
    }

    public void setName(String name) { 
        this.name = name; 
    }

    public String getEmail() { 
        return email; 
    }

    public void setEmail(String email) { 
        this.email = email; 
    }
    
    public String getPhone() {
         return phone;
    }

    public void setPhone(String phone) { 
        this.phone = phone; 
    }
}