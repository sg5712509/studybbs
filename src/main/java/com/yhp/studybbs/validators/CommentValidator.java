package com.yhp.studybbs.validators;

import com.yhp.studybbs.entities.CommentEntity;
import lombok.NonNull;
import lombok.experimental.UtilityClass;

@UtilityClass
public class CommentValidator {
    public static final String CONTENT_REGEX = "^.{1,100}$";

    public static boolean validateContent(String content) {
        return content != null && content.matches(CONTENT_REGEX);
    }

    public static boolean validateContent(@NonNull CommentEntity comment) {
        return validateContent(comment.getContent());
    }
}
