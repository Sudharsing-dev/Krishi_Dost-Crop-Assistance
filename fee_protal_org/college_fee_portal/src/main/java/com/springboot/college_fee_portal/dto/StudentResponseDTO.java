package com.springboot.college_fee_portal.dto;

public class StudentResponseDTO {

	private Long id;
	private String Name;
	private String RollNumber;
	private String email;
	private Long quotaId;
	private String quotaName;
	private String department;
	private String year;
	private String course;
	private String mobileNumber;

	public String getQuotaName() {
		return quotaName;
	}

	public void setQuotaName(String quotaName) {
		this.quotaName = quotaName;
	}

	public Long getQuotaId() {
		return quotaId;
	}

	public void setQuotaId(Long quotaId) {
		this.quotaId = quotaId;
	}

	public StudentResponseDTO(Long id, String name, String rollNumber, String email, Long quotaId) {
		super();
		this.id = id;
		Name = name;
		RollNumber = rollNumber;
		this.email = email;
		this.quotaId = quotaId;
	}

	public StudentResponseDTO(Long id, String name, String rollNumber, String email) {
		super();
		this.id = id;
		Name = name;
		RollNumber = rollNumber;
		this.email = email;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return Name;
	}

	public void setName(String name) {
		Name = name;
	}

	public String getRollNumber() {
		return RollNumber;
	}

	public void setRollNumber(String rollNumber) {
		RollNumber = rollNumber;
	}

	public StudentResponseDTO(Long id, String name, String rollNumber) {
		super();
		this.id = id;
		Name = name;
		RollNumber = rollNumber;
	}

	public StudentResponseDTO() {
		super();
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

}
