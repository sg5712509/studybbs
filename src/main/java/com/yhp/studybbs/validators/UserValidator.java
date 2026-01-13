package com.yhp.studybbs.validators;

import com.yhp.studybbs.entities.UserEntity;
import lombok.NonNull;
import lombok.experimental.UtilityClass;

@UtilityClass
public class UserValidator {
    public static final String EMAIL_REGEX = "^(?=.{8,50}$)([\\da-zA-Z_.]{4,25})@([\\da-z\\-]+\\.)?([\\da-z\\-]{2,})\\.([a-z]{2,15}\\.)?([a-z]{2,3})$";
    public static final String PASSWORD_REGEX = "^[\\da-zA-Z`~!@#$%^&*()\\-_=+\\[{\\]}\\\\|;:'\",<.>/?]{6,50}$";
    public static final String NICKNAME_REGEX = "^[\\da-zA-Z가-힣]{1,10}$";

    public static boolean validateEmail(@NonNull UserEntity user) {
        return validateEmail(user.getEmail());
    }

    public static boolean validateEmail(String email) {
        return email != null &&
                ValidatorUtils.isLengthInBetween(email, 8, 50) &&
                email.matches(EMAIL_REGEX);
    }

    public static boolean validatePassword(@NonNull UserEntity user) {
        return validatePassword(user.getPassword());
    }

    public static boolean validatePassword(String password) {
        return password != null &&
                ValidatorUtils.isLengthInBetween(password, 6, 50) &&
                password.matches(PASSWORD_REGEX);
    }

    public static boolean validateNickname(@NonNull UserEntity user) {
        return validateNickname(user.getNickname());
    }

    public static boolean validateNickname(String nickname) {
        return nickname != null &&
                ValidatorUtils.isLengthInBetween(nickname, 1, 10) &&
                nickname.matches(NICKNAME_REGEX);
    }
}