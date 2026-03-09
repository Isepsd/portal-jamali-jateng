import React, { useEffect, useMemo, useState } from "react";
import { Row, Form, Modal, Col } from "react-bootstrap";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
import InputDateNew from "@app/components/Date/InputDateNewnopmam";
// import ButtonCancel from "@app/components/Button/ButtonCancel";
import RequiredInfo from "@app/components/Info/RequiredInfo";
import { API_PATH } from "@app/services/_path.service";
import FilterMonGarNew from "./FilterMonGarNew";
import Button from "@app/components/Button/Button";
import axios from "axios";
import { getAllByPath, postByPath } from "@app/services/main.service";
import { useDispatch } from "react-redux";
import { notificationTemplate } from "@app/helper/notificationTemplate";
import { addNotification } from "@app/store/notification/notification.action";
// import { useNavigate } from "react-router-dom";
import Treetable from "./Treetable"
import moment from "moment";
import { get } from 'lodash';
import { setCallbackForm } from "@app/store/reducers/ui";
// import { useLocation } from "react-router-dom";
import TopBarLoaderInLine from "@app/components/Loader/TopBarLoaderInLine";
export default function HistoriKalkukasiFormPage({handleClose}:any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingInduk, setloadingInduk] = useState<boolean>(false);
  const [loadingsimpan, setLoadingsimpan] = useState<boolean>(false);
    // const navigate = useNavigate();
  // const [rowSelected, setRowSelected] = useState<any>({});

    const dispatch = useDispatch();
  const source = useMemo(() => axios.CancelToken.source(), []);
    const sc = axios.CancelToken.source();
/** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = "", type: string = "") => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };
  // opsi dropdown status event
const duration = [
    // { label: "UP", value: "UP" },
    // { label: "DOWN", value: "DOWN" },
    { label: "PADAM", value: "DOWN" },
    { label: "NYALA", value: "UP" },
    // { label: "BLOCKED", value: "DOWN" },
  ];

const validationSchema = Yup.object().shape({
  event_status: Yup.string().required("Status event wajib dipilih"),
  datetime_status_2: Yup.string().required("Tanggal wajib terisi"),
  // datetime_status_2: Yup.string()
  //   .required("Tanggal wajib terisi")
  //   .test(
  //     "max-backdate",
  //     "Backdate tidak bisa lebih dari 15 menit ",
  //     function (value) {
  //       if (!value) return true; // biar required jalan sendiri

  //       const selected = moment(value);
  //       const now = moment();

  //       // hitung selisih menit
  //       const diff = now.diff(selected, "minutes");

  //       // kalau lebih dari 15 menit -> invalid
  //       return diff <= 720;
  //     }
  //   ),
});
 // Modal konfirmasi
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitType, setSubmitType] = useState<"kirim" | "simpan" | null>(null);
  const [formData, setFormData] = useState<any>(null);
  const [jumlahTrafo, setJumlahTrafo] = useState<number>(0);



// Handle sebelum submit → tampilkan modal
  // Modal error
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCloseError = () => {
    setShowErrorModal(false);
    setErrorMessage("");
  };
const handleBeforeSubmit = (data: any, type: "kirim" | "simpan") => {
  const allChildren = (rowSelected || []).flatMap(
    (induk: any) => induk.children || []
  );

  const allInduk = (rowSelected || []).map((induk: any) => ({
    id_ref_lokasi: induk.induk?.id_ref_lokasi || induk.id_ref_lokasi,
    nama_lokasi: induk.induk?.nama_lokasi || induk.nama_lokasi,
    ssot_number: induk.induk?.ssot_number || induk.ssot_number,
  }));

  const allSelected = [...allInduk, ...allChildren, ...(rowSelected || [])];

  if (!allSelected.length) {
    setErrorMessage("Pilih minimal satu Induk atau Detail terlebih dahulu");
    setShowErrorModal(true);
    return;
  }

  // 🔹 Cek apakah semua SSOT kosong
  const allSsotEmpty =
    allSelected.length > 0 &&
    allSelected.every((item: any) => !item?.ssot_number);

  if (allSsotEmpty) {
    const indukWithoutSsot = allInduk.filter(
      (induk: any) => !induk?.ssot_number
    );
    const childrenWithoutSsot = allChildren.filter(
      (child: any) => !child?.ssot_number
    );

    const indukList =
      indukWithoutSsot.length > 0
        ? "\nInduk:\n" +
          indukWithoutSsot
            .map((i: any) => `- ${i.nama_lokasi || "Tanpa Nama Lokasi"}`)
            .join("\n")
        : "";

    const childList =
      childrenWithoutSsot.length > 0
        ? "\nChildren:\n" +
          childrenWithoutSsot
            .map((c: any) => `- ${c.nama_lokasi || "Tanpa Nama Lokasi"}`)
            .join("\n")
        : "";

    const message =
      "SSOT Number/Trafo GD tidak terdaftar di portal untuk lokasi berikut:" +
      indukList +
      childList;

    setErrorMessage(message);
    setShowErrorModal(true);
    return;
  }

  // 🔹 Cek children yang tidak punya SSOT
  const childrenWithoutSsot =
    allChildren.length > 0
      ? allChildren.filter((child: any) => !child?.ssot_number)
      : [];

  if (childrenWithoutSsot.length > 0) {
    const namaLokasiList = childrenWithoutSsot
      .map((c: any) => `- ${c.nama_lokasi || "Tanpa Nama"}`)
      .join("\n");

    setErrorMessage(
      `SSOT Number tidak terdaftar di portal untuk lokasi berikut:\n${namaLokasiList}`
    );
    setShowErrorModal(true);
    return;
  }

  // =============================
  // 🔹 Hitung jumlah trafo
  // =============================
const semuaTrafo = allSelected.filter((item: any) =>
  item.jenis_lokasi?.toUpperCase() === "TRAFO GD"
);


  setJumlahTrafo(semuaTrafo.length);

  // 🔹 Kalau valid → lanjut
  setSubmitType(type);
  setFormData(data);
  setShowConfirm(true);
};

// =============================
// 🔹 Handle Konfirmasi Modal
// =============================
const handleConfirmYes = () => {
  setShowConfirm(false);
  if (submitType === "kirim" && formData) {
    onSubmitForm(formData);
  } else if (submitType === "simpan" && formData) {
    onSubmitFormSimpan(formData);
  }
};

const handleConfirmNo = () => {
  setShowConfirm(false);
  setFormData(null);
  setSubmitType(null);
};


// Default value datetime_status_2 = sekarang - 10 menit
const [formModel] = useState<any>({
datetime_status_2: moment()
  .format("YYYY-MM-DD HH:mm:ss"),
});

const {
  register,
  handleSubmit,
  control,
  formState,
} = useForm({
  resolver: yupResolver(validationSchema),
  defaultValues: formModel,
});

const { errors }: any = formState || {};


  // Ambil rows terpilih dari tree (1 induk + banyak anak TRAFO GD)
// const findTrafoGD = (nodes: any[]): any[] => {
//   if (!Array.isArray(nodes)) return [];
//   let result: any[] = [];
//   for (const node of nodes) {
//     // kalau ketemu TRAFO GD, masukin
//     if (node.jenis_lokasi?.toUpperCase() === "TRAFO GD") {
//       result.push(node);
//     }
//     // kalau punya subRows, cari lagi di dalamnya
//     if (node.subRows?.length) {
//       result = result.concat(findTrafoGD(node.subRows));
//     }
//   }
//   return result;
// };

// const handleSelectedRows = (checkedRows: any[]) => {
//   if (!checkedRows || !Array.isArray(checkedRows)) return;

//   const indukRow = checkedRows.find(
//     (row) => row.jenis_lokasi?.toUpperCase() !== "TRAFO GD"
//   );

//   const childrenTrafoGD = findTrafoGD(indukRow?.subRows || []);

//   setRowSelected({
//     induk: indukRow
//       ? {
//           nama_lokasi: indukRow.nama_lokasi,
//           jenis_lokasi: indukRow.jenis_lokasi,
//           id_ref_lokasi: indukRow.id,
//           point_number: indukRow.point_number,
//         }
//       : null,
//     children: childrenTrafoGD.map((child) => ({
//       nama_lokasi: child.nama_lokasi,
//       jenis_lokasi: child.jenis_lokasi,
//       id_ref_lokasi: child.id,
//       point_number: child.point_number,
//     })),
//   });
// };
// 2) selected induk dari URL
const [selectedInduk, setSelectedInduk] = React.useState<any>(null);

const pathLokasi = "master/jaringan/ref-lokasi";

const getAllDataInduk = async (
  idLokasi: string,
  idJenisLokasi: string | null
) => {
  setloadingInduk(true); // ← penting: loading dimulai di sini
  try {
    const params = {
      page: "-1",
      limit: "-1",
      id_ref_lokasi: idLokasi,
      id_ref_jenis_lokasi: idJenisLokasi || undefined,
    };

    const req: any = await getAllByPath(pathLokasi, params, sc.token);
    const { results } = req;

    if (results?.length > 0) {
      const d = results[0];
      setSelectedInduk({
        nama_lokasi: d.nama_lokasi,
        id_ref_lokasi: d.id_ref_lokasi,
        jenis_lokasi: d.jenis_lokasi,
        point_number: d.point_number,
        ssot_number: d.ssot_number, // kalau ada di API
      });
    } else {
      setSelectedInduk(null);
    }
  } catch (err: any) {
    console.error("Error getAllDataInduk", err);
    setSelectedInduk(null);
  } finally {
    setloadingInduk(false);
  }
};

// 3) reactive saat query berubah
useEffect(() => {
  const paramsUrl = new URLSearchParams(location.search);
  const idLokasi = paramsUrl.get("id_jaringan_0");
  const idJenisLokasi = paramsUrl.get("id_ref_jenis_lokasi_0");

  // debug
  console.log("location.search =", location.search);
  console.log("idLokasi =", idLokasi);
  console.log("idJenisLokasi =", idJenisLokasi);

  if (idLokasi) {
    getAllDataInduk(idLokasi, idJenisLokasi);
  } else {
    setSelectedInduk(null); // reset kalau query kosong
  }

  return () => {
    sc.cancel();
  };
}, [location.search]); // ← ini yang bikin auto request



// State terpisah untuk induk dan detail
const [rowSelectedDetail, setRowSelectedDetail] = useState<any[]>([]);

// const [rowSelectedDetailtf, setRowSelectedDetailtf] = useState<any[]>([]);
 const [rowSelectedDetailtf, setRowSelectedDetailtf] = useState<any[]>([]);
console.log("✅ Selected trafo:", rowSelectedDetailtf);

const handleSelectedRowstf = (rows: any[]) => {
  if (!rows || rows.length === 0) {
    setRowSelectedDetailtf([]);
    return;
  }

  // Ambil objek berisi id_ref_lokasi dan ssot_number
  const selectedData = rows
    .map((item) => ({
      id_ref_lokasi: get(item, "id_ref_lokasi", null),
      ssot_number: get(item, "ssot_number", null),
    }))
    .filter((item) => item.id_ref_lokasi); // hanya ambil yang valid

  setRowSelectedDetailtf(selectedData);
};

const [rowSelected, setRowSelected] = useState<any[]>([]);
// Debug log untuk monitoring
// Debug log untuk monitoring
useEffect(() => {
  console.log("TRAFO GD yang dipilih (rowSelected):", rowSelected);
  console.log("Detail yang dipilih (rowSelectedDetail):", rowSelectedDetail);
}, [rowSelected, rowSelectedDetail]);

// Handler untuk TRAFO GD dari SimpleJaringanTreeSelector
const handleSelectedRows = (checkedRows: any[]) => {
  console.log("TRAF GD yang diterima dari SimpleJaringanTreeSelector:", checkedRows);
  
  // SimpleJaringanTreeSelector sudah mengembalikan array TRAFO GD yang sudah difilter
  // Jadi langsung simpan saja
  setRowSelected(checkedRows || []);
};





/** Ambil hanya subrow yang dicentang */
const handleSelectedRowsDetail = (checkedRows: any[]) => {
  if (!checkedRows || !Array.isArray(checkedRows)) return;

  const selectedDetailRows = checkedRows
    .flatMap((row) => row.subRows || [])   // ambil semua subrow dari induk
    .filter((subrow) => subrow.level === 1) // pastikan level 1
    .map((detail) => ({
      nama_trafo: detail.nama_lokasi,
      id_ref_lokasi: detail.id_ref_lokasi,
      ssot_number: detail.ssot_number,
    }));

  console.log("rowSelectedDetail baru:", selectedDetailRows);
  setRowSelectedDetail(selectedDetailRows);
};


  // Cleanup cancel token saat unmount
  useEffect(() => {
    return () => {
      source.cancel("Request canceled on unmount");
    };
  }, [source]);

