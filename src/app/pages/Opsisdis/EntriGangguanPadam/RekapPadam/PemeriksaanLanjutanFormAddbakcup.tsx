import {
  TRIP_BERULANG,
  ZONASI,
  // ZONA_NEXT,
  KET_RCT,
  KET_FTR_2,
  KET_FTR,
  PROTEKSI,
  PERALATAN_SCADA,
  JENIS_GANGGUAN,
  RELAY,
  STATUS,
  VERIFIKASI_UP3,
  STATUS_SELESAI,
  KET_FGTM,
  JTM,
  STATUS_PENYULANG,
  STATUS_FLISR,
  KET_FLISR,
} from "@app/configs/select-options/rekap_padam.select";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLD";
import SelectAsyncDynamicNonSortBy from "@app/modules/SelectForm/SelectAsyncDynamicNonSortByPenyulang";
// import SelectAsyncDynamicPenyulangpadam from "@app/modules/SelectForm/SelectAsyncDynamicPenyulangpadam";
import { Controller } from "react-hook-form";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";

import React, { useEffect, useState } from "react";
import { useWatch } from "react-hook-form";
import InputDate from "@app/components/Date/InputDate";
import InputDateTidakPetik from "@app/components/Date/InputDateTidakPetik";
import { Col, Row, Form } from "react-bootstrap";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import CardWidget from "@app/components/Card/CardWidgetBlack";
import { getAllByPath } from "@app/services/main.service";
import { API_PATH } from "@app/services/_path.service";
import axios from "axios";
import RequiredInfo from "@app/components/Info/RequiredInfo";
import SelectAsyncDynamicMultiString from "@app/modules/SelectForm/SelectAsyncDynamicMultiString";

interface IPemeriksaanLanjutanForm {
  control: any;
  errors: any;
  register: any;
  watch: any;
  setValue?: any;
}

