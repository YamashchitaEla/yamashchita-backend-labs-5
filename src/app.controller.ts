import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { Roles, RoleMatchingMode} from 'nest-keycloak-connect';

@Controller('products')
export class ProductsController {
  // Dependency injection of the AppService to use its methods in the controller. This allows the controller to access the business logic defined in the service layer, promoting separation of concerns and maintainability.
  constructor (private readonly appService: AppService) {}

  // An endpoint that returns a simple message. This is a basic example of a controller method that can be accessed via an HTTP GET request to the '/products' route. It serves as a placeholder for more complex logic that could be implemented in a real application.
  @Get()
  // An endpoint that returns a list of products. The @Roles decorator is used to specify that only users with the 'ProductsApiViewer' role can access this endpoint. 
  @Roles({ roles: ['ProductsApiViewer'], mode: RoleMatchingMode.ANY })
  findAll() {
    return 'List of products';
  }

  @Post()
  @Roles({ roles: ['ProductsApiWriter'], mode: RoleMatchingMode.ANY })
  createProduct() {
    return { message: 'Product created' };
  }
}