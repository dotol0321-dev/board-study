package com.ex.board.mapper;

import com.ex.board.vo.BoardVO;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper     // Mybatis가 이 인터페이스를 찾아서 xml과 연결
public interface BoardMapper {
    List<BoardVO> selectBoardList();    // 메서드 이름 = xml의 id
}
