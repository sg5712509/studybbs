package com.yhp.studybbs.mappers;

import com.yhp.studybbs.entities.ArticleEntity;
import com.yhp.studybbs.vos.ArticleVo;
import com.yhp.studybbs.vos.BoardPageVo;
import com.yhp.studybbs.vos.BoardSearchVo;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ArticleMapper {
    int delete(@Param(value = "id") int id);

    int insert(@Param(value = "article") ArticleEntity article);

    ArticleVo selectById(@Param(value = "id") int id);

    ArticleVo[] selectAllByBoardId(@Param(value = "boardPage")BoardPageVo boardPage,
                                   @Param(value = "boardId") String boardId);

    ArticleVo[] selectAllByBoardSearch(@Param(value = "boardPage") BoardPageVo boardPage,
                                       @Param(value = "boardSearch")BoardSearchVo boardSearchVo);

    int selectCountByBoardId(@Param(value = "boardId") String boardId);

    int selectCountByBoardSearch(@Param(value = "boardSearch")BoardSearchVo boardSearchVo);

    int update(@Param(value = "article") ArticleEntity article);
}