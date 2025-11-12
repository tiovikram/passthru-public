import { CommonError } from '@/errors/common-error';

export class UserNotLoggedInError extends Error implements CommonError {
  public message: string;
  public description: string;

  constructor() {
    super('Error: User not logged in');
    this.message = 'Error: User not logged in';
    this.description = 'User is not logged into the application';
  }
}
