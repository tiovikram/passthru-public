import { CommonError } from '@/errors/common-error';

export class FunctionError extends Error implements CommonError {
  public readonly message: string;
  public readonly description: string;

  constructor(message: string, description: string = '') {
    super(message);
    this.message = message;
    this.description = description;
  }
}
