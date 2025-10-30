package com.project1.userdata.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project1.userdata.model.User;

//Provides CRUD operations for user entities
//extends JPA repository for built-in methods
public interface UserRepository extends JpaRepository<User, Long> {}
