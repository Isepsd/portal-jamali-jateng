import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import "whatwg-fetch";
import axios from "axios";
import {
  getAllByPath,
  putByPath,
  postByPath,
  getAllDownload,
} from "@app/services/main.service";
import qs from "query-string";
import fileDownload from "js-file-download";
import {
  exportingData,
  reloadingData,
  generatingData,
} from "@app/store/reducers/app";
import moment from "moment";
import { nanoid } from "@reduxjs/toolkit";
import { notificationTemplate } from "@app/helper/notificationTemplate";
import { addNotification } from "@app/store/notification/notification.action";
import { customParamsService } from "@app/helper/browser.helper";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import Pagination from '@app/components/Pagination/PaginationTelemetering';
import JqxGrid, { jqx } from "jqwidgets-scripts/jqwidgets-react-tsx/jqxgrid";
import { Button, ButtonGroup, Dropdown,Modal} from "react-bootstrap";

type Props = {
  pathServiceCountNull?: any;
  pathService: any;
  primaryKey: string;
   exportbtn?: any; 
   paging?: IPaging;
  children?: any;
  label: string;
  module: string;
  parentField?: string;
  callBackCount?: any;
  namagi?: any;
  roleActions?: any;
  customFilter?: any;
  filterable?: any;
  customParams?: any;
    exportingOptions?: any;
  allowAdding?: boolean;
  allowDeleting?: boolean;
  allowUpdating?: boolean;
  ChangeColorRow?: boolean;
  columnsGroupConfig?: any;
  columnsConfig?: any;
  respDataApi?: any;
  rowData?: any;
    reloadbtn?: any;
};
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
function TablePengukuranBeban({
  roleActions,
  pathService,
  callBackCount,
  exportingOptions = "all",
  label,
  namagi,
  reloadbtn = true,
  filterable = true,
  module,
  allowUpdating = true,
  customFilter = [],
  customParams = {},
  columnsGroupConfig,
  paging = {},
  columnsConfig,
  respDataApi,
  exportbtn = true,
  rowData,
}: // primaryKey
// ChangeColorRow = false
Props) {
  /** DATA RESP */
  const { exportData, reloadData, generateData } = useSelector(
    (state: any) => state.app
  );
   const { activeFilters } = useSelector(
      (state: any) => state.ui
    );
  const queryParams = qs.parse(location.search);
  const source = axios.CancelToken.source();
  const [themeJqx] = useState<any>("material");
  const { currentUser } = useSelector((state: any) => state.auth);
  const [data, setData] = useState<any>();
    const exportOptionsDefault = [
    { label: 'CSV', type: 'csv' },
    { label: "MS-Excel", type: "xlsx" },
  ];
  let filtersRowParams: any = {};
  const [pagination, setPagination] = useState<any>({
    perPage: 1000,
    offset: 0,
    currentPage: 0,
    pageCount: 0,
    totalData: 0,
    marginPagesDisplayed: 2,
    pageRangeDisplayed: 7,
    info: null,
  });

  const [sourcesData, setSourcesData] = useState<any>({
    // datafields: columnsConfig?.datafield,
    datatype: "array",
    id: "m\\:properties>d\\:OrderID",
    pagenum: 3,
    // pager: (pagenum: any, pagesize: any, oldpagenum: any): void => {
    // callback called when a page or page size is changed.
    // },
    pagesize: pagination,
    localdata: [],
  });
  const [loading, setLoading] = useState<boolean>();
  const dispatch = useDispatch();
  const Grid = useRef<JqxGrid>(null);
  const scrollTop:any = useRef(0);

  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = "", type: string = "") => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  /** GET DATA PAGINATION */
  const getAllData = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    setLoading(true);
    let filter = customParamsService(customFilter, queryParams);
    try {
      const params = {
        page: queryParams.page ? queryParams.page : 1,
        limit: pagination.perPage,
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
  

        ...filter,
        ...customParams,
        // sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi",
        // sort_by: "datum,no_urut_cell",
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
      // console.log("req")
      // console.log(req)
      const { results, total } = req;

      if (callBackCount && roleActions?.generate) {
        callBackCount(total < 1, params);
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
      setData(data);
      // return data;
    } catch (err: any) {
      setLoading(false);
      setData(null);
    }
  };
/** EXPORTING DATA */
        const getAllDataExportData = async (export_type: any) => {
          await new Promise((resolve) => setTimeout(resolve, 300));
          // const filterParamUrl = Object.fromEntries(
          //   new URLSearchParams(window.location.search).entries()
          // );
          const params = {
            page: -1,
            limit: -1,
            export: true,
            export_type: export_type,
            ...customParams,
            ...activeFilters?.filters,
          };
          // jqxLoader.current?.open();
  
          try {
            let req: any = await getAllDownload(pathService, params, source.token);
            /** RESET EXPORT */
            const dataBlob = req?.data;
            const headers = req?.headers;
            let content: string = headers["content-disposition"];
            let fileName = activeFilters?.filters.id_gardu_induk 
      ? namagi // Jika id_gardu_induk ada, pakai namagi
      : 'All Gardu Induk'; // Jika tidak ada, pakai 'All Gardu Induk'

            const filename = content
              .replace("attachment; filename=", "")
              .replaceAll('"', "");
           fileDownload(
                   dataBlob,
                  
                   `${fileName}_${moment().format('YYYY-MM-DD HH_mm_ss')}_${filename.includes(export_type) ? filename : `${filename}.${export_type}`}`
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
  const getAllDataExport = async (export_type: any) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    let filter = customParamsService(customFilter, queryParams);

    const params = {
      page: -1,
      limit: -1,
     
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
    
      export: true,
      export_type: export_type,
      ...filter,
      ...customParams,
      sort_by: "datum,no_urut_cell",
    };
    // if (queryParams?.time) {
    //   params.datum = queryParams?.time ? `${queryParams?.date} ${queryParams?.time}` : null;
    // } else if (queryParams?.date) {
    params.datum = queryParams?.date
      ? queryParams?.date
      : moment().format("YYYY-MM-DD");
    // }

    try {
      let req: any = await getAllDownload(pathService, params, source.token);

      /** RESET EXPORT */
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
      dispatch(exportingData(null));
    } catch (err: any) {
      let message: string = err?.response
        ? `, ${err?.response?.data?.message}`
        : err?.response?.data?.config?.statusText;
      // console.log("message", message);
      message;

      dispatchNotification(
        `Gagal export / download data/ Data kosong`,
        "danger"
      );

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
    
      ...filter,
      ...customParams,
    };

    const req: any = await postByPath(
      `${pathService}/generate`,
      params,
      source.token
    );

    if (generateData) {
      dispatch(generatingData(null));
      dispatch(reloadingData(moment().valueOf()));
    }

    if (req?.status === 404 || req?.status === 400) {
      dispatchNotification(`Gagal Generate data ${req?.message}`, "danger");
    } else {
      // Only call getAllData if request was successful
      getAllData();
    }

    return req.results;
  } catch (err: any) {
    let message: string = err?.response
      ? `, ${err?.response?.data?.message}`
      : err?.response?.data?.config?.statusText;

    dispatchNotification(`Gagal Generate data ${message}`, "danger");

    if (generateData) {
      dispatch(generatingData(null));
    }
  } finally {
    // Ensure loading is stopped regardless of success or failure
    setLoading(false);
  }
};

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
  const handlePaginationClick = (e: any) => {
    const selectedPage = e.selected;
    const offset = selectedPage * pagination.perPage;

    setPagination((prevState: any) => ({
      ...prevState,
      offset: offset,
      currentPage: selectedPage,
    }));
  };



 const [errorMsg, setErrorMsg] = useState("");

  const updateData = async (url: string, params: any, id: any) => {
    if (!params || !params.id_gardu_induk) {
      const msg = "Terjadi kesalahan pada data yang diinput. Silakan periksa kembali. Halaman akan dimuat ulang setelah kamu menekan tombol.";
      setErrorMsg(msg);
      dispatchNotification(msg, "danger");
      return;
    }

    try {
      let req: any = await putByPath(`${url}`, params, id, source.token);

      switch (req?.status) {
        case 500:
        case 504:
        case 400: {
          const msg = req?.message || req?.error || "Terjadi kesalahan pada data yang diinput. Silakan periksa kembali. Halaman akan dimuat ulang setelah kamu menekan tombol.";
          setErrorMsg(msg);
          dispatchNotification(msg, "danger");
          break;
        }
        case 200:
        case 201:
          dispatchNotification(req?.message || "Update successful", "success");
          if ('stand_awal' in params || 'stand_akhir' in params) {
            handleReload();
          }
          break;
        default:
          dispatchNotification("Unexpected response from server", "warning");
          break;
      }
    } catch (error: any) {
      console.error("Update Error:", error);
      const msg = "Terjadi kesalahan pada data yang diinput. Silakan periksa kembali. Halaman akan dimuat ulang setelah kamu menekan tombol.";
      setErrorMsg(msg);
      dispatchNotification(msg, "danger");
      setLoading(false);
    }
  };

   

  useEffect(() => {
    getAllData();

    return () => {
      source.cancel();
      setData(null);
    };
  }, [
    queryParams.page,
    pagination.perPage,
    queryParams?.date,
    queryParams?.time,
        activeFilters,
    queryParams?.__parent_lokasi,
    queryParams?.__pembangkit,
    queryParams?.__gardu_induk,
    queryParams?.__trafo_gi,
    queryParams?.__penyulang,
    queryParams?.__pusat,
    queryParams?.__regional,
    queryParams?.__pemilik,
    queryParams?.__pengelola,
    queryParams?.__subpengelola,
    reloadData,
  ]);

  const onChangeItemPerPage = (value = pagination.perPage) => {
    setPagination((prev: any) => ({ ...prev, currentPage: 0, perPage: value }));
  };

  useEffect(() => {
    if (data) respDataApi(data);
    return () => {
      source.cancel();
    };
  }, [data]);

  useEffect(() => {
    if (rowData) {
      setSourcesData((prev: any) => {
        return {
          ...prev,
          localdata: rowData || [],
        };
      });
    }
    return () => {
      source.cancel();
    };
  }, [rowData]);

  useEffect(() => {
    if (exportData && exportData?.table == module) {
      getAllDataExport('xlsx');
    }
  }, [exportData]);

  useEffect(() => {
    if (generateData && generateData?.table == module) {
      console.log("getGenerate");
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

  const sources = new jqx.dataAdapter(sourcesData);


const onCellendedit = (item: any) => {
  const { args } = item;
  const datum = queryParams?.tanggal
    ? queryParams?.tanggal
    : moment().format("YYYY-MM-DD");

  // Check if the value has changed
  if (args?.oldvalue != args?.value) {
    // Create an object to hold the data to be sent in the update request
    const updatePayload: any = {
      [args?.datafield]: args?.value,
      id_user_update: currentUser?.id_user,
      id_gardu_induk: args?.row.id_gardu_induk,
      id_parent_lokasi: args?.row.id_parent_lokasi,
      id_ref_lokasi: args?.row.id_ref_lokasi,
      tanggal: datum,
    };

    // Add 'sc_stand_awal' or 'sc_stand_akhir' to the payload based on the edited field
    if (args?.row.stand_awal !== undefined && args?.datafield === 'stand_awal') {
      updatePayload["sc_stand_awal"] = 2; // Only if 'stand_awal' was edited
    } else if (args?.row.stand_akhir !== undefined && args?.datafield === 'stand_akhir') {
      updatePayload["sc_stand_akhir"] = 2; // Only if 'stand_akhir' was edited
    }

    // Update the data
    updateData(
      pathService,
      updatePayload,
      args?.row.id
    );
  }
};



  const handleReload = () => {
    const grid = Grid.current;
    if (grid) {
      const scrollPos = grid.scrollposition();
      scrollTop.current = scrollPos.top;
    }
    getAllData();
  };


  useEffect(() => {
    const grid = Grid.current;
    if (grid && data?.length > 0) {
      // Sedikit delay agar grid benar-benar selesai render
      setTimeout(() => {
        grid.scrolloffset(scrollTop.current, 0);
      }, 100);
    }
  }, [data]); // Triggered ketika `setData` dipanggil


  return (
    <>
{errorMsg && (
  <Modal show={!!errorMsg} onHide={() => setErrorMsg("")} centered>
    <Modal.Header closeButton>
      <Modal.Title>Terjadi Kesalahan</Modal.Title>
    </Modal.Header>
    <Modal.Body className="text-center text-danger">
      <p>{errorMsg}</p>
    </Modal.Body>
    <Modal.Footer>
      <Button
        variant="secondary"
        onClick={() => {
          setErrorMsg("");
          window.location.reload(); // ini buat refresh page
        }}
      >
        Muat Ulang
      </Button>
    </Modal.Footer>
  </Modal>
)}

     <div style={{ background: 'linear-gradient(135deg, #2aa198, #4682b4)',  borderRadius: '8px', padding: '20px', display: 'flex',   boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Left side for the title */}
            <div style={{ fontWeight: 'bold', fontSize: '20px', color: 'white', flex: 2 }}>
            Telemetring KWH Harian
            </div>
            <ButtonGroup className="ms-2" aria-label="Basic example">
             {reloadbtn && (
                <Button
                      variant=""
                      onClick={handleReload}
                      style={{borderTopRightRadius: 0,
                              borderBottomRightRadius: 0,}}>
                  <i className="fas fa-sync-alt"></i>
                 </Button>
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
                        
                </ButtonGroup>
                  </div>  

          <br></br>
          <br></br>
          
<div style={{ display: "flex", gap: "10px" }}>


  <Button
    onClick={getGenerate}
    disabled={loading}
    variant="primary"
    className="d-flex align-items-center"
  >
    <i className={`fa fa-cog ${loading ? "fa-spin" : ""}`} style={{ marginRight: 8 }} />
    {loading ? "Generating..." : "Generate Data"}
  </Button>

  
</div>

      <TopBarLoader isLoading={loading} />
    <div className="mb-3 mt-2">
        <JqxGrid
          ref={Grid}
          // pageable={true}
          // pagesizeoptions={["10", "25", "50", "100"]}
              {...(filterable && {
            filterable: true,
            showfilterrow: true,
            onFilter: handleOnFilter,
          })}
          theme={themeJqx}
          // enableanimations={false}
          editable={allowUpdating}
        width={'100%'}
          height={'900px'}
          // autoheight={true}
          // autorowheight={true}
          source={sources}
            selectionmode="multiplecellsadvanced"
          columns={columnsConfig?.columns}
          altrows={true}
          // selectionmode={"singlecell"}
          columnsresize={true}
          columngroups={columnsGroupConfig ? columnsGroupConfig : columngroups}
          onCellendedit={onCellendedit}
          
        />
    

    </div>
      {paging?.show != false && (
        <Pagination
          pagination={pagination}
          handlePaginationClick={handlePaginationClick}
          forced={false}
          onChangeItemPerPage={onChangeItemPerPage}
        />
      )}
    </>
  );
}

export default TablePengukuranBeban;
