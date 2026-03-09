import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import 'whatwg-fetch';
import axios from 'axios';
import { getAllByPath, putByPath, postByPath, getAllDownload } from '@app/services/main.service';
import qs from 'query-string';
import fileDownload from 'js-file-download';
import { exportingData, reloadingData, generatingData } from '@app/store/reducers/app';
import moment from 'moment';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { addNotification } from '@app/store/notification/notification.action';
import { customParamsService } from '@app/helper/browser.helper';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import Pagination from '@app/components/Pagination/PaginationTelemetering';
import JqxGrid, {
  jqx
} from "jqwidgets-scripts/jqwidgets-react-tsx/jqxgrid";
/** COMPONENTS */

type Props = {
  pathServiceCountNull?: any,
  pathService: any,
  primaryKey: string,
  children?: any
  label: string
  module: string
  parentField?: string
  callBackCount?: any
  roleActions?: any
  customFilter?: any
  customParams?: any
  allowAdding?: boolean
  allowDeleting?: boolean
  allowUpdating?: boolean
  ChangeColorRow?: boolean
  columnsGroupConfig?: any
  columnsConfig?: any
  respDataApi?: any
  rowData?: any
  filterable?: any;
  id_roles?: any; // memunculkan tombol edit
};

function TablePengukuranBeban({
  roleActions,
  pathService,
  callBackCount,
  label,
  module,
  id_roles,
  allowUpdating = true,
  customFilter = [],
  customParams = {},
  columnsGroupConfig,
  columnsConfig,
  filterable = false,
  respDataApi,
  rowData,
  // primaryKey
  // ChangeColorRow = false
}: Props) {
  /** DATA RESP */
  const { exportData,activeFilters, reloadData, generateData, callbackForm} = useSelector((state: any) => state.app);
  const queryParams = qs.parse(location.search);
  const source = axios.CancelToken.source();
  const Grid = useRef<JqxGrid>(null);
  const { currentUser } = useSelector((state: any) => state.auth);
  const [data, setData] = useState<any>();

  const [pagination, setPagination] = useState<any>({
    perPage: 1000000,
    offset: 0,
    currentPage: 0,
    pageCount: 0,
    totalData: 0,
    marginPagesDisplayed: 2,
    pageRangeDisplayed: 7,
    info: null
  });
  let filtersRowParams: any = {};
  const [sourcesData, setSourcesData] = useState<any>({
    // datafields: columnsConfig?.datafield,
    datatype: 'array',
    id: 'm\\:properties>d\\:OrderID',
    pagenum: 3,
    // pager: (pagenum: any, pagesize: any, oldpagenum: any): void => {
    // callback called when a page or page size is changed.
    // },
    pagesize: pagination,
    localdata: []
  })
  const [loading, setLoading] = useState<boolean>()
  const dispatch = useDispatch();


  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  /** GET DATA PAGINATION */
  const getAllData = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    setLoading(true)
    let filter = customParamsService(customFilter, queryParams);
    try {
      const params = {
        page: queryParams.page ? queryParams.page : 1,
        limit: pagination.perPage,
        id_pusat: queryParams?.__pusat ? queryParams?.__pusat : null,
        id_regional: queryParams?.__regional
          ? queryParams?.__regional
          : null,
        id_pemilik:
          currentUser?.level == "UNIT_INDUK"
            ? currentUser?.id_unit_lokasi
            : queryParams?.__pemilik,
        id_pengelola:
          currentUser?.level == "UP2D" || currentUser?.level == "UP3"
            ? currentUser?.id_unit_lokasi
            : queryParams?.__pengelola,
        id_sub_pengelola:
          currentUser?.level == "ULP"
            ? currentUser?.id_unit_lokasi
            : queryParams?.__subpengelola,
        id_parent_lokasi: queryParams?.__parent_lokasi
          ? queryParams?.__parent_lokasi
          : null,
        id_ref_lokasi_gi: queryParams?.__ref_lokasi_gi
          ? queryParams?.__ref_lokasi_gi
          : null,
        ...filter,
        ...customParams,
        ...filtersRowParams,
        ...activeFilters?.filters,
        year_before: activeFilters?.filters?.year_before
          ? activeFilters?.filters?.year_before + '-01-01'
          : undefined,
        year_after: activeFilters?.filters?.year_after
          ? activeFilters?.filters?.year_after + '-01-01'
          : undefined,
        month_before: activeFilters?.filters?.month_before
          ? activeFilters?.filters?.month_before + '-01'
          : undefined,
        month_after: activeFilters?.filters?.month_after
          ? activeFilters?.filters?.month_after + '-01'
          : undefined,
   sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi",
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
      const req: any = await getAllByPath(pathService, params, source.token);

      const { results, total } = req;

      if (callBackCount && roleActions?.generate) {
        callBackCount(total < 1, params)
      }

      setPagination((prevState: any) => ({
        ...prevState,
        pageCount: Math.ceil(total / pagination?.perPage),
        totalData: total,
      }));
      let data = results.map((item: any, index: number) => {
        item.number = pagination.currentPage * pagination.perPage + (index + 1);
        return item;
      });
      setLoading(false);
      setData(data)
      // return data;
    } catch (err: any) {
      setLoading(false)
      setData(null)
    }
  };

  /** EXPORTING DATA */
  const getAllDataExport = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    let filter = customParamsService(customFilter, queryParams);

    const params = {
      page: 1,
      limit: 10,
      id_parent_lokasi: queryParams?.__parent_lokasi ? queryParams?.__parent_lokasi : null,
      // datum_date: queryParams?.date ? queryParams?.date : moment().format("YYYY-MM-DD"),
      // datum: queryParams?.time ? `${queryParams?.date} ${queryParams?.time}` : null,
      export: true,
      id_pusat: queryParams?.__pusat ? queryParams?.__pusat : null,
            id_regional: queryParams?.__regional
              ? queryParams?.__regional
              : null,
            id_pemilik:
              currentUser?.level == "UNIT_INDUK"
                ? currentUser?.id_unit_lokasi
                : queryParams?.__pemilik,
            id_pengelola:
              currentUser?.level == "UP2D" || currentUser?.level == "UP3"
                ? currentUser?.id_unit_lokasi
                : queryParams?.__pengelola,
            id_sub_pengelola:
              currentUser?.level == "ULP"
                ? currentUser?.id_unit_lokasi
                : queryParams?.__subpengelola,
            
            id_ref_lokasi_gi: queryParams?.__ref_lokasi_gi
              ? queryParams?.__ref_lokasi_gi
              : null,
      export_type: exportData?.type,
      ...filter,
      ...customParams,
      sort_by: "datum,no_urut_cell"
    };
    // if (queryParams?.time) {
    //   params.datum = queryParams?.time ? `${queryParams?.date} ${queryParams?.time}` : null;
    // } else if (queryParams?.date) {
    params.datum = queryParams?.date ? queryParams?.date : moment().format("YYYY-MM-DD")
    // }

    try {
      let req: any = await getAllDownload(
        pathService,
        params,
        source.token
      );

      /** RESET EXPORT */
      const dataBlob = req?.data;
      const headers = req?.headers;
      let content: string = headers['content-disposition'];
      const filename = content
        .replace('attachment; filename=', '')
        .replaceAll('"', '');
      fileDownload(
        dataBlob,
        `${label}_${moment().format('YYYY-MM-DD HH_mm_ss')}_${filename.includes(exportData?.type) ? filename : `${filename}.${exportData?.type}`}`
      );
      dispatch(exportingData(null));
    } catch (err: any) {

      let message: string = err?.response ? `, ${err?.response?.data?.message}` : err?.response?.data?.config?.statusText;
      // console.log("message", message);
      message;

      dispatchNotification(`Gagal export / download data/ Data kosong`, 'danger');

      dispatch(exportingData(null));
    }
  };


  const getGenerate = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    let filter = customParamsService(customFilter, queryParams);

    setLoading(true);
    try {
      const params = {
        id_user_entri: currentUser.id_user,
        id_parent_lokasi: queryParams?.__parent_lokasi,
        datum: queryParams?.date,
        ...filter,
        ...customParams
      };

      const req: any = await postByPath(`${pathService}/generate`, params, source.token);

      if (generateData) {
        dispatch(generatingData(null))
        dispatch(reloadingData(moment().valueOf()))
      }
      if (req?.status === 404 || req?.status === 400) {
        dispatchNotification(`Gagal Generate data ${req?.message}`, 'danger');
      }
      return req.results;
    } catch (err: any) {
      let message: string = err?.response ? `, ${err?.response?.data?.message}` : err?.response?.data?.config?.statusText;

      dispatchNotification(`Gagal Generate data ${message}`, 'danger');
      // dispatchNotification(`Gagal Generate data`, 'danger');
      setLoading(false);
      if (generateData) {
        dispatch(generatingData(null))
      }
    }
  };


  const handlePaginationClick = (e: any) => {
    const selectedPage = e.selected;
    const offset = selectedPage * pagination.perPage;

    setPagination((prevState: any) => ({
      ...prevState,
      offset: offset,
      currentPage: selectedPage,
    }));
  };

  const updateData = async (url: string, params: any, id: any) => {
    try {
      let req: any = await putByPath(`${url}`, params, id, source.token)

      if (req?.status === 404) {
        dispatchNotification(`${req?.message}`, 'danger');
      }
      if (req?.status === 200) {
        dispatchNotification(`${req?.message}`, 'success');
      }
      getAllData()
    } catch (error: any) {
      let message: string = error?.response ? `, ${error?.response?.data?.message}` : error?.response?.data?.config?.statusText;

      dispatchNotification(`${message}`, 'danger');
      setLoading(false);
    }
  }

  useEffect(() => {
    if (
      activeFilters != null &&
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
    // searchValue,
    // trigger,
    // path,
    activeFilters,
    callbackForm,
    location.pathname,
    pathService
    
  ]);

  /** HANDLE RELOAD DATA CLICK */
  useEffect(() => {
    if (reloadData && reloadData?.includes("default")) {
      getAllData();
    } else if (module != null) {
      if (reloadData && reloadData?.includes(module)) {
        getAllData()
      }
    }

  }, [reloadData]);
  const onChangeItemPerPage = (value = pagination.perPage) => {
    setPagination((prev: any) => ({ ...prev, currentPage: 0, perPage: value }));
  };

  useEffect(() => {
    if (data)
      respDataApi(data)
    return () => {
      source.cancel()
    }
  }, [data]);

  useEffect(() => {
    if (rowData) {
      setSourcesData((prev: any) => {
        return {
          ...prev,
          localdata: rowData || []
        }
      })
    }
    return () => {
      source.cancel()
    }
  }, [rowData]);

  useEffect(() => {
    if (exportData && exportData?.table == module) {
      getAllDataExport();
    }
  }, [exportData]);

  useEffect(() => {
    if (generateData && generateData?.table == module) {
      getGenerate();
    }
  }, [generateData]);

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

    handleReloadData();
  
  };
  const sources = new jqx.dataAdapter(sourcesData)
  const validateImax = (row: any, value: any, field: any) => {
    console.log("validateImax");
    if (value > row?.i_max) {
      const mess = `Nilai Pengukuran ${field} lebih besar dari I Max`;
      console.log(mess);
      dispatchNotification(mess, "danger");
      return false;
    } else {
      return true;
    }
  };
  const onCellendedit = (item: any) => {
      const { args } = item;
      const datum = queryParams?.date
        ? queryParams?.date
        : moment().format("YYYY-MM-DD");
        const valentriop = 2;
        const valscadaop = 3;

        const params: any = {};


        if (args?.oldvalue != args?.value) {
          const validation = validateImax(
            args?.row,
            args?.value,
            args?.datafield
          );

          if (validation) {
            if (args?.datafield == "i0000") {
              if (args?.row.sc0000 == "0") {
                params.sc0000 = valentriop;
              } else if (args?.row.sc0000 == "1") {
                params.sc0000 = valscadaop;
              }
            }
            if (args?.datafield == "i0030") {
              if (args?.row.sc0030 == "0") {
                params.sc0030 = valentriop;
              } else if (args?.row.sc0030 == "1") {
                params.sc0030 = valscadaop;
              }
            }

            if (args?.datafield == "i0100") {
              if (args?.row.sc0100 == "0") {
                params.sc0100 = valentriop;
              } else if (args?.row.sc0100 == "1") {
                params.sc0100 = valscadaop;
              }
            }

            if (args?.datafield == "i0130") {
              if (args?.row.sc0130 == "0") {
                params.sc0130 = valentriop;
              } else if (args?.row.sc0130 == "1") {
                params.sc0130 = valscadaop;
              }
            }

            if (args?.datafield == "i0200") {
              if (args?.row.sc0200 == "0") {
                params.sc0200 = valentriop;
              } else if (args?.row.sc0200 == "1") {
                params.sc0200 = valscadaop;
              }
            }

            if (args?.datafield == "i0230") {
              if (args?.row.sc0230 == "0") {
                params.sc0230 = valentriop;
              } else if (args?.row.sc0230 == "1") {
                params.sc0230 = valscadaop;
              }
            }

            if (args?.datafield == "i0300") {
              if (args?.row.sc0300 == "0") {
                params.sc0300 = valentriop;
              } else if (args?.row.sc0300 == "1") {
                params.sc0300 = valscadaop;
              }
            }

            if (args?.datafield == "i0330") {
              if (args?.row.sc0330 == "0") {
                params.sc0330 = valentriop;
              } else if (args?.row.sc0330 == "1") {
                params.sc0330 = valscadaop;
              }
            }

            if (args?.datafield == "i0400") {
              if (args?.row.sc0400 == "0") {
                params.sc0400 = valentriop;
              } else if (args?.row.sc0400 == "1") {
                params.sc0400 = valscadaop;
              }
            }

            if (args?.datafield == "i0430") {
              if (args?.row.sc0430 == "0") {
                params.sc0430 = valentriop;
              } else if (args?.row.sc0430 == "1") {
                params.sc0430 = valscadaop;
              }
            }

            if (args?.datafield == "i0500") {
              if (args?.row.sc0500 == "0") {
                params.sc0500 = valentriop;
              } else if (args?.row.sc0500 == "1") {
                params.sc0500 = valscadaop;
              }
            }

            if (args?.datafield == "i0530") {
              if (args?.row.sc0530 == "0") {
                params.sc0530 = valentriop;
              } else if (args?.row.sc0530 == "1") {
                params.sc0530 = valscadaop;
              }
            }
            if (args?.datafield == "i0600") {
              if (args?.row.sc0600 == "0") {
                params.sc0600 = valentriop;
              } else if (args?.row.sc0600 == "1") {
                params.sc0600 = valscadaop;
              }
            }

            if (args?.datafield == "i0630") {
              if (args?.row.sc0630 == "0") {
                params.sc0630 = valentriop;
              } else if (args?.row.sc0630 == "1") {
                params.sc0630 = valscadaop;
              }
            }

            if (args?.datafield == "i0700") {
              if (args?.row.sc0700 == "0") {
                params.sc0700 = valentriop;
              } else if (args?.row.sc0700 == "1") {
                params.sc0700 = valscadaop;
              }
            }

            if (args?.datafield == "i0730") {
              if (args?.row.sc0730 == "0") {
                params.sc0730 = valentriop;
              } else if (args?.row.sc0730 == "1") {
                params.sc0730 = valscadaop;
              }
            }

            if (args?.datafield == "i0800") {
              if (args?.row.sc0800 == "0") {
                params.sc0800 = valentriop;
              } else if (args?.row.sc0800 == "1") {
                params.sc0800 = valscadaop;
              }
            }
            if (args?.datafield == "i0830") {
              if (args?.row.sc0830 == "0") {
                params.sc0830 = valentriop;
              } else if (args?.row.sc0830 == "1") {
                params.sc0830 = valscadaop;
              }
            }

            if (args?.datafield == "i0900") {
              if (args?.row.sc0900 == "0") {
                params.sc0900 = valentriop;
              } else if (args?.row.sc0900 == "1") {
                params.sc0900 = valscadaop;
              }
            }

            if (args?.datafield == "i0930") {
              if (args?.row.sc0930 == "0") {
                params.sc0930 = valentriop;
              } else if (args?.row.sc0930 == "1") {
                params.sc0930 = valscadaop;
              }
            }

            if (args?.datafield == "i1000") {
              if (args?.row.sc1000 == "0") {
                params.sc1000 = valentriop;
              } else if (args?.row.sc1000 == "1") {
                params.sc1000 = valscadaop;
              }
            }

            if (args?.datafield == "i1030") {
              if (args?.row.sc1030 == "0") {
                params.sc1030 = valentriop;
              } else if (args?.row.sc1030 == "1") {
                params.sc1030 = valscadaop;
              }
            }

            if (args?.datafield == "i1100") {
              if (args?.row.sc1100 == "0") {
                params.sc1100 = valentriop;
              } else if (args?.row.sc1100 == "1") {
                params.sc1100 = valscadaop;
              }
            }

            if (args?.datafield == "i1130") {
              if (args?.row.sc1130 == "0") {
                params.sc1130 = valentriop;
              } else if (args?.row.sc1130 == "1") {
                params.sc1130 = valscadaop;
              }
            }

            if (args?.datafield == "i1200") {
              if (args?.row.sc1200 == "0") {
                params.sc1200 = valentriop;
              } else if (args?.row.sc1200 == "1") {
                params.sc1200 = valscadaop;
              }
            }

            if (args?.datafield == "i1230") {
              if (args?.row.sc1230 == "0") {
                params.sc1230 = valentriop;
              } else if (args?.row.sc1230 == "1") {
                params.sc1230 = valscadaop;
              }
            }

            if (args?.datafield == "i1300") {
              if (args?.row.sc1300 == "0") {
                params.sc1300 = valentriop;
              } else if (args?.row.sc1300 == "1") {
                params.sc1300 = valscadaop;
              }
            }

            if (args?.datafield == "i1330") {
              if (args?.row.sc1330 == "0") {
                params.sc1330 = valentriop;
              } else if (args?.row.sc1330 == "1") {
                params.sc1330 = valscadaop;
              }
            }

            if (args?.datafield == "i1400") {
              if (args?.row.sc1400 == "0") {
                params.sc1400 = valentriop;
              } else if (args?.row.sc1400 == "1") {
                params.sc1400 = valscadaop;
              }
            }

            if (args?.datafield == "i1430") {
              if (args?.row.sc1430 == "0") {
                params.sc1430 = valentriop;
              } else if (args?.row.sc1430 == "1") {
                params.sc1430 = valscadaop;
              }
            }

            if (args?.datafield == "i1500") {
              if (args?.row.sc1500 == "0") {
                params.sc1500 = valentriop;
              } else if (args?.row.sc1500 == "1") {
                params.sc1500 = valscadaop;
              }
            }

            if (args?.datafield == "i1530") {
              if (args?.row.sc1530 == "0") {
                params.sc1530 = valentriop;
              } else if (args?.row.sc1530 == "1") {
                params.sc1530 = valscadaop;
              }
            }

            if (args?.datafield == "i1600") {
              if (args?.row.sc1600 == "0") {
                params.sc1600 = valentriop;
              } else if (args?.row.sc1600 == "1") {
                params.sc1600 = valscadaop;
              }
            }
            if (args?.datafield == "i1630") {
              if (args?.row.sc1630 == "0") {
                params.sc1630 = valentriop;
              } else if (args?.row.sc1630 == "1") {
                params.sc1630 = valscadaop;
              }
            }

            if (args?.datafield == "i1700") {
              if (args?.row.sc1700 == "0") {
                params.sc1700 = valentriop;
              } else if (args?.row.sc1700 == "1") {
                params.sc1700 = valscadaop;
              }
            }

            if (args?.datafield == "i1730") {
              if (args?.row.sc1730 == "0") {
                params.sc1730 = valentriop;
              } else if (args?.row.sc1730 == "1") {
                params.sc1730 = valscadaop;
              }
            }
            if (args?.datafield == "i1800") {
              if (args?.row.sc1800 == "0") {
                params.sc1800 = valentriop;
              } else if (args?.row.sc1800 == "1") {
                params.sc1800 = valscadaop;
              }
            }

            if (args?.datafield == "i1830") {
              if (args?.row.sc1830 == "0") {
                params.sc1830 = valentriop;
              } else if (args?.row.sc1830 == "1") {
                params.sc1830 = valscadaop;
              }
            }

            if (args?.datafield == "i1900") {
              if (args?.row.sc1900 == "0") {
                params.sc1900 = valentriop;
              } else if (args?.row.sc1900 == "1") {
                params.sc1900 = valscadaop;
              }
            }

            if (args?.datafield == "i1930") {
              if (args?.row.sc1930 == "0") {
                params.sc1930 = valentriop;
              } else if (args?.row.sc1930 == "1") {
                params.sc1930 = valscadaop;
              }
            }

            if (args?.datafield == "i2000") {
              if (args?.row.sc2000 == "0") {
                params.sc2000 = valentriop;
              } else if (args?.row.sc2000 == "1") {
                params.sc2000 = valscadaop;
              }
            }

            if (args?.datafield == "i2030") {
              if (args?.row.sc2030 == "0") {
                params.sc2030 = valentriop;
              } else if (args?.row.sc2030 == "1") {
                params.sc2030 = valscadaop;
              }
            }

            if (args?.datafield == "i2100") {
              if (args?.row.sc2100 == "0") {
                params.sc2100 = valentriop;
              } else if (args?.row.sc2100 == "1") {
                params.sc2100 = valscadaop;
              }
            }

            if (args?.datafield == "i2130") {
              if (args?.row.sc2130 == "0") {
                params.sc2130 = valentriop;
              } else if (args?.row.sc2130 == "1") {
                params.sc2130 = valscadaop;
              }
            }

            if (args?.datafield == "i2200") {
              if (args?.row.sc2200 == "0") {
                params.sc2200 = valentriop;
              } else if (args?.row.sc2200 == "1") {
                params.sc2200 = valscadaop;
              }
            }
            if (args?.datafield == "i2230") {
              if (args?.row.sc2230 == "0") {
                params.sc2230 = valentriop;
              } else if (args?.row.sc2230 == "1") {
                params.sc2230 = valscadaop;
              }
            }
            if (args?.datafield == "i2300") {
              if (args?.row.sc2300 == "0") {
                params.sc2300 = valentriop;
              } else if (args?.row.sc2300 == "1") {
                params.sc2300 = valscadaop;
              }
            }

            if (args?.datafield == "i2330") {
              if (args?.row.sc2330 == "0") {
                params.sc2330 = valentriop;
              } else if (args?.row.sc2330 == "1") {
                params.sc2330 = valscadaop;
              }
            }

            if (args?.datafield == "r0000") {
              if (args?.row.sc0000 == "0") {
                params.sc0000 = valentriop;
              } else if (args?.row.sc0000 == "1") {
                params.sc0000 = valscadaop;
              }
            }

            if (args?.datafield == "r0030") {
              if (args?.row.sc0030 == "0") {
                params.sc0030 = valentriop;
              } else if (args?.row.sc0030 == "1") {
                params.sc0030 = valscadaop;
              }
            }

            if (args?.datafield == "r0100") {
              if (args?.row.sc0100 == "0") {
                params.sc0100 = valentriop;
              } else if (args?.row.sc0100 == "1") {
                params.sc0100 = valscadaop;
              }
            }

            if (args?.datafield == "r0130") {
              if (args?.row.sc0130 == "0") {
                params.sc0130 = valentriop;
              } else if (args?.row.sc0130 == "1") {
                params.sc0130 = valscadaop;
              }
            }

            if (args?.datafield == "r0200") {
              if (args?.row.sc0200 == "0") {
                params.sc0200 = valentriop;
              } else if (args?.row.sc0200 == "1") {
                params.sc0200 = valscadaop;
              }
            }

            if (args?.datafield == "r0230") {
              if (args?.row.sc0230 == "0") {
                params.sc0230 = valentriop;
              } else if (args?.row.sc0230 == "1") {
                params.sc0230 = valscadaop;
              }
            }

            if (args?.datafield == "r0300") {
              if (args?.row.sc0300 == "0") {
                params.sc0300 = valentriop;
              } else if (args?.row.sc0300 == "1") {
                params.sc0300 = valscadaop;
              }
            }

            if (args?.datafield == "r0330") {
              if (args?.row.sc0330 == "0") {
                params.sc0330 = valentriop;
              } else if (args?.row.sc0330 == "1") {
                params.sc0330 = valscadaop;
              }
            }

            if (args?.datafield == "r0400") {
              if (args?.row.sc0400 == "0") {
                params.sc0400 = valentriop;
              } else if (args?.row.sc0400 == "1") {
                params.sc0400 = valscadaop;
              }
            }

            if (args?.datafield == "r0430") {
              if (args?.row.sc0430 == "0") {
                params.sc0430 = valentriop;
              } else if (args?.row.sc0430 == "1") {
                params.sc0430 = valscadaop;
              }
            }

            if (args?.datafield == "r0500") {
              if (args?.row.sc0500 == "0") {
                params.sc0500 = valentriop;
              } else if (args?.row.sc0500 == "1") {
                params.sc0500 = valscadaop;
              }
            }

            if (args?.datafield == "r0530") {
              if (args?.row.sc0530 == "0") {
                params.sc0530 = valentriop;
              } else if (args?.row.sc0530 == "1") {
                params.sc0530 = valscadaop;
              }
            }
            if (args?.datafield == "r0600") {
              if (args?.row.sc0600 == "0") {
                params.sc0600 = valentriop;
              } else if (args?.row.sc0600 == "1") {
                params.sc0600 = valscadaop;
              }
            }

            if (args?.datafield == "r0630") {
              if (args?.row.sc0630 == "0") {
                params.sc0630 = valentriop;
              } else if (args?.row.sc0630 == "1") {
                params.sc0630 = valscadaop;
              }
            }

            if (args?.datafield == "r0700") {
              if (args?.row.sc0700 == "0") {
                params.sc0700 = valentriop;
              } else if (args?.row.sc0700 == "1") {
                params.sc0700 = valscadaop;
              }
            }

            if (args?.datafield == "r0730") {
              if (args?.row.sc0730 == "0") {
                params.sc0730 = valentriop;
              } else if (args?.row.sc0730 == "1") {
                params.sc0730 = valscadaop;
              }
            }

            if (args?.datafield == "r0800") {
              if (args?.row.sc0800 == "0") {
                params.sc0800 = valentriop;
              } else if (args?.row.sc0800 == "1") {
                params.sc0800 = valscadaop;
              }
            }
            if (args?.datafield == "r0830") {
              if (args?.row.sc0830 == "0") {
                params.sc0830 = valentriop;
              } else if (args?.row.sc0830 == "1") {
                params.sc0830 = valscadaop;
              }
            }

            if (args?.datafield == "r0900") {
              if (args?.row.sc0900 == "0") {
                params.sc0900 = valentriop;
              } else if (args?.row.sc0900 == "1") {
                params.sc0900 = valscadaop;
              }
            }

            if (args?.datafield == "r0930") {
              if (args?.row.sc0930 == "0") {
                params.sc0930 = valentriop;
              } else if (args?.row.sc0930 == "1") {
                params.sc0930 = valscadaop;
              }
            }

            if (args?.datafield == "r1000") {
              if (args?.row.sc1000 == "0") {
                params.sc1000 = valentriop;
              } else if (args?.row.sc1000 == "1") {
                params.sc1000 = valscadaop;
              }
            }

            if (args?.datafield == "r1030") {
              if (args?.row.sc1030 == "0") {
                params.sc1030 = valentriop;
              } else if (args?.row.sc1030 == "1") {
                params.sc1030 = valscadaop;
              }
            }

            if (args?.datafield == "r1100") {
              if (args?.row.sc1100 == "0") {
                params.sc1100 = valentriop;
              } else if (args?.row.sc1100 == "1") {
                params.sc1100 = valscadaop;
              }
            }

            if (args?.datafield == "r1130") {
              if (args?.row.sc1130 == "0") {
                params.sc1130 = valentriop;
              } else if (args?.row.sc1130 == "1") {
                params.sc1130 = valscadaop;
              }
            }

            if (args?.datafield == "r1200") {
              if (args?.row.sc1200 == "0") {
                params.sc1200 = valentriop;
              } else if (args?.row.sc1200 == "1") {
                params.sc1200 = valscadaop;
              }
            }

            if (args?.datafield == "r1230") {
              if (args?.row.sc1230 == "0") {
                params.sc1230 = valentriop;
              } else if (args?.row.sc1230 == "1") {
                params.sc1230 = valscadaop;
              }
            }

            if (args?.datafield == "r1300") {
              if (args?.row.sc1300 == "0") {
                params.sc1300 = valentriop;
              } else if (args?.row.sc1300 == "1") {
                params.sc1300 = valscadaop;
              }
            }

            if (args?.datafield == "r1330") {
              if (args?.row.sc1330 == "0") {
                params.sc1330 = valentriop;
              } else if (args?.row.sc1330 == "1") {
                params.sc1330 = valscadaop;
              }
            }

            if (args?.datafield == "r1400") {
              if (args?.row.sc1400 == "0") {
                params.sc1400 = valentriop;
              } else if (args?.row.sc1400 == "1") {
                params.sc1400 = valscadaop;
              }
            }

            if (args?.datafield == "r1430") {
              if (args?.row.sc1430 == "0") {
                params.sc1430 = valentriop;
              } else if (args?.row.sc1430 == "1") {
                params.sc1430 = valscadaop;
              }
            }

            if (args?.datafield == "r1500") {
              if (args?.row.sc1500 == "0") {
                params.sc1500 = valentriop;
              } else if (args?.row.sc1500 == "1") {
                params.sc1500 = valscadaop;
              }
            }

            if (args?.datafield == "r1530") {
              if (args?.row.sc1530 == "0") {
                params.sc1530 = valentriop;
              } else if (args?.row.sc1530 == "1") {
                params.sc1530 = valscadaop;
              }
            }

            if (args?.datafield == "r1600") {
              if (args?.row.sc1600 == "0") {
                params.sc1600 = valentriop;
              } else if (args?.row.sc1600 == "1") {
                params.sc1600 = valscadaop;
              }
            }
            if (args?.datafield == "r1630") {
              if (args?.row.sc1630 == "0") {
                params.sc1630 = valentriop;
              } else if (args?.row.sc1630 == "1") {
                params.sc1630 = valscadaop;
              }
            }

            if (args?.datafield == "r1700") {
              if (args?.row.sc1700 == "0") {
                params.sc1700 = valentriop;
              } else if (args?.row.sc1700 == "1") {
                params.sc1700 = valscadaop;
              }
            }

            if (args?.datafield == "r1730") {
              if (args?.row.sc1730 == "0") {
                params.sc1730 = valentriop;
              } else if (args?.row.sc1730 == "1") {
                params.sc1730 = valscadaop;
              }
            }
            if (args?.datafield == "r1800") {
              if (args?.row.sc1800 == "0") {
                params.sc1800 = valentriop;
              } else if (args?.row.sc1800 == "1") {
                params.sc1800 = valscadaop;
              }
            }

            if (args?.datafield == "r1830") {
              if (args?.row.sc1830 == "0") {
                params.sc1830 = valentriop;
              } else if (args?.row.sc1830 == "1") {
                params.sc1830 = valscadaop;
              }
            }

            if (args?.datafield == "r1900") {
              if (args?.row.sc1900 == "0") {
                params.sc1900 = valentriop;
              } else if (args?.row.sc1900 == "1") {
                params.sc1900 = valscadaop;
              }
            }

            if (args?.datafield == "r1930") {
              if (args?.row.sc1930 == "0") {
                params.sc1930 = valentriop;
              } else if (args?.row.sc1930 == "1") {
                params.sc1930 = valscadaop;
              }
            }

            if (args?.datafield == "r2000") {
              if (args?.row.sc2000 == "0") {
                params.sc2000 = valentriop;
              } else if (args?.row.sc2000 == "1") {
                params.sc2000 = valscadaop;
              }
            }

            if (args?.datafield == "r2030") {
              if (args?.row.sc2030 == "0") {
                params.sc2030 = valentriop;
              } else if (args?.row.sc2030 == "1") {
                params.sc2030 = valscadaop;
              }
            }

            if (args?.datafield == "r2100") {
              if (args?.row.sc2100 == "0") {
                params.sc2100 = valentriop;
              } else if (args?.row.sc2100 == "1") {
                params.sc2100 = valscadaop;
              }
            }

            if (args?.datafield == "r2130") {
              if (args?.row.sc2130 == "0") {
                params.sc2130 = valentriop;
              } else if (args?.row.sc2130 == "1") {
                params.sc2130 = valscadaop;
              }
            }

            if (args?.datafield == "r2200") {
              if (args?.row.sc2200 == "0") {
                params.sc2200 = valentriop;
              } else if (args?.row.sc2200 == "1") {
                params.sc2200 = valscadaop;
              }
            }
            if (args?.datafield == "r2230") {
              if (args?.row.sc2230 == "0") {
                params.sc2230 = valentriop;
              } else if (args?.row.sc2230 == "1") {
                params.sc2230 = valscadaop;
              }
            }
            if (args?.datafield == "r2300") {
              if (args?.row.sc2300 == "0") {
                params.sc2300 = valentriop;
              } else if (args?.row.sc2300 == "1") {
                params.sc2300 = valscadaop;
              }
            }

            if (args?.datafield == "r2330") {
              if (args?.row.sc2330 == "0") {
                params.sc2330 = valentriop;
              } else if (args?.row.sc2330 == "1") {
                params.sc2330 = valscadaop;
              }
            }

            if (args?.datafield == "s0000") {
              if (args?.row.sc0000 == "0") {
                params.sc0000 = valentriop;
              } else if (args?.row.sc0000 == "1") {
                params.sc0000 = valscadaop;
              }
            }

            if (args?.datafield == "s0030") {
              if (args?.row.sc0030 == "0") {
                params.sc0030 = valentriop;
              } else if (args?.row.sc0030 == "1") {
                params.sc0030 = valscadaop;
              }
            }

            if (args?.datafield == "s0100") {
              if (args?.row.sc0100 == "0") {
                params.sc0100 = valentriop;
              } else if (args?.row.sc0100 == "1") {
                params.sc0100 = valscadaop;
              }
            }

            if (args?.datafield == "s0130") {
              if (args?.row.sc0130 == "0") {
                params.sc0130 = valentriop;
              } else if (args?.row.sc0130 == "1") {
                params.sc0130 = valscadaop;
              }
            }

            if (args?.datafield == "s0200") {
              if (args?.row.sc0200 == "0") {
                params.sc0200 = valentriop;
              } else if (args?.row.sc0200 == "1") {
                params.sc0200 = valscadaop;
              }
            }

            if (args?.datafield == "s0230") {
              if (args?.row.sc0230 == "0") {
                params.sc0230 = valentriop;
              } else if (args?.row.sc0230 == "1") {
                params.sc0230 = valscadaop;
              }
            }

            if (args?.datafield == "s0300") {
              if (args?.row.sc0300 == "0") {
                params.sc0300 = valentriop;
              } else if (args?.row.sc0300 == "1") {
                params.sc0300 = valscadaop;
              }
            }

            if (args?.datafield == "s0330") {
              if (args?.row.sc0330 == "0") {
                params.sc0330 = valentriop;
              } else if (args?.row.sc0330 == "1") {
                params.sc0330 = valscadaop;
              }
            }

            if (args?.datafield == "s0400") {
              if (args?.row.sc0400 == "0") {
                params.sc0400 = valentriop;
              } else if (args?.row.sc0400 == "1") {
                params.sc0400 = valscadaop;
              }
            }

            if (args?.datafield == "s0430") {
              if (args?.row.sc0430 == "0") {
                params.sc0430 = valentriop;
              } else if (args?.row.sc0430 == "1") {
                params.sc0430 = valscadaop;
              }
            }

            if (args?.datafield == "s0500") {
              if (args?.row.sc0500 == "0") {
                params.sc0500 = valentriop;
              } else if (args?.row.sc0500 == "1") {
                params.sc0500 = valscadaop;
              }
            }

            if (args?.datafield == "s0530") {
              if (args?.row.sc0530 == "0") {
                params.sc0530 = valentriop;
              } else if (args?.row.sc0530 == "1") {
                params.sc0530 = valscadaop;
              }
            }
            if (args?.datafield == "s0600") {
              if (args?.row.sc0600 == "0") {
                params.sc0600 = valentriop;
              } else if (args?.row.sc0600 == "1") {
                params.sc0600 = valscadaop;
              }
            }

            if (args?.datafield == "s0630") {
              if (args?.row.sc0630 == "0") {
                params.sc0630 = valentriop;
              } else if (args?.row.sc0630 == "1") {
                params.sc0630 = valscadaop;
              }
            }

            if (args?.datafield == "s0700") {
              if (args?.row.sc0700 == "0") {
                params.sc0700 = valentriop;
              } else if (args?.row.sc0700 == "1") {
                params.sc0700 = valscadaop;
              }
            }

            if (args?.datafield == "s0730") {
              if (args?.row.sc0730 == "0") {
                params.sc0730 = valentriop;
              } else if (args?.row.sc0730 == "1") {
                params.sc0730 = valscadaop;
              }
            }

            if (args?.datafield == "s0800") {
              if (args?.row.sc0800 == "0") {
                params.sc0800 = valentriop;
              } else if (args?.row.sc0800 == "1") {
                params.sc0800 = valscadaop;
              }
            }
            if (args?.datafield == "s0830") {
              if (args?.row.sc0830 == "0") {
                params.sc0830 = valentriop;
              } else if (args?.row.sc0830 == "1") {
                params.sc0830 = valscadaop;
              }
            }

            if (args?.datafield == "s0900") {
              if (args?.row.sc0900 == "0") {
                params.sc0900 = valentriop;
              } else if (args?.row.sc0900 == "1") {
                params.sc0900 = valscadaop;
              }
            }

            if (args?.datafield == "s0930") {
              if (args?.row.sc0930 == "0") {
                params.sc0930 = valentriop;
              } else if (args?.row.sc0930 == "1") {
                params.sc0930 = valscadaop;
              }
            }

            if (args?.datafield == "s1000") {
              if (args?.row.sc1000 == "0") {
                params.sc1000 = valentriop;
              } else if (args?.row.sc1000 == "1") {
                params.sc1000 = valscadaop;
              }
            }

            if (args?.datafield == "s1030") {
              if (args?.row.sc1030 == "0") {
                params.sc1030 = valentriop;
              } else if (args?.row.sc1030 == "1") {
                params.sc1030 = valscadaop;
              }
            }

            if (args?.datafield == "s1100") {
              if (args?.row.sc1100 == "0") {
                params.sc1100 = valentriop;
              } else if (args?.row.sc1100 == "1") {
                params.sc1100 = valscadaop;
              }
            }

            if (args?.datafield == "s1130") {
              if (args?.row.sc1130 == "0") {
                params.sc1130 = valentriop;
              } else if (args?.row.sc1130 == "1") {
                params.sc1130 = valscadaop;
              }
            }

            if (args?.datafield == "s1200") {
              if (args?.row.sc1200 == "0") {
                params.sc1200 = valentriop;
              } else if (args?.row.sc1200 == "1") {
                params.sc1200 = valscadaop;
              }
            }

            if (args?.datafield == "s1230") {
              if (args?.row.sc1230 == "0") {
                params.sc1230 = valentriop;
              } else if (args?.row.sc1230 == "1") {
                params.sc1230 = valscadaop;
              }
            }

            if (args?.datafield == "s1300") {
              if (args?.row.sc1300 == "0") {
                params.sc1300 = valentriop;
              } else if (args?.row.sc1300 == "1") {
                params.sc1300 = valscadaop;
              }
            }

            if (args?.datafield == "s1330") {
              if (args?.row.sc1330 == "0") {
                params.sc1330 = valentriop;
              } else if (args?.row.sc1330 == "1") {
                params.sc1330 = valscadaop;
              }
            }

            if (args?.datafield == "s1400") {
              if (args?.row.sc1400 == "0") {
                params.sc1400 = valentriop;
              } else if (args?.row.sc1400 == "1") {
                params.sc1400 = valscadaop;
              }
            }

            if (args?.datafield == "s1430") {
              if (args?.row.sc1430 == "0") {
                params.sc1430 = valentriop;
              } else if (args?.row.sc1430 == "1") {
                params.sc1430 = valscadaop;
              }
            }

            if (args?.datafield == "s1500") {
              if (args?.row.sc1500 == "0") {
                params.sc1500 = valentriop;
              } else if (args?.row.sc1500 == "1") {
                params.sc1500 = valscadaop;
              }
            }

            if (args?.datafield == "s1530") {
              if (args?.row.sc1530 == "0") {
                params.sc1530 = valentriop;
              } else if (args?.row.sc1530 == "1") {
                params.sc1530 = valscadaop;
              }
            }

            if (args?.datafield == "s1600") {
              if (args?.row.sc1600 == "0") {
                params.sc1600 = valentriop;
              } else if (args?.row.sc1600 == "1") {
                params.sc1600 = valscadaop;
              }
            }
            if (args?.datafield == "s1630") {
              if (args?.row.sc1630 == "0") {
                params.sc1630 = valentriop;
              } else if (args?.row.sc1630 == "1") {
                params.sc1630 = valscadaop;
              }
            }

            if (args?.datafield == "s1700") {
              if (args?.row.sc1700 == "0") {
                params.sc1700 = valentriop;
              } else if (args?.row.sc1700 == "1") {
                params.sc1700 = valscadaop;
              }
            }

            if (args?.datafield == "s1730") {
              if (args?.row.sc1730 == "0") {
                params.sc1730 = valentriop;
              } else if (args?.row.sc1730 == "1") {
                params.sc1730 = valscadaop;
              }
            }
            if (args?.datafield == "s1800") {
              if (args?.row.sc1800 == "0") {
                params.sc1800 = valentriop;
              } else if (args?.row.sc1800 == "1") {
                params.sc1800 = valscadaop;
              }
            }

            if (args?.datafield == "s1830") {
              if (args?.row.sc1830 == "0") {
                params.sc1830 = valentriop;
              } else if (args?.row.sc1830 == "1") {
                params.sc1830 = valscadaop;
              }
            }

            if (args?.datafield == "s1900") {
              if (args?.row.sc1900 == "0") {
                params.sc1900 = valentriop;
              } else if (args?.row.sc1900 == "1") {
                params.sc1900 = valscadaop;
              }
            }

            if (args?.datafield == "s1930") {
              if (args?.row.sc1930 == "0") {
                params.sc1930 = valentriop;
              } else if (args?.row.sc1930 == "1") {
                params.sc1930 = valscadaop;
              }
            }

            if (args?.datafield == "s2000") {
              if (args?.row.sc2000 == "0") {
                params.sc2000 = valentriop;
              } else if (args?.row.sc2000 == "1") {
                params.sc2000 = valscadaop;
              }
            }

            if (args?.datafield == "s2030") {
              if (args?.row.sc2030 == "0") {
                params.sc2030 = valentriop;
              } else if (args?.row.sc2030 == "1") {
                params.sc2030 = valscadaop;
              }
            }

            if (args?.datafield == "s2100") {
              if (args?.row.sc2100 == "0") {
                params.sc2100 = valentriop;
              } else if (args?.row.sc2100 == "1") {
                params.sc2100 = valscadaop;
              }
            }

            if (args?.datafield == "s2130") {
              if (args?.row.sc2130 == "0") {
                params.sc2130 = valentriop;
              } else if (args?.row.sc2130 == "1") {
                params.sc2130 = valscadaop;
              }
            }

            if (args?.datafield == "s2200") {
              if (args?.row.sc2200 == "0") {
                params.sc2200 = valentriop;
              } else if (args?.row.sc2200 == "1") {
                params.sc2200 = valscadaop;
              }
            }
            if (args?.datafield == "s2230") {
              if (args?.row.sc2230 == "0") {
                params.sc2230 = valentriop;
              } else if (args?.row.sc2230 == "1") {
                params.sc2230 = valscadaop;
              }
            }
            if (args?.datafield == "s2300") {
              if (args?.row.sc2300 == "0") {
                params.sc2300 = valentriop;
              } else if (args?.row.sc2300 == "1") {
                params.sc2300 = valscadaop;
              }
            }

            if (args?.datafield == "s2330") {
              if (args?.row.sc2330 == "0") {
                params.sc2330 = valentriop;
              } else if (args?.row.sc2330 == "1") {
                params.sc2330 = valscadaop;
              }
            }

            if (args?.datafield == "t0000") {
              if (args?.row.sc0000 == "0") {
                params.sc0000 = valentriop;
              } else if (args?.row.sc0000 == "1") {
                params.sc0000 = valscadaop;
              }
            }

            if (args?.datafield == "t0030") {
              if (args?.row.sc0030 == "0") {
                params.sc0030 = valentriop;
              } else if (args?.row.sc0030 == "1") {
                params.sc0030 = valscadaop;
              }
            }

            if (args?.datafield == "t0100") {
              if (args?.row.sc0100 == "0") {
                params.sc0100 = valentriop;
              } else if (args?.row.sc0100 == "1") {
                params.sc0100 = valscadaop;
              }
            }

            if (args?.datafield == "t0130") {
              if (args?.row.sc0130 == "0") {
                params.sc0130 = valentriop;
              } else if (args?.row.sc0130 == "1") {
                params.sc0130 = valscadaop;
              }
            }

            if (args?.datafield == "t0200") {
              if (args?.row.sc0200 == "0") {
                params.sc0200 = valentriop;
              } else if (args?.row.sc0200 == "1") {
                params.sc0200 = valscadaop;
              }
            }

            if (args?.datafield == "t0230") {
              if (args?.row.sc0230 == "0") {
                params.sc0230 = valentriop;
              } else if (args?.row.sc0230 == "1") {
                params.sc0230 = valscadaop;
              }
            }

            if (args?.datafield == "t0300") {
              if (args?.row.sc0300 == "0") {
                params.sc0300 = valentriop;
              } else if (args?.row.sc0300 == "1") {
                params.sc0300 = valscadaop;
              }
            }

            if (args?.datafield == "t0330") {
              if (args?.row.sc0330 == "0") {
                params.sc0330 = valentriop;
              } else if (args?.row.sc0330 == "1") {
                params.sc0330 = valscadaop;
              }
            }

            if (args?.datafield == "t0400") {
              if (args?.row.sc0400 == "0") {
                params.sc0400 = valentriop;
              } else if (args?.row.sc0400 == "1") {
                params.sc0400 = valscadaop;
              }
            }

            if (args?.datafield == "t0430") {
              if (args?.row.sc0430 == "0") {
                params.sc0430 = valentriop;
              } else if (args?.row.sc0430 == "1") {
                params.sc0430 = valscadaop;
              }
            }

            if (args?.datafield == "t0500") {
              if (args?.row.sc0500 == "0") {
                params.sc0500 = valentriop;
              } else if (args?.row.sc0500 == "1") {
                params.sc0500 = valscadaop;
              }
            }

            if (args?.datafield == "t0530") {
              if (args?.row.sc0530 == "0") {
                params.sc0530 = valentriop;
              } else if (args?.row.sc0530 == "1") {
                params.sc0530 = valscadaop;
              }
            }
            if (args?.datafield == "t0600") {
              if (args?.row.sc0600 == "0") {
                params.sc0600 = valentriop;
              } else if (args?.row.sc0600 == "1") {
                params.sc0600 = valscadaop;
              }
            }

            if (args?.datafield == "t0630") {
              if (args?.row.sc0630 == "0") {
                params.sc0630 = valentriop;
              } else if (args?.row.sc0630 == "1") {
                params.sc0630 = valscadaop;
              }
            }

            if (args?.datafield == "t0700") {
              if (args?.row.sc0700 == "0") {
                params.sc0700 = valentriop;
              } else if (args?.row.sc0700 == "1") {
                params.sc0700 = valscadaop;
              }
            }

            if (args?.datafield == "t0730") {
              if (args?.row.sc0730 == "0") {
                params.sc0730 = valentriop;
              } else if (args?.row.sc0730 == "1") {
                params.sc0730 = valscadaop;
              }
            }

            if (args?.datafield == "t0800") {
              if (args?.row.sc0800 == "0") {
                params.sc0800 = valentriop;
              } else if (args?.row.sc0800 == "1") {
                params.sc0800 = valscadaop;
              }
            }
            if (args?.datafield == "t0830") {
              if (args?.row.sc0830 == "0") {
                params.sc0830 = valentriop;
              } else if (args?.row.sc0830 == "1") {
                params.sc0830 = valscadaop;
              }
            }

            if (args?.datafield == "t0900") {
              if (args?.row.sc0900 == "0") {
                params.sc0900 = valentriop;
              } else if (args?.row.sc0900 == "1") {
                params.sc0900 = valscadaop;
              }
            }

            if (args?.datafield == "t0930") {
              if (args?.row.sc0930 == "0") {
                params.sc0930 = valentriop;
              } else if (args?.row.sc0930 == "1") {
                params.sc0930 = valscadaop;
              }
            }

            if (args?.datafield == "t1000") {
              if (args?.row.sc1000 == "0") {
                params.sc1000 = valentriop;
              } else if (args?.row.sc1000 == "1") {
                params.sc1000 = valscadaop;
              }
            }

            if (args?.datafield == "t1030") {
              if (args?.row.sc1030 == "0") {
                params.sc1030 = valentriop;
              } else if (args?.row.sc1030 == "1") {
                params.sc1030 = valscadaop;
              }
            }

            if (args?.datafield == "t1100") {
              if (args?.row.sc1100 == "0") {
                params.sc1100 = valentriop;
              } else if (args?.row.sc1100 == "1") {
                params.sc1100 = valscadaop;
              }
            }

            if (args?.datafield == "t1130") {
              if (args?.row.sc1130 == "0") {
                params.sc1130 = valentriop;
              } else if (args?.row.sc1130 == "1") {
                params.sc1130 = valscadaop;
              }
            }

            if (args?.datafield == "t1200") {
              if (args?.row.sc1200 == "0") {
                params.sc1200 = valentriop;
              } else if (args?.row.sc1200 == "1") {
                params.sc1200 = valscadaop;
              }
            }

            if (args?.datafield == "t1230") {
              if (args?.row.sc1230 == "0") {
                params.sc1230 = valentriop;
              } else if (args?.row.sc1230 == "1") {
                params.sc1230 = valscadaop;
              }
            }

            if (args?.datafield == "t1300") {
              if (args?.row.sc1300 == "0") {
                params.sc1300 = valentriop;
              } else if (args?.row.sc1300 == "1") {
                params.sc1300 = valscadaop;
              }
            }

            if (args?.datafield == "t1330") {
              if (args?.row.sc1330 == "0") {
                params.sc1330 = valentriop;
              } else if (args?.row.sc1330 == "1") {
                params.sc1330 = valscadaop;
              }
            }

            if (args?.datafield == "t1400") {
              if (args?.row.sc1400 == "0") {
                params.sc1400 = valentriop;
              } else if (args?.row.sc1400 == "1") {
                params.sc1400 = valscadaop;
              }
            }

            if (args?.datafield == "t1430") {
              if (args?.row.sc1430 == "0") {
                params.sc1430 = valentriop;
              } else if (args?.row.sc1430 == "1") {
                params.sc1430 = valscadaop;
              }
            }

            if (args?.datafield == "t1500") {
              if (args?.row.sc1500 == "0") {
                params.sc1500 = valentriop;
              } else if (args?.row.sc1500 == "1") {
                params.sc1500 = valscadaop;
              }
            }

            if (args?.datafield == "t1530") {
              if (args?.row.sc1530 == "0") {
                params.sc1530 = valentriop;
              } else if (args?.row.sc1530 == "1") {
                params.sc1530 = valscadaop;
              }
            }

            if (args?.datafield == "t1600") {
              if (args?.row.sc1600 == "0") {
                params.sc1600 = valentriop;
              } else if (args?.row.sc1600 == "1") {
                params.sc1600 = valscadaop;
              }
            }
            if (args?.datafield == "t1630") {
              if (args?.row.sc1630 == "0") {
                params.sc1630 = valentriop;
              } else if (args?.row.sc1630 == "1") {
                params.sc1630 = valscadaop;
              }
            }

            if (args?.datafield == "t1700") {
              if (args?.row.sc1700 == "0") {
                params.sc1700 = valentriop;
              } else if (args?.row.sc1700 == "1") {
                params.sc1700 = valscadaop;
              }
            }

            if (args?.datafield == "t1730") {
              if (args?.row.sc1730 == "0") {
                params.sc1730 = valentriop;
              } else if (args?.row.sc1730 == "1") {
                params.sc1730 = valscadaop;
              }
            }
            if (args?.datafield == "t1800") {
              if (args?.row.sc1800 == "0") {
                params.sc1800 = valentriop;
              } else if (args?.row.sc1800 == "1") {
                params.sc1800 = valscadaop;
              }
            }

            if (args?.datafield == "t1830") {
              if (args?.row.sc1830 == "0") {
                params.sc1830 = valentriop;
              } else if (args?.row.sc1830 == "1") {
                params.sc1830 = valscadaop;
              }
            }

            if (args?.datafield == "t1900") {
              if (args?.row.sc1900 == "0") {
                params.sc1900 = valentriop;
              } else if (args?.row.sc1900 == "1") {
                params.sc1900 = valscadaop;
              }
            }

            if (args?.datafield == "t1930") {
              if (args?.row.sc1930 == "0") {
                params.sc1930 = valentriop;
              } else if (args?.row.sc1930 == "1") {
                params.sc1930 = valscadaop;
              }
            }

            if (args?.datafield == "t2000") {
              if (args?.row.sc2000 == "0") {
                params.sc2000 = valentriop;
              } else if (args?.row.sc2000 == "1") {
                params.sc2000 = valscadaop;
              }
            }

            if (args?.datafield == "t2030") {
              if (args?.row.sc2030 == "0") {
                params.sc2030 = valentriop;
              } else if (args?.row.sc2030 == "1") {
                params.sc2030 = valscadaop;
              }
            }

            if (args?.datafield == "t2100") {
              if (args?.row.sc2100 == "0") {
                params.sc2100 = valentriop;
              } else if (args?.row.sc2100 == "1") {
                params.sc2100 = valscadaop;
              }
            }

            if (args?.datafield == "t2130") {
              if (args?.row.sc2130 == "0") {
                params.sc2130 = valentriop;
              } else if (args?.row.sc2130 == "1") {
                params.sc2130 = valscadaop;
              }
            }

            if (args?.datafield == "t2200") {
              if (args?.row.sc2200 == "0") {
                params.sc2200 = valentriop;
              } else if (args?.row.sc2200 == "1") {
                params.sc2200 = valscadaop;
              }
            }
            if (args?.datafield == "t2230") {
              if (args?.row.sc2230 == "0") {
                params.sc2230 = valentriop;
              } else if (args?.row.sc2230 == "1") {
                params.sc2230 = valscadaop;
              }
            }
            if (args?.datafield == "t2300") {
              if (args?.row.sc2300 == "0") {
                params.sc2300 = valentriop;
              } else if (args?.row.sc2300 == "1") {
                params.sc2300 = valscadaop;
              }
            }

            if (args?.datafield == "t2330") {
              if (args?.row.sc2330 == "0") {
                params.sc2330 = valentriop;
              } else if (args?.row.sc2330 == "1") {
                params.sc2330 = valscadaop;
              }
            }
          // Cek apakah ID lokasi berbeda
          if (
            args?.row.id_ref_lokasi_gi !== id_roles && 
            currentUser?.roleId !== "1b4aa951-e537-483a-9b03-715f4062111e"
          ) {
            alert("Anda Tidak Mempunyai Hak Akses");
            return; // Hentikan eksekusi jika tidak memenuhi syarat
          }
        updateData(
          pathService,
          {
            [args?.datafield]: args?.value,
            id_user_update: currentUser?.id_user,
            id_parent_lokasi: args?.row.id_parent_lokasi,
            id_ref_lokasi: args?.row.id_ref_lokasi,
            datum: datum,
          },
          // args?.row[primaryKey]
          args?.row.id
        );
      }
      }
    };

    const handleReloadData = (): void => {
      Grid.current?.refresh();
    };
    const rendergridrows = (params: any): any => {
      return params.data;
    };
    
  return (
    <>
      <TopBarLoader isLoading={loading} />
      <div className='mb-3 mt-2'>
        <JqxGrid
          ref={Grid}
          pageable={false}
          editable={allowUpdating}
          width={'100%'}
          height={'90%'}
          source={sources}
          columns={columnsConfig?.columns}
          altrows={true}
          rendergridrows={rendergridrows}
          columnsresize={true}
          {...(filterable && {
            filterable: true,
            showfilterrow: true,
            onFilter: handleOnFilter,
          })}
          columngroups={columnsGroupConfig ? columnsGroupConfig : columngroups}
          onCellendedit={onCellendedit}
        />
      </div>
      <Pagination
        pagination={pagination}
        handlePaginationClick={handlePaginationClick}
        forced={false}
        onChangeItemPerPage={onChangeItemPerPage}
      />
    </>
  );
}

export default TablePengukuranBeban