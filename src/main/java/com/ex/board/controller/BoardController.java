package com.ex.board.controller;

import com.ex.board.service.BoardService;
import com.ex.board.vo.BoardVO;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController                     // 결과를 Json으로 응답
@RequestMapping("/api/boards")   // 이 컨트롤러의 기본 주소
@RequiredArgsConstructor
public class BoardController {

    private final BoardService boardService;

    @GetMapping                 // GET: /api/boards 요청이 오면 실행
    public List<BoardVO> list() {
        return boardService.getBoardList();
    }

    @GetMapping("/{id}")
    public BoardVO getBoard(@PathVariable Long id) {
        return boardService.getBoard(id);
    }

}
