
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { API_PATH } from '@app/services/_path.service';
import { PENGADAAN_SPK } from '@app/configs/react-table/siopak.columns.config';
// import BadgeStatus from '@app/components/Status/BadgeStatus';
// import TableDataUpdate from '@app/modules/Table/TableDataUpdate';
import TableDataUpdate from '@app/modules/Table/TableDataUpdateTree';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import CardWidget from "@app/components/Card/CardPage";
import UsulanFilter from "./PengadaanFilter";
import ModalFormWO from "@app/components/Modals/ModalFormWO";
import UploadFormPage from "./UploadFormPage";
import moment from "moment";
import { cdnUrl } from '@app/helper/cdn.helper';
// import PostingForm from "./PostingForm";
import BatalForm from "./BatalForm";
import GagalForm from "./GagalForm";

export default function CuacaPage() {
  const navigate = useNavigate();
  const path = API_PATH().master.siopak.pengadaan
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelectedtion, setDataSelected] = useState<any>();
  const [action, setAction] = useState<any>();

  const [columns, setColumns] = useState<any>(PENGADAAN_SPK());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});

  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction('delete')
  };

  const handleEdit = (item: any) => {
    navigate(`edit/${item?.id}`);
  };
  const handleClose = () => {
    // Close all modals

    setModalPosting((prevState: any) => ({
      ...prevState,
      show: false,
    }));

    setModalApprove({ ...modalApprove, show: false });
    setModalBatal({ ...modalBatal, show: false });
    setModalGagal({ ...modalGagal, show: false });

    // Remove the `id` parameter from the URL search parameters
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete("id");
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, "", newUrl);
  };
  const [modalPosting, setModalPosting] = useState<any>({
      approved: false,
      size: "s",
      title: `Upload Foto`,
    });

  const [modalApprove, setModalApprove] = useState<any>({
      approved: false,
      size: "s",
      title: `Approve SPK`,
    }); 
    const [modalBatal, setModalBatal] = useState<any>({
      approved: false,
      size: "s",
      title: `Batal SPK`,
    });
    const [modalGagal, setModalGagal] = useState<any>({
      approved: false,
      size: "s",
      title: `Gagal SPK`,
    });      
  const [detailID, setdetailID] = useState<any>();
  const handlePosting = (item: any) => {
    // if (item.current?.posting_wo === '1') {
    //   alert('Data yang sudah diposting tidak bisa diposting kembali.');
    //   return; // Stop further execution if already posted
    // }
    setdetailID(item.id);
    // setjenisGID(item.jenis_gangguan);
    // settanggalPID(item.tanggal_padam);
    // setperalatan(item.peralatan);
    setDataSelected(item);

    setModalPosting((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Add `id` parameter to URL
    const params = new URLSearchParams(location.search);
    params.set("id", item.id || "");
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };
  // const [detailApprove, setdetailApprove] = useState<any>();
  const [detailBatal, setdetailBatal] = useState<any>();
  const [detailGagal, setdetailGagal] = useState<any>();
  const handleApprove = (item: any) => {
    navigate(`approve/${item?.id}`);
  };
  // const handleApprove = (item: any) => {
  //   if (item.status === '2') {
  //     alert('Data yang sudah diapprove tidak bisa diapprove kembali.');
  //     return; // Stop further execution if already posted
  //   }
  //   setdetailID(item.id);
  //   setdetailApprove(item.status);
  //   setDataSelected(item);

  //   setModalApprove((prevState: any) => ({
  //     ...prevState,
  //     show: true,
  //   }));

  //   // Add `id` parameter to URL
  //   const params = new URLSearchParams(location.search);
  //   params.set("ids", item.id || "");
  //   navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  // };
  const handleBatal = (item: any) => {
    if (item.status === '3') {
      alert('Data yang sudah batal tidak bisa dibatalkan kembali.');
      return; // Stop further execution if already posted
    }
    setdetailID(item.id);
    setdetailBatal(item.status);
    setDataSelected(item);

    setModalBatal((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Add `id` parameter to URL
    const params = new URLSearchParams(location.search);
    params.set("ids", item.id || "");
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };
  const handleGagal = (item: any) => {
    if (item.status === '4') {
      alert('Data yang sudah gagal tidak bisa digagalkan kembali.');
      return; // Stop further execution if already posted
    }
    setdetailID(item.id);
    setdetailGagal(item.status);
    setDataSelected(item);

    setModalGagal((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Add `id` parameter to URL
    const params = new URLSearchParams(location.search);
    params.set("ids", item.id || "");
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };
  function getPathFromUrl(url: string): string {
    try {
      const urlObj = new URL(url);
      return urlObj.pathname; // Mengembalikan path URL tanpa domain
    } catch (error) {
      console.error('Invalid URL:', url);
      return url; // Kembali ke URL asli jika tidak valid
    }
  }
  /** MAP DATA FROM API RESPONSE */
  // const handleRespDataApi = (data: any) => {
  //   let dataTableValue: any = [];
  //   data?.forEach((item: any) => {
  //     dataTableValue.push({
  //       ...item,
  //       number: item.number,
  //       id: item?.id,
  //       upload_spk: item?.upload_spk
  //                 ? (
  //                   <div
  //                     dangerouslySetInnerHTML={{
  //                       __html: `<a href="${cdnUrl(item?.upload_spk)}" target="_blank" rel="noopener noreferrer" style="color: blue;">${getPathFromUrl((item?.judul))}</a>`,
  //                     }}
  //                   />
  //                 )
  //                 : '',
  //       status: item?.status,
  //       status_nama: item?.status === '1' ? "Draft" :
  //        item?.status === '2' ? "Disetujui" :
  //        item?.status === '3' ? "Batal" :
  //        item?.status === '4' ? "Gagal" :
  //        "-",
  //       action: (
  //         <div className="d-flex gap-2">
  //           {roleActions?.update && (
  //             <button
  //               className="btn btn-sm btn-primary"
  //               onClick={() => handleEdit(item)}
  //             >
  //               <i className="fas fa-edit"></i> Edit
  //             </button>
  //           )}
  //           {roleActions?.update && (
  //             <button
  //               className="btn btn-sm btn-secondary"
  //               onClick={() => handlePosting(item)}
  //             >
  //               <i className="fas fa-edit"></i> Upload
  //             </button>
  //           )}
  //           {roleActions?.delete && item?.status == 1 && (
  //             <button
  //               className="btn btn-danger" // Apply danger style for Delete
  //               onClick={() => handleDelete(item)}
  //             >
  //               <i className="fas fa-trash-alt"></i> Delete
  //             </button>
  //           )}
            
  //           {roleActions?.update && item.status == 1 && (
  //             <button
  //               className="btn btn-sm"
  //               style={{ backgroundColor: "#81C784", color: "white" }} // Custom gray color for Posting button
  //               onClick={() => handleApprove(item)}
  //             >
  //               <i className="fas fa-paper-plane"></i> Lanjut SPK
  //             </button>
  //           )}
  //           {roleActions?.update && item.status != 3 && (
  //             <button
  //               className="btn btn-sm"
  //               style={{ backgroundColor: "#FA8072", color: "white" }} // Custom gray color for Posting button
  //               onClick={() => handleBatal(item)}
  //             >
  //               <i className="fas fa-paper-plane"></i> Batal
  //             </button>
  //           )}
  //           {roleActions?.update && item.status != 4 && (
  //             <button
  //               className="btn btn-sm"
  //               style={{ backgroundColor: "#ff0000ff", color: "white" }} // Custom gray color for Posting button
  //               onClick={() => handleGagal(item)}
  //             >
  //               <i className="fas fa-paper-plane"></i> Gagal
  //             </button>
  //           )}
  //         </div>
  //       ),
  //     });
  //   });

  //   setDataRows(dataTableValue);
  // };

  /** MAP DATA FROM API RESPONSE KE FORMAT subRows — SUPPORT 100 LEVEL! */
const handleRespDataApi = (data: any) => {
  if (!data || data.length === 0) {
    setDataRows([]);
    return;
  }

  // Step 1: Simpan semua node ke map
  const nodeMap = new Map<string | number, any>();

  data.forEach((item: any) => {
    const row = {
      ...item,
      id: item.id,
      subRows: [], // semua punya subRows kosong dulu
      judul: item.judul, // pastikan judul ada
      upload_spk: item?.upload_spk
                ? (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: `<a href="${cdnUrl(item?.upload_spk)}" target="_blank" rel="noopener noreferrer" style="color: blue;">${getPathFromUrl((item?.judul))}</a>`,
                    }}
                  />
                )
                : '',
      status: item?.status,
      status_nama: item?.status === '1' ? "Draft" :
        item?.status === '2' ? "Disetujui" :
        item?.status === '3' ? "Batal" :
        item?.status === '4' ? "Gagal" :
        "-",
      action: (
        <div className="d-flex gap-2">
          {roleActions?.update && (
            <button
              className="btn btn-sm btn-primary"
              onClick={() => handleEdit(item)}
            >
              <i className="fas fa-edit"></i> Edit
            </button>
          )}
          {roleActions?.update && (
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => handlePosting(item)}
            >
              <i className="fas fa-edit"></i> Upload
            </button>
          )}
          {roleActions?.delete && item?.status == 1 && (
            <button
              className="btn btn-danger" // Apply danger style for Delete
              onClick={() => handleDelete(item)}
            >
              <i className="fas fa-trash-alt"></i> Delete
            </button>
          )}
          
          {roleActions?.update && item.status == 1 && (
            <button
              className="btn btn-sm"
              style={{ backgroundColor: "#81C784", color: "white" }} // Custom gray color for Posting button
              onClick={() => handleApprove(item)}
            >
              <i className="fas fa-paper-plane"></i> Lanjut SPK
            </button>
          )}
          {roleActions?.update && item.status != 3 && (
            <button
              className="btn btn-sm"
              style={{ backgroundColor: "#FA8072", color: "white" }} // Custom gray color for Posting button
              onClick={() => handleBatal(item)}
            >
              <i className="fas fa-paper-plane"></i> Batal
            </button>
          )}
          {roleActions?.update && item.status != 4 && (
            <button
              className="btn btn-sm"
              style={{ backgroundColor: "#ff0000ff", color: "white" }} // Custom gray color for Posting button
              onClick={() => handleGagal(item)}
            >
              <i className="fas fa-paper-plane"></i> Gagal
            </button>
          )}
        </div>
      ),
    };

    nodeMap.set(item.id, row);
  });

  // Step 2: Hubungkan parent-child (2 pass biar aman)
  const roots: any[] = [];

  nodeMap.forEach((node) => {
    if (!node.id_induk || node.id_induk === null || node.id_induk === undefined) {
      roots.push(node);
    } else {
      const parent = nodeMap.get(node.id_induk);
      if (parent) {
        parent.subRows.push(node);
      }
    }
  });

  setDataRows(roots);
};

 /** MAP DATA FROM API RESPONSE KE FORMAT subRows (React Table v7 Tree) */
// const handleRespDataApi = (data: any) => {
//   if (!data || data.length === 0) {
//     setDataRows([]);
//     return;
//   }

//   const nodeMap = new Map();
//   const roots: any[] = [];

//   data.forEach((item: any) => {
//     const row = {
//       ...item,
//       id: item.id,
//       subRows: [], // penting! jangan diisi apa-apa dulu

//       // Render kolom
//       upload_spk: item?.upload_spk
//       ? (
//         <div
//           dangerouslySetInnerHTML={{
//             __html: `<a href="${cdnUrl(item?.upload_spk)}" target="_blank" rel="noopener noreferrer" style="color: blue;">${getPathFromUrl((item?.judul))}</a>`,
//           }}
//         />
//       )
//       : '',
//       judul: item.judul, // pastikan judul ada di sini
//       status: item?.status,
//       status_nama: item?.status === '1' ? "Draft" :
//         item?.status === '2' ? "Disetujui" :
//         item?.status === '3' ? "Batal" :
//         item?.status === '4' ? "Gagal" :
//         "-",
//       action: (
//         <div className="d-flex gap-2">
//           {roleActions?.update && (
//             <button
//               className="btn btn-sm btn-primary"
//               onClick={() => handleEdit(item)}
//             >
//               <i className="fas fa-edit"></i> Edit
//             </button>
//           )}
//           {roleActions?.update && (
//             <button
//               className="btn btn-sm btn-secondary"
//               onClick={() => handlePosting(item)}
//             >
//               <i className="fas fa-edit"></i> Upload
//             </button>
//           )}
//           {roleActions?.delete && item?.status == 1 && (
//             <button
//               className="btn btn-danger" // Apply danger style for Delete
//               onClick={() => handleDelete(item)}
//             >
//               <i className="fas fa-trash-alt"></i> Delete
//             </button>
//           )}
          
//           {roleActions?.update && item.status == 1 && (
//             <button
//               className="btn btn-sm"
//               style={{ backgroundColor: "#81C784", color: "white" }} // Custom gray color for Posting button
//               onClick={() => handleApprove(item)}
//             >
//               <i className="fas fa-paper-plane"></i> Lanjut SPK
//             </button>
//           )}
//           {roleActions?.update && item.status != 3 && (
//             <button
//               className="btn btn-sm"
//               style={{ backgroundColor: "#FA8072", color: "white" }} // Custom gray color for Posting button
//               onClick={() => handleBatal(item)}
//             >
//               <i className="fas fa-paper-plane"></i> Batal
//             </button>
//           )}
//           {roleActions?.update && item.status != 4 && (
//             <button
//               className="btn btn-sm"
//               style={{ backgroundColor: "#ff0000ff", color: "white" }} // Custom gray color for Posting button
//               onClick={() => handleGagal(item)}
//             >
//               <i className="fas fa-paper-plane"></i> Gagal
//             </button>
//           )}
//         </div>
//       ),
//     };

//     // Simpan ke map
//     nodeMap.set(item.id, row);

//     if (!item.id_induk) {
//       roots.push(row);
//     } else {
//       const parent = nodeMap.get(item.id_induk);
//       if (parent) {
//         parent.subRows.push(row);
//       }
//     }
//   });

//   setDataRows(roots);
// };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("pengadaan")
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
      add={roleActions?.create} 
      columns={columns} 
      setColumns={setColumns} 
      exporting={true}
      title='SIOPAK - Pengadaan'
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
          action={action}
          // rowSelectType={"radio"}
          path={path}
          filterParams={{
            sort_by: '-tanggal_nodin',
            datum_after: moment()
                        .add(-3, "day")
                        .startOf("day")
                        .format("YYYY-MM-DD"),
                      datum_before: moment()
                        .add(14, "day")
                        .endOf("day")
                        .format("YYYY-MM-DD"),
            }}
          selected={dataSelectedtion}
          pagingPresistance={false}
          deleteConfirmation
          ids="ids"
          // tree={true}                 // INI YANG BARU – AKTIFKAN TREE MODE
          // treeKey="id_induk"          // NAMA FIELD induknya (id_induk)
      /> 
      <ModalFormWO modalProps={{ ...modalPosting, setShow: handleClose }}>
        
        <UploadFormPage
          handleClose={handleClose}
          // dataSelected={dataSelected}
          isAlreadyGangguanID={detailID}
        />
      </ModalFormWO> 
      {/* <ModalFormWO modalProps={{ ...modalApprove, setShow: handleClose }}>
        <PostingForm
          handleClose={handleClose}
          isAlreadyPosted={detailApprove}
          isAlreadyGangguanID={detailID}
          // dataSelected={dataSelectedtion}
        />
      </ModalFormWO> */}
      <ModalFormWO modalProps={{ ...modalBatal, setShow: handleClose }}>
        <BatalForm
          handleClose={handleClose}
          isAlreadyPosted={detailBatal}
          isAlreadyGangguanID={detailID}
          // dataSelected={dataSelectedtion}
        />
      </ModalFormWO>
      <ModalFormWO modalProps={{ ...modalGagal, setShow: handleClose }}>
        <GagalForm
          handleClose={handleClose}
          isAlreadyPosted={detailGagal}
          isAlreadyGangguanID={detailID}
          // dataSelected={dataSelectedtion}
        />
      </ModalFormWO>
    </>
  )
}
