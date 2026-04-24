export type UserRole =
    | 'ADMIN'
    | 'EMPLOYEE'
    | 'RETAIL'
    | 'WHOLESALE';

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}