//   const [searchParams] = useSearchParams();

// const afterParam = searchParams.get("datum_waktu_event_after");
//   const beforeParam = searchParams.get("datum_waktu_event_before");

  // ✅ amati event_status
const eventStatus = useWatch({ control, name: "event_status" });
const eventDatetime = useWatch({ control, name: "datetime_status_2" });

const onSubmitForm = async (data: any) => {
  setLoading(true);

  const apiInduk = API_PATH().apkt.event_kirim_pornas;
  const apiDetail = API_PATH().apkt.event_kirim_pornas_detail;
  const apiCek = API_PATH().apkt.event_kirim_pornas_cek;

  const groupEventIds: string[] = [];
  let lastResp: any = null;

  try {
    if (!rowSelected?.length && !rowSelectedDetail?.length) {
      throw new Error("Pilih minimal satu induk atau detail terlebih dahulu.");
    }

    // indukRow cuma 1 → ambil langsung dari state
    const indukRow = selectedInduk;
    if (!indukRow) throw new Error("Induk belum terpilih");

    // === 1. Buat group event induk ===
    const indukPayload = {
      nama_group_event: indukRow.nama_lokasi,
      datum_event: data.datetime_status_2,
      event_status: data.event_status,
      status_data: 1,
      sumber_data: "MANUAL",
      kafka_kirim: 4,
      kafka_kirim_datum_mulai: data.datetime_status_2,
      datum_created: moment().format("YYYY-MM-DD HH:mm:ss"),
    };

    let finalIdGroupEvent: any;

    try {
      const indukRes: any = await postByPath(apiInduk, indukPayload, source.token);
      finalIdGroupEvent = indukRes?.result?.id_group_event;
    } catch (err) {
      console.warn(`Gagal POST induk ${indukRow.nama_lokasi}, fallback GET`, err);
    }

    if (!finalIdGroupEvent) {
      const existing: any = await getAllByPath(
        apiInduk,
        { page: 1, limit: 10, sort_by: "-datum_created" },
        source.token
      );
      if (existing?.results) {
        const matched = existing.results.find(
          (item: any) => item.nama_group_event === indukRow.nama_lokasi
        );
        finalIdGroupEvent = matched?.id_group_event;
      }
    }

    if (!finalIdGroupEvent) {
      dispatchNotification(
        `Gagal mendapatkan ID group event untuk ${indukRow.nama_lokasi}`,
        "danger"
      );
      return;
    }

    groupEventIds.push(finalIdGroupEvent);

    // === 2. Buat detail payloads ===
    const detailPayloads = [
     ...(rowSelected || []).map((child: any) => ({
        point_number: child.point_number,
        event_status: data.event_status,
        datetime_status_2: data.datetime_status_2,
        flag_apkt: 0,
        msec_1: 0,
        msec_2: 0,
        color_2: 0,
        kafka_mulai_kirim_datum: data.datetime_status_2,
        kafka_kirim: 4,
        sumber_data: "MANUAL",
        id_group_event: finalIdGroupEvent,
        id_ref_lokasi: child.id_ref_lokasi,
        ssot_number: child.ssot_number,
      })),
      ...rowSelectedDetail.map((child: any) => ({
        id_ref_lokasi: child[0].id_ref_lokasi,
        ssot_number: child.ssot_number,
        id_group_event: finalIdGroupEvent,
        flag_apkt: 0,
        msec_1: 0,
        msec_2: 0,
        color_2: 0,
        event_status: data.event_status,
        datetime_status_2: data.datetime_status_2,
        kafka_mulai_kirim_datum: data.datetime_status_2,
        kafka_kirim: 4,
        sumber_data: "MANUAL",
      })),
      ...(rowSelectedDetailtf || []).map((child: any) => ({
    id_ref_lokasi: child.id_ref_lokasi,
    ssot_number: child.ssot_number,
    id_group_event: finalIdGroupEvent,
    flag_apkt: 0,
    msec_1: 0,
    msec_2: 0,
    color_2: 0,
    event_status: data.event_status,
    datetime_status_2: data.datetime_status_2,
    kafka_mulai_kirim_datum: data.datetime_status_2,
    kafka_kirim: 4,
    sumber_data: "MANUAL",
  })),
    ];

    // === 3. POST detail ===
    if (detailPayloads.length > 0) {
      try {
        const resp: any = await postByPath(apiDetail, detailPayloads, source.token);
        lastResp = resp;
        if (resp?.status === 200 || resp?.status === 201) {
          dispatchNotification(
            `Sukses menambah detail untuk ${indukRow.nama_lokasi}`,
            "success"
          );
        } else {
          dispatchNotification(
            resp?.message || `Gagal menambah detail untuk ${indukRow.nama_lokasi}`,
            "danger"
          );
        }
      } catch (err: any) {
        dispatchNotification(
          `Error mengirim detail untuk ${indukRow.nama_lokasi}: ${err.message}`,
          "danger"
        );
      }
    }

    // === 4. CEK group event ===
    for (const id of groupEventIds) {
      try {
        await postByPath(apiCek, { id_group_event: id }, source.token);
        dispatchNotification(`Sukses cek group event ${id}`, "success");
      } catch (err: any) {
        dispatchNotification(`Gagal cek group event ${id}: ${err.message}`, "danger");
      }
    }

    // === 5. Callback ===
    if (lastResp) {
      dispatch(setCallbackForm(lastResp));
    }
  } catch (err: any) {
    dispatchNotification(`Error submit: ${err.message}`, "danger");
  } finally {
    setLoading(false);
    handleClose();
  }
};

