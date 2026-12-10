package com.ex.home.service;

import com.ex.home.mapper.HomeMapper;
import com.ex.home.vo.HomeVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HomeService {

    private final HomeMapper homeMapper;

    // 목록 조회
    public List<HomeVO> getHomeList() {
        return homeMapper.selectHomeList();
    }

}
