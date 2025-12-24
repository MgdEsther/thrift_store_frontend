package com.yourcompany.thriftstore;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = "com.yourcompany.thriftstore")
public class OnlineThriftStoreApplication {

	public static void main(String[] args) {
		SpringApplication.run(OnlineThriftStoreApplication.class, args);
	}

}
