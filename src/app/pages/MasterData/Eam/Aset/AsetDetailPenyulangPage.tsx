// import React, { useRef,useState,useEffect } from 'react';
import React, { useRef,useState } from "react";
/** CONFIG */
import { ASET_REF_ASET_EXT_PENYULANG_COLUMNS_JQ } from "@app/configs/react-table/master-eam.columns.config";
// import CardWidget from "@app/components/Card/CardWidget";
/** COMPONENTS */
import TableDataJqxGridEam from "@app/modules/Table/TableDataJqxGridEamPenyulang";

/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
import AsetUpload from "./AsetUploadPenyulang";
import ModalFormAset from "@app/components/Modals/ModalFormAset";
// import AsetKategoriExtAtrForm from "./AsetDetailPenyulangForm";
// import { useNavigate } from "react-router-dom";

export default function AsetDetailPenyulangPage({ filterParams }: any) {
  // const [roleActions, setRoleActions] = useState<any>({});
  const dataSelected = useRef<any>();
  const dataSelectedDetail = useRef<any>();
  const [modal, setModal] = useState<any>({
      approved: false,
      size: "lg",
      title: `Upload From Excel`,
    });

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item?.number,
        id: item?.id_aset_penyulang,
        atribut: item?.nama_atribut,
        satuan: item?.satuan_atribut,
      });
    });
    return dataTableValue;
  };

  const handleCheckedRowsDetailP = (data: any) => {
    dataSelected.current = data;
    dataSelectedDetail.current = data.current;
  };

  const handleClose = () => {
    setModal((prevState: any) => ({ ...prevState, show: false }));
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete("id");
  };
  const onShowModal = () => {
    setModal((prev: any) => ({ ...prev, show: true }));
  };

  // const navigate = useNavigate();
    /** HANDLE ADD */
  // const handleAddClick = () => {
  //   setModalEdit((prevState: any) => ({
  //     ...prevState,
  //     show: true,
  //   }));
  // };

  const handleAddClick = () => {
  const row = dataSelectedDetail.current;
    if (!row) return;

    window.location.href = `/eam/aset-ref/edit-detail-penyulang/${row.id}`;
  };




  return (
    <>
      {filterParams?.id_ref_aset && (
        <TableDataJqxGridEam
          //AKSI
          addbtn={false}
          // updatebtn={false}
          updatebtn={true}
          deletebtn={true}
          onClickUpdate={handleAddClick}
          //TABLE DATA
          path={API_PATH().master.eam.eam_ref_aset_penyulang}
          filterParams={filterParams}
          sortBy={"urutan"}
          dataFieldsColsConfig={ASET_REF_ASET_EXT_PENYULANG_COLUMNS_JQ()}
          primaryKey={"id"}
          respDataApi={handleRespDataApi}
          filterable={true}
          onRowSelected={handleCheckedRowsDetailP}
          exportbtn={true}
          exportallbtn={true}
          reloadbtn={false}
          showtoolbar={true}
          uploadbtn={true}
          templatebtn={true}
          onShowModal={onShowModal} // Show modal on action
          // pageable={false}
        />
        
      )}
      <ModalFormAset modalProps={{ ...modal, setShow: handleClose }}>
        <AsetUpload handleClose={handleClose} dataSelected={dataSelected} />
      </ModalFormAset>
      {/* <ModalFormAset modalProps={{ ...modalEdit, setShow: handleClose }}>
        <AsetKategoriExtAtrForm paramid={filterParams?.id} />
      </ModalFormAset> */}
    </>
  );
}
