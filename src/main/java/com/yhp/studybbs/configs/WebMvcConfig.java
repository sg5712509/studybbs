package com.yhp.studybbs.configs;

import com.yhp.studybbs.interceptors.CommonInterceptor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(this.commonInterceptor())
                .excludePathPatterns("/assets/**")
                .excludePathPatterns("/article/assets/**")
                .excludePathPatterns("/board/assets/**")
                .excludePathPatterns("/user/assets/**");
    }

    @Bean
    public CommonInterceptor commonInterceptor() {
        return new CommonInterceptor();
    }
}