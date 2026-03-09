// import { truncate } from "node:fs";
import { ACTION_COLUMN } from "./_more.columns.config";
import { HEADER_EXTRA_TREE_NEW_SIOPA } from "./master-jaringan-apkt.columns.config";

export const PENGADAAN_SPK = () => {
  return [
    ...HEADER_EXTRA_TREE_NEW_SIOPA(),
    // { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Status SPK', accessor: 'status_nama', minWidth: 50, disableFilters: true, show: true },
    { Header: 'Dokumen', accessor: 'upload_spk', minWidth: 150, disableFilters: true, show: true },
    { Header: 'Tanggal NODIN', accessor: 'tanggal_nodin', minWidth: 150, disableFilters: true, show: true },
    { Header: 'Tanggal Awal', accessor: 'tanggal_awal', minWidth: 150, disableFilters: true, show: true },
    // { Header: 'Judul', accessor: 'judul', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Bidang', accessor: 'bidang', minWidth: 100, disableFilters: false, show: true },
    { Header: 'Sumber Anggaran', accessor: 'nama_sumber_anggaran', minWidth: 120, disableFilters: false, show: true },
    { Header: 'Jenis Kontrak', accessor: 'nama_jenis', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Pemeliharaan SPK', accessor: 'pemeliharaan', minWidth: 120, disableFilters: false, show: true },
    { Header: 'Metode Pengadaan', accessor: 'nama_metode', minWidth: 100, disableFilters: false, show: true },
    { Header: 'Cara Bayar', accessor: 'nama_cara_bayar', minWidth: 100, disableFilters: false, show: true },
    { Header: 'Tanggal Akhir', accessor: 'tanggal_akhir', minWidth: 150, disableFilters: true, show: true },
    { Header: 'Tanggal Akhir Perjanjian', accessor: 'tanggal_akhir_perjanjian', minWidth: 150, disableFilters: true, show: true },
    { Header: 'Terima NODIN', accessor: 'terima_nodin', minWidth: 150, disableFilters: true, show: true },
    { Header: 'Tanggal RKS', accessor: 'tanggal_rks', minWidth: 150, disableFilters: true, show: true },
    { Header: 'NODIN', accessor: 'nodin', minWidth: 100, disableFilters: false, show: true },
    { Header: 'NO.PR', accessor: 'no_pr', minWidth: 100, disableFilters: false, show: true },
    { Header: 'NO.RKS', accessor: 'no_rks', minWidth: 100, disableFilters: false, show: true },
    { Header: 'Nilai Anggaran', accessor: 'nilai_anggaran', minWidth: 100, disableFilters: false, show: true },
    { Header: 'HPS', accessor: 'hps', minWidth: 150, disableFilters: false, show: true },
    { Header: 'NO.SPK', accessor: 'no_spk', minWidth: 100, disableFilters: false, show: true },
    { Header: 'Nilai SPK', accessor: 'nilai_spk', minWidth: 100, disableFilters: false, show: true },
    { Header: 'NO.PO', accessor: 'no_po', minWidth: 100, disableFilters: false, show: true },
    { Header: 'Alasan Pembatalan', accessor: 'alasan_pembatalan', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Keterangan Dashboard', accessor: 'keterangan_dashboard', minWidth: 200, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
  ];
};
