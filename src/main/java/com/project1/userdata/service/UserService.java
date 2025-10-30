package com.project1.userdata.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.project1.userdata.model.User;
import com.project1.userdata.repository.UserRepository;

//class is a service component that handles business logic
//(user operations)
@Service
public class UserService {
  private final UserRepository repo;

  public UserService(UserRepository repo) {
     this.repo = repo;
  }

  //fetches all users from the database
  public List<User> findAll() { 
    return repo.findAll(); 
 }

  //fetches a user by ID
  public Optional<User> findById(Long id) {
     return repo.findById(id); 
 }

 //creates a new user in database
  public User create(User u) { 
    return repo.save(u); 
 }

 //updates the user details
  public User update(Long id, User input) {
      return repo.findById(id).map(user -> {
          user.setName(input.getName());
          user.setEmail(input.getEmail());
          user.setPhone(input.getPhone());
          return repo.save(user);
      }).orElseThrow(() -> new RuntimeException("User not found: " + id));
  }

  //deletes user by ID
  //returns true if it was successful
  public boolean delete(Long id) {
      if (repo.existsById(id)) { 
        repo.deleteById(id); 
        return true; 
    }
      return false;
  }
}