import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Emily Torres!';
  }

  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'Emily Torres',
      version: '0.0.1'
    };
  }
}
