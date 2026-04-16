import { LoginLogService } from './login-log.service';

// Mock LoginLogService for unit tests
export class MockLoginLogService extends LoginLogService {
  constructor() {
    super({ loginLog: { create: jest.fn() } } as any);
  }
  logLoginAttempt = jest.fn();
}
