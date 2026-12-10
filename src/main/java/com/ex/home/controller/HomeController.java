package com.ex.home.controller;

import com.ex.home.service.HomeService;
import com.ex.home.vo.HomeVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class HomeController {

    private final HomeService homeService;

    // 목록 조회
    @GetMapping("/homeList")
    public List<HomeVO> list() {
        return homeService.getHomeList();
    }


}
