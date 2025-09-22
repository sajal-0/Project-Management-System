package com.example.Project.Models;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "user")
public class User {

	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    private String name;
	    
	    @Column(unique = true, nullable = false)
	    private String email;

	    private LocalDate dateOfBirth;
	    private String location;
	    private String gender;

	    @Column(unique = true)
	    private String mobileNumber;

	    private String password; // stored in hashed form

	    // Future proof: role field (USER, ADMIN)
	    @Enumerated(EnumType.STRING)
	    private Role role = Role.USER;

	    // Relationships
	    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
	    private List<Project> projects = new ArrayList<>();

	    
	    
		public User() {
			super();
		}

		public User(Long id, String name, String email, LocalDate dateOfBirth, String location, String gender,
				String mobileNumber, String password, Role role, List<Project> projects) {
			super();
			this.id = id;
			this.name = name;
			this.email = email;
			this.dateOfBirth = dateOfBirth;
			this.location = location;
			this.gender = gender;
			this.mobileNumber = mobileNumber;
			this.password = password;
			this.role = role;
			this.projects = projects;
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

		public Role getRole() {
			return role;
		}

		public void setRole(Role role) {
			this.role = role;
		}

		public List<Project> getProjects() {
			return projects;
		}

		public void setProjects(List<Project> projects) {
			this.projects = projects;
		}
	    
	    

    
}