export default function PemeriksaanLanjutanFormAdd({
  control,
  errors,
  setValue,
  register,
}: // watch,

IPemeriksaanLanjutanForm) {
  const source = axios.CancelToken.source();
  const [selectedTrafoGi, setSelectedTrafoGi] = useState(null);
  const [selectedoGi, setSelectedoGi] = useState(null);
  const [selectedUP3, setSelectedUP3] = useState(null);
  const [selectedULP, setSelectedULP] = useState(null);
  const selectedPenyulangId = useWatch({ control, name: "id_penyulang" });
  const selectedCuacaId = useWatch({ control, name: "cuaca_id" });
  const watchtgl_gangguan = useWatch({ control, name: "tanggal_gangguan" });
  const watch_status_flisr = useWatch({ control, name: "status_flisr" });
  const watchJenis_Gangguan = useWatch({ control, name: "jenis_gangguan" });
  const watchceklisfgtm = useWatch({ control, name: "kinerja_fgtm" });
  const watchceklislolosproteksi = useWatch({
    control,
    name: "lolos_proteksi",
  });
  const watchproteksi = useWatch({ control, name: "proteksi" });
  
  useEffect(() => {
    if (watchproteksi == "PMT GI") {
      setValue("zonasi", "ZONA 1");
    } else {
      setValue("zonasi", "ZONA 2");
    }
  }, [watchproteksi, setValue]);
  
  useEffect(() => {
    if (watchtgl_gangguan) {
      setValue("tanggal_input", watchtgl_gangguan);
      console.log("tanggal_input:", watchtgl_gangguan);
    }
  }, [watchtgl_gangguan, setValue]);

  useEffect(() => {
    if (watchJenis_Gangguan == "PERMANEN") {
      setValue("status_padam", null);
      console.log("status_padam:", null);
    }
  }, [watchJenis_Gangguan, setValue]);

  useEffect(() => {
    if (watchceklisfgtm === 1) {
      setValue("ket_kinerja_fgtm", null);
      console.log("ket_kinerja_fgtm:", null);
    }
  }, [watchceklisfgtm, setValue]);

  useEffect(() => {
    if (watchceklislolosproteksi === 0 || watchceklislolosproteksi === null) {
      setValue("ket_lolos_proteksi", null);
      console.log("ket_lolos_proteksi:", null);
    }
  }, [watchceklislolosproteksi, setValue]);

  const fetchTrafoData = async (penyulangId: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${penyulangId}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      //Trafo
      const idTrafoGi = req?.results?.id_parent_lokasi || null; // Update this based on actual response structure
      console.log("Extracted id_trafo_gi:", idTrafoGi);
      setSelectedTrafoGi(idTrafoGi); // Store id_trafo_gi in a state variable

      //GI
      const idGi = req?.results?.id_gardu_induk || null; // Update this based on actual response structure
      console.log("Extracted id_gardu_induk:", idGi);
      setSelectedoGi(idGi); // Store id_trafo_gi in a state variable

      //UP3
      const idUP3 = req?.results?.id_up3_1 || req?.results?.id_up3_2 || null; // Update this based on actual response structure
      console.log("Extracted id_up3:", idUP3);
      setSelectedUP3(idUP3); // Store id_trafo_gi in a state variable

      
      //ULP
      // const idULP = req?.results?.id_ulp_1 || req?.results?.id_ulp_2 || UP3_ULP || null; // Update this based on actual response structure
      // console.log("Extracted id_ULP:", idULP);
      // setSelectedULP(idULP); // Store id_trafo_gi in a state variable
      let idULP = req?.results?.id_ulp_1 || req?.results?.id_ulp_2 || null;
      // Daftar ID UP3 khusus yang ULP-nya sama dengan UP3
      const UP3_SAMA_ULP = [
        "464b9b91-0109-c672-1d9a-aa99954620b0", // CIKOKOL
        "1892c66a-fef9-65e9-2d91-a580a7e3fd2e", // CIKUPA
        "c826b1f1-b891-0120-b2fc-40166436b865", // TELUK NAGA
        "b914397a-be3d-42ba-28b4-dbf476bf930e", // SERPONG
      ];

      // Jika UP3 termasuk dalam daftar khusus → pakai id_up3 sebagai id_ulp
      if (idUP3 && UP3_SAMA_ULP.includes(idUP3)) {
        idULP = idUP3;
        console.log(`UP3 khusus (${idUP3}) → id_ulp di-set sama dengan id_up3`);
      }

      console.log("Extracted id_ULP:", idULP);
      setSelectedULP(idULP);

      //wilayah_padam
      const wilayah_padam = req?.results?.alamat || 0; // Update this based on actual response structure
      console.log("Extracted wilayah padam:", wilayah_padam);
      setValue("wilayah_padam", wilayah_padam);

      //JENIS JTM
      const Jenis_jtm = req?.results?.jenis_jaringan || null; // Update this based on actual response structure
      console.log("Extracted Jenis jtm:", Jenis_jtm);
      setValue("jenis_jtm", Jenis_jtm);

      //LAT
      const Lat = req?.results?.lat || null; // Update this based on actual response structure
      console.log("Extracted Lat:", Lat);
      setValue("lat", Lat);

      //LON
      const Lon = req?.results?.lon || null; // Update this based on actual response structure
      console.log("Extracted Lon:", Lon);
      setValue("lon", Lon);

    } catch (error) {
      console.error("Error fetching Trafo data:", error);
    }
  };

  const fetchReferensiGangguan = async (idLokasi: string) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().opsisdis.rekap_padam.get_referensi}`,
        { id_lokasi: idLokasi },
        source.token
      );
      console.log("Referensi Gangguan response:", req);

      // Extract data dari array results
      const resultObj = req?.results?.reduce((acc: any, curr: any) => {
        return { ...acc, ...curr };
      }, {});

      // Contoh simpan ke form
      setValue("panjang_jaringan", resultObj?.panjang_jaringan ?? null);
      setValue("status_penyulang", resultObj?.status_penyulang ?? null);
      setValue("jumlah_keypoint", resultObj?.jumlah_keypoint ?? null);
      setValue("avg_keypoint", resultObj?.avg_keypoint ?? null);
      setValue("kali_gangguan", resultObj?.kali_gangguan ?? null);
    } catch (error: any) {
      console.error("Error fetching referensi gangguan:", error);
      alert(
        `Terjadi error saat ambil referensi gangguan: ${
          error?.message || "Unknown error"
        }`
      );
    }
  };

  const fetchRefPelangganVIP = async (idLokasi: string) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.opsisdis.rekap_padam.pelanggan_vip}`,
        { id_pas_utama_penyulang: idLokasi,page:1,limit:10 },
        source.token
      );

      console.log("Pelanggan VIP:", req);

      const list = req?.results || [];

      // ambil field pelanggan → jadi array
      const pelangganArr = list
        .map((x: any) => x.pelanggan)
        .filter(Boolean);

      // gabung jadi string
      const pelangganString = pelangganArr.join(",");

      console.log("pelanggan_vip string:", pelangganString);

      setValue("pelanggan_vip", pelangganString || "");
    } catch (error: any) {
      console.error("Error fetching pelanggan VIP:", error);
    }
  };


  useEffect(() => {
    if (selectedPenyulangId) {
      console.log("Selected Penyulang ID:", selectedPenyulangId);
      fetchTrafoData(selectedPenyulangId);
      fetchReferensiGangguan(selectedPenyulangId); // Panggil di sini
      fetchRefPelangganVIP(selectedPenyulangId); // Panggil di sini
    }
  }, [selectedPenyulangId]);

  useEffect(() => {
    if (selectedPenyulangId) {
      console.log("Selected Penyulang ID:", selectedPenyulangId);
      fetchTrafoData(selectedPenyulangId); // Call your function to fetch data
      }
  }, [selectedPenyulangId]);

  // Effect to update form field when selectedTrafoGi changes
  useEffect(() => {
    if (selectedTrafoGi) {
      setValue("trafo_id", selectedTrafoGi); // Set form value for trafo_id
    }
  }, [selectedTrafoGi, setValue]); // Tambahkan setValue sebagai dependency

  useEffect(() => {
    if (selectedoGi) {
      setValue("id_gardu_induk", selectedoGi); // Set form value for trafo_id
    }
  }, [selectedoGi, setValue]); // Tambahkan setValue sebagai dependency

  useEffect(() => {
    if (selectedUP3) {
      setValue("id_up3", selectedUP3); // Set form value for trafo_id
    }
  }, [selectedUP3, setValue]); // Tambahkan setValue sebagai dependency

  useEffect(() => {
    if (selectedULP) {
      setValue("id_ulp", selectedULP); // Set form value for trafo_id
    }
  }, [selectedULP, setValue]); // Tambahkan setValue sebagai dependency

  useEffect(() => {
    if (selectedCuacaId) {
      console.log("Selected selectedCuacaId23:", selectedCuacaId);
    }
  }, [selectedCuacaId]);

  ///****************YANG TERISI DAN TIDAK TERISI */
  const [isPeralatanComplete, setIsPeralatanComplete] = useState(false);
  
  // --- CARD 1: Peralatan ---
  const peralatanFields = useWatch({
    control,
    name: [
      "kode_apkt",
      "tanggal_padam",
      "proteksi",
      "peralatan",
      "id_penyulang",
      // tambahin semua field required di card ini
    ],
  });

  useEffect(() => {
    const allFilled = peralatanFields.every(
      (value) => value !== null && value !== undefined && value !== "" && value !== 0
    );
    setIsPeralatanComplete(allFilled);
  }, [peralatanFields]);

  // --- CARD 2: Waktu Penanganan Gangguan ---
  const [isWaktuComplete, setIsWaktuComplete] = useState(false);
  const waktuFields = useWatch({
    control,
    name: ["jam_padam"], // tambahin jam_manuver dll kalau required
  });

  useEffect(() => {
    const allFilled = waktuFields.every(
      (value) => value !== null && value !== undefined && value !== ""
    );
    setIsWaktuComplete(allFilled);
  }, [waktuFields]);

  // --- CARD 3: Sinyal Awal Gangguan ---
  const [isSinyalComplete, setIsSinyalComplete] = useState(false);
  const sinyalFields = useWatch({
    control,
    name: [
      "beban",
      "arus_r",
      "arus_s",
      "arus_t",
      "arus_n",
      "relay",
      "jenis_gangguan",
    ],
  });

  useEffect(() => {
    const allFilled = sinyalFields.every(
      (value) => value !== null && value !== undefined && value !== "" && value !== 0
    );
    setIsSinyalComplete(allFilled);
  }, [sinyalFields]);

  // --- CARD 4: Informasi Analisis Gangguan ---
  const [isAnalisisComplete, setIsAnalisisComplete] = useState(false);
  const AnalisisFields = useWatch({
    control,
    name: ["ket_penyebab_padam"], // tambahin jam_manuver dll kalau required
  });

  useEffect(() => {
    const allFilled = AnalisisFields.every(
      (value) => value !== null && value !== undefined && value !== ""
    );
    setIsAnalisisComplete(allFilled);
  }, [AnalisisFields]);

  // --- CARD 5: Deteksi & Validasi Gangguan ---
  const [isdeteksiComplete, setIsdeteksiComplete] = useState(false);
  const deteksiFields = useWatch({
    control,
    name: [
      "jumlah_pelanggan",
      "lokasi_gangguan",
      "tindak_lanjut",
      "id_dispatcher",
      "id_cc_tm",
      "status_flisr",
    ],
  });

  useEffect(() => {
    const allFilled = deteksiFields.every(
      (value) => value !== null && value !== undefined && value !== "" && value !== 0
    );
    setIsdeteksiComplete(allFilled);
  }, [deteksiFields]);

  //***********PERALATAN YANG SCADA */
  const watchSCADA = useWatch({ control, name: "peralatan_scada_lokal" });
  const watchSCADAPeralatan = useWatch({ control, name: "id_peralatan" });
  
  const fetchCPointStation = async (penyulangId: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.fasop.c_point_station}/${penyulangId}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      
      //wilayah_padam
      const wilayah_padam = req?.results?.path3 || 0; // Update this based on actual response structure
      console.log("Extracted wilayah padam:", wilayah_padam);
      setValue("peralatan", wilayah_padam);

    } catch (error) {
      console.error("Error fetching Trafo data:", error);
    }
  };
  useEffect(() => {
    if (watchSCADAPeralatan) {
      console.log("Selected Penyulang ID:", watchSCADAPeralatan);
      fetchCPointStation(watchSCADAPeralatan); // Call your function to fetch data
      }
  }, [watchSCADAPeralatan]);

  return (
    <>
      <Row>
        <Col md={3} sm>
          <CardWidget className="mb-4 card-bordered" title="Peralatan">
            {/* Tampilkan status validasi di sini */}
            <div className="mb-2 text-end">
              {isPeralatanComplete ? (
                <span className="text-success fw-bold">Terisi ✓</span>
              ) : (
                <span className="text-danger fw-bold">Belum terisi semua ✗</span>
              )}
            </div>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Kode J/APKT <RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <Form.Control
                  {...register("kode_apkt")}
                  isInvalid={errors.kode_apkt}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.kode_apkt?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Tanggal Padam <RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <InputDate
                  errors={errors}
                  register={register}
                  type="datetime-local"
                  // type="date"
                  fieldName="tanggal_padam"
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Proteksi <RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`proteksi`}
                  options={PROTEKSI}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                SCADA/NON<RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`peralatan_scada_lokal`}
                  options={PERALATAN_SCADA}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Peralatan <RequiredInfo />
              </Form.Label>
              { (watchSCADA == '' || watchSCADA == null || watchSCADA == 'NON SCADA') &&(
              <Col md={8}>
                <Form.Control
                  {...register("peralatan")}
                  isInvalid={errors.peralatan}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.peralatan?.message}
                </Form.Control.Feedback>
              </Col>
              )}
              { watchSCADA == 'SCADA' && (
              <Col md={8}>
                <SelectAsyncDynamic
                  required={false}
                  fieldName={"id_peralatan"}
                  pathServiceName={
                    "master.fasop.c_point_station"
                  }
                  labelField={"path3"}
                  valueField={"id"}
                  placeholder={"Pilih..."}
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{ 
                    nama_pointtype_in:'RTU,ZONA_RELAY_RTU,ZONA1_RTU_GI,ZONA1_RTU_GH,ZONA1_RTU_MP,ZONA1_RTU_REC,ZONA2_RTU_GI,ZONA2_RTU_GH,ZONA2_RTU_MP,ZONA2_RTU_REC,ZONA3_RTU_GI,ZONA3_RTU_GH,ZONA3_RTU_MP,ZONA3_RTU_REC',
                    page: 1, limit: 10 }}
                />
              </Col>
              )}
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                {/* Penyulang */}
                {/* {labelPenyulang} */}
                Penyulang<RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamicNonSortBy
                  fieldName="id_penyulang"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  queryParams={{
                    id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,
                    sort_by: "tgl_update,id_ref_lokasi",
                    page: 1,
                    limit: 10,
                    id_ref_lokasi: selectedPenyulangId,
                  }}
                  setValue={setValue}
                  watchParent={selectedPenyulangId}
                />
              </Col>
            </Form.Group>
            
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                UP3
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="id_up3"
                  fieldNameParent="id_uid"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  watchParent={selectedUP3}
                  queryParams={{
                    id_ref_jenis_lokasi: JENIS_LOKASI().up3,
                    id_ref_lokasi: selectedUP3,
                  }}
                  setValue={setValue}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                ULP
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="id_ulp"
                  fieldNameParent="id_uid"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  watchParent={selectedULP}
                  queryParams={{
                    // id_ref_jenis_lokasi: JENIS_LOKASI().ulp,
                    id_ref_jenis_lokasi_in: `${JENIS_LOKASI().up3},${JENIS_LOKASI().ulp}`,
                    id_ref_lokasi: selectedULP,
                  }}
                  setValue={setValue}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Gardu Induk
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="id_gardu_induk"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  watchParent={selectedoGi}
                  queryParams={{
                    id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,
                    page: -1,
                    limit: -1,
                    id_ref_lokasi: selectedoGi,
                  }}
                  setValue={setValue}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Wilayah Padam
              </Form.Label>
              <Col md={8}>
                <Form.Control
                  as="textarea"
                  rows={3}
                  {...register("wilayah_padam")}
                  // readOnly
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Pelanggan VIP
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamicMultiString
                  fieldName="pelanggan_vip"
                  // fieldNameParent="id_uid"
                  control={control}
                  errors={errors}
                  labelField={"pelanggan"}
                  valueField={"pelanggan"}
                  isMulti ={true}
                  pathServiceName={"master.opsisdis.rekap_padam.pelanggan_vip"}
                  watchParent={selectedPenyulangId}
                  queryParams={{
                    id_pas_utama_penyulang: selectedPenyulangId,   // 🔥 wajib
                  }}
                  setValue={setValue}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Jenis JTM
              </Form.Label>
              <Col md={8}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`jenis_jtm`}
                  options={JTM}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={2}>
                Lat
              </Form.Label>
              <Col md={4}>
                <Form.Control {...register("lat")} isInvalid={errors.lat} />
                <Form.Control.Feedback type="invalid">
                  {errors?.lat?.message}
                </Form.Control.Feedback>
              </Col>
              <Form.Label column md={2}>
                Lon
              </Form.Label>
              <Col md={4}>
                <Form.Control {...register("lon")} isInvalid={errors.lon} />
                <Form.Control.Feedback type="invalid">
                  {errors?.lon?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Zonasi
              </Form.Label>
              <Col md={8}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`zonasi`}
                  // options={zonasiOptions}
                  options={ZONASI}
                />
              </Col>
            </Form.Group>

            {selectedPenyulangId && (
              <>
                <Form.Group as={Row} className="mb-3">
                  <Form.Label column md={4}>
                    Panjang Jaringan
                  </Form.Label>
                  <Col md={8}>
                    <Form.Control
                      {...register("panjang_jaringan")}
                      isInvalid={errors.panjang_jaringan}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors?.panjang_jaringan?.message}
                    </Form.Control.Feedback>
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column md={4}>
                    Status Penyulang
                  </Form.Label>
                  <Col md={8}>
                    
                    <SelectFormStatic
                      control={control}
                      errors={errors}
                      fieldName={`status_penyulang`}
                      options={STATUS_PENYULANG}
                    />
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column md={4}>
                    Jumlah Keypoint
                  </Form.Label>
                  <Col md={8}>
                    <Form.Control
                      {...register("jumlah_keypoint")}
                      isInvalid={errors.jumlah_keypoint}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors?.jumlah_keypoint?.message}
                    </Form.Control.Feedback>
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column md={4}>
                    Average Keypoint
                  </Form.Label>
                  <Col md={8}>
                    <Form.Control
                      {...register("avg_keypoint")}
                      isInvalid={errors.avg_keypoint}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors?.avg_keypoint?.message}
                    </Form.Control.Feedback>
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column md={4}>
                    Kali Gangguan
                  </Form.Label>
                  <Col md={8}>
                    <Form.Control
                      {...register("kali_gangguan")}
                      isInvalid={errors.kali_gangguan}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors?.kali_gangguan?.message}
                    </Form.Control.Feedback>
                  </Col>
                </Form.Group>
              </>
            )}

            
          </CardWidget>
        </Col>

        <Col md={3} sm>
          <CardWidget
            className="mb-4 card-bordered"
            title="Waktu Penanganan Gangguan"
          >
            {/* Tampilkan status validasi di sini */}
            <div className="mb-2 text-end">
              {isWaktuComplete ? (
                <span className="text-success fw-bold">Terisi ✓</span>
              ) : (
                <span className="text-danger fw-bold">Belum terisi semua ✗</span>
              )}
            </div>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Jam Padam <RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <InputDate
                  errors={errors}
                  register={register}
                  type="datetime-local"
                  fieldName="jam_padam"
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Jam Bertahap Awal
              </Form.Label>
              <Col md={8}>
                <InputDateTidakPetik
                  setValue={setValue}
                  register={register("jam_manuver", {
                    setValueAs: (v: any) => (v === "" ? null : v),
                  })}
                  errors={errors}
                  // register={register}
                  type="datetime-local"
                  // fieldName="jam_wrc"
                  fieldName="jam_manuver"
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Jam Lokalisir
              </Form.Label>
              <Col md={8}>
                <InputDateTidakPetik
                  setValue={setValue}
                  register={register("jam_lokalisir", {
                    setValueAs: (v: any) => (v === "" ? null : v),
                  })}
                  errors={errors}
                  // register={register}
                  type="datetime-local"
                  // fieldName="jam_pengusutan"
                  fieldName="jam_lokalisir"
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Jam Nyala
              </Form.Label>
              <Col md={8}>
                <InputDateTidakPetik
                  setValue={setValue}
                  register={register("jam_nyala", {
                    setValueAs: (v: any) => (v === "" ? null : v),
                  })}
                  errors={errors}
                  // register={register}
                  type="datetime-local"
                  // fieldName="jam_penormalan"
                  fieldName="jam_nyala"
                />
              </Col>
            </Form.Group>
            
          </CardWidget>
          <CardWidget
            className="mb-4 card-bordered"
            title="Sinyal Awal Gangguan"
          >
            <div className="mb-2 text-end">
              {isSinyalComplete ? (
                <span className="text-success fw-bold">Terisi ✓</span>
              ) : (
                <span className="text-danger fw-bold">Belum terisi semua ✗</span>
              )}
            </div>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Beban<RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <Form.Control {...register("beban")} isInvalid={errors.beban} />
                
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={2}>
                Arus R<RequiredInfo />
              </Form.Label>
              <Col md={3}>
                <Form.Control
                  {...register("arus_r")}
                  isInvalid={errors.arus_r}
                />
              </Col>
              <Form.Label column md={1}>
                A
              </Form.Label>
              <Form.Label column md={2}>
                Arus S<RequiredInfo />
              </Form.Label>
              <Col md={3}>
                <Form.Control
                  {...register("arus_s")}
                  isInvalid={errors.arus_s}
                />
              </Col>
              <Form.Label column md={1}>
                A
              </Form.Label>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={2}>
                Arus T<RequiredInfo />
              </Form.Label>
              <Col md={3}>
                <Form.Control
                  {...register("arus_t")}
                  isInvalid={errors.arus_t}
                />
              </Col>
              <Form.Label column md={1}>
                A
              </Form.Label>
              <Form.Label column md={2}>
                Arus N<RequiredInfo />
              </Form.Label>
              <Col md={3}>
                <Form.Control
                  {...register("arus_n")}
                  isInvalid={errors.arus_n}
                />
              </Col>
              <Form.Label column md={1}>
                A
              </Form.Label>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Relay<RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`relay`}
                  options={RELAY}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Jenis Gangguan <RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`jenis_gangguan`}
                  options={JENIS_GANGGUAN}
                />
              </Col>
            </Form.Group>
            {watchJenis_Gangguan == "TEMPORER" && (
              <Form.Group as={Row} className="mb-3">
                <Form.Label column md={4}>
                  Status <RequiredInfo />
                </Form.Label>
                <Col md={8}>
                  <SelectFormStatic
                    control={control}
                    errors={errors}
                    fieldName={`status_padam`}
                    options={STATUS}
                  />
                </Col>
              </Form.Group>
            )}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Jumlah Gardu Padam
              </Form.Label>
              <Col md={8}>
                <Form.Control
                  {...register("jumlah_gardu_padam")}
                  isInvalid={errors.jumlah_gardu_padam}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.jumlah_gardu_padam?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Gardu Nyala Pertama
              </Form.Label>
              <Col md={8}>
                <Form.Control
                  {...register("gardu_nyala_pertama")}
                  isInvalid={errors.gardu_nyala_pertama}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.gardu_nyala_pertama?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Beban saat FTR
              </Form.Label>
              <Col md={7}>
                <Form.Control
                  {...register("beban_ftr")}
                  isInvalid={errors.beban_ftr}
                />
              </Col>
              <Form.Label column md={1}>
                A
              </Form.Label>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Kali Manuver<RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <Form.Control
                  {...register("kali_manuver")}
                  isInvalid={errors.kali_manuver}
                />
              </Col>
            </Form.Group>
          </CardWidget>
        </Col>
        <Col md={3}>
          <CardWidget
            className="mb-4 card-bordered"
            title="Informasi Analisis Gangguan"
          >
            <div className="mb-2 text-end">
              {isAnalisisComplete ? (
                <span className="text-success fw-bold">Terisi ✓</span>
              ) : (
                <span className="text-danger fw-bold">Belum terisi semua ✗</span>
              )}
            </div>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Fasilitas
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  required={false}
                  fieldName={"id_fasilitas"}
                  pathServiceName={"master.opsisdis.rekap_padam.fasilitas"}
                  labelField={"nama"}
                  valueField={"id"}
                  placeholder={"Pilih..."}
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{ page: 1, limit: 10 }}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Sub Fasilitas
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  required={false}
                  fieldName={"id_sub_fasilitas"}
                  pathServiceName={"master.opsisdis.rekap_padam.sub_fasilitas"}
                  labelField={"nama"}
                  valueField={"id"}
                  placeholder={"Pilih..."}
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{ page: 1, limit: 10 }}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Equipment
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  required={false}
                  fieldName={"id_equipment"}
                  pathServiceName={"master.opsisdis.rekap_padam.peralatan"}
                  labelField={"nama"}
                  valueField={"id"}
                  placeholder={"Pilih..."}
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{ page: 1, limit: 10 }}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Dampak Kerusakan
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  required={false}
                  fieldName={"id_dampak_kerusakan"}
                  pathServiceName={
                    "master.opsisdis.rekap_padam.dampak_kerusakan"
                  }
                  labelField={"nama"}
                  valueField={"id"}
                  placeholder={"Pilih..."}
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{ page: 1, limit: 10 }}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Penyebab
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  required={false}
                  fieldName={"id_penyebab"}
                  pathServiceName={"master.opsisdis.rekap_padam.penyebab"}
                  labelField={"nama"}
                  valueField={"id"}
                  placeholder={"Pilih..."}
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{ page: 1, limit: 10 }}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Kelompok Penyebab
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  required={false}
                  fieldName={"id_kelompok_penyebab"}
                  pathServiceName={
                    "master.opsisdis.rekap_padam.kelompok_penyebab"
                  }
                  labelField={"nama"}
                  valueField={"id"}
                  placeholder={"Pilih..."}
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{ page: 1, limit: 10 }}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Cuaca<RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="id_cuaca"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.opsisdis.rekap_padam.cuaca"}
                  queryParams={{ page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Penyebab Padam<RequiredInfo />
              </Form.Label>
              <Col md={8}>
                <Form.Control
                  as="textarea"
                  rows={3}
                  {...register("ket_penyebab_padam")}
                  // readOnly
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Verifikasi UP3
              </Form.Label>
              <Col md={8}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`verifikasi_up3`}
                  options={VERIFIKASI_UP3}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Status Selesai
              </Form.Label>
              <Col md={8}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`status_gangguan_selesai`}
                  options={STATUS_SELESAI}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={4}>
                Usulan Anev UP3
              </Form.Label>
              <Col md={8}>
                <Form.Control
                  {...register("usulan_anev_up3")}
                  isInvalid={errors.usulan_anev_up3}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.usulan_anev_up3?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
          </CardWidget>
        </Col>
        <Col md={3}>
          <CardWidget
            className="mb-4 card-bordered"
            title="Deteksi & Validasi Gangguan"
          >
            <div className="mb-2 text-end">
              {isdeteksiComplete ? (
                <span className="text-success fw-bold">Terisi ✓</span>
              ) : (
                <span className="text-danger fw-bold">Belum terisi semua ✗</span>
              )}
            </div>
            <Form.Group as={Row} className="mb-3">
              <Col md={1}></Col>
              <Col md={1}>
                <Controller
                  name="kinerja_fgtm"
                  control={control}
                  defaultValue={1}
                  render={({ field }) => (
                    <Form.Check
                      type="checkbox"
                      // label="Kinerja FGTM"
                      checked={field.value === 1}
                      onChange={(e) => field.onChange(e.target.checked ? 1 : 0)}
                      className="m-2"
                    />
                  )}
                />
              </Col>
              <Form.Label column md={3}>
                Kinerja FGTM
              </Form.Label>
              <Col md={7}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`ket_kinerja_fgtm`}
                  options={KET_FGTM}
                  disabled={watchceklisfgtm === 1 ? true : false}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Jumlah Pelanggan<RequiredInfo />
              </Form.Label>
              <Col md={7}>
                <Form.Control
                  {...register("jumlah_pelanggan")}
                  isInvalid={errors.jumlah_pelanggan}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.jumlah_pelanggan?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
            
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Lokasi Gangguan<RequiredInfo />
              </Form.Label>
              <Col md={7}>
                <Form.Control
                  {...register("lokasi_gangguan")}
                  isInvalid={errors.lokasi_gangguan}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.lokasi_gangguan?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Tindak Lanjut<RequiredInfo />
              </Form.Label>
              <Col md={7}>
                <Form.Control
                  {...register("tindak_lanjut")}
                  isInvalid={errors.tindak_lanjut}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.tindak_lanjut?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Col md={1}></Col>
              <Col md={1}>
                <Controller
                  name="lolos_proteksi"
                  control={control}
                  defaultValue={0}
                  render={({ field }) => (
                    <Form.Check
                      type="checkbox"
                      // label="Lolos Proteksi"
                      checked={field.value === 1}
                      onChange={(e) => field.onChange(e.target.checked ? 1 : 0)}
                      className="m-2"
                    />
                  )}
                />
              </Col>
              <Form.Label column md={3}>
                Lolos Proteksi
              </Form.Label>
              <Col md={7}>
                <Form.Control
                  {...register("ket_lolos_proteksi")}
                  isInvalid={errors.ket_lolos_proteksi}
                  disabled={
                    watchceklislolosproteksi === 0 ||
                    watchceklislolosproteksi === null
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.ket_lolos_proteksi?.message}
                </Form.Control.Feedback>
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Col md={1}></Col>
              <Col md={1}>
                <Controller
                  name="kinerja_ftr"
                  control={control}
                  defaultValue={0}
                  render={({ field }) => (
                    <Form.Check
                      type="checkbox"
                      // label="Kinerja FTR"
                      checked={field.value === 1}
                      onChange={(e) => field.onChange(e.target.checked ? 1 : 0)}
                      className="m-2"
                    />
                  )}
                />
              </Col>
              <Form.Label column md={3}>
                Kinerja FTR
              </Form.Label>
              <Col md={7}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`ket_kinerja_ftr`}
                  options={KET_FTR_2}
                  // disabled={watchcekliskinerjaftr === 1 ? true : false}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Evaluasi Kinerja FTR
              </Form.Label>
              <Col md={7}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`evaluasi_kinerja_ftr`}
                  options={KET_FTR}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Col md={1}></Col>
              <Col md={1}>
                <Controller
                  name="kinerja_rct"
                  control={control}
                  defaultValue={0}
                  render={({ field }) => (
                    <Form.Check
                      type="checkbox"
                      // label="Kinerja RCT"
                      checked={field.value === 1}
                      onChange={(e) => field.onChange(e.target.checked ? 1 : 0)}
                      className="m-2"
                    />
                  )}
                />
              </Col>
              <Form.Label column md={3}>
                Kinerja RCT
              </Form.Label>
              <Col md={7}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`evaluasi_kinerja_rct`}
                  options={KET_RCT}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Trip Berulang
              </Form.Label>
              <Col md={7}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`trip_berulang`}
                  options={TRIP_BERULANG}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Dispatcher <RequiredInfo />
              </Form.Label>
              <Col md={7}>
                <SelectAsyncDynamic
                  fieldName="id_dispatcher"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.opsisdis.rekap_padam.petugas"}
                  queryParams={{ page: 1, limit: 10, jenis: "DISPA" }}
                  setValue={setValue}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                CC TM <RequiredInfo />
              </Form.Label>
              <Col md={7}>
                <SelectAsyncDynamic
                  fieldName="id_cc_tm"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.opsisdis.rekap_padam.petugas"}
                  queryParams={{ page: 1, limit: 10, jenis: "CC" }}
                  setValue={setValue}
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Status FLISR<RequiredInfo />
              </Form.Label>
              <Col md={7}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`status_flisr`}
                  options={STATUS_FLISR}
                />
              </Col>
            </Form.Group>
            {watch_status_flisr == 'Sudah FLISR' && (
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Ket FLISR<RequiredInfo />
              </Form.Label>
              <Col md={7}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={`ket_flisr`}
                  options={KET_FLISR}
                />
              </Col>
            </Form.Group>
            )}
          </CardWidget>
        </Col>
      </Row>
    </>
  );
}
