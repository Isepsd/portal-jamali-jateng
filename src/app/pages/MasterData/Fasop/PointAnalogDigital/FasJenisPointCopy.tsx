import React, { useState, useEffect } from 'react';
import { Button, Col, Form, Modal, Row, Card } from 'react-bootstrap';
import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';

import { FasopPointTypeStateField } from '@app/interface/fasop-pointtype-mapping-state.interface';
import {JENIS_POINT_DETAIL_MAPPING_COLUMNS, JENIS_POINT_MAPPING_COLUMNS,JENIS_POINT_MAPPINGS_COLUMNS } from '@app/configs/react-table/master-fasop.columns.config';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import FormData from '@app/modules/Form/FormData';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import { get } from "lodash";
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import TableData from '@app/modules/Table/TableData';
import TableDataListActionOLD from '@app/modules/Table/TableDataListActionOLD';
type Props = {
  handleClose: any;
};

export default function FasJenisPointCopy({ handleClose }: Props) {
  const [dataParams, setDataParams] = useState<any>();
  const [loading, setLoading] = useState<boolean>(false);


  const [showMapping, setShowMapping] = useState<boolean>(false);

  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const [columns, setColumns] = useState<any>(JENIS_POINT_DETAIL_MAPPING_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});
  const [rowSelected, setRowSelected] = useState<any>({
    // nama_induk_pointtype: pointTypeSearchParams,
  });
  const [dataRowsMaps, setDataRowsMaps] = useState<any>([]);
  const [dataSelectedMaps] = useState<any>();
  const [columnsMaps, setColumnsMaps] = useState<any>(JENIS_POINT_MAPPINGS_COLUMNS());
  const [dataColumnsMaps, setDataColumnsMaps] = useState<any>([]);
  const [rowSelectedMaps, setRowSelectedMaps] = useState<any>({
    // nama_induk_pointtype: pointTypeSearchParams,
  });
  const [dataRowsSourcePrev, setDataRowsSourcePrev] = useState<any>([]);
  const [dataSelectedSourcePrev] = useState<any>();
  const [columnsSourcePrev, setColumnsSourcePrev] = useState<any>(JENIS_POINT_MAPPING_COLUMNS());
  const [dataColumnsSourcePrev, setDataColumnsSourcePrev] = useState<any>([]);

  const validationSchema = Yup.object().shape({


  });



  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any, index: number) => {
      dataTableValue.push({
        ...item,
        index: index,
        id: index + 1,
        number: item?.number,
        id_pointtype: item?.id_pointtype,
        state_label: item.name,
        jenispoint: item.jenispoint,
        status: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.status} disabled /></div>),
      });
    });

    setDataRows(dataTableValue);

    
  };
  const handleRespDataApiSourcePrev = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any, index: number) => {
      dataTableValue.push({
        ...item,
        index: index,
        number: item?.number,
        point_name: item?.point_name,
        point_number: item?.point_number,
        path1: item.path1,
        path2: item.path2,
        path3: item.path3,
        path4: item.path4,
        path5: item.path5,
        kinerja: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.kinerja} disabled /></div>),
        capture_telemetering: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.capture_telemetering} disabled /></div>),
        ack: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.ack} disabled /></div>),
       
      });
    });

    setDataRowsSourcePrev(dataTableValue);

    
  };
  const handleRespDataApiMaps = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any, index: number) => {
      dataTableValue.push({
        ...item,
        index: index,
        number: item?.number,
      id_pointtype: item?.id_pointtype,
      id_sistem_scada: item?.id_sistem_scada,
      field: item.field,
      operator: item.operator,
      value: item.value,
        status: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.status} disabled /></div>),
       
      });
    });

    setDataRowsMaps(dataTableValue);

    
  };
  

  // const handleRespDataApiResult = (data: any) => {
  //   return data.map((item: any, index: number) => ({
  //     id: index + 1,
  //     number: item?.number,
  //     nama_pointtype: item?.nama_pointtype,
  //     point_number: item?.point_number,
  //     path1: item.path1,
  //     path2: item.path2,
  //     path3: item.path3,
  //     path4: item.path4,
  //     path5: item.path5,
  //     kinerja: item.kinerja,
  //     capture_telemetering: item.capture_telemetering,
  //     ack: item.ack,
  //   }));
  // };


 


  /** COLUMN SHOW HIDE EVENT HANDLE */
