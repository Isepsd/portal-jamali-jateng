import React, { useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import FiltersForm from "@app/modules/Filters/FilterForm";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
import SelectAsyncDynamicRefGi from "@app/modules/SelectForm/SelectAsyncDynamicRefGi";
import FilterActionButton from "@app/modules/Filters/FilterActionButtonTele";
import InputDate from "@app/components/Date/InputDate";
import moment from "moment";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";

// import { generatingData } from "@app/store/reducers/app";
import { useSelector } from "react-redux";

interface IFilter {
  setAdd?: any;
  optionCurrentUser?: any;
  optionJenisLayanan?: any;
  // onFilterChange?: any;
  id_parent_lokasi?: any;
}

export default function Filter({
  // setAdd,
  optionCurrentUser,
  // optionJenisLayanan,
  id_parent_lokasi,
}: // onFilterChange,
IFilter) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
    // date: moment().format("YYYY-MM-DD"),
    // datum_after: moment().format("YYYY-MM-DD") + " 00:00:00",
    // datum_before: moment().format("YYYY-MM-DD") + " 23:59:00",
    // id_parent_lokasi:id_parent_lokasi?.id_roles,
    // id_pusat:
    //   optionCurrentUser?.level == "PUSAT"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : null,
    // id_regional:
    //   optionCurrentUser?.level == "REGIONAL"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : null,
    // id_pemilik:
    //   optionCurrentUser?.level == "UNIT_INDUK"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : null,
    // id_pengelola:
    //   optionCurrentUser?.level == "UP2D" || optionCurrentUser?.level == "UP3"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : null,
    // id_sub_pengelola:
    //   optionCurrentUser?.level == "ULP"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : null,
  });
  // const dispatch = useDispatch();
  const validationSchema = Yup.object().shape({
    date: Yup.string()
      .typeError("Tanggal wajib diisi")
      .required("Tanggal wajib diisi"),
    id_regional:
      optionCurrentUser?.level == "PUSAT"
        ? Yup.string()
            .typeError("Regional wajib diisi")
            .required("Regional wajib diisi")
        : Yup.string().nullable(),
    id_pemilik:
      optionCurrentUser?.level == "PUSAT" &&
      optionCurrentUser?.level == "REGIONAL"
        ? Yup.string()
            .typeError("Unit Induk wajib diisi")
            .required("Unit Induk wajib diisi")
        : Yup.string().nullable(),
    id_pengelola: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({
    date: moment().format("YYYY-MM-DD"),
    datum_after: moment().format("YYYY-MM-DD") + " 00:00:00",
    datum_before: moment().format("YYYY-MM-DD") + " 23:59:00",
    id_parent_lokasi: id_parent_lokasi,
    id_pemilik: null,
  });

  const { handleSubmit, setValue, setError, control, register, formState } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });

  // const watchDate = useWatch({ control, name: "date" });
  const { errors }: any = formState || {};
  const watchRegional = useWatch({ control, name: "id_regional" });
  const watchPemilik = useWatch({ control, name: "id_pemilik" });
  // const watchPengelola = useWatch({ control, name: "id_pengelola" });
  // const watchInduk = useWatch({ control, name: "id_parent_lokasi" });
  // const [paramParentLokasi, setParamParentLokasi] = useState<boolean>(false)
  const { currentUser } = useSelector((state: any) => state.auth);
  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    // setLoading(true); // Aktifkan loading segera setelah tombol ditekan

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
  };
