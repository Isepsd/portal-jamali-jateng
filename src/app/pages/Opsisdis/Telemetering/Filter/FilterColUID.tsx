import React, { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import FiltersForm from "@app/modules/Filters/FilterForm";
// import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
import FilterActionButton from "@app/modules/Filters/FilterActionButton";
import InputDate from "@app/components/Date/InputDate";
import moment from "moment";
// import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";

import { generatingData } from "@app/store/reducers/app";
import { useDispatch } from "react-redux";

interface IFilter {
  // setAdd?: any;
  optionCurrentUser?: any;
  optionJenisLayanan?: any;
  // onFilterChange?: any;
}

export default function Filter({
  // setAdd,
  optionCurrentUser,
  // optionJenisLayanan,
  // onFilterChange,
}: IFilter) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
    date: moment().format("YYYY-MM-DD"),
    // id_ref_lokasi_gi: "ef2846dd-08e8-406d-8cb6-1fb2b5844016",
    // id_parent_lokasi: "ef2846dd-08e8-406d-8cb6-1fb2b5844016",
    id_pusat:
      optionCurrentUser?.level == "PUSAT"
        ? optionCurrentUser?.id_unit_lokasi
        : null,
    id_regional:
      optionCurrentUser?.level == "REGIONAL"
        ? optionCurrentUser?.id_unit_lokasi
        : null,
    id_pemilik:
      optionCurrentUser?.level == "UNIT_INDUK"
        ? optionCurrentUser?.id_unit_lokasi
        : null,
    id_pengelola:
      optionCurrentUser?.level == "UP2D" || optionCurrentUser?.level == "UP3"
        ? optionCurrentUser?.id_unit_lokasi
        : null,
    id_sub_pengelola:
      optionCurrentUser?.level == "ULP"
        ? optionCurrentUser?.id_unit_lokasi
        : null,
  });
  const dispatch = useDispatch();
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
    // id_ref_lokasi_gi: "ef2846dd-08e8-406d-8cb6-1fb2b5844016",
  });

  const { handleSubmit, setValue, setError, control, register, formState } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });

  const watchDate = useWatch({ control, name: "date" });
  const { errors }: any = formState || {};

  // const watchInduk = useWatch({ control, name: "id_ref_lokasi_gi" });
  // const [paramParentLokasi, setParamParentLokasi] = useState<boolean>(false)

  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    setLoading(true); // Aktifkan loading segera setelah tombol ditekan
  
    if (data?.date) {
      const formattedDate = moment(data.date).format("YYYY-MM-DD");
      data.date = formattedDate;
      data.datum = formattedDate; // Pastikan datum sama dengan date yang sudah diformat
    }
  
    setDataParams(() => ({
      ...data,
    }));
  
    // Simulasi proses async jika ada (misalnya fetch API atau Redux dispatch)
    setTimeout(() => {
      setLoading(false); // Matikan loading setelah proses selesai
    }, 1000);
  };

  // useEffect(() => {
  //   // setValue("id_pemilik", null);
  //   dispatch(generatingData(null));
  //   // setAdd(false);
  // }, [watchRegional]);

  // useEffect(() => {
  //   setValue("id_ref_lokasi_gi", null);
  //   dispatch(generatingData(null));
  //   // setAdd(false);
  // }, [watchPemilik, watchPengelola]);

  // useEffect(() => {
  //   dispatch(generatingData(null));
  //   // setAdd(false);
  // }, [watchInduk]);

  useEffect(() => {
    dispatch(generatingData(null));
    // setAdd(false);
  }, [watchDate]);

  return (
    <>
      <FiltersForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
          date: moment().format("YYYY-MM-DD"),
          // id_ref_lokasi_gi: "ef2846dd-08e8-406d-8cb6-1fb2b5844016",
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
