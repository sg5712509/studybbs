package com.yhp.studybbs.vos;

import com.yhp.studybbs.entities.ArticleEntity;
import lombok.*;
import lombok.experimental.SuperBuilder;

@SuperBuilder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode(callSuper = true)
public class ArticleVo extends ArticleEntity {
    private String userNickname;
    private int commentCount;
}



















