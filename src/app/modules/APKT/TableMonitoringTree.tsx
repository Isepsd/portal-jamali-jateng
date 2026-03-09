import React, { useMemo, useState, useEffect, useCallback,FC } from 'react';
import axios from 'axios';

import ReactTable from '@app/components/ReactTable';
import Pagination from '@app/components/Pagination/Pagination';

import { useApp } from '@app/context/AppContext';

import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { getAllByPath, postByPath,putByPath } from '@app/services/main.service';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { get } from 'lodash';
import { Button } from '@app/components';
import { Button as Buttons } from "react-bootstrap";
import { API_PATH } from '@app/services/_path.service';
// import ModalForm from '@app/components/Modals/ModalForm';
import ModalForm from '@app/components/Modals/ModalFormNyala';
// import UploadPadam from '@app/pages/Apkt/GangguanDanPemeliharaan/UploadPadamJQ';
import UploadPadam from '@app/pages/Apkt/GangguanDanPemeliharaanTree/UploadPadamJQ';
import ModalConfirm from '@app/components/Modals/ModalConfirm';
import ModalNotif from '@app/components/Modals/ModalNotif';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { addNotification } from '@app/store/notification/notification.action';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
// import { objectToFormData } from "@app/helper/params.helper";


export default function TableMonitoringTree({
  event = "padam",
  move = true,
  // rowSelect = false,
  rowSelectType = "checkbox",
  // onCheckedRows,
  dataSelected,
  filterParams,
  isUpdateNyala = true,
  path,
  configColumns,
  trigger,
  roleActions,
  lastid,
  jenis_l,
  status_l,
}: ITreeJaringan) {
  const source = axios.CancelToken.source();
  const { currentUser } = useSelector((state: any) => state.auth);
  const { searchValue } = useApp();
    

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
  const dispatch = useDispatch();
  const [modal, setModal] = useState<any>({
    approved: false,
    size: 'md',
    title: `Update Tanggal Nyala`,
  });

  const handleClose = () => {
    // Close all modals

    setModal((prevState: any) => ({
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

  const initFilters = {
    keyword: '',
    order: 'asc',
    id_ref_lokasi: undefined,
  };

  const [filters, setFilters] = useState<any>(initFilters);
  const jenis_laporan = jenis_l||dataSelected?.current?.jenis_laporan;
  console.log(jenis_laporan)
  const status_laporan = status_l||dataSelected?.current?.status_laporan;

  // const [rowSelect, setrowSelect] = useState<any>({});
  const rowSelect = true;

const handleSelectedRowsDetail = (selectedRow: any) => {
  selectedRow;
  // console.log(selectedRow);
};

  /** DATA RESP */
  const [data, setData] = useState<any>([]);
  const [dataRowsSelect, setDataRowsSelect] = useState<any>([])
  const [modalConfirm, setModalConfirm] = useState<any>({
    show: false,
    approved: false,
    size: 'sm',
    icon: 'fa-regular fa-circle-question',
    description: `Kirim Padam Ke APKT`,
    subDescriotion: ``,
    textApproved: 'Kirim',
    classApproved: 'success',
    textDecline: 'Cancel',
    scrollable: false,
  });
  const [modalConfirmNyala, setModalConfirmNyala] = useState<any>({
    show: false,
    approved: false,
    size: 'sm',
    icon: 'fa-regular fa-circle-question',
    description: `Kirim Nyala Ke APKT`,
    subDescriotion: ``,
    textApproved: 'Kirim',
    classApproved: 'success',
    textDecline: 'Cancel',
    scrollable: false,
  });
  const [modalNotif, setmodalNotif] = useState<any>({
    show: false,
    approved: false,
    size: 'sm',
    icon: 'fa-solid fa-triangle-exclamation',
    description: `Tidak bisa kirim ke APKT !`,
    // subDescriotion: `Jenis laporan PEMELIHARAAN atau status laporan sudah close tidak bisa dikirim ke APKT !`,
    subDescriotion: `Status laporan sudah close tidak bisa dikirim ke APKT !`,
    textButton: 'Mengerti',
    scrollable: false,
  });
  const [modalNotifNyala, setmodalNotifNyala] = useState<any>({
    show: false,
    approved: false,
    size: 'sm',
    icon: 'fa-solid fa-triangle-exclamation',
    description: `Tidak bisa kirim ke APKT !`,
    subDescriotion: `Status laporan sudah close atau masih padam!`,
    textButton: 'Mengerti',
    scrollable: false,
  });

  const buildTreeFromFlatData = (data: any[]) => {
    const idMapping = data.reduce((acc: any, el: any) => {
      acc[el.id_lokasi] = { ...el, subRows: [] }; // Buat subRows sebagai array kosong
      return acc;
    }, {});
  
    // console.log("idMapping sebelum assign parent-child:", JSON.stringify(idMapping, null, 2));
  
    let rootNodes: any[] = [];
  
    data.forEach((el: any) => {
      if (el.id_parent_lokasi) {
        const parentEl = idMapping[el.id_parent_lokasi];
        if (parentEl) {
          parentEl.subRows.push(idMapping[el.id_lokasi]); // Assign child ke parent
        } else {
          rootNodes.push(idMapping[el.id_lokasi]); // Jika tidak ada parent, anggap sebagai root
        }
      } else {
        rootNodes.push(idMapping[el.id_lokasi]);
      }
    });
  
    // console.log("Tree hasil buildTreeFromFlatData:", JSON.stringify(rootNodes, null, 2));
  
    return rootNodes;
  };
  

  
  // /** INIT DATA TREE */
  // //yang nyoba lewat id_paren_lokasi
  // const buildTreeFromFlatData = (data: any[]) => {
  //   const idMapping = data.reduce((acc: any, el: any, i: number) => {
  //     acc[el.id_lokasi] = i;
  //     return acc;
  //   }, {});
  
  //   let rootNodes: any[] = [];
  //   data.forEach((el: any) => {

  //     // Cek apakah item ini punya parent
  //     if (el.id_parent_lokasi) {
  //       // Cek apakah parent-nya ada di idMapping
  //       const parentEl = data[idMapping[el.id_parent_lokasi]];
  //       if (parentEl) {
  //         // Jika ada parent, tambahkan ke subRows parent
  //         parentEl.subRows = [...(parentEl.subRows || []), el];
  //       } else {
  //         // Jika parent tidak ditemukan, anggap ini root node
  //         rootNodes.push(el);
  //       }
  //     } else {
  //       // Jika tidak ada parent, ini root node
  //       rootNodes.push(el);
  //     }
  //   });
  
  //   return rootNodes;
  // };
  
  // const remappedTreeJaringanData = (data: any[]) => {
  //   const treeData = buildTreeFromFlatData(data);
  //   return treeData.map((d: any) => ({
  //     ...d,
  //     id_apkt_trans_jar_det: d?.id_apkt_trans_jar_det,
  //     nama_lokasi: d?.nama_lokasi,
  //     id: d?.id_lokasi,
  //     id_ref_jenis_lokasi: d?.nama_jenis_lokasi,
  //     kode_lokasi: d?.kode_lokasi,
  //     no_tiang: d?.no_tiang,
  //     alamat: d?.alamat,
  //     jenis_laporan: jenis_laporan,
  //     status_laporan: status_laporan,
  //     tgl_status_listrik: d?.tgl_status_listrik,
  //     // status_listrik: d?.status_listrik,
  //     status_listrik: d?.tgl_nyala != null ? "Nyala" : "Padam",
  //     up3: d?.up3,
  //     coverage: d?.coverage,
  //     subRows: d.subRows, // gunakan subRows yang telah dibangun di `buildTreeFromFlatData`
  //     status_apkt_kirim_padam: d?.status_apkt_kirim_padam,
  //     status_apkt_kirim_nyala: d?.status_apkt_kirim_nyala,
  //   }));
  // };
  const formatMessageText = (text: string) => {
    const isRed = /gagal/i.test(text);
    const isGreen = /sukses/i.test(text);
  
    if (isRed) {
      return `<span style="color:red">${text}</span>`;
    } else if (isGreen) {
      return `<span style="color:green">${text}</span>`;
    } else {
      return text;
    }
  };

    const MessageComponent = ({ text }: { text: string }) => {
      return (
        <div dangerouslySetInnerHTML={{ __html: formatMessageText(text) }} />
      );
    };

  const remappedTreeJaringanData = (data: any[]) => {
    const treeData = buildTreeFromFlatData(data);
  
    // console.log("Tree Data sebelum remap:", JSON.stringify(treeData, null, 2));
  
    // Fungsi rekursif untuk menentukan status listrik
    const updateStatusListrik = (node: any): any => {
      const statusKirimPadamMap: Record<number, string> = {
        0: "belum kirim nyala",
        1: "sedang kirim nyala",
        2: "sukses kirim nyala",
        3: "gagal kirim nyala",
      };
  
      // const statusPadam = item?.status_apkt_kirim_padam;
      const statusPadam = node?.status_apkt_kirim;
      const statusKirimText2 = statusKirimPadamMap[statusPadam] || "Tidak Diketahui";

      const statusKirimText = node?.status_kirim_padam;
      interface ExpandableTextCellProps {
        value: string;
        limit?: number;
      }
      const ExpandableTextCell: FC<ExpandableTextCellProps> = ({ value, limit = 20 }) => {
                    const [expanded, setExpanded] = useState(false);
            
                    if (!value) return null;
            
                    const isLong = value.length > limit;
                    const displayText = !expanded && isLong ? value.slice(0, limit) + '...' : value;
            
                    return (
                      <div>
                        {displayText}
                        {isLong && (
                          <button
                            onClick={() => setExpanded(!expanded)}
                            style={{
                              color: 'blue',
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              marginLeft: '5px',
                              padding: 0,
                              fontSize: '0.85em',
                            }}
                          >
                            {expanded ? 'See Less' : 'See More'}
                          </button>
                        )}
                      </div>
                    );
                  };
      if (!node.subRows || node.subRows.length === 0) {
        return {
          ...node,
          // status_listrik: node?.tgl_nyala != null ? "Nyala" : "Padam",
          // status_listrik: (
          //   <span
          //     className={`w-100 badge badge-${node?.tgl_nyala != null ? "success" : "danger"
          //       }`}
          //   >
          //     {node?.tgl_nyala != null ? "Nyala" : "Padam"}
          //   </span>
          // ),
          // status_listrik: (
          //   <span
          //     className={`w-100 ${
          //       node?.status_listrik === 'nyala'
          //         ? 'badge badge-success'
          //         : node?.status_listrik === 'padam'
          //         ? 'badge badge-danger'
          //         : ''
          //     }`}
          //   >
          //     {node?.status_listrik || 'NA'}
          //   </span>
          // ),
          status_listrik: (
            <span
              className={`w-100 ${
                node?.tgl_nyala != null && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI'
                  ? 'badge badge-success'
                  : node?.tgl_nyala == null && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI'
                  ? 'badge badge-danger'
                  : ''
              }`}
            >
              {node?.tgl_nyala != null && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI' ? "Nyala" : node?.tgl_nyala == null && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI' ? "Padam" : "NA"}
            </span>
          ),
        alamat: <ExpandableTextCell value={node?.alamat} />,  
        status_apkt_kirim1: <MessageComponent text={statusKirimText} />,
        status_apkt_kirim2: <MessageComponent text={statusKirimText2} />,
          
        };
      }
      
      // Rekursif ke subRows dulu untuk memastikan semua subRows sudah di-update
      const updatedSubRows = node.subRows.map(updateStatusListrik);
  
      // Tentukan status_listrik untuk parent berdasarkan anak-anaknya
      const hasNyala = updatedSubRows.some((child: any) => child.status_listrik === 'nyala');
  
      return {
        ...node,
        subRows: updatedSubRows,
        // status_listrik: hasNyala || node?.tgl_nyala != null ? "Nyala" : "Padam",
        // status_listrik: (
        //   <span
        //     className={`w-100 badge badge-${hasNyala || node?.tgl_nyala != null ? "success" : "danger"
        //       }`}
        //   >
        //     {hasNyala || node?.tgl_nyala != null ? "Nyala" : "Padam"}
        //   </span>
        // ),
        // status_listrik: (
        //   <span
        //     className={`w-100 ${
        //       node?.status_listrik === 'Nyala' || hasNyala
        //         ? 'badge badge-success'
        //         : node?.status_listrik === 'Padam'
        //         ? 'badge badge-danger'
        //         : ''
        //     }`}
        //   >
        //     {node?.status_listrik || 'NA'}
        //   </span>
        // ),
        status_listrik: (
          <span
            className={`w-100 ${
              (node?.tgl_nyala != null && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI') || (hasNyala && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI')
                ? 'badge badge-success'
                : node?.tgl_nyala == null && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI'
                ? 'badge badge-danger'
                : ''
            }`}
          >
            {node?.tgl_nyala != null && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI' ? "Nyala" : node?.tgl_nyala == null && node?.ref_jenis_lokasi == 'GARDU DISTRIBUSI' ? "Padam" : "NA"}
          </span>
        ),
        
        // status_apkt_kirim1: <MessageComponent text={statusKirimText} />,
        // status_apkt_kirim2: <MessageComponent text={statusKirimText2} />,
        status_apkt_kirim1: node?.ref_jenis_lokasi === 'GARDU DISTRIBUSI'
          ? <MessageComponent text={statusKirimText} />
          : 'NA',

        status_apkt_kirim2: node?.ref_jenis_lokasi === 'GARDU DISTRIBUSI'
          ? <MessageComponent text={statusKirimText2} />
          : 'NA',
        alamat: <ExpandableTextCell value={node?.alamat} />,
        
      };
    };
  
    const result = treeData.map(updateStatusListrik);
  
    console.log("Data hasil remap:", JSON.stringify(result, null, 2));
  
    return result;
  };
  
  
  
  

  /** COLUMN FILTER */
  const [columns, setColumns] = useState<any>(
    move
      ? configColumns
      : (configColumns as any)
        .map((col: any) => {
          return col;
        })
        .filter((f: any) => f?.accessor != 'action')
  );

  const [dataColumns, setDataColumns] = useState<any>([]);
  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  useEffect(() => {
    setFilters((prevState: any) => ({
      ...prevState,
      search: searchValue,
    }));
  }, [searchValue]);

  const dataTable = useMemo(() => data, [data]);

  /** GET DATA PAGINATION */
  const getAllData = async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 300));
    
    try {
      const params = {
        id_apkt_trans_jar: lastid || dataSelected?.id_apkt_trans_jar,
        // ...filters,
        sort_by: "+tgl_laporan",//date desc
        ...filterParams
      };

      delete params.order;

      const req: any = await getAllByPath(get(API_PATH(), path),
        params,
        source.token
      );

      const { results }: any = req;

      const dataLength = results ? results.length : 0;

      if (dataLength > 0) {
        const dataResults: any = results;
        let data = remappedTreeJaringanData(dataResults);
        // console.log("data", data);
        console.log("Data hasil remap:", data);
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

  useEffect(() => {
    if (lastid) {
      getAllData();
      // console.log('id terakhir:',lastid);
    }
  }, [lastid]);
  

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

  // const handleSelectRow = (rows: any) => {
  //   setDataRowsSelect(() => {
  //     return [...rows]
  //   })
  //   // onCheckedRows(rows)
  //   handleSelectedRowsDetail(rows)
  // }

  const handleSelectRow = (rows: any[]) => {
    const selectedRows: any[] = [];
  
    const collectSubRows = (row: any) => {
      selectedRows.push(row);
      if (row.subRows && row.subRows.length > 0) {
        row.subRows.forEach((subRow: any) => {
          collectSubRows(subRow);
        });
      }
    };
  
    rows.forEach((row) => collectSubRows(row));
  
    setDataRowsSelect(selectedRows);
    handleSelectedRowsDetail(selectedRows);
  };
  

  /** READ PAGINATION AND FILTER CHANGE */
  useEffect(() => {
    if (filters?.id_ref_lokasi) {
      getAllData();
    }
  }, [pagination?.currentPage, filters]);

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    const cols = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);

  useEffect(() => {
    getAllData();
    return () => {
      setData([]);
      source.cancel();
    };
  }, [dataSelected, trigger]);

  const kirimPadamAPKT = async () => {
    let message;
    try {

      let params: any = {
        id_user_entri: currentUser.id_user,
        event: "padam"
      };
      let ids: any = []
      dataRowsSelect?.map((item: any) => {

        params.id_apkt_trans_jar = item?.id_apkt_trans_jar
        // params.id_apkt_trans_jar = dataSelected?.id_apkt_trans_jar
        item?.children?.map((items: any) => {
              ids.push(items?.id_apkt_trans_jar_det)
        })
        ids.push(item?.id_apkt_trans_jar_det)
      })
      params.ids = ids;
      const response = await postByPath(
        get(API_PATH(), "apkt.trans_jar_detail"),
        params,
        source.token
      );

      if (response && response.status === 200) {
          console.log("POST Success:", response);

          // **Step 2: Jika berhasil, lakukan PUT request ke `apkt.trans_jar`**
          if (lastid  || dataSelected?.id_apkt_trans_jar) {
              let updateParams = {
                  tgl_padam: moment().format('YYYY-MM-DD HH:mm:ss'), // Atur status sesuai kebutuhan
                  id_user_updated: currentUser.id_user,
                  // status_apkt_kirim_padam:1,
                  status_apkt_kirim:1,
                };

              const putResponse = await putByPath(
                  get(API_PATH(), "apkt.trans_jar"),
                  updateParams,
                  lastid  || dataSelected?.id_apkt_trans_jar,
                  source.token
              );

              if (putResponse && putResponse.status === 200) {
                  console.log("PUT Success:", putResponse);
              } else {
                  console.error("PUT Error:", putResponse);
              }
          }
      } else {
          console.error("POST Error:", response);
      }
      dispatchNotification(`Sukses ${message ? message : ''}`, 'success');
      getAllData();
    } catch (err: any) {
      setLoading(false);
      dispatchNotification(`Gagal ${message ? message : ''}`, 'danger');
    }
  };
  
  const kirimNyalaAPKT = async () => {
    let message;
    try {

      let params: any = {
        id_user_entri: currentUser.id_user,
        event: "nyala"
      };
      let ids: any = []
      dataRowsSelect?.map((item: any) => {

        params.id_apkt_trans_jar = item?.id_apkt_trans_jar
        // params.id_apkt_trans_jar = dataSelected?.id_apkt_trans_jar
        item?.children?.map((items: any) => {
          ids.push(items?.id_apkt_trans_jar_det)

        })
        ids.push(item?.id_apkt_trans_jar_det)
      })
      params.ids = ids;
      // **Step 1: POST request ke `apkt.trans_jar_detail`**
      const response = await postByPath(
        get(API_PATH(), "apkt.trans_jar_detail"),
        params,
        source.token
      );

      if (response && response.status === 200) {
          console.log("POST Success:", response);

          // **Step 2: Jika berhasil, lakukan PUT request ke `apkt.trans_jar`**
          if (lastid  || dataSelected?.id_apkt_trans_jar) {
              let updateParams = {
                  tgl_nyala_awal: moment().format('YYYY-MM-DD HH:mm:ss'), // Atur status sesuai kebutuhan
                  tgl_nyala_terakhir: moment().format('YYYY-MM-DD HH:mm:ss'), // Atur status sesuai kebutuhan
                  id_user_updated: currentUser.id_user,
                  // status_apkt_kirim_nyala:1,
                  status_apkt_kirim:1,
                };

              const putResponse = await putByPath(
                  get(API_PATH(), "apkt.trans_jar"),
                  updateParams,
                  lastid  || dataSelected?.id_apkt_trans_jar,
                  source.token
              );

              if (putResponse && putResponse.status === 200) {
                  console.log("PUT Success:", putResponse);
              } else {
                  console.error("PUT Error:", putResponse);
              }
          }
      } else {
          console.error("POST Error:", response);
      }
      dispatchNotification(`Sukses ${message ? message : ''}`, 'success');
      getAllData();
    } catch (err: any) {
      setLoading(false);
      dispatchNotification(`Gagal ${message ? message : ''}`, 'danger');
    }
  };

  const onShowModal = () => {
    setModal((prev: any) => ({ ...prev, show: true }))
  }
  const onShowModalConfirm = () => {
    let desc = event == "nyala" ? `Kirim Nyala Ke APKT` : "Kirim Padam Ke APKT"
    // console.log("event", event);
    // console.log("desc", desc);
    desc;

    setModalConfirm((prev: any) => ({
      ...prev, show: true
    }))
  }
  const onShowModalConfirmNyala = () => {
    setModalConfirmNyala((prev: any) => ({
      ...prev, show: true
    }))
  }

  const onShowModalNotif = () => {
    setmodalNotif((prev: any) => ({
      ...prev, show: true
    }))
  }

  const onShowModalNotifNyala = () => {
    setmodalNotifNyala((prev: any) => ({
      ...prev, show: true
    }))
  }

  const callbackModalConfirm = (approved = false) => approved && kirimPadamAPKT();
  const callbackModalConfirmNyala = (approved = false) => approved && kirimNyalaAPKT();
  // console.log("roleActions", roleActions);

  return (
    <>
      <TopBarLoader isLoading={loading} />
      <TableDataListAction
        columns={columns}
        setColumns={setColumns}
        childrenPosition='left'
        add={false}
        filter={false}
        title='Detail Monitoring'
        exporting={false}
        column={false}
        reload={false}
      >
        <div className='d-flex'>
          {isUpdateNyala && roleActions?.update_tanggal_nyala &&
            <Button disabled={dataRowsSelect?.length == 0} className='me-2' onClick={onShowModal}>Update Tanggal Nyala</Button>
          }

          {/* {event == "nyala" && roleActions?.update_kirim_nyala &&
            <Button disabled={dataRowsSelect?.length == 0} onClick={jenis_laporan == 'GANGGUAN' && status_laporan == 'open' && dataRowsSelect.some((item: any) => item.tgl_nyala !== null) ? onShowModalConfirmNyala : onShowModalNotifNyala} >Kirim Nyala ke APKT</Button>
          }
          {event == "padam" && roleActions?.update_kirim_padam &&
            <Button disabled={dataRowsSelect?.length == 0} onClick={jenis_laporan == 'GANGGUAN' && status_laporan == 'open' ? onShowModalConfirm : onShowModalNotif} >Kirim Padam ke APKT</Button>
          } */}
          {event == "nyala" && roleActions?.update_kirim_nyala &&
            <Button disabled={dataRowsSelect?.length == 0} onClick={ status_laporan == 'open' && dataRowsSelect.some((item: any) => item.tgl_nyala !== null) ? onShowModalConfirmNyala : onShowModalNotifNyala} >Kirim Nyala ke APKT</Button>
          }
          {event == "padam" && roleActions?.update_kirim_padam &&
            <Button disabled={dataRowsSelect?.length == 0} onClick={ status_laporan == 'open' ? onShowModalConfirm : onShowModalNotif} >Kirim Padam ke APKT</Button>
          }
          <Buttons
                  variant=""
                  onClick={getAllData}
                  style={{
                    borderTopRightRadius: 0,
                    borderBottomRightRadius: 0,
                  }}
                >
                  <i className="fas fa-sync-alt"></i>
                </Buttons>
            </div>
      </TableDataListAction>
      <ReactTable
        rowSelect={rowSelect}
        rowSelectType={rowSelectType}
        containerClass='table-responsive mt-3'
        columns={dataColumns}
        data={dataTable}
        onSort={handleSort}
        onCheckedRows={handleSelectRow}
        styles={{ height: '20rem' }}
      />
      <Pagination
        pagination={pagination}
        handlePaginationClick={handlePaginationClick}
      />
      <ModalConfirm
        modalConfirmProps={modalConfirmNyala}
        callbackModalConfirm={callbackModalConfirmNyala}
      />
      <ModalConfirm
        modalConfirmProps={modalConfirm}
        callbackModalConfirm={callbackModalConfirm}
      />
      <ModalForm modalProps={modal}>
        <UploadPadam dataRowsSelect={dataRowsSelect} path={path} getAllData={getAllData} handleClose={handleClose}/>
      </ModalForm>

      <ModalNotif
        ModalNotifProps={modalNotif}
        callbackModalNotif={callbackModalConfirm}
      />
      <ModalNotif
        ModalNotifProps={modalNotifNyala}
        callbackModalNotif={callbackModalConfirm}
      />
    </>
  );
}

export interface ITreeJaringan {
  move?: boolean;
  // rowSelect?: boolean;
  isUpdateNyala?: boolean;
  rowSelectType?: string;
  // onCheckedRows?: any;
  tabActiveConf?: any;
  filterParams?: any;
  dataSelected?: any;
  path?: any;
  event?: any;
  configColumns?: any;
  trigger?: any;
  roleActions?: any;
  lastid?: any;
  jenis_l?: any;
  status_l?: any;
  spaceTop?: any;
}