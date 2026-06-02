package com.springboot.college_fee_portal.dto;

public class StudentRequestDTO {
	private String Name;
	private String RollNumber;
	private Long quotaId;
	private String department;
	private String year;
	private String course;
	private String mobileNumber;
	private String email;
	private String password;

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public StudentRequestDTO(String name, String rollNumber, Long quotaId, String department, String year,
			String course, String mobileNumber, String email) {
		super();
		Name = name;
		RollNumber = rollNumber;
		this.quotaId = quotaId;
		this.department = department;
		this.year = year;
		this.course = course;
		this.mobileNumber = mobileNumber;
		this.email = email;
	}

	public String getDepartment() {
		return department;
	}

	public void setDepartment(String department) {
		this.department = department;
	}

	public String getYear() {
		return year;
	}

	public void setYear(String year) {
		this.year = year;
	}

	public String getCourse() {
		return course;
	}

	public void setCourse(String course) {
		this.course = course;
	}

	public String getMobileNumber() {
		return mobileNumber;
	}

	public void setMobileNumber(String mobileNumber) {
		this.mobileNumber = mobileNumber;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public Long getQuotaId() {
		return quotaId;
	}

	public void setQuotaId(Long quotaId) {
		this.quotaId = quotaId;
	}

	public String getName() {
		return Name;
	}

	public void setName(String Name) {
		this.Name = Name;
	}

	public String getRollNumber() {
		return RollNumber;
	}

	public void setRollNumber(String RollNumber) {
		this.RollNumber = RollNumber;
	}

	public StudentRequestDTO(String Name, String RollNumber) {
		super();
		this.Name = Name;
		this.RollNumber = RollNumber;
	}

	public StudentRequestDTO() {
		super();
	}

}
