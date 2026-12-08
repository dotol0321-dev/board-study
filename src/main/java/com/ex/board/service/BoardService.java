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

    public List<BoardVO> getBoardList() {
        return boardMapper.selectBoardList();
    }

    @Transactional
    public BoardVO getBoard(Long boardId) {
        boardMapper.updateViewCount(boardId);
        return boardMapper.selectBoard(boardId);
    }

    public Long insertBoard(BoardVO boardVO) {
        boardMapper.insertBoard(boardVO);
        return boardVO.getBoardId();
    }


}
