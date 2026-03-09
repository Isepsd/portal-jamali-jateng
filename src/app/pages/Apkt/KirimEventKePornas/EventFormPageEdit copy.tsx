import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

// import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormDataPornas';
import { IFasopNoWOField } from '@app/interface/jaringan-kirim-event.interface';
// import EventFormPageEdit from "./EventFormPageEditDetail";
import { API_PATH } from '@app/services/_path.service';
import moment from 'moment';
// import Button from '@app/components/Button/Button';

export default function WoDraftingForm({ event_status,dataSelected ,dataSelectedDatum}: any) {
  // const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  // const [dataParamsDetail, setDataParamsDetail] = useState<any>();

  const validationSchema = Yup.object().shape({
    id_group_event: Yup.string().nullable(),
  });

  const formModel = { id_group_event: '' };

  const { handleSubmit, setValue, setError } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });

  const [rowSelectedDetail, setRowSelectedDetail] = useState<any[]>([]);

  // const searchParams = new URLSearchParams(window.location.search);
  // const id = searchParams.get('id');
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

const onSubmitForm = () => {
  if (!rowSelectedDetail?.length) {
    throw new Error("Pilih minimal satu induk atau detail terlebih dahulu.");
  }

  // Payload untuk endpoint 'kirim_event'
  const payloadKirimEvent = {
    id_group_event: dataSelected,
    created_user: null,
    id_user_entri: null,
  };

  // Payload untuk endpoint 'detail' → pastikan ini array murni
// Hanya map, tanpa spread dan pastikan langsung array
const allDetailPayloads = rowSelectedDetail.map((child: any) => ({
  id_ref_lokasi: child.id_ref_lokasi,
  ssot_number: child.ssot_number,
  flag_apkt: 0,
  msec_1: 0,
  msec_2: 0,
  color_2: 0,
  id_group_event: dataSelected,
  event_status:event_status,
  datetime_status_2:dataSelectedDatum,
  kafka_mulai_kirim_datum:moment().format("YYYY-MM-DD HH:mm:ss"),
  kafka_kirim: 4,
  sumber_data: "MANUAL",
}));

setDataParams({ payloadKirimEvent}); 
// setDataParamsDetail(allDetailPayloads); 

  // Simpan ke state untuk masing-masing FormData
[]
};




  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams?.payloadKirimEvent}
        fields={IFasopNoWOField}
        path={API_PATH().apkt.event_kirim_pornas_kirim_event}
        customLabel="hide"
        isModal={true}
        // onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)} className="px-4 py-3">
          <p className="text-center mb-4 fs-5 fw-bold text-primary">
            Apakah Anda yakin ingin Kirim Ke Pornas?
          </p>

          {/* <Modal.Footer className="d-flex justify-content-center">
            <Button type="submit" variant="primary" isLoading={loading}>
              Kirim
            </Button>
            <ButtonCancel type="modal" variant="danger" />
          </Modal.Footer> */}
        </Form>
      </FormData>

      {/* <EventFormPageEdit handleSelectedRowsDetail={handleSelectedRowsDetail} dataSelectedDatum={dataSelectedDatum} dataParamsDetail={dataParamsDetail} onSubmitForm={onSubmitForm} dataSelected={dataSelected} /> */}
    </>
  );
}
