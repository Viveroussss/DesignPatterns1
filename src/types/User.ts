export enum Permission {
  READ = 'read',
  WRITE = 'write',
  DELETE = 'delete',
}

export interface User {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface FileMetadata {
  path: string;
  owner: string;
  permissions: Permission[];
}

