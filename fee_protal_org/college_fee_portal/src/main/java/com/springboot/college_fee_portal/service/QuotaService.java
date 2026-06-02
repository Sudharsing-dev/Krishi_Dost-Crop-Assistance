package com.springboot.college_fee_portal.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.springboot.college_fee_portal.Entity.Quota;
import com.springboot.college_fee_portal.repository.QuotaRepository;

@Service
public class QuotaService {

    private final QuotaRepository quotaRepository;

    public QuotaService(QuotaRepository quotaRepository) {
        this.quotaRepository = quotaRepository;
    }

    public List<Quota> getAllQuotas() {
        return quotaRepository.findAll();
    }

    public Quota save(Quota quota) {
        return quotaRepository.save(quota);
    }
}
