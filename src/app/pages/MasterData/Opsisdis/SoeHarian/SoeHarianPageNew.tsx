
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom';
import { API_PATH } from '@app/services/_path.service';
import { SOE_HARIAN } from '@app/configs/react-table/master-opsisdis.columns.config';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import TableDataUpdate from '@app/modules/Table/TableDataUpdate';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import { cdnUrl } from '@app/helper/cdn.helper';
import UsulanFilter from "./SoeHarianFilter";
import CardWidget from "@app/components/Card/CardPage";

export const injectTgrFolder = (path: string): string => {
  if (!path) return path;

  // ⛔ KECUALI rks
  if (path.includes("/portal/soe/rks/")) return path;

  // ⛔ kalau sudah tgr, jangan diubah
  if (path.includes("/portal/soe/tgr/")) return path;

  // ✅ sisipkan tgr
  return path.replace(
    /^\/portal\/soe\//,
    "/portal/soe/tgr/"
  );
};


export default function CuacaPage() {
  // const navigate = useNavigate();
  const path = API_PATH().cdn.cdndownload
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelectedtion, setDataSelected] = useState<any>();
  // const [action, setAction] = useState<any>();
  console.log(setDataSelected);
  const [columns, setColumns] = useState<any>(SOE_HARIAN());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});
  console.log(roleActions);
  // function getPathFromUrl(url: string): string {
  //   try {
  //     const urlObj = new URL(url);
  //     return urlObj.pathname; // Mengembalikan path URL tanpa domain
  //   } catch (error) {
  //     console.error('Invalid URL:', url);
  //     return url; // Kembali ke URL asli jika tidak valid
  //   }
  // }
  // const handleDelete = (item: any) => {
  //   setDataSelected(item);
  //   setAction('delete')
  // };

  // const handleEdit = (item: any) => {
  //   navigate(`edit/${item?.id}`);
  // };

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item.number,
        id: item?.id,
        url: item?.url ? (
          <a
            href={cdnUrl(injectTgrFolder(item.url))}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "blue" }}
          >
            {injectTgrFolder(item.url)}
          </a>
        ) : "",
        status: (<BadgeStatus status={item?.status}></BadgeStatus>),
        // action: (
        //   <div className="d-flex gap-2">
        //     {roleActions?.update && (
        //       <button
        //         className="btn btn-sm btn-primary"
        //         onClick={() => handleEdit(item)}
        //       >
        //         <i className="fas fa-edit"></i> Edit
        //       </button>
        //     )}
        //     {roleActions?.delete && (
        //       <button
        //         className="btn btn-danger" // Apply danger style for Delete
        //         onClick={() => handleDelete(item)}
        //       >
        //         Delete
        //       </button>
        //     )}
        //   </div>
        // ),
      });
    });

    setDataRows(dataTableValue);
  };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("soe-harian")
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      create: ROLE_ACTION(roleAccess, 'create'),
      update: ROLE_ACTION(roleAccess, 'update'),
      delete: ROLE_ACTION(roleAccess, 'delete'),
    };
    setRoleActions(roleAct);
    if (!roleAct?.delete && !roleAct?.update) {
      cols = cols?.filter((item: any) => {
        return item?.accessor != "action"
      })
    }
    setDataColumns(cols);
  }, [columns]);

  return (
    <>
      <TableDataListAction 
      // add={roleActions?.create} 
      add={false}
      columns={columns} 
      setColumns={setColumns} 
      exporting={false}
      title='Fasop - Dokumen - Soe Harian'
       />
      <br></br>
        <br></br>
      <CardWidget>
        <UsulanFilter />
      </CardWidget>
      {/* <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={path}
        primaryKey={'id'}
        deleteConfirmation
        action={action}
        selected={dataSelectedtion}
        onCloseModal={setAction}
      /> */}
      <TableDataUpdate
          columnsConfig={dataColumns}
          respDataApi={handleRespDataApi}
          rowData={dataRows}
          primaryKey={"id"}
          // rowSelect={true}
          // action={action}
          // rowSelectType={"radio"}
          path={path}
          filterParams={{
            folder: 'soe',
            sort_by: '-tanggal_gangguan',
            }}
          selected={dataSelectedtion}
          pagingPresistance={false}
          deleteConfirmation
          ids="ids"
      />  
    </>
  )
}
