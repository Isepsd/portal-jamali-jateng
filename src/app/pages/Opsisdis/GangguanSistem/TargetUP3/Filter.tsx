import React, { useState } from 'react';
import { Col, Form, Row,  FormControl } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import FiltersForm from '@app/modules/Filters/FilterForm';
import FilterActionButton from '@app/modules/Filters/FilterActionButton';

import moment from 'moment';
// import { timeFormSelect } from '@app/helper/time.helper';
// import { generatingData } from '@app/store/reducers/app';

// import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import SelectAsyncDynamicRefGi from '@app/modules/SelectForm/SelectAsyncDynamicRefGi';
import {  useSelector } from 'react-redux';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
// import { API_PATH } from '@app/services/_path.service';
interface IFilter {
  // setAdd?: any;
  optionCurrentUser?: any;
  optionJenisLayanan?: any;
  // onFilterChange?: any;
  id_ref_lokasi_gi?: any;
}

export default function RCKinFilter({id_ref_lokasi_gi}:IFilter) {
  const [loading, setLoading] = useState<boolean>(false);
    const { currentUser } = useSelector((state: any) => state.auth);
  const [dataParams, setDataParams] = useState<any>({
    id_gardu_induk: id_ref_lokasi_gi?.id_roles,
       tanggal: moment().format("YYYY-MM-DD"),
  });



  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({

    // datum_range_after: Yup.string().nullable(),
    tanggal: Yup.string().nullable(),
    // id_ref_lokasi_gi: Yup.string().nullable(),
    id_gardu_induk: Yup.string().nullable(),
    
  });

  const [formModel] = useState<any>({
    // datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    tanggal: moment().format("YYYY-MM-DD"),
    // id_gardu_induk: "ef2846dd-08e8-406d-8cb6-1fb2b5844016",
     id_gardu_induk: id_ref_lokasi_gi?.id_roles,
 
  });

  const { handleSubmit, setValue, setError, register, formState, control } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  const { errors }: any = formState || {};
  

/** SUBMIT FORM HANDLING */
const onSubmitForm = (data: any) => {
  // const awal = data.datum_range_after;
  // const akhir = data.datum_range_before;

 
  
  // data.datum_after= awal +" 00:00:00";
  // data.datum_before= akhir + " 23:59:59";


  setDataParams(() => {
    return { ...data };
  });
};




  // console.log('errors', errors);
  return (
    <>
      <FiltersForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
          // datum_after: moment().format("YYYY-MM-DD") + " 00:00:00",
          // datum_before: moment().format("YYYY-MM-DD") + " 23:59:59",
          // datum_range_after: moment().format('YYYY-MM-DD'),
          // datum_range_before: moment().subtract(1, 'day').format('YYYY-MM-DD'),
          tanggal: moment().format("YYYY-MM-DD"),
          // datum_range_before: moment().format("YYYY-MM-DD"),
          id_gardu_induk:id_ref_lokasi_gi?.id_roles,
         
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
            <Col md={2} className="">
              <Form.Group>
                <Form.Label>Date</Form.Label>
            
                  <FormControl
                    {...register("tanggal")}
                    type="date"
                    defaultValue={moment(formModel.after).format(
                      "YYYY-MM-DD"
                    )}
                  // min={moment(watchDatum2Before)
                  //   .subtract(1, 'month')
                  //   .format('YYYY-MM-DD')}
                  // max={watchDatum2Before}
                  />
                 
              
              </Form.Group>
            </Col>
            <Col md={3}>
            <Form.Group >
                <Form.Label>
                  Gardu Induk 
                </Form.Label>
                <SelectAsyncDynamicRefGi
                  fieldName="id_gardu_induk"
                  id_ref_lokasi_gi={id_ref_lokasi_gi.id_roles}
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  queryParams={{ 
                  page: 1,
                      limit: 10,
                      sort_by: "nama_lokasi",
                     ...(!(
                        currentUser?.roleId === "1b4aa951-e537-483a-9b03-715f4062111e" ||
                        currentUser?.roleId === "d62918b6-13b9-429b-a48b-bfebd3f28c4f" ||
                        currentUser?.roleId === "080eac59-0928-4786-be80-4509c3927afe" ||
                        currentUser?.roleId === "561c8b90-1caa-46a2-82f1-7eb95c5de5e3" 
                  ) && id_ref_lokasi_gi?.id_roles
                    ? { id_ref_lokasi: id_ref_lokasi_gi.id_roles }
                    : {}),
                    // sort_by: "nama_lokasi",
                    id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk }}
                  setValue={setValue}
                 
        />

              </Form.Group>
              </Col>
            <Col md={2} className='mt-2'>
              <FilterActionButton
                className='justify-content-start'
                loading={loading}
              />
            </Col>
          </Row>
        </Form>
      </FiltersForm>
    </>
  );
}
