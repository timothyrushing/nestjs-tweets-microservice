import { EUserRole } from '@libs/contracts/auth/enums';

export type RegisterAuthResponse = {
  userId: string;
  role: EUserRole;
};
