import React, { useState } from "react";
import { Col, Form, FormControl, InputGroup, Row } from "react-bootstrap";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

import FiltersForm from "@app/modules/Filters/FilterFormMontor";
import FilterActionButton from "@app/modules/Filters/FilterActionButton";
// import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
import moment from "moment";
// import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
// import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicDuplicate";

// export default function Filter({onFilterChange}:any) {
export default function FilterMonGar({onFilter}:any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
    // datum_status_2_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    // datum_status_2_before: moment().format("YYYY-MM-DD"),
  });
  // console.log("sakitu",nama_group_event)
  const duration = [
    // { label: 'Semua', value: '' },
    // { label: "UP", value: "UP" },
    // { label: "DOWN", value: "DOWN" },
    { label: "PADAM", value: "DOWN" },
    { label: "NYALA", value: "UP" },
 
  ];
  const durationselect = [
    { label: "BERHASIL TERKIRIM", value: "1" },
    // { label: "SEDANG KIRIM", value: "UP" },
    { label: "BELUM DIKIRIM", value: "0" },
    { label: "TIDAK KIRIM", value: "3" },
    { label: "GAGAL KIRIM", value: "2" },
 
  ];
  const sumber_data = [
    // { label: 'Semua', value: '' },
    // { label: "UP", value: "UP" },
    // { label: "DOWN", value: "DOWN" },
    { label: "SCADA", value: "SCADA" },
    { label: "MANUAL", value: "MANUAL" },
 
  ];
  // const [optionsTimes, setOptionsTimes] = useState<any>([]);
  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    datum_waktu_event_after: Yup.string().typeError("Data wajib diisi").nullable(),
    datum_waktu_event_before: Yup.string()
      .typeError("Data wajib diisi")
      .nullable(),

  });

  const [formModel] = useState<any>({
    datum_waktu_event_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    datum_waktu_event_before: moment().format("YYYY-MM-DD"),
      nama_group_event:"",
          event_status:"",
          sumber_data:"",
          kafka_kirim:""
  });

  const { handleSubmit, setValue, setError,formState,control,register } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};

  /** SUBMIT FORM HANDLING */
const onSubmitForm = (data: any) => {
  const payload = {
    ...data,
    datum_waktu_akhir_after: data.datum_waktu_event_after,
    datum_waktu_akhir_before: data.datum_waktu_event_before,
  };
  onFilter(payload);
  setDataParams(payload);
  // onFilter(payload);
};



  // const watchDate2Before = useWatch({ control, name: 'date_before' });
  // const watchDate2After = useWatch({ control, name: "day_after" });

  return (
    <>
      <FiltersForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
          datum_waktu_event_after: moment()
            .subtract(1, "day")
            .format("YYYY-MM-DD"),
          datum_waktu_event_before: moment().format("YYYY-MM-DD"),
          datum_waktu_akhir_after: moment()
            .subtract(1, "day")
            .format("YYYY-MM-DD"),
          datum_waktu_akhir_before: moment().format("YYYY-MM-DD"),
          // datetime_status_1: moment()
          //   .subtract(1, "day")
          //   .format("YYYY-MM-DD"),
          // datetime_status_2: moment().format("YYYY-MM-DD"),
          nama_group_event:"",
          event_status:"",
          sumber_data:"",
          kafka_kirim:""
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
         <Row className="align-items-end">
            {/* Input Range Tanggal */}
            <Col md={3}>
                       <Form.Group >
                <Form.Label>Range Tanggal</Form.Label>
                <InputGroup>
                  <FormControl
                    {...register("datum_waktu_event_after")}
                    type="date"
                  />
                  <InputGroup.Text>
                    <i className="fa-solid fa-arrow-right"></i>
                  </InputGroup.Text>
                  <FormControl
                    {...register("datum_waktu_event_before")}
                    type="date"
                  />
                </InputGroup>
              </Form.Group>
            </Col>

            {/* Lokasi (B1) */}
            <Col md={3}>
              <Form.Group className='mt-3' controlId='nama_group_event'>
                                            <Form.Label>
                                              Nama Group Event
                                            </Form.Label>
                                            <Form.Control
                                              {...register('nama_group_event')}
                                              isInvalid={errors.nama_group_event}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                              {errors?.nama_group_event?.message}
                                            </Form.Control.Feedback>
                                          </Form.Group>
            </Col>
      {/* <Col md={2} >
              <Form.Group >
                <Form.Label>Nama Group Event</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={'nama_group_event'}
                  isClearable={true}
                  placeholder="--Pilih Nama Group--"
                  options={nama_group_event}
                ></SelectFormStatic>
              </Form.Group>
            </Col> */}
      <Col md={2} >
              <Form.Group >
                <Form.Label>Status Event</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={'event_status'}
                  isClearable={true}
                  placeholder="Pilih Status Event"
                  options={duration}
                ></SelectFormStatic>
              </Form.Group>
            </Col>
      <Col md={2} >
              <Form.Group >
                <Form.Label>Status Kirim</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={'kafka_kirim'}
                  isClearable={true}
                  placeholder="Pilih Status Kirim"
                  options={durationselect}
                ></SelectFormStatic>
              </Form.Group>
            </Col>
      <Col md={2} >
              <Form.Group >
                <Form.Label>Sumber Data</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={'sumber_data'}
                  isClearable={true}
                  placeholder="Pilih Sumber Data"
                  options={sumber_data}
                ></SelectFormStatic>
              </Form.Group>
            </Col>

            {/* Tombol Filter */}
            <Col md="auto" className="align-self-end">
              <FilterActionButton
                className="justify-content-start"
                loading={loading}
              />
            </Col>
          </Row>

   
        </Form>
      </FiltersForm>
    </>
  );
}
