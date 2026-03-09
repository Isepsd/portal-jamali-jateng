import React, { useMemo, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Rnd } from "react-rnd";

import ReactTable from '@app/components/ReactTableTreeApkt';
import Pagination from '@app/components/Pagination/Pagination';
import ModalPornas from "./ModalPornas"
import { useApp } from '@app/context/AppContext';
// import { useForm, Controller, useWatch } from "react-hook-form";
// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { getAllByPath, getAllDownload, putByPath } from '@app/services/main.service';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { MONITORING_APKT_DETAIL_PORNAS } from '@app/configs/react-table/apkt.columns.config'
// import Select from 'react-select';
// import { ReactSelectStyle } from '@app/configs/react-select.config';
import {  get, unionBy } from 'lodash';
import BadgeStatusKirimPornas from '@app/components/Status/BadgeStatusKirimPornas';
import { Button, ButtonGroup,  Dropdown, OverlayTrigger, Tooltip } from 'react-bootstrap';

import { nanoid } from "@reduxjs/toolkit";
import fileDownload from 'js-file-download';
import moment from 'moment';
import { notificationTemplate } from '@app/helper/notificationTemplate';

import { addNotification } from '@app/store/notification/notification.action';
import { useDispatch } from 'react-redux';
import BadgeStatusListrikPornas from '@app/components/Status/BadgeStatusListrikPornas';
import BadgeStatusMappingPornas from '@app/components/Status/BadgeStatusMappingPornas';
import { API_PATH } from '@app/services/_path.service';
export default function TableUpdateJaringanTree({
  move = true,
  rowSelect = true,
  rowSelectType = "checkbox",
  onCheckedRows ,
  rowSelectedInduk ,
    filterparams= {},
}: ITreeJaringan) {
  const source = axios.CancelToken.source();
console.log("rowSelectedInduk",rowSelectedInduk)
  const { searchValue } = useApp();
 const dispatch = useDispatch();

 const [checkedRows, setCheckedRows] = useState<any>([]);
  const [checkedRowsKey, setCheckedRowsKey] = useState<any>({});

  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };
const [showKirimModal, setShowKirimModal] = useState(false);
const [showTidakKirimModal, setShowTidakKirimModal] = useState(false);

// --- State ---
// const [selectedRows, setSelectedRows] = useState<any[]>([]);
const [detailList, setDetailList] = useState<any[]>([]);
// const [selectedChildren, setSelectedChildren] = useState<any[]>([]);

// fallback id generator kalau baris tidak punya id_ref_lokasi
const uidRef = React.useRef(0);
const genId = () => `win-${++uidRef.current}`;

// ambil semua children dari induk yang dipilih
const selectedChildrenData = rowSelectedInduk?.flatMap((r:any) => r.children ?? []) ?? [];

// --- Lihat Detail ---
const handleDetailClick = () => {
  if (selectedChildrenData.length === 0) {
    alert("Pilih minimal satu baris untuk melihat detail");
    return;
  }

  const details = selectedChildrenData.map((d: any) => {
    const safeId =
      d?.id_ref_lokasi ??
      d?.id ??
      d?.id_lokasi ??
      d?.key ??
      `${d?.ssot_number}-${genId()}`; // fallback unik

    return {
      id: String(safeId),
      nama_lokasi: d?.nama_lokasi,
      kode_aset_apkt: d?.kode_aset_apkt,
      ssot_number: d?.ssot_number,
      apd_code: d?.ssot_number || d?.kode_aset_apkt,
      jenis_lokasi: d?.jenis_lokasi,
      kirim_pornas: d?.kafka === 1 ? "YA" : "TIDAK",
      tab: "info",
    };
  });

  setDetailList(prev => {
    const exists = new Set(prev.map(p => p.id));
    const onlyNew = details.filter((d:any) => !exists.has(d.id));
    return [...prev, ...onlyNew];
  });
};
// helper untuk update kafka ke backend
const updateKafkaStatus = async (
  data: { id_ref_lokasi: string; nama_lokasi: string }[],
  kafkaValue: number
) => {
  try {
    for (const { id_ref_lokasi, nama_lokasi } of data) {
      await putByPath(
        `${API_PATH().master.jaringan.ref_lokasi}`, // endpoint
        { kafka: kafkaValue, nama_lokasi },            // ✅ payload ada kafka + nama_lokasi
        id_ref_lokasi,
        source.token
      );
    }
    dispatchNotification(
      `Berhasil update ${data.length} data menjadi kafka=${kafkaValue}`,
      "success"
    );
     getAllData();
  } catch (err) {
    dispatchNotification("Gagal update data", "danger");
  }
};

