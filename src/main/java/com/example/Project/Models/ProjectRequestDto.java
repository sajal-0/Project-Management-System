package com.example.Project.Models;
public class ProjectRequestDto {
	    private String name;
	    private String description;
	    private String category;
    
    
    
	public ProjectRequestDto() {
		super();
	}
	public ProjectRequestDto(String name, String description, String category) {
		super();
		this.name = name;
		this.description = description;
		this.category = category;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public String getCategory() {
		return category;
	}
	public void setCategory(String category) {
		this.category = category;
	}
    
    
    
}