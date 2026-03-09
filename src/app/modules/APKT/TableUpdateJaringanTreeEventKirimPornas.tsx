import React, { useMemo, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

import ReactTable from '@app/components/ReactTableTreeApkt';
import Pagination from '@app/components/Pagination/Pagination';

import { useApp } from '@app/context/AppContext';
// import { useForm, useWatch } from "react-hook-form";
// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { getAllByPath } from '@app/services/main.service';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { MONITORING_APKT_DETAIL_PORNAS } from '@app/configs/react-table/apkt.columns.config'


import BadgeStatusKirimPornas from '@app/components/Status/BadgeStatusKirimPornas';
// import { Button, ButtonGroup, Card, Col, Dropdown, Form, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';

// import { nanoid } from "@reduxjs/toolkit";
// import fileDownload from 'js-file-download';
// import moment from 'moment';
// import { notificationTemplate } from '@app/helper/notificationTemplate';

// import { addNotification } from '@app/store/notification/notification.action';
// import { useDispatch } from 'react-redux';
import BadgeStatusListrikPornas from '@app/components/Status/BadgeStatusListrikPornas';
import BadgeStatusMappingPornas from '@app/components/Status/BadgeStatusMappingPornas';
export default function TableUpdateJaringanTree({
  move = true,
  rowSelect = true,
  rowSelectType = "checkbox",
    onCheckedRows,
    filterparams,
}: ITreeJaringan) {
  const source = axios.CancelToken.source();
console.log("adafilter",filterparams)
  const { searchValue } = useApp();
//  const dispatch = useDispatch();

  const [checkedRowsKey, setCheckedRowsKey] = useState<any>({});

  // const pathLokasi = 'master/jaringan/ref-lokasi';
  /** NOTIFICATION HANDLER */
  // const dispatchNotification = (msg: string = '', type: string = '') => {
  //   const notification = notificationTemplate(msg, type);
  //   dispatch(addNotification({ ...notification, message: msg, type: type }));
  // };

// --- State ---


// Fallback id generator kalau baris tidak punya id_ref_lokasi


  const [loading, setLoading] = useState<boolean>();
  // const [loadingDownload, setLoadingDownload] = useState<boolean>();
  //   const exportOptionsDefault = [
  //   { label: 'CSV', type: 'csv' },
  //   { label: "MS-Excel", type: "xlsx" },
  // ];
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



  // let exportingOptions="all"

  /** DATA RESP */
  const [data, setData] = useState<any>([]);

/** INIT DATA TREE */
const remappedTreeJaringanData = (
  tree: any[],
  level = 0,
  onlyRoot = false
): any[] => {
  return tree
    ? tree.map((d: any) => ({
        nama_lokasi: d?.nama_lokasi,
        id: d?.id_ref_lokasi,
        key:d?.id_ref_lokasi,
        id_ref_jenis_lokasi: d?.nama_jenis_lokasi,
        jenis_lokasi: d?.jenis_lokasi,
        kode_lokasi: d?.kode_aset_apkt,
        fungsi_lokasi: d?.fungsi_lokasi,
        ssot_number: d?.ssot_number,
        apd_code: d?.ssot_number || d?.kode_aset_apkt,
        status_mapping: <BadgeStatusMappingPornas status={d?.ssot_number} />,
        status_listrik: <BadgeStatusListrikPornas status={d?.status_listrik} />,
        kafka: <BadgeStatusKirimPornas status={d?.kafka} />,
        jenis_laporan: d?.jenis_laporan,
        no_tiang: d?.no_tiang,
        tgl_padam: d?.tgl_padam,
        alamat: d?.alamat,
        coverage: d?.coverage,
        subRows: onlyRoot ? [] : remappedTreeJaringanData(d?.children || [], level + 1, false),
        level: level,
      }))
    : [];
};



  /** COLUMN FILTER */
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


  const handleRowsChecked = (checked: any) => {
  if (!checked || !Array.isArray(checked)) return;

  // ===== Radio =====
  if (rowSelectType === "radio") {
    const selected = checked[0];
    if (selected) {

      setCheckedRowsKey({ [selected.key || selected.id]: true });

      if (onCheckedRows) onCheckedRows([selected]);
    }
    return;
  }

  // ===== Checkbox =====
  const validChecked = checked.filter(
    (item: any) => item && (item.key || item.id)
  );

  if (validChecked.length === 0) {
    // semua unchecked

    setCheckedRowsKey({});

    if (onCheckedRows) onCheckedRows([]);
    return;
  }

  // Tambahkan currentPage supaya bisa paging
  const listsUpdate = validChecked.map((item: any) => ({
    ...item,
    page: pagination?.currentPage,
  }));

  // ✅ langsung replace, ga usah pakai unionBy
  const updateChecked = listsUpdate;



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
    
  
  /** GET DATA PAGINATION */
 const getAllData = async () => {
  setLoading(true);
  try {
    if (!filterparams || filterparams.length === 0) {
      setData([]);
      setLoading(false);
      return;
    }

    const allData: any[] = [];

    // Map ID ke hasil
    const resultsMap: Record<string, any[]> = {};

    await Promise.all(
      filterparams.map(async (id_ref_lokasi: string) => {
        const params = {
          page: 1,
          limit: 1000,
          id_ref_lokasi,
        };

        const req: any = await getAllByPath(
          'master/jaringan/tree-jaringan',
          params,
          source.token
        );

        if (req?.results?.length > 0) {
          resultsMap[id_ref_lokasi] = remappedTreeJaringanData(req.results);
        } else {
          resultsMap[id_ref_lokasi] = [];
        }
      })
    );

    // Gabungkan hasil sesuai urutan filterparams
    filterparams.forEach((id:any) => {
      if (resultsMap[id]?.length > 0) {
        allData.push(...resultsMap[id]);
      }
    });

    setData(allData);
    setPagination((prev) => ({
      ...prev,
      totalData: allData.length,
      pageCount: Math.ceil(allData.length / prev.perPage),
    }));
  } catch (err: any) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  /**
   * ! Pagination
   * @param e
   */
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

const memoFilterParams = useMemo(() => filterparams || [], [JSON.stringify(filterparams)]);

useEffect(() => {
  if (memoFilterParams.length > 0) {
    getAllData();
  } else {
    setData([]); // jika array kosong, kosongkan data
  }
}, [pagination?.currentPage, filters, memoFilterParams]);

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    const cols = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);


  
  //  const handleReload = () => {
   
  //   getAllData();
  // };



  return (
    <>
    
      <TopBarLoader isLoading={loading} />
         
  
       
        <br />
        <br />

       
          
<div
  style={{
    marginTop: "4px",
    marginBottom: "4px",
    fontSize: "13px",
    lineHeight: "1.1", // baris lebih rapat
  }}
>
  <div style={{ marginBottom: "-6px" }}>
    <ReactTable
      rowSelect={rowSelect}
      rowSelectType={rowSelectType}
      selectedRows={checkedRowsKey}
      onCheckedRows={handleRowsChecked}
      containerClass="table-responsive compact-table"
      columns={dataColumns}
      data={dataTable}
      columnFilters
      handleFilterChange={handleFilterChange}
      onSort={handleSort}
    />
  </div>

  <div style={{ marginTop: "-8px" }}>
    <Pagination
      pagination={pagination}
      handlePaginationClick={handlePaginationClick}
    />
  </div>
</div>





    </>
  );
}

export interface ITreeJaringan {
  move?: boolean;
  rowSelect?: boolean;
  rowSelectType?: string;
  onCheckedRows?: any;
  filterparams?: any;
}