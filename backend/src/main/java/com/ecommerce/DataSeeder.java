package com.ecommerce;

import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.Arrays;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner initData(ProductRepository productRepository) {
        return args -> {
            if (productRepository.count() == 0) {
                Product p1 = new Product(
                        "Smartphone X",
                        "Latest model with high-resolution camera and long battery life.",
                        new BigDecimal("999.99"),
                        "https://images.unsplash.com/photo-1598327105666-5b89351aff70?auto=format&fit=crop&q=80&w=800");

                Product p2 = new Product(
                        "Laptop Pro",
                        "Powerful laptop for professionals and gamers.",
                        new BigDecimal("1499.50"),
                        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800");

                Product p3 = new Product(
                        "Wireless Headphones",
                        "Noise-cancelling over-ear headphones with premium sound.",
                        new BigDecimal("299.00"),
                        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800");

                Product p4 = new Product(
                        "Smart Watch",
                        "Track your fitness and stay connected on the go.",
                        new BigDecimal("199.99"),
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800");

                Product p5 = new Product(
                        "Gaming Console",
                        "Next-gen gaming experience with 4K support.",
                        new BigDecimal("499.00"),
                        "https://images.unsplash.com/photo-1486401899868-0e435ed85128?auto=format&fit=crop&q=80&w=800");

                productRepository.saveAll(Arrays.asList(p1, p2, p3, p4, p5));
                System.out.println("Seeding data: Added 5 sample products.");
            } else {
                System.out.println("Data seeding skipped: Products already exist.");
            }
        };
    }
}
