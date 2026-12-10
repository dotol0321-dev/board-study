package com.ex.home.mapper;

import com.ex.home.vo.HomeVO;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface HomeMapper {

    // 목록 조회
    List<HomeVO> selectHomeList();

    // 글 등록

    // 글 상세 조회

    // 조회수

    // 글 수정

    // 글 삭제

}
