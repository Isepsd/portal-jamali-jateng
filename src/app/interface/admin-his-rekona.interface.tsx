

// ASET STATUS
interface IHisKalkulasi {
  number: number;
  id: number;
  jenis: string;
  status: string;
  name: string;
  id_pemilik: string;
  datum: string;
 
 
}

export const AdminHisKalkulasiField = {
  name: null,
  jenis: null,
  status: null,
  id_pemilik: null,
  datum:null,

  
};



export type { IHisKalkulasi };
