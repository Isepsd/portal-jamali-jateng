import React, { useState, useEffect, useRef, useMemo } from "react";
import Pagination from "@app/components/Pagination/PaginationTelemetering";
import { useNavigate, useSearchParams } from "react-router-dom";
import ModalConfirm from "@app/components/Modals/ModalConfirm";
import { useDispatch, useSelector } from "react-redux";
import { Button, ButtonGroup, Dropdown } from "react-bootstrap";
import { useApp } from "@app/context/AppContext";
import axios from "axios";
import { notificationTemplate } from "@app/helper/notificationTemplate";
// import JqxLoader from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxloader';
import { addNotification } from "@app/store/notification/notification.action";
import { nanoid } from "@reduxjs/toolkit";
import { Alert } from "react-bootstrap";

import {
  deleteByPath,
  getAllByPath,
  getAllDownload,
  putByPath,
} from "@app/services/main.service";
import JqxButton from "jqwidgets-scripts/jqwidgets-react-tsx/jqxbuttons";
// import TopBarLoader from "@app/components/Loader/TopBarLoader";
import TableLoader from "@app/components/Loader/TableLoader";
import { get, isObject } from "lodash";
import moment from "moment";
import fileDownload from "js-file-download";
import { exportingData } from "@app/store/reducers/app";
import JqxGrid, { jqx } from "jqwidgets-scripts/jqwidgets-react-tsx/jqxgrid";
// import NoDataIllustration from '@app/components/Illustration/NoDataIllustration';
// import { Title } from '@app/styled/tasks.styled';
// import styled from 'styled-components';
import qs from "query-string";
// const NoData = styled.div`
//   /* width: 5rem; */
//   /* padding: 1.1rem; */
//   /* background: var(--black-25); */
//   border-radius: 1rem;
//   margin:0 auto;
// `;