// --- Kirim Pornas ---
const handleKirimPornas = () => {
  if (selectedChildrenData.length === 0) {
    alert("Pilih minimal satu baris untuk kirim Pornas");
    return;
  }
  setShowKirimModal(true);
};

// --- Tidak Kirim Pornas ---
const handleTidakKirimPornas = () => {
  if (selectedChildrenData.length === 0) {
    alert("Pilih minimal satu baris untuk tidak kirim Pornas");
    return;
  }
  setShowTidakKirimModal(true);
};





  const [loading, setLoading] = useState<boolean>();
  const [loadingDownload, setLoadingDownload] = useState<boolean>();
    const exportOptionsDefault = [
    { label: 'CSV', type: 'csv' },
    { label: "MS-Excel", type: "xlsx" },
  ];
  const [pagination, setPagination] = useState({
    perPage: 10,
    offset: 0,
    currentPage: 0,
    pageCount: 0,
    totalData: 0,
    marginPagesDisplayed: 2,
    pageRangeDisplayed: 7,
  });

  const initFilters = {
    keyword: '',
    order: 'asc',
    id_ref_lokasi: undefined,
  };

  const [filters, setFilters] = useState<any>(initFilters);


  
  let exportingOptions="all"


 
  /** DATA RESP */
  const [data, setData] = useState<any>([]);

  /** INIT DATA TREE */
  const remappedTreeJaringanData = (tree: any, level = 0) => {
    return tree
      ? tree?.map((d: any) => {
        return {
          nama_lokasi: d?.nama_lokasi,
          id: d?.id_ref_lokasi,
          id_ref_jenis_lokasi: d?.nama_jenis_lokasi,
          jenis_lokasi: d?.jenis_lokasi,
          kode_aset_apkt: d?.kode_aset_apkt,
          fungsi_lokasi: d?.fungsi_lokasi,
          ssot_number: d?.ssot_number,
          apd_code: d?.ssot_number || d?.kode_aset_apkt,
          status_mapping: (<BadgeStatusMappingPornas status={d?.id_scd_load}></BadgeStatusMappingPornas>),
          status_listrik: (<BadgeStatusListrikPornas status={d?.status_listrik}></BadgeStatusListrikPornas>),
          kafka: (<BadgeStatusKirimPornas status={d?.kafka}></BadgeStatusKirimPornas>),
          jenis_laporan: d?.jenis_laporan,
          no_tiang: d?.no_tiang,
          tgl_padam: d?.tgl_padam,
          alamat: d?.alamat,
          coverage: d?.coverage,
          subRows: remappedTreeJaringanData(d?.children, level + 1),
          level: level,
        };
      })
      : undefined;
  };


    const [columns] = useState<any>(
      move
        ? MONITORING_APKT_DETAIL_PORNAS()
        : (MONITORING_APKT_DETAIL_PORNAS() as any)
          .map((col: any) => {
            return col;
          })
          .filter((f: any) => f?.accessor != 'action')
    );

    

  const [dataColumns, setDataColumns] = useState<any>([]);

  useEffect(() => {
    setFilters((prevState: any) => ({
      ...prevState,
      search: searchValue,
    }));
  }, [searchValue]);

  const dataTable = useMemo(() => data, [data]);
const handleFilterChange = async (column: any, e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value || undefined;
    
    // Pastikan untuk memperbarui state filter untuk setiap kolom
    setFilters((prev: any) => ({
      ...prev,
      [column.id]: value,  // Menyimpan nilai filter untuk kolom yang diubah
    }));
    
    // Set filter untuk kolom tertentu
    column.setFilter(value);
    
    // Reset pagination ke halaman pertama ketika filter berubah
    setPagination((prev: any) => ({
      ...prev,
      currentPage: 0,  // Reset ke halaman pertama pada perubahan filter
    }));
  
    // Buat params yang diperbarui, termasuk filter dan pagination
    const updatedParams = {
        page: pagination.currentPage + 1,
        limit: pagination.perPage,
        ...filters,
      [column.id]: value,  // Menambahkan filter untuk kolom yang diubah
    };
  
    try {
      setLoading(true);
      const req: any = await getAllByPath( 'master/jaringan/tree-jaringan', updatedParams, source.token);
      const { results }: any = req;

      const dataLength = results ? results.length : 0;

      if (dataLength > 0) {
        const dataResults: any = results;
        let data = remappedTreeJaringanData(get(dataResults, '[0]')?.children);

        setData(data ? data : []);
      } else {
        setData([]);
        setPagination((prevState) => ({
          ...prevState,
          pageCount: 1,
          totalData: 0,
        }));
      }

      setLoading(false);
    } catch (err: any) {
      setLoading(false);
    }
  }; 
  /** GET DATA PAGINATION */
