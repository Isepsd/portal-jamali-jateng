import React, { useState,useEffect } from "react";
import { Col, Form, Row, Modal } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import FilterForm from "@app/modules/Filters/FilterForm";
import moment from "moment";
import { Button } from "@app/components";
import axios from "axios";
import { API_PATH } from "@app/services/_path.service";
import { postByPath } from "@app/services/main.service";
import { generateWhatsappText } from "./generateWhatsappText";

export default function FilterCopyWaHarian(
  { selectedDate }: { 
  selectedDate?: string }
) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({});
  const [waText, setWaText] = useState<string>("");
  const [showModal, setShowModal] = useState(false);

  const validationSchema = Yup.object().shape({
    tanggal: Yup.string().required("Tanggal wajib diisi"),
  });

  // const defaultDate = moment().format("YYYY-MM-DD");
  const defaultDate = selectedDate || moment().format("YYYY-MM-DD"); // Prioritas dari parent

  const [formModel] = useState<any>({
    tanggal: defaultDate,
  });
  const { handleSubmit,
    //  register, 
     setValue, setError } = useForm({
    resolver: yupResolver(validationSchema),
    // defaultValues: { tanggal: defaultDate },
    defaultValues: formModel,
  });

  useEffect(() => {
    if (selectedDate) {
      setValue("tanggal", selectedDate);
    }
  }, [selectedDate, setValue]);

  // const onSubmitForm = (data: any) => {
  //   setLoading(true);
  //   try {
  //     const params = {
  //       tanggal: data.tanggal || moment().format("YYYY-MM-DD")
  //     };
  //     setDataParams(params);
  //     onFilterChange(params);
  //   } catch (error) {
  //     console.error("Submit error:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const onSubmitForm = async (data: any) => {
    const source = axios.CancelToken.source();

    try {
      setLoading(true);
      // Ambil tanggal yang user lihat di form (hari ini atau yang dipilih)
      const tanggalForm = data.tanggal;

      // Ubah jadi H-1 (kemarin) → ini yang dikirim ke backend
      // const tanggalUntukKirim = moment(tanggalForm).subtract(1, 'days').format("YYYY-MM-DD");

      // Kirim H-1, tapi user tetap lihat tanggal hari ini di form
      const params = {
        tanggal: tanggalForm
      };
      const res: any = await postByPath(
        API_PATH().opsisdis.laporan_beban.copy_whatsapp.log_copy_wa_gangguan,
        params,
        source.token
      );

      console.log("📌 FULL RESPONSE:", res);

      const payload = res; // ✅ karena response langsung object
      console.log("📌 PAYLOAD dipakai:", payload);

      const text = generateWhatsappText(payload
        // , data.tanggal
      );
      console.log("📌 HASIL generateWhatsappText:", text);

      setWaText(text);
      setShowModal(true);

      setDataParams(data);
      // onFilterChange(params);

    } catch (err: any) {
      if (axios.isCancel(err)) {
        console.log("⛔ Request dibatalkan");
      } else {
        console.error("❌ ERROR submit:", err);
        alert("❌ Gagal memuat data Copy WhatsApp");
      }
    } finally {
      setLoading(false);
    }
  };

    const handleCopy = () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(waText)
        .then(() => alert("✅ Teks berhasil dicopy!"))
        .catch(err => console.error("❌ Clipboard gagal:", err));
    } else {
      // fallback
      const textArea = document.createElement("textarea");
      textArea.value = waText;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      alert("✅ Teks berhasil dicopy!");
    }
  };

  return (
    <>
      <FilterForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{ tanggal: defaultDate }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
            {/* <Col md={6}>
              <Form.Group>
                <Form.Label>Pilih Tanggal</Form.Label>
                <FormControl {...register("tanggal")} type="date" />
              </Form.Group>
            </Col> */}

            <Col md={6} className="mt-4">
              <Button
                type="submit"
                variant="primary"
                isLoading={loading}
                className="me-1 mt-2"
              >
                <i className="fa-brands fa-whatsapp me-1"></i> Generate Whatsapp
              </Button>
            </Col>
          </Row>
        </Form>
      </FilterForm>

      {/* ✅ MODAL PREVIEW */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Preview Copy Message WhatsApp Rekap RCT, FTR  & Efektifitas SCADA </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <pre style={{ whiteSpace: "pre-wrap" }}>{waText}</pre>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Tutup
          </Button>
          <Button variant="success" onClick={handleCopy}>
            Copy ke Clipboard
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
