import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {

  // RUNNING THE NESTJS SERVER
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Products API')
    .setDescription('API з Keycloak авторизацією')
    .setVersion('1.0')
    .addOAuth2(
      {
        type: 'oauth2',
        flows: {
          clientCredentials: {
            tokenUrl: 'http://127.0.0.1:8080/realms/Rikaenzhela/protocol/openid-connect/token',
            scopes: {}, 
          },
          authorizationCode: {
            authorizationUrl: 'http://127.0.0.1:8080/realms/Rikaenzhela/protocol/openid-connect/auth',
            tokenUrl: 'http://127.0.0.1:8080/realms/Rikaenzhela/protocol/openid-connect/token',
            scopes: {},
          },
        },
      },
      'keycloak',
    )
    .build();

  // Create a OpenAPI document using the SwaggerModule and the configuration defined above. Document contains info about app with configuration for OAuth2 authentication. This document is used to generate the Swagger UI, which provides an interactive interface for testing and exploring the API endpoints, including those that require authentication via Keycloak.
  const document = SwaggerModule.createDocument(app, config);

  // Set up the Swagger UI at the '/api' endpoint, allowing users to access the API documentation and test the endpoints. The swaggerOptions include an oauth2RedirectUrl, which is necessary for handling OAuth2 authentication flows when testing secured endpoints through the Swagger UI.
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      // Get a token from Keycloak and use it to authenticate requests to the secured endpoints in the Swagger UI. The oauth2RedirectUrl is the URL to which Keycloak will redirect after successful authentication, allowing the Swagger UI to capture the access token and use it for subsequent API requests.
      oauth2RedirectUrl: 'http://localhost:3001/api/oauth2-redirect.html',
    },
  });

  // RUNNING THE NESTJS SERVER
  // Open an Swagger UI in the browser at http://localhost:3001/api to interact with the API endpoints, including those that require authentication via Keycloak. The Swagger UI provides a user-friendly interface for testing and exploring the API, allowing users to authenticate and access secured endpoints as needed.
  await app.listen(3001);
}

bootstrap();