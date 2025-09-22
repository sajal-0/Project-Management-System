package com.example.Project.Models;

import java.time.LocalDate;

public class UserRegistrationDto {
    private String name;
    private String email;
    private LocalDate dateOfBirth;
    private String location;
    private String gender;
    private String mobileNumber;
    private String password;
    
    
	public UserRegistrationDto() {
		super();
	}


	public UserRegistrationDto(String name, String email, LocalDate dateOfBirth, String location, String gender,
			String mobileNumber, String password) {
		super();
		this.name = name;
		this.email = email;
		this.dateOfBirth = dateOfBirth;
		this.location = location;
		this.gender = gender;
		this.mobileNumber = mobileNumber;
		this.password = password;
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


	public LocalDate getDateOfBirth() {
		return dateOfBirth;
	}


	public void setDateOfBirth(LocalDate dateOfBirth) {
		this.dateOfBirth = dateOfBirth;
	}


	public String getLocation() {
		return location;
	}


	public void setLocation(String location) {
		this.location = location;
	}


	public String getGender() {
		return gender;
	}


	public void setGender(String gender) {
		this.gender = gender;
	}


	public String getMobileNumber() {
		return mobileNumber;
	}


	public void setMobileNumber(String mobileNumber) {
		this.mobileNumber = mobileNumber;
	}


	public String getPassword() {
		return password;
	}


	public void setPassword(String password) {
		this.password = password;
	}
	
    
    
}