import React, { useState, useRef } from 'react';
import { Button, Col, Form, Modal, Row, Card } from 'react-bootstrap';
import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';
import { FasopPointTypeStateField } from '@app/interface/fasop-pointtype-mapping-state.interface';
import {JENIS_POINT_MAPPING_RESULT_COLUMNS_JQ,JENIS_POINT_DETAIL_MAPPING_COLUMNS_JQ, JENIS_POINT_MAPPING_COLUMNS_JQ,JENIS_POINT_MAPPINGS_COLUMNS_JQ } from '@app/configs/react-table/master-fasop.columns.config';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import FormData from '@app/modules/Form/FormData';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';

type Props = {
  handleClose: any;
};

export default function FasJenisPointCopy({ handleClose }: Props) {
  const [dataParams, setDataParams] = useState<any>();
  const [loading, setLoading] = useState<boolean>(false);
  const dataSelected = useRef<any>();
    const [id_pointtype, setid_pointtype] = useState<any>();
    const [id_pointtypeMaps, setid_pointtypeMaps] = useState<any>();

    const [id_sistem_scada_maps, setid_sistem_scada_maps] = useState<any>();
  const [showMapping, setShowMapping] = useState<boolean>(false);
  const PointtypeMaps = { id_pointtype: id_pointtypeMaps, id_sistem_scada: id_sistem_scada_maps  };

    

  const validationSchema = Yup.object().shape({});

  const handleRespDataApi = (data: any) => {
    return data.map((item: any, index: number) => ({
      id: index + 1,
      number: item?.number,
      id_pointtype: item?.id_pointtype,
      state_label: item.name,
      jenispoint: item.jenispoint,
      status: item.status,
    }));
  };
  const handleRespDataApiSourcePrev = (data: any) => {
    return data.map((item: any, index: number) => ({
      id: index + 1,
      number: item?.number,
      point_name: item?.point_name,
      point_number: item?.point_number,
      path1: item.path1,
      path2: item.path2,
      path3: item.path3,
      path4: item.path4,
      path5: item.path5,
      kinerja: item.kinerja,
      capture_telemetering: item.capture_telemetering,
      ack: item.ack,
    }));
  };
  const handleRespDataApiResult = (data: any) => {
    return data.map((item: any, index: number) => ({
      id: index + 1,
      number: item?.number,
      nama_pointtype: item?.nama_pointtype,
      point_number: item?.point_number,
      path1: item.path1,
      path2: item.path2,
      path3: item.path3,
      path4: item.path4,
      path5: item.path5,
      kinerja: item.kinerja,
      capture_telemetering: item.capture_telemetering,
      ack: item.ack,
    }));
  };
  const handleRespDataApiMaps = (data: any) => {
    return data.map((item: any) => ({
      number: item?.number,
      id_pointtype: item?.id_pointtype,
      id_sistem_scada: item?.id_sistem_scada,
      field: item.field,
      operator: item.operator,
      value: item.value,
      status: item.status,
    }));
  };

  const handleRowSelected = (data: any) => {
    dataSelected.current = data.current;
    setid_pointtype(dataSelected?.current.id_pointtype);
  };
  const handleRowSelectedMaps = (data: any) => {
    dataSelected.current = data.current;
    setid_pointtypeMaps(dataSelected?.current.id_pointtype);
    setid_sistem_scada_maps(dataSelected?.current.id_sistem_scada);
  };

  const formModel = useState<any>({})[0];

  const {
    control,
    handleSubmit,
    setValue,
    setError,
    formState,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });

  const id_induk_pointtype = useWatch({ control, name: 'id_induk_pointtype' });
 
  const id_sistem_scada = useWatch({ control, name: 'id_sistem_scada' });

  const onSubmitForm = (data: any) => {
    const submitData = { ...data, id_induk_pointtype, id_sistem_scada };
    setDataParams(submitData);
    handleClose();
  };

  const { errors } = formState || {};

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={FasopPointTypeStateField}
        path={API_PATH().master.fasop.point_type_state}
        onLoading={setLoading}
        isModal={true}
        ids='ids'
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Modal.Body>
            <Row className='mb-2'>
              <Col md={4}>
                <Form.Group className='mb-2'>
                  <Form.Label>Sistem Scada</Form.Label>
                  <SelectAsyncDynamic
                    fieldName='id_sistem_scada'
                    pathServiceName='master.fasop.sistem_scada'
                    labelField='name'
                    valueField='id_sistem_scada'
                    placeholder='Pilih...'
                    isClearable={true}
                    errors={errors}
                    control={control}
                    queryParams={{ page: 1, limit: 10, is_induk: 'INDUK', sort_by: '-name' }}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className='mb-2'>
                  <Form.Label>Jenis Point</Form.Label>
                  <SelectAsyncDynamic
                    fieldName='id_induk_pointtype'
                    pathServiceName='master.fasop.point_type_get'
                    labelField='name'
                    valueField='id_pointtype'
                    placeholder='Pilih...'
                    isClearable={true}
                    errors={errors}
                    control={control}
                    queryParams={{ page: 1, limit: 10, is_induk: 'INDUK', sort_by: '-name' }}
                  />
                </Form.Group>
              </Col>
        
          
                <Col md={6} className='mb-4'>
                  <Card className='card-widget'>
                  {id_induk_pointtype  && (      
                  <Card className='mb-2'>
                  <Card.Header>Detail Jenis Point</Card.Header>
                 
                    <TableDataJqxGridNew
                      exportbtn={false}
                      // reloadbtn={false}
                      path={API_PATH().master.fasop.point_type}
                      primaryKey={'id_pointtype_state'}
                      dataFieldsColsConfig={JENIS_POINT_DETAIL_MAPPING_COLUMNS_JQ()}
                      filterParams={{id_induk_pointtype, is_induk: 'ANAK', sort_by: 'name' }}
                      respDataApi={handleRespDataApi}
                      filterable={true}
                      onRowSelected={handleRowSelected}
                    />
                </Card>
              
              )} 
               
              <Modal.Footer>
                <Button variant='primary' onClick={() => setShowMapping(!showMapping)} >
                      {showMapping ? 'Hide Mapping' : 'Show Mapping'}
                    </Button>
                    
                    </Modal.Footer>
                    {id_pointtype && id_sistem_scada && ( 
                    <Card>
                    <Card.Header>Maps</Card.Header>
                    <TableDataJqxGridNew
                      exportbtn={false}
                      // reloadbtn={false}
                      path={API_PATH().master.fasop.pointtype_maps}
                      primaryKey={'id_pointtype_state'}
                      dataFieldsColsConfig={JENIS_POINT_MAPPINGS_COLUMNS_JQ()}
                      filterParams={{ 
                        id_pointtype,id_sistem_scada }}
                      respDataApi={handleRespDataApiMaps}
                      filterable={true}
                      onRowSelected={handleRowSelectedMaps}
                    />
                     </Card>
                       )} 


                     </Card>
                     </Col>
                  
            
              
                
                <Col md={6} className='mb-4'>
                  
            
                  <Card className='card-widget'>
                   
                    {showMapping && (
                      <>
                        {PointtypeMaps && (  
                        <Card className='mb-2'>
                          <Card.Header>Source Data Preview</Card.Header>
                          <TableDataJqxGridNew
                      exportbtn={false}
                      // reloadbtn={false}
                      path={API_PATH().master.fasop.c_point_mapping}
                      primaryKey={'id'}
                      dataFieldsColsConfig={JENIS_POINT_MAPPING_COLUMNS_JQ()}
                      filterParams={{ 
                        ...PointtypeMaps,
                        sort_by: 'name' }}
                      respDataApi={handleRespDataApiSourcePrev}
                      filterable={true}
                      onRowSelected={handleRowSelected}
                    />
                        </Card>
                      )}
                        <Modal.Footer>
          
                      <Button type='submit' variant='primary' disabled={loading}>Apply Maps</Button>
                    </Modal.Footer>
                    {id_pointtype && id_sistem_scada && ( 
                        <Card>
                          <Card.Header>Map Result</Card.Header>
                          <TableDataJqxGridNew
                      exportbtn={false}
                      // reloadbtn={false}
                      path={API_PATH().master.fasop.c_point}
                      primaryKey={'id'}
                      dataFieldsColsConfig={JENIS_POINT_MAPPING_RESULT_COLUMNS_JQ()}
                      filterParams={{ id_pointtype,id_sistem_scada, is_induk: 'ANAK', sort_by: 'name' }}
                      respDataApi={handleRespDataApiResult}
                      filterable={true}
                      onRowSelected={handleRowSelected}
                    />
                        </Card>
                         )}
                      </>
                 )}
                  </Card>
                </Col>
            
            </Row>
          </Modal.Body>
          <Modal.Footer>
          <ButtonCancel type='modal' onClick={handleClose} />
          </Modal.Footer>
        </Form>
      </FormData>
    </>
  );
}
