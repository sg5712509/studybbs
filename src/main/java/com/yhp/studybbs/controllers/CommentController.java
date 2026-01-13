package com.yhp.studybbs.controllers;

import com.yhp.studybbs.entities.CommentEntity;
import com.yhp.studybbs.entities.UserEntity;
import com.yhp.studybbs.results.Result;
import com.yhp.studybbs.services.CommentService;
import com.yhp.studybbs.vos.CommentVo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@Controller
@RequestMapping(value = "/comment")
@RequiredArgsConstructor
public class CommentController {
    private final CommentService commentService;

    @RequestMapping(value = "/",
            method = RequestMethod.DELETE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public Map<String, Object> deleteComment(@SessionAttribute(value = "sessionUser", required = false) UserEntity sessionUser,
                                             @RequestParam(value = "id", required = false, defaultValue = "0") int id) {
        Result result = this.commentService.delete(sessionUser, id);
        Map<String, Object> response = new HashMap<>();
        response.put(Result.KEY, result.name());
        return response;
    }

    @RequestMapping(value = "/",
            method = RequestMethod.PATCH,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public Map<String, Object> patchComment(@SessionAttribute(value = "sessionUser", required = false) UserEntity sessionUser,
                                            CommentEntity comment) {
        Result result = this.commentService.modify(sessionUser, comment);
        Map<String, Object> response = new HashMap<>();
        response.put(Result.KEY, result.name());
        return response;
    }

    @RequestMapping(value = "/",
            method = RequestMethod.POST,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public Map<String, Object> postComment(@SessionAttribute(value = "sessionUser", required = false) UserEntity sessionUser,
                                           CommentEntity comment) {
        Result result = this.commentService.write(sessionUser, comment);
        Map<String, Object> response = new HashMap<>();
        response.put(Result.KEY, result.name());
        return response;
    }

    @RequestMapping(value = "/all",
            method = RequestMethod.GET,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public CommentVo[] getAll(@SessionAttribute(value = "sessionUser", required = false) UserEntity sessionUser,
                              @RequestParam(value = "articleId", required = false, defaultValue = "0") int articleId) {
        return this.commentService.getCommentsByArticleId(sessionUser, articleId);
    }
}
















