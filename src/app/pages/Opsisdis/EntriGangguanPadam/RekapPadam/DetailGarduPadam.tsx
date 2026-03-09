import { API_PATH } from "@app/services/_path.service";
import React, { useState,useEffect } from "react";
import { REF_GARDU_EDIT} from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';

import { Col, Form, Modal, Row } from "react-bootstrap";
// import { Button, ButtonCancel } from "@app/components";
import { Button } from "@app/components";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
// import FormData from "@app/modules/Form/FormDataWAGroup";
import FormData from "@app/modules/Form/FormData";
import * as Yup from "yup";
// import TableDataJqxGrid from '@app/modules/opsisdis/TableJQX/TableDataJqxGrid';
// import TableDataJqxGrid from "@app/modules/Table/TableDataJqxGridNew";
import TableDataJqxGrid from '@app/modules/Table/TableDataJqxGridNewToolTip';
// import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
// import { putAsetExtAtrBatch } from '@app/services/main.service';
// import { get } from 'lodash';
// import axios from 'axios';
import FormUpdateStatus from "./FormUpdateStatusNyala";
import ModalFormWO from "@app/components/Modals/ModalFormWO";
import { useNavigate } from 'react-router-dom';



interface IWhatsappDetailForm {
  filterLayout?: any;
  // handleClose?: any;
  IDGangguan?:any;
}

export const IBlacklistFeild = {
  id_ref_lokasi: null,
  status_data: 1,
};

export default function DetailGarduPadam({
  // handleClose,
  IDGangguan,
}: IWhatsappDetailForm) {
  /** DATA RESP */
  const [dataSelected, setDataSelected] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(false);
  console.log(loading);
  const [dataParams, setDataParams] = useState<any>();
  const [kirimGardu, SetkirimGardu] = useState([]);
  const navigate = useNavigate();
  console.log(setDataParams)

  // const handleOpenModal = () => setShowModal(true);

  const [modalStatus, setModalStatus] = useState<any>({
    approved: false,
    size: "md",
    title: `Update Status`,
  });


  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        checked: true,
        key: item?.key,
        number: item.number,

        nama_lokasi: item.nama_gardu,
        id_ref_lokasi: item.id_ref_lokasi,
        id: item.id,
        penyulang: item.nama_penyulang,
        gardu_induk: item.nama_gi,
        alamat: item?.alamat,
        jam_padam: item?.jam_padam,
        jam_nyala: item?.jam_nyala,
        status: item?.jam_nyala === null ? "Padam" : "Nyala",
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

  const handleStatusNyala = () => {
    // Open the add modal
    setModalStatus((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Remove `id` parameter from URL
    const params = new URLSearchParams(location.search);
    params.delete('id');
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  const handleClose = () => {
    // Close all modals

    setModalStatus((prevState: any) => ({
      ...prevState,
      show: false,
    }));


    // Remove the `id` parameter from the URL search parameters
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete('id');
    // searchParams.delete('id_trans_gangguan_trafogi');
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, '', newUrl);
  };

  useEffect(() => {
    console.log('dari detail gardu padam:', kirimGardu);
  }, [kirimGardu]);
  

  // const onSubmitForm = (data: any) => {
  const onSubmitForm = async() => {
    
    // const source = axios.CancelToken.source();
    
    const formattedData = dataSelected.map((item: any) => ({
      // id_gangguan: IDGangguan,
      id_gangguan_penyulang: IDGangguan,
      event: 'penyulang',
      jenis_pekerjaan: 'GANGGUAN',
      lat : "6.223",
      lon : "180.223",
      id: item?.id,
      id_gardu: item?.id_ref_lokasi,
      sisi_gangguan : "GARDU",
      status:'nyala',
      // jam_nyala: selectedDate, // Tanggal nyala
  
    }));
    SetkirimGardu(formattedData);
    // setDataParams(datas);
    // const response_last2: any = await putAsetExtAtrBatch(get(API_PATH(), "opsisdis.rekap_padam.trafo_gi_gd"), formattedData, source.token);

    // if (response_last2 && response_last2.status === 201) {
    //   console.log("Data berhasil dikirim ke Path 1:", response_last2);
    // }
    // else {
    //   console.error("Error submitting Path 1:", response_last2);
    // }
    
    console.log('dari detail gardu padam:',kirimGardu)
    console.log('dari detail gardu padam (formattedData):',formattedData)
    handleStatusNyala();
  };

  return (
    <>
      <Row className="animate__animated animate__fadeIn">
        <div className="col-md-12 p-4">
          <div className={`ms-md-0`}>
            <Row>
              
              <Col md={12} className="mb-3">
                <TableDataJqxGrid
                  path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                  dataFieldsColsConfig={REF_GARDU_EDIT()}
                  primaryKey={"id"}
                  selectionmode={"checkbox"}
                  respDataApi={handleRespDataApi}
                  // serachBar={true}
                  onRowSelected={handleRowsSelected}
                  filterable={false}
                  reloadbtn={false}
                  pageable={false}
                  exportbtn={false}
                  filterParams={{
                    page:1,
                    limit:100,
                    // id_ref_jenis_lokasi:
                    // penyulangID
                    // ? (JENIS_LOKASI() as any)["gardu_distribusi"]
                    // : (JENIS_LOKASI() as any)["kosong"],
                    // id_penyulang:penyulangID,
                    id_gangguan_penyulang:IDGangguan
                  }}
                />
              </Col>
              {dataSelected && (
                <Col md={1}>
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
                          {/* <ButtonCancel
                            type="modal"
                            ids="id_detail"
                            // onClick={modalDecline}
                            onClick={handleClose}
                          /> */}
                          <Button
                            type="submit"
                            variant="primary"
                            isLoading={loading}
                            onClick={handleSubmit(onSubmitForm)}
                            // onClick={handleOpenModal}
                          >
                            {" "}
                            Update Nyala{" "}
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
      
      <ModalFormWO modalProps={{...modalStatus, setShow: handleClose}}>
          <FormUpdateStatus
            setModal={setModalStatus}
            // isAlreadyClosed={detailClosed}
            handleClose={handleClose}
            dataSelected={dataSelected}
            kirimGarduNyala={kirimGardu}
          />
      </ModalFormWO>
    </>
  );
}
