import { API_PATH } from "@app/services/_path.service";
import React, { useState } from "react";
import { REF_GARDU} from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';

import { Col, Form, Modal, Row } from "react-bootstrap";
import { Button, ButtonCancel } from "@app/components";
// import { ButtonCancel } from "@app/components";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import FormData from "@app/modules/Form/FormDataWAGroup";
import * as Yup from "yup";
// import TableDataJqxGrid from '@app/modules/opsisdis/TableJQX/TableDataJqxGrid';
// import TableDataJqxGrid from "@app/modules/Table/TableDataJqxGridNew";
import TableDataJqxGrid from '@app/modules/Table/TableDataJqxGridNewToolTip';
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import { postByPath,getAllByPath } from '@app/services/main.service';
import { get } from 'lodash';
import axios from 'axios';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { useDispatch } from 'react-redux';
import { addNotification } from '@app/store/notification/notification.action';

interface IWhatsappDetailForm {
  // modalDecline?: any;
  // paramid?: number;
  filterLayout?: any;
  handleClose?: any;
  penyulangID?: any;
  IDGangguan?:any;
  JamPadam?:any;
  TrafoID?:any;
  GIiD?:any;
}

export const IBlacklistFeild = {
  id_ref_lokasi: null,
  status_data: 1,
};

export default function DetailLisGardu({
  // modalDecline,
  // paramid,
  handleClose,
  penyulangID,
  IDGangguan,
  JamPadam,
  TrafoID,
  GIiD,
}: IWhatsappDetailForm) {
  /** DATA RESP */
  const [dataSelected, setDataSelected] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(false);
  console.log(loading);
  const [dataParams, setDataParams] = useState<any>();
  console.log(setDataParams)
  const dispatch = useDispatch();
    const dispatchNotification = (msg: string = '', type: string = '') => {
      const notification = notificationTemplate(msg, type);
      dispatch(addNotification({ ...notification, message: msg, type: type }));
    };

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        checked: true,
        key: item?.key,
        number: item.number,
        // nama_kontak: item.nama,
        nama_lokasi: item.nama_lokasi,
        id_ref_lokasi: item.id_ref_lokasi,
        penyulang: item?.penyulang?.nama_lokasi,
        gardu_induk: item?.gardu_induk?.nama_lokasi,
        alamat: item?.alamat,
      });
    });
    return dataTableValue;
  };

  const validationSchema = Yup.object().shape({
    id_ref_lokasi: Yup.string().nullable(),
    id_wa_group: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({});
  const { handleSubmit, setValue, setError } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });

  const handleRowsSelected = (item: any) => {
    setDataSelected(item.current);
  };
  // const onSubmitForm = (data: any) => {
  //   if (dataSelected.length > 1) {
  //     const kontakGroups = dataSelected.map((selectedItem: any) => ({
  //       id_ref_lokasi: selectedItem.id_ref_lokasi,
  //       id_wa_group: paramid,
  //     }));
  //     setDataParams(kontakGroups);
  //     console.log(kontakGroups);
  //   } else if ((dataSelected.length = 1)) {
  //     data.id_ref_lokasi = dataSelected[0]?.id_ref_lokasi;

  //     // data.id_ref_lokasi = dataSelected.id_ref_lokasi;
  //     data.id_wa_group = paramid;
  //     setDataParams(data);
  //     console.log(data);
  //   }
  // };
  // const onSubmitForm = (data: any) => {
  const onSubmitForm = async() => {
    
    const source = axios.CancelToken.source();
    const params = { page: -1, limit: -1,
      id_gangguan_penyulang: IDGangguan, 
     };
    const fetchedData: any = await getAllByPath(API_PATH().opsisdis.rekap_padam.trafo_gi_gd, params, source.token);

    if (fetchedData?.results && fetchedData.results.length > 0) {
      // Data sudah diinput, berikan notifikasi
      dispatchNotification("Data sudah diinput sebelumnya", 'warning');
      handleClose();
      return;
    }
    else{
    const formattedData = dataSelected.map((item: any) => ({
      id_gangguan_penyulang: IDGangguan,
      id_feeder: penyulangID, // assuming `id_ref_lokasi` is correct here
      id_gardu: item?.id_ref_lokasi, // assuming `id_ref_lokasi` is correct here
      id_gi: GIiD,
      id_trafo: TrafoID,
      jam_padam: JamPadam,
      sisi_gangguan : "GARDU",
      jenis_pekerjaan: 'GANGGUAN',
      status:'padam',
    }));

    // const datas = { datas: formattedData };
    // console.log(datas);
    // setDataParams(datas);
    const response_last2: any = await postByPath(get(API_PATH(), "opsisdis.rekap_padam.trafo_gi_gd"), formattedData, source.token);

    if (response_last2 && response_last2.status === 201) {
      console.log("Data berhasil dikirim ke Path 1:", response_last2);
      handleClose();
    }
    else {
      console.error("Error submitting Path 1:", response_last2);
      handleClose();
    }
  }
    handleClose();
  };

  return (
    <>
      <Row className="animate__animated animate__fadeIn">
        <div className="col-md-12 p-4">
          <div className={`ms-md-0`}>
            <Row>
              <Col md={12} className="mb-3">
                <TableDataJqxGrid
                  path={API_PATH().master.jaringan.ref_lokasi}
                  dataFieldsColsConfig={REF_GARDU()}
                  primaryKey={"id_ref_lokasi"}
                  selectionmode={"checkbox"}
                  respDataApi={handleRespDataApi}
                  // serachBar={true}
                  onRowSelected={handleRowsSelected}
                  filterable={false}
                  reloadbtn={false}
                  exportbtn={false}
                  pageable={false}
                  filterParams={{
                    page:1,
                    limit:100,
                    id_ref_jenis_lokasi:
                    penyulangID
                    ? (JENIS_LOKASI() as any)["gardu_distribusi"]
                    : (JENIS_LOKASI() as any)["kosong"],
                    id_penyulang:penyulangID,
                  }}
                />
              </Col>
              {dataSelected && (
                <Col md={12}>
                  <FormData
                    setError={setError}
                    setValue={setValue}
                    dataParams={dataParams}
                    fields={IBlacklistFeild}
                    // path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                    path={API_PATH().master.jaringan.ref_lokasi}
                    customLabel="state"
                    onLoading={setLoading}
                    batch={true}
                    onGetDataResult={setDataSelected}
                    hideTitle={true}
                    ids="id_detail"
                  >
                    <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
                      <Modal.Footer>
                        <div className="d-flex gap-2">
                          <ButtonCancel
                            type="modal"
                            ids="id_detail"
                            // onClick={modalDecline}
                            onClick={handleClose}
                          />
                          <Button
                            type="submit"
                            variant="primary"
                            isLoading={loading}
                            onClick={handleSubmit(onSubmitForm)}
                          >
                            {" "}
                            Kirim Gardu Padam?{" "}
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Form>
                  </FormData>
                </Col>
              )}
            </Row>
          </div>
        </div>
      </Row>
    </>
  );
}
