package com.example.inventory;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity 
public class User {

	 @Id
	 @GeneratedValue(strategy = GenerationType.IDENTITY)
	 
	 private Long id;
	 
	 private String fullname;
	 private String email;
	 private String password;
	 
	 public Long getId() {
		 return id;
	 }
	 public void setId(Long id) {
		 this.id=id;
	 }
	 
	 public String getFullname() {
		 return fullname;
	 }
	 public void setFullname(String fullname) {
		 this.fullname=fullname;
	 }
	 
	 public String getEmail() {
		 return email;
	 }
	 public void setEmail(String email) {
		 this.email=email;
	 }
	 
	 public String getPassword() {
		 return password;
	 }
	 public void setPassword(String password) {
		 this.password=password;
	 }
}
