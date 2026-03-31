package com.carconnect.backend.service;

import com.carconnect.backend.model.Seller;
import com.carconnect.backend.repository.SellerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SellerService {
    @Autowired
    private SellerRepository sellerRepository;

    public Seller saveSeller(Seller seller) {
        return sellerRepository.save(seller);
    }

    public Seller getSellerByEmail(String email) {
        return sellerRepository.findByEmail(email);
    }

    public List<Seller> getAllSellers() {
        return sellerRepository.findAll();
    }
}
