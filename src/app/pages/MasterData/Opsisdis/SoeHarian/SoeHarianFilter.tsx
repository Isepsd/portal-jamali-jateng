import React, { useState } from "react";
import { Col, Form, FormControl, InputGroup, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import FilterForm from "@app/modules/Filters/FilterForm";
import FilterActionButton from "@app/modules/Filters/FilterActionButton";
import moment from "moment";
// import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";

export default function UsulanFilter() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
    // datum_after: moment().add(-1, "day").format("YYYY-MM-DD"),
    // datum_before: moment().format("YYYY-MM-DD"),
    // wilayah: ""
  });

  // const status_pekerjaan = [
  //   { label: "DRAFT", value: "DRAFT" },
  //   { label: "USULAN PEKERJAAN", value: "USULAN PEKERJAAN" },
  // ];

  const validationSchema = Yup.object().shape({
    datum_after: Yup.string().nullable(),
    datum_before: Yup.string().nullable(),
    // status: Yup.string().nullable(),
    // status_pekerjaan: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({
    datum_after: moment().add(-3, "day").startOf("day").format("YYYY-MM-DD"),
    datum_before: moment().add(14, "day").endOf("day").format("YYYY-MM-DD"),
    // status: "",
    // status_pekerjaan: "",
  });

  const { handleSubmit, register, setValue, setError, formState, 
    // control 
  } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  // const { errors }: any = formState || {};
  const {}: any = formState || {};

  const onSubmitForm = (data: any) => {
    setDataParams(() => {
      return { ...data };
    });
  };

  return (
    <>
      <FilterForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
          datum_after: moment()
            .add(-3, "day")
            .startOf("day")
            .format("YYYY-MM-DD"),
          datum_before: moment()
            .add(14, "day")
            .endOf("day")
            .format("YYYY-MM-DD"),
          // status: "",
          // status_pekerjaan: "",
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Range Tanggal</Form.Label>
                <InputGroup>
                  <FormControl
                    {...register("datum_after")}
                    type="date"
                    defaultValue={moment(formModel.awal).format("YYYY-MM-DD")}
                  />
                  <InputGroup.Text>
                    <i className="fa-solid fa-arrow-right"></i>
                  </InputGroup.Text>
                  <FormControl
                    {...register("datum_before")}
                    type="date"
                    defaultValue={moment(formModel.akhir).format("YYYY-MM-DD")}
                  />
                </InputGroup>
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
      </FilterForm>
    </>
  );
}
