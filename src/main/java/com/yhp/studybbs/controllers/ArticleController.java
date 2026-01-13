package com.yhp.studybbs.controllers;

import com.yhp.studybbs.entities.ArticleEntity;
import com.yhp.studybbs.entities.BoardEntity;
import com.yhp.studybbs.entities.UserEntity;
import com.yhp.studybbs.results.CommonResult;
import com.yhp.studybbs.results.Result;
import com.yhp.studybbs.services.ArticleService;
import com.yhp.studybbs.services.BoardService;
import com.yhp.studybbs.services.UserService;
import com.yhp.studybbs.vos.ArticleVo;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.tuple.Pair;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import java.util.HashMap;
import java.util.Map;

@Controller
@RequestMapping(value = "/article")
@RequiredArgsConstructor
public class ArticleController {
    private final ArticleService articleService;
    private final BoardService boardService;

    @RequestMapping(value = "/",
            method = RequestMethod.DELETE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public Map<String, Object> deleteArticle(@SessionAttribute(value = "sessionUser", required = false) UserEntity sessionUser,
                                             @RequestParam(value = "id", required = false, defaultValue = "0") int id) {
        Result result = this.articleService.deleteArticle(sessionUser, id);
        Map<String, Object> response = new HashMap<>();
        response.put(Result.KEY, result.name());
        return response;
    }

    @RequestMapping(value = "/",
            method = RequestMethod.GET,
            produces = MediaType.TEXT_HTML_VALUE)
    public ModelAndView getArticle(@RequestParam(value = "id", required = false, defaultValue = "0") int id,
                                   ModelAndView modelAndView) {
        ArticleVo article = this.articleService.getArticleById(id);
        modelAndView.addObject("article", article);
        if (article != null) {
            BoardEntity board = this.boardService.getBoardById(article.getBoardId());
            modelAndView.addObject("board", board);
        }
        modelAndView.setViewName("article/article");
        return modelAndView;
    }

    @RequestMapping(value = "/",
            method = RequestMethod.PATCH,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public Map<String, Object> patchArticle(@SessionAttribute(value = "sessionUser", required = false) UserEntity sessionUser,
                                            ArticleEntity article) {
        Result result = this.articleService.modify(sessionUser, article);
        Map<String, Object> response = new HashMap<>();
        response.put(Result.KEY, result.name());
        return response;
    }

    @RequestMapping(value = "/",
            method = RequestMethod.POST,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public Map<String, Object> postArticle(@SessionAttribute(value = "sessionUser", required = false) UserEntity sessionUser,
                                           ArticleEntity article) {
        Pair<Result, ArticleEntity> result = this.articleService.write(sessionUser, article);
        Map<String, Object> response = new HashMap<>();
        response.put("result", result.getLeft());
        if (result.getLeft() == CommonResult.SUCCESS) {
            response.put("id", result.getRight().getId());
        }
        return response;
    }

    @RequestMapping(value = "/modify",
            method = RequestMethod.GET,
            produces = MediaType.TEXT_HTML_VALUE)
    public ModelAndView getModify(@RequestParam(value = "id", required = false, defaultValue = "0") int id,
                                  ModelAndView modelAndView) {
        ArticleEntity article = this.articleService.getArticleById(id);
        modelAndView.addObject("article", article);
        if (article != null) {
            modelAndView.addObject("board", this.boardService.getBoardById(article.getBoardId()));
        }
        modelAndView.setViewName("article/modify");
        return modelAndView;
    }

    @RequestMapping(value = "/write",
            method = RequestMethod.GET,
            produces = MediaType.TEXT_HTML_VALUE)
    public ModelAndView getWrite(@RequestParam(value = "boardId", required = false) String boardId,
                                 ModelAndView modelAndView) {
        BoardEntity board = this.boardService.getBoardById(boardId);
        modelAndView.addObject("board", board);
        modelAndView.setViewName("article/write");
        return modelAndView;
    }
}