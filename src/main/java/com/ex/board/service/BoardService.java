package com.ex.board.service;

import com.ex.board.mapper.BoardMapper;
import com.ex.board.vo.BoardVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BoardService {

    private final BoardMapper boardMapper;

    // 목록 조회
    public List<BoardVO> getBoardList() {
        return boardMapper.selectBoardList();
    }

    // 조회수 증가 및 글 조회
    @Transactional
    public BoardVO getBoard(Long boardId) {
        boardMapper.updateViewCount(boardId);
        return boardMapper.selectBoard(boardId);
    }

    // 등록
    public Long insertBoard(BoardVO boardVO) {
        boardMapper.insertBoard(boardVO);
        return boardVO.getBoardId();
    }

    // 수정
    @Transactional
    public int updateBoard(BoardVO boardVO) {
        return boardMapper.updateBoard(boardVO);
    }

    // 수정 화면용 조회 (조회수 증가 방지)
    public BoardVO getBoardForEdit(Long boardId) {
        return boardMapper.selectBoard(boardId);
    }

    // 삭제
    @Transactional
    public int deleteBoard(Long boardId) {
        return boardMapper.deleteBoard(boardId);
    }

}
