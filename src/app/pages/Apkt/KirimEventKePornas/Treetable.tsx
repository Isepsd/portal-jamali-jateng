import React, { useMemo, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

import ReactTable from '@app/components/ReactTableTreeApkt';
import Pagination from '@app/components/Pagination/Pagination';

import { useApp } from '@app/context/AppContext';
// import { useForm, useWatch } from "react-hook-form";
// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { getAllByPath } from '@app/services/main.service';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { MONITORING_APKT_DETAIL_PORNASS } from '@app/configs/react-table/apkt.columns.config'

import {  unionBy } from 'lodash';

// import moment from 'moment';
import { API_PATH } from '@app/services/_path.service';
export default function Treetable({
  move = true,
  rowSelect = true,
  rowSelectType = "checkbox",
    onCheckedRows,
    eventDatetime,
    // filterparams= {},
}: ITreeJaringan) {
  const source = axios.CancelToken.source();
// console.log("adafilter",filterparams)
  const { searchValue } = useApp();
//  const dispatch = useDispatch();
   const [checkedRows, setCheckedRows] = useState<any>([]);
  const [checkedRowsKey, setCheckedRowsKey] = useState<any>({});


  const [loading, setLoading] = useState<boolean>();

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
const remappedTreeJaringanData = (tree: any[]) => {
  return tree.map((induk: any) => ({
    id: induk.id_group_event,
    nama_lokasi: induk.nama_group_event,
    datum_event: induk.datum_event,
    level: 0,
      total_trafo_gd: induk?.total_trafo_gd,
     event_status: (
          <span
            className={`w-100 badge badge-${
              induk?.event_status == "UP"
                ? "success"
                : induk?.event_status == "DOWN"
                ? "danger"
                : "secondary"
            }`}
          >
            {induk?.event_status == "UP"
              ? "NYALA"
              : induk?.event_status == "DOWN"
              ? "PADAM"
              : "UNDIFINED"}
          </span>
        ),
      kafka_kirim: (() => {
        const statusMap:any = {
          1: { text: "Sudah Terkirim", color: "success" },
          2: { text: "Gagal Kirim", color: "danger" },
          4: { text: "Sedang Dikirim", color: "info" },
          3: { text: "Tidak Dikirim", color: "secondary" },
          "-1": { text: "Di Tolak", color: "dark" },
          0: { text: "Belum Dikirim", color: "warning" }
        };

        const { text, color } = statusMap[induk?.kafka_kirim] || { text: "Belum Dikirim", color: "warning" };

        return (
          <span className={`w-100 badge badge-${color}`}>
            {text}
          </span>
        );
      })(),

    checked: false,
    expanded: false,
    subRows: (induk.children || []).map((d: any) => ({
      id: d.id_group_event_detail,
      nama_lokasi: d.nama_trafo,
      datum_event: d.datetime_status_2,
      id_ref_lokasi: d.id_ref_lokasi,
      ssot_number: d.ssot_number,
      level: 1, // pastikan level 1
      checked: false,
      expanded: false,
    })),
  }));
};

  /** COLUMN FILTER */
  const [columns] = useState<any>(
    move
      ? MONITORING_APKT_DETAIL_PORNASS()
      : (MONITORING_APKT_DETAIL_PORNASS() as any)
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

    
  
 
  /** GET DATA PAGINATION */
  const getAllData = async () => {
  if (!eventDatetime) return;

  setLoading(true);

  await new Promise((resolve) => setTimeout(resolve, 300));

  try {
    const apiInduk = API_PATH().apkt.event_kirim_pornas;
    const apiDetail = API_PATH().apkt.event_kirim_pornas_detail;

    const indukRes: any = await getAllByPath(
      apiInduk,
      {
        page: 1,
        limit: 20,
        sort_by: "-datum_waktu_event",
        event_status: "DOWN",
        kafka_kirim: 3,
      },
      source.token
    );

    const detailRes: any = await getAllByPath(
      apiDetail,
      {
        page: 1,
        limit: 300,
        sort_by: "-datum_waktu_event",
        // kafka_kirim: 3,
      },
      source.token
    );

    // Tanpa filter ±10 menit → langsung pakai semua data induk
    const filteredInduk = indukRes?.results || [];

    // Buat tree dengan detail
    const tree = filteredInduk.map((induk: any) => ({
      ...induk,
      children: (detailRes?.results || []).filter(
        (d: any) => d.id_group_event === induk.id_group_event
      ),
    }));

    // Mapping tree khusus TreeTable
    const treeData = remappedTreeJaringanData(tree);

    setData(treeData || []);
    setPagination((prevState) => ({
      ...prevState,
      pageCount: 1,
      totalData: treeData.length,
    }));

    setLoading(false);
  } catch (err: any) {
    console.error("❌ Gagal fetch induk/detail:", err);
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

// const memoFilterParams = useMemo(() => filterparams, [JSON.stringify(filterparams)]);

useEffect(() => {
  if (eventDatetime) {  // cukup cek eventDatetime, karena TreeTable hanya untuk DOWN
    getAllData();
  }
}, [pagination?.currentPage, filters, eventDatetime]);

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

        <div style={{ background: 'linear-gradient(135deg, #919797ff, #4682b4)',  borderRadius: '8px', padding: '15px', display: 'flex',   boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Left side for the title */}
            <div style={{ fontWeight: 'bold', fontSize: '20px', color: 'white', flex: 2 }}>
            Event Group Yang Akan Di Kirim Bersama Event Baru            </div>
         
                  </div>  

          <br></br>
          <br></br>
          

      <ReactTable
        rowSelect={rowSelect}
        rowSelectType={rowSelectType}
               selectedRows={checkedRowsKey}
         onCheckedRows={handleRowsChecked}
        containerClass='table-responsive mt-3'
        columns={dataColumns}
        data={dataTable}
          columnFilters={true}
          handleFilterChange={handleFilterChange}
        onSort={handleSort}
       
      />
      <Pagination
        pagination={pagination}
        handlePaginationClick={handlePaginationClick}
      />



    </>
  );
}

export interface ITreeJaringan {
  move?: boolean;
  rowSelect?: boolean;
  rowSelectType?: string;
  onCheckedRows?: any;
  eventDatetime?: any;
  // filterparams?: any;
}