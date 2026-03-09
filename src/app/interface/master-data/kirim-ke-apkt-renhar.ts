import moment from 'moment';
// ASET STATUS
interface IJadwalPemerliharaan {
  id_apkt_trans_jar_har: string;
  tgl_mulai_pelaksanaan: string ;
  tgl_selesai_pelaksanaan: string;
  status_apkt_kirim_padam : string;
  status_apkt_kirim : string;
  
}

export const JadwalPemerliharaanFeild = {
  id_apkt_trans_jar_har: null,
  tgl_mulai_pelaksanaan: moment().format("YYYY-MM-DD HH:mm:ss"),
  tgl_selesai_pelaksanaan: moment().format("YYYY-MM-DD HH:mm:ss"),
  status_apkt_kirim_padam:null,
  status_apkt_kirim: null,
  
  
}

// ASET STATUS
interface IJadwalPemerliharaanGardu {
  trans_jadwal_har_id: number;
  id_gardu_induk: any;
  // id_og: any;
  trans_jadwal_har_gardu_id: any;

}

export const JadwalPemerliharaanGarduFeild = {
  trans_jadwal_har_id: null,
  id_gardu_induk: null,
  trans_jadwal_har_gardu_id: null,
  // id_og: null,
}

interface IJadwalPemerliharaanDokumentasi {
  nama_dok: any;
  nama_file: any;
  trans_jadwal_har_dok_id: number;
  trans_jadwal_har_id: any

}

export const JadwalPemerliharaanDokumentasiFeild = {
  nama_dok: null,
  nama_file: null,
  trans_jadwal_har_dok_id: null,
  trans_jadwal_har_id: null,
}

export type { IJadwalPemerliharaan, IJadwalPemerliharaanGardu, IJadwalPemerliharaanDokumentasi };


