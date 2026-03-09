import React, { useEffect, useState } from "react";
import { Col, Form, Modal, Row } from "react-bootstrap";

import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

import ButtonCancel from "@app/components/Button/ButtonCancel";
import { API_PATH } from "@app/services/_path.service";
import Button from "@app/components/Button/Button";
// import RequiredInfo from '@app/components/Info/RequiredInfo';
import FormInputControlColumnNew from "@app/components/Input/FormInputControlColumnNew";
import InputDateNew from "@app/components/Date/InputDateNew";
import SelectAsyncDynamicNewOnchange from "@app/modules/SelectForm/SelectAsyncDynamicNewOnchange";
import SelectAsyncDynamicNewOnchangeGardu from "@app/modules/SelectForm/SelectAsyncDynamicNewOnchangeGardu";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import SelectFormStaticNewOnchange from "@app/modules/SelectForm/SelectFormStaticNewOnchange";
import SelectAsyncDynamicNewOnchangeJenisPekerjaan from "@app/modules/SelectForm/SelectAsyncDynamicNewOnchangeJenisPekerjaan";
import {
  JADWAL,
  JENIS_PELAYANAN,
  // JENIS_PEKERJAAN,
} from "@app/configs/select-options/jadwal_pemeliharaan.select";
import { timeFormSelect } from "@app/helper/time.helper";
// import { REGU_PETUGAS } from '@app/configs/regu-petugas';
import { getAllByPath, postByPath } from "@app/services/main.service";
import {
  IJadwalPemerliharaan,
  JadwalPemerliharaanFeild,
} from "@app/interface/opsisdis-jadwal-pemeliharaan.interface";
import FormDatajadwalPemeliharaan from "@app/modules/Form/FormDatajadwalPemeliharaan";
import moment from "moment";
import axios from "axios";
import ModalConfirmJadwal from "@app/components/Modals/ModalConfirmJadwal";

const OPTION_WILAYAH = [
  { label: "BANTEN", value: "BANTEN" },
  { label: "TANGERANG", value: "TANGERANG" },
];

