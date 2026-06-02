package com.springboot.college_fee_portal.scheduler;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.springboot.college_fee_portal.service.EmailService;
import com.springboot.college_fee_portal.repository.FeeRepository;
import com.springboot.college_fee_portal.Entity.Fee;
import java.time.LocalDate;
import java.util.List;

@Component
public class EmailScheduler {

	@Autowired
	private EmailService emailService; // Directly inject the class

	@Scheduled(cron = "0 0/1000 * * * ?") // every 10 minutes
	public void sendScheduledEmail() {

		// List of recipients
		String[] recipients = { "sudharsing390@gmail.com" };

		emailService.sendEmail(recipients, "Scheduled Email from Spring Boot",
				"Hello! This is a scheduled email sent automatically every 10 minutes.");
	}
}