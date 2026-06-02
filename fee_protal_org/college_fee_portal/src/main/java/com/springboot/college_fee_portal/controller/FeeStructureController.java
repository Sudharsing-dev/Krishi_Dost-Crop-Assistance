package com.springboot.college_fee_portal.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springboot.college_fee_portal.dto.FeeStructureResponseDTO;
import com.springboot.college_fee_portal.service.FeeStructureService;

@RestController
@RequestMapping("/api/fee-structures")
public class FeeStructureController {

	private final FeeStructureService feeStructureService;

	public FeeStructureController(FeeStructureService feeStructureService) {
		this.feeStructureService = feeStructureService;
	}

	@GetMapping("/quota/{quotaId}")
	public List<FeeStructureResponseDTO> getFeeStructureByQuota(
			@PathVariable Long quotaId) {

		return feeStructureService.getFeeStructureByQuota(quotaId);
	}

}
