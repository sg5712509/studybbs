package com.yhp.studybbs.services;

import com.yhp.studybbs.entities.CommentEntity;
import com.yhp.studybbs.entities.UserEntity;
import com.yhp.studybbs.mappers.ArticleMapper;
import com.yhp.studybbs.mappers.CommentMapper;
import com.yhp.studybbs.results.CommonResult;
import com.yhp.studybbs.results.Result;
import com.yhp.studybbs.results.comment.DeleteResult;
import com.yhp.studybbs.results.comment.ModifyResult;
import com.yhp.studybbs.results.comment.WriteResult;
import com.yhp.studybbs.validators.CommentValidator;
import com.yhp.studybbs.vos.CommentVo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class CommentService {
    private final ArticleMapper articleMapper;
    private final CommentMapper commentMapper;

    public Result delete(UserEntity sessionUser, int id) {
        if (sessionUser == null) {
            return DeleteResult.FAILURE_SESSION;
        }
        if (id < 1) {
            return CommonResult.FAILURE;
        }
        CommentEntity dbComment = this.commentMapper.selectById(id);
        if (dbComment == null) {
            return CommonResult.FAILURE;
        }
        if (!dbComment.getUserEmail().equals(sessionUser.getEmail())) {
            return DeleteResult.FAILURE_SESSION;
        }
        return this.commentMapper.delete(id) > 0
                ? CommonResult.SUCCESS
                : CommonResult.FAILURE;
    }

    public Result modify(UserEntity sessionUser, CommentEntity comment) {
        if (sessionUser == null) {
            return ModifyResult.FAILURE_SESSION;
        }
        if (comment == null ||
                comment.getId() < 1 ||
                !CommentValidator.validateContent(comment)) {
            return CommonResult.FAILURE;
        }
        CommentEntity dbComment = this.commentMapper.selectById(comment.getId());
        if (dbComment == null) {
            return CommonResult.FAILURE;
        }
        if (!dbComment.getUserEmail().equals(sessionUser.getEmail())) {
            return ModifyResult.FAILURE_SESSION;
        }
        dbComment.setContent(comment.getContent());
        dbComment.setUpdatedAt(LocalDateTime.now());
        return this.commentMapper.update(dbComment) > 0
                ? CommonResult.SUCCESS
                : CommonResult.FAILURE;
    }

    public CommentVo[] getCommentsByArticleId(UserEntity sessionUser, int articleId) {
        if (articleId < 1) {
            return new CommentVo[0];
        }
        CommentVo[] comments = this.commentMapper.selectAllByArticleId(articleId);
        for (CommentVo comment : comments) {
            comment.setOwner(sessionUser != null && sessionUser.getEmail().equals(comment.getUserEmail()));
        }
        return comments;
    }

    public Result write(UserEntity sessionUser, CommentEntity comment) {
        if (sessionUser == null) {
            return WriteResult.FAILURE_SESSION;
        }
        if (comment == null ||
                comment.getArticleId() < 1 ||
                !CommentValidator.validateContent(comment)) {
            return CommonResult.FAILURE;
        }
        if (this.articleMapper.selectById(comment.getArticleId()) == null) {
            return WriteResult.FAILURE_ARTICLE_DELETED;
        }
        comment.setUserEmail(sessionUser.getEmail());
        comment.setCreatedAt(LocalDateTime.now());
        comment.setUpdatedAt(null);
        return this.commentMapper.insert(comment) > 0
                ? CommonResult.SUCCESS
                : CommonResult.FAILURE;
    }
}