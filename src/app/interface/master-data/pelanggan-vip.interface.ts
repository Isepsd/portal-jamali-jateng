interface IPelangganVIP {
  id: string;
  pelanggan: string;
  up3: string;
  id_up3: string;
  id_pelanggan : string;
  gardu : string;
  daya_kva : string;
  layanan_lapis : string;
  kategori : string;
  pasokan_utama_penyulang : string;
  pasokan_utama_trafo : string;
  pasokan_utama_gardu_induk : string;
  pasokan_utama_subsistem : string;
  pasokan_cadangan_penyulang : string;
  pasokan_cadangan_trafo : string;
  pasokan_cadangan_gardu_induk : string;
  pasokan_cadangan_subsistem : string;
  backup_genset_kva : string;
  kategori_pelanggan : string;

  id_pas_utama_penyulang : string;
  id_pas_utama_trafo : string;
  id_pas_utama_gardu_induk : string;
  id_pas_cadangan_penyulang : string;
  id_pas_cadangan_trafo : string;
  id_pas_cadangan_gardu_induk : string;
  // created_user: string;
  // updated_user: string;
  // status:boolean
}

export const PelangganVIPField = {
  id: null, // id field primary key harus ada ini perlu untuk update
  pelanggan: '',
  up3 : null,
  id_up3 : null,
  id_pelanggan : null,
  gardu : null,
  daya_kva : null,
  layanan_lapis : null,
  kategori : null,
  pasokan_utama_penyulang : null,
  pasokan_utama_trafo : null,
  pasokan_utama_gardu_induk : null,
  pasokan_utama_subsistem : null,
  pasokan_cadangan_penyulang : null,
  pasokan_cadangan_trafo : null,
  pasokan_cadangan_gardu_induk : null,
  pasokan_cadangan_subsistem : null,
  backup_genset_kva : null,
  kategori_pelanggan : null,

  id_pas_utama_penyulang : null,
  id_pas_utama_trafo : null,
  id_pas_utama_gardu_induk : null,
  id_pas_cadangan_penyulang : null,
  id_pas_cadangan_trafo : null,
  id_pas_cadangan_gardu_induk : null,
  // created_user: '',
  // updated_user: '',
  // status: true
}

export type { IPelangganVIP };
