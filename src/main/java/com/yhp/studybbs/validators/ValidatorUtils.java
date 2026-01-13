package com.yhp.studybbs.validators;

import lombok.NonNull;
import lombok.experimental.UtilityClass;

@UtilityClass
public class ValidatorUtils {
    public static boolean isLengthInBetween(@NonNull String str,
                                            int min,
                                            int max) {
        return str.length() >= min && str.length() <= max;
    }
}