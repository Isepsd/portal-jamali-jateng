import React, { useMemo, useState } from 'react';
import { Form, Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import moment from 'moment';
import Button from '@app/components/Button/Button';
import Treetable from './Treetable';
import { postByPath } from '@app/services/main.service';
import axios from 'axios';
import { useDispatch } from "react-redux";
import EventKirimPornasDetailOnTableDetailForm from "./EventKirimPornasDetailOnTableDetailForm"
import { notificationTemplate } from "@app/helper/notificationTemplate";
import { addNotification } from "@app/store/notification/notification.action";
import { setCallbackForm } from '@app/store/reducers/ui';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import InputDateNew from "@app/components/Date/InputDateNewnopmam";
import { get } from 'lodash';
export default function EventFormPageEdit({ event_status, dataSelected, dataSelectedDatum, handleClose }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [showConfirm, setShowConfirm] = useState<boolean>(false); // modal konfirmasi
  const [formData, setFormData] = useState<any>(null); // simpan data sebelum submit
  const [dataSelectedDetail, setDataSelectedDetail] = useState<any>(null);
  // console.log(dataSelectedDetail)
  const source = useMemo(() => axios.CancelToken.source(), []);
  const dispatch = useDispatch();
  const handleSelectedRows = (rows: any[]) => {
    if (!rows || rows.length === 0) {
      setDataSelectedDetail([]);
      return;
    }

    // Ambil semua id unik
    const selectedIds = rows.map((item) => get(item, "id", null)).filter(Boolean);

    setDataSelectedDetail(selectedIds);
  };
  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = "", type: string = "") => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  const validationSchema = Yup.object().shape({
    id_group_event: Yup.string().nullable(),
    datum_event: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({
    id_group_event: '',
    datum_event: dataSelectedDatum
  });

  const { formState, register, handleSubmit } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};

  const [rowSelectedDetail, setRowSelectedDetail] = useState<any[]>([]);

  const handleSelectedRowsDetail = (checkedRows: any[]) => {
    if (!checkedRows || !Array.isArray(checkedRows)) return;

    const selectedDetailRows = checkedRows
      .flatMap((row) => row.subRows || [])
      .filter((subrow) => subrow.level === 1)
      .map((detail) => ({
        nama_trafo: detail.nama_lokasi,
        id_ref_lokasi: detail.id_ref_lokasi,
        ssot_number: detail.ssot_number,
      }));

    setRowSelectedDetail(selectedDetailRows);
  };

  // tampilkan modal konfirmasi sebelum submit
  const handleOpenConfirm = (data: any) => {
    setFormData(data);
    setShowConfirm(true);
  };

  const handleConfirmYes = async () => {
    setShowConfirm(false);
    if (!formData) return;
    setLoading(true);

    try {
      const payloadKirimEvent = {
        id_group_event: dataSelected,
        datum_event: formData.datum_event,
        id_detail:dataSelectedDetail
      };

      const allDetailPayloads = rowSelectedDetail.map((child: any) => ({
        id_ref_lokasi: child.id_ref_lokasi,
        ssot_number: child.ssot_number,
        flag_apkt: 0,
        msec_1: 0,
        msec_2: 0,
        color_2: 0,
        id_group_event: dataSelected,
        event_status: event_status,
        datetime_status_2: formData.datum_event,
        kafka_mulai_kirim_datum: moment().format("YYYY-MM-DD HH:mm:ss"),
        kafka_kirim: 4,
        sumber_data: "MANUAL",
      }));

      if (allDetailPayloads.length > 0) {
        const respDetail: any = await postByPath(
          API_PATH().apkt.event_kirim_pornas_detail,
          allDetailPayloads,
          source.token
        );
        dispatchNotification("Sukses menambah semua detail!", "success");
        dispatch(setCallbackForm(respDetail));
      }

      const respKirim: any = await postByPath(
        API_PATH().apkt.event_kirim_pornas_kirim_event,
        payloadKirimEvent,
        source.token
      );

      dispatchNotification("Sukses kirim event!", "success");
      dispatch(setCallbackForm(respKirim));

    } catch (err: any) {
      dispatchNotification("Gagal kirim: " + err.message, "danger");
    } finally {
      setLoading(false);
      handleClose();
    }
  };

  const handleConfirmNo = () => {
    setShowConfirm(false);
  };

  return (
    <>
      <Form noValidate onSubmit={handleSubmit(handleOpenConfirm)} className="px-4 py-3">
        <p className="text-center mb-4 fs-5 fw-bold text-primary">
          Apakah Anda yakin ingin Kirim Ke Pornas?
        </p>
        <Form.Group className="mt-3 d-flex align-items-center">
          <Form.Label className="mb-0" style={{ minWidth: "80px" }}>
            Tanggal Event <RequiredInfo />
          </Form.Label>

          <InputDateNew
            errors={errors}
            register={register}
            type="datetime-local"
            fieldName="datum_event"
            step={1}
          />
        </Form.Group>
        <br/>
                 <br/>
                 <div className="mt-4">
                   <strong>ℹ️ Silahkan Pilih Trafo GD</strong> yang akan di kirim.
                 <EventKirimPornasDetailOnTableDetailForm
                   id={dataSelected}
                   handleSelectedRows={handleSelectedRows}
                   dataSelectedDetail={dataSelectedDetail}
                 />
               </div>
                 <br/>
                 <br/>
        <Treetable
          eventDatetime={dataSelectedDatum}
          onCheckedRows={handleSelectedRowsDetail}
        />

        <Modal.Footer className="d-flex justify-content-center">
          <Button type="submit" variant="primary" isLoading={loading}>
            Kirim
          </Button>
          <ButtonCancel type="modal" variant="danger" onClick={handleClose}/>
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
          Apakah anda yakin ingin <strong>mengirim event</strong> ini pada jam{" "}
          <span style={{ fontWeight: "bold", color: "#155724" }}>
            {formData?.datum_event}
          </span>
          ?
          <br />
          <small style={{ color: "#6c757d" }}>
            Setelah menekan Ya, event akan langsung dikirim dan tidak dapat dibatalkan.
          </small>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="danger"
            onClick={handleConfirmNo}
            // style={{ fontWeight: "bold" }}
          >
            Tidak
          </Button>
          <Button
            variant="success"
            onClick={handleConfirmYes}
            // style={{ fontWeight: "bold" }}
          >
            Ya, Kirim Sekarang
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
