package com.sitemind.common.security;

import com.sitemind.company.entity.Company;
import com.sitemind.user.entity.User;

public interface CurrentUserService {

    User getCurrentUser();

    Company getCurrentCompany();

}