import React, { useState } from 'react';
// import { Form, Modal, Alert } from 'react-bootstrap';
import { Form, Modal, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { GANGGUAN_TRAFO_GI_MINI_COLUMNS } from "@app/configs/react-table/master-fasop.columns.config";

import ButtonCancel from '@app/components/Button/ButtonCancel';
// import FormData from '@app/modules/Form/FormData';
import FormData from '@app/modules/Form/FormDataModal_APKT_put';

import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import moment from 'moment';
import TableDataJqxGrid from "@app/modules/Table/TableDataJqxGridNew";

export default function WoDraftingForm({ handleClose }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        checked: true,
        id_gangguan: item.id_gangguan,
        id_feeder: item.id_feeder,
        id_gi: item.id_gi,
        id_trafo: item.id_trafo,
        id: item.id,
      });
    });
    return dataTableValue;
  };

  const validationSchema = Yup.object().shape({
    status: Yup.string().nullable(),
    jam_nyala: Yup.string().nullable(),
    id_gangguan: Yup.string().nullable(),
    id_feeder: Yup.string().nullable(),
    id: Yup.string().nullable(),
  });

  const formModel = {
    status: 2,
    status_listrik: 1,
    // jam_nyala: moment().format("YYYY-MM-DD HH:mm:ss"),
    jam_nyala: moment().format("HH:mm:ss"),
    id_gangguan: "",
    id_feeder: "",
    id: "",
  };

  const {
    handleSubmit,
    setValue,
    setError,
    formState,
    register,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};

  const [dataSelected, setDataSelected] = useState<any>([]);
  const handleRowsSelected = (item: any) => {
    setDataSelected(item.current);
  };

  // const onSubmitForm = (data: any) => {
     
        
  //       data.id = paramid;// Pastikan id_apkt_trans_jar diatur dengan benar
  //       data.status = 2;

  //       setDataParams(data);
  //       handleClose();
  //   // }
  // };

  const onSubmitForm = (data: any) => {
    const params = dataSelected.map((item: any) => ({
      id_gangguan: item?.id_gangguan,
      id_feeder: item?.id_feeder,
      id: item?.id,
      // status: 2,
      jam_nyala: data.jam_nyala,
    }));

    const datas = { datas: params };
    console.log(datas);
    setDataParams(datas);

  }

  return (
    <>
      {/* <Row className="animate__animated animate__fadeIn">
        <div className="col-md-12 p-4">
          <div className={`ms-md-0`}>
            <Row>
              <Col md={12} className="mb-3">
                <TableDataJqxGrid
                  path={API_PATH().opsisdis.rekap_padam.trafo_gi}
                  dataFieldsColsConfig={GANGGUAN_TRAFO_GI_MINI_COLUMNS()}
                  primaryKey={"id"}
                  selectionmode={"checkbox"}
                  respDataApi={handleRespDataApi}
                  // serachBar={true}
                  onRowSelected={handleRowsSelected}
                  filterable={true}
                  reloadbtn={false}
                />
              </Col>
              <Col md={12}> */}
              <FormData
                setError={setError}
                setValue={setValue}
                dataParams={dataParams}
                // fields={{ id_gangguan: undefined, status: 2, jam_nyala:moment().format("YYYY-MM-DD HH:mm:ss") }}
                fields={{ id_gangguan: undefined, id: undefined, id_feeder: undefined, jam_nyala:moment().format("HH:mm:ss") }}
                // path={API_PATH().opsisdis.rekap_padam.trans_gangguan_sistem}
                path={API_PATH().opsisdis.rekap_padam.trafo_gi_batch}
                customLabel="hide"
                isModal={true}
                onLoading={setLoading}
                // link="/opsisdis/gangguan-sistem/gangguan-trafo-gi"
              >
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)} className="px-4 py-3">
                <Modal.Body>
                  <Row>
                    <Form.Group className='mb-3'>
                      <Form.Label>
                        Tanggal
                        <RequiredInfo />
                      </Form.Label>
                      <Form.Control
                        isInvalid={errors?.jam_nyala as boolean | undefined}
                        // type='datetime-local'
                        // formTarget='YYYY-MM-DD HH:mm:ss'
                        type='time'
                        formTarget='HH:mm:ss'
                        {...register('jam_nyala')}
                        // {...register('date')}
                      />
                      <Form.Control.Feedback type='invalid'>
                        {errors?.jam_nyala?.message}
                        {/* {errors?.date?.message} */}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group>
                      <TableDataJqxGrid
                        path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                        dataFieldsColsConfig={GANGGUAN_TRAFO_GI_MINI_COLUMNS()}
                        primaryKey={"id"}
                        selectionmode={"checkbox"}
                        respDataApi={handleRespDataApi}
                        onRowSelected={handleRowsSelected}
                        filterable={true}
                        reloadbtn={false}
                        autoheight={false}
                        filterParams={{status:1}}
                      />
                    </Form.Group>
                  </Row>
                </Modal.Body>
                  <Modal.Footer className="d-flex justify-content-center">
                    <Button type="submit" variant="primary" isLoading={loading}>
                      Simpan
                    </Button>
                    <ButtonCancel type="modal" variant="danger" onClick={handleClose}/>
                  </Modal.Footer>
                </Form>
              </FormData>
                {/* </Col>
            </Row>
          </div>
        </div>
      </Row> */}
    </>
  );
}
