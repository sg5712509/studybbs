package com.yhp.studybbs.mappers;

import com.yhp.studybbs.entities.CommentEntity;
import com.yhp.studybbs.vos.CommentVo;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CommentMapper {
    int delete(@Param(value = "id") int id);

    int insert(@Param(value = "comment") CommentEntity comment);

    CommentEntity selectById(@Param(value = "id") int id);

    CommentVo[] selectAllByArticleId(@Param(value = "articleId") int articleId);

    int update(@Param(value = "comment") CommentEntity comment);
}