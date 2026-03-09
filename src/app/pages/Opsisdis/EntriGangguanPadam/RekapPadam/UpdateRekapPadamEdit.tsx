import React, { useEffect, useState } from "react";
import { Card, Col, Row, Form, Table } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import {
  postByPath,
  getAllByPath,
  putByPath,
  deleteByPath,
  getByIdPath,
} from "@app/services/main.service"; // Pastikan path ini sesuai dengan lokasi `postByPath`
import SelectFormStaticTable from "@app/modules/SelectForm/SelectFormStaticTableValue";
import FormData from "@app/modules/Form/FormData";
import Button from "@app/components/Button/Button";
// import SelectAsyncDynamicTable from "@app/modules/SelectForm/SelectAsyncDynamicTableValueEdit";
import CustomDialogDelete from "./CustomDialogDelete";
import CardWidget from "@app/components/Card/CardWidgetBlack";
// import {  NO_URUT,STATUS_NO,STATUS_KRONOLOGIS,OPTION_FAI_MTRZ,INDIKASI_FI} from "@app/configs/select-options/rekap_padam.select";
import {
  STATUS_NO,
  AKSI_CAMPURAN,
  STATUS_KRONOLOGIS,
  OPTION_FAI_MTRZ,
  INDIKASI_FI,
  STATUS_PENORMALAN,
  STATUS_HFD,
  KETERANGAN_HFD,
} from "@app/configs/select-options/rekap_padam.select";
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import {
  EditRekapPadamField,
  IUpdateRekapPadam,
} from "@app/interface/rekap-padam/edit-form-rekap-padam.interface";
import axios from "axios";
import { useDispatch } from "react-redux";
import { API_PATH } from "@app/services/_path.service";
import PemeriksaanLanjutanForm from "./PemeriksaanLanjutanForm";
import { useNavigate, useParams } from "react-router-dom";
import InputDate from "@app/components/Date/InputDate";
import { notificationTemplate } from "@app/helper/notificationTemplate";
import { addNotification } from "@app/store/notification/notification.action";
import { useWatch } from "react-hook-form";
import ModalFormWO from "@app/components/Modals/ModalFormWO";
import DetailLisGardu from "./DetailLisGardu";
// import DetailGarduPadam from './DetailGarduPadam'
import styled from "styled-components";
import { debounce } from "lodash";
import KeteranganRCForm from "./KeteranganRCForm";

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

