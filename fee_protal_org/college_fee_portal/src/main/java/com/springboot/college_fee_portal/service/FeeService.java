package com.springboot.college_fee_portal.service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.springboot.college_fee_portal.Entity.Fee;
import com.springboot.college_fee_portal.Entity.FeeStructure;
import com.springboot.college_fee_portal.Entity.Payment;
import com.springboot.college_fee_portal.Entity.Student;
import com.springboot.college_fee_portal.dto.FeePaymentResponseDTO;
import com.springboot.college_fee_portal.dto.FeeRequestDTO;
import com.springboot.college_fee_portal.dto.FeeResponseDTO;
import com.springboot.college_fee_portal.dto.PendingDetailsResponseDTO;
import com.springboot.college_fee_portal.exception.ResourceNotFoundException;
import com.springboot.college_fee_portal.repository.FeeRepository;
import com.springboot.college_fee_portal.repository.FeeStructureRepository;
import com.springboot.college_fee_portal.repository.PaymentRepository;
import com.springboot.college_fee_portal.repository.StudentRepository;
import com.springboot.college_fee_portal.repository.QuotaRepository;

@Service
@Transactional
public class FeeService {

    private final FeeRepository feeRepository;
    private final StudentRepository studentRepository;
    private final PaymentRepository paymentRepository;
    private final FeeStructureRepository feeStructureRepository;
    private final QuotaRepository quotaRepository;

    public FeeService(
            FeeRepository feeRepository,
            StudentRepository studentRepository,
            PaymentRepository paymentRepository,
            FeeStructureRepository feeStructureRepository,
            QuotaRepository quotaRepository) {

        this.feeRepository = feeRepository;
        this.studentRepository = studentRepository;
        this.paymentRepository = paymentRepository;
        this.feeStructureRepository = feeStructureRepository;
        this.quotaRepository = quotaRepository;
    }

    // =====================================================
    // GET FEE BY STUDENT ID
    // =====================================================
    public FeeResponseDTO getFeeByStudentId(Long studentId) {

        Fee fee = feeRepository.findByStudentId(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Fee not found for student ID: " + studentId));

        applyPenaltyIfRequired(fee);
        feeRepository.save(fee);

        return mapToFeeResponse(fee);
    }

    // =====================================================
    // PAY FEE (BY FEE ID)
    // =====================================================
    public void payFee(Long feeId, Double amount) {

        Fee fee = feeRepository.findById(feeId)
                .orElseThrow(() -> new ResourceNotFoundException("Fee not found with ID: " + feeId));

        applyPenaltyIfRequired(fee);

        if (amount == null || amount <= 0) {
            throw new RuntimeException("Payment amount must be greater than zero");
        }

        if (fee.getPendingAmount() <= 0) {
            throw new RuntimeException("No pending fee to pay");
        }

        if (amount > fee.getPendingAmount()) {
            throw new RuntimeException(
                    "Overpayment not allowed. Pending: " + fee.getPendingAmount());
        }

        // Update fee
        fee.setPaidAmount(fee.getPaidAmount() + amount);
        fee.setPendingAmount(fee.getPendingAmount() - amount);
        feeRepository.save(fee);

        // Save payment history
        Payment payment = new Payment();
        payment.setStudent(fee.getStudent());
        payment.setAmountPaid(amount);
        payment.setDate(LocalDate.now());

        paymentRepository.save(payment);
    }

    // =====================================================
    // GENERATE FEE FOR STUDENT
    // =====================================================
    public FeeResponseDTO generateFeeForStudent(Long studentId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + studentId));

        if (student.getQuota() == null) {
            student.setQuota(
                    quotaRepository.findAll().stream().findFirst()
                            .orElseThrow(() -> new RuntimeException("No quota found")));
            studentRepository.save(student);
        }

        List<FeeStructure> structures = feeStructureRepository.findByQuotaId(student.getQuota().getId());

        if (structures.isEmpty()) {
            throw new RuntimeException("No fee structure found for quota");
        }

        double totalFee = structures.stream()
                .mapToDouble(FeeStructure::getAmount)
                .sum();

        Fee fee = new Fee();
        fee.setStudent(student);
        fee.setTotalFee(totalFee);
        fee.setPaidAmount(0.0);
        fee.setPendingAmount(totalFee);
        fee.setDueDate(LocalDate.now().plusMonths(1));
        fee.setPenaltyAmount(0.0);

        Fee savedFee = feeRepository.save(fee);
        return mapToFeeResponse(savedFee);
    }

    // =====================================================
    // GET ALL FEES
    // =====================================================
    public List<FeeResponseDTO> getAllFees() {
        return feeRepository.findAll().stream()
                .map(this::mapToFeeResponse)
                .toList();
    }

    // =====================================================
    // PENDING DETAILS
    // =====================================================
    public PendingDetailsResponseDTO getPendingDetails(Long studentId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Fee fee = feeRepository.findByStudentId(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Fee not found"));

        List<Payment> payments = paymentRepository.findByStudentId(studentId);

        double totalPaid = payments.stream()
                .mapToDouble(Payment::getAmountPaid)
                .sum();

        List<FeePaymentResponseDTO> paymentDTOs = new ArrayList<>();
        for (Payment p : payments) {
            FeePaymentResponseDTO dto = new FeePaymentResponseDTO();
            dto.setAmountPaid(p.getAmountPaid());
            dto.setDate(p.getDate());
            paymentDTOs.add(dto);
        }

        PendingDetailsResponseDTO response = new PendingDetailsResponseDTO();
        response.setStudentId(student.getId());
        response.setStudentName(student.getName());
        response.setTotalFee(fee.getTotalFee());
        response.setPaidAmount(totalPaid);
        response.setPendingAmount(fee.getPendingAmount());
        response.setPenaltyAmount(fee.getPenaltyAmount());
        response.setDueDate(fee.getDueDate());
        response.setPayments(paymentDTOs);

        return response;
    }

    // =====================================================
    // UTIL: MAP ENTITY → DTO
    // =====================================================
    private FeeResponseDTO mapToFeeResponse(Fee fee) {

        FeeResponseDTO dto = new FeeResponseDTO();
        dto.setId(fee.getId());
        dto.setStudentId(fee.getStudent().getId());
        dto.setStudentName(fee.getStudent().getName());
        dto.setTotalFee(fee.getTotalFee());
        dto.setPaidAmount(fee.getPaidAmount());
        dto.setPendingAmount(fee.getPendingAmount());
        dto.setPenaltyAmount(fee.getPenaltyAmount());
        dto.setDueDate(fee.getDueDate());

        return dto;
    }

    // =====================================================
    // UTIL: PENALTY CHECK
    // =====================================================
    private void applyPenaltyIfRequired(Fee fee) {

        if (fee.getDueDate() == null)
            return;
        if (fee.getPendingAmount() <= 0)
            return;

        if (LocalDate.now().isAfter(fee.getDueDate())
                && fee.getPenaltyAmount() == 0) {

            double penalty = 100.0;
            fee.setPenaltyAmount(penalty);
            fee.setPendingAmount(fee.getPendingAmount() + penalty);
        }
    }
}
