package com.ex.board.controller;

import com.ex.board.service.BoardService;
import com.ex.board.vo.BoardVO;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController                     // 결과를 Json으로 응답
@RequestMapping("/api/boards")   // 이 컨트롤러의 기본 주소
@RequiredArgsConstructor
public class BoardController {

    private final BoardService boardService;

    // 목록 조회
    @GetMapping                 // GET: /api/boards 요청이 오면 실행
    public List<BoardVO> list() {
        return boardService.getBoardList();
    }

    // 상세 조회      /api/boards/3            >> 조회수 증가
    //              /api/boards/3?edit=true  >> 조회수 증가 없음 (수정 화면용)
    @GetMapping("/{id}")
    public BoardVO getBoard(@PathVariable Long id,
                            @RequestParam(defaultValue = "false") boolean edit) {
        if(edit) {
            return boardService.getBoardForEdit(id); // 수정 화면용 조회
        }
        return boardService.getBoard(id); // 조회
    }

    // 등록
    @PostMapping
    public Long insertBoard(@RequestBody BoardVO boardVO) {
        return boardService.insertBoard(boardVO);
    }

    // 수정
    @PutMapping("/{id}")
    public int updateBoard(@PathVariable Long id,           // 주소의 글 번호
                           @RequestBody BoardVO boardVO){   // 본문의 제목, 내용
        boardVO.setBoardId(id); // 주소의 번호를 VO에 넣어 줌
        return boardService.updateBoard(boardVO);
    }

    @DeleteMapping("/{id}")
    public int deleteBoard(@PathVariable Long id){
        return boardService.deleteBoard(id);
    }
}