function UpdateRekapPadamEdit() {
  // function UpdateRekapPadam({ combinedData }: any) {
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

  const [dataParams, setDataParams] = useState<any>();
  const navigate = useNavigate();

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
    kat_gangguan: Yup.string().nullable(),
    kategori_gangguan: Yup.string().nullable(),
    penyebab_gangguan_id: Yup.string().nullable(),
    jenis_gangguan: Yup.string().required("Jenis Gangguan harus diisi"),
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
    proteksi: Yup.string().required("Nomor Gangguan harus diisi"),
    alamat: Yup.string().nullable(),
    jenis_jtm: Yup.string().nullable(),
    lat: Yup.string().nullable(),
    lon: Yup.string().nullable(),
    gardu_distribusi_id: Yup.string().nullable(),
    jam_padam: Yup.string().required("Jam Padam harus diisi"),
    jam_manuver: Yup.string().required("Jam Nyala Awal harus diisi"),
    jam_lokalisir: Yup.string().nullable(),
    jam_nyala: Yup.string().required("Jam Nyala harus diisi"),
    beban: Yup.string().nullable(),
    beban_ftr: Yup.string().nullable(),
    r: Yup.string().nullable(),
    s: Yup.string().nullable(),
    t: Yup.string().nullable(),
    n: Yup.string().nullable(),
    relay: Yup.string().required("Relay harus diisi"),
    fasilitas_id: Yup.string().nullable(),
    sub_fasilitas_id: Yup.string().nullable(),
    equipment_id: Yup.string().nullable(),
    dampak_kerusakan_id: Yup.string().nullable(),
    kelompok_penyebab_id: Yup.string().nullable(),
    penyebab_padam: Yup.string().nullable(),
    verifikasi_up3: Yup.string().nullable(),
    status_selesai: Yup.string().nullable(),
    usulan_anev_up3: Yup.string().nullable(),
    kinerja_fgtm: Yup.string().nullable(),
    keterangan_fgtm: Yup.string().nullable(),
    jumlah_pelanggan: Yup.string().required('Jumlah Pelanggan harus diisi'),
    gardu_nyala: Yup.string().nullable(),
    lokasi_gangguan: Yup.string().required('Lokasi Gangguan harus diisi'),
    tindak_lanjut: Yup.string().required('Tindak Lanjut harus diisi'),
    lolos_proteksi: Yup.string().nullable(),
    keterangan_ftr: Yup.string().nullable(),
    keterangan_validasi_ftr: Yup.string().nullable(),
    kinerja_rct: Yup.string().nullable(),
    keterangan_rct: Yup.string().nullable(),
    dispatcher_id: Yup.string().nullable(),
    cctm_id: Yup.string().nullable(),

    //NEW 2
    tanggal_padam: Yup.string().required("Tanggal Padam harus diisi"),
    wilayah_padam: Yup.string().nullable(),
    jumlah_gardu_padam: Yup.number().nullable(),
    gardu_nyala_pertama: Yup.number().nullable(),
    arus_r: Yup.number().nullable(),
    arus_s: Yup.number().nullable(),
    arus_t: Yup.number().nullable(),
    arus_n: Yup.number().nullable(),
    status_padam: Yup.string().when("jenis_gangguan", {
      is: (val: string) => val === "TEMPORER",
      then: Yup.string().required(
        "Status Padam harus diisi ketika gangguan TEMPORER"
      ),
      otherwise: Yup.string().nullable(),
    }),

    ket_penyebab_padam: Yup.string().required("Penyebab Padam harus diisi"),
    status_gangguan_selesai: Yup.string().nullable(),
    ket_kinerja_fgtm: Yup.string().nullable(),
    jumlah_gardu_realtime: Yup.string().nullable(),
    ket_lolos_proteksi: Yup.string().nullable(),
    kinerja_ftr: Yup.string().nullable(),
    ket_kinerja_ftr: Yup.string().nullable(),
    evaluasi_kinerja_ftr: Yup.string().nullable(),
    evaluasi_kinerja_rct: Yup.string().nullable(),
    id_penyulang: Yup.string().required("Penyulang harus diisi"),
    id_gardu_induk: Yup.string().nullable(),
    id_up3: Yup.string().nullable(),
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
    panjang_kms: Yup.string().nullable(),
    status_penyulang: Yup.string().nullable(),
    jumlah_keypoint: Yup.string().nullable(),
    avg_keypoint: Yup.string().nullable(),
    kali_gangguan: Yup.string().nullable(),
    kali_manuver: Yup.string().required("Kali Manuver harus diisi"),
    status_flisr: Yup.string().required("Status FLISR harus diisi"),
    ket_flisr: Yup.string().when("status_flisr", {
        is: (val: string) => val === "Sudah FLISR",
        then: Yup.string().required(
          "ket FLISR harus diisi ketika status FLISR Sudah FLISR"
        ),
        otherwise: Yup.string().nullable(),
      }),
    
    //FASILITAS
    poin: Yup.string().nullable(),
    no_urut: Yup.string().nullable(),
    jenis: Yup.string().nullable(),
    id_trans_anev_gangguan: Yup.string().nullable(),
    kode_apkt: Yup.string().required("Kode J APKT harus diisi"),
     
  });

  const [formModel] = useState<any>({
    status_data: 0,
    // zone: 1, // Pastikan nilai default adalah string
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
  const selectedPenyulangId = useWatch({ control, name: "id_penyulang" });
  useEffect(() => {
    if (selectedPenyulangId) {
      // Perform your API call here using selectedPenyulangId
      console.log(
        "Selected Penyulang ID yang di rekap padam:",
        selectedPenyulangId
      );
      // fetchGIData(selectedPenyulangId); // Call your function to fetch data
    }
  }, [selectedPenyulangId]);

  const selectedup3Id = useWatch({ control, name: "id_up3" });
  useEffect(() => {
    if (selectedup3Id) {
      // Perform your API call here using selectedup3Id
      console.log("Selected up3 ID yang di rekap padam:", selectedup3Id);
      // fetchGIData(selectedup3Id); // Call your function to fetch data
    }
  }, [selectedup3Id]);

  const { id } = useParams();
  const watchtgl_gangguan = useWatch({ control, name: "tanggal_padam" });
  const watchjam_gangguan = useWatch({ control, name: "jam_padam" });
  const watchTrafo = useWatch({ control, name: "trafo_id" });
  const watchGI = useWatch({ control, name: "id_gardu_induk" });
  
  const datetimeGangguan = `${watchtgl_gangguan} ${watchjam_gangguan}`;

  useEffect(() => {
    if (id) {
      // Perform your API call here using id
      console.log("Selected ID2:", id);
      getDataById();
      getDataByIdFI();
      getDataByIdFIPenormalan();
      getDataByIdFIFasilitas();
    }
  }, [id]);

  const getDataById = async () => {
    const source = axios.CancelToken.source();
    try {
      const params = {
        page: -1,
        limit: -1,
        // gangguan_penyulang_id: id,
        id_trans_anev_gangguan: id,
      };

      // Define your API paths
      const detailPath = API_PATH().opsisdis.rekap_padam.kronologis;

      // Fetch primary data, penyulangfi data, and detail data
      const detailData: any = await getAllByPath(
        detailPath,
        params,
        source.token
      );

      // Combine all data (optional)
      const combinedData = {
        ...detailData?.results,
      };

      console.log("combinedData:", combinedData);

      // Update rowsDetailManuver with the detail data
      setRowsDetailManuver(detailData?.results || []);

      detailData.results.forEach((item: any, index: number) => {
        setValue(`tanggal${index}`, item.tanggal);
        setValue(`jam${index}`, item.jam);
        // setValue(`jam_kronologis${index}`, item.jam_kronologis);
        setValue(`jam_kronologis${index}`, item.jam_kronologis?.slice(0, 16));
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getDataByIdFI = async () => {
    const source = axios.CancelToken.source();
    try {
      const params = {
        page: -1,
        limit: -1,
        // gangguan_penyulang_id: id,
        id_trans_anev_gangguan: id,
        jenis: "PENGUSUTAN",
      };

      // Define your API paths

      const penyulangfiPath = API_PATH().opsisdis.rekap_padam.trans_fasilitas;

      // Fetch primary data, penyulangfi data, and detail data
      const penyulangfiData: any = await getAllByPath(
        penyulangfiPath,
        params,
        source.token
      );

      // Combine all data (optional)
      const combinedData = {
        ...penyulangfiData?.results,
      };

      console.log("combinedData:", combinedData);
          penyulangfiData?.results?.forEach((item: any, index: number) => {
        setValue(`id_poin${index}`, item.id_poin);      // ← ini yang penting!
        setValue(`status${index}`, item.status);
        setValue(`aksi${index}`, item.aksi);
        setValue(`jam${index}`, item.jam);
        // tambah field lain kalau perlu
      });

      // Update rowsDetailManuver with the detail data
      setRows(penyulangfiData?.results || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getDataByIdFIPenormalan = async () => {
    const source = axios.CancelToken.source();
    try {
      const params = {
        page: -1,
        limit: -1,
        id_trans_anev_gangguan: id,
        jenis: "PENORMALAN",
      };

      // Define your API paths

      const penyulangfiPath = API_PATH().opsisdis.rekap_padam.trans_fasilitas;

      // Fetch primary data, penyulangfi data, and detail data
      const penyulangfiData: any = await getAllByPath(
        penyulangfiPath,
        params,
        source.token
      );

      // Combine all data (optional)
      const combinedData = {
        ...penyulangfiData?.results,
      };

      console.log("combinedData:", combinedData);

      // Update rowsDetailManuver with the detail data
      setRowsPenormalan(penyulangfiData?.results || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getDataByIdFIFasilitas = async () => {
    const source = axios.CancelToken.source();
    try {
      const params = {
        page: -1,
        limit: -1,
        id_trans_anev_gangguan: id,
        jenis: "HFD",
      };

      // Define your API paths

      const penyulangfiPath = API_PATH().opsisdis.rekap_padam.trans_fasilitas;

      // Fetch primary data, penyulangfi data, and detail data
      const penyulangfiData: any = await getAllByPath(
        penyulangfiPath,
        params,
        source.token
      );

      // Combine all data (optional)
      const combinedData = {
        ...penyulangfiData?.results,
      };

      console.log("combinedData:", combinedData);

      // Update rowsDetailManuver with the detail data
      setRowsFasilitas(penyulangfiData?.results || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const [rows, setRows] = useState<any[]>([]);
  const [rowsPenormalan, setRowsPenormalan] = useState<any[]>([]);
  const [rowsFasilitas, setRowsFasilitas] = useState<any[]>([]);
  const [rowsDetailManuver, setRowsDetailManuver] = useState<any[]>([]);

  const refreshTableDataFI = async () => {
    const source = axios.CancelToken.source();
    const params = {
      page: -1,
      limit: -1,
      id_trans_anev_gangguan: id,
      jenis: "PENGUSUTAN",
    };

    try {
      // const response = await getAllData(); // Ambil data terbaru dari server
      const FIData: any = await getAllByPath(
        API_PATH().opsisdis.rekap_padam.trans_fasilitas,
        params,
        source.token
      );
      setRows(FIData?.results || []);
      // setRowsDetailManuver(response.data);  // Update state dengan data terbaru dari server
    } catch (err: any) {
      dispatchNotification("Gagal memuat data terbaru.", "danger");
      console.error("Gagal memuat data:", err);
    }
  };

  const refreshTableDataFIPenormalan = async () => {
    const source = axios.CancelToken.source();
    const params = {
      page: -1,
      limit: -1,
      id_trans_anev_gangguan: id,
      jenis: "PENORMALAN",
    };

    try {
      // const response = await getAllData(); // Ambil data terbaru dari server
      const FIData: any = await getAllByPath(
        API_PATH().opsisdis.rekap_padam.trans_fasilitas,
        params,
        source.token
      );
      setRowsPenormalan(FIData?.results || []);
      // setRowsDetailManuver(response.data);  // Update state dengan data terbaru dari server
    } catch (err: any) {
      dispatchNotification("Gagal memuat data terbaru.", "danger");
      console.error("Gagal memuat data:", err);
    }
  };

  const refreshTableDataFIFasilitas = async () => {
    const source = axios.CancelToken.source();
    const params = {
      page: -1,
      limit: -1,
      id_trans_anev_gangguan: id,
      jenis: "HFD",
    };

    try {
      // const response = await getAllData(); // Ambil data terbaru dari server
      const FIData: any = await getAllByPath(
        API_PATH().opsisdis.rekap_padam.trans_fasilitas,
        params,
        source.token
      );
      setRowsFasilitas(FIData?.results || []);
      // setRowsDetailManuver(response.data);  // Update state dengan data terbaru dari server
    } catch (err: any) {
      dispatchNotification("Gagal memuat data terbaru.", "danger");
      console.error("Gagal memuat data:", err);
    }
  };

  const addRow = async () => {
    //ROW PENGUSUTAN
    if (rows.length >= 10) {
      dispatchNotification(
        "Maksimal hanya bisa menambahkan 10 fasilitas.",
        "warning"
      );
      return;
    }

    const newRowFI = {
      id_trans_anev_gangguan: id,
      jenis: "PENGUSUTAN",
    }; // Data row kosong (atau data awal jika ada kebutuhan)

    // Update state dengan menambahkan baris baru
    setRows((prevRowsFI) => [...prevRowsFI, newRowFI]);

    // Lakukan postByPath untuk menambahkan data baru ke server
    const source = axios.CancelToken.source();

    try {
      // Kirimkan data baru ke server (misalnya data kosong atau data yang lebih spesifik)
      const response = await postByPath(
        API_PATH().opsisdis.rekap_padam.trans_fasilitas,
        newRowFI,
        source.token
      );

      // Jika berhasil
      // dispatchNotification('Sukses Menambahkan data manuver.', 'success');
      console.log("Berhasil menambahkan data ke server:", response);
      refreshTableDataFI();
      refreshTableDataFIPenormalan();
      refreshTableDataFIFasilitas();
    } catch (err: any) {
      // Jika gagal
      // dispatchNotification('Gagal Menambahkan data manuver.', 'danger');
      console.error("Gagal menambahkan data ke server:", err);
      refreshTableDataFI();
      refreshTableDataFIPenormalan();
      refreshTableDataFIFasilitas();
    }
  };

  const addRowPenormalan = async () => {
    //ROW PENORMALAN
    if (rowsPenormalan.length >= 10) {
      dispatchNotification(
        "Maksimal hanya bisa menambahkan 10 fasilitas.",
        "warning"
      );
      return;
    }

    const newRowFI = {
      id_trans_anev_gangguan: id,
      jenis: "PENORMALAN",
    }; // Data row kosong (atau data awal jika ada kebutuhan)

    // Update state dengan menambahkan baris baru
    setRowsPenormalan((prevRowsFI) => [...prevRowsFI, newRowFI]);

    // Lakukan postByPath untuk menambahkan data baru ke server
    const source = axios.CancelToken.source();

    try {
      // Kirimkan data baru ke server (misalnya data kosong atau data yang lebih spesifik)
      const response = await postByPath(
        API_PATH().opsisdis.rekap_padam.trans_fasilitas,
        newRowFI,
        source.token
      );

      // Jika berhasil
      // dispatchNotification('Sukses Menambahkan data manuver.', 'success');
      console.log("Berhasil menambahkan data ke server:", response);
      refreshTableDataFIPenormalan();
      refreshTableDataFI();
      refreshTableDataFIFasilitas();
    } catch (err: any) {
      // Jika gagal
      // dispatchNotification('Gagal Menambahkan data manuver.', 'danger');
      console.error("Gagal menambahkan data ke server:", err);
      refreshTableDataFIPenormalan();
      refreshTableDataFI();
      refreshTableDataFIFasilitas();
    }
  };

  const addRowFasilitas = async () => {
    // Cek apakah sudah mencapai batas maksimal 3 baris
    if (rowsFasilitas.length >= 3) {
      dispatchNotification(
        "Maksimal hanya bisa menambahkan 3 fasilitas.",
        "warning"
      );
      return;
    }

    const newRowFI = {
      id_trans_anev_gangguan: id,
      jenis: "HFD",
    }; // Data row kosong (atau data awal jika ada kebutuhan)

    // Update state dengan menambahkan baris baru
    setRowsFasilitas((prevRowsFI) => [...prevRowsFI, newRowFI]);

    // Lakukan postByPath untuk menambahkan data baru ke server
    const source = axios.CancelToken.source();

    try {
      // Kirimkan data baru ke server (misalnya data kosong atau data yang lebih spesifik)
      const response = await postByPath(
        API_PATH().opsisdis.rekap_padam.trans_fasilitas,
        newRowFI,
        source.token
      );

      // Jika berhasil
      // dispatchNotification('Sukses Menambahkan data manuver.', 'success');
      console.log("Berhasil menambahkan data ke server:", response);
      refreshTableDataFIPenormalan();
      refreshTableDataFIFasilitas();
      refreshTableDataFI();
    } catch (err: any) {
      // Jika gagal
      // dispatchNotification('Gagal Menambahkan data manuver.', 'danger');
      console.error("Gagal menambahkan data ke server:", err);
      refreshTableDataFIFasilitas();
      refreshTableDataFI();
    }
  };

  const handleDeleteRow = async (index: number) => {
    setDeleteIndex(index); // Simpan indeks baris manuver untuk penghapusan setelah konfirmasi
    setDeleteType("row"); // Tandai tipe penghapusan sebagai 'row'
    console.log("ini:", setDialogMessageDelete);
    const rowDataFI = rows[index];
    const source = axios.CancelToken.source();
    const { id_trans_anev_fasilitas: rowId1 } = rowDataFI; // Ganti id menjadi rowId untuk menghindari bentrok
    if (rowId1) {
      try {
        // Jika rowId ada, panggil deleteByPath untuk menghapus dari server
        await deleteByPath(
          API_PATH().opsisdis.rekap_padam.trans_fasilitas,
          rowId1,
          source.token
        );
        // dispatchNotification(`Sukses Menghapus`, 'success');
        console.log("Berhasil menghapus ID:", rowId1);
        refreshTableDataFI();
        refreshTableDataFIPenormalan();
        refreshTableDataFIFasilitas();
      } catch (err: any) {
        // dispatchNotification(`Gagal Menghapus`, 'danger');
        console.error("Gagal menghapus data dengan ID:", rowId1, "Error:", err);
        refreshTableDataFI();
        refreshTableDataFIPenormalan();
        refreshTableDataFIFasilitas();
      }
    } else {
      // Jika rowId tidak ada, artinya data belum tersimpan di server, cukup hapus dari state lokal
      const updatedRows = rows.filter((_, i) => i !== index);
      setRows(updatedRows);
      // dispatchNotification('Baris dihapus dari tampilan lokal.', 'info');
      console.log("Data lokal yang dihapus:", rowDataFI);
      refreshTableDataFI();
      refreshTableDataFIPenormalan();
      refreshTableDataFIFasilitas();
    }
  };

  const handleDeleteRowPenormalan = async (index: number) => {
    setDeleteIndex(index); // Simpan indeks baris manuver untuk penghapusan setelah konfirmasi
    setDeleteType("row"); // Tandai tipe penghapusan sebagai 'row'
    console.log("ini:", setDialogMessageDelete);
    const rowDataFI = rowsPenormalan[index];
    const source = axios.CancelToken.source();
    const { id_trans_anev_fasilitas: rowId1 } = rowDataFI; // Ganti id menjadi rowId untuk menghindari bentrok
    if (rowId1) {
      try {
        // Jika rowId ada, panggil deleteByPath untuk menghapus dari server
        await deleteByPath(
          API_PATH().opsisdis.rekap_padam.trans_fasilitas,
          rowId1,
          source.token
        );
        // dispatchNotification(`Sukses Menghapus`, 'success');
        console.log("Berhasil menghapus ID:", rowId1);
        refreshTableDataFIPenormalan();
        refreshTableDataFI();
        refreshTableDataFIFasilitas();
      } catch (err: any) {
        // dispatchNotification(`Gagal Menghapus`, 'danger');
        console.error("Gagal menghapus data dengan ID:", rowId1, "Error:", err);
        refreshTableDataFIPenormalan();
        refreshTableDataFI();
        refreshTableDataFIFasilitas();
      }
    } else {
      // Jika rowId tidak ada, artinya data belum tersimpan di server, cukup hapus dari state lokal
      const updatedRows = rowsPenormalan.filter((_, i) => i !== index);
      setRowsPenormalan(updatedRows);
      // dispatchNotification('Baris dihapus dari tampilan lokal.', 'info');
      console.log("Data lokal yang dihapus:", rowDataFI);
      refreshTableDataFIPenormalan();
      refreshTableDataFI();
      refreshTableDataFIFasilitas();
    }
  };

  const handleDeleteRowFasilitas = async (index: number) => {
    setDeleteIndex(index); // Simpan indeks baris manuver untuk penghapusan setelah konfirmasi
    setDeleteType("row"); // Tandai tipe penghapusan sebagai 'row'
    console.log("ini:", setDialogMessageDelete);
    const rowDataFI = rowsFasilitas[index];
    const source = axios.CancelToken.source();
    const { id_trans_anev_fasilitas: rowId1 } = rowDataFI; // Ganti id menjadi rowId untuk menghindari bentrok
    if (rowId1) {
      try {
        // Jika rowId ada, panggil deleteByPath untuk menghapus dari server
        await deleteByPath(
          API_PATH().opsisdis.rekap_padam.trans_fasilitas,
          rowId1,
          source.token
        );
        // dispatchNotification(`Sukses Menghapus`, 'success');
        console.log("Berhasil menghapus ID:", rowId1);
        refreshTableDataFIFasilitas();
        refreshTableDataFI();
        refreshTableDataFIPenormalan();
      } catch (err: any) {
        // dispatchNotification(`Gagal Menghapus`, 'danger');
        console.error("Gagal menghapus data dengan ID:", rowId1, "Error:", err);
        refreshTableDataFIFasilitas();
        refreshTableDataFI();
        refreshTableDataFIPenormalan();
      }
    } else {
      // Jika rowId tidak ada, artinya data belum tersimpan di server, cukup hapus dari state lokal
      const updatedRows = rowsFasilitas.filter((_, i) => i !== index);
      setRowsFasilitas(updatedRows);
      // dispatchNotification('Baris dihapus dari tampilan lokal.', 'info');
      console.log("Data lokal yang dihapus:", rowDataFI);
      refreshTableDataFIFasilitas();
      refreshTableDataFI();
      refreshTableDataFIPenormalan();
    }
  };

  const handleRowChange = debounce(
    async (index: number, fieldName: string, value: any) => {
      const actualValue = value?.[`${fieldName}${index}`] || value;
      console.log(`Field: ${fieldName}, Extracted Value: ${actualValue}`);

      // Update state rows
      const updatedRows = rows.map((row, i) =>
        i === index ? { ...row, [fieldName]: actualValue } : row
      );
      setRows(updatedRows);
      setValue(`${fieldName}${index}`, actualValue);

      // Simpan perubahan langsung ke server
      const rowDataFI = updatedRows[index];
      const source = axios.CancelToken.source();
      // const { id: rowId1 } = rowDataFI;
      const { id_trans_anev_fasilitas: rowId1 } = rowDataFI;

      try {
        await putByPath(
          API_PATH().opsisdis.rekap_padam.trans_fasilitas,
          rowDataFI,
          rowId1,
          source.token
        );
        dispatchNotification(`Sukses Update`, "success");
        console.log("Updated Row Data:", rowDataFI);
        refreshTableDataFI();
        refreshTableDataFIPenormalan();
        refreshTableDataFIFasilitas();
      } catch (err: any) {
        dispatchNotification(`Gagal Update`, "danger");
        console.error("Error Updating:", err);
      }
    },
    500
  ); // Delay 500ms untuk mencegah request berulang

  const handleRowChangePenormalan = debounce(
    async (index: number, fieldName: string, value: any) => {
      const actualValue = value?.[`penormalan_${fieldName}${index}`] || value;
      console.log(`Field: ${fieldName}, Extracted Value: ${actualValue}`);

      // Update state rows
      const updatedRows = rowsPenormalan.map((row, i) =>
        i === index ? { ...row, [fieldName]: actualValue } : row
      );
      setRowsPenormalan(updatedRows);
      setValue(`penormalan_${fieldName}${index}`, actualValue);

      // Simpan perubahan langsung ke server
      const rowDataFI = updatedRows[index];
      const source = axios.CancelToken.source();
      // const { id: rowId1 } = rowDataFI;
      const { id_trans_anev_fasilitas: rowId1 } = rowDataFI;

      try {
        await putByPath(
          API_PATH().opsisdis.rekap_padam.trans_fasilitas,
          rowDataFI,
          rowId1,
          source.token
        );
        dispatchNotification(`Sukses Update`, "success");
        console.log("Updated Row Data:", rowDataFI);
        refreshTableDataFIPenormalan();
        refreshTableDataFI();
        refreshTableDataFIFasilitas();
      } catch (err: any) {
        dispatchNotification(`Gagal Update`, "danger");
        console.error("Error Updating:", err);
      }
    },
    500
  ); // Delay 500ms untuk mencegah request berulang

  const handleRowChangeFasilitas = debounce(
    async (index: number, fieldName: string, value: any) => {
      const actualValue = value?.[`fasilitas_${fieldName}${index}`] || value;
      console.log(`Field: ${fieldName}, Extracted Value: ${actualValue}`);

      // Update state rows
      const updatedRows = rowsFasilitas.map((row, i) =>
        i === index ? { ...row, [fieldName]: actualValue } : row
      );
      setRowsFasilitas(updatedRows);
      setValue(`fasilitas_${fieldName}${index}`, actualValue);

      // Simpan perubahan langsung ke server
      const rowDataFI = updatedRows[index];
      const source = axios.CancelToken.source();
      // const { id: rowId1 } = rowDataFI;
      const { id_trans_anev_fasilitas: rowId1 } = rowDataFI;

      try {
        await putByPath(
          API_PATH().opsisdis.rekap_padam.trans_fasilitas,
          rowDataFI,
          rowId1,
          source.token
        );
        dispatchNotification(`Sukses Update`, "success");
        console.log("Updated Row Data:", rowDataFI);
        refreshTableDataFIPenormalan();
        refreshTableDataFIFasilitas();
        refreshTableDataFI();
      } catch (err: any) {
        dispatchNotification(`Gagal Update`, "danger");
        console.error("Error Updating:", err);
      }
    },
    500
  ); // Delay 500ms untuk mencegah request berulang

  const refreshTableData = async () => {
    const source = axios.CancelToken.source();
    const params = {
      page: -1,
      limit: -1,
      // gangguan_penyulang_id: id,
      id_trans_anev_gangguan: id,
    };

    try {
      const detailData: any = await getAllByPath(
        API_PATH().opsisdis.rekap_padam.kronologis,
        params,
        source.token
      );
      setRowsDetailManuver(detailData?.results || []);
      // setRowsDetailManuver(response.data);  // Update state dengan data terbaru dari server
    } catch (err: any) {
      dispatchNotification("Gagal memuat data terbaru.", "danger");
      console.error("Gagal memuat data:", err);
    }
  };

  const addRowManuver = async () => {
    const newRow = {
      id_trans_anev_gangguan: id,
    }; // Data row kosong (atau data awal jika ada kebutuhan)

    // Update state dengan menambahkan baris baru
    setRowsDetailManuver((prevRows) => [...prevRows, newRow]);

    // Lakukan postByPath untuk menambahkan data baru ke server
    const source = axios.CancelToken.source();

    try {
      // Kirimkan data baru ke server (misalnya data kosong atau data yang lebih spesifik)
      const response = await postByPath(
        API_PATH().opsisdis.rekap_padam.kronologis,
        newRow,
        source.token
      );

      // Jika berhasil
      // dispatchNotification('Sukses Menambahkan data manuver.', 'success');
      console.log("Berhasil menambahkan data ke server:", response);
      refreshTableData();
    } catch (err: any) {
      // Jika gagal
      // dispatchNotification('Gagal Menambahkan data manuver.', 'danger');
      console.error("Gagal menambahkan data ke server:", err);
      refreshTableData();
    }
  };

  // Fungsi delete untuk RowManuver
  const handleDeleteRowManuver = async (index: number) => {
    setDeleteIndex(index); // Simpan indeks baris manuver untuk penghapusan setelah konfirmasi
    setDeleteType("manuver"); // Tandai tipe penghapusan sebagai 'manuver'

    // Dapatkan data row dari rowsDetailManuver berdasarkan index
    const rowData = rowsDetailManuver[index];
    const source = axios.CancelToken.source();
    const { id_trans_anev_kronologis: rowId } = rowData; // Ganti id menjadi rowId untuk menghindari bentrok
    // Cek apakah rowId ada (berarti data sudah tersimpan di server)
    if (rowId) {
      try {
        // Jika rowId ada, panggil deleteByPath untuk menghapus dari server
        await deleteByPath(
          API_PATH().opsisdis.rekap_padam.kronologis,
          rowId,
          source.token
        );
        // dispatchNotification(`Sukses Menghapus`, 'success');
        console.log("Berhasil menghapus ID:", rowId);
        refreshTableData();
      } catch (err: any) {
        // dispatchNotification(`Gagal Menghapus`, 'danger');
        console.error("Gagal menghapus data dengan ID:", rowId, "Error:", err);
        refreshTableData();
      }
    } else {
      // Jika rowId tidak ada, artinya data belum tersimpan di server, cukup hapus dari state lokal
      const updatedRows = rowsDetailManuver.filter((_, i) => i !== index);
      setRowsDetailManuver(updatedRows);
      // dispatchNotification('Baris dihapus dari tampilan lokal.', 'info');
      console.log("Data lokal yang dihapus:", rowData);
      refreshTableData();
    }
  };

  const handleRowManuverChange = debounce(
    async (index: number, fieldName: string, value: any) => {
      // Extract the actual value from the object
      const actualValue = value?.[`${fieldName}${index}`] || value;

      console.log(`Field: ${fieldName}, Extracted Value: ${actualValue}`);

      // Update rows state
      const updatedRows = rowsDetailManuver.map((row, i) =>
        i === index ? { ...row, [fieldName]: actualValue } : row
      );
      console.log("Rows Before Update:", rows); // Check rows before the update
      setRowsDetailManuver(updatedRows);

      // Update form state dengan react-hook-form
      setValue(`${fieldName}${index}`, actualValue);
      console.log("Updated Rows:", updatedRows); // Check the updated rows

      const rowData = updatedRows[index];
      const source = axios.CancelToken.source();
      const { id_trans_anev_kronologis: rowId } = rowData; // Ganti id menjadi rowId untuk menghindari bentrok
      try {
        await putByPath(
          API_PATH().opsisdis.rekap_padam.kronologis,
          rowData,
          rowId,
          source.token
        );
        dispatchNotification(`Sukses Update`, "success");
        console.log("row Data :", rowData);
        console.log("ID :", rowId);
        if (
          rowData?.eksekusi_gangguan === "MASUK" &&
          (rowData?.gardu_padam === "0" || rowData?.gardu_padam === 0)
        ) {
          const { tanggal, jam } = rowData;
          // Kombinasikan tanggal dan jam dalam format datetime2(7) (misal ISO 8601)
          const jamMasukVerifikasi = `${tanggal}T${jam}`;

          // Ambil data jam_masuk dari API1 menggunakan getByIdPath
          const response1: any = await getByIdPath(
            API_PATH().opsisdis.rekap_padam.trans_gangguan,
            id,
            source.token
          );
          const { results } = response1;
          const jam_masuk = results?.jam_normal; // Pastikan struktur response benar
          // const jam_masuk = response1?.jam_masuk; // Pastikan struktur response benar
          console.log("Response API1:", response1);
          console.log("Response API1 data:", results);
          console.log("Data API1 (jam_normal):", jam_masuk);

          // Bandingkan jam_masuk dari API dengan jamMasukVerifikasi
          const jamMasukVerifikasiDate = new Date(jamMasukVerifikasi);
          const jamMasukDate = new Date(jam_masuk);

          // Jika jamMasukVerifikasi lebih awal dari jam_masuk, lakukan update
          if (jamMasukVerifikasiDate < jamMasukDate || !jam_masuk) {
            await putByPath(
              API_PATH().opsisdis.rekap_padam.trans_gangguan,
              { jam_normal: jamMasukVerifikasi },
              id, // Gunakan rowId dari data row yang diambil
              source.token
            );
            console.log(`Jam Masuk Verifikasi updated for row ${index}`);
          } else {
            console.log(
              `Jam Masuk Verifikasi tidak diupdate karena jamMasukVerifikasi tidak lebih awal dari jam_masuk`
            );
          }
        } else if (rowData?.eksekusi_gangguan === "MASUK") {
          const { tanggal, jam } = rowData;
          // Kombinasikan tanggal dan jam dalam format datetime2(7) (misal ISO 8601)
          const jamMasukVerifikasi = `${tanggal}T${jam}`;

          // Ambil data jam_masuk dari API1 menggunakan getByIdPath
          const response1: any = await getByIdPath(
            API_PATH().opsisdis.rekap_padam.trans_gangguan,
            id,
            source.token
          );
          const { results } = response1;
          const jam_masuk = results?.jam_masuk; // Pastikan struktur response benar
          // const jam_masuk = response1?.jam_masuk; // Pastikan struktur response benar
          console.log("Response API1:", response1);
          console.log("Response API1 data:", results);
          console.log("Data API1 (jam_masuk):", jam_masuk);

          // Bandingkan jam_masuk dari API dengan jamMasukVerifikasi
          const jamMasukVerifikasiDate = new Date(jamMasukVerifikasi);
          const jamMasukDate = new Date(jam_masuk);

          // Jika jamMasukVerifikasi lebih awal dari jam_masuk, lakukan update
          if (jamMasukVerifikasiDate < jamMasukDate || !jam_masuk) {
            await putByPath(
              API_PATH().opsisdis.rekap_padam.trans_gangguan,
              {
                jam_masuk_verifikasi: jamMasukVerifikasi,
                jam_masuk: jamMasukVerifikasi,
              },
              id, // Gunakan rowId dari data row yang diambil
              source.token
            );
            console.log(`Jam Masuk Verifikasi updated for row ${index}`);
          } else {
            console.log(
              `Jam Masuk Verifikasi tidak diupdate karena jamMasukVerifikasi tidak lebih awal dari jam_masuk`
            );
          }
        } else if (rowData?.eksekusi_gangguan === "TRIP") {
          const { tanggal, jam } = rowData;
          // Kombinasikan tanggal dan jam dalam format datetime2(7) (misal ISO 8601)
          const jamMasukVerifikasi = `${tanggal}T${jam}`;

          // Ambil data jam_masuk dari API1 menggunakan getByIdPath
          const response1: any = await getByIdPath(
            API_PATH().opsisdis.rekap_padam.trans_gangguan,
            id,
            source.token
          );
          const { results } = response1;
          const jam_masuk = results?.jam_keluar; // Pastikan struktur response benar
          // const jam_masuk = response1?.jam_masuk; // Pastikan struktur response benar
          console.log("Response API1:", response1);
          console.log("Response API1 data:", results);
          console.log("Data API1 (jam_masuk):", jam_masuk);

          // Bandingkan jam_masuk dari API dengan jamMasukVerifikasi
          const jamMasukVerifikasiDate = new Date(jamMasukVerifikasi);
          const jamMasukDate = new Date(jam_masuk);

          // Jika jamMasukVerifikasi lebih awal dari jam_masuk, lakukan update
          if (jamMasukVerifikasiDate < jamMasukDate || !jam_masuk) {
            await putByPath(
              API_PATH().opsisdis.rekap_padam.trans_gangguan,
              { jam_keluar: jamMasukVerifikasi },
              id, // Gunakan rowId dari data row yang diambil
              source.token
            );
            console.log(`Jam Masuk Verifikasi updated for row ${index}`);
          } else {
            console.log(
              `Jam Masuk Verifikasi tidak diupdate karena jamMasukVerifikasi tidak lebih awal dari jam_masuk`
            );
          }
        }
        refreshTableData();
      } catch (err: any) {
        setLoading(false);
        dispatchNotification(`Gagal Update`, "danger");
        console.log("row Data :", rowData);
        console.log("ID :", rowId);
        refreshTableData();
      }
    },
    500
  );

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
    setIsDialogOpenDelete(false); // Tutup dialog konfirmasi
  };

  // Status visual untuk setiap tabel/card
  const [pengusutanStatus, setPengusutanStatus] = useState<"kosong" | "terisi">("kosong");
  const [hfdStatus, setHfdStatus] = useState<"kosong" | "terisi">("kosong");
  // Update status visual Pengusutan
  useEffect(() => {
    setPengusutanStatus(rows.length > 0 ? "terisi" : "kosong");
  }, [rows.length]);
  
  // Update status visual HFD
  useEffect(() => {
    setHfdStatus(rowsFasilitas.length > 0 ? "terisi" : "kosong");
  }, [rowsFasilitas.length]);

  const onSubmitForm = (data: IUpdateRekapPadam) => {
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
    
    console.log("in on Submitnya:", data); // Pastikan zone sudah berupa number
    setDataParams(data);
  };

  const handleButtonClick = () => {
    // setLoading(true);
    // Buka halaman baru di tab atau jendela baru
    window.open("/opsisdis/entri_gangguan_padam/rekap/addjurnal", "_blank");
  };
  const [modalAdd, setModalAdd] = useState<any>({
    approved: false,
    size: "lg",
    title: `List Gardu Distribusi`,
  });

  const handleClose = () => {
    // Close all modals

    setModalAdd((prevState: any) => ({
      ...prevState,
      show: false,
    }));

    // Remove the `id` parameter from the URL search parameters
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete("id");
    // searchParams.delete('id_trans_gangguan_trafogi');
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, "", newUrl);
  };

// const watchIdPoinFields = useWatch({
//   control,
//   name: "id_poin"
// });

// 1. Tetap pakai watch dinamis seperti sebelumnya
//   const watchIdPoinFields = useWatch({
//     control,
//     name: Array.from({ length: rows.length }, (_, index) => `id_poin${index}`),
//   });
//   useEffect(() => {
//   rows.forEach((item, index) => {
//     register(`id_poin${index}`);
//     // ... register lainnya

//     // Set nilai dari data API
//     setValue(`id_poin${index}`, item.id_poin || null);
//   });
// }, [rows, register, setValue]);

//   useEffect(() => {
//   console.log("=== DEBUG AFTER REGISTER ===");
//   console.log("watchIdPoinFields:", watchIdPoinFields);
// }, [watchIdPoinFields]);
//   // 2. Tambahkan ini untuk debug dan pastiin nilai update setelah rows berubah
//   useEffect(() => {
//     console.log("=== DEBUG WATCH ID_POIN ===");
//     console.log("Jumlah rows saat ini:", rows.length);
//     console.log("Nama field yang di-watch:", Array.from({ length: rows.length }, (_, i) => `id_poin${i}`));
//     console.log("Nilai watchIdPoinFields:", watchIdPoinFields);

//     // Optional: ambil nilai yang terisi (untuk watchParent misalnya)
//     const filledPoin = watchIdPoinFields.filter(val => val != null && val !== "");
//     console.log("ID poin yang sudah terisi:", filledPoin);

//     // Kalau kamu butuh pakai sebagai watchParent di SelectAsyncDynamicTable lain
//     // const parentId = filledPoin[0] || null;
//   }, [watchIdPoinFields, rows.length, rows]); // dependensi rows penting biar re-run pas data edit masuk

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
                ids={"id"}
                overrideType={{
                  zone: "string",
                  rele_kerja_oc: "string",
                  rele_kerja_gf: "string",
                  rele_kerja_r: "string",
                  rele_kerja_s: "string",
                  rele_kerja_t: "string",
                  rele_kerja_m: "string",
                  rele_kerja_bc: "string",
                  rele_kerja_ufr: "string",
                  rele_kerja_td: "string",
                }}
              >
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
                  <PemeriksaanLanjutanForm
                    getValues={getValues}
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
                          Fasilitas RC Pengusutan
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
                              
                              <th style={{ width: "35%" }}>Point</th>
                              <th style={{ width: "20%" }}>Status</th>
                              <th style={{ width: '20%' }}>Aksi</th>
                              <th style={{ width: '20%' }}>Jam</th>
                              <th style={{ width: "5%" }}>Hapus</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((row, index) => (
                              <tr key={index}>
                                <td style={{ width: "35%" }}>
                                  <Form.Control
                                    {...register(`poin${index}`, {
                                      value: row?.poin || "", // Menampilkan data jika ada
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
                                  {/* <SelectAsyncDynamicTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`id_poin${index}`}
                                    pathServiceName={"master.fasop.c_point_station"}
                                    labelField="path3"
                                    valueField="id"
                                    placeholder={"Pilih..."}
                                    isClearable={true}
                                    watchParent={watchIdPoinFields[index]}
                                    queryParams={{
                                      id:watchIdPoinFields[index],
                                      nama_pointtype_in:'RTU,ZONA_RELAY_RTU,ZONA1_RTU_GI,ZONA1_RTU_GH,ZONA1_RTU_MP,ZONA1_RTU_REC,ZONA2_RTU_GI,ZONA2_RTU_GH,ZONA2_RTU_MP,ZONA2_RTU_REC,ZONA3_RTU_GI,ZONA3_RTU_GH,ZONA3_RTU_MP,ZONA3_RTU_REC',
                                      page: 1, limit: 10
                                    }}
                                    onChange={(value) => handleRowChange(index, 'id_poin', value)}
                                  /> */}
                                </td>
                                <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`status${index}`}
                                    // options={OPTION_FAI_MTRZ}
                                    options={STATUS_NO}
                                    value={row.status} // Masukkan value dari row
                                    onChange={(value) => {
                                      handleRowChange(index, "status", value);
                                    }}
                                  />
                                </td>
                                <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`aksi${index}`}
                                    // options={OPTION_FAI_MTRZ}
                                    options={AKSI_CAMPURAN}
                                    value={row.aksi} // Masukkan value dari row
                                    onChange={(value) => {
                                      handleRowChange(index, "aksi", value);
                                    }}
                                  />
                                </td>
                                <td style={{ width: "20%" }}>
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
                          Fasilitas RC Penormalan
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
                              <th style={{ width: "35%" }}>Point</th>
                              <th style={{ width: "20%" }}>Status</th>
                              <th style={{ width: '20%' }}>Aksi</th>
                              <th style={{ width: '20%' }}>Jam</th>
                              <th style={{ width: "5%" }}>Hapus</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rowsPenormalan.map((row, index) => (
                              <tr key={index}>
                                <td style={{ width: "35%" }}>
                                  <Form.Control
                                    {...register(`penormalan_poin${index}`, {
                                      value: row?.poin || "", // Menampilkan data jika ada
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
                                    value={row.status} // Masukkan value dari row
                                    onChange={(value) => {
                                      handleRowChangePenormalan(
                                        index,
                                        "status",
                                        value
                                      );
                                    }}
                                  />
                                </td>
                                <td style={{ width: "20%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`penormalan_aksi${index}`}
                                    // options={OPTION_FAI_MTRZ}
                                    options={AKSI_CAMPURAN}
                                    value={row.aksi} // Masukkan value dari row
                                    onChange={(value) => {
                                      handleRowChangePenormalan(index, "aksi", value);
                                    }}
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
                   <Row>
                    <KeteranganRCForm
                      control={control}
                      register={register}
                      errors={errors}
                      setValue={setValue}
                      watch={watch}
                    />
                    <Col md={9} sm>
                      <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          Fasilitas HFD
                        </div>

                        <Button
                          variant="secondary"
                          onClick={addRowFasilitas}
                          tooltip="Tambah Detail"
                        >
                          +
                        </Button>

                        </StyledCardHeader>

                      <CardWidget classNameBody="mb-2">
                        <div className="mt-2 text-center">
                          {hfdStatus === "terisi" ? (
                            <span className="text-success fw-bold">Sudah terisi ✓</span>
                          ) : (
                            <span className="text-danger fw-bold">Belum terisi (minimal 1 baris) ✗</span>
                          )}
                        </div>
                        <Table bordered className="mt-3">
                          <thead>
                            <tr>
                              <th style={{ width: "27%" }}>Point</th>
                              <th style={{ width: "33%" }}>Status</th>
                              <th style={{ width: "33%" }}>Keterangan</th>
                              <th style={{ width: "7%" }}>Hapus</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rowsFasilitas.map((row, index) => (
                              <tr key={index}>
                                <td style={{ width: "27%" }}>
                                  <Form.Control
                                    {...register(`fasilitas_poin${index}`, {
                                      value: row?.poin || "", // Menampilkan data jika ada
                                      onChange: (e) =>
                                        handleRowChangeFasilitas(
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
                                <td style={{ width: "33%" }}>
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`fasilitas_status${index}`}
                                    options={STATUS_HFD}
                                    value={row.status} // Masukkan value dari row
                                    onChange={(value) => {
                                      handleRowChangeFasilitas(
                                        index,
                                        "status",
                                        value
                                      );
                                    }}
                                  />
                                </td>
                                
                                <td style={{ width: "33%" }}>
                                  
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`fasilitas_keterangan${index}`}
                                    options={KETERANGAN_HFD}
                                    value={row.keterangan} // Masukkan value dari row
                                    onChange={(value) =>
                                      handleRowChangeFasilitas(
                                        index,
                                        "keterangan",
                                        value
                                      )
                                    }
                                  />
                                </td>
                                <td style={{ width: "7%" }}>
                                  <Button
                                    variant="danger"
                                    onClick={() =>
                                      handleDeleteRowFasilitas(index)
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
                  <Row>
                    
                    <Col md={12} sm>
                  <StyledCardHeader className="text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center">
                    <div className="text-center flex-grow-1">
                      Kronologis Manuver
                    </div>

                    <Button
                      variant="secondary"
                      onClick={addRowManuver}
                      tooltip="Tambah Detail Manuver"
                    >
                      +
                    </Button>

                    {/* <Button variant="primary" onClick={addRowManuver}>+ Tambah Detail Manuver</Button> */}
                  </StyledCardHeader>

                  <CardWidget classNameBody="mb-2">
                    <div className="table-wrapper">
                      <Table bordered className="mt-3 wide-table">
                        <thead>
                          <tr>
                             <th rowSpan={2} className="auto-width-column">
                              Jam
                            </th>
                            {/* <th rowSpan={2} className="wide-column auto-width-select">Uraian</th> */}
                            <th
                              rowSpan={2}
                              className="wide-column auto-width-select"
                            >
                              Peralatan
                            </th>
                            <th
                              rowSpan={2}
                              className="wide-column auto-width-column"
                            >
                              Nama Gardu
                            </th>
                            <th
                              rowSpan={2}
                              className="wide-column auto-width-column"
                            >
                              Arah Gardu
                            </th>
                            <th
                              rowSpan={2}
                              className="wide-column auto-width-column"
                            >
                              Status
                            </th>
                            <th
                              rowSpan={2}
                              className="wide-column auto-width-column"
                            >
                              Eksekusi
                            </th>
                            <th
                              rowSpan={9}
                              className="text-center auto-width-column"
                            >
                              Fault Indikator
                            </th>{" "}
                            {/* Kolom grup untuk Rele Kerja */}
                            <th
                              rowSpan={2}
                              className="wide-column auto-width-select"
                            >
                              Indikasi FI
                            </th>
                            <th
                              rowSpan={2}
                              className="wide-column auto-width-select"
                            >
                              Keterangan
                            </th>
                            <th
                              rowSpan={2}
                              className="narrow-column auto-width-column"
                            >
                              Hapus
                            </th>{" "}
                            </tr>
                        </thead>
                        <tbody>
                          {rowsDetailManuver.map((row, index) => (
                            <tr key={index}>
                              {/* Jam Field */}
                              <td>
                                <InputDate
                                  {...register(`jam_kronologis${index}`, {
                                    value: row?.jam_kronologis || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowManuverChange(
                                        index,
                                        "jam_kronologis",
                                        e.target.value
                                      ),
                                  })}
                                  errors={errors}
                                  register={register}
                                  type="datetime-local"
                                  fieldName={`jam_kronologis${index}`}
                                />
                              </td>
                              <td className="wide-column">
                                <Form.Control
                                  {...register(`peralatan${index}`, {
                                    value: row?.peralatan || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowManuverChange(
                                        index,
                                        "peralatan",
                                        e.target.value
                                      ),
                                  })}
                                  isInvalid={errors[`peralatan${index}`]}
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors[`peralatan${index}`]?.message}
                                </Form.Control.Feedback>
                              </td>

                              {/* Nama Created Field */}

                              <td className="wide-column">
                                <Form.Control
                                  {...register(`nama_gardu${index}`, {
                                    value: row?.nama_gardu || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowManuverChange(
                                        index,
                                        "nama_gardu",
                                        e.target.value
                                      ),
                                  })}
                                  isInvalid={errors[`nama_gardu${index}`]}
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors[`nama_gardu${index}`]?.message}
                                </Form.Control.Feedback>
                              </td>
                              {/* Arah Lokasi Field */}

                              <td className="wide-column">
                                <Form.Control
                                  {...register(`arah_gardu${index}`, {
                                    value: row?.arah_gardu || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowManuverChange(
                                        index,
                                        "arah_gardu",
                                        e.target.value
                                      ),
                                  })}
                                  isInvalid={errors[`arah_gardu${index}`]}
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors[`arah_gardu${index}`]?.message}
                                </Form.Control.Feedback>
                              </td>
                              {/* Gardu Padam Field */}

                              <td className="wide-column">
                                
                                <td className="wide-column">
                                  <SelectFormStaticTable
                                    control={control}
                                    errors={errors}
                                    fieldName={`status_data${index}`}
                                    options={STATUS_KRONOLOGIS}
                                    value={row.status_data} // Masukkan value dari row
                                    onChange={(value: any) =>
                                      handleRowManuverChange(
                                        index,
                                        "status_data",
                                        value
                                      )
                                    }
                                  />
                                </td>
                              </td>
                              {/* Arus Field */}

                              <td className="wide-column">
                                <Form.Control
                                  {...register(`eksekusi${index}`, {
                                    value: row?.eksekusi || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowManuverChange(
                                        index,
                                        "eksekusi",
                                        e.target.value
                                      ),
                                  })}
                                  isInvalid={errors[`eksekusi${index}`]}
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors[`eksekusi${index}`]?.message}
                                </Form.Control.Feedback>
                              </td>
                              {/* Rele Kerja Fields */}

                              <td className="narrow-column text-center">
                                
                                <SelectFormStaticTable
                                  control={control}
                                  errors={errors}
                                  fieldName={`fi${index}`}
                                  options={OPTION_FAI_MTRZ}
                                  value={row.fi} // Masukkan value dari row
                                  onChange={(value: any) =>
                                    handleRowManuverChange(index, "fi", value)
                                  }
                                />
                              </td>
                              <td className="narrow-column text-center">
                                
                                <SelectFormStaticTable
                                  control={control}
                                  errors={errors}
                                  fieldName={`indikasi_fi${index}`}
                                  options={INDIKASI_FI}
                                  value={row.indikasi_fi} // Masukkan value dari row
                                  onChange={(value: any) =>
                                    handleRowManuverChange(
                                      index,
                                      "indikasi_fi",
                                      value
                                    )
                                  }
                                />
                              </td>
                              <td className="narrow-column text-center">
                                
                                <Form.Control
                                  {...register(`keterangan${index}`, {
                                    value: row?.keterangan || "", // Menampilkan data jika ada
                                    onChange: (e) =>
                                      handleRowManuverChange(
                                        index,
                                        "keterangan",
                                        e.target.value
                                      ),
                                  })}
                                  isInvalid={errors[`keterangan${index}`]}
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors[`keterangan${index}`]?.message}
                                </Form.Control.Feedback>
                              </td>

                              <td>
                                <Button
                                  variant="danger"
                                  onClick={() => handleDeleteRowManuver(index)}
                                  tooltip="Hapus"
                                >
                                  X
                                </Button>
                                {/* <Button variant="success" onClick={() => handleSimpanRowManuver(index)} tooltip="sudah diedit?">
          ✓
        </Button> */}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                      </Table>
                    </div>
                  </CardWidget>
                  </Col>
                  </Row>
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
      <ModalFormWO modalProps={{ ...modalAdd, setShow: handleClose }}>
        {/* <DetailLisGardu handleClose={handleClose} dataSelected={dataSelected}/> */}
        <DetailLisGardu
          handleClose={handleClose}
          penyulangID={selectedPenyulangId}
          IDGangguan={id}
          JamPadam={datetimeGangguan}
          TrafoID={watchTrafo}
          GIiD={watchGI}
        />
      </ModalFormWO>
    </>
  );
}

export default UpdateRekapPadamEdit;
