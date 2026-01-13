package com.yhp.studybbs.services;

import com.yhp.studybbs.entities.ArticleEntity;
import com.yhp.studybbs.entities.BoardEntity;
import com.yhp.studybbs.entities.UserEntity;
import com.yhp.studybbs.mappers.ArticleMapper;
import com.yhp.studybbs.mappers.BoardMapper;
import com.yhp.studybbs.results.CommonResult;
import com.yhp.studybbs.results.Result;
import com.yhp.studybbs.results.article.DeleteResult;
import com.yhp.studybbs.results.article.ModifyResult;
import com.yhp.studybbs.results.article.WriteResult;
import com.yhp.studybbs.validators.ArticleValidator;
import com.yhp.studybbs.validators.BoardValidator;
import com.yhp.studybbs.vos.ArticleVo;
import com.yhp.studybbs.vos.BoardPageVo;
import com.yhp.studybbs.vos.BoardSearchVo;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.tuple.Pair;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ArticleService {
    private final ArticleMapper articleMapper;
    private final BoardMapper boardMapper;

    public Result deleteArticle(UserEntity sessionUser, int id) {
        if (id < 1) {
            return CommonResult.FAILURE;
        }
        if (sessionUser == null) {
            return DeleteResult.FAILURE_SESSION;
        }
        ArticleEntity dbArticle = this.articleMapper.selectById(id);
        if (dbArticle == null) {
            return CommonResult.FAILURE;
        }
        if (!sessionUser.isAdmin() && !dbArticle.getUserEmail().equals(sessionUser.getEmail())) {
            return DeleteResult.FAILURE_SESSION;
        }
        return this.articleMapper.delete(id) > 0
                ? CommonResult.SUCCESS
                : CommonResult.FAILURE;
    }

    public ArticleVo getArticleById(int id) {
        if (id < 1) {
            return null;
        }
        ArticleVo dbArticle = this.articleMapper.selectById(id);
        if (dbArticle == null) {
            return null;
        }
        dbArticle.setView(dbArticle.getView() + 1);
        this.articleMapper.update(dbArticle);
        return dbArticle;
    }

    public ArticleVo[] getAllByBoardId(BoardPageVo boardPageVo, String boardId) {
        if (boardId == null) {
            return new ArticleVo[0];
        }
        return this.articleMapper.selectAllByBoardId(boardPageVo, boardId);
    }

    public ArticleVo[] getAllByBoardSearch(BoardPageVo boardPageVo, BoardSearchVo boardSearchVo) {
        if (boardSearchVo == null ||
                boardSearchVo.getId() == null ||
                boardSearchVo.getBy() == null ||
                !List.of("titleContent", "title", "nickname").contains(boardSearchVo.getBy())) {
            return new ArticleVo[0];
        }
        return this.articleMapper.selectAllByBoardSearch(boardPageVo, boardSearchVo);
    }

    public int getCountByBoardId(String boardId) {
        if (boardId == null) {
            return 0;
        }
        return this.articleMapper.selectCountByBoardId(boardId);
    }

    public int getCountByBoardSearch(BoardSearchVo boardSearchVo) {
        if (boardSearchVo == null ||
                boardSearchVo.getId() == null ||
                boardSearchVo.getBy() == null ||
                !List.of("titleContent", "title", "nickname").contains(boardSearchVo.getBy())) {
            return 0;
        }
        return this.articleMapper.selectCountByBoardSearch(boardSearchVo);
    }

    public Result modify(UserEntity sessionUser, ArticleEntity article) {
        if (sessionUser == null) {
            return ModifyResult.FAILURE_SESSION;
        }
        if (article == null ||
                article.getId() < 1 ||
                !ArticleValidator.validateTitle(article) ||
                !ArticleValidator.validateContent(article)) {
            return CommonResult.FAILURE;
        }
        ArticleVo dbArticle = this.articleMapper.selectById(article.getId());
        if (dbArticle == null) {
            return CommonResult.FAILURE;
        }
        if (!dbArticle.getUserEmail().equals(sessionUser.getEmail())) {
            return CommonResult.FAILURE;
        }
        dbArticle.setTitle(article.getTitle());
        dbArticle.setContent(article.getContent());
        dbArticle.setUpdatedAt(LocalDateTime.now());
        return this.articleMapper.update(dbArticle) > 0
                ? CommonResult.SUCCESS
                : CommonResult.FAILURE;
    }

    public Pair<Result, ArticleEntity> write(UserEntity sessionUser, ArticleEntity article) {
        if (article == null ||
                !ArticleValidator.validateTitle(article) ||
                !ArticleValidator.validateContent(article) ||
                !BoardValidator.validateId(article.getBoardId())) {
            return Pair.of(CommonResult.FAILURE, null);
        }
        if (sessionUser == null) {
            return Pair.of(WriteResult.FAILURE_SESSION, null);
        }
        BoardEntity dbBoard = this.boardMapper.selectById(article.getBoardId());
        if (dbBoard == null) {
            return Pair.of(CommonResult.FAILURE, null);
        }
        if (dbBoard.isAdminOnly() && !sessionUser.isAdmin()) {
            return Pair.of(WriteResult.FAILURE_SESSION, null);
        }
        article.setUserEmail(sessionUser.getEmail());
        article.setView(0);
        article.setCreatedAt(LocalDateTime.now());
        article.setUpdatedAt(null);
        return this.articleMapper.insert(article) > 0
                ? Pair.of(CommonResult.SUCCESS, article)
                : Pair.of(CommonResult.FAILURE, null);
    }
}