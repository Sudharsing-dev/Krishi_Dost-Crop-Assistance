package com.springboot.college_fee_portal.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.springboot.college_fee_portal.Entity.Payment;
import com.springboot.college_fee_portal.dto.FeePaymentResponseDTO;
import com.springboot.college_fee_portal.dto.FeeSummaryDTO;
import com.springboot.college_fee_portal.repository.PaymentRepository;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;

    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public List<FeePaymentResponseDTO> getPaymentsByStudent(Long studentId) {
        List<Payment> payments = paymentRepository.findByStudentId(studentId);
        return convertToDTOList(payments);
    }

    public List<FeePaymentResponseDTO> getAllPayments() {
        List<Payment> payments = paymentRepository.findAll();
        return convertToDTOList(payments);
    }
    
    public FeeSummaryDTO getFeeSummary(Long studentId, double totalFee) {

        List<Payment> payments = paymentRepository.findByStudentId(studentId);

        double paidAmount = payments.stream()
                .mapToDouble(Payment::getAmountPaid)
                .sum();

        double remaining = totalFee - paidAmount;

        FeeSummaryDTO dto = new FeeSummaryDTO();
        dto.setTotalAmount(totalFee);
        dto.setPaidAmount(paidAmount);
        dto.setRemainingAmount(remaining);

        if (remaining <= 0) {
            dto.setStatus("PAID");
        } else if (paidAmount > 0) {
            dto.setStatus("PARTIAL");
        } else {
            dto.setStatus("DUE");
        }

        return dto;
    }

    private List<FeePaymentResponseDTO> convertToDTOList(List<Payment> payments) {
        List<FeePaymentResponseDTO> response = new ArrayList<>();
        for (Payment payment : payments) {
            FeePaymentResponseDTO dto = new FeePaymentResponseDTO();
            dto.setId(payment.getId());
            dto.setAmountPaid(payment.getAmountPaid());
            dto.setDate(payment.getDate());
            if (payment.getStudent() != null) {
                dto.setStudentName(payment.getStudent().getName());
            }
            response.add(dto);
        }
        return response;
    }
}
