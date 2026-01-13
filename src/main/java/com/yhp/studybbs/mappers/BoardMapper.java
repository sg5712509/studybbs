package com.yhp.studybbs.mappers;

import com.yhp.studybbs.entities.BoardEntity;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface BoardMapper {
    BoardEntity[] selectAll();

    BoardEntity selectById(@Param(value = "id") String id);
}
