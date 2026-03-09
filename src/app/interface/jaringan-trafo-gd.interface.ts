import { IJaringan } from './jaringan-lokasi.interface';

// ASET STATUS
interface IJaringanTrafoGD {
  number: number;
  id: number;
  nama_lokasi: string;
  alamat: string;
  parent_lokasi: any;
  status_listrik: TJaringan;
  tree_jaringan: TJaringan;
  status_penyulang: string;
  coverage: string;
  kva: string;
  phase: string;
  jenis: number;
  jenis_jaringan: any;
  lat: number;
  lon: number;
  count_gardu: number;
  unit_pembangkit: string;
  pembangkit: string;
  gardu_induk: IJaringan;
  trafo_gi: string;
  id_trafo_gi: any;
  id_penyulang: any;
  id_zone: any;
  id_section: any;
  id_segment: any;
  id_gardu_distribusi: any;
  id_parent_lokasi: any;
  id_ref_jenis_lokasi: any;
  id_user_created: any;
  id_user_updated: any;
  uid: IJaringan;
  up3_1: IJaringan;
  ulp_1: IJaringan;
  tgl_entri: any;
  tgl_update: any;
  id_ref_province: any;
  id_ref_regency: any;
  id_ref_district: any;
  ssot_number: any;
  id_scd_load: any;
  id_scd_cb_lbs: any;
  i_max: any,
  id_portal_ext: any,
  url_webservice: any,
  id_i: any,
  id_v: any,
  id_p: any;
  id_q: any;
  id_s: any;
  id_ir: any;
  id_is: any;
  id_it: any;
  id_vrs: any;
  id_vst: any;
  id_vtr: any;
  id_pf: any;
  id_vrn: any;
  sinkron_data: any;
  id_vsn: any;
  id_vtn: any;
  id_f: any;
  id_pemilik: any;
  kode_lokasi: any;
  // id_penyulang: any;
}

export const JaringanTrafoGDField = {
  kode_lokasi: null,
  ssot_number: null,
  id_scd_load: null,
  id_scd_cb_lbs: null,
  id_p: null,
  id_q: null,
  id_s: null,
  id_penyulang: null,
  id_ir: null,
  id_is: null,
  id_it: null,
  id_pf: null,
  id_vrs: null,
  id_vst: null,
  id_vtr: null,
  id_vrn: null,
  id_f: null,
  id_vsn: null,
  id_vtn: null,
  i_max: null,
  id_i: null,
  id_v: null,
  id_pemilik: null,
  id_amr: null,
  id_portal_ext: null,
  url_webservice: null,
  id_ref_lokasi: null,
  id_ref_jenis_lokasi: null,
  id_parent_lokasi: null,
  parent_lokasi: null,
  sinkron_data: null,
  id_unit_pembangkit: null,
  id_pembangkit: null,
  id_gardu_induk: null,
  id_trafo_gi: null,
  // id_penyulang: null,
  id_zone: null,
  id_section: null,
  id_segment: null,
  id_gardu_distribusi: null,
  id_ref_province: process.env.ADM_PROVINCE,
  id_ref_regency: null,
  id_ref_district: null,
  nama_lokasi: '',
  alamat: '',
  lat: 0,
  lon: 0,
  coverage: 0,
  kva: 0,
  phase: '',
  id_user_created: '',
  id_user_updated: '',
  jenis_jaringan: null,
  status_listrik: '1',
  status_penyulang: null,
  id_uid: null,
  id_up3_1: null,
  id_ulp_1: null,
};

type TJaringan = 1 | 0;

export type { IJaringanTrafoGD };