function UsulanJadwalHarFormPage({
  dataSelected,
  id_user_created,
  handleClose,
  // lastInputData,
}:

  any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const [optionsTimes, setOptionsTimes] = useState<any>([]);
  const source = axios.CancelToken.source();
  const [showConfirm, setShowConfirm] = useState(false);
  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    tanggal: Yup.string().nullable(),
    keterangan: Yup.string().nullable(),
    jam_pekerjaan: Yup.string().nullable(),
    jtm: Yup.string().nullable(),
    wilayah_padam: Yup.string().nullable(),
    wilayah: Yup.string().nullable(),
    id_penyulang: Yup.string().nullable(),
    id_gardu_induk: Yup.string().nullable(),
    id_gardu: Yup.string()
      .nullable()
      .optional(),
    respon_apd: Yup.string().nullable(),
    id_area: Yup.string().nullable(),
    id: Yup.string().nullable(),
    sifat_pekerjaan: Yup.string().nullable(),
    jenis_pelayanan: Yup.string().nullable(),
    status_pekerjaan: Yup.string().nullable(),
    butuh_padam: Yup.string()
      .nullable()
      .transform((_, v) => (v == "1" ? "1" : "0")),
    jam1: Yup.string().nullable(),
    jam2: Yup.string().nullable(),
    jam_buka: Yup.string().nullable(),
    jam_tutup: Yup.string().nullable(),
    jenis_jadwal: Yup.string().nullable(),
    id_pelaksana: Yup.string().nullable(),
    id_pengawas: Yup.string().nullable(),
    id_user_created: Yup.string().nullable(),
    periode_awal: Yup.string().nullable(),
    periode_akhir: Yup.string().nullable(),
    jml_pelanggan: Yup.string().nullable(),
  });

  const [formModel, setFormModel] = useState<any>({
    tanggal: moment().format("YYYY-MM-DD"), // Set current date using moment
    periode_awal: moment().format("YYYY-MM-DD"), // Set current date using moment
    periode_akhir: moment().format("YYYY-MM-DD"), // Set current date using moment
    jam1: "00:00", // Default Jam 1
    jam2: "00:00", // Default Jam 2
    id_user_created: "",
  });

  const { register, handleSubmit, setValue, setError, control, formState, watch } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });


  const { errors }: any = formState || {};
  const watchPadam = useWatch({ control, name: "butuh_padam" });
  const id_ref_lokasi = useWatch({ control, name: "id_penyulang" });
  const allValues = useWatch({ control });

  useEffect(() => {
    // console.log("💡 watch semua field:", allValues);
    // console.log("💡 watch id_gardu:", allValues.id_gardu);
  }, [allValues]);

  // console.log("wadidaw id na", id_ref_lokasi);

  const [namaPusat, setnamaPusat] = useState<any>();
  const [namaRegional, setnamaRegional] = useState<any>();
  const [namaPemilik, setnamaPemilik] = useState<any>();
  const [namaPengelola, setnamaPengelola] = useState<any>();

  const fetchNoWO = async () => {
    if (!id_ref_lokasi) {
      console.warn("id_ref_lokasi is undefined, skipping fetch.");
      return;
    }

    setLoading(true); // Set loading state sebelum fetch
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${id_ref_lokasi}`,
        {},
        source.token
      );
      const results1 = req?.results.id_pusat ?? null;
      const results2 = req?.results.id_regional ?? null;
      const results3 = req?.results.id_pemilik ?? null;
      const results4 = req?.results.id_pengelola ?? null;

      setnamaPusat(results1);
      setnamaRegional(results2);
      setnamaPemilik(results3);
      setnamaPengelola(results4);
    } catch (error) {
      console.error("Error fetching no_wo:", error);
      setnamaPusat(null);
      setnamaRegional(null);
      setnamaPemilik(null);
      setnamaPengelola(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNoWO();
  }, [id_ref_lokasi]);

  // --------------------------------------------------------------------------------------------------------------AMBIL ALAMAT SAMA JUMLAH PELANGGAN

  const id_gardu = useWatch({ control, name: "id_gardu" });

  const [alamatGardu, setAlamatGardu] = useState<{ id: string; alamat: string; pelanggan: number }[]>([]);
  // const fetchedGarduRef = useRef<Set<string>>(new Set());

  const fetchAlamatSingleGardu = async (garduId: string) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${garduId}`,
        {},
        source.token
      );

      let alamat = req?.results?.alamat ?? "";
      let pelanggan = req?.results?.jumlah_pelanggan ?? 0;
      alamat = alamat.replace(/^\[/, "").replace(/\]$/, "").replace(/'/g, "").trim();

      return { id: garduId, alamat, pelanggan: Number(pelanggan) };
    } catch (err) {
      console.error("❌ Error fetch gardu:", garduId, err);
      return { id: garduId, alamat: "", pelanggan: 0 };
    }
  };

  useEffect(() => {
    if (!id_gardu) {
      setAlamatGardu([]);
      setValue("wilayah_padam", "");
      handleInputChange("wilayah_padam", "");
      setValue("jml_pelanggan", 0);
      handleInputChange("jml_pelanggan", 0);
      return;
    }

    const ids: string[] = typeof id_gardu === "string" ? id_gardu.split(",") : [id_gardu];

    const fetchAll = async () => {
      const results = await Promise.all(ids.map((id: string) => fetchAlamatSingleGardu(id)));
      // langsung replace state dengan hasil fetch terakhir
      setAlamatGardu(results);
    };

    fetchAll();
  }, [id_gardu]);


  // Update form field alamat dan total pelanggan
  useEffect(() => {
    if (alamatGardu.length === 0) {
      setValue("wilayah_padam", "");
      handleInputChange("wilayah_padam", "");
      setValue("jml_pelanggan", 0);
      handleInputChange("jml_pelanggan", 0);
      return;
    }

    const combinedAlamat = alamatGardu.map((g) => g.alamat).join(", ");
    const totalPelanggan = alamatGardu.reduce((sum, g) => sum + g.pelanggan, 0);

    setValue("wilayah_padam", combinedAlamat);
    handleInputChange("wilayah_padam", combinedAlamat);
    setValue("jml_pelanggan", totalPelanggan);
    handleInputChange("jml_pelanggan", totalPelanggan);
  }, [alamatGardu]);

  // -------------------------------------------------------------------------------------------------------------- TUTUP AMBIL ALAMAT SAMA JUMLAH PELANGGAN

  useEffect(() => {
    const savedData = localStorage.getItem("formData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormModel(parsedData); // Update state, jangan langsung setValue
      // console.log("📦 Data form ditemukan di localStorage:", parsedData);
    }
  }, []);

  useEffect(() => {
    if (formModel) {
      // console.log("🧠 formModel berubah, menerapkan ke form:", formModel);
      Object.keys(formModel).forEach((key) => {
        setValue(key, formModel[key]);
      });
    }
  }, [formModel, setValue]);

  // Menyimpan data ke localStorage setiap kali ada perubahan pada formModel
  useEffect(() => {
    if (formModel) {
      // console.log("💾 Menyimpan formModel ke localStorage:", formModel);
      localStorage.setItem("formData", JSON.stringify(formModel));
    }
  }, [formModel]);

  const handleInputChange = (field: string, value: any) => {
    setFormModel((prevState: any) => {
      const newFormModel = { ...prevState, [field]: value };
      return newFormModel;
    });
  };


  const onSubmitForm = (data: IJadwalPemerliharaan) => {
    // Memeriksa dan mengisi nilai default untuk bidang yang perlu diisi
    const filledData = {
      ...data,
      jtm: data.jtm || "-",
      id_gardu: !data.id_gardu || data.id_gardu === "-" ? null : data.id_gardu,
      id_gardu_induk: data.id_gardu_induk || null,
      id_penyulang: data.id_penyulang || null,
      id_pengawas: data.id_pengawas || "-",
      id_pusat: namaPusat,
      id_regional: namaRegional,
      id_pemilik: namaPemilik,
      id_pengelola: namaPengelola,
      wilayah: data.wilayah || "-",
      wilayah_padam: data.wilayah_padam || "-",
      jenis_pelayanan: data.jenis_pelayanan || "-",
      keterangan: data.keterangan || "-",
      respon_apd: data.respon_apd || "-",
      jenis_jadwal: data.jenis_jadwal || "-",
      jml_pelanggan: data.jml_pelanggan || "0",
      jam_pekerjaan: `${data.jam1}-${data.jam2}`, // Misalnya ini diisi secara terpisah
      status_pekerjaan: data.status_pekerjaan,
      approvel_area: data.approvel_area,
      approvel_apd: data.approvel_apd,
      approvel_uid: data.approvel_uid,
      id_user_created: id_user_created.id_inputer,
      inputer: id_user_created.fullname,
      tanggal: data.tanggal,
      periode_awal: data.periode_awal,
      periode_akhir: data.periode_akhir,
      saidi: data.saidi,
      saifi: data.saifi,
    };

    // Mengatur data parameter untuk digunakan atau dikirimkan ke API
    setDataParams(filledData);

    handleClose(); // Menutup modal formulir atau melakukan tindakan lebih lanjut.
  };

  useEffect(() => {
    // let times = timeFormSelect(96, 15)
    let times = timeFormSelect(48, 30);
    setOptionsTimes(times);
  }, []);


  const watchGarduInduk = useWatch({ control, name: "id_gardu_induk" });
  const watchPenyulang = useWatch({ control, name: "id_penyulang" });
  // const watchPengawas = useWatch({ control, name: "id" });
  const jtmValue = useWatch({ control, name: "jtm" });
  const JenisPekerjaan = useWatch({ control, name: "sifat_pekerjaan" });
  const WilayahPadam = useWatch({ control, name: "wilayah_padam" });
  const Keterangan = useWatch({ control, name: "keterangan" });
  const penyulangReady = useWatch({ control, name: "id_penyulang" }) || dataSelected?.id_penyulang;
  const [garduInitialized, setGarduInitialized] = useState(false);

  useEffect(() => {
    if (dataSelected && penyulangReady && !garduInitialized) {
      if (dataSelected.id_penyulang) {
        setValue('id_penyulang', dataSelected.id_penyulang);
      }

      if (dataSelected.id_gardu && dataSelected.nama_gardu) {
        const idGarduArr: string[] = dataSelected.id_gardu.split(',');
        const namaGarduArr: string[] = dataSelected.nama_gardu.split(',');

        const values = idGarduArr.map((v: string, i: number) => ({
          value: v.replace(/-/g, ''),
          label: namaGarduArr[i]?.trim() || v,
        }));

        // console.log("💡 normalized id_gardu dengan label:", values);

        // Simpan sesuai kebutuhan komponen Select
        setValue('id_gardu', values.map(v => v.value).join(','));
      }

      setGarduInitialized(true);
    }
  }, [dataSelected, penyulangReady, setValue, garduInitialized]);

  // -------------------------------------------------------------------------------------------------- CEK ESTIMASI

  const watchAll = watch();

  useEffect(() => {
    const {
      id_area,
      periode_awal,
      periode_akhir,
      jam1,
      jam2,
      jml_pelanggan,
    } = watchAll;

    const isReady =
      id_area && periode_awal && periode_akhir && jam1 && jam2 && jml_pelanggan;

    // ✅ kalau salah satu field kosong → reset SAIDI SAIFI
    // ✅ kalau salah satu field kosong → reset SAIDI/SAIFI tapi jangan hapus data lain
    if (!isReady) {
      // console.log("⚠️ Field belum lengkap → reset SAIDI & SAIFI ke 0");
      setFormModel((prev: any) => ({
        ...prev,
        saifi: 0,
        saidi: 0,
      }));
      return;
    }


    const fetchEstimasi = async () => {
      setLoading(true);

      try {
        console.log("📦 Data dikirim ke API cek-estimasi:");
        console.log({
          id_area,
          periode_awal,
          periode_akhir,
          jam1,
          jam2,
          jml_pelanggan,
        });

        const res: any = await postByPath(
          API_PATH().opsisdis.jadwal_pemeliharaan.cek_estimasi,
          {
            id_area,
            periode_awal,
            periode_akhir,
            jam1,
            jam2,
            jml_pelanggan,
          },
          source.token
        );

        const payload = res;

        // ✅ merge hasil estimasi ke formModel (tidak replace total)
        setFormModel((prev: any) => ({
          ...prev,
          ...payload,
        }));
        setShowConfirm(false);
      } catch (err: any) {
        if (axios.isCancel(err)) {
          console.log("⛔ Request dibatalkan");
        } else {
          console.error("❌ ERROR cek-estimasi:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEstimasi();

    return () => source.cancel("Request dibatalkan karena field berubah");
  }, [
    watchAll.id_area,
    watchAll.periode_awal,
    watchAll.periode_akhir,
    watchAll.jam1,
    watchAll.jam2,
    watchAll.jml_pelanggan,
  ]);


  // -------------------------------------------------------------------------------------------------- TUTUP CEK ESTIMASI

  const [isWilayahPadamOverLimit, setIsWilayahPadamOverLimit] = useState(false);
  const [isKeteranganOverLimit, setIsKeteranganOverLimit] = useState(false);
  const [isJtmOverLimit, setIsJtmOverLimit] = useState(false);
  // const [isSifatPekerjaanOverLimit, setIsSifatPekerjaanOverLimit] =
  useState(false);

  useEffect(() => {
    setIsJtmOverLimit((jtmValue?.length || 0) > 250);
    // setIsSifatPekerjaanOverLimit((JenisPekerjaan?.length || 0) > 250);
    setIsWilayahPadamOverLimit((WilayahPadam?.length || 0) > 250);
    setIsKeteranganOverLimit((Keterangan?.length || 0) > 250);
  }, [jtmValue, JenisPekerjaan, WilayahPadam, Keterangan]);

  // console.log(watchPengawas);

  const initForm = (data: any) => {
    Object.keys(JadwalPemerliharaanFeild).map((field: any) => {
      switch (field) {
        case "jam_pekerjaan":
          if (data[field]) {
            let time = data[field].split(" - ");
            setValue("jam1", time[0]);
            setValue("jam2", time[1]);
          } else {
            setValue("jam1", "");
            setValue("jam2", "");
          }
          break;
        case "keterangan":
        case "jenis_jadwal":
        case "jenis_pelayanan":
        case "butuh_padam":
        case "wilayah_padam":
        case "wilayah":
        case "jtm":
        // case 'tanggal':
        case "id_pelaksana":
        case "id_pengawas":
        case "id_gardu_induk":
        case "id_penyulang":
        case "id_gardu":
        case "id_area":
        case "sifat_pekerjaan":
        case "jam1":
        case "jam2":
          // case 'id_og':
          // case 'id_ref_jenis_pekerjaan':

          setValue(field, data[field]);
          break;
        default:
          break;
      }
    });
  };

  useEffect(() => {
    if (dataSelected) {
      // console.log("🧩 dataSelected terdeteksi berubah:", dataSelected);
      initForm(dataSelected);
      // console.log("⚠️ dataSelected kosong atau undefined");
    }
  }, [dataSelected]);

  return (
    <>
      <FormDatajadwalPemeliharaan
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={JadwalPemerliharaanFeild}
        path={API_PATH().opsisdis.jadwal_pemeliharaan.har}
        onLoading={setLoading}
        customLabel={"hide"}
        ids={"ids"}
        isModal
      // link='/opsisdis/jadwal-pemeliharaan/usulan-jadwal-har'

      // overrideType={{ tgl_upload: 'datetime' }}
      >
        <Form id="formUsulan" noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
            <Col md={6}>
              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Tanggal Usulan
                </Form.Label>
                <Col md={8}>
                  <InputDateNew
                    errors={errors}
                    register={register}
                    type="date"
                    fieldName="tanggal"
                    step={1}
                    onChange={(e) =>
                      handleInputChange("tanggal", e.target.value)
                    } // Save data on input change
                  />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Tanggal Awal Pekerjaan
                </Form.Label>
                <Col md={8}>
                  <InputDateNew
                    errors={errors}
                    register={register}
                    type="date"
                    fieldName="periode_awal"
                    step={1}
                    onChange={(e) =>
                      handleInputChange("periode_awal", e.target.value)
                    } // Save data on input change
                  />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Tanggal Akhir Pekerjaan
                </Form.Label>
                <Col md={8}>
                  <InputDateNew
                    errors={errors}
                    register={register}
                    type="date"
                    fieldName="periode_akhir"
                    step={1}
                    onChange={(e) =>
                      handleInputChange("periode_akhir", e.target.value)
                    } // Save data on input change
                  />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Jam Pekerjaan
                </Form.Label>
                <Col md={4}>
                  <SelectFormStaticNewOnchange
                    control={control}
                    errors={errors}
                    fieldName={"jam1"}
                    options={optionsTimes}
                    onChange={(value) => handleInputChange("jam1", value)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors?.jam1?.message}
                  </Form.Control.Feedback>
                </Col>
                <Col md={4}>
                  <SelectFormStaticNewOnchange
                    control={control}
                    errors={errors}
                    fieldName={"jam2"}
                    options={optionsTimes}
                    onChange={(value) => handleInputChange("jam2", value)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors?.jam2?.message}
                  </Form.Control.Feedback>
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-2">
                <Form.Label className="col-md-4 col-form-label">
                  Gardu Induk
                </Form.Label>
                <Col md={8}>
                  <SelectAsyncDynamicNewOnchange
                    fieldName="id_gardu_induk"
                    control={control}
                    errors={errors}
                    labelField={"nama_lokasi"}
                    valueField={"id_ref_lokasi"}
                    pathServiceName={"master.jaringan.ref_lokasi"}
                    watchParent={watchGarduInduk}
                    queryParams={{
                      id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,
                      page: -1,
                      limit: -1,
                      id_ref_lokasi: watchGarduInduk,
                    }}
                    setValue={setValue}
                    options={dataSelected?.gardu_induk}
                    onChange={(value) =>
                      handleInputChange("id_gardu_induk", value)
                    } // Save data on selection change
                  ></SelectAsyncDynamicNewOnchange>
                </Col>
              </Form.Group>
              {watchGarduInduk != null && (
                <Form.Group as={Row} className="mb-2">
                  <Form.Label className="col-md-4 col-form-label">
                    Penyulang
                  </Form.Label>
                  <Col md={8}>
                    <SelectAsyncDynamicNewOnchange
                      fieldName="id_penyulang"
                      fieldNameParent="id_gardu_induk"
                      control={control}
                      errors={errors}
                      labelField={"nama_lokasi"}
                      valueField={"id_ref_lokasi"}
                      pathServiceName={"master.jaringan.ref_lokasi"}
                      queryParams={{
                        id_ref_jenis_lokasi_in: `${JENIS_LOKASI().penyulang},${JENIS_LOKASI().trafo_gi
                          }`,
                        page: 1,
                        limit: 200,
                      }}
                      onChange={(value) =>
                        handleInputChange("id_penyulang", value)
                      }
                      setValue={setValue}
                      isDisabled={!watchGarduInduk}
                      watchParent={watchGarduInduk}
                    // options={dataSelected?.penyulang}
                    ></SelectAsyncDynamicNewOnchange>
                  </Col>
                </Form.Group>
              )}
              {watchPenyulang != null && (
                <Form.Group as={Row} className="mb-2">
                  <Form.Label className="col-md-4 col-form-label">
                    Gardu
                  </Form.Label>
                  <Col md={8}>
                    <SelectAsyncDynamicNewOnchangeGardu
                      fieldName="id_gardu"
                      fieldNameParent="id_penyulang"
                      control={control}
                      errors={errors}
                      labelField={"nama_lokasi"}
                      valueField={"id_ref_lokasi"}
                      pathServiceName={"master.jaringan.ref_lokasi"}
                      queryParams={{
                        id_ref_jenis_lokasi: JENIS_LOKASI().gardu_distribusi,
                        page: 1,
                        limit: 100,
                      }}
                      isMulti={true}
                      onChange={(joinedString) => { // ✅ sudah string
                        // console.log("✅ onChange diterima di parent:", joinedString);
                        handleInputChange("id_gardu", joinedString);
                        setValue("id_gardu", joinedString);
                      }}
                      setValue={setValue}
                      isDisabled={!watchPenyulang}
                      watchParent={watchPenyulang}
                      options={dataSelected?.gardu_distribusi}
                    ></SelectAsyncDynamicNewOnchangeGardu>
                  </Col>
                </Form.Group>
              )}
              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  UP3
                </Form.Label>
                <Col md={8}>
                  <SelectAsyncDynamicNewOnchange
                    fieldName="id_area"
                    // fieldNameParent="id_penyulang"
                    control={control}
                    errors={errors}
                    labelField={"nama_lokasi"}
                    valueField={"id_ref_lokasi"}
                    pathServiceName={"master.jaringan.ref_lokasi"}
                    queryParams={{
                      id_ref_jenis_lokasi: JENIS_LOKASI().up3,
                      page: 1,
                      limit: 10,
                    }}
                    onChange={(value) => handleInputChange("id_area", value)} // Save data on selection change
                    setValue={setValue}
                    // isDisabled={!watchPenyulang}
                    // watchParent={watchPenyulang}
                    options={dataSelected?.up3}
                  ></SelectAsyncDynamicNewOnchange>
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label className="col-md-4 col-form-label">
                  Dibutuhkan Padam
                </Form.Label>
                <Col md={6} className="d-flex align-items-center">
                  <Form.Check
                    type="switch"
                    id="butuh_padam"
                    {...register("butuh_padam")}
                    label={watchPadam ? "Ya" : "Tidak"}
                    className="ms-4" // Menambahkan margin kiri
                  // onChange={(e) => handleInputChange('butuh_padam', e.target.value)}
                  />
                </Col>
              </Form.Group>

              <FormInputControlColumnNew
                labelName="JTM"
                required={false}
                placeholder="JTM"
                isInvalid={errors?.jtm || isJtmOverLimit}
                message={
                  errors?.jtm?.message ||
                  (isJtmOverLimit ? "Karakter tidak boleh lebih dari 250" : "")
                }
                register={register("jtm")}
                className="mb-3"
                rows={4}
                as={"textarea"}
                onChange={(e) => handleInputChange("jtm", e.target.value)}
              />
            </Col>
            <Col md={6}>
              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Jadwal
                </Form.Label>
                <Col md={8}>
                  <SelectFormStaticNewOnchange
                    control={control}
                    errors={errors}
                    fieldName={"jenis_jadwal"}
                    options={JADWAL()}
                    onChange={(value) =>
                      handleInputChange("jenis_jadwal", value)
                    } // Save data on selection change
                  />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Pengawas
                </Form.Label>
                <Col md={8}>
                  <Form.Control
                    {...register("id_pengawas")}
                    isInvalid={errors?.id_pengawas as boolean | undefined}
                    onChange={(e) =>
                      handleInputChange("id_pengawas", e.target.value)
                    }
                  />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Pelaksana
                </Form.Label>
                <Col md={8}>
                  <Form.Control
                    {...register("id_pelaksana")}
                    isInvalid={errors?.id_pelaksana as boolean | undefined}
                    onChange={(e) =>
                      handleInputChange("id_pelaksana", e.target.value)
                    }
                  />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Wilayah
                </Form.Label>
                <Col md={8}>
                  <SelectFormStaticNewOnchange
                    control={control}
                    errors={errors}
                    fieldName={"wilayah"}
                    options={OPTION_WILAYAH}
                    onChange={(value) => handleInputChange("wilayah", value)}
                  ></SelectFormStaticNewOnchange>
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Jenis Pekerjaan
                </Form.Label>
                <Col md={8}>
                  <SelectAsyncDynamicNewOnchangeJenisPekerjaan
                    fieldName="sifat_pekerjaan"
                    // fieldNameParent="id_penyulang"
                    control={control}
                    errors={errors}
                    labelField={"name"}
                    valueField={"id_ref_jenis_pekerjaan"}
                    pathServiceName={"master.opsisdis.jenis_pekerjaan"}
                    queryParams={{
                      // id_ref_jenis_lokasi: JENIS_LOKASI().up3,
                      page: 1,
                      limit: 30,
                    }}
                    isMulti={true}
                    onChange={(value) => handleInputChange("sifat_pekerjaan", value)} // Save data on selection change
                    setValue={setValue}
                    // isDisabled={!watchPenyulang}
                    // watchParent={watchPenyulang}
                    options={dataSelected?.sifat_pekerjaan}
                  ></SelectAsyncDynamicNewOnchangeJenisPekerjaan>
                </Col>
              </Form.Group>

              {id_gardu != null && (
                <FormInputControlColumnNew
                  labelName="Wilayah Padam"
                  required={false}
                  placeholder="Wilayah Padam"
                  isInvalid={!!errors?.wilayah_padam || isWilayahPadamOverLimit}
                  message={
                    errors?.wilayah_padam?.message ||
                    (isWilayahPadamOverLimit
                      ? "Karakter tidak boleh lebih dari 250."
                      : "")
                  }
                  register={register("wilayah_padam")}
                  className="mb-3"
                  rows={4}
                  as={"textarea"}
                  onChange={(e) =>
                    handleInputChange("wilayah_padam", e.target.value)
                  }
                />
              )}

              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-4 col-form-label">
                  Jenis Pelayanan
                </Form.Label>
                <Col md={8}>
                  <SelectFormStaticNewOnchange
                    control={control}
                    errors={errors}
                    fieldName={"jenis_pelayanan"}
                    options={JENIS_PELAYANAN()}
                    onChange={(value) =>
                      handleInputChange("jenis_pelayanan", value)
                    }
                  />
                </Col>
              </Form.Group>

              <FormInputControlColumnNew
                labelName="Keterangan"
                required={false}
                placeholder="Keterangan"
                isInvalid={!!errors?.keterangan || isKeteranganOverLimit}
                message={
                  errors?.keterangan?.message ||
                  (isKeteranganOverLimit
                    ? "Karakter tidak boleh lebih dari 250."
                    : "")
                }
                register={register("keterangan")}
                className="mb-3"
                as="textarea"
                rows="4"
                onChange={(e) =>
                  handleInputChange("keterangan", e.target.value)
                }
              />
            </Col>
          </Row>

          <Modal.Footer>
            <div className="d-flex gap-2">
              <ButtonCancel onClick={handleClose} />
              <Button variant="primary" disabled={loading} onClick={() => setShowConfirm(true)}>
                Simpan
              </Button>
            </div>
          </Modal.Footer>
        </Form>
        {/* 🔹 TAMBAHKAN: Modal konfirmasi */}
        <ModalConfirmJadwal
          show={showConfirm} // 🔹 kontrol muncul/tidak modal
          onCancel={() => setShowConfirm(false)} // 🔹 cancel modal
          onConfirm={() => {
            setShowConfirm(false);
            // 🔹 request submit form -> validasi Yup jalan
            (document.getElementById("formUsulan") as HTMLFormElement)
              ?.requestSubmit();
          }}
          register={register} // 🔹 kirim register
          errors={errors}     // 🔹 kirim errors
          handleInputChange={handleInputChange} // 🔹 kirim handler
          formModel={formModel} // 🔹 kirim state form utama
        />

      </FormDatajadwalPemeliharaan>
    </>
  );
}

export default UsulanJadwalHarFormPage;
