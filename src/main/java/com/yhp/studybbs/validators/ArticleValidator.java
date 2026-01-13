package com.yhp.studybbs.validators;

import com.yhp.studybbs.entities.ArticleEntity;
import lombok.NonNull;
import lombok.experimental.UtilityClass;

@UtilityClass
public class ArticleValidator {
    public static final String TITLE_REGEX = "^.{1,100}$";
    public static final String CONTENT_REGEX = "^.{1,50000}$";

    public static boolean validateTitle(String title) {
        return title != null && title.matches(TITLE_REGEX);
    }

    public static boolean validateTitle(@NonNull ArticleEntity article) {
        return validateTitle(article.getTitle());
    }

    public static boolean validateContent(String content) {
        return content != null && content.matches(CONTENT_REGEX);
    }

    public static boolean validateContent(@NonNull ArticleEntity article) {
        return validateContent(article.getContent());
    }
}