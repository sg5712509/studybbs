package com.yhp.studybbs.controllers;

import com.yhp.studybbs.entities.BoardEntity;
import com.yhp.studybbs.services.ArticleService;
import com.yhp.studybbs.services.BoardService;
import com.yhp.studybbs.vos.ArticleVo;
import com.yhp.studybbs.vos.BoardPageVo;
import com.yhp.studybbs.vos.BoardSearchVo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.ModelAndView;

@Controller
@RequestMapping(value = "/board")
@RequiredArgsConstructor
public class BoardController {
    private final ArticleService articleService;
    private final BoardService boardService;

    @RequestMapping(value = "/list",
            method = RequestMethod.GET,
            produces = MediaType.TEXT_HTML_VALUE)
    public ModelAndView getList(@RequestParam(value = "id", required = false) String id,
                                @RequestParam(value = "page", required = false, defaultValue = "1") int requestPage,
                                BoardSearchVo boardSearchVo,
                                ModelAndView modelAndView) {
        BoardEntity board = this.boardService.getBoardById(id);
        modelAndView.addObject("board", board);
        if (board != null) {
            boolean isSearching = boardSearchVo.getBy() != null && boardSearchVo.getKeyword() != null;
            int totalCount = isSearching
                    ? this.articleService.getCountByBoardSearch(boardSearchVo)
                    : this.articleService.getCountByBoardId(id);
            BoardPageVo boardPageVo = new BoardPageVo(requestPage, totalCount);
            ArticleVo[] articles = isSearching
                    ? this.articleService.getAllByBoardSearch(boardPageVo, boardSearchVo)
                    : this.articleService.getAllByBoardId(boardPageVo, id);
            modelAndView.addObject("boardPageVo", boardPageVo);
            modelAndView.addObject("boardSearchVo", boardSearchVo);
            modelAndView.addObject("articles", articles);
        }
        modelAndView.setViewName("board/list");
        return modelAndView;
    }
}