useEffect(() => {
  let cols: any = columns?.filter(({ show }: any) => show === true);
  let colsMaps: any = columnsMaps?.filter(({ show }: any) => show === true);
  let colsSourcePrev: any = columnsSourcePrev?.filter(({ show }: any) => show === true);

  let roleAccess = ROLE_ACCESS("rtu")
  const roleAct = {
    view: ROLE_ACTION(roleAccess, 'view'),
    update: ROLE_ACTION(roleAccess, 'update'),
    delete: ROLE_ACTION(roleAccess, 'delete'),
    upload: ROLE_ACTION(roleAccess, 'upload'),
  };
  setRoleActions(roleAct);
  // if (!roleAct?.delete && !roleAct?.update) {
  //   cols = cols?.filter((item: any) => {
  //     return item?.accessor != "action"
  //   })
  // }
  setDataColumns(cols);
  setDataColumnsMaps(colsMaps);
  setDataColumnsSourcePrev(colsSourcePrev);
}, [columns,columnsMaps,columnsSourcePrev,]);


      const handleSelectedRows = (v: any) => {
          const selected = get(v, "0");
          if (selected) {
            let rowParams: any = {};

              // Jika ini adalah parent
              rowParams = {
                id_pointtype: selected.id_pointtype,

              };
          

            // Memperbarui state dengan row yang dipilih
            setRowSelected(rowParams);

            // Menambahkan parameter ke URL menggunakan URLSearchParams
            
          }
        };
      const handleSelectedRowsMaps = (v: any) => {
          const selected = get(v, "0");
          if (selected) {
            let rowParams: any = {};

              // Jika ini adalah parent
              rowParams = {
                id_pointtype: selected.id_pointtype,
                id_sistem_scada: selected.id_sistem_scada

              };
          

            // Memperbarui state dengan row yang dipilih
            setRowSelectedMaps(rowParams);

            // Menambahkan parameter ke URL menggunakan URLSearchParams
            
          }
        };


   
  // const handleRowSelected = (data: any) => {
  //   dataSelectedd.current = data.current;
  //   // setid_pointtype(dataSelected?.current.id_pointtype);
  // };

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
                  {id_induk_pointtype  && roleActions?.view && (      
                  <Card className='mb-2'>
                  <Card.Header>Jenis Point</Card.Header>
                         <TableDataListActionOLD
                             add={false}
                             columns={columns}
                             setColumns={setColumns}
                             filterLayout='card'
                            //  isUpload={roleActions?.update}
                            
                           >  
                           </TableDataListActionOLD>
                     <TableData
                               columnsConfig={dataColumns}
                               respDataApi={handleRespDataApi}
                               rowData={dataRows}
                               primaryKey={'id_pointtype_state'}
                               rowSelect={true}
                               rowSelectType={'radio'}
                               onCheckedRows={handleSelectedRows}
                               // filterValues={filterValues}
                               path={API_PATH().master.fasop.point_type}
                               filterParams={{  
                                id_induk_pointtype, is_induk: 'ANAK', sort_by: 'name'}}
                               selected={dataSelected}
                               deleteConfirmation
                               trigger={id_induk_pointtype}
                               pagingPresistance={false}
                       
                             ></TableData>
                </Card>
              
              )} 
               
              <Modal.Footer>
                <Button variant='primary' onClick={() => setShowMapping(!showMapping)} >
                      {showMapping ? 'Hide Mapping' : 'Show Mapping'}
                    </Button>
                    
                    </Modal.Footer>
                    {rowSelected?.id_pointtype && id_sistem_scada && ( 
                    <Card>
                    <Card.Header>Maps</Card.Header>
              

                  <TableDataListActionOLD
                             add={false}
                             columns={columnsMaps}
                             setColumns={setColumnsMaps}
                             filterLayout='card'
                            //  isUpload={roleActions?.update}
                            
                           >  
                           </TableDataListActionOLD>
                     <TableData
                               columnsConfig={dataColumnsMaps}
                               respDataApi={handleRespDataApiMaps}
                               rowData={dataRowsMaps}
                               path={API_PATH().master.fasop.pointtype_maps}
                               primaryKey={'id_pointtype_state'}
                               rowSelect={true}
                               rowSelectType={'radio'}
                               onCheckedRows={handleSelectedRowsMaps}
                               filterParams={{ 
                                id_pointtype:rowSelected?.id_pointtype,id_sistem_scada }}
                               selected={dataSelectedMaps}
                               deleteConfirmation
                               trigger={rowSelected?.id_pointtype}
                               pagingPresistance={false}
                       
                             ></TableData>
                     </Card>
                       )} 


                     </Card>
                     </Col>
                  
            
              
                
                <Col md={6} >
                  
            
                  <Card className='card-widget'>
                   
                    {showMapping && (
                      <>
                        {rowSelectedMaps?.id_pointtype && rowSelectedMaps?.id_sistem_scada &&(  
                        <Card className='mb-2'>
                          <Card.Header>Source Data Preview</Card.Header>
                  

                        <TableDataListActionOLD
                             add={false}
                             columns={columnsSourcePrev}
                             setColumns={setColumnsSourcePrev}
                             filterLayout='card'
                             
                            //  isUpload={roleActions?.update}
                            
                           >  
                           </TableDataListActionOLD>
                           <TableData
                               columnsConfig={dataColumnsSourcePrev}
                               respDataApi={handleRespDataApiSourcePrev}
                               rowData={dataRowsSourcePrev}
                              path={API_PATH().master.fasop.c_point_mapping}
                               primaryKey={'id_pointtype_state'}
                           
                              //  onCheckedRows={handleSelectedRowsSourcePrev}
                               filterParams={{ 
                                id_pointtype:rowSelectedMaps?.id_pointtype, id_sistem_scada: rowSelectedMaps?.id_sistem_scada }}
                               selected={dataSelectedSourcePrev}
                               deleteConfirmation
                               trigger={rowSelectedMaps?.id_pointtype}
                               pagingPresistance={false}
                       
                             ></TableData>
                        </Card>
                      )}
                        <Modal.Footer>
          
                      <Button type='submit' variant='primary' disabled={loading}>Apply Maps</Button>
                    </Modal.Footer>
                    {/* {rowSelected?.id_pointtype && id_sistem_scada && ( 
                        <Card>
                          <Card.Header>Map Result</Card.Header>
                          <TableDataJqxGridNew
                      exportbtn={false}
                      // reloadbtn={false}
                      path={API_PATH().master.fasop.c_point}
                      primaryKey={'id'}
                      dataFieldsColsConfig={JENIS_POINT_MAPPING_RESULT_COLUMNS_JQ()}
                      filterParams={{ id_pointtype:rowSelected?.id_pointtype,id_sistem_scada, is_induk: 'ANAK', sort_by: 'name' }}
                      respDataApi={handleRespDataApiResult}
                      filterable={true}
                      onRowSelected={handleRowSelected}
                    />
                        </Card>
                         )} */}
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
