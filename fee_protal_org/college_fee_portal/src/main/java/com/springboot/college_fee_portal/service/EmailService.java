package com.springboot.college_fee_portal.service;

public interface EmailService {

	void sendEmail(String[] to, String subject, String text);

}
