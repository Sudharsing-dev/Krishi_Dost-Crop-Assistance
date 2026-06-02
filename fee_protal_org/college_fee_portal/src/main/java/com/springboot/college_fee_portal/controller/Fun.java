package com.springboot.college_fee_portal.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/fun")
public class Fun {

	@GetMapping
	public String fun() {
		return "summa";
	}
}