const getAllData = async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    try {
      const params = {
        page: pagination.currentPage + 1,
        limit: pagination.perPage,
        ...filters,
        ...filterparams,
      };

      delete params.order;

      const req: any = await getAllByPath(
        'master/jaringan/tree-jaringan',
        params,
        source.token
      );

      const { results }: any = req;

      const dataLength = results ? results.length : 0;

if (dataLength > 0) {
  const dataResults: any = results;

  // Proses seluruh root node, tanpa langsung ambil children
  const data = remappedTreeJaringanData(dataResults);

  setData(data ? data : []);
} else {
  setData([]);
  setPagination((prevState) => ({
    ...prevState,
    pageCount: 1,
    totalData: 0,
  }));
}


      setLoading(false);
    } catch (err: any) {
      setLoading(false);
    }
  }; 
  
  
  const getAllDataExportData = async (export_type: any) => {
          await new Promise((resolve) => setTimeout(resolve, 300));
          // const filterParamUrl = Object.fromEntries(
          //   new URLSearchParams(window.location.search).entries()
          // );
             const params = {
        page: pagination.currentPage + 1,
        limit: pagination.perPage,
        ...filters,
      };

          // jqxLoader.current?.open();
  
          try {
            let req: any = await getAllDownload('master/jaringan/tree-jaringan', params, source.token);
            /** RESET EXPORT */
            const dataBlob = req?.data;
            const headers = req?.headers;
            let content: string = headers["content-disposition"];
            const filename = content
              .replace("attachment; filename=", "")
              .replaceAll('"', "");
            fileDownload(
              dataBlob,
              `${moment().format("YYYY-MM-DD HH_mm_ss")}_${
                filename.includes(export_type)
                  ? filename
                  : `${filename}.${export_type}`
              }`
            );
            // jqxLoader.current?.close();
             setLoadingDownload(false);
          } catch (error: any) {
            let message: string = error?.response
              ? `, ${error?.response?.data?.message}`
              : error?.response?.data?.config?.statusText;
            dispatchNotification(
              `Gagal export / download data : ${message}`,
              "danger"
            );
             setLoadingDownload(false);
            // jqxLoader.current?.close();
          }
        };
  /**
   * ! Pagination
   * @param e
   */

  const saveToLocalStorage = (key: string, data: any) => {
      localStorage.setItem(key, JSON.stringify(data));
    };
    const handleRowsChecked = (checked: any) => {
    if (!checked || !Array.isArray(checked)) return;
  
    // ===== Radio =====
    if (rowSelectType === 'radio') {
      const selected = checked[0];
      if (selected) {
        setCheckedRows([selected]);
        setCheckedRowsKey({ [selected.key || selected.id]: true });
        saveToLocalStorage('checkedRows', [selected]);
        if (onCheckedRows) onCheckedRows([selected]);
      }
      return;
    }
  
    // ===== Checkbox =====
    // Gunakan fallback key jika tidak ada
    const validChecked = checked?.filter((item: any) => item && (item.key || item.id));
    if (!validChecked || validChecked.length === 0) {
      setCheckedRows([]);
      setCheckedRowsKey({});
      saveToLocalStorage('checkedRows', []);
      if (onCheckedRows) onCheckedRows([]);
      return;
    }
  
    // Tambahkan currentPage supaya bisa paging
    const listsUpdate = validChecked.map((item: any) => ({
      ...item,
      page: pagination?.currentPage,
    }));
  
    // Gabungkan dengan checkedRows sebelumnya, unik berdasarkan 'id'
    const updateChecked = unionBy(listsUpdate, checkedRows || [], 'id');
    setCheckedRows(updateChecked);
    saveToLocalStorage('checkedRows', updateChecked);
  
    // Update key untuk state
    const checkedKeys: Record<string, boolean> = {};
    updateChecked.forEach((item: any) => {
      const rowKey = item.key || item.id;
      if (rowKey) checkedKeys[rowKey] = true;
    });
    setCheckedRowsKey(checkedKeys);
  
    // Kirim ke parent
    if (onCheckedRows) onCheckedRows(updateChecked);
  };
  
      
  const handlePaginationClick = (e: any) => {
    const selectedPage = e.selected;
    const offset = selectedPage * pagination.perPage;

    setPagination((prevState) => ({
      ...prevState,
      offset: offset,
      currentPage: selectedPage,
    }));
  };

  const handleSort = useCallback(({ sortBy }: any) => {
    if (sortBy.length > 0) {
      setFilters((prevState: any) => ({
        ...prevState,
        sort_by: sortBy[0]['id'],
        order: sortBy[0]['desc'] ? 'desc' : 'asc',
      }));
    }
  }, []);



  /** READ PAGINATION AND FILTER CHANGE */
