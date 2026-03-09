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
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStaticDouble";
// import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
// import { useSelector } from "react-redux";


export default function Filter(
  {
  onFilterChange,
  onFilterChangeGrafik
}: {
  onFilterChange: (params: any) => void;
  onFilterChangeGrafik: (params: any) => void;
}
) {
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
  const PROTEKSI = [
    { label: 'UPS MOBIL 1', value: '4745' },
    { label: 'UPS MOBIL 2', value: '4748' },
    { label: 'UPS MOBIL 3', value: '4749' },
    { label: 'UPS MOBIL 4', value: '4750' },
  ];
  const defaultUpsMobil1 = PROTEKSI.find(item => item.label === 'UPS MOBIL 1')?.value || '4745';
  const [formModel] = useState<any>({
    date: moment().format("YYYY-MM-DD"),
    datum_after: moment().format("YYYY-MM-DD"),
    datum_before: moment().format("YYYY-MM-DD"),
    id_pembangkit: defaultUpsMobil1,
    // no_urut_cell: null,
    // nama_point_text2: null,
  });

  const { handleSubmit, setValue, setError, 
    control,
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
      const params = {
        id_pembangkit: data.id_pembangkit || "4745"
      };
      onFilterChange(params);  // ← TAMBAHKAN BARIS INI SAJA
      
      const params_2 = {
        id_pembangkit: data.id_pembangkit || "4745",
        date:data.date,
        datum:data.datum,
        datum_after:data.datum_after,
        datum_before:data.datum_before,
      };
      onFilterChangeGrafik(params_2);  // ← TAMBAHKAN BARIS INI SAJA
      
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
          id_pembangkit:"4745",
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
            <Col md={2}>
              <Form.Group className='mb-3'>
                <Form.Label>UPS</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName="id_pembangkit"
                  // placeholder="All"
                  defaultValue={"4745"}
                  options={PROTEKSI}
                  isClearable={true}
                  // isMulti={true}           // INI YANG AKTIFIN MULTI SELECT
                />
              </Form.Group>
            </Col>

            {/* { (
              <Col md={3}>
                <Form.Group className="mb-2">
                  <Form.Label>Gardu Induk</Form.Label>
                  <SelectAsyncDynamicRefGi
                    fieldName="id_ref_lokasi_gi"
                    id_ref_lokasi_gi={'ef2846dd-08e8-406d-8cb6-1fb2b5844016'}
                    pathServiceName="master.jaringan.ref_lokasi"
                    labelField="nama_lokasi"
                    valueField="id_ref_lokasi"
                    placeholder="SEMUA"
                    defaultValue="defaultValue"
                    isClearable={false}
                    errors={errors}
                    control={control}
                    // watchParent={}
                    queryParams={{
                      page: 1,
                      limit: 10,
                      sort_by: "nama_lokasi",

                      load: "GARDU INDUK",
                      
                    }}
                  />

                  <Form.Control.Feedback type="invalid">
                    {errors?.id_ref_lokasi_gi?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            )} */}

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
