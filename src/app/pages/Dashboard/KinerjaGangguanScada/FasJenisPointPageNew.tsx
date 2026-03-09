import React, { useState, useEffect, useCallback,useRef } from "react";
/** COMPONENTS */
import TableDataPointtypeNew from "@app/modules/Table/TableDataPointtypeNew";
import TableDataListActiondashboard from "@app/modules/Table/TableDataListActiondashboard";
import { JENIS_POINT_COLUMNS } from "./master-fasop.columns.config";
// import { Form } from "react-bootstrap";
import { API_PATH } from "@app/services/_path.service";
import { truncate, sortBy,get } from "lodash";
import * as XLSX from "xlsx";

import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';
// import FasJenisPointDetailPage from "./FasJenisPointDetailPageJQ";
// import ModalForm from "@app/components/Modals/ModalForm";
// import FasJenisPointFormPage from "./JenisPointForm";

// import { useSelector } from "react-redux";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { get } from 'lodash';

import { JENIS_POINT_DETAIL_COLUMNS_JQ } from './master-fasop.columns.config';
import BadgeStatus from "@app/components/Status/BadgeStatus";
import { useSearchParams } from "react-router-dom";
import { Tab, Tabs } from 'react-bootstrap';

export default function FasJenisPointPage() {

  // const { activePaging, closeModal } = useSelector((state: any) => state.ui);
  // const [selectedTab, setSelectedTab] = useState("valid");

  const [searchParams, setSearchParams] = useSearchParams();
  const [columns, setColumns] = useState<any>(JENIS_POINT_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  const [rowSelected, setRowSelected] = useState<any>({
    // nama_induk_pointtype: pointTypeSearchParams,
  });


  const dataSelected = useRef<any>();
  // const [action, setAction] = useState<string>();
  // const [roleActions, setRoleActions] = useState<any>({});

  // const navigate = useNavigate();

  /** MODAL JENIS POINT */
  // const [modal, setModal] = useState<any>({
  //   approved: false,
  //   size: "lg",
  //   title: `Jenis Point`,
  // });

  /** DELETE HANDLING */

  /** RESP DATA API HANDLER */
  const handleRespDataApi = useCallback((data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        number: item?.number,
        id:item?.id,
        point_number: item?.point_number,
        nama_pointtype: item?.nama_pointtype,
        nama_dcc: item.nama_dcc,
        nama_up3: item.nama_up3,
        path1: item.path1,
        path2: item?.path2,
        path3: item.path3,
        path4: item?.path4,
        path5: item.path5,
        datum_2: item.datum_2,
        status_2: item.status_2,
        durasi: item.durasi,
        keterangan:item?.keterangan,
        kesimpulan:item?.kesimpulan
      });
    });
    return dataTableValue;
  }, []);
  


  /** EDIT HANDLING */
  
  const remappedTreeJaringanData = (tree: any, parent: any = null, level = 0) => {
    return tree
      ? tree.map((item: any) => {
          return {
            key: (item as any)?.key,
            id: item.id_pointtype,
            // nama_induk_pointtype: item.nama_pointtype,
            nama_pointtype: item.nama_pointtype,
            jumlah_point: item.jumlah_point,
            jumlah_normal: item.jumlah_normal,
            jumlah_ggn: item?.jumlah_ggn,
            avability: item?.avability,
            parentPointType: parent?.nama_pointtype || null, // Tambahkan informasi induk
            
            // group_telegram: item?.telegram_group?.nama,
            status: <BadgeStatus status={item?.status}></BadgeStatus>,
            format_pesan: truncate(item.format_pesan, { length: 50 }),
            subRows: sortBy(
              remappedTreeJaringanData(item.children, item, level + 1), // Pass the current item as parent
              (subItem) => subItem.nama_pointtype
            ),
          };
        })
      : undefined;
  };


  const handleRespDataApitree = (data: any) => {
    const dataRows = remappedTreeJaringanData(data);
    setDataRows(dataRows);
  };

   /** COLUMN SHOW HIDE EVENT HANDLE */
   useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("jenis-point");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      create: ROLE_ACTION(roleAccess, "create"),
      update: ROLE_ACTION(roleAccess, "update"),
      delete: ROLE_ACTION(roleAccess, "delete"),
    };

    if (!roleAct?.delete && !roleAct?.update) {
      cols = cols?.filter((item: any) => {
        return item?.accessor != "action";
      });
    }
    setDataColumns(cols);
  }, [columns]);

         // let nama_induk_pointtype = rowSelected.nama_induk_pointtype
         const handleSelectedRows = (v: any) => {
          const selected = get(v, "0");
          if (selected) {
            let rowParams: any = {};
        
            if (selected.subRows && selected.parentPointType) {
              // Jika ini adalah child
              const parentPointType = selected.parentPointType;
              rowParams = {
                nama_induk_pointtype: parentPointType,
                nama_pointtype: selected.nama_pointtype,
              };
            } else {
              // Jika ini adalah parent
              rowParams = {
                nama_induk_pointtype: selected.nama_pointtype,
                nama_pointtype: null,
              };
            }
        
            // Memperbarui state dengan row yang dipilih
            setRowSelected(rowParams);
        
            // Menambahkan parameter ke URL menggunakan URLSearchParams
            searchParams.set("nama_induk_pointtype", rowParams.nama_induk_pointtype);
        
            // Hanya menambahkan nama_pointtype jika tidak null
            if (rowParams.nama_pointtype !== null) {
              searchParams.set("nama_pointtype", rowParams.nama_pointtype);
            } else {
              searchParams.delete("nama_pointtype"); // Hapus jika null
            }
        
            // Memperbarui URL tanpa reload
            setSearchParams(searchParams);
          }
        };
        
        
             
  const handleRowSelected = (data: any) => {
    dataSelected.current = data;
}

    /** EXPORT DATA FUNCTION */
    const handleExportData = (exportType: any) => {
      // Flatten the tree data recursively, including sub-rows
      const flattenTreeData = (data: any, parent: any = null) => {
        let flatData: any = [];
        data.forEach((item: any) => {
          // Destructure and exclude the unwanted fields
          const { subRows, ...row } = item; // Only keep subRows and the rest of the row properties
    
          // Create a new object excluding the unwanted fields
          const { key, id, parentPointType, tampil_dashboard, kirim_telegram, status, format_pesan, induk,level, ...filteredRow } = row;
    
          parentPointType
          id
          key
          tampil_dashboard
          status
          kirim_telegram
          format_pesan
          induk
          level
          
         // Push the relevant data to flatData, excluding 'Induk'
         flatData.push({
          ...filteredRow, // Include only the desired properties
          // Optionally add indentation or a marker for sub-rows
          nama_pointtype: parent ? `    ${filteredRow.nama_pointtype}` : filteredRow.nama_pointtype, // Add space for indentation
        });
  
        // Recursively flatten sub-rows
        if (subRows && subRows.length > 0) {
          flatData = flatData.concat(flattenTreeData(subRows, item));
        }
      });
      return flatData;
    };
  
    // Retrieve the data from `dataRows`
    const flattenedData = flattenTreeData(dataRows);
  
    // Convert data to worksheet and workbook
    const worksheet = XLSX.utils.json_to_sheet(flattenedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Jaringan");
  
    // Adjust column widths for better visibility
    const columnWidths = [
      { wpx: 150 }, // Adjust width for the first column
      { wpx: 100 }, // Adjust width for the second column
      { wpx: 150 }, // Adjust width for the third column
      { wpx: 200 }, // Adjust width for the fourth column
      { wpx: 200 }, // Adjust width for the fifth column
      { wpx: 100 }, // Adjust width for the sixth column
      { wpx: 200 }, // Adjust width for the seventh column
      { wpx: 100 }, // Adjust width for the eighth column (optional)
      // { wpx: 100 }, // Remove or comment this out if 'Level' is not needed
    ];
  
    // Apply column widths to the worksheet
    worksheet['!cols'] = columnWidths;
  
    // Define file name based on export type
    const fileName =
      exportType === "excel"
        ? "Gangguan_Peralatan_Scada.xlsx"
        : `Gangguan_Peralatan_Scada_${new Date().toISOString()}.xlsx`;
  
    // Save the file as Excel
    XLSX.writeFile(workbook, fileName);
  };
    

  return (
    <>
     <TableDataListActiondashboard
        add={false}
        column={false}
        columns={columns}
        setColumns={setColumns}
        handleExportData={handleExportData}
      ></TableDataListActiondashboard>

      <TableDataPointtypeNew
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApitree}
        rowData={dataRows}
        filterParams={{status :'1'}}
        path={API_PATH().master.fasop.gangguan_scada_rekap}
        primaryKey={"id"}
        selected={dataSelected}
        rowSelect={true}
        rowSelectType={"radio"}
        onCheckedRows={handleSelectedRows}

        
      ></TableDataPointtypeNew>
      <hr className="my-4" />
   
         {/* <FasJenisPointDetailPage
           filterParams={filteralus}
          filterParams={{
            //  Tetap tampilkan nama_induk_pointtype dan nama_pointtype berdasarkan kondisi
         nama_induk_pointtype: rowSelected.nama_induk_pointtype,
            nama_pointtype: rowSelected.nama_pointtype ?? null // Mengatur nama_pointtype ke null jika tidak ada
        }}
        /> */}

{rowSelected && rowSelected.nama_induk_pointtype && (
          <Tabs defaultActiveKey="table" id="detail-tabs">
      
                             <Tab eventKey="table" title="Detail List Gangguan">
            <TableDataJqxGridNew
              reloadbtn={true}
              path={API_PATH().master.fasop.gangguan_scada}
              filterParams={{
                kesimpulan: "INVALID",
                nama_induk_pointtype: rowSelected.nama_induk_pointtype,
                nama_pointtype: rowSelected.nama_pointtype || null,
              }}
              dataFieldsColsConfig={JENIS_POINT_DETAIL_COLUMNS_JQ()}
              primaryKey={"id"}
              respDataApi={handleRespDataApi}
              filterable={true}
              onRowSelected={handleRowSelected}
              exportbtn={true}
              editable={true}
            />
            
          </Tab>
       
        
            <Tab eventKey="details" title="Detail List Normal">
            <TableDataJqxGridNew
              reloadbtn={true}
              path={API_PATH().master.fasop.gangguan_scada}
              filterParams={{
                kesimpulan: "VALID",
                nama_induk_pointtype: rowSelected.nama_induk_pointtype,
                nama_pointtype: rowSelected.nama_pointtype || null,
              }}
              dataFieldsColsConfig={JENIS_POINT_DETAIL_COLUMNS_JQ()}
              primaryKey={"id"}
              respDataApi={handleRespDataApi}
              filterable={true}
              onRowSelected={handleRowSelected}
              exportbtn={true}
              editable={true}
            />
          </Tab>
          
        </Tabs>
      )}

      {/* <ModalForm modalProps={modal}>
        <FasJenisPointFormPage />
      </ModalForm> */}
    </>
  );
}
