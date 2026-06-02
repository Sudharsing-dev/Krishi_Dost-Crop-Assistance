package com.springboot.college_fee_portal.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Student {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	private String Name;
	private String RollNumber;
	private String department;
	private String year;
	private String Course;

	private String mobileNumber;
	private String email;

	@ManyToOne(optional = true)
	@JoinColumn(name = "quota_id", nullable = true)
	private Quota quota;

	public Long getId() {
		return id;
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

	public void setId(Long id) {
		this.id = id;
	}

	public Student(Long id, String name, String rollNumber) {
		super();
		this.id = id;
		Name = name;
		RollNumber = rollNumber;
	}

	public Student() {
		super();
	}

	public Quota getQuota() {
		return quota;
	}

	public void setQuota(Quota quota) {
		this.quota = quota;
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
		return Course;
	}

	public void setCourse(String course) {
		Course = course;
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

}