const onSubmitFormSimpan = async (data: any) => {
  setLoadingsimpan(true);

  const apiInduk = API_PATH().apkt.event_kirim_pornas;
  const apiDetail = API_PATH().apkt.event_kirim_pornas_detail;

  try {
    if (!rowSelected?.length && !rowSelectedDetail?.length) {
      throw new Error("Pilih minimal satu induk atau detail terlebih dahulu.");
    }

    // indukRow cuma 1 → ambil dari state
    const indukRow = selectedInduk;
    if (!indukRow) throw new Error("Induk belum terpilih");

    // === 1. Payload induk ===
    const indukPayload = {
      nama_group_event: indukRow.nama_lokasi,
      datum_event: data.datetime_status_2,
      event_status: data.event_status,
      status_data: 1,
      sumber_data: "MANUAL",
      kafka_kirim: 3, // beda dengan kirim → diset 3
      datum_created: moment().format("YYYY-MM-DD HH:mm:ss"),
    };

    let finalIdGroupEvent: any;
    try {
      const indukRes: any = await postByPath(apiInduk, indukPayload, source.token);
      finalIdGroupEvent = indukRes?.result?.id_group_event;
    } catch (err) {
      console.warn(`Gagal POST induk ${indukRow.nama_lokasi}, fallback GET`, err);
    }

    if (!finalIdGroupEvent) {
      const existing: any = await getAllByPath(
        apiInduk,
        { page: 1, limit: 10, sort_by: "-datum_created" },
        source.token
      );
      if (existing?.results) {
        const matched = existing.results.find(
          (item: any) => item.nama_group_event === indukRow.nama_lokasi
        );
        finalIdGroupEvent = matched?.id_group_event;
      }
    }

    if (!finalIdGroupEvent) {
      dispatchNotification(
        `Gagal mendapatkan ID group event untuk ${indukRow.nama_lokasi}`,
        "danger"
      );
      return;
    }

    // === 2. Payload detail (gabungan rowSelected + rowSelectedDetail) ===
    const detailPayloads = [
      ...(rowSelected || []).map((child: any) => ({
        point_number: child.point_number,
        event_status: data.event_status,
        datetime_status_2: data.datetime_status_2,
        flag_apkt: 0,
        msec_1: 0,
        msec_2: 0,
        color_2: 0,
        kafka_mulai_kirim_datum: data.datetime_status_2,
        kafka_kirim: 3,
        sumber_data: "MANUAL",
        id_group_event: finalIdGroupEvent,
        id_ref_lokasi: child.id_ref_lokasi,
        ssot_number: child.ssot_number,
      })),

      ...rowSelectedDetail.map((child: any) => ({
        id_ref_lokasi: child.id_ref_lokasi,
        ssot_number: child.ssot_number,
        id_group_event: finalIdGroupEvent,
        flag_apkt: 0,
        msec_1: 0,
        msec_2: 0,
        color_2: 0,
        event_status: data.event_status,
        datetime_status_2: data.datetime_status_2,
        kafka_kirim: 3,
        sumber_data: "MANUAL",
      })),
       ...(rowSelectedDetailtf || []).map((child: any) => ({
    id_ref_lokasi: child.id_ref_lokasi,
    ssot_number: child.ssot_number,
    id_group_event: finalIdGroupEvent,
    flag_apkt: 0,
    msec_1: 0,
    msec_2: 0,
    color_2: 0,
    event_status: data.event_status,
    datetime_status_2: data.datetime_status_2,
    kafka_mulai_kirim_datum: data.datetime_status_2,
    kafka_kirim: 3,
    sumber_data: "MANUAL",
  })),
    ];

    // === 3. POST detail ===
    if (detailPayloads.length > 0) {
      try {
        const resp: any = await postByPath(apiDetail, detailPayloads, source.token);
        if (resp?.status === 200 || resp?.status === 201) {
          dispatchNotification(`Sukses menambah detail untuk ${indukRow.nama_lokasi}`, "success");
          dispatch(setCallbackForm(resp));
        } else {
          dispatchNotification(
            resp?.message || `Gagal menambah detail untuk ${indukRow.nama_lokasi}`,
            "danger"
          );
        }
      } catch (err: any) {
        dispatchNotification(
          `Error mengirim detail untuk ${indukRow.nama_lokasi}: ${err.message}`,
          "danger"
        );
      }
    }
  } catch (err: any) {
    dispatchNotification(`Error submit: ${err.message}`, "danger");
  } finally {
    setLoadingsimpan(false);
    handleClose();
  }
};



