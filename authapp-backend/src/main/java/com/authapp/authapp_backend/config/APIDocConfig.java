package com.authapp.authapp_backend.config;


import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.hibernate.annotations.ConcreteProxy;

@ConcreteProxy
@OpenAPIDefinition(
        info = @Info(
               title = "Auth Application build by Yogesh Ahire.",
               description = "Generic auth app that can be used with any application.",
                contact = @Contact(
                        name = "Yogesh Prakash Ahire",
                        url = "https://Yogesh23.vercel.app",
                        email = "support@yogesh23tech.com"
                ),
                version = "1.0",
                summary = "This app is very useful if you don't want to create auth app from scratch"
        ),
        security = {
              @SecurityRequirement(
                      name = "bearerAuth"
              )
        }

)

@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer", //authorization: Bearer tokenkajdfjkj
        bearerFormat = "JWT"
)
class APIDocConfig {
}
