import { CommonError } from './common-error';

export class UserNotFoundError extends Error implements CommonError {
  public message: string;
  public description: string;

  constructor(userId: string) {
    super(`Error: User Not Found (id: ${userId}`);

    this.message = 'Error: User Not Found';
    this.description = `User Id: ${userId}`;
  }
}
