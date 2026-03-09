interface IJenisPekerjaan {
  id: string;
  name: string;
  id_ref_jenis_pekerjaan: string;
}

export const JenisPekerjaanField = {
  id: null, // id field primary key harus ada ini perlu untuk update
  name: '',
  id_ref_jenis_pekerjaan: '',
}

export type { IJenisPekerjaan };
