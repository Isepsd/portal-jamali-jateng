// import React, { useRef,useState,useEffect } from 'react';
import React, { useRef, useState } from "react";
/** CONFIG */
import { TEMPLATE_COLUMNS_JQ } from "@app/configs/react-table/master-ews.columns.config";

/** COMPONENTS */
import TableDataJqxGridEam from "@app/modules/Table/TableDataJqxGridEam";
import TemplateJenisForm from "./TemplateJenisForm";
import ModalEamForm from "@app/components/Modals/ModalEamForm";

/** SERVICE */
import { API_PATH } from "@app/services/_path.service";

export default function TemplateJenisPage({ filterParams }: any) {
  // const [roleActions, setRoleActions] = useState<any>({});
  // console.log(filterParams?.id_scd_ref_ews_jenis);
  const dataSelected = useRef<any>();

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    //console.log("dataTableValue");
    let dataTableValue: any = [];

    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item?.number,
        id: item?.id_scd_ref_ews_template,
        nama: item?.nama,
        keterangan: item?.keterangan,
        point_type: item?.point_type,
        no_urut: item?.no_urut,
        status: item?.status,
      });
    });

    //console.log(dataTableValue);
    return dataTableValue;
  };

  const handleCheckedRows = (data: any) => {
    dataSelected.current = data;
  };

  const [modal, setModal] = useState<any>({
    approved: false,
    size: "md",
    title: `Template`,
    id_scd_ref_ews_jenis: filterParams?.id_scd_ref_ews_jenis,
  });

  /** HANDLE ADD */
  const handleAddClick = () => {
    setModal((prevState: any) => ({
      ...prevState,
      show: true,
    }));
  };

  return (
    <>
      {filterParams?.id_scd_ref_ews_jenis && (
        <TableDataJqxGridEam
          //AKSI
          addbtn={filterParams?.roleAccess?.create}
          updatebtn={filterParams?.roleAccess?.update}
          deletebtn={filterParams?.roleAccess?.delete}
          onClickAdd={handleAddClick}
          onClickUpdate={handleAddClick}
          //TABLE DATA
          sortBy={"no_urut,nama"}
          path={API_PATH().master.ews.scd_ref_ews_template}
          filterParams={filterParams}
          dataFieldsColsConfig={TEMPLATE_COLUMNS_JQ()}
          primaryKey={"id"}
          respDataApi={handleRespDataApi}
          filterable={true}
          onRowSelected={handleCheckedRows}
          exportbtn={false}
        />
      )}
      <ModalEamForm modalProps={modal}>
        <TemplateJenisForm paramid={filterParams?.id_scd_ref_ews_jenis} />
      </ModalEamForm>
    </>
  );
}
