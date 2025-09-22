package com.example.Project.Models;
public class ProjectResponseDto {
    private Long id;
    private String name;
    private String description;
    private String category;
    private ProjectStatus status;
    private String comments;
    private Long userId; // Only ID, not full user object
	
    
    public ProjectResponseDto() {
		super();
	}
	public ProjectResponseDto(Long id, String name, String description, String category, ProjectStatus status,
			String comments, Long userId) {
		super();
		this.id = id;
		this.name = name;
		this.description = description;
		this.category = category;
		this.status = status;
		this.comments = comments;
		this.userId = userId;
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
	public ProjectStatus getStatus() {
		return status;
	}
	public void setStatus(ProjectStatus status) {
		this.status = status;
	}
	public String getComments() {
		return comments;
	}
	public void setComments(String comments) {
		this.comments = comments;
	}
	public Long getUserId() {
		return userId;
	}
	public void setUserId(Long userId) {
		this.userId = userId;
	}
    
    
    
}