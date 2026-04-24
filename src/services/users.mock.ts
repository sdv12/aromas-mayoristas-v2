import { AuthUser, UserRole } from '@/types/auth';

interface MockUser extends AuthUser {
    password: string;
}

export const users: MockUser[] = [
    {
        id: '1',
        name: 'Administrador',
        email: 'admin@test.com',
        password: '1234',
        role: 'ADMIN',
    },
    {
        id: '2',
        name: 'Empleado',
        email: 'empleado@test.com',
        password: '1234',
        role: 'EMPLOYEE',
    },
    {
        id: '3',
        name: 'Minorista',
        email: 'minorista@test.com',
        password: '1234',
        role: 'RETAIL',
    },
    {
        id: '4',
        name: 'Mayorista',
        email: 'mayorista@test.com',
        password: '1234',
        role: 'WHOLESALE',
    },
];
