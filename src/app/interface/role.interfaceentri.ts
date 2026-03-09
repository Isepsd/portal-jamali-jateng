// ROLE
interface IRole {
  id: number;
  status: string;
  id_ref_lokasi_gi: string;
  id_roles: string;

}

interface IRoleJadwal {
  id: number;
  status: string;
  id_ref_lokasi_up3: string;
  id_roles: string;

}


export const RoleField = {
  "status": 1,
  "id_ref_lokasi_gi": "",
  "id_roles": "",

};

export const RoleJadwal = {
  "status": 1,
  "id_ref_lokasi_up3": "",
  "id_roles": "",

};

export type { IRole, IRoleJadwal };
