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
import FilterMonGar from "./FilterMonGar copy";
import Button from "@app/components/Button/Button";
import axios from "axios";
import { getAllByPath, postByPath } from "@app/services/main.service";
import { useDispatch } from "react-redux";
import { notificationTemplate } from "@app/helper/notificationTemplate";
import { addNotification } from "@app/store/notification/notification.action";
// import { useNavigate } from "react-router-dom";
import Treetable from "./Treetable"
import moment from "moment";
import { setCallbackForm } from "@app/store/reducers/ui";
export default function HistoriKalkukasiFormPage({handleClose}:any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingsimpan, setLoadingsimpan] = useState<boolean>(false);
    // const navigate = useNavigate();
  // const [rowSelected, setRowSelected] = useState<any>({});

    const dispatch = useDispatch();
  const source = useMemo(() => axios.CancelToken.source(), []);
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

// Handle sebelum submit → tampilkan modal
  // Modal error
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCloseError = () => {
    setShowErrorModal(false);
    setErrorMessage("");
  };
const handleBeforeSubmit = (data: any, type: "kirim" | "simpan") => {
  // ambil semua children dari induk
  // ambil semua children dari induk
const allChildren = (rowSelectedInduk || []).flatMap(
  (induk: any) => induk.children || []
);

// ambil semua induk
const allInduk = rowSelectedInduk || [];

// gabungkan semua (induk + children + detail manual)
const allSelected = [
  ...allInduk.map((induk: any) => ({
    id_ref_lokasi: induk.induk?.id_ref_lokasi,
    nama_lokasi: induk.induk?.nama_lokasi,
    ssot_number: induk.induk?.ssot_number, // kalau ada
  })),
  ...allChildren,
  ...(rowSelectedDetail || []),
];

// cek apakah ada data sama sekali
if (!allSelected.length) {
  setErrorMessage("Pilih minimal satu Induk atau Detail terlebih dahulu");
  setShowErrorModal(true);
  return;
}

// cek apakah semua ssot_number kosong
const allSsotEmpty =
  allSelected.length > 0 &&
  allSelected.every((item: any) => !item?.ssot_number);

if (allSsotEmpty) {
  setErrorMessage("Trafo GD tidak terdaftar di portal");
  setShowErrorModal(true);
  return;
}

  // kalau valid → lanjut
  setSubmitType(type);
  setFormData(data);
  setShowConfirm(true);
};

  // Jika user pilih "Ya"
  const handleConfirmYes = () => {
    setShowConfirm(false);
    if (submitType === "kirim" && formData) {
      onSubmitForm(formData);
    } else if (submitType === "simpan" && formData) {
      onSubmitFormSimpan(formData);
    }
  };

  // Jika user pilih "Tidak"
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
const findTrafoGD = (nodes: any[]): any[] => {
  if (!Array.isArray(nodes)) return [];
  let result: any[] = [];
  for (const node of nodes) {
    if (node.jenis_lokasi?.toUpperCase() === "TRAFO GD") {
      result.push(node);
    }
    if (node.subRows?.length) {
      result = result.concat(findTrafoGD(node.subRows));
    }
  }
  return result;
};
// State terpisah
// State terpisah untuk induk dan detail
const [rowSelectedInduk, setRowSelectedInduk] = useState<any[]>([]);
console.log ("ada yang kebawa",rowSelectedInduk)
const [rowSelectedDetail, setRowSelectedDetail] = useState<any[]>([]);
console.log("rowdetail",rowSelectedDetail)
// Handler induk (Filter & ambil children TRAFO GD)
const handleSelectedRows = (checkedRows: any[]) => {
  const allowedInduk = ["PENYULANG","GARDU DISTRIBUSI","TRAFO GI","KP","GARDU INDUK"];
  const selectedIndukRows = checkedRows.filter((row) =>
    allowedInduk.includes(row.jenis_lokasi?.toUpperCase())
  );

  const rowSelectedData = selectedIndukRows.map((induk) => ({
    induk: {
      nama_lokasi: induk.nama_lokasi,
      jenis_lokasi: induk.jenis_lokasi,
      id_ref_lokasi: induk.id,
      point_number: induk.point_number,
    },
    children: findTrafoGD(induk.subRows || []).map((child) => ({
      nama_lokasi: child.nama_lokasi,
      jenis_lokasi: child.jenis_lokasi,
      id_ref_lokasi: child.id,
      point_number: child.point_number,
      ssot_number: child.ssot_number,
    }))
  }));

  setRowSelectedInduk(rowSelectedData);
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
  let lastResp: any = null; // untuk simpan resp terakhir

  try {
    if (!rowSelectedInduk?.length && !rowSelectedDetail?.length) {
      throw new Error("Pilih minimal satu induk atau detail terlebih dahulu.");
    }

    for (const indukObj of rowSelectedInduk) {
      const indukRow = indukObj.induk;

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
        console.warn(`Gagal POST induk ${indukRow.nama_lokasi}, mencoba fallback GET`, err);
      }

      if (!finalIdGroupEvent) {
        const existing: any = await getAllByPath(apiInduk, { page: 1, limit: 10, sort_by: "-datum_created" }, source.token);
        if (existing?.results) {
          const matched = existing.results.find((item: any) => item.nama_group_event === indukRow.nama_lokasi);
          finalIdGroupEvent = matched?.id_group_event;
        }
      }

      if (!finalIdGroupEvent) {
        dispatchNotification(`Gagal mendapatkan ID group event untuk ${indukRow.nama_lokasi}`, "danger");
        continue;
      }

      groupEventIds.push(finalIdGroupEvent);

      const detailPayloads = [
        ...(indukObj.children || []).map((child: any) => ({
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

      if (detailPayloads.length > 0) {
        try {
          const resp: any = await postByPath(apiDetail, detailPayloads, source.token);
          lastResp = resp; // simpan resp terakhir
          if (resp?.status === 200 || resp?.status === 201) {
            dispatchNotification(`Sukses menambah detail untuk ${indukRow.nama_lokasi}`, "success");
          } else {
            dispatchNotification(resp?.message || `Gagal menambah detail untuk ${indukRow.nama_lokasi}`, "danger");
          }
        } catch (err: any) {
          dispatchNotification(`Error mengirim detail untuk ${indukRow.nama_lokasi}: ${err.message}`, "danger");
        }
      }
    }

    // === CEK SEMUA GROUP EVENT ===
    for (const id of groupEventIds) {
      try {
        await postByPath(apiCek, { id_group_event: id }, source.token);
        dispatchNotification(`Sukses cek group event ${id}`, "success");
      } catch (err: any) {
        dispatchNotification(`Gagal cek group event ${id}: ${err.message}`, "danger");
      }
    }

    // === SET CALLBACK SEKALI SAJA ===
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
    if (!rowSelectedInduk?.length && !rowSelectedDetail?.length) {
      throw new Error("Pilih minimal satu induk atau detail terlebih dahulu.");
    }

    for (const indukObj of rowSelectedInduk) {
      const indukRow = indukObj.induk;

      // Payload induk
      const indukPayload = {
        nama_group_event: indukRow.nama_lokasi,
        datum_event: data.datetime_status_2,
        event_status: data.event_status,
        status_data: 1,
        sumber_data: "MANUAL",
        kafka_kirim: 3,
        datum_created: moment().format("YYYY-MM-DD HH:mm:ss"),
      };

      let finalIdGroupEvent: any;
      try {
        const indukRes: any = await postByPath(apiInduk, indukPayload, source.token);
        finalIdGroupEvent = indukRes?.result?.id_group_event;
      } catch (err) {
        console.warn(`Gagal POST induk ${indukRow.nama_lokasi}, mencoba fallback GET`, err);
      }

      if (!finalIdGroupEvent) {
        const existing: any = await getAllByPath(apiInduk, { page: 1, limit: 10, sort_by: "-datum_created" }, source.token);
        if (existing?.results) {
          const matched = existing.results.find((item: any) => item.nama_group_event === indukRow.nama_lokasi);
          finalIdGroupEvent = matched?.id_group_event;
        }
      }

      if (!finalIdGroupEvent) {
        dispatchNotification(`Gagal mendapatkan ID group event untuk ${indukRow.nama_lokasi}`, "danger");
        continue; // lanjut ke induk berikutnya
      }

     
      // Payload detail untuk induk ini
          const detailPayloads = [
            ...(indukObj.children || []).map((child: any) => ({
              point_number: child.point_number,
              event_status: data.event_status,
              datetime_status_2: data.datetime_status_2,
              flag_apkt: 0,
              msec_1: 0,
              msec_2: 0,
              color_2: 0,
              kafka_kirim: 3,
              sumber_data: "MANUAL",
              id_group_event: finalIdGroupEvent,
              id_ref_lokasi: child.id_ref_lokasi,
              ssot_number: child.ssot_number,
            })),

            // langsung gabung semua rowSelectedDetail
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
          ];

      // POST detail untuk induk ini
      if (detailPayloads.length > 0) {
        try {
          const resp: any = await postByPath(apiDetail, detailPayloads, source.token);
          if (resp?.status === 200 || resp?.status === 201) {
            dispatchNotification(`Sukses menambah detail untuk ${indukRow.nama_lokasi}`, "success");
            dispatch(setCallbackForm(resp));
          } else {
            dispatchNotification(resp?.message || `Gagal menambah detail untuk ${indukRow.nama_lokasi}`, "danger");
          }
        } catch (err: any) {
          dispatchNotification(`Error mengirim detail untuk ${indukRow.nama_lokasi}: ${err.message}`, "danger");
        }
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
            <FilterMonGar handleSelectedRows={handleSelectedRows} />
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
      Validasi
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