const singleGi = React.useMemo(() => {
  if (!id_parent_lokasi) return null;

  if (typeof id_parent_lokasi === 'string') {
    return id_parent_lokasi.split(',')[0]; // ambil 1 saja
  }

  return id_parent_lokasi;
}, [id_parent_lokasi]);

  return (
    <>
      <FiltersForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
          date: moment().format("YYYY-MM-DD"),
          datum_after: moment().format("YYYY-MM-DD") + " 00:00:00",
          datum_before: moment().format("YYYY-MM-DD") + " 23:59:00",
          id_parent_lokasi: singleGi,
          id_pemilik: null,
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
            {optionCurrentUser?.level == "PUSAT" && (
              <Col md={3}>
                <Form.Group className="mb-2">
                  <Form.Label>Regional</Form.Label>
                  <SelectAsyncDynamic
                    fieldName="id_regional"
                    pathServiceName="master.jaringan.ref_lokasi"
                    labelField="nama_lokasi"
                    valueField="id_ref_lokasi"
                    placeholder="SEMUA"
                    isClearable={false}
                    errors={errors}
                    control={control}
                    // defaultValue={false}
                    // watchParent={watchRegional}
                    queryParams={{
                      page: -1,
                      limit: -1,
                      sort_by: "nama_lokasi",
                      load: "REGIONAL",
                      id_ref_jenis_lokasi: (JENIS_LOKASI() as any)["regional"],
                      // level: optionCurrentUser?.level,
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
                        optionCurrentUser?.level == "UP2D" ||
                        optionCurrentUser?.level == "UP3"
                          ? optionCurrentUser?.id_unit_lokasi
                          : null,
                      id_sub_pengelola:
                        optionCurrentUser?.level == "ULP"
                          ? optionCurrentUser?.id_unit_lokasi
                          : null,
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors?.id_regional?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            )}
            {(optionCurrentUser?.level == "PUSAT" ||
              optionCurrentUser?.level == "REGIONAL") && (
              <Col md={3}>
                <Form.Group className="mb-2">
                  <Form.Label>Unit Induk</Form.Label>

                  <SelectAsyncDynamic
                    fieldName="id_pemilik"
                    pathServiceName="master.jaringan.ref_lokasi"
                    labelField="nama_lokasi"
                    valueField="id_ref_lokasi"
                    placeholder="SEMUA"
                    isClearable={true}
                    errors={errors}
                    control={control}
                    // defaultValue={false}
                    watchParent={
                      optionCurrentUser?.level == "PUSAT" ||
                      optionCurrentUser?.level == "REGIONAL"
                        ? watchRegional
                        : false
                    }
                    queryParams={{
                      page: -1,
                      limit: -1,
                      sort_by: "nama_lokasi",
                      load: "UNIT INDUK",
                      id_ref_jenis_lokasi:
                        optionCurrentUser?.level == "PUSAT" ||
                        optionCurrentUser?.level == "REGIONAL"
                          ? (JENIS_LOKASI() as any)["uid"]
                          : (JENIS_LOKASI() as any)["kosong"],
                      // level: optionCurrentUser?.level,
                      id_pusat:
                        optionCurrentUser?.level == "PUSAT"
                          ? optionCurrentUser?.id_unit_lokasi
                          : null,
                      id_regional:
                        optionCurrentUser?.level == "REGIONAL"
                          ? optionCurrentUser?.id_unit_lokasi
                          : watchRegional,
                      id_pemilik:
                        optionCurrentUser?.level == "UNIT_INDUK"
                          ? optionCurrentUser?.id_unit_lokasi
                          : null,
                      id_pengelola:
                        optionCurrentUser?.level == "UP2D" ||
                        optionCurrentUser?.level == "UP3"
                          ? optionCurrentUser?.id_unit_lokasi
                          : null,
                      id_sub_pengelola:
                        optionCurrentUser?.level == "ULP"
                          ? optionCurrentUser?.id_unit_lokasi
                          : null,
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors?.id_pemilik?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            )}

            {(optionCurrentUser?.level == "PUSAT" ||
              optionCurrentUser?.level == "REGIONAL" ||
              optionCurrentUser?.level == "UNIT_INDUK" ||
              optionCurrentUser?.level == "UP2D" ||
              optionCurrentUser?.level == "UP3" ||
              optionCurrentUser?.level == "ULP") && (
              <Col md={3}>
                <Form.Group className="mb-2">
                  <Form.Label>Gardu Induk</Form.Label>
                  <SelectAsyncDynamicRefGi
                    fieldName="id_parent_lokasi"
                    id_ref_lokasi_gi={id_parent_lokasi}
                    pathServiceName="master.jaringan.ref_lokasi"
                    labelField="nama_lokasi"
                    valueField="id_ref_lokasi"
                    placeholder="SEMUA"
                    // defaultValue="defaultValue"
                    isClearable={false}
                    errors={errors}
                    control={control}
                    watchParent={
                      optionCurrentUser?.level == "PUSAT" ||
                      optionCurrentUser?.level == "REGIONAL" ||
                      optionCurrentUser?.level == "UNIT_INDUK" ||
                      optionCurrentUser?.level == "UP2D" ||
                      optionCurrentUser?.level == "UP3" ||
                      optionCurrentUser?.level == "ULP"
                        ? watchPemilik
                        : false
                    }
                    queryParams={{
                      page: 1,
                      limit: 10,
                      ...(!(
                        currentUser?.roleId ===
                          "1b4aa951-e537-483a-9b03-715f4062111e" ||
                        currentUser?.roleId ===
                          "d62918b6-13b9-429b-a48b-bfebd3f28c4f" ||
                        currentUser?.roleId ===
                          "080eac59-0928-4786-be80-4509c3927afe"
                      ) && id_parent_lokasi
                        ? { id_ref_lokasi: id_parent_lokasi }
                        : {}),

                      sort_by: "nama_lokasi",
                      load: "GARDU INDUK",
                      id_ref_jenis_lokasi:
                        optionCurrentUser?.level == "PUSAT" ||
                        optionCurrentUser?.level == "REGIONAL" ||
                        optionCurrentUser?.level == "UNIT_INDUK" ||
                        optionCurrentUser?.level == "UP2D" ||
                        optionCurrentUser?.level == "UP3" ||
                        optionCurrentUser?.level == "ULP"
                          ? (JENIS_LOKASI() as any)["gardu_induk"]
                          : (JENIS_LOKASI() as any)["kosong"],
                      // level: optionCurrentUser?.level,
                      // id_pusat:
                      //   optionCurrentUser?.level == "PUSAT"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : null,
                      // id_regional:
                      //   optionCurrentUser?.level == "REGIONAL"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : null,
                      // id_pemilik:
                      //   optionCurrentUser?.level == "UNIT_INDUK"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : null,
                      // id_pengelola:
                      //   optionCurrentUser?.level == "UP2D" ||
                      //   optionCurrentUser?.level == "UP3"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : null,
                      // id_sub_pengelola:
                      //   optionCurrentUser?.level == "ULP"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : null,

                      // jenis_layanan_in: optionJenisLayanan
                      //   ? optionJenisLayanan
                      //   : null,
                      // jenis_layanan_in:"KTT,CAMPURAN"
                    }}
                  />

                  <Form.Control.Feedback type="invalid">
                    {errors?.id_parent_lokasi?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            )}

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
