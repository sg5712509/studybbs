package com.yhp.studybbs.services;

import com.yhp.studybbs.entities.UserEntity;
import com.yhp.studybbs.mappers.UserMapper;
import com.yhp.studybbs.results.CommonResult;
import com.yhp.studybbs.results.Result;
import com.yhp.studybbs.validators.UserValidator;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.tuple.Pair;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserMapper userMapper;

    public UserEntity getUserByEmail(String email) {
        if (!UserValidator.validateEmail(email)) {
            return null;
        }
        return this.userMapper.selectByEmail(email);
    }

    public Pair<Result, UserEntity> login(String email, String password) {
        if (!UserValidator.validateEmail(email) || !UserValidator.validatePassword(password)) {
            return Pair.of(CommonResult.FAILURE, null);
        }
        UserEntity dbUser = this.userMapper.selectByEmail(email);
        if (dbUser == null || !BCrypt.checkpw(password, dbUser.getPassword())) {
            return Pair.of(CommonResult.FAILURE, null);
        }
        return Pair.of(CommonResult.SUCCESS, dbUser);
    }
}