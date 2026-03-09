import { API_PATH } from "@app/services/_path.service";
import React, { useState } from "react";
import { REF_GARDU} from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';

import { Col, Row } from "react-bootstrap";
// import { Col, Form, Modal, Row } from "react-bootstrap";
// import { Button, ButtonCancel } from "@app/components";
// import { ButtonCancel } from "@app/components";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import FormData from "@app/modules/Form/FormDataWAGroup";
import * as Yup from "yup";
// import TableDataJqxGrid from '@app/modules/opsisdis/TableJQX/TableDataJqxGrid';
// import TableDataJqxGrid from "@app/modules/Table/TableDataJqxGridNew";
import TableDataJqxGrid from '@app/modules/Table/TableDataJqxGridNewToolTip';
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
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
  onDataFormatted?:any;
}

export const IBlacklistFeild = {
  id_ref_lokasi: null,
  status_data: 1,
};

export default function DetailLisGardu({
  // modalDecline,
  // paramid,
  // handleClose,
  penyulangID,
  JamPadam,
  TrafoID,
  GIiD,
  onDataFormatted,
}: IWhatsappDetailForm) {
  /** DATA RESP */
  const [dataSelected, setDataSelected] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(false);
  console.log(loading);
  const [dataParams, setDataParams] = useState<any>();
  console.log(setDataParams)

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        checked: true,
        key: item?.key,
        number: item.number,
        // nama_kontak: item.nama,
        nama_lokasi: item?.nama_lokasi,
        id_ref_lokasi: item?.id_ref_lokasi,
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
  // const { handleSubmit, setValue, setError } = useForm({
  //   resolver: yupResolver(validationSchema),
  //   defaultValues: formModel,
  // });
  const { setValue, setError } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });

  const handleRowsSelected = (item: any) => {
    setDataSelected(item.current);
    const formattedData = dataSelected.map((item: any) => ({
      // id_gangguan_penyulang: IDGangguan,
      id_feeder: penyulangID, // assuming `id_ref_lokasi` is correct here
      id_gardu: item?.id_ref_lokasi, // assuming `id_ref_lokasi` is correct here
      id_gi: GIiD,
      id_trafo: TrafoID,
      jam_padam: JamPadam,
      sisi_gangguan : "GARDU",
      status:'padam',
    }));
    onDataFormatted(formattedData);
  };
  // const onSubmitForm = async() => {
  //   const formattedData = dataSelected.map((item: any) => ({
  //     // id_gangguan_penyulang: IDGangguan,
  //     id_feeder: penyulangID, // assuming `id_ref_lokasi` is correct here
  //     id_gardu: item?.id_ref_lokasi, // assuming `id_ref_lokasi` is correct here
  //     id_gi: GIiD,
  //     id_trafo: TrafoID,
  //     jam_padam: JamPadam,
  //     sisi_gangguan : "GARDU",
  //     status:'padam',
  //   }));
  //   onDataFormatted(formattedData);
  //   handleClose();
  // };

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
                    {/* <Form noValidate onSubmit={handleSubmit(handleRowsSelected)}>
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
                    </Form> */}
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