return (
    <>
    <TopBarLoaderInLine isLoading={loadingInduk}/>
      <Form noValidate>
        <Modal.Body>
          <Row className="mb-3">
            <Form.Group className="mt-3 d-flex align-items-center">
              <Form.Label className="mb-0" style={{ minWidth: "80px" }}>
                Tanggal <RequiredInfo />
              </Form.Label>

              <InputDateNew
                errors={errors}
                register={register}
                type="datetime-local"
                fieldName="datetime_status_2"
                step={1}
              />
            </Form.Group>

            <Form.Group className="mt-3 d-flex align-items-center">
              <Form.Label className="mb-0" style={{ minWidth: "80px" }}>
                Status Event <RequiredInfo />
              </Form.Label>
              <Col md={4}>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={"event_status"}
                  isClearable={true}
                  placeholder="--Pilih Status Event--"
                  options={duration}
                />
              </Col>
            </Form.Group>
          </Row>

          <Form.Group>
            {
              
            <FilterMonGarNew rowSelectedDetailtf={rowSelectedDetailtf} handleSelectTF={handleSelectedRowstf} handleSelectedRows={handleSelectedRows} />
            }

            
          </Form.Group>

          <br />
          <br />

          {eventStatus === "DOWN" && (
            <Treetable eventDatetime={eventDatetime} onCheckedRows={handleSelectedRowsDetail} />
          )}
        </Modal.Body>

        <Modal.Footer>
          <Form.Group className="mt-4 d-flex gap-2">
            <Button
              type="button"
              variant="primary"
              isLoading={loadingsimpan}
              onClick={handleSubmit((data) => handleBeforeSubmit(data, "simpan"))}
            >
              Simpan
            </Button>

            <Button
              type="button"
              variant="primary"
              isLoading={loading}
              onClick={handleSubmit((data) => handleBeforeSubmit(data, "kirim"))}
            >
              Kirim
            </Button>
          </Form.Group>
        </Modal.Footer>
      </Form>

    {/* Modal Konfirmasi */}
<Modal show={showConfirm} onHide={handleConfirmNo} centered>
  <Modal.Header
    closeButton
    style={{ backgroundColor: "#f8d7da", borderBottom: "1px solid #f5c6cb" }}
  >
    <Modal.Title style={{ color: "#721c24", fontWeight: "bold" }}>
      ⚠️ Konfirmasi Penting
    </Modal.Title>
  </Modal.Header>

  <Modal.Body style={{ fontSize: "1rem", color: "#495057" }}>
    Apakah anda yakin ingin{" "}
    <strong>
      {submitType === "kirim" ? "mengirim event" : "menyimpan event"}
    </strong>{" "}
    ini pada jam{" "}
    <span style={{ fontWeight: "bold", color: "#155724" }}>
      {formData?.datetime_status_2}
    </span>
    ?
    <br />
    <small style={{ color: "#6c757d" }}>
      {submitType === "kirim"
        ? "Setelah menekan Ya, event akan langsung dikirim dan tidak dapat dibatalkan."
        : "Setelah menekan Ya, event akan disimpan sebagai draft."}
    </small>

    {/* 🔹 Tampilkan jumlah trafo */}
    {jumlahTrafo > 0 && (
      <div style={{ marginTop: "1rem", color: "#0c5460" }}>
        <hr />
        <strong>Jumlah Trafo yang dikirim:</strong> {jumlahTrafo} unit
      </div>
    )}
  </Modal.Body>

  <Modal.Footer>
    <Button variant="danger" onClick={handleConfirmNo}>
      Tidak
    </Button>
    <Button variant="success" onClick={handleConfirmYes}>
      {submitType === "kirim" ? "Ya, Kirim Sekarang" : "Ya, Simpan Sekarang"}
    </Button>
  </Modal.Footer>
</Modal>

<Modal show={showErrorModal} onHide={handleCloseError} centered>
  <Modal.Header closeButton className="bg-light text-danger">
    <Modal.Title>
      <i className="fa fa-exclamation-circle me-2" />
      ⚠️ Informasi Penting
    </Modal.Title>
  </Modal.Header>
  <Modal.Body className="text-center">
    <p className="fw-bold text-danger mb-0">{errorMessage}</p>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="outline-danger" onClick={handleCloseError}>
      Tutup
    </Button>
  </Modal.Footer>
</Modal>



    </>
  );
}
