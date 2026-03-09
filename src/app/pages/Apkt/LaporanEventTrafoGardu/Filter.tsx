import React, { useState } from "react";
import { Col, Form, FormControl, InputGroup, Row } from "react-bootstrap";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

import FiltersForm from "@app/modules/Filters/FilterFormMontor";
import FilterActionButton from "@app/modules/Filters/FilterActionButton";
// import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
import moment from "moment";

// export default function Filter({onFilterChange}:any) {
export default function Filter() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
    // datum_status_2_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    // datum_status_2_before: moment().format("YYYY-MM-DD"),
  });
  // const [optionsTimes, setOptionsTimes] = useState<any>([]);
  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    datum_waktu_akhir_after: Yup.string()
      .required("Tanggal mulai wajib diisi")
      .test("valid-date", "Format tanggal tidak valid", (value) =>
        moment(value, "YYYY-MM-DD", true).isValid()
      ),
    datum_waktu_akhir_before: Yup.string()
      .required("Tanggal akhir wajib diisi")
      .test("valid-date", "Format tanggal tidak valid", (value) =>
        moment(value, "YYYY-MM-DD", true).isValid()
      )
      .test("max-31-days", "Maks. filter 1 bulan / 31 Hari", function (value) {
        const { datum_waktu_akhir_after } = this.parent;
        if (!datum_waktu_akhir_after || !value) return true;

        const start = moment(datum_waktu_akhir_after);
        const end = moment(value);
        return end.diff(start, "days") <= 30;
      }),
  });

  const [formModel] = useState<any>({
    datum_waktu_akhir_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    datum_waktu_akhir_before: moment().format("YYYY-MM-DD"),
  });

  const {
    handleSubmit,
    setValue,
    setError,
    register,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  // const { errors }: any = formState || {};

  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    setDataParams(() => {
      return { ...data };
    });
    // onFilterChange (data)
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
          datum_waktu_akhir_after: moment()
            .subtract(1, "day")
            .format("YYYY-MM-DD"),
          datum_waktu_akhir_before: moment().format("YYYY-MM-DD"),
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className="align-items-end">
            {/* Input Range Tanggal */}
            <Col md={3}>
              <Form.Group>
                <Form.Label>Range Tanggal</Form.Label>
                <InputGroup>
                  <FormControl
                    {...register("datum_waktu_akhir_after")}
                    type="date"
                  />
                  <InputGroup.Text>
                    <i className="fa-solid fa-arrow-right"></i>
                  </InputGroup.Text>
                  <FormControl
                    {...register("datum_waktu_akhir_before")}
                    type="date"
                  />
                </InputGroup>
                <div style={{ position: "relative" }}>
                  {errors.datum_waktu_akhir_before && (
                    <small
                      className="text-danger"
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        fontSize: "12px",
                      }}
                    >
                      {errors.datum_waktu_akhir_before.message?.toString()}
                    </small>
                  )}
                </div>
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
          <Row></Row>
        </Form>
      </FiltersForm>
    </>
  );
}
