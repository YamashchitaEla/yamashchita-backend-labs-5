import { Module } from '@nestjs/common';
import { ProductsController } from './app.controller';
import { AppService } from './app.service';
import {
  KeycloakConnectModule,    
  RoleGuard,
  AuthGuard,
  PolicyEnforcementMode,
} from 'nest-keycloak-connect';
import { APP_GUARD } from '@nestjs/core';

@Module({

  // Connects the NestJS application to Keycloak for authentication and authorization. It registers the Keycloak module with the necessary configuration, including the Keycloak server URL, realm, client ID, and secret. This allows the application to use Keycloak for securing its endpoints and managing user access based on roles and permissions.
  imports: [
    KeycloakConnectModule.register({
      authServerUrl: 'http://127.0.0.1:8080', 
      realm: 'Rikaenzhela',
      clientId: 'products-app',
      secret: 'MKaWjetlkP5rnMARhwY4JLPSqWAwHVy3',
      policyEnforcement: PolicyEnforcementMode.PERMISSIVE,
    }),
  ],
  controllers: [ProductsController],
  providers: [
    AppService,
    {
      // Global guards for authentication and authorization
      // If there token is valid, then the request will be passed to the next guard, which checks for resource permissions, and finally the role guard checks for user roles. 
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    //{
    //  // The ResourceGuard checks if the user has the necessary permissions to access a specific resource. It verifies if the user has the required permissions defined in Keycloak for the requested resource.
    //  provide: APP_GUARD,
    //  useClass: ResourceGuard,
    //},
    {
      // The RoleGuard checks if the user has the necessary roles to access a specific resource. It verifies if the user has the required roles defined in Keycloak for the requested resource.
      provide: APP_GUARD,
      useClass: RoleGuard,
    },
  ],
})
export class AppModule {}