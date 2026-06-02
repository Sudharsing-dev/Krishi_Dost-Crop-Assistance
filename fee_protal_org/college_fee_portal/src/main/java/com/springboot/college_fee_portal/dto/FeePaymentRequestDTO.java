package com.springboot.college_fee_portal.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class FeePaymentRequestDTO {

    @JsonProperty("paidAmount")
    private Double paidAmount;

    public FeePaymentRequestDTO() {
    }

    public Double getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(Double paidAmount) {
        this.paidAmount = paidAmount;
    }
}