const memoFilterParams = useMemo(() => filterparams, [JSON.stringify(filterparams)]);

useEffect(() => {
  if (memoFilterParams?.id_ref_lokasi) {
    getAllData();
  }
}, [pagination?.currentPage, filters, memoFilterParams]);


  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    const cols = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);


  
   const handleReload = () => {
   
    getAllData();
  };



  return (
    <>
    
      <TopBarLoader isLoading={loading} />
         
        
       
        <br />
        <br />
      {/* <TableDataListAction
        columns={columns}
        setColumns={setColumns}
        childrenPosition='left'
        add={false}
        title={"Manuver Tree Jaringan"}
      >
    
      </TableDataListAction> */}
        <div style={{ background: 'linear-gradient(135deg, #919797ff, #4682b4)',  borderRadius: '8px', padding: '15px', display: 'flex',   boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Left side for the title */}
            <div style={{ fontWeight: 'bold', fontSize: '20px', color: 'white', flex: 2 }}>
            Tree Jaringan
            </div>
            <ButtonGroup className="ms-2" aria-label="Basic example">
{(rowSelectedInduk?.flatMap((r:any) => r.children ?? []).length ?? 0) > 0 && (
  <>
    <OverlayTrigger placement="top" overlay={<Tooltip>Lihat Detail</Tooltip>}>
      <Button variant="" onClick={handleDetailClick}>
        <i className="fa fa-eye"></i>
      </Button>
    </OverlayTrigger>

    <OverlayTrigger placement="top" overlay={<Tooltip>Kirim ke Pornas</Tooltip>}>
      <Button variant="" onClick={handleKirimPornas}>
        <i className="fa fa-paper-plane"></i>
      </Button>
    </OverlayTrigger>

    <OverlayTrigger placement="top" overlay={<Tooltip>Tidak Kirim ke Pornas</Tooltip>}>
      <Button variant="" onClick={handleTidakKirimPornas}>
        <i className="fa fa-ban"></i>
      </Button>
    </OverlayTrigger>
  </>
)}
<OverlayTrigger placement="top" overlay={<Tooltip>Reload Data</Tooltip>}>
    <Button
      variant=""
      onClick={handleReload}
      style={{
        borderTopRightRadius: 0,
        borderBottomRightRadius: 0,
      }}
    >
      <i className="fas fa-sync-alt"></i>
    </Button>
  </OverlayTrigger>

  <OverlayTrigger placement="top" overlay={<Tooltip>Download Data</Tooltip>}>
    <Dropdown className="hide-toogle">
      <Dropdown.Toggle
        variant=""
        id="dropdown-download"
        className="dropdown-group border-radius-left-0"
        style={{
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
        }}
        disabled={loadingDownload}
      >
        <i className="fa fa-download"></i>
        {loadingDownload && (
          <i className="fas fa-circle-notch fa-spin ms-2"></i>
        )}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        {exportOptionsDefault
          .filter(
            (f: any) =>
              exportingOptions == "all" ||
              exportingOptions?.includes(f.type)
          )
          .map((d: any) => (
            <Dropdown.Item
              key={nanoid()}
              onClick={() => getAllDataExportData(d.type)}
            >
              {d.label}
            </Dropdown.Item>
          ))}
      </Dropdown.Menu>
    </Dropdown>
  </OverlayTrigger>
</ButtonGroup>
                  </div>  

          <br></br>
          <br></br>
          

      <ReactTable
        rowSelect={rowSelect}
        rowSelectType={rowSelectType}
        containerClass='table-responsive mt-3'
        columns={dataColumns}
        data={dataTable}
            selectedRows={checkedRowsKey}
          columnFilters={true}
          handleFilterChange={handleFilterChange}
        onSort={handleSort}
        onCheckedRows={handleRowsChecked}
      />
      <Pagination
        pagination={pagination}
        handlePaginationClick={handlePaginationClick}
      />
{/* // --- Render --- */}
{detailList.map((detail: any, idx: number) => {
  const currentTab = detail.tab || "info";

  return (
    <Rnd
      key={detail.id}
      default={{
        x: window.innerWidth / 2 - 300 + idx * 20,
        y: window.innerHeight / 2 - 175 + idx * 20,
        width: 600,
        height: 350,
      }}
      minWidth={400}
      minHeight={200}
      bounds="window"
      dragHandleClassName="drag-handle"
      style={{
        zIndex: 1000 + idx,
        background: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        borderRadius: 8,
      }}
      onMouseDown={() => {
        // Bawa ke depan dengan memindahkan ke akhir array
        setDetailList(list => {
          const newList = [...list];
          const i = newList.findIndex(d => d.id === detail.id);
          if (i > -1) {
            const [moved] = newList.splice(i, 1);
            newList.push(moved);
          }
          return newList;
        });
      }}
    >
      {/* Header */}
      <div
        className="drag-handle"
        style={{
          background: "#959799ff",
          color: "#fff",
          padding: "10px",
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
          cursor: "move",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <strong>Detail Data</strong>
        <button
          className="btn btn-sm btn-light"
          onClick={() => {
            setDetailList(list => list.filter(d => d.id !== detail.id));
          }}
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div style={{ padding: "15px" }}>
        <ul className="nav nav-tabs mb-3">
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${currentTab === "info" ? "active" : ""}`}
              onClick={() =>
                setDetailList(list =>
                  list.map(d => d.id === detail.id ? { ...d, tab: "info" } : d)
                )
              }
            >
              Info Detail
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${currentTab === "scada" ? "active" : ""}`}
              onClick={() =>
                setDetailList(list =>
                  list.map(d => d.id === detail.id ? { ...d, tab: "scada" } : d)
                )
              }
            >
              Mapping SCADA
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${currentTab === "history" ? "active" : ""}`}
              onClick={() =>
                setDetailList(list =>
                  list.map(d => d.id === detail.id ? { ...d, tab: "history" } : d)
                )
              }
            >
              Histori Event
            </button>
          </li>
        </ul>

        {/* Info Detail */}
        {currentTab === "info" && (
          <>
            <div className="row mb-3">
              <div className="col">
                <label>Nama Aset</label>
                <input className="form-control" value={detail.nama_lokasi} readOnly />
              </div>
              <div className="col">
                <label>Kode Aset</label>
                <input className="form-control" value={detail.kode_aset_apkt} readOnly />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col">
                <label>SSOT Number</label>
                <input className="form-control" value={detail.ssot_number} readOnly />
              </div>
              <div className="col">
                <label>APD Code</label>
                <input className="form-control" value={detail.apd_code} readOnly />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col">
                <label>Jenis Aset</label>
                <input className="form-control" value={detail.jenis_lokasi} readOnly />
              </div>
              <div className="col">
                <label>Kirim Pornas</label>
                <input className="form-control" value={detail.kirim_pornas} readOnly />
              </div>
            </div>
          </>
        )}

        {/* Mapping SCADA */}
        {currentTab === "scada" && (
          <div>
            <div className="mb-3">
              <label>Station</label>
              <input className="form-control" value={detail.station || "-"} readOnly />
            </div>
            <div className="mb-3">
              <label>Bay</label>
              <input className="form-control" value={detail.bay || "-"} readOnly />
            </div>
          </div>
        )}

        {/* Histori Event */}
        {currentTab === "history" && <div>Histori event akan ditampilkan di sini...</div>}
      </div>
    </Rnd>
  );
})}
{showKirimModal && (
  <ModalPornas
title="Konfirmasi Kirim Pornas"
    data={selectedChildrenData}
    onClose={() => setShowKirimModal(false)}
    onConfirm={async () => {
      const idsWithNames = selectedChildrenData.map((r: any) => ({
        id_ref_lokasi: r.id_ref_lokasi,
        nama_lokasi: r.nama_lokasi,
      }));
      await updateKafkaStatus(idsWithNames, 1); // ✅ kirim dengan nama_lokasi
      setShowKirimModal(false);
    }}
  />
)}

{showTidakKirimModal && (
  <ModalPornas
   title="Konfirmasi Tidak Kirim Pornas"
    data={selectedChildrenData}
    onClose={() => setShowTidakKirimModal(false)}
    onConfirm={async () => {
      const idsWithNames = selectedChildrenData.map((r: any) => ({
        id_ref_lokasi: r.id_ref_lokasi,
        nama_lokasi: r.nama_lokasi,
      }));
      await updateKafkaStatus(idsWithNames, 0); // ✅ kirim dengan nama_lokasi
      setShowTidakKirimModal(false);
    }}
  />
)}



    </>
  );
}

export interface ITreeJaringan {
  move?: boolean;
  rowSelect?: boolean;
  rowSelectType?: string;
  onCheckedRows?: any;
  filterparams?: any;
  rowSelectedInduk?: any;
}