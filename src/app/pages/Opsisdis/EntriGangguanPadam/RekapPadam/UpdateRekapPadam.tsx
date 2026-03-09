import React, { useEffect, useState } from "react";
// import { Card, Col, Row, Form,Table, Tabs, Tab } from 'react-bootstrap';
import { Card, Col, Row, Form, Table } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Tabs, Tab } from "react-bootstrap";
// import { postByPath, getByIdPath, putByPath,getAllByPath } from'@app/services/main.service';// Pastikan path ini sesuai dengan lokasi `postByPath`
import { postByPath } from "@app/services/main.service"; // Pastikan path ini sesuai dengan lokasi `postByPath`
// import { Dispatch } from 'redux'; // Sesuaikan dengan cara Anda mengimpor Dispatch
// import SelectFormStaticTable from "@app/modules/SelectForm/SelectFormStaticTable";
import FormData from "@app/modules/Form/FormData";
import Button from "@app/components/Button/Button";
// import SelectAsyncDynamicTable from "@app/modules/SelectForm/SelectAsyncDynamicTable";

import CustomDialogDelete from "./CustomDialogDelete";
import CardWidget from "@app/components/Card/CardWidgetBlack";

// import {  STATUS_NO,NO_URUT ,STATUS_KRONOLOGIS,OPTION_FAI_MTRZ,INDIKASI_FI} from "@app/configs/select-options/rekap_padam.select";
import {
  // STATUS_NO,
  AKSI_NO,
  AKSI_NC,
  // STATUS_KRONOLOGIS,
  // OPTION_FAI_MTRZ,
  // INDIKASI_FI,
  // STATUS_PENORMALAN,
  // STATUS_HFD,
  // KETERANGAN_HFD,
} from "@app/configs/select-options/rekap_padam.select";
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import {
  EditRekapPadamField,
  IUpdateRekapPadam,
} from "@app/interface/rekap-padam/edit-form-rekap-padam.interface";
import axios from "axios";

import { useDispatch, useSelector } from "react-redux";
import { API_PATH } from "@app/services/_path.service";
// import InfoRekapPadamForm from './InfoRekapPadamForm';
import PemeriksaanLanjutanForm from "./PemeriksaanLanjutanFormAdd";
import PemeriksaanLanjutanFormAddPengerjaan from "./PemeriksaanLanjutanFormAddPengerjaan";
import PemeriksaanLanjutanFormAddPengerjaanGI from "./PemeriksaanLanjutanFormAddPengerjaanGI";
// import DetailLanjutanForm from './DetailLanjutanFormAdd';
import { useNavigate } from "react-router-dom";
import InputDate from "@app/components/Date/InputDate";
import { notificationTemplate } from "@app/helper/notificationTemplate";
import { addNotification } from "@app/store/notification/notification.action";
import { useWatch } from "react-hook-form";
// import ModalFormWO from "@app/components/Modals/ModalFormWO";
// import DetailLisGardu from './DetailLisGarduAdd'
// import { get } from 'lodash';
// import moment from 'moment';
import styled from "styled-components";
// import KeteranganRCForm from "./KeteranganRCForm";

const StyledCardHeader = styled(Card.Header)`
  background-color: #2aa198; /* Latar belakang hitam */
  color: #fff; /* Teks putih */
  text-transform: uppercase; /* Jika ingin teks uppercase */
  padding: 0.85rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
`;

function UpdateRekapPadam() {
  const dispatch = useDispatch();
  const dispatchNotification = (msg: string = "", type: string = "") => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };
  const [loading, setLoading] = useState<boolean>(false);
  const [dialogMessageDelete, setDialogMessageDelete] = useState("");
  const [isDialogOpenDelete, setIsDialogOpenDelete] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null); // Menyimpan indeks baris yang akan dihapus
  const [deleteType, setDeleteType] = useState<string | null>(null); // Menyimpan tipe penghapusan (untuk Row atau RowManuver)
