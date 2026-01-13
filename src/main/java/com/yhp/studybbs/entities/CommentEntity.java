package com.yhp.studybbs.entities;

import lombok.*;
import lombok.experimental.SuperBuilder;

import java.time.LocalDateTime;

@SuperBuilder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode(of = "id")
public class CommentEntity {
    private int id;
    private int articleId;
    private String userEmail;
    private Integer commentId;
    private String content;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}