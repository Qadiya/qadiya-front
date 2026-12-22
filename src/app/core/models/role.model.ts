export type Role = 'client' | 'lawyer' | 'admin';


export type RegisterableRole = Exclude<Role, 'admin'>;
