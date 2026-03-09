import React, { useEffect, useState } from 'react';
import { Form, Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';
import { IFasopNoWOField } from '@app/interface/jaringan-kirim-event.interface';

import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import InputDateNew from "@app/components/Date/InputDateNewnopmam";
import EventKirimPornasDetailOnTableDetailForm from "./EventKirimPornasDetailOnTableDetailForm"
import { get } from 'lodash';
// import { get } from 'lodash';
export default function EventFormPageEditNyala({ dataSelected, dataSelectedDatum }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const [formData, setFormData] = useState<any>(null);
  const [dataSelectedDetail, setDataSelectedDetail] = useState<any>(null);
  console.log(dataSelectedDetail)
  const validationSchema = Yup.object().shape({
    datum_event: Yup.string().nullable(),
    id_group_event: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({
    id_group_event: '',
    datum_event: dataSelectedDatum,
  });

  const { handleSubmit, setValue, register, formState, setError } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};
const handleSelectedRows = (rows: any[]) => {
  if (!rows || rows.length === 0) {
    setDataSelectedDetail([]);
    return;
  }

  // Ambil semua id unik
  const selectedIds = rows.map((item) => get(item, "id", null)).filter(Boolean);

  setDataSelectedDetail(selectedIds);
};

  // Submit awal → tampilkan modal konfirmasi
  const onSubmitForm = (data: any) => {
    data.id_group_event = dataSelected;
  data.id_detail = dataSelectedDetail;     

    setFormData(data);
    setShowConfirm(true);
  };

  // Konfirmasi "Ya" → kirim data ke FormData
  const handleConfirmYes = () => {
    setDataParams(formData);
    setShowConfirm(false);
  };

  const handleConfirmNo = () => {
    setShowConfirm(false);
  };

  useEffect(() => {
    if (dataSelectedDatum) {
      setValue('datum_event', dataSelectedDatum);
    }
  }, [dataSelectedDatum, setValue]);

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={IFasopNoWOField}
        path={API_PATH().apkt.event_kirim_pornas_kirim_event}
        customLabel="hide"
        isModal={true}
        onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)} className="px-4 py-3">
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
          <Modal.Footer className="d-flex justify-content-center">
            <Button type="submit" variant="primary" isLoading={loading}>
              Kirim
            </Button>
            <ButtonCancel type="modal" variant="danger" />
          </Modal.Footer>
        </Form>
      </FormData>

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
