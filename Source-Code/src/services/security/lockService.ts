import * as LocalAuthentication from 'expo-local-authentication';

import { err, ok, toAppError, type Result } from '@/types';

export interface BiometricCapabilities {
  hasHardware: boolean;
  isEnrolled: boolean;
}

export interface LockService {
  getBiometricCapabilities(): Promise<Result<BiometricCapabilities>>;
}

export interface LockServiceAdapters {
  hasHardwareAsync: () => Promise<boolean>;
  isEnrolledAsync: () => Promise<boolean>;
}

const defaultAdapters: LockServiceAdapters = {
  hasHardwareAsync: () => LocalAuthentication.hasHardwareAsync(),
  isEnrolledAsync: () => LocalAuthentication.isEnrolledAsync(),
};

export function createLockService(adapters: LockServiceAdapters = defaultAdapters): LockService {
  return {
    async getBiometricCapabilities() {
      try {
        const [hasHardware, isEnrolled] = await Promise.all([
          adapters.hasHardwareAsync(),
          adapters.isEnrolledAsync(),
        ]);
        return ok({ hasHardware, isEnrolled });
      } catch (error) {
        return err(
          toAppError(error, 'SECURITY_ERROR', 'Unable to inspect biometric authentication support.'),
        );
      }
    },
  };
}

export const lockService = createLockService();