export default function TableDataJQWidget({
  columnsConfig = [],
  columnsGroupConfig = null,
  filterParams = {},
  respDataApi,
  exportingOptions = "all",
  rowData,
  path,
  // exportOptions = exportOptionsDefault,
  exportConfig,
  primaryKey,
  selected,
  action,
  addbtn = false,
  reloadbtn = true,
  updatebtn = false,
  exportbtn = false,
  onClickUpdate,
  filterable = false,
  paging = {},
  pagingPresistance = true,
  deleteConfirmation = {},
  // rowSelect = false,
  // rowSelectType = 'checkbox',
  trigger,
  module = null,
  ids = "id",
  onEmpty,
  // containerClass = 'my-3 table table-responsive',
  // onCheckedRows,
  // styles,
  request = true,
  onCloseModal,
  id_ref_lokasi_gi,
  infoLabels,
  validExport = true,
  editAble = false,
}: ITableData) {
  const source = axios.CancelToken.source();
  const { activePage, activeFilters, callbackForm, closeModal } = useSelector(
    (state: any) => state.ui
  );
  let filtersRowParams: any = {};
  const Grid = useRef<JqxGrid>(null);
  const { exportData, reloadData } = useSelector((state: any) => state.app);
  const { searchValue } = useApp();
  const queryParams = qs.parse(location.search);
  let [searchParams, setSearchParams] = useSearchParams();
  const { currentUser } = useSelector((state: any) => state.auth);
  const currentPage = pagingPresistance ? searchParams.get("page") : 0;
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  {
    alertMessage && (
      <Alert variant="danger" onClose={() => setAlertMessage(null)} dismissible>
        {alertMessage}
      </Alert>
    );
  }
  const label = module ? module : activePage?.display;
  const exportOptionsDefault = [
    { label: "CSV", type: "csv" },
    { label: "MS-Excel", type: "xlsx" },
  ];

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>();
  // const [checkedRows, setCheckedRows] = useState<any>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars

  const [pagination, setPagination] = useState<any>({
    perPage: 100,
    offset: 0,
    currentPage: currentPage ? parseInt(currentPage) - 1 : 0,
    pageCount: 10,
    totalData: 0,
    marginPagesDisplayed: 2,
    pageRangeDisplayed: 7,
    ...paging,
  });

  const [modalConfirm, setModalConfirm] = useState<any>({
    show: false,
    approved: false,
    size: "sm",
    icon: "fa-regular fa-trash-can",
    description: `Hapus data ${label ? label : ""}`,
    subDescriotion: `Data tidak dapat dikembalikan`,
    textApproved: "Delete",
    classApproved: "danger",
    textDecline: "Cancel",
    ...deleteConfirmation,
  });

  // const initFilters = {
  //   keyword: '',
  //   sort_by: 'nama',
  // };

  // const [filters, setFilters] = useState<any>(initFilters);

  const [actionData, setActionData] = useState<any>(action);

  /** DATA RESP */
  const [respData, setRespData] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>(selected);

  useEffect(() => {
    respDataApi(respData);
  }, [respData]);

  useEffect(() => {
    if (action != actionData) setActionData(action);
  }, [action]);

  // useEffect(() => {
  //   if (rowData) {

  //   }

  // }, [rowData]);
  const handleOnFilter = () => {
    const filterGroups = Grid.current?.getfilterinformation();
    let queryParam = {};

    if (filterGroups) {
      console.log("Filter Groups:", filterGroups); // Log filter groups

      for (let i = 0; i < filterGroups.length; i++) {
        const filterGroup = filterGroups[i];
        console.log(`Filter Group ${i}:`, filterGroup); // Log each filter group

        const filters = filterGroup.filter.getfilters();
        console.log(`Filters for Group ${i}:`, filters); // Log filters in each group

        for (let j = 0; j < filters.length; j++) {
          const filter = filters[j];
          console.log(`Filter ${j} in Group ${i}:`, filter); // Log each filter

          if (filterGroup.filtercolumn) {
            let filterValue = filter.value;
            console.log(
              `Filter Value for Filter ${j} in Group ${i}:`,
              filterValue
            ); // Log filter value

            if (typeof filterValue === "boolean") {
              filterValue = filterValue ? 1 : 0;
            }
            queryParam = {
              ...queryParam,
              [filterGroup.filtercolumn]: filterValue,
            };
          }
        }
      }
    }

    filtersRowParams = { ...filtersRowParams, ...queryParam };
    console.log("Updated filtersRowParams:", filtersRowParams); // Log updated filtersRowParams

    Object.keys(filtersRowParams).forEach((key) => {
      if (!(key in queryParam)) {
        delete filtersRowParams[key];
      }
    });

    console.log("Final filtersRowParams:", filtersRowParams); // Log final filtersRowParams after cleanup
    // getAllData();
  };
  /** GET DATA PAGINATION */
  const getAllData = async () => {
    if (request != true) {
      return false;
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
    setLoading(true);

    try {
      // let filter = customParamsService(, activeFilters.filters);
      const params = {
        // ...filters,
        page: pagination.currentPage + 1,
        // limit: paging?.perPage ? paging?.perPage : pagination.perPage,
        limit: pagination.perPage,
        keyword: searchValue,
        ...filterParams,
        ...activeFilters?.filters,
        year_before: activeFilters?.filters?.year_before
          ? activeFilters?.filters?.year_before + "-01-01"
          : undefined,
        year_after: activeFilters?.filters?.year_after
          ? activeFilters?.filters?.year_after + "-01-01"
          : undefined,
        month_before: activeFilters?.filters?.month_before
          ? activeFilters?.filters?.month_before + "-01"
          : undefined,
        month_after: activeFilters?.filters?.month_after
          ? activeFilters?.filters?.month_after + "-01"
          : undefined,
        ...filtersRowParams,
        // date:queryParams?.date,
        // id_ref_lokasi_gi:queryParams?.id_ref_lokasi_gi
      };

      if (queryParams?.time) {
        params.datum_date = queryParams?.time
          ? `${queryParams?.date} ${queryParams?.time}`
          : null;
      } else if (queryParams?.date) {
        // params.datum_date = queryParams?.date
        //   ? queryParams?.date
        //   : moment().format("YYYY-MM-DD");
        params.datum = queryParams?.date
          ? queryParams?.date
          : moment().format("YYYY-MM-DD");
      }

      const req: any = await getAllByPath(path, params, source.token);
      const { results, total } = req;
      const dataLength = results ? results.length : 0;

      setLoading(false);
      if (dataLength > 0) {
        let data = results?.map((d: any, i: number) => {
          let number = pagination.currentPage * pagination.perPage + (i + 1);
          d.key = i;
          d.id = get(d, primaryKey);
          d.number = number;
          return d;
        });

        setRespData(data);

        setPagination((prevState: any) => ({
          ...prevState,
          pageCount: Math.ceil(total / pagination?.perPage),
          totalData: total,
        }));
      } else {
        setRespData([]);
        setPagination((prevState: any) => ({
          ...prevState,
          pageCount: 1,
          totalData: 0,
        }));
        if (onEmpty) {
          onEmpty(true);
        }
      }
    } catch (err: any) {
      setRespData([]);
      setLoading(false);
    }
  };

  /** READ PAGINATION AND FILTER CHANGE */
  useEffect(() => {
    // console.log("pagination?.currentPage,", pagination?.currentPage);

    if (
      trigger !== null &&
      // activeFilters != null &&
      callbackForm?.getData !== false
    ) {
      getAllData();
    } else {
      setLoading(false);
    }
    return () => {
      source.cancel();
    };
  }, [
    pagination?.currentPage,
    pagination?.perPage,
    searchValue,
    trigger,
    path,
    activeFilters,
    callbackForm,
    // filtersRowParams,
    location.pathname,
    path,
  ]);

  /** HANDLE RELOAD DATA CLICK */
  useEffect(() => {
    console.log("reloadData:", reloadData); // Debugging
    if (reloadData && reloadData.includes("default")) {
      getAllData();
    } else if (module != null) {
      if (reloadData && reloadData.includes(module)) {
        getAllData();
      }
    }
  }, [reloadData]);

  const updateData = async (url: string, params: any, id: any) => {
    try {
      let req: any = await putByPath(`${url}`, params, id, source.token);

      switch (req?.status) {
        case 500:
        case 504:
          dispatchNotification(
            req?.message ||
              req?.error ||
              "Data yang diinputkan tidak sesuai field",
            "danger"
          );
          break;

        case 400:
          dispatchNotification(
            req?.message ||
              req?.error ||
              "Data yang diinputkan tidak sesuai field",
            "danger"
          );
          break;
        case 201:
        case 200:
          dispatchNotification(req?.message || "Update successful", "success");
          break;
        default:
          dispatchNotification("Unexpected response from server", "warning");
          break;
      }
    } catch (error: any) {
      console.error("Update Error:", error);
      dispatchNotification("Server is under heavy load", "danger");
      setLoading(false);
    }
  };

  const columngroups = [
    { text: "Arus (A)", align: "center", name: "arus" },
    { text: "Tegangan (kV)", align: "center", name: "tegangan" },
    { text: "00:00", align: "center", name: "0000" },
    { text: "00:30", align: "center", name: "0030" },
    { text: "01:00", align: "center", name: "0100" },
    { text: "01:30", align: "center", name: "0130" },
    { text: "02:00", align: "center", name: "0200" },
    { text: "02:30", align: "center", name: "0230" },
    { text: "03:00", align: "center", name: "0300" },
    { text: "03:30", align: "center", name: "0330" },
    { text: "04:00", align: "center", name: "0400" },
    { text: "04:30", align: "center", name: "0430" },
    { text: "05:00", align: "center", name: "0500" },
    { text: "05:30", align: "center", name: "0530" },
    { text: "06:00", align: "center", name: "0600" },
    { text: "06:30", align: "center", name: "0630" },
    { text: "07:00", align: "center", name: "0700" },
    { text: "07:30", align: "center", name: "0730" },
    { text: "08:00", align: "center", name: "0800" },
    { text: "08:30", align: "center", name: "0830" },
    { text: "09:00", align: "center", name: "0900" },
    { text: "09:30", align: "center", name: "0930" },
    { text: "10:00", align: "center", name: "1000" },
    { text: "10:30", align: "center", name: "1030" },
    { text: "11:00", align: "center", name: "1100" },
    { text: "11:30", align: "center", name: "1130" },
    { text: "12:00", align: "center", name: "1200" },
    { text: "12:30", align: "center", name: "1230" },
    { text: "13:00", align: "center", name: "1300" },
    { text: "13:30", align: "center", name: "1330" },
    { text: "14:00", align: "center", name: "1400" },
    { text: "14:30", align: "center", name: "1430" },
    { text: "15:00", align: "center", name: "1500" },
    { text: "15:30", align: "center", name: "1530" },
    { text: "16:00", align: "center", name: "1600" },
    { text: "16:30", align: "center", name: "1630" },
    { text: "17:00", align: "center", name: "1700" },
    { text: "17:30", align: "center", name: "1730" },
    { text: "18:00", align: "center", name: "1800" },
    { text: "18:30", align: "center", name: "1830" },
    { text: "19:00", align: "center", name: "1900" },
    { text: "19:30", align: "center", name: "1930" },
    { text: "20:00", align: "center", name: "2000" },
    { text: "20:30", align: "center", name: "2030" },
    { text: "21:00", align: "center", name: "2100" },
    { text: "21:30", align: "center", name: "2130" },
    { text: "22:00", align: "center", name: "2200" },
    { text: "22:30", align: "center", name: "2230" },
    { text: "23:00", align: "center", name: "2300" },
    { text: "23:30", align: "center", name: "2330" },
  ];

  /** EXPORTING DATA */
  const getAllDataExportData = async (export_type: any) => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const params = {
      page: -1,
      limit: -1,
      export: true,
      export_type: export_type,
      ...filterParams,
      ...activeFilters?.filters,
    };
    // jqxLoader.current?.open();

    try {
      let req: any = await getAllDownload(path, params, source.token);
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
    } catch (error: any) {
      let message: string = error?.response
        ? `, ${error?.response?.data?.message}`
        : error?.response?.data?.config?.statusText;
      dispatchNotification(
        `Gagal export / download data : ${message}`,
        "danger"
      );
      // jqxLoader.current?.close();
    }
  };
  /** EXPORTING DATA */
  const getAllDataExport = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    setLoading(true);

    const paramsExporting = exportConfig?.addParams
      ? exportConfig?.addParams
      : {};
    const paramsDefault = {
      // ...filters,
      page: pagination.currentPage + 1,
      limit: pagination.perPage,
      keyword: searchValue,
      ...filterParams,
      ...activeFilters?.filters,
      ...paramsExporting,
      export: true,
      export_type: exportData?.type,
    };

    const params = isObject(exportConfig?.customParams)
      ? { ...exportConfig?.customParams, export: true, export_type: exportData }
      : paramsDefault;

    try {
      let req: any = await getAllDownload(
        exportConfig?.path ? exportConfig?.path : path,
        params,
        source.token
      );

      /** RESET EXPORT */
      dispatch(exportingData(null));

      const dataBlob = req?.data;
      const headers = req?.headers;
      let content: string = headers["content-disposition"];
      const filename = content
        .replace("attachment; filename=", "")
        .replaceAll('"', "");
      fileDownload(
        dataBlob,
        `${label}_${moment().format("YYYY-MM-DD HH_mm_ss")}_${
          filename.includes(exportData?.type)
            ? filename
            : `${filename}.${exportData?.type}`
        }`
      );
      setLoading(false);
    } catch (err: any) {
      dispatchNotification(`Gagal export / download data`, "danger");
      setLoading(false);
      dispatch(exportingData(null));
    }
  };

  useEffect(() => {
    if (exportData && exportData?.table == module && validExport) {
      getAllDataExport();
    }
  }, [exportData]);

  /** DELETE HANDLING */
  const deleteData = async () => {
    setLoading(true);

    try {
      await deleteByPath(path, dataSelected.id, source.token);
      dispatchNotification(`Sukses menghapus data ${label}`, "success");
      getAllData();
    } catch (err: any) {
      setLoading(false);
      dispatchNotification(`Gagal menghapus data ${label}`, "danger");
    }
  };

  useEffect(() => {
    if (selected) {
      switch (actionData) {
        case "delete":
          setDataSelected(selected);
          setModalConfirm((prevState: any) => ({
            ...prevState,
            show: true,
          }));
          break;
        case "edit.modal":
          searchParams.delete(ids);
          searchParams.append(ids, get(selected, primaryKey));
          setSearchParams(searchParams);
          break;
        case "create.modal":
          searchParams.delete(ids);
          searchParams.append(ids, get(selected, primaryKey));
          setSearchParams(searchParams);
          break;
        case "edit":
          navigate(`edit/${get(selected, primaryKey)}`);
          break;
        case "detail":
          navigate(`detail/${get(selected, primaryKey)}`);
          break;
        default:
          break;
      }
    }
  }, [actionData, selected]);

  const callbackModalConfirm = (approved = null) => {
    if (approved) {
      setActionData(undefined); // solusinya nambahin ini
      switch (modalConfirm?.action) {
        default:
          deleteData();
          break;
      }
    } else if (approved == false) {
      setActionData(undefined); // solusinya nambahin ini
      switch (modalConfirm?.action) {
        default:
          break;
      }
    }

    if (onCloseModal) {
      onCloseModal(undefined);
    }
  };

  /**
   * ! Pagination
   * @param e
   */
  const handlePaginationClick = (e: any) => {
    const selectedPage = e.selected;
    const offset = selectedPage * pagination.perPage;

    setPagination((prevState: any) => ({
      ...prevState,
      offset: offset,
      currentPage: selectedPage,
    }));
  };

  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = "", type: string = "") => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  /** HANDLE CLOSE MODAL */
  useEffect(() => {
    if (closeModal && action && onCloseModal) {
      onCloseModal(undefined);
    }
  }, [closeModal]);

  useEffect(() => {
    return () => {
      setRespData([]);
    };
  }, []);

  const validateImax = (row: any, value: any, field: string) => {
    // parse ke number
    const valNum = Number(value);
    const iMaxNum = Number(row?.i_max);

    // kalau parsing gagal (NaN), skip validasi
    if (isNaN(valNum) || isNaN(iMaxNum)) {
      return true;
    }

    // baru banding numerik
    if (valNum > iMaxNum) {
      const mess = `Nilai Pengukuran ${field} lebih besar dari I Max`;
      console.log(mess);
      dispatchNotification(mess, "danger");
      return false;
    }

    return true;
  };

  //   const [cellData, setCellData] = useState({});
  //   useEffect(() => {
  //     if (Grid.current) {
  //         Grid.current.refreshdata(); // 🔥 Paksa refresh seluruh grid agar warna berubah
  //     }
  // }, [cellData]); // 🔥 Akan berjalan setiap kali cellData berubah
  // const onCellendedit = (item: any) => {
  //   const { args } = item;

  //   const datum: string = Array.isArray(queryParams?.date)
  //   ? queryParams?.date[0] ?? moment().format("YYYY-MM-DD")
  //   : queryParams?.date ?? moment().format("YYYY-MM-DD");

  //   const valentriop = 2;
  //   const valscadaop = 3;

  //   const isAuthorized = () => {
  //     return (
  //       args?.row.id_ref_lokasi_gi === id_ref_lokasi_gi ||
  //       currentUser?.roleId === "1b4aa951-e537-483a-9b03-715f4062111e" ||
  //       currentUser?.roleId === "d62918b6-13b9-429b-a48b-bfebd3f28c4f"
  //     );
  //   };

  //   if (!isAuthorized()) {
  //     alert("Anda Tidak Mempunyai Hak Akses");
  //     return;
  //   }

  //   if (args?.oldvalue !== args?.value) {
  //     const validation = validateImax(args?.row, args?.value, args?.datafield);

  //     if (validation) {
  //       // const fieldPrefix = args?.datafield?.substring(0, 1); // i / r / s / t
  //       const fieldTime = args?.datafield?.substring(1);      // 0000, 0030, dst

  //       // Fungsi helper ubah "0000" jadi "00:00"
  //       const formatTime = (time: string) => `${time.slice(0, 2)}:${time.slice(2)}`;

  //       const waktuFormatted = formatTime(fieldTime);
  //       const scField = `sc${fieldTime}`;
  //       const scValue = (args?.row[scField] === "0" || args?.row[scField] === 0 || args?.row[scField] == null)
  //         ? valentriop
  //         : valscadaop;

  //       let dynamicParams: any = {};

  //       // === colsc & valsc ===
  //       dynamicParams["colsc"] = `sc${fieldTime}`;
  //       dynamicParams["valsc"] = scValue;

  //       updateData(
  //         path,
  //         {
  //           ...dynamicParams,
  //           col: args?.datafield,
  //           val: args?.value,
  //           id_user_update: currentUser?.id_user,
  //           id_parent_lokasi: args?.row.id_parent_lokasi,
  //           // id_ref_lokasi_gi: args?.row.id_ref_lokasi_gi,
  //           id_ref_lokasi: args?.row.id_ref_lokasi,
  //           id_apps: "765f9bd7-583e-4551-9c29-2930b806b856",
  //           datum: datum,
  //           waktu: waktuFormatted,
  //         },
  //         args?.row.id
  //       );
  //     }
  //   }

  let lastKeyPressed: string | null = null;

  document.addEventListener("keydown", (e: any) => {
    lastKeyPressed = e.key;
  });
    const giArray = useMemo(() => {
  if (!id_ref_lokasi_gi) return [];
  return typeof id_ref_lokasi_gi === 'string'
    ? id_ref_lokasi_gi.split(',').filter(Boolean)
    : [id_ref_lokasi_gi];
}, [id_ref_lokasi_gi]);

  const onCellendedit = (item: any) => {
    const { args } = item;
    // 2. Cek perubahan
    const field = args.datafield;
    const oldRaw =
      typeof args.oldvalue === "object" ? args.oldvalue?.value : args.oldvalue;
    const newRaw =
      typeof args.value === "object" ? args.value?.value : args.value;

    const normalize = (v: any) =>
      v === null || v === undefined ? "" : `${v}`.trim();
    const oldVal = normalize(oldRaw);
    const newVal = normalize(newRaw);

    const isSame = oldVal === newVal;

    if (isSame) {
      // console.log(`Skip update karena nilai tidak berubah: field=${field}, value=${newVal}`);
      return;
    }

    // 2. Cek apakah ini navigasi TAB dan tidak ada input real
    if (lastKeyPressed === "Tab" && isSame) {
      // console.log(`Skip update karena Tab dan nilai sama`);
      lastKeyPressed = null;
      return;
    }

    lastKeyPressed = null; // reset agar tidak leak

    // 1. Autorisasi
   const isAuthorized = () =>
      giArray.includes(args.row.id_parent_lokasi) || // ✅ 1 atau >1 GI
      currentUser.roleId === "1b4aa951-e537-483a-9b03-715f4062111e" ||
      currentUser.roleId === "d62918b6-13b9-429b-a48b-bfebd3f28c4f" ||
      currentUser.roleId === "080eac59-0928-4786-be80-4509c3927afe";

    if (!isAuthorized()) {
      alert("Anda Tidak Mempunyai Hak Akses");
      return;
    }
    // 3. Setup tanggal & waktu dasar
    const datum: string = Array.isArray(queryParams?.date)
      ? queryParams.date[0] ?? moment().format("YYYY-MM-DD")
      : queryParams.date ?? moment().format("YYYY-MM-DD");
    const waktuNow = moment().format("HH:mm");
    const updateRow = "0";

    // 4. Inisialisasi payload dasar, termasuk waktu default
    const dynamicParams: any = {
      id_user_update: currentUser.id_user,
      id_parent_lokasi: args.row.id_parent_lokasi,
      id_ref_lokasi_gi: args.row.id_ref_lokasi_gi,
      id_ref_lokasi: args.row.id_ref_lokasi,
      id_apps: "765f9bd7-583e-4551-9c29-2930b806b856",
      datum,
      waktu: waktuNow,
      update_row: updateRow,
    };

    // Static fields yang skip validateImax
    const allowedStatic = [
      "i_max",
      "no_urut_cell",
      "status_cb",
      "rel",
      "keterangan",
    ];

    // Daftar kode waktu yang valid
    const validTimes = [
      "0000",
      "0030",
      "0100",
      "0130",
      "0200",
      "0230",
      "0300",
      "0330",
      "0400",
      "0430",
      "0500",
      "0530",
      "0600",
      "0630",
      "0700",
      "0730",
      "0800",
      "0830",
      "0900",
      "0930",
      "1000",
      "1030",
      "1100",
      "1130",
      "1200",
      "1230",
      "1300",
      "1330",
      "1400",
      "1430",
      "1500",
      "1530",
      "1600",
      "1630",
      "1700",
      "1730",
      "1800",
      "1830",
      "1900",
      "1930",
      "2000",
      "2030",
      "2100",
      "2130",
      "2200",
      "2230",
      "2300",
      "2330",
    ];

    if (field.startsWith("tap")) {
      // === TAP branch: SKIP validateImax ===

      // ekstrak kode waktu
      const timeCode = field.slice(3);
      if (!validTimes.includes(timeCode)) {
        alert(`Kode waktu tidak valid: ${timeCode}`);
        return;
      }

      // format waktu & SC
      const waktuFromCode = `${timeCode.slice(0, 2)}:${timeCode.slice(2)}`;
      const scField = `sc${timeCode}`;
      const scValue = !args.row[scField] || args.row[scField] === "0" ? 2 : 3;
      const updateRow = "1";
      Object.assign(dynamicParams, {
        waktu: waktuFromCode,
        colsc: scField,
        valsc: scValue,
        coltap: field,
        valtap: args.value,
        update_row: updateRow,
      });
    } else if (
      ["r", "s", "t"].includes(field[0]) &&
      field.length === 5 && // Contoh: "r0000"
      validTimes.includes(field.slice(1))
    ) {
      if (!validateImax(args.row, args.value, field)) return;

      const timeCode = field.slice(1);
      const waktuFromCode = `${timeCode.slice(0, 2)}:${timeCode.slice(2)}`;
      const scField = `sc${timeCode}`;
      const scValue = !args.row[scField] || args.row[scField] === "0" ? 2 : 3;
      const updateRow = "1";
      Object.assign(dynamicParams, {
        waktu: waktuFromCode,
        colsc: scField,
        valsc: scValue,
        col: field,
        val: args.value,
        update_row: updateRow,
      });
    } else if (allowedStatic.includes(field)) {
      // === Static fields: langsung assign ===
      dynamicParams[field] = args.value;
    } else {
      alert(`Field tidak dikenali: ${field}`);
      return;
    }

    // 9. Kirim request
    // console.log("Kirim params →", dynamicParams);
    updateData(path, dynamicParams, args.row.id);
  };

  // const onCellendedit = (item: any) => {
  //   const { args } = item;
  //   const datum = queryParams?.date ? queryParams?.date : moment().format("YYYY-MM-DD");
  //   const valentriop = 2;
  //   const valscadaop = 3;

  //   let params: any = {}; // Objek untuk menyimpan perubahan

  //   const isAuthorized = () => {
  //         return (
  //           args?.row.id_ref_lokasi_gi === id_ref_lokasi_gi ||
  //           currentUser?.roleId === "1b4aa951-e537-483a-9b03-715f4062111e" ||
  //           currentUser?.roleId === "d62918b6-13b9-429b-a48b-bfebd3f28c4f"
  //         );
  //       };

  //       if (!isAuthorized()) {
  //         alert("Anda Tidak Mempunyai Hak Akses");
  //         return;
  //       }

  //   if (args?.oldvalue !== args?.value) {
  //     const validation = validateImax(args?.row, args?.value, args?.datafield);

  //     if (validation) {
  //       // Mapping otomatis untuk i0000 - i2330 dan r/s/t0000 - r/s/t2330
  //       const timeIntervals = [
  //         "0000", "0030", "0100", "0130", "0200", "0230", "0300", "0330", "0400", "0430",
  //         "0500", "0530", "0600", "0630", "0700", "0730", "0800", "0830", "0900", "0930",
  //         "1000", "1030", "1100", "1130", "1200", "1230", "1300", "1330", "1400", "1430",
  //         "1500", "1530", "1600", "1630", "1700", "1730", "1800", "1830", "1900", "1930",
  //         "2000", "2030", "2100", "2130", "2200", "2230", "2300", "2330"
  //       ];

  //       const datafields = ["i", "r", "s", "t"]; // Semua field yang perlu dicek

  //       datafields.forEach((prefix) => {
  //         timeIntervals.forEach((time) => {
  //           if (args?.datafield === `${prefix}${time}`) {
  //             const key = `sc${time}`; // Nama parameter yang akan dikirim
  //             params[key] = args?.row[key] === "0" ? valentriop : valscadaop;
  //           }
  //         });
  //       });

  //       console.log("Params yang dikirim:", params); // Debugging untuk cek apakah params terisi

  //       updateData(path, {
  //         [args?.datafield]: args?.value,
  //         id_user_update: currentUser?.id_user,
  //         id_parent_lokasi: args?.row.id_parent_lokasi,
  //         id_ref_lokasi_gi: args?.row.id_ref_lokasi_gi,
  //         id_ref_lokasi: args?.row.id_ref_lokasi,
  //         datum: datum,
  //         ...params,
  //       }, args?.row.id);
  //     }
  //   }
  // };

  // console.log("columnsConfig", columnsConfig);
  // const allowedPageSizes = [10, 25, 50, 100, 'all'];
  const onChangeItemPerPage = (value = pagination.perPage) => {
    setPagination((prev: any) => ({ ...prev, currentPage: 0, perPage: value }));
  };

  const sourcesData: any = {
    // datafields: columnsConfig?.datafield,
    datatype: "array",
    id: "m\\:properties>d\\:OrderID",
    pagenum: 3,
    // pager: (pagenum: any, pagesize: any, oldpagenum: any): void => {
    // callback called when a page or page size is changed.
    // },
    pagesize: 10,
    localdata: rowData,
  };

  const handleReload = () => {
    getAllData(); // Panggil fungsi untuk mengambil data terbaru
  };
  /** HANDLE EDIT DATA */
  const handleAddClick = (e: any) => {
    if (onClickUpdate) {
      onClickUpdate(e);
    } else {
      const target = typeof addbtn == "boolean" ? "edit" : addbtn;
      navigate(target);
    }
  };

  const sources = new jqx.dataAdapter(sourcesData);
  const buttonStyle: React.CSSProperties = {
    display: "inline-block",
    marginLeft: "5px",
    // backgroundColor: '#0484cc', // #fff Warna dasar tombol #ff0e0e
    // color: '#fff', // Warna teks tombol
    border: "none",
    borderRadius: "4px", // Membuat sudut tombol membulat
    cursor: "pointer",
    transition: "background-color 0.3s", // Transisi saat hover
  };
  // useEffect(() => {
  //   if (Grid.current) {
  //     Grid.current.updatebounddata(); // Memaksa update grid
  //   }
  // }, [rowData]);
  const rendergridrows = (params: any): any => {
    return params.data;
  };
  return (
    <>
      {infoLabels.map((item: any) => (
        <Button
          variant={item?.color}
          key={nanoid()}
          className="ms-1 btn-sm mb-1"
          style={{ color: "var(--black)" }}
        >
          {item?.name}
        </Button>
      ))}

      <div
        style={{
          background: "linear-gradient(135deg, #2aa198, #4682b4)",
          borderRadius: "8px",
          padding: "20px",
          display: "flex",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Left side for the title */}
        <div
          style={{
            fontWeight: "bold",
            fontSize: "20px",
            color: "white",
            flex: 2,
          }}
        >
          Telemetring Trafo
        </div>

        <ButtonGroup className="ms-2" aria-label="Basic example">
          {reloadbtn && (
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
          )}

          {updatebtn && (
            <JqxButton
              onClick={handleAddClick}
              width={120}
              height={20}
              style={{
                ...buttonStyle,
                backgroundColor: "#0484cc",
                color: "#fff",
              }}
              className="jqx-button-custom" // Kelas CSS untuk efek hover
            >
              <span>Edit</span>
              <i className="fa-solid fa-edit"></i>
            </JqxButton>
          )}
          {exportbtn && (
            <Dropdown className="hide-toogle">
              <Dropdown.Toggle
                variant=""
                id="dropdown-download"
                className="dropdown-group border-radius-left-0"
                style={{
                  borderTopLeftRadius: 0,
                  borderBottomLeftRadius: 0,
                }}
                disabled={loading}
              >
                <i className="fa fa-download"></i>
                {loading && (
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
          )}
          {/* {exportbtn && (
                                      <JqxButton
                                        onClick={() => getAllDataExportData('xlsx')}
                                        // theme={themeJqx}
                                        width={165}
                                        height={20}
                                        style={{backgroundColor: '#0484cc', color: '#fff' }}
                                        className="jqx-button-custom" // Kelas CSS untuk efek hover
                                      >
                                        <span> Download Excel</span>
                                        <i className="fa-solid fa-file-excel"></i>
                                      </JqxButton>
                                    )}
                                         {exportbtn && (
                                      <JqxButton
                                        onClick={() => getAllDataExportData('csv')}
                                        // theme={themeJqx}
                                        width={165}
                                        height={20}
                                        style={{backgroundColor: '#0484cc', color: '#fff' }}
                                        className="jqx-button-custom" // Kelas CSS untuk efek hover
                                      >
                                        <span> Download Csv</span>
                                        <i className="fa-solid fa-file-csv"></i>
                                      </JqxButton>
                                    )} */}
        </ButtonGroup>
      </div>
      <br></br>
      <br></br>
      <div>
        {/* {rowData?.length > 0 && */}
        <TableLoader isLoading={!!loading} />
        <JqxGrid
          ref={Grid}
          pageable={false}
          editable={editAble}
          scrollfeedback={true}
          width={"100%"}
          height={"900px"}
          selectionmode="multiplecellsadvanced"
          source={sources}
          columns={columnsConfig?.columns}
          altrows={true}
          columnsresize={true}
          {...(filterable && {
            filterable: true,
            showfilterrow: true,
            onFilter: handleOnFilter,
          })}
          onCellendedit={onCellendedit}
          autoupdate={true}
          columngroups={columnsGroupConfig ? columnsGroupConfig : columngroups}
          rendergridrows={rendergridrows}
          virtualmode={true}
        />

        {/* {loading && (
                <div className = "custom-dialog-overlay">
                    <JqxLoader 
                        width={100} 
                        height={30} 
                        autoOpen={true} 
                        textPosition = 'top' 
                        className="jqx-loader"
                    />
                </div>
                
            )} */}
      </div>
      {paging?.show != false && (
        <Pagination
          pagination={pagination}
          handlePaginationClick={handlePaginationClick}
          forced={false}
          onChangeItemPerPage={onChangeItemPerPage}
        />
      )}

      <ModalConfirm
        modalConfirmProps={modalConfirm}
        callbackModalConfirm={callbackModalConfirm}
      />
    </>
  );
}
interface ITableData {
  columnsConfig: any;
  columnsGroupConfig?: any;
  filterParams?: any;
  respDataApi: any;
  rowData: any;
  id_ref_lokasi_gi: any;
  rowSelect?: boolean;
  rowSelectType?: string;
  selectedRows?: any;
  infoLabels?: any[any];
  onCheckedRows?: any;
  filterable?: any;
  selected?: any;
  reloadbtn?: any; // memunculkan tombol reload
  updatebtn?: any; // memunculkan tombol reload
  exportbtn?: any; // memunculkan tombol reload
  onClickUpdate?: any; // memunculkan tombol reload
  addbtn?: any; // memunculkan tombol add
  path?: any;
  exportConfig?: IExportConfig;
  primaryKey: any;
  action?: string | undefined;
  onColumnsChanged?: any;
  paging?: IPaging;
  pagingPresistance?: boolean;
  deleteConfirmation?: any;
  trigger?: any;
  module?: any;
  ids?: any;
  onEmpty?: any;
  exportOptions?: any;
  containerClass?: string;
  approvalAlias?: any;
  onCloseModal?: any;
  exportingOptions?: any;
  styles?: any;
  request?: boolean;
  validExport?: boolean;
  editAble?: boolean;
}

interface IPaging {
  perPage?: any;
  show?: boolean;
  offset?: number;
  currentPage?: any;
  pageCount?: number;
  totalData?: number;
  marginPagesDisplayed?: number;
  pageRangeDisplayed?: number;
}

interface IExportConfig {
  path?: string;
  addParams?: any;
  customParams?: any;
}
