package com.example.Project.Models;
public class UserResponseDto {
    private Long id;
    private String name;
    private String email;
    private String location;
    private String gender;
    private String mobileNumber;
    private Role role;
    
    
    
	public UserResponseDto() {
		super();
	}
	public UserResponseDto(Long id, String name, String email, String location, String gender, String mobileNumber,
			Role role) {
		super();
		this.id = id;
		this.name = name;
		this.email = email;
		this.location = location;
		this.gender = gender;
		this.mobileNumber = mobileNumber;
		this.role = role;
	}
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
	public Role getRole() {
		return role;
	}
	public void setRole(Role role) {
		this.role = role;
	}
    
}