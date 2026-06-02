package com.springboot.college_fee_portal.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.springboot.college_fee_portal.Entity.FeeStructure;
import com.springboot.college_fee_portal.dto.FeeStructureResponseDTO;
import com.springboot.college_fee_portal.repository.FeeStructureRepository;

@Service
public class FeeStructureService {
	
	private final FeeStructureRepository feeStructureRepository;
	
	public FeeStructureService(FeeStructureRepository feeStructureRepository) {
		super();
		this.feeStructureRepository = feeStructureRepository;
	}

	public List<FeeStructureResponseDTO> getFeeStructureByQuota(Long quotaId) {

	    List<FeeStructure> structures =
	            feeStructureRepository.findByQuotaId(quotaId);

	    return structures.stream().map(fs -> {
	        FeeStructureResponseDTO dto = new FeeStructureResponseDTO();
	        dto.setId(fs.getId());
	        dto.setAmount(fs.getAmount());

	        // ⭐ THIS LINE FIXES feeType
	        dto.setFeeType(fs.getFeecomponent().getName());

	        return dto;
	    }).toList();
	}

	}

