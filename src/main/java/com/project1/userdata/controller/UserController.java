package com.project1.userdata.controller;

import java.util.List;

import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import com.project1.userdata.model.User;
import com.project1.userdata.service.UserService;

//Defines queries and mutations for user operations
@Controller
public class UserController {
  private final UserService userService;

  public UserController(UserService userService) { 
    this.userService = userService; 
}
  //query: fetch all suers
  @QueryMapping
  public List<User> users() {
    return userService.findAll();
  }

  //query: fetch user by ID 
  @QueryMapping
  public User user(@Argument Long id) {
    return userService.findById(id).orElse(null);
  }

  //UserInput mapping: Spring will map GraphQL input into a Map
  public static class UserInput {
    private String name, email, phone;

    public UserInput() {}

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

  //mutation: add new user
  @MutationMapping
  public User createUser(@Argument("input") UserInput input) {
    User u = new User(input.getName(), input.getEmail(), input.getPhone());
    return userService.create(u);
  }

  //mutation: update a user
  @MutationMapping
  public User updateUser(@Argument Long id, @Argument("input") UserInput input) {
    User u = new User(input.getName(), input.getEmail(), input.getPhone());
    return userService.update(id, u);
  }

  //mutation: delete a user
  @MutationMapping
  public Boolean deleteUser(@Argument Long id) {
    return userService.delete(id);
  }
}
