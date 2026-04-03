import { ErrorHandler } from '@angular/core';

export class TodoErrorHandler extends ErrorHandler {
  override handleError(error: any): void {
    console.error('Custom Error Handler:', error);
  }
}
