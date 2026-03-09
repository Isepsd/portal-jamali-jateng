import React, { useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
// import { useForm, useWatch } from "react-hook-form";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import FiltersForm from "@app/modules/Filters/FilterForm";
// import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
// import SelectAsyncDynamicRefGi from "@app/modules/SelectForm/SelectAsyncDynamicRefGi";
import FilterActionButton from "@app/modules/Filters/FilterActionButtonTele";
import InputDate from "@app/components/Date/InputDate";
import moment from "moment";
// import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
// import { useSelector } from "react-redux";


export default function Filter() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({});

  const validationSchema = Yup.object().shape({
    date: Yup.string()
      .typeError("Tanggal wajib diisi")
      .required("Tanggal wajib diisi"),
    // id_ref_lokasi_gi: Yup.string()
    //   .typeError("Gardu Induk wajib diisi")
    //   .required("Gardu Induk wajib diisi"),
  });

  const [formModel] = useState<any>({
    date: moment().format("YYYY-MM-DD"),
    datum_after: moment().format("YYYY-MM-DD"),
    datum_before: moment().format("YYYY-MM-DD"),
    // id_ref_lokasi_gi: null,
  });

  const { handleSubmit, setValue, setError, 
    // control,
     register, formState } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });

  const { errors }: any = formState || {};
  // const watchRegional = useWatch({ control, name: "id_regional" });
  // const watchPemilik = useWatch({ control, name: "id_pemilik" });
  // const { currentUser } = useSelector((state: any) => state.auth);
  // const [paramParentLokasi, setParamParentLokasi] = useState<boolean>(false)

  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    setLoading(true); // Aktifkan loading segera setelah tombol ditekan

    try {
      if (data?.date) {
        const rawDate = Array.isArray(data.date) ? data.date[0] : data.date;

        if (rawDate && typeof rawDate === "string") {
          const formattedDate = moment(rawDate).format("YYYY-MM-DD");

          data.date = formattedDate;
          data.datum = formattedDate;
          data.datum_after = `${formattedDate} 00:00:00`;
          data.datum_before = `${formattedDate} 23:59:00`;
        }
      }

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
          datum: moment().format("YYYY-MM-DD"),
          date: moment().format("YYYY-MM-DD"),
          datum_after: moment().format("YYYY-MM-DD") + " 00:00:00",
          datum_before: moment().format("YYYY-MM-DD") + " 23:59:00",
          
          // id_ref_lokasi_gi: null,
          // id_parent_lokasi: "ef2846dd-08e8-406d-8cb6-1fb2b5844016",
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
            <Col md={2}>
              <Form.Group className="mb-2">
                <Form.Label>Tanggal</Form.Label>
                <InputDate errors={errors} register={register} />
                <Form.Control.Feedback type="invalid">
                  {errors?.date?.message}
                </Form.Control.Feedback>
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
