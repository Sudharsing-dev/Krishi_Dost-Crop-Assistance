package com.springboot.college_fee_portal.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name="fee_structure")
public class FeeStructure {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long id;	
	

	
	public Quota getQuota() {
		return quota;
	}
	public void setQuota(Quota quota) {
		this.quota = quota;
	}
	
	public FeeComponent getFeecomponent() {
		return feecomponent;
	}
	public void setFeecomponent(FeeComponent feecomponent) {
		this.feecomponent = feecomponent;
	}

	private Double amount;
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public Double getAmount() {
		return amount;
	}
	public void setAmount(Double amount) {
		this.amount = amount;
	}
	
	@ManyToOne
	@JoinColumn(name="quota_id")
	private Quota quota;
	
	@ManyToOne
	@JoinColumn(name="component_id")
	private FeeComponent feecomponent;
	
}
