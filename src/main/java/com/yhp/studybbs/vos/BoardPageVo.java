package com.yhp.studybbs.vos;

import lombok.Getter;

@Getter
public class BoardPageVo {
    private final int rowCount = 10;
    private final int anchorCount = 10;
    private final int minPage = 1;
    private final int maxPage;
    private final int startPage;
    private final int endPage;
    private final int totalCount;
    private final int requestPage;
    private final int dbOffset;

    public BoardPageVo(int requestPage, int totalCount) {
        this.requestPage = requestPage;
        this.totalCount = totalCount;
        this.maxPage = totalCount / this.rowCount + (totalCount % this.rowCount == 0 ? 0 : 1);
        this.startPage = (requestPage / this.anchorCount) * this.anchorCount + 1;
        this.endPage = Math.min(this.maxPage, this.startPage + (this.anchorCount - 1));
        this.dbOffset = (this.requestPage - 1) * this.rowCount;
    }
}