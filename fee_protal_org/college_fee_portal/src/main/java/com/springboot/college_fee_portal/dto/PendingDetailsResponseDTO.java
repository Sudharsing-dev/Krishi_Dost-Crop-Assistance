package com.springboot.college_fee_portal.dto;

import java.time.LocalDate;
import java.util.List;

public class PendingDetailsResponseDTO {

	private Long studentId;
	private String studentName;
	private Double totalFee;
	private Double paidAmount;
	private Double pendingAmount;
	private Double penaltyAmount;
	private LocalDate dueDate;

	private List<FeePaymentResponseDTO> payments;

	public Long getStudentId() {
		return studentId;
	}

	public void setStudentId(Long studentId) {
		this.studentId = studentId;
	}

	public String getStudentName() {
		return studentName;
	}

	public void setStudentName(String studentName) {
		this.studentName = studentName;
	}

	public Double getTotalFee() {
		return totalFee;
	}

	public void setTotalFee(Double totalFee) {
		this.totalFee = totalFee;
	}

	public Double getPaidAmount() {
		return paidAmount;
	}

	public void setPaidAmount(Double paidAmount) {
		this.paidAmount = paidAmount;
	}

	public Double getPendingAmount() {
		return pendingAmount;
	}

	public void setPendingAmount(Double pendingAmount) {
		this.pendingAmount = pendingAmount;
	}

	public Double getPenaltyAmount() {
		return penaltyAmount;
	}

	public void setPenaltyAmount(Double penaltyAmount) {
		this.penaltyAmount = penaltyAmount;
	}

	public LocalDate getDueDate() {
		return dueDate;
	}

	public void setDueDate(LocalDate dueDate) {
		this.dueDate = dueDate;
	}

	public List<FeePaymentResponseDTO> getPayments() {
		return payments;
	}

	public void setPayments(List<FeePaymentResponseDTO> payments) {
		this.payments = payments;
	}

	// getters & setters
}
