// import { IJaringan } from './jaringan-lokasi.interface';

// ASET STATUS
interface IPelangganVIP {
  number: number;
  id: number;
  idpel: number;
  nama: string;
  nama_section: string;
  alamat: string;
  id_pemilik: any;
  id_up3: any;
  id_ulp: any;
  status: number;
  no_kontak: any;
  daya_tersambung: any;
  satuan_daya_tersambung: any;
  id_ref_lokasi: any;
}

export const PelangganVIPField = {
  idpel: null,
  nama: null,
  nama_section: null,
  alamat: null,
  id_pemilik: null,
  id_up3: null,
  id_ulp: null,
  status: 0,
  no_kontak: null,
  daya_tersambung: null,
  satuan_daya_tersambung: null,
  id_ref_lokasi: null,
};

// type TJaringan = 1 | 0;

export type { IPelangganVIP };