//  const { id } = useParams();
  const { currentUser } = useSelector((state: any) => state.auth);
  const [dataParams, setDataParams] = useState<any>();
  console.log("dapat data",dataParams)
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Effect running");
  }, [setDataParams]); // Meskipun rowSelected ada di sini, logika di dalam useEffect tidak terpengaruh oleh perubahan rowSelected.

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    tanggal_gangguan: Yup.string().nullable(),
    tanggal_input: Yup.string().nullable(),
    time: Yup.string().nullable(),
    jam_input: Yup.string().nullable(),
    jam_masuk: Yup.string().nullable(),
    jam_masuk_verifikasi: Yup.string().nullable(),
    jam_keluar: Yup.string().nullable(),
    jam_normal: Yup.string().nullable(),
    cuaca_id: Yup.string().nullable(),
    id_ref_ep_cuaca: Yup.string().nullable(),
    penyulang_id: Yup.string().nullable(),
    up3_id: Yup.string().nullable(),
    trafo_id: Yup.string().nullable(),
    gardu_id: Yup.string().nullable(),
    kode_j: Yup.string().nullable(),
    // no_gangguan: Yup.string().nullable(),
    kat_gangguan: Yup.string().nullable(),
    kategori_gangguan: Yup.string().nullable(),
    penyebab_gangguan_id: Yup.string().nullable(),
    jenis_gangguan: Yup.string().required("Jenis Gangguan harus diisi"),
    // titik_gangguan: Yup.string().required('Titik Gangguan harus diisi'),
    // status: Yup.string().required('Status harus diisi'),
    // kendala_apkt: Yup.string().required('Kendala APKT harus diisi'),
    // kode_j: Yup.string().required('Kode J harus diisi'),
    // no_gangguan: Yup.string().required('Nomor Gangguan harus diisi'),
    // zone: Yup.string().nullable(),
    zone: Yup.number().nullable(),
    rele_kerja_oc: Yup.number().nullable(),
    rele_kerja_gf: Yup.number().nullable(),
    rele_kerja_r: Yup.number().nullable(),
    rele_kerja_s: Yup.number().nullable(),
    rele_kerja_t: Yup.number().nullable(),
    rele_kerja_m: Yup.number().nullable(),
    rele_kerja_bc: Yup.number().nullable(),
    rele_kerja_ufr: Yup.number().nullable(),
    rele_kerja_td: Yup.number().nullable(),
    nama_proteksi: Yup.string().nullable(),
    proteksi_gangguan: Yup.string().nullable(),
    proteksi_keterangan: Yup.string().nullable(),
    // fault_indikator: Yup.string().nullable(),
    gardukecil_id: Yup.string().nullable(),
    arah_gardu: Yup.string().nullable(),
    status_gangguan: Yup.string().nullable(),
    perform_gangguan: Yup.string().nullable(),
    tanggal: Yup.string().nullable(),
    uraian: Yup.string().nullable(),
    peralatan: Yup.string().required("Peralatan harus diisi"),
    created_by: Yup.string().nullable(),
    arah_lokasi: Yup.string().nullable(),
    gardu_padam: Yup.string().nullable(),
    arus: Yup.string().nullable(),
    jam: Yup.string().nullable(),
    lokasi: Yup.string().nullable(),
    eksekusi_gangguan: Yup.string().nullable(),

    //NEW
    no_event: Yup.string().nullable(),
    // kode_j: Yup.string().nullable(),
    // tanggal_gangguan: Yup.string().nullable(),
    proteksi: Yup.string().required("Nomor Gangguan harus diisi"),
    alamat: Yup.string().nullable(),
    jenis_jtm: Yup.string().nullable(),
    lat: Yup.string().nullable(),
    lon: Yup.string().nullable(),
    gardu_distribusi_id: Yup.string().nullable(),
    jam_padam: Yup.string().required("Nomor Gangguan harus diisi"),
    jam_manuver: Yup.string().nullable(),
    jam_lokalisir: Yup.string().nullable(),
    jam_nyala: Yup.string().nullable(),
    // jam_normal_apkt: Yup.string().nullable(),
    // jam_selesai_manuver: Yup.string().nullable(),
    beban: Yup.string().nullable(),
    beban_ftr: Yup.string().nullable(),
    r: Yup.string().nullable(),
    s: Yup.string().nullable(),
    t: Yup.string().nullable(),
    n: Yup.string().nullable(),
    relay: Yup.string().required("Relay harus diisi"),
    // jenis_gangguan: Yup.string().nullable(),
    // status: Yup.string().nullable(),
    fasilitas_id: Yup.string().nullable(),
    sub_fasilitas_id: Yup.string().nullable(),
    equipment_id: Yup.string().nullable(),
    dampak_kerusakan_id: Yup.string().nullable(),
    // penyebab_gangguan_id: Yup.string().nullable(),
    kelompok_penyebab_id: Yup.string().nullable(),
    // cuaca_id: Yup.string().nullable(),
    penyebab_padam: Yup.string().nullable(),
    // verifikasi_up3: Yup.string().required('Nomor Gangguan harus diisi'),
    verifikasi_up3: Yup.string().nullable(),
    status_selesai: Yup.string().nullable(),
    usulan_anev_up3: Yup.string().nullable(),
    kinerja_fgtm: Yup.string().nullable(),
    keterangan_fgtm: Yup.string().nullable(),
    jumlah_pelanggan: Yup.string().required('Jumlah Pelanggan harus diisi'),
    // jumlah_pelanggan: Yup.string().nullable(),
    gardu_nyala: Yup.string().nullable(),
    lokasi_gangguan: Yup.string().required('Lokasi Gangguan harus diisi'),
    tindak_lanjut: Yup.string().required('Tindak Lanjut harus diisi'),
    // lolos_proteksi: Yup.string().required('Nomor Gangguan harus diisi'),
    lolos_proteksi: Yup.string().nullable(),
    // pelanggan_vip: Yup.array()
    // .of(Yup.string())          // setiap item di array adalah string
    // .nullable()                // boleh null/kosong
    // .notRequired(),
    keterangan_ftr: Yup.string().nullable(),
    keterangan_validasi_ftr: Yup.string().nullable(),
    // kinerja_rct: Yup.string().required('Nomor Gangguan harus diisi'),
    kinerja_rct: Yup.string().nullable(),
    keterangan_rct: Yup.string().nullable(),
    dispatcher_id: Yup.string().nullable(),
    cctm_id: Yup.string().nullable(),

    //NEW 2
    // no_laporan: Yup.string().nullable(),
    tanggal_padam: Yup.string().required("Tanggal Padam harus diisi"),
    // wilayah_padam: Yup.string().required('Nomor Gangguan harus diisi'),
    wilayah_padam: Yup.string().nullable(),
    // jumlah_gardu_padam: Yup.string().required('Nomor Gangguan harus diisi'),
    jumlah_gardu_padam: Yup.number().nullable(),
    gardu_nyala_pertama: Yup.number().nullable(),
    arus_r: Yup.number().nullable(),
    arus_s: Yup.number().nullable(),
    arus_t: Yup.number().nullable(),
    arus_n: Yup.number().nullable(),
    // status_padam: Yup.string().nullable(),
    status_padam: Yup.string().when("jenis_gangguan", {
      is: (val: string) => val === "TEMPORER",
      then: Yup.string().required(
        "Status Padam harus diisi ketika gangguan TEMPORER"
      ),
      otherwise: Yup.string().nullable(),
    }),

    ket_penyebab_padam: Yup.string().required("Penyebab Padam harus diisi"),
    // status_gangguan_selesai: Yup.string().required('Nomor Gangguan harus diisi'),
    status_gangguan_selesai: Yup.string().nullable(),
    // ket_kinerja_fgtm: Yup.string().required('Nomor Gangguan harus diisi'),
    ket_kinerja_fgtm: Yup.string().nullable(),
    // jumlah_gardu_realtime: Yup.string().required('Nomor Gangguan harus diisi'),
    jumlah_gardu_realtime: Yup.string().nullable(),
    ket_lolos_proteksi: Yup.string().nullable(),
    // kinerja_ftr: Yup.string().required('Nomor Gangguan harus diisi'),
    kinerja_ftr: Yup.string().nullable(),
    ket_kinerja_ftr: Yup.string().nullable(),
    evaluasi_kinerja_ftr: Yup.string().nullable(),
    evaluasi_kinerja_rct: Yup.string().nullable(),
    // id_peralatan: Yup.string().nullable(),
    id_penyulang: Yup.string().required("Penyulang harus diisi"),
    id_gardu_induk: Yup.string().nullable(),
    id_up3: Yup.string().nullable(),
    pelanggan_vip: Yup.string().nullable(),
    id_ulp: Yup.string().nullable(),
    id_fasilitas: Yup.string().nullable(),
    id_sub_fasilitas: Yup.string().nullable(),
    id_equipment: Yup.string().nullable(),
    id_dampak_kerusakan: Yup.string().nullable(),
    id_penyebab: Yup.string().nullable(),
    id_kelompok_penyebab: Yup.string().nullable(),
    id_cuaca: Yup.string().required("Cuaca harus diisi"),
    id_dispatcher: Yup.string().required("Dispa harus diisi"),
    id_cc_tm: Yup.string().required("CC TM harus diisi"),
    created_user: Yup.string().nullable(),
    updated_user: Yup.string().nullable(),
    id_pusat: Yup.string().nullable(),
    id_regional: Yup.string().nullable(),
    id_pemilik: Yup.string().nullable(),
    id_pengelola: Yup.string().nullable(),
    id_sub_pengelola: Yup.string().nullable(),
    zonasi: Yup.string().nullable(),
    zona_next: Yup.string().nullable(),
    trip_berulang: Yup.string().nullable(),
    ket_rc_pengusutan: Yup.string().nullable(),
    ket_rc_status_start: Yup.string().nullable(),
    ket_rc_penormalan: Yup.string().nullable(),
    ket_rc_status_end: Yup.string().nullable(),
    panjang_jaringan: Yup.string().nullable(),
    status_penyulang: Yup.string().nullable(),
    jumlah_keypoint: Yup.string().nullable(),
    avg_keypoint: Yup.string().nullable(),
    kali_gangguan: Yup.string().nullable(),
    status_flisr: Yup.string().required("Status FLISR harus diisi"),
    // ket_flisr: Yup.string().nullable(),
    ket_flisr: Yup.string().when("status_flisr", {
          is: (val: string) => val === "Sudah FLISR",
          then: Yup.string().required(
            "ket FLISR harus diisi ketika status FLISR Sudah FLISR"
          ),
          otherwise: Yup.string().nullable(),
        }),

    //FASILITAS
    poin: Yup.string().nullable(),
    // status: string,
    no_urut: Yup.string().nullable(),
    jenis: Yup.string().nullable(),
    // keterangan: string,
    id_trans_anev_gangguan: Yup.string().nullable(),
    kode_apkt: Yup.string().required("Kode J APKT harus diisi"),
   
  
  });

  const [formModel] = useState<any>({
    status_data: 0,
    kinerja_fgtm: 1,
    // peralatan_scada_lokal: 'SCADA',
    // zone:1,
  });

  const {
    watch,
    getValues,
    handleSubmit,
    setValue,
    setError,
    control,
    formState,
    register,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  useEffect(() => {
    const currentValues = getValues("kendala_apkt") || [];
    console.log(currentValues);
  }, [getValues]);

  const { errors }: any = formState || {};
  const [rows, setRows] = useState<any[]>([]);
  const [rowsPenormalan, setRowsPenormalan] = useState<any[]>([]);
  const [rowsFasilitas, setRowsFasilitas] = useState<any[]>([]);
  const [rowsDetailManuver, setRowsDetailManuver] = useState<any[]>([]);
const fProteksi = watch("proteksi");
console.log("dapat proteksi",fProteksi)
  const selectedPenyulangId = useWatch({ control, name: "penyulang_id" });
  

  useEffect(() => {
    if (selectedPenyulangId) {
      // Perform your API call here using selectedPenyulangId
      console.log(
        "Selected Penyulang ID yang di rekap padam:",
        selectedPenyulangId
      );
      // fetchGDData(selectedPenyulangId); // Call your function to fetch data
    }
  }, [selectedPenyulangId]);

  const addRow = () => {
    // setRows([...rows, {}]); // Add two empty rows

    if (rows.length < 10) {
      setRows([...rows, {}]);

      // Default: kosongkan aksi
      // const newIndex = rows.length;
      // setAksiOptions(prev => ({ ...prev, [newIndex]: [] }));
    } else {
      // Optional: Tampilkan alert atau notifikasi jika sudah maksimal
      alert("Maksimal 10 baris fasilitas diperbolehkan.");
    }
  };

  const addRowPenormalan = () => {
    // setRowsPenormalan([...rowsPenormalan, {}]); // Add two empty rows

    if (rowsPenormalan.length < 10) {
      setRowsPenormalan([...rowsPenormalan, {}]);
      const newIndex = rowsPenormalan.length;
      setAksiPernomalanOptions(prev => ({ ...prev, [newIndex]: [] }));
    } else {
      // Optional: Tampilkan alert atau notifikasi jika sudah maksimal
      alert("Maksimal 10 baris fasilitas diperbolehkan.");
    }
  };

  // const addRowFasilitas = () => {
  //   // setRowsFasilitas([...rowsFasilitas, {}]); // Add two empty rows

  //   if (rowsFasilitas.length < 3) {
  //     setRowsFasilitas([...rowsFasilitas, {}]);
  //   } else {
  //     // Optional: Tampilkan alert atau notifikasi jika sudah maksimal
  //     alert("Maksimal 3 baris fasilitas diperbolehkan.");
  //   }
  // };

  const [aksiPenormalanOptions, setAksiPernomalanOptions] = useState<{ [key: number]: any[] }>({});
  console.log(aksiPenormalanOptions);
  const handleRowChangePenormalan = (index: number, fieldName: string, value: any) => {
  const actualValue = value?.[`penormalan_${fieldName}${index}`] || value;
  console.log(`Penormalan - Field: ${fieldName}, Value: ${actualValue}`);

  // Update rows state
  const updatedRows = rowsPenormalan.map((row, i) =>
    i === index ? { ...row, [fieldName]: actualValue } : row
  );
  setRowsPenormalan(updatedRows);

  // Update form value dengan prefix (untuk render & validasi)
  setValue(`penormalan_${fieldName}${index}`, actualValue);

  

  // Logika options aksi
  if (fieldName === "status" || fieldName === "penormalan_status") {
    let newOptions: any[] = [];
    if (actualValue === "NO") {
      newOptions = AKSI_NO;
    } else if (actualValue === "NC") {
      newOptions = AKSI_NC;
    }
    setAksiPernomalanOptions(prev => ({ ...prev, [index]: newOptions }));
    setValue(`penormalan_aksi${index}`, null); // reset aksi
    setValue(`aksi${index}`, null); // reset aksi
  }
};

  // const handleRowChangeFasilitas = (
  //   index: number,
  //   fieldName: string,
  //   value: any
  // ) => {
  //   // Extract the actual value from the object
  //   const actualValue = value?.[`${fieldName}${index}`] || value;

  //   console.log(`Field: ${fieldName}, Extracted Value: ${actualValue}`);

  //   // Update rows state
  //   const updatedRows = rowsFasilitas.map((row, i) =>
  //     i === index ? { ...row, [fieldName]: actualValue } : row
  //   );
  //   console.log("Rows Before Update:", rowsFasilitas); // Check rows before the update
  //   setRowsFasilitas(updatedRows);

  //   // Update form state dengan react-hook-form
  //   setValue(`fasilitas_${fieldName}${index}`, actualValue);
  //   console.log("Updated Rows:", updatedRows); // Check the updated rows
  // };
  // Simpan options Aksi per baris
// const [aksiOptions, setAksiOptions] = useState<{ [key: number]: any[] }>({});
  const handleRowChange = (index: number, fieldName: string, value: any) => {
    // Extract the actual value from the object
    const actualValue = value?.[`${fieldName}${index}`] || value;

    console.log(`Field: ${fieldName}, Extracted Value: ${actualValue}`);

    // Update rows state
    const updatedRows = rows.map((row, i) =>
      i === index ? { ...row, [fieldName]: actualValue } : row
    );
    console.log("Rows Before Update:", rows); // Check rows before the update
    setRows(updatedRows);

    // Update form state dengan react-hook-form
    setValue(`${fieldName}${index}`, actualValue);
    console.log("Updated Rows:", updatedRows); // Check the updated rows
    
    // === LOGIKA KHUSUS UNTUK STATUS → GANTI AKSI ===

  
  };

  // const addRowManuver = () => {
  //   setRowsDetailManuver([...rowsDetailManuver, {}]); // Add two empty rows
  // };

  // const handleRowManuverChange = (
  //   index: number,
  //   fieldName: string,
  //   value: any
  // ) => {
  //   // Extract the actual value from the object
  //   const actualValue = value?.[`${fieldName}${index}`] || value;

  //   console.log(`Field: ${fieldName}, Extracted Value: ${actualValue}`);

  //   // Update rows state
  //   const updatedRows = rowsDetailManuver.map((row, i) =>
  //     i === index ? { ...row, [fieldName]: actualValue } : row
  //   );
  //   console.log("Rows Before Update:", rows); // Check rows before the update
  //   setRowsDetailManuver(updatedRows);

  //   // Update form state dengan react-hook-form
  //   setValue(`${fieldName}${index}`, actualValue);
  //   console.log("Updated Rows:", updatedRows); // Check the updated rows
  // };

  // Fungsi delete untuk Row
  const handleDeleteRow = (index: number) => {
    const updatedRows = rows.filter((_, i) => i !== index);
    setRows(updatedRows); // Update state rows
    console.log(`Row at index ${index} deleted`);
    console.log(`row`, setDialogMessageDelete);

    // Hapus aksi options untuk baris ini
    // setAksiOptions(prev => {
    //   const newOpts = { ...prev };
    //   delete newOpts[index];
    //   return newOpts;
    // });
  };

  const handleDeleteRowPenormalan = (index: number) => {
    const updatedRows = rowsPenormalan.filter((_, i) => i !== index);
    setRowsPenormalan(updatedRows); // Update state rows
    console.log(`Row at index ${index} deleted`);
    console.log(`row`, setDialogMessageDelete);

    // Hapus aksi options untuk baris ini
    setAksiPernomalanOptions(prev => {
      const newOpts = { ...prev };
      delete newOpts[index];
      return newOpts;
    });
  };

  // const handleDeleteRowFasilitas = (index: number) => {
  //   const updatedRows = rowsFasilitas.filter((_, i) => i !== index);
  //   setRowsFasilitas(updatedRows); // Update state rows
  //   console.log(`Row at index ${index} deleted`);
  //   console.log(`row`, setDialogMessageDelete);
  // };

  // Fungsi delete untuk RowManuver
  // const handleDeleteRowManuver = (index: number) => {
  //   const updatedRowsDetailManuver = rowsDetailManuver.filter(
  //     (_, i) => i !== index
  //   );
  //   setRowsDetailManuver(updatedRowsDetailManuver); // Update state rowsDetailManuver
  //   console.log(`RowManuver at index ${index} deleted`);
  // };

  // Fungsi yang dipanggil setelah konfirmasi penghapusan
  const deleteData = () => {
    if (deleteType === "row" && deleteIndex !== null) {
      setRows(rows.filter((_, i) => i !== deleteIndex)); // Hapus baris dari tabel Rows
    } else if (deleteType === "manuver" && deleteIndex !== null) {
      setRowsDetailManuver(
        rowsDetailManuver.filter((_, i) => i !== deleteIndex)
      ); // Hapus baris dari tabel RowManuver
    }
    setDeleteIndex(null); // Reset deleteIndex setelah penghapusan
    setDeleteType(null); // Reset deleteType setelah penghapusan
    // setIsDialogOpenDelete(false); // Tutup dialog konfirmasi
  };

  // Function to remove indexed fields and ensure values are strings
  const removeIndexedFields = (obj: any) => {
    const cleanedObj: any = {};

    // Iterate over all keys in the object
    for (const key in obj) {
      // Check if the key ends with a digit (indicating it's an indexed field)
      if (/\d+$/.test(key)) {
        // Get the base key by removing the trailing digits
        const baseKey = key.replace(/\d+$/, "");
        // Assign the value to the base key if it's an object with a single key
        if (
          typeof obj[key] === "object" &&
          !Array.isArray(obj[key]) &&
          Object.keys(obj[key]).length === 1
        ) {
          cleanedObj[baseKey] = Object.values(obj[key])[0];
        } else {
          cleanedObj[baseKey] = obj[key];
        }
      } else {
        // For non-indexed fields, just copy them as is
        if (
          typeof obj[key] === "object" &&
          !Array.isArray(obj[key]) &&
          Object.keys(obj[key]).length === 1
        ) {
          cleanedObj[key] = Object.values(obj[key])[0];
        } else {
          cleanedObj[key] = obj[key];
        }
      }
    }

    // Convert any arrays to a single string if needed
    for (const key in cleanedObj) {
      if (Array.isArray(cleanedObj[key])) {
        cleanedObj[key] = cleanedObj[key].join(", "); // Combine the array into a string
      }
    }

    return cleanedObj;
  };

  // Function to prepare rows data by removing indexed fields and merging their values
  const prepareRowsData = (rows: any[]) => {
    return rows.map((row) => {
      // Apply removeIndexedFields to each value in the row
      const cleanedRow: any = removeIndexedFields(row);
      return cleanedRow;
    });
  };

  // Status visual untuk setiap tabel/card
const [pengusutanStatus, setPengusutanStatus] = useState<"kosong" | "terisi">("kosong");
// const [hfdStatus, setHfdStatus] = useState<"kosong" | "terisi">("kosong");
// Update status visual Pengusutan
useEffect(() => {
  setPengusutanStatus(rows.length > 0 ? "terisi" : "kosong");
}, [rows.length]);

// Update status visual HFD
// useEffect(() => {
//   setHfdStatus(rowsFasilitas.length > 0 ? "terisi" : "kosong");
// }, [rowsFasilitas.length]);


  const onSubmitForm = async (data: IUpdateRekapPadam) => {
  
  const jamPadam = new Date(data.jam_padam);

  if (data.jam_manuver && new Date(data.jam_manuver) < jamPadam) {
    dispatchNotification("Jam Bertahap Awal tidak boleh lebih awal dari Jam Padam", "danger");
    return;
  }

  if (data.jam_lokalisir && new Date(data.jam_lokalisir) < jamPadam) {
    dispatchNotification("Jam Lokalisir tidak boleh lebih awal dari Jam Padam", "danger");
    return;
  }

  if (data.jam_nyala && new Date(data.jam_nyala) < jamPadam) {
    dispatchNotification("Jam Nyala tidak boleh lebih awal dari Jam Padam", "danger");
    return;
  }

    if (rowsFasilitas.length === 0) {
    dispatchNotification("Fasilitas HFD wajib diisi minimal 1 baris", "danger");
    return;
  }

    if (rows.length === 0) {
    dispatchNotification("Fasilitas Pengusutan wajib diisi minimal 1 baris", "danger");
    return;
  }
    
    // Prepare rows data by cleaning indexed fields
    const cleanedRows = prepareRowsData(rows);
    const cleanedRowsPenormalan = prepareRowsData(rowsPenormalan);
    const cleanedRowsFasilitas = prepareRowsData(rowsFasilitas);
    const cleanedRowsManuver = prepareRowsData(rowsDetailManuver);

    // Path untuk API trans_gangguan_new
    // const apiPathTransGangguan = API_PATH().opsisdis.rekap_padam.trans_gangguan;
    const apiPathTransGangguan =
      API_PATH().opsisdis.rekap_padam.trans_gangguan_new;
    const payload = {
      ...data,
      created_user: currentUser.id_user, // Sesuaikan field-nya
      panjang_kms: data.panjang_jaringan,
    };
    // Create cancel token
    const source = axios.CancelToken.source();

    try {
      // Mengirim data dengan struktur yang telah dibersihkan
      const resTransGangguan: any = await postByPath(
        apiPathTransGangguan,
        payload,
        source.token
      );

      if (
        resTransGangguan?.status === 404 ||
        resTransGangguan?.status === 400
      ) {
        dispatchNotification(
          `Gagal mendapatkan gangguan_penyulang_id: ${
            resTransGangguan?.message || "Unknown Error"
          }`,
          "danger"
        );
        return;
      }

      // const gangguan_penyulang_id = resTransGangguan?.gangguan_penyulang_id;
      const gangguan_penyulang_id =
        resTransGangguan?.results.id_trans_anev_gangguan;

      if (!gangguan_penyulang_id) {
        dispatchNotification("gangguan_penyulang_id tidak ditemukan", "danger");
        return;
      }

      // Add gangguan_penyulang_id to each row data
      const updatedRowsData = cleanedRows.map((row) => ({
        ...row,
        id_trans_anev_gangguan: gangguan_penyulang_id,
        jenis: "PENGUSUTAN",
      }));

      const updatedRowsDataPenormalan = cleanedRowsPenormalan.map((row) => ({
        ...row,
        id_trans_anev_gangguan: gangguan_penyulang_id,
        jenis: "PENORMALAN",
      }));

      const updatedRowsDataFasilitas = cleanedRowsFasilitas.map((row) => ({
        ...row,
        id_trans_anev_gangguan: gangguan_penyulang_id,
        jenis: "HFD",
      }));

      const updatedRowsManuverData = cleanedRowsManuver.map((row) => ({
        ...row,
        id_trans_anev_gangguan: gangguan_penyulang_id,
      }));

      // API paths for 'fault' and 'manuver'
      // const apiPathFault = API_PATH().opsisdis.rekap_padam.fi;
      const apiPathFault = API_PATH().opsisdis.rekap_padam.trans_fasilitas;
      const apiPathManuver = API_PATH().opsisdis.rekap_padam.kronologis;

      // Send requests to both APIs for each row
      const [reqFaults, reqManuver]: any = await Promise.all([
        Promise.all(
          updatedRowsData.map((row) =>
            postByPath(apiPathFault, row, source.token)
          )
        ),
        Promise.all(
          updatedRowsDataPenormalan.map((row) =>
            postByPath(apiPathFault, row, source.token)
          )
        ),
        Promise.all(
          updatedRowsDataFasilitas.map((row) =>
            postByPath(apiPathFault, row, source.token)
          )
        ),
        Promise.all(
          updatedRowsManuverData.map((row) =>
            postByPath(apiPathManuver, row, source.token)
          )
        ),
      ]);

      // Handle response for 'fault'
      reqFaults.forEach((res: any) => {
        if (res?.status === 404 || res?.status === 400) {
          dispatchNotification(
            `Gagal Submit Fault data: ${res?.message || "Unknown Error"}`,
            "danger"
          );
        } else {
          console.log("Fault Success:", res.results);
        }
      });

      // Handle response for 'manuver'
      reqManuver.forEach(async (res: any) => {
        if (res?.status === 404 || res?.status === 400) {
          dispatchNotification(
            `Gagal Submit Manuver data: ${res?.message || "Unknown Error"}`,
            "danger"
          );
        } else {
          console.log("Manuver Success:", res.results);
        }
      });

      // Clear rows after successful submission
      setRows([]);
      setRowsPenormalan([]);
      setRowsFasilitas([]);
      setRowsDetailManuver([]);

      // Redirect to the desired page
      navigate("/opsisdis/entri_gangguan_padam");
      dispatchNotification("Sukses menambah data");
    } catch (err: any) {
      const response = err?.response?.data;
      let messages: string[] = [];

      // Tambahkan pesan umum jika ada
      if (response?.message) {
        messages.push(response.message);
      }

      // Tambahkan semua detail error dari field errors
      if (response?.errors && typeof response.errors === "object") {
        for (const field in response.errors) {
          const fieldMessages = response.errors[field];
          if (Array.isArray(fieldMessages)) {
            fieldMessages.forEach((msg) => {
              messages.push(`${field}: ${msg}`);
            });
          }
        }
      }

      const finalMessage = messages.length
        ? messages.join(", ")
        : "Unknown Error";
      dispatchNotification(`Gagal Submit data: ${finalMessage}`, "danger");
    }

    // setDataParams(data); // Update form data
  };

  const handleButtonClick = () => {
    // setLoading(true);
    // Buka halaman baru di tab atau jendela baru
    window.open("/opsisdis/entri_gangguan_padam/rekap/addjurnal", "_blank");
  };
const [activeTab, setActiveTab] = useState("tab1");
  return (
    <>
      <Row>
        <CustomDialogDelete
          isOpen={isDialogOpenDelete}
          onClose={() => setIsDialogOpenDelete(false)}
          message={dialogMessageDelete}
          onDelete={deleteData} // Memanggil fungsi deleteData setelah konfirmasi
        />
        <Col md={12} className="mb-4 position-static">
          <Card>
            <Card.Body>
              <FormData
                setError={setError}
                setValue={setValue}
                dataParams={dataParams}
                link="/opsisdis/entri_gangguan_padam"
                fields={EditRekapPadamField}
                path={API_PATH().opsisdis.rekap_padam.trans_gangguan_new}
                onLoading={setLoading}
                customLabel={"hide"}
                hideTitle
              >
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
                  <Tabs
                activeKey={activeTab}
                onSelect={(k:any) => setActiveTab(k)}
                className="mb-3"
              >
             {fProteksi === "REC" && (
         
            <Tab eventKey="tab1" title="GANGGUAN 20 KV">
                  <PemeriksaanLanjutanForm
                    //  getValues={getValues}
                    control={control}
                    register={register}
                    errors={errors}
                    setValue={setValue}
                    watch={watch}
                  />

                  <Row>
                    <Col md={6} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Manuver
                        </div>
                        <Button
                          variant="secondary"
                          onClick={addRow}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>
                      </StyledCardHeader>
                      <CardWidget classNameBody="mb-2">
                        <div className="mt-2 text-center">
                          {pengusutanStatus === "terisi" ? (
                            <span className="text-success fw-bold">Sudah terisi ✓</span>
                          ) : (
                            <span className="text-danger fw-bold">Belum terisi (minimal 1 baris) ✗</span>
                          )}
                        </div>
                        <Table bordered className="mt-3">
                         <thead>
                            <tr>
                              <th rowSpan={2} className="text-center " style={{ width: "35%" }}>Tanggal</th>
                              <th colSpan={2} className="text-center ">
                                JAM
                              </th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>Keterangan</th>
                              <th rowSpan={2} className="text-center " style={{ width: "5%" }}>Hapus</th>
                            </tr>
                            <tr>
                              <th className="text-center " style={{ width: "10%" }}>
                                OPEN
                              </th>
                              <th className="text-center " style={{ width: "10%" }}>
                                CLOSE
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((row, index) => (
                              <tr key={index}>

                                <td style={{ width: "35%" }}>
                                 <InputDate
                                  errors={errors}
                                  register={register}
                                  type="date"
                                  fieldName="jam_padam"
                                />
                                  
                                </td>
                                {/* <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`status${index}`}
                                    // options={OPTION_FAI_MTRZ}
                                    options={STATUS_NO}
                                    onChange={(value) =>
                                      handleRowChange(index, "status", value)
                                    }
                                  />
                                </td> */}
                                
                                <td style={{ width: "10%" }}>
                                  <InputDate
                                  {...register(`jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChange(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`jam${index}`}
                                />
                                </td>
                                <td style={{ width: "10%" }}>
                                  <InputDate
                                  {...register(`jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChange(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`jam${index}`}
                                />
                                </td>

                                
                                <td style={{ width: "20%" }}>
                                  <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "5%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() => handleDeleteRow(index)}
                                    tooltip="Hapus"
                                  >
                                    X
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </CardWidget>
                    </Col>
                    <Col md={6} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Kontrol Penormalan
                        </div>
                        <Button
                          variant="secondary"
                          onClick={addRowPenormalan}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>
                      </StyledCardHeader>
                      <CardWidget classNameBody="mb-2">
                        <Table bordered className="mt-3">
                           <thead>
                            <tr>
                              {/* <th rowSpan={2} className="text-center " style={{ width: "35%" }}>Tanggal</th> */}
                              <th colSpan={2} className="text-center ">
                                JAM
                              </th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>RC</th>
                              <th rowSpan={2} className="text-center " style={{ width: "5%" }}>Hapus</th>
                            </tr>
                            <tr>
                              <th className="text-center " style={{ width: "10%" }}>
                                OPEN
                              </th>
                              <th className="text-center " style={{ width: "10%" }}>
                                CLOSE
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {rowsPenormalan.map((row, index) => (
                              <tr key={index}>
                                {/* <td style={{ width: "35%" }}>
                                  <Form.Control
                                    {...register(`penormalan_poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChangePenormalan(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`penormalan_status${index}`}
                                    options={STATUS_PENORMALAN}
                                    onChange={(value) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "status",
                                        value
                                      )
                                    }
                                  />
                                </td> */}
                                <td style={{ width: "20%" }}>
                                  <InputDate
                                  {...register(`penormalan_jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`penormalan_jam${index}`}
                                />
                                </td>
                                <td style={{ width: "20%" }}>
                                  <InputDate
                                  {...register(`penormalan_jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`penormalan_jam${index}`}
                                />
                                </td>
                                <td style={{ width: "20%" }}>
                                   <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "5%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() =>
                                      handleDeleteRowPenormalan(index)
                                    }
                                    tooltip="Hapus"
                                  >
                                    X
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </CardWidget>
                    </Col>
                    </Row>
                 </Tab>
      
                    )}
                     {fProteksi === "REC" && (
         
                <Tab eventKey="tab2" title="PEKERJAAN 20 KV">
                  <PemeriksaanLanjutanFormAddPengerjaan
                    //  getValues={getValues}
                    control={control}
                    register={register}
                    errors={errors}
                    setValue={setValue}
                    watch={watch}
                  />

                  <Row>
                    <Col md={6} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Kontrol Open
                        </div>
                        <Button
                          variant="secondary"
                          onClick={addRow}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>
                      </StyledCardHeader>
                      <CardWidget classNameBody="mb-2">
                        <div className="mt-2 text-center">
                          {pengusutanStatus === "terisi" ? (
                            <span className="text-success fw-bold">Sudah terisi ✓</span>
                          ) : (
                            <span className="text-danger fw-bold">Belum terisi (minimal 1 baris) ✗</span>
                          )}
                        </div>
                        <Table bordered className="mt-3">
                         <thead>
                            <tr>
                              <th rowSpan={2} className="text-center " style={{ width: "35%" }}>Tanggal</th>
                              <th rowSpan={2} className="text-center "> JAM</th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>R/L/S</th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>KEBERHASILAN RC</th>
                              <th rowSpan={2} className="text-center " style={{ width: "5%" }}>Hapus</th>
                            </tr>
                           
                          </thead>
                          <tbody>
                            {rows.map((row, index) => (
                              <tr key={index}>

                                <td style={{ width: "35%" }}>
                                 <InputDate
                                  errors={errors}
                                  register={register}
                                  type="date"
                                  fieldName="jam_padam"
                                />
                                  {/* <SelectAsyncDynamicTable
                                      fieldName={`id_poin${index}`}
                                      pathServiceName="master.fasop.c_point_station"
                                      labelField="path3"
                                      valueField="id"
                                      placeholder="Pilih..."
                                      isClearable={true}
                                      errors={errors}
                                      control={control}
                                      watchParent={selectedPenyulangId}
                                      queryParams={{
                                        nama_pointtype_in:'RTU,ZONA_RELAY_RTU,ZONA1_RTU_GI,ZONA1_RTU_GH,ZONA1_RTU_MP,ZONA1_RTU_REC,ZONA2_RTU_GI,ZONA2_RTU_GH,ZONA2_RTU_MP,ZONA2_RTU_REC,ZONA3_RTU_GI,ZONA3_RTU_GH,ZONA3_RTU_MP,ZONA3_RTU_REC',
                                        page: 1, limit: 10
                                      }}
                                      onChange={(value) => handleRowChange(index, 'poin', value)}
                                    /> */}
                                </td>
                                {/* <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`status${index}`}
                                    // options={OPTION_FAI_MTRZ}
                                    options={STATUS_NO}
                                    onChange={(value) =>
                                      handleRowChange(index, "status", value)
                                    }
                                  />
                                </td> */}
                                
                      
                                <td style={{ width: "10%" }}>
                                  <InputDate
                                  {...register(`jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChange(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`jam${index}`}
                                />
                                </td>

                                
                                <td style={{ width: "20%" }}>
                                  <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "20%" }}>
                                  <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "5%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() => handleDeleteRow(index)}
                                    tooltip="Hapus"
                                  >
                                    X
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </CardWidget>
                    </Col>
                    <Col md={6} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Kontrol Close
                        </div>
                        <Button
                          variant="secondary"
                          onClick={addRowPenormalan}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>
                      </StyledCardHeader>
                      <CardWidget classNameBody="mb-2">
                        <Table bordered className="mt-3">
                            <thead>
                            <tr>
                              <th rowSpan={2} className="text-center " style={{ width: "35%" }}>Tanggal</th>
                              <th rowSpan={2} className="text-center "> JAM</th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>R/L/S</th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>KEBERHASILAN RC</th>
                              <th rowSpan={2} className="text-center " style={{ width: "5%" }}>Hapus</th>
                            </tr>
                           
                          </thead>
                          <tbody>
                            {rowsPenormalan.map((row, index) => (
                              <tr key={index}>
                                 <td style={{ width: "35%" }}>
                                 <InputDate
                                  errors={errors}
                                  register={register}
                                  type="date"
                                  fieldName="jam_padam"
                                />
                                </td>
                                {/* <td style={{ width: "35%" }}>
                                  <Form.Control
                                    {...register(`penormalan_poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChangePenormalan(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`penormalan_status${index}`}
                                    options={STATUS_PENORMALAN}
                                    onChange={(value) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "status",
                                        value
                                      )
                                    }
                                  />
                                </td> */}
                               
                                <td style={{ width: "20%" }}>
                                  <InputDate
                                  {...register(`penormalan_jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`penormalan_jam${index}`}
                                />
                                </td>
                                <td style={{ width: "20%" }}>
                                   <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "20%" }}>
                                   <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "5%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() =>
                                      handleDeleteRowPenormalan(index)
                                    }
                                    tooltip="Hapus"
                                  >
                                    X
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </CardWidget>
                    </Col>
                    </Row>
               
                </Tab>
               )}
                {/* ================= TAB 3 ================= */}
                  {fProteksi !== "REC" && (
                <Tab eventKey="tab3" title="GANGGUAN GARDU INDUK">
                  <PemeriksaanLanjutanForm
                    //  getValues={getValues}
                    control={control}
                    register={register}
                    errors={errors}
                    setValue={setValue}
                    watch={watch}
                  />

                  <Row>
                    <Col md={6} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Manuver
                        </div>
                        <Button
                          variant="secondary"
                          onClick={addRow}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>
                      </StyledCardHeader>
                      <CardWidget classNameBody="mb-2">
                        <div className="mt-2 text-center">
                          {pengusutanStatus === "terisi" ? (
                            <span className="text-success fw-bold">Sudah terisi ✓</span>
                          ) : (
                            <span className="text-danger fw-bold">Belum terisi (minimal 1 baris) ✗</span>
                          )}
                        </div>
                        <Table bordered className="mt-3">
                         <thead>
                            <tr>
                              <th rowSpan={2} className="text-center " style={{ width: "35%" }}>Tanggal</th>
                              <th colSpan={2} className="text-center ">
                                JAM
                              </th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>Keterangan</th>
                              <th rowSpan={2} className="text-center " style={{ width: "5%" }}>Hapus</th>
                            </tr>
                            <tr>
                              <th className="text-center " style={{ width: "10%" }}>
                                OPEN
                              </th>
                              <th className="text-center " style={{ width: "10%" }}>
                                CLOSE
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((row, index) => (
                              <tr key={index}>

                                <td style={{ width: "35%" }}>
                                 <InputDate
                                  errors={errors}
                                  register={register}
                                  type="date"
                                  fieldName="jam_padam"
                                />
                                  {/* <SelectAsyncDynamicTable
                                      fieldName={`id_poin${index}`}
                                      pathServiceName="master.fasop.c_point_station"
                                      labelField="path3"
                                      valueField="id"
                                      placeholder="Pilih..."
                                      isClearable={true}
                                      errors={errors}
                                      control={control}
                                      watchParent={selectedPenyulangId}
                                      queryParams={{
                                        nama_pointtype_in:'RTU,ZONA_RELAY_RTU,ZONA1_RTU_GI,ZONA1_RTU_GH,ZONA1_RTU_MP,ZONA1_RTU_REC,ZONA2_RTU_GI,ZONA2_RTU_GH,ZONA2_RTU_MP,ZONA2_RTU_REC,ZONA3_RTU_GI,ZONA3_RTU_GH,ZONA3_RTU_MP,ZONA3_RTU_REC',
                                        page: 1, limit: 10
                                      }}
                                      onChange={(value) => handleRowChange(index, 'poin', value)}
                                    /> */}
                                </td>
                                {/* <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`status${index}`}
                                    // options={OPTION_FAI_MTRZ}
                                    options={STATUS_NO}
                                    onChange={(value) =>
                                      handleRowChange(index, "status", value)
                                    }
                                  />
                                </td> */}
                                
                                <td style={{ width: "10%" }}>
                                  <InputDate
                                  {...register(`jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChange(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`jam${index}`}
                                />
                                </td>
                                <td style={{ width: "10%" }}>
                                  <InputDate
                                  {...register(`jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChange(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`jam${index}`}
                                />
                                </td>

                                
                                <td style={{ width: "20%" }}>
                                  <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "5%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() => handleDeleteRow(index)}
                                    tooltip="Hapus"
                                  >
                                    X
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </CardWidget>
                    </Col>
                    <Col md={6} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Kontrol Penormalan
                        </div>
                        <Button
                          variant="secondary"
                          onClick={addRowPenormalan}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>
                      </StyledCardHeader>
                      <CardWidget classNameBody="mb-2">
                        <Table bordered className="mt-3">
                           <thead>
                            <tr>
                              {/* <th rowSpan={2} className="text-center " style={{ width: "35%" }}>Tanggal</th> */}
                              <th colSpan={2} className="text-center ">
                                JAM
                              </th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>RC</th>
                              <th rowSpan={2} className="text-center " style={{ width: "5%" }}>Hapus</th>
                            </tr>
                            <tr>
                              <th className="text-center " style={{ width: "10%" }}>
                                OPEN
                              </th>
                              <th className="text-center " style={{ width: "10%" }}>
                                CLOSE
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {rowsPenormalan.map((row, index) => (
                              <tr key={index}>
                                {/* <td style={{ width: "35%" }}>
                                  <Form.Control
                                    {...register(`penormalan_poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChangePenormalan(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`penormalan_status${index}`}
                                    options={STATUS_PENORMALAN}
                                    onChange={(value) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "status",
                                        value
                                      )
                                    }
                                  />
                                </td> */}
                                <td style={{ width: "20%" }}>
                                  <InputDate
                                  {...register(`penormalan_jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`penormalan_jam${index}`}
                                />
                                </td>
                                <td style={{ width: "20%" }}>
                                  <InputDate
                                  {...register(`penormalan_jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`penormalan_jam${index}`}
                                />
                                </td>
                                <td style={{ width: "20%" }}>
                                   <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "5%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() =>
                                      handleDeleteRowPenormalan(index)
                                    }
                                    tooltip="Hapus"
                                  >
                                    X
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </CardWidget>
                    </Col>
                    </Row>
                </Tab>
 )}
                {/* ================= TAB 4 ================= */}
                {fProteksi !== "REC" && (
                <Tab eventKey="tab4" title="PEKERJAAN GARDU INDUK">
                  <PemeriksaanLanjutanFormAddPengerjaanGI
                    //  getValues={getValues}
                    control={control}
                    register={register}
                    errors={errors}
                    setValue={setValue}
                    watch={watch}
                  />

                  <Row>
                    <Col md={6} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Manuver
                        </div>
                        <Button
                          variant="secondary"
                          onClick={addRow}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>
                      </StyledCardHeader>
                      <CardWidget classNameBody="mb-2">
                        <div className="mt-2 text-center">
                          {pengusutanStatus === "terisi" ? (
                            <span className="text-success fw-bold">Sudah terisi ✓</span>
                          ) : (
                            <span className="text-danger fw-bold">Belum terisi (minimal 1 baris) ✗</span>
                          )}
                        </div>
                        <Table bordered className="mt-3">
                         <thead>
                            <tr>
                              <th rowSpan={2} className="text-center " style={{ width: "35%" }}>Tanggal</th>
                              <th colSpan={2} className="text-center ">
                                JAM
                              </th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>Keterangan</th>
                              <th rowSpan={2} className="text-center " style={{ width: "5%" }}>Hapus</th>
                            </tr>
                            <tr>
                              <th className="text-center " style={{ width: "10%" }}>
                                OPEN
                              </th>
                              <th className="text-center " style={{ width: "10%" }}>
                                CLOSE
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((row, index) => (
                              <tr key={index}>

                                <td style={{ width: "35%" }}>
                                 <InputDate
                                  errors={errors}
                                  register={register}
                                  type="date"
                                  fieldName="jam_padam"
                                />
                                  {/* <SelectAsyncDynamicTable
                                      fieldName={`id_poin${index}`}
                                      pathServiceName="master.fasop.c_point_station"
                                      labelField="path3"
                                      valueField="id"
                                      placeholder="Pilih..."
                                      isClearable={true}
                                      errors={errors}
                                      control={control}
                                      watchParent={selectedPenyulangId}
                                      queryParams={{
                                        nama_pointtype_in:'RTU,ZONA_RELAY_RTU,ZONA1_RTU_GI,ZONA1_RTU_GH,ZONA1_RTU_MP,ZONA1_RTU_REC,ZONA2_RTU_GI,ZONA2_RTU_GH,ZONA2_RTU_MP,ZONA2_RTU_REC,ZONA3_RTU_GI,ZONA3_RTU_GH,ZONA3_RTU_MP,ZONA3_RTU_REC',
                                        page: 1, limit: 10
                                      }}
                                      onChange={(value) => handleRowChange(index, 'poin', value)}
                                    /> */}
                                </td>
                                {/* <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`status${index}`}
                                    // options={OPTION_FAI_MTRZ}
                                    options={STATUS_NO}
                                    onChange={(value) =>
                                      handleRowChange(index, "status", value)
                                    }
                                  />
                                </td> */}
                                
                                <td style={{ width: "10%" }}>
                                  <InputDate
                                  {...register(`jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChange(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`jam${index}`}
                                />
                                </td>
                                <td style={{ width: "10%" }}>
                                  <InputDate
                                  {...register(`jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChange(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`jam${index}`}
                                />
                                </td>

                                
                                <td style={{ width: "20%" }}>
                                  <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "5%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() => handleDeleteRow(index)}
                                    tooltip="Hapus"
                                  >
                                    X
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </CardWidget>
                    </Col>
                    <Col md={6} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Kontrol Penormalan
                        </div>
                        <Button
                          variant="secondary"
                          onClick={addRowPenormalan}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>
                      </StyledCardHeader>
                      <CardWidget classNameBody="mb-2">
                        <Table bordered className="mt-3">
                           <thead>
                            <tr>
                              {/* <th rowSpan={2} className="text-center " style={{ width: "35%" }}>Tanggal</th> */}
                              <th colSpan={2} className="text-center ">
                                JAM
                              </th>
                              <th rowSpan={2} className="text-center " style={{ width: "20%" }}>RC</th>
                              <th rowSpan={2} className="text-center " style={{ width: "5%" }}>Hapus</th>
                            </tr>
                            <tr>
                              <th className="text-center " style={{ width: "10%" }}>
                                OPEN
                              </th>
                              <th className="text-center " style={{ width: "10%" }}>
                                CLOSE
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {rowsPenormalan.map((row, index) => (
                              <tr key={index}>
                                {/* <td style={{ width: "35%" }}>
                                  <Form.Control
                                    {...register(`penormalan_poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChangePenormalan(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`penormalan_status${index}`}
                                    options={STATUS_PENORMALAN}
                                    onChange={(value) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "status",
                                        value
                                      )
                                    }
                                  />
                                </td> */}
                                <td style={{ width: "20%" }}>
                                  <InputDate
                                  {...register(`penormalan_jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`penormalan_jam${index}`}
                                />
                                </td>
                                <td style={{ width: "20%" }}>
                                  <InputDate
                                  {...register(`penormalan_jam${index}`, {
                                    value: row?.jam || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowChangePenormalan(
                                        index,
                                        "jam",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="time"
                                  fieldName={`penormalan_jam${index}`}
                                />
                                </td>
                                <td style={{ width: "20%" }}>
                                   <Form.Control
                                    {...register(`poin${index}`, {
                                      onChange: (e) =>
                                        handleRowChange(
                                          index,
                                          "poin",
                                          e.target.value
                                        ),
                                    })}
                                    isInvalid={errors[`poin${index}`]}
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors[`poin${index}`]?.message}
                                  </Form.Control.Feedback>
                                </td>
                                <td style={{ width: "5%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() =>
                                      handleDeleteRowPenormalan(index)
                                    }
                                    tooltip="Hapus"
                                  >
                                    X
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </CardWidget>
                    </Col>
                    </Row>
                </Tab>
                    )}
              </Tabs>
                  <hr className="mt-2" />
                  <div className="d-flex gap-2 mt-1">
                    <Button type="submit" variant="primary" isLoading={loading}>
                      Simpan
                    </Button>
                    <a
                      className="btn btn-primary"
                      type="button"
                      onClick={handleButtonClick}
                    >
                      + Buat Jurnal Baru
                    </a>

                    <a
                      className="btn btn-danger"
                      type="button"
                      onClick={() => {
                        navigate("/opsisdis/entri_gangguan_padam");
                      }}
                    >
                      Back
                    </a>
                  </div>
                </Form>
              </FormData>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      
    </>
  );
}

export default UpdateRekapPadam;
