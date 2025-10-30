package com.project1.userdata.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

//Configures CORS (Cross-Origin Resource Sharing) settings
//allows for frontend to send requests to backend 
@Configuration
public class WebConfig implements WebMvcConfigurer {
  @Override
  public void addCorsMappings(CorsRegistry registry) {
    registry.addMapping("/graphql")
      .allowedOrigins("http://localhost:5173")
      .allowedMethods("POST", "OPTIONS")
      .allowCredentials(true);
  }
}
