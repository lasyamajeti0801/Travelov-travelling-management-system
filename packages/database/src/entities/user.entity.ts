import { UserRole, AccountStatus } from '@travelov/types';

export class UserEntity {
  id!: string;
  email!: string;
  phoneNumber?: string;
  passwordHash!: string;
  firstName!: string;
  lastName!: string;
  displayName!: string;
  avatarUrl?: string;
  roles: UserRole[] = [UserRole.TRAVELER];
  status: AccountStatus = AccountStatus.ACTIVE;
  isEmailVerified = false;
  isPhoneVerified = false;
  failedLoginAttempts = 0;
  lockedUntil?: Date;
  lastLoginAt?: Date;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();
  deletedAt?: Date;

  constructor(partial?: Partial<UserEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`.trim();
  }

  hasRole(role: UserRole): boolean {
    return this.roles.includes(role);
  }

  isLocked(): boolean {
    if (!this.lockedUntil) return false;
    return new Date() < this.lockedUntil;
  }
}
