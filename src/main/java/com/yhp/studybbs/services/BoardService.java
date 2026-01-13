package com.yhp.studybbs.services;

import com.yhp.studybbs.entities.BoardEntity;
import com.yhp.studybbs.mappers.BoardMapper;
import com.yhp.studybbs.validators.BoardValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BoardService {
    private final BoardMapper boardMapper;

    public BoardEntity[] getAll() {
        return this.boardMapper.selectAll();
    }

    public BoardEntity getBoardById(String id) {
        if (!BoardValidator.validateId(id)) {
            return null;
        }
        return this.boardMapper.selectById(id);
    }
}