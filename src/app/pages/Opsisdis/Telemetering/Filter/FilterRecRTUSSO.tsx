import React, { useState } from "react";
import { Col, Form, Row, FormControl, InputGroup } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import FiltersForm from "@app/modules/Filters/FilterForm";
import FilterActionButton from "@app/modules/Filters/FilterActionButtonTele";
// import InputDate from "@app/components/Date/InputDate";
import moment from "moment";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStaticDouble";
import SelectAsyncDynamicMultiString from "@app/modules/SelectForm/SelectAsyncDynamicMultiString";


export default function Filter() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
    datum_after: moment().format("YYYY-MM-DD"),
    datum_before: moment().format("YYYY-MM-DD"),
  });

  const validationSchema = Yup.object().shape({
    // date: Yup.string()
    //   .typeError("Tanggal wajib diisi")
    //   .required("Tanggal wajib diisi"),
    datum_after: Yup.string().nullable(),
    datum_before: Yup.string().nullable(),
  });
  const PROTEKSI = [
    // { label: 'Frekuensi', value: '_Freq' },
    { label: 'Va', value: 'Va' },
    { label: 'Vb', value: 'Vb' },
    { label: 'Vc', value: 'Vc' },
    { label: 'Ia', value: 'Ia' },
    { label: 'Ib', value: 'Ib' },
    { label: 'Ic', value: 'Ic' },
    { label: 'BATTERY', value: 'BATTERY' },
  ];

  const [formModel] = useState<any>({
    // date: moment().format("YYYY-MM-DD"),
    datum_after: moment().format("YYYY-MM-DD"),
    datum_before: moment().format("YYYY-MM-DD"),
    no_urut_cell: null,
    pembangkitnya_in: null,
  });

  const { handleSubmit, setValue, setError, 
    control,
     register, formState } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });

  const { errors }: any = formState || {};
  
  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    setLoading(true); // Aktifkan loading segera setelah tombol ditekan

    try {
      // if (data?.date) {
      //   const rawDate = Array.isArray(data.date) ? data.date[0] : data.date;

      //   if (rawDate && typeof rawDate === "string") {
      //     const formattedDate = moment(rawDate).format("YYYY-MM-DD");

      //     data.date = formattedDate;
      //     data.datum = formattedDate;
      //     data.datum_after = `${formattedDate} 00:00:00`;
      //     data.datum_before = `${formattedDate} 23:59:00`;
      //   }
      // }

      setDataParams(() => ({
        ...data,
      }));
    } catch (error) {
      console.error("Submit error:", error);
    } finally {
      setLoading(false); // Matikan loading di akhir
    }
  };

  return (
    <>
      <FiltersForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
          // datum: moment().format("YYYY-MM-DD"),
          // date: moment().format("YYYY-MM-DD"),
          datum_after: moment().format("YYYY-MM-DD") + " 00:00:00",
          datum_before: moment().format("YYYY-MM-DD") + " 23:59:00",
          no_urut_cell:null,
          pembangkitnya_in:null,
          }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
            {/* <Col md={2}>
              <Form.Group className="mb-2">
                <Form.Label>Tanggal</Form.Label>
                <InputDate errors={errors} register={register} />
                <Form.Control.Feedback type="invalid">
                  {errors?.date?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col> */}
            <Col md={4}>
            <Form.Group>
              <Form.Label>Range Tanggal</Form.Label>
              <InputGroup>
                <FormControl
                  {...register("datum_after")}
                  type="date"
                  defaultValue={moment(formModel.datum_after).format("YYYY-MM-DD 00:00:00")}
                  // max={moment().format('YYYY-MM-DD')}
                />
                <InputGroup.Text>
                  <i className="fa-solid fa-arrow-right"></i>
                </InputGroup.Text>
                <FormControl
                  {...register("datum_before")}
                  // type="datetime-local"
                  type="date"
                  defaultValue={moment(formModel.datum_before).format("YYYY-MM-DD 23:59:00")}
                 />
              </InputGroup>
            </Form.Group>
          </Col>
            <Col md={2}>
              <Form.Group className='mb-3'>
                <Form.Label>Jenis</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName="no_urut_cell"
                  placeholder="All"
                  options={PROTEKSI}
                  isClearable={true}
                  isMulti={true}           // INI YANG AKTIFIN MULTI SELECT
                />
              </Form.Group>
            </Col>

            <Col md={2}>
            <Form.Group className='mb-3'>
              <Form.Label>Station</Form.Label>
              <SelectAsyncDynamicMultiString
                  fieldName="pembangkitnya_in"
                  // fieldNameParent="id_uid"
                  control={control}
                  errors={errors}
                  labelField={"name"}
                  valueField={"name"}
                  isMulti ={true}
                  // pathServiceName={"master.fasop.stationpoint"}
                  pathServiceName={"opsisdis.pengukuran_beban.pltd_pulau_panjang_station"}
                  // watchParent={selectedPenyulangId}
                  queryParams={{
                    name_in : 'REC_,SSO_'
                    }}
                  setValue={setValue}
                />
              </Form.Group>
            </Col>

            <Col md={2} className="mt-2">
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
