package com.ex.board.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class BoardVO {
    private Long boardId;
    private String title;
    private String content;
    private String writer;
    private Integer viewCnt;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm")
    private LocalDateTime regDt;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm")
    private LocalDateTime updDt;

}
