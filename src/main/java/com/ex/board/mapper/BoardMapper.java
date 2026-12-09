package com.ex.board.mapper;

import com.ex.board.vo.BoardVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper     // Mybatis가 이 인터페이스를 찾아서 xml과 연결
public interface BoardMapper {
    // 목록 조회
    List<BoardVO> selectBoardList();    // 메서드 이름 = xml의 id

    // 상세 조회
    BoardVO selectBoard(Long boardId);

    // 조회수 증가
    int updateViewCount(Long boardId);

    // 등록
    int insertBoard(BoardVO boardVO);

    // 수정
    int updateBoard(BoardVO boardVO);

    // 삭제
    int deleteBoard(Long boardId);
}
