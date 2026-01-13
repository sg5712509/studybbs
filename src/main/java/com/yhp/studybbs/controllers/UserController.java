package com.yhp.studybbs.controllers;

import com.yhp.studybbs.entities.UserEntity;
import com.yhp.studybbs.results.CommonResult;
import com.yhp.studybbs.results.Result;
import com.yhp.studybbs.services.BoardService;
import com.yhp.studybbs.services.UserService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.tuple.Pair;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.servlet.ModelAndView;

import java.util.HashMap;
import java.util.Map;

@Controller
@RequiredArgsConstructor
@RequestMapping(value = "/user")
public class UserController {
    private final BoardService boardService;
    private final UserService userService;

    @RequestMapping(value = "/login",
            method = RequestMethod.GET,
            produces = MediaType.TEXT_HTML_VALUE)
    public ModelAndView getLogin(ModelAndView modelAndView) {
        System.out.println("컨트롤러 도착");
        modelAndView.setViewName("user/login");
        return modelAndView;
    }

    @RequestMapping(value = "/login",
            method = RequestMethod.POST,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public Map<String, Object> postLogin(@RequestParam(value = "email", required = false) String email,
                                         @RequestParam(value = "password", required = false) String password,
                                         HttpSession session) {
        Pair<Result, UserEntity> result = this.userService.login(email, password);
        if (result.getLeft() == CommonResult.SUCCESS) {
            session.setAttribute("sessionUser", result.getRight());
        }
        Map<String, Object> response = new HashMap<>();
        response.put(Result.KEY, result.getLeft().name());
        return response;
    }

    @RequestMapping(value = "/logout",
            method = RequestMethod.GET,
            produces = MediaType.TEXT_HTML_VALUE)
    public ModelAndView getLogout(ModelAndView modelAndView,
                                  HttpSession session) {
        session.setAttribute("sessionUser", null);
        modelAndView.setViewName("redirect:/user/login");
        return modelAndView;
    }
}


















