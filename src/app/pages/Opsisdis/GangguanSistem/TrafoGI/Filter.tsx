import React, { useState } from 'react';
import { Col, Form, Row  ,InputGroup, FormControl} from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import FiltersForm from '@app/modules/Filters/FilterForm';
import FilterActionButton from '@app/modules/Filters/FilterActionButton';
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLD";
import moment from 'moment';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
// import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
// import { timeFormSelect } from '@app/helper/time.helper';



// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
// import { API_PATH } from '@app/services/_path.service';

export default function RCKinFilter({onFilterChange}:any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  const STATUS_PADAM = [
    { label: 'SEMUA', value: '' },
    // { label: 'PADAM', value: 'padam' },
    // { label: 'NYALA', value: 'nyala' },
    { label: 'PADAM', value: '0' },
    { label: 'NYALA', value: '1' },
  ];

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
 
    datum_after: Yup.string().nullable(),
    datum_before: Yup.string().nullable(),
    no_ggn: Yup.string().nullable(),
    gardu_induk_id: Yup.string().nullable(),
   
  });

  const [formModel] = useState<any>({

    datum_after: moment().subtract(1, "day").format("YYYY-MM-DD") ,
    datum_before: moment().format("YYYY-MM-DD") ,
    no_ggn:'',
    gardu_induk_id:'',

  });

  // const { handleSubmit, setValue, setError, register, formState, control } =
  const { handleSubmit, setValue, setError, register,formState,control } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  const { errors }: any = formState || {};

 

 
  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {  


    let params = data;
      // params.id_induk_pointtype = '3d391819-4288-4699-80f4-7ebd5ae0d733'

    // setDataParams(params);
    setDataParams(() => {
      return { ...params }
    });

    onFilterChange(params)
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
      
          // datum_after: moment().format('YYYY-MM-DD'),
          // datum_before: moment().subtract(1, 'day').format('YYYY-MM-DD'),
          datum_after: moment().subtract(1, "day").format("YYYY-MM-DD") ,
          datum_before: moment().format("YYYY-MM-DD") ,
          no_ggn:'',
          gardu_induk_id:'',
        
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
          <Col md={3} className="">
              <Form.Group>
                <Form.Label>Range Tanggal</Form.Label>
                <InputGroup>
                  <FormControl
                    {...register("datum_after")}
                    type="date"
                    defaultValue={moment(formModel.after).format(
                      "YYYY-MM-DD"
                    )}
                  // min={moment(watchDatum2Before)
                  //   .subtract(1, 'month')
                  //   .format('YYYY-MM-DD')}
                  // max={watchDatum2Before}
                  />
                  <InputGroup.Text>
                    <i className="fa-solid fa-arrow-right"></i>
                  </InputGroup.Text>
                  <FormControl
                    {...register("datum_before")}
                    type="date"
                    defaultValue={moment(formModel.after).format(
                      "YYYY-MM-DD"
                    )}
                  // min={watchDatum1After}
                  // max={moment().format('YYYY-MM-DD')}
                  />
                </InputGroup>
              </Form.Group>
            </Col>
            
            <Col md={3} className="">
            <Form.Group as={Row} className='mb-1'>
            <Form.Label>
           Status
            </Form.Label>
            <Col md={12}>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName={`status_listrik`}
                options={STATUS_PADAM}
              />
            </Col>
          </Form.Group>
          </Col>
            {/* <Col md={3} className="">
              <Form.Group  className='mb-1'>
            
            <Form.Label>
                    No Gangguan
            </Form.Label>
            <Col md={12}>
                    <Form.Control
                      {...register('no_ggn')}
                      isInvalid={errors.no_ggn}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.no_ggn?.message}
                    </Form.Control.Feedback>
                
                    </Col>
          </Form.Group>
          </Col> */}
          <Col md={3} className="">
          <Form.Group as={Row} className='mb-1'>
                    <Form.Label>
                      GI
                    </Form.Label>
                    <Col md={12}>
                      <SelectAsyncDynamic
                        fieldName="gardu_induk_id"
                        control={control}
                        errors={errors}
                        labelField={'nama_lokasi'}
                        valueField={'id_ref_lokasi'}
                        pathServiceName={'master.jaringan.ref_lokasi'}
                        queryParams={{
                           id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,
                           page:-1
                           ,limit:100
                          // ,limit:selectedPenyulangId? -1 : 100
                          //  ,id_ref_lokasi: selectedPenyulangId
                          //  id_gardu_induk: watchgarduinduk
                          }}
                        setValue={setValue}
                        // watchParent={selectedPenyulangId}
                      />
                    </Col>
                  </Form.Group>
          </Col>
              
            <Col md={5} className='mt-2'>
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
