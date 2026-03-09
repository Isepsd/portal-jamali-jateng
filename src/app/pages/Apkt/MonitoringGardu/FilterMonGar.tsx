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
export default function FilterMonGar({ onFilter }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
    // datum_status_2_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    // datum_status_2_before: moment().format("YYYY-MM-DD"),
  });
  // const [optionsTimes, setOptionsTimes] = useState<any>([]);
  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    datum_status_2_after: Yup.string().typeError("Data wajib diisi").nullable(),
    datum_status_2_before: Yup.string()
      .typeError("Data wajib diisi")
      .nullable(),
  });

  const [formModel] = useState<any>({
    datum_status_2_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    datum_status_2_before: moment().format("YYYY-MM-DD"),
  });

  const { handleSubmit, setValue, setError, register } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  // const { errors }: any = formState || {};

  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    setDataParams(() => {
      return { ...data };
    });
    onFilter(data);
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
          datum_status_2_after: moment()
            .subtract(1, "day")
            .format("YYYY-MM-DD"),
          datum_status_2_before: moment().format("YYYY-MM-DD"),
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
                    {...register("datum_status_2_after")}
                    type="date"
                  />
                  <InputGroup.Text>
                    <i className="fa-solid fa-arrow-right"></i>
                  </InputGroup.Text>
                  <FormControl
                    {...register("datum_status_2_before")}
                    type="date"
                  />
                </InputGroup>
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
