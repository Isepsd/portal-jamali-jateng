// ROLE
interface IRole {
  id: number;
  name: string;
  nama_lokasi: string;
  level: 0;
  privilages: string; // object string
  description: string;
  createdAt: string;
  updatedAt: string;
  status: string;
  number: number;
}


export const RoleField = {
  "id": undefined,
  "name": "",
  "nama_lokasi": "",
  "level": 0,
  "privileges": "",
  "description": "",
  "status": "",
};

export type { IRole };
