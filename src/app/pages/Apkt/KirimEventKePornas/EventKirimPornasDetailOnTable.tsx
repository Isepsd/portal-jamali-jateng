import React, { useState, useEffect, useRef} from "react";
import { Row, Col, Card,  Form, OverlayTrigger, Tooltip, Button } from "react-bootstrap";
// import Button from "@app/components/Button/Button";
import { get } from "lodash";

/** COMPONENT */
import TableDataListActionDetailPage from "@app/modules/Table/TableDataListActionDetailPage";
// import TableData from "@app/modules/Table/TableData";
import TableDataKirimpornas from "@app/modules/Table/TableDataKirimpornas";
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { addNotification } from '@app/store/notification/notification.action';
/** CONFIG */

import { KIRIM_EVENT_TF_PORNAS } from '@app/configs/react-table/fasop/spectrum-history.column';
// import { CONFIG_BOX_KAFKA, CONFIG_BOX_PADAM_NYALA } from "@app/configs/monitoring-gardu.config";
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
// import { useSelector } from "react-redux";
import FilterMonGar from "./FilterMonGar";
// import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { head } from "lodash";
import { CONFIG_BOX_KAFKA_PORNAS } from "@app/configs/monitoring-gardu.config";
import RekapTrafoGardupornas from "@app/modules/Dashboard/RekapTrafoGardupornas";
import CardWidget from "@app/components/Card/CardWidget";
import HistoriKalkukasiFormPage from './HistoriKalkukasiFormPageNew'
import EventFormPageEdit from './EventFormPageEdit'
import EventFormPageEditNyala from './EventFormPageEditNyala'
import EventFormPagePayload from './EventFormPagePayload'
// import moment from "moment";
// import ModalForm from "@app/components/Modals/ModalForm";
import ModalFormWO from "@app/components/Modals/ModalFormWO";
import { getAllByPath, putByPath } from "@app/services/main.service";
import axios from "axios";
// import TopBarLoader from '@app/components/Loader/TopBarLoaderInLine';
import { useDispatch, useSelector } from "react-redux";
import ModalForm from "@app/components/Modals/ModalForm";
import CardWidgetMontor from "@app/components/Card/CardWidgetMontor";
import moment from "moment";
import TopBarLoader from "@app/components/Loader/TopBarLoaderInLine";
import EventKirimPornasDetailOnTableDetail from "./EventKirimPornasDetailOnTableDetail";
// import { nanoid } from "@reduxjs/toolkit";

// import { useSelector } from "react-redux";

// import { timeFormatSec } from "@app/helper/time.helper";
// import qs from "query-string";

// const tabOptions = [
//   {
//     label: "Histori Status Padam/Nyala Gardu",
//     value: "1",
//     pathService: API_PATH().apkt.monitoring_gardu_status_detail,
//     column: MONITORING_GARDU_DETAIL(),
//     primaryKey: "id_scd_statusgardu",
//   },
//   // {
//   //   label: "Histori Log SCADA",
//   //   value: "2",
//   //   pathService: API_PATH().apkt.his_11_digitalt,
//   //   column: MONITORING_GARDU_SCADA(),
//   //   primaryKey: "point_number",
//   // },
// ];

// export default function MonitoringGarduPage({ optionCurrentUser }: Props) {
export default function MonitoringGarduPage() {
   const [boxKomulatif] = useState<any>(CONFIG_BOX_KAFKA_PORNAS);


  const [scada, setScada] = useState<any>([]);
// const [appOptions, setAppOptions] = useState<any[]>([]);
const [selectedMode, setSelectedMode] = useState<string>("OTOMATIS");
const [selectedModeNyala, setSelectedModeNyala] = useState<string>("OTOMATIS");
const [selectedModeServer, setSelectedModeServer] = useState<string>("SIMULASI");
const [selectedModeBackDate, setSelectedBackDate] = useState<string>("");
const [selectedApktOn, setSelectedApktOn] = useState<string>("ON");
const [saving, setSaving] = useState(false);
const [autoRefresh, setAutoRefresh] = useState<boolean>(true); // true = ON, false = OFF
  const intervalRef = useRef<any>(null);
  // console.log("appada",app)

    const [rekapKafkaData, setRekapKafkaData] = useState<any[]>([]);
    const [RowExpand, setRowExpand] = useState<string[]>([]);
    const handleExpandRow = (id: string) => {
      setRowExpand((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    };
  
  // const [dataSelectedDetail,setDataSelectedDetail] = useState<any>();
  // const appId = "1d0b3bf6-f5cc-4b53-b94a-7c1bbeefc160";
   /** NOTIFICATION HANDLER */
    const dispatch = useDispatch();
    const dispatchNotification = (msg: string = '', type: string = '') => {
        const notification = notificationTemplate(msg, type);
        dispatch(addNotification({ ...notification, message: msg, type: type }));
    };
 const [action, setAction] = useState<string>();
    const { closeModal } = useSelector((state: any) => state.ui);
    const source = axios.CancelToken.source();
  const [loading, setLoading] = useState<boolean>(false);
  const allModes = [
  { value: "MANUAL", label: "MANUAL" },
  { value: "OTOMATIS", label: "OTOMATIS" }
  ];
    const allModesServer = [
  { value: "SIMULASI", label: "SIMULASI" },
  { value: "PRODUCTION", label: "PRODUCTION" }
 
  ];
  const [modallog, setModallog] = useState<any>({
    approved: false,
    size: 'lg',
    title: ``,
  });
  /** MODAL */
  // const [modal, setModal] = useState<any>({
  //   approved: false,
  //   size: "md",
  //   title: `Status Gardu`,
  //   show: false,
  // });
  // const queryParams = qs.parse(location.search);
  const [modaledit,setModalEdit] = useState<any>({
      approved: false,
      size: 'lg',
      title: `Kirim Padam Ke Pornas`,
       
    });
    const [modaleditNyala,setModalEditNyala] = useState<any>({
      approved: false,
      size: 'lg',
      title: `Kirim Nyala Ke Pornas `,
       
    });
  /** DATA RESP */
  const [dataSelected, setDataSelected] = useState<any>();
  const [dataSelectedDatum, setDataSelectedDatum] = useState<any>();
  const [dataSelectedEventStatus, setDataSelectedEventStatus] = useState<any>();
   const [filterParams, setFilterParams] = useState<any>({
    datum_waktu_akhir_after: moment()
            .subtract(1, "day")
            .format("YYYY-MM-DD"),
          datum_waktu_akhir_before: moment().format("YYYY-MM-DD"),
    datum_waktu_event_after: moment()
            .subtract(1, "day")
            .format("YYYY-MM-DD"),
          datum_waktu_event_before: moment().format("YYYY-MM-DD"),
      sumber_data:""
    });
    const handleFilterChange = (filterFormValues: any) => {
      setFilterParams({
        datum_waktu_akhir_after: filterFormValues.datum_waktu_akhir_after,
        datum_waktu_akhir_before: filterFormValues.datum_waktu_akhir_before,
        sumber_data: filterFormValues.sumber_data,
        datum_waktu_event_after: filterFormValues.datum_waktu_event_after,
        datum_waktu_event_before: filterFormValues.datum_waktu_event_before,
      });
    };
  // const [action, setAction] = useState<string>();
  const [dataRows, setDataRows] = useState<any>([]);

  const [columns, setColumns] = useState<any>(KIRIM_EVENT_TF_PORNAS());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [trigger, setTrigger] = useState<any>(null);
  
  // const [roleActions, setRoleActions] = useState<any>({});
  const [roleActions, setRoleActions] = useState<any>({});
      /** MODAL JENIS POINT */
    const [modal,setModal] = useState<any>({
      approved: false,
      size: 'xl',
      title: `Kirim Event Ke Pornas`,
       
    });
  // const [tabActive, setTabActive] = useState<string>(tabOptions[0]["value"]);
  // const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0]);
  // const { currentUser } = useSelector((state: any) => state.auth);

  useEffect(() => {
    const source = axios.CancelToken.source();

    const getKafkaRekapData = async () => {
      try {
        const res: any = await getAllByPath(
          get(API_PATH(), "apkt.rekap_event_pornas"),
          filterParams,
          source.token // ← kirimkan token cancel
        );
        setRekapKafkaData(res?.results || []);
      } catch (err) {
        if (axios.isCancel(err)) {
          console.log("Request canceled", err.message);
        } else {
          console.error("Gagal ambil data rekap kafka", err);
        }
      }
    };

    getKafkaRekapData();

    return () => {
      source.cancel("Request canceled by cleanup");
    };
  }, [filterParams]);


          /** MAP DATA FROM API RESPONSE */
          const handleRespDataApi = (data: any) => {
            let dataTableValue: any = [];
            data?.forEach((item: any) => {
       

            const formatDateUTC = (dateStr: string) => {
              if (!dateStr) return "";
              const d = new Date(dateStr);
              const pad = (n: number) => String(n).padStart(2, "0");

              return `${d.getUTCFullYear()}-${pad(d.getUTCDate())}-${pad(d.getUTCMonth() + 1)} ` +
              `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
        };


              dataTableValue.push({
                ...item,
          id: item.id_group_event,
                datum_created: item?.datum_created ? formatDateUTC(item.datum_created) : "",
                server_kafka: item?.server_kafka,
                id_group_event: item?.id_group_event,
                nama_group_event: item?.nama_group_event,
                datum_event: item?.datum_event,
                  kafka_kirim: (() => {
                const statusMap:any = {
                  1: { text: "Sudah Terkirim", color: "success" },
                  2: { text: "Gagal Kirim", color: "danger" },
                  4: { text: "Sedang Dikirim", color: "info" },
                  3: { text: "Tidak Dikirim", color: "secondary" },
                  "-1": { text: "Di Tolak", color: "dark" },
                  0: { text: "Belum Dikirim", color: "warning" }
                };

                const { text, color } = statusMap[item?.kafka_kirim] || { text: "Belum Dikirim", color: "warning" };

                return (
                  <span className={`w-100 badge badge-${color}`}>
                    {text}
                  </span>
                );
              })(),



                //  kafka_kirim_raw: item?.kafka_kirim,
                  action_kirim: (
                    <div className="d-flex gap-2">
          {roleActions?.update && (
            <OverlayTrigger
              placement="top"
              overlay={
                <Tooltip>
                {item?.kafka_kirim === 4 || item?.kafka_kirim === 1
                  ? "Sudah kirim ke Pornas"
                  : "Kirim ke Pornas"}
                </Tooltip>
              }
            >
              <span className="d-inline-block">
          <Button
          variant={item?.kafka_kirim === 4 || item?.kafka_kirim === 1 ? "outline-secondary" : "outline-success"}
          size="sm"
          onClick={() => handleEdit(item)}
          disabled={item?.kafka_kirim === 4 || item?.kafka_kirim === 1}
          className="d-flex align-items-center gap-1 rounded-pill px-3"
        >
          <i className="fa fa-paper-plane"></i>
          {item?.kafka_kirim === 4 || item?.kafka_kirim === 1 ? "Terkirim" : "Kirim"}
        </Button>


              </span>
            </OverlayTrigger>
          )}
        
        <OverlayTrigger
          placement="top"
          overlay={
            <Tooltip>
              {RowExpand.includes(item.id) ? "Tutup Detail" : "Lihat Detail"}
            </Tooltip>
          }
        >
          <Button
            size="sm"
            variant="outline-primary"
            onClick={() => handleExpandRow(item.id)}
            className="d-flex align-items-center justify-content-center p-1"
          >
            <i className="fas fa-eye" />
          </Button>
        </OverlayTrigger>




        </div>

        ),


                mode_kafka: item?.mode_kafka,
                kafka_kirim_datum_mulai: item?.kafka_kirim_datum_mulai,
                kafka_kirim_datum_selesai: item?.kafka_kirim_datum_selesai,
                 durasi: (() => {
                  if (!item?.kafka_kirim_datum_selesai || !item?.datum_event) return "";

              const start = new Date(item.datum_event + "Z");
        const end = new Date(item.kafka_kirim_datum_selesai + "Z");

                  const diffMs = end.getTime() - start.getTime();
                  if (diffMs < 0) return "0s";

                  const diffSec = Math.floor(diffMs / 1000);
                  const hours = Math.floor(diffSec / 3600);
                  const minutes = Math.floor((diffSec % 3600) / 60);
                  const seconds = diffSec % 60;

                  return `${hours.toString().padStart(2, "0")}:${minutes
                    .toString()
                    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
                })(),
                total_trafo_gd: item?.total_trafo_gd,
                  //  payload_kafka: <ExpandableTextCell value={item?.payload_kafka} />,
                    payload_kafka: (
                  <div className="d-flex gap-2">
                    {roleActions?.update && (
                    <button
                        className="btn btn-sm btn-outline-info d-flex align-items-center gap-1"
                        onClick={() => handleLog(item)}
                      >
                        <i className="fa fa-file-code"></i> Payload
                      </button>

                    )}
                
                  </div>
                ),
                event_status: (
                  <span
                    className={`w-100 badge badge-${
                      item?.event_status == "UP"
                        ? "success"
                        : item?.event_status == "DOWN"
                        ? "danger"
                        : "secondary"
                    }`}
                  >
                    {item?.event_status == "UP"
                      ? "NYALA"
                      : item?.event_status == "DOWN"
                      ? "PADAM"
                      : "UNDIFINED"}
                  </span>
                ),
                


                
              });
            });

            setDataRows(dataTableValue);
         };
  const handleEdit = (item:any) => {
    setDataSelected(item.id_group_event)
    setDataSelectedDatum(item.datum_event)
    setDataSelectedEventStatus(item.event_status)

   switch (item.event_status) {
    case "DOWN":
      setModalEdit((prev: any) => ({ ...prev, show: true }));
      break;
    case "UP":
      setModalEditNyala((prev: any) => ({ ...prev, show: true }));
      break;
    default:
      // misal kalau ada status lain bisa ditangani di sini
      break;
  }
        
      };
  const handleLog = (item:any) => {
    setDataSelected(item.payload_kafka)
        setModallog((prevState: any) => ({
          ...prevState,
          show: true,
        }));
      };

const getAllData = async () => {
  setLoading(true); // mulai loader
  await new Promise((resolve) => setTimeout(resolve, 300));
  try {
    const params = { 
      page: 1, 
      limit: 1, 
       sort_by: "-datum_created",
       ...filterParams,
    };
    const req: any = await getAllByPath(API_PATH().apkt.event_kirim_pornas, params, source.token);
    const { results } = req;
    let unit: any =
  results?.map((item: any) => ({
    label: item?.nama_group_event,
    value: item?.nama_group_event,
  })) || [];

unit = unit.filter(
  (obj:any, index:any, self:any) =>
    index === self.findIndex((t:any) => t.value === obj.value)
);

setScada(unit);

  } catch (err: any) {
    setScada(null);
  } finally {
    setLoading(false); // stop loader
  }
};



const getAllDataApp = async () => {
  setLoading(true);
  try {
    const params = { 
      page: -1, 
      limit: -1, 
      id: appId 
    };
    const req: any = await getAllByPath(API_PATH().admin.settings, params, source.token);
    const { results } = req;

    const unit = results?.map((item: any) => ({
      value: item.value,
      label: item.value
    })) || [];

    setSelectedMode(unit);

    // set pilihan yang sedang aktif dari data server
    if (unit.length) setSelectedMode(unit[0].value);

  } catch (err) {
    // setSelectedMode("");
    setSelectedMode("OTOMATIS");
  } finally {
    setLoading(false);
  }
};

const getAllDataAppNyala = async () => {
  setLoading(true);
  try {
    const params = { 
      page: -1, 
      limit: -1, 
      id: appIdNyala 
    };
    const req: any = await getAllByPath(API_PATH().admin.settings, params, source.token);
    const { results } = req;

    const unit = results?.map((item: any) => ({
      value: item.value,
      label: item.value
    })) || [];

    setSelectedModeNyala(unit);

    // set pilihan yang sedang aktif dari data server
    if (unit.length) setSelectedModeNyala(unit[0].value);

  } catch (err) {
    // setSelectedMode("");
    setSelectedModeNyala("OTOMATIS");
  } finally {
    setLoading(false);
  }
};

const getAllDataServer = async () => {
  setLoading(true);
  try {
    const params = { 
      page: -1, 
      limit: -1, 
      id: appId2
    };
    const req: any = await getAllByPath(API_PATH().admin.settings, params, source.token);
    const { results } = req;

    const unit = results?.map((item: any) => ({
      value: item.value,
      label: item.value
    })) || [];

    setSelectedModeServer(unit);

    // set pilihan yang sedang aktif dari data server
    if (unit.length) setSelectedModeServer(unit[0].value);

  } catch (err) {
    // setSelectedMode("");
    setSelectedModeServer("PRODUCTION");
  } finally {
    setLoading(false);
  }
};
const getAllDataBackDate = async () => {
  setLoading(true);
  try {
    const params = { 
      page: -1, 
      limit: -1, 
      id: appId3
    };
    const req: any = await getAllByPath(API_PATH().admin.settings, params, source.token);
    const { results } = req;
console.log("backdate",req)
    const unit = results?.map((item: any) => ({
      value: item.value,
      label: item.value
    })) || [];

    setSelectedBackDate(unit);

    // set pilihan yang sedang aktif dari data server
    if (unit.length) setSelectedBackDate(unit[0].value);

  } catch (err) {
    // setSelectedMode("");
    setSelectedBackDate("PRODUCTION");
  } finally {
    setLoading(false);
  }
};

const getAllDataApktOn = async () => {
  setLoading(true);
  try {
    const params = { 
      page: -1, 
      limit: -1, 
      id: appId4
    };
    const req: any = await getAllByPath(API_PATH().admin.settings, params, source.token);
    const { results } = req;
console.log("backdate",req)
    const unit = results?.map((item: any) => ({
      value: item.value,
      label: item.value
    })) || [];

    setSelectedApktOn(unit);

    // set pilihan yang sedang aktif dari data server
    if (unit.length) setSelectedApktOn(unit[0].value);

  } catch (err) {
    // setSelectedMode("");
    setSelectedApktOn("ON");
  } finally {
    setLoading(false);
  }
};
// Ambil nilai awal dari server
const getAllDataApktOnRefresh = async () => {
  setLoading(true);
  try {
    const params = { page: -1, limit: -1, id: appId5 };
    const req: any = await getAllByPath(API_PATH().admin.settings, params, source.token);
    const { results } = req;

    // Ambil value ON/OFF dari server
    const serverValue = results?.[0]?.value === "ON";
    setAutoRefresh(serverValue);

  } catch (err) {
    setAutoRefresh(true); // default ON
  } finally {
    setLoading(false);
  }
};


  /** HANDLE SELECTED ROWS */
  const handleSelectedRows = (v: any) => {
    const selected = get(v, "0");
    setTrigger(selected?.id_group_event);
  };

      const handleAddClick = () => {
        setDataSelected(undefined);
        setModal((prevState: any) => ({
          ...prevState,
          show: true,
        }));
      };
    
/** COLUMN SHOW HIDE EVENT HANDLE */
useEffect(() => {
  let cols: any = columns?.filter(({ show }: any) => show === true);
  let roleAccess = ROLE_ACCESS("event-kirim-trafo-gd-ke-pornas")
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



  useEffect(() => {
        if (closeModal && action) {
          setAction(undefined)
        }
      }, [closeModal])
     
const handleClose = () => {
  setModal((prev:any) => ({ ...prev, show: false }));
  setModalEdit((prev:any) => ({ ...prev, show: false }));

  const searchParams = new URLSearchParams(window.location.search);
  searchParams.delete('id');
  const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
  window.history.replaceState({}, '', newUrl);

 // <-- fetch ulang data
};

const appId = "1d0b3bf6-f5cc-4b53-b94a-7c1bbeefc160";

const toggleAppMode = async (value: string) => {
  setSaving(true);
  try {
    await putByPath(`${API_PATH().admin.settings}`, { value }, appId, source.token);
    setSelectedMode(value); // update state lokal langsung
    dispatchNotification(`Berhasil ganti mode menjadi ${value}`, "success");
  } catch (err) {
    dispatchNotification("Gagal ganti mode", "danger");
  } finally {
    setSaving(false);
  }
};
const appIdNyala = "04d5219e-bd88-4652-b991-3de057765c71";
const toggleAppNyala = async (value: string) => {
  setSaving(true);
  try {
    await putByPath(`${API_PATH().admin.settings}`, { value }, appIdNyala, source.token);
    setSelectedModeNyala(value); // update state lokal langsung
    dispatchNotification(`Berhasil ganti mode menjadi ${value}`, "success");
  } catch (err) {
    dispatchNotification("Gagal ganti mode", "danger");
  } finally {
    setSaving(false);
  }
};

const appId2 = "4d8c0176-c555-47b4-8d65-43e6f13842d4";

const toggleServerMode = async (value: string) => {
  setSaving(true);
  try {
    await putByPath(`${API_PATH().admin.settings}`, { value }, appId2, source.token);
    setSelectedModeServer(value); // update state lokal langsung
    dispatchNotification(`Berhasil ganti mode menjadi ${value}`, "success");
  } catch (err) {
    dispatchNotification("Gagal ganti mode", "danger");
  } finally {
    setSaving(false);
  }
};
const appId3 = "fb1350e2-82ca-4d56-ac77-d11565c52138";

const toggleServerAppBackDate = async (value: string) => {
  setSaving(true);
  try {
    await putByPath(`${API_PATH().admin.settings}`, { value }, appId3, source.token);
    setSelectedModeServer(value); // update state lokal langsung
    dispatchNotification(`Berhasil ganti mode menjadi ${value}`, "success");
  } catch (err) {
    dispatchNotification("Gagal ganti mode", "danger");
  } finally {
    setSaving(false);
  }
};
const appId4 = "d2c5a806-409d-4cc7-9a76-e80c333decc9";

const toggleServerAppOn = async (value: string) => {
  setSaving(true);
  try {
    await putByPath(`${API_PATH().admin.settings}`, { value }, appId4, source.token);
    setSelectedApktOn(value); // update state lokal langsung
    dispatchNotification(`Berhasil ganti mode menjadi ${value}`, "success");
  } catch (err) {
    dispatchNotification("Gagal ganti mode", "danger");
  } finally {
    setSaving(false);
  }
};
const appId5 = "b4652d75-eddf-498f-8fe8-b11c8e6139c9";

// Toggle server dan state lokal
const toggleServerAppOnRefresh = async (checked: boolean) => {
  setSaving(true);
  const value = checked ? "ON" : "OFF";
  try {
    await putByPath(`${API_PATH().admin.settings}`, { value }, appId5, source.token);
    setAutoRefresh(checked); // update state lokal
    dispatchNotification(`Berhasil ganti mode menjadi ${value}`, "success");
  } catch (err) {
    dispatchNotification("Gagal ganti mode", "danger");
  } finally {
    setSaving(false);
  }
};

// Efek auto-refresh
useEffect(() => {
  clearInterval(intervalRef.current); // bersihkan interval lama
  if (autoRefresh) {
    intervalRef.current = setInterval(() => {
      getAllData();
    }, 60000);
  }
  return () => clearInterval(intervalRef.current);
}, [autoRefresh]);



  useEffect(() => {
    getAllData()
    getAllDataApp()
    getAllDataAppNyala()
    getAllDataServer()
    getAllDataBackDate()
    getAllDataApktOn()
    getAllDataApktOnRefresh()
  }, [])

// Gunakan useEffect untuk close modal otomatis
//  useEffect(() => {
//     if (callbackForm && declineSubmited) {
//       handleClose()
//     }
//   }, [callbackForm])
// appData adalah array dari server


  return (
    <>
        


  <div className="d-flex align-items-center py-3" style={{ gap: "4rem" }}>
    {/* Filter kiri */}
  
        <Col  md={8}> 
          
    <CardWidget title="FILTER">
      <FilterMonGar nama_group_event={scada} onFilter={handleFilterChange} />
      <br />
      <br />
      <div className="toggle-container">
  <label className="switch">
    <input
      type="checkbox"
      checked={autoRefresh}
      onChange={(e) => toggleServerAppOnRefresh(e.target.checked)}
    />
    <span className="slider"></span>
  </label>
  <span className="label-text">
    Auto Refresh {autoRefresh ? "ON" : "OFF"}
  </span>
</div>
<small className="refresh-info">* Akan Refresh Data Table setiap 1 menit</small>
    </CardWidget>
    
</Col>
 <div
  style={{
    backgroundColor: "#6394b4ff",
    padding: "1rem",
    borderRadius: "0.5rem",
  }}
>
  {/* Judul */}
  <h4
    style={{
      color: "#fff",
      fontWeight: "bold",
      marginBottom: "1rem",
      textAlign: "center",
      borderBottom: "2px solid #fff",
      paddingBottom: "0.5rem",
    }}
  >
    SETTING PORNAS
  </h4>

  <div
    style={{
      display: "flex",
      justifyContent: "flex-end",
      gap: "1rem",
    }}
  >
    {/* Kolom 1: Server Kafka + Backdate */}
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        minWidth: "220px",
      }}
    >
      {/* Server Kafka */}
      <div>
        <div
          style={{
            color: "#fff",
            backgroundColor: "#4378c9f5",
            border: "1px solid #6c757d",
            borderRadius: "0.375rem",
            fontWeight: "bold",
            padding: "0.5rem",
            marginBottom: "0.75rem",
            textAlign: "center",
          }}
        >
          SERVER KAFKA 
        </div>
        <Form.Group className="mb-3" controlId="server-mode-dropdown">
          <Form.Select
            value={selectedModeServer}
            onChange={(e) => toggleServerMode(e.target.value)}
            disabled={saving}
            style={{
              color: "#fff",
              backgroundColor:
                selectedModeServer === "SIMULASI" ? "#73d3c3ff" : "#5d9efff5",
              borderColor:
                selectedModeServer === "SIMULASI" ? "#73d3c3ff" : "#5d9efff5",
              textAlign: "center",
            }}
          >
            {allModesServer.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
      </div>

      {/* Backdate Setting */}
      <div>
        <div
          style={{
            color: "#fff",
            backgroundColor: "#4378c9f5",
            border: "1px solid #6c757d",
            borderRadius: "0.375rem",
            fontWeight: "bold",
            padding: "0.5rem",
            marginBottom: "0.75rem",
            textAlign: "center",
            marginTop:"1.45rem"
          }}
        >
          BACKDATE EVENT (MENIT)
        </div>
        <div
          className="d-flex align-items-center"
          style={{ gap: "0.3rem" }}
        >
          <Form.Control
            type="number"
            value={selectedModeBackDate}
            onChange={(e) => setSelectedBackDate(e.target.value)}
            placeholder="Menit"
            min={1}
            style={{
              textAlign: "center",
              fontWeight: "bold",
              borderColor: "#5d9efff5",
              fontSize: "0.85rem",
            }}
          />
          <Button
            size="sm"
            variant="light"
            onClick={() => {
              const val = Number(selectedModeBackDate);
              if (val > 0 && val <= 720) {
                toggleServerAppBackDate(String(val));
              }
            }}
          >
            Apply
          </Button>
        </div>
      </div>
    </div>

    {/* Kolom 2: Mode Kirim + Log Event */}
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        minWidth: "220px",
      }}
    >
{/* Mode Kirim Section */}
<div>
  {/* Judul Besar */}
  <div
    style={{
      color: "#fff",
      backgroundColor: "#4378c9f5",
      border: "1px solid #6c757d",
      borderRadius: "0.375rem",
      fontWeight: "bold",
      padding: "0.5rem",
      marginBottom: "0.75rem",
      textAlign: "center",
    }}
  >
    MODE KIRIM
  </div>

  {/* Dua Kolom: Padam & Nyala */}
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      gap: "1rem",
    }}
  >
    {/* Mode Kirim Padam */}
    <div style={{ flex: 1 }}>
      <div
        style={{
          color: "#fff",
          backgroundColor: "#4378c9f5",
          border: "1px solid #6c757d",
          borderRadius: "0.375rem",
          fontWeight: "bold",
          padding: "0.25rem",
          marginBottom: "0.5rem",
          textAlign: "center",
          fontSize: "0.8rem",
        }}
      >
        PADAM
      </div>
      <Form.Group className="mb-0" controlId="app-mode-padam">
        <Form.Select
          value={selectedMode}
          onChange={(e) => toggleAppMode(e.target.value)}
          disabled={saving}
          style={{
            color: "#fff",
            backgroundColor:
              selectedMode === "MANUAL" ? "#73d3c3ff" : "#5d9efff5",
            borderColor:
              selectedMode === "MANUAL" ? "#73d3c3ff" : "#5d9efff5",
            textAlign: "center",
            fontSize: "0.8rem",
            padding: "0.2rem 0.4rem",
            minWidth: "100px",
          }}
        >
          {allModes.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
    </div>

    {/* Mode Kirim Nyala */}
    <div style={{ flex: 1 }}>
      <div
        style={{
          color: "#fff",
          backgroundColor: "#4378c9f5",
          border: "1px solid #6c757d",
          borderRadius: "0.375rem",
          fontWeight: "bold",
          padding: "0.25rem",
          marginBottom: "0.5rem",
          textAlign: "center",
          fontSize: "0.8rem",
        }}
      >
        NYALA
      </div>
      <Form.Group className="mb-0" controlId="app-mode-nyala">
        <Form.Select
          value={selectedModeNyala}
          onChange={(e) => toggleAppNyala(e.target.value)}
          disabled={saving}
          style={{
            color: "#fff",
            backgroundColor:
              selectedModeNyala === "MANUAL" ? "#73d3c3ff" : "#5d9efff5",
            borderColor:
              selectedModeNyala === "MANUAL" ? "#73d3c3ff" : "#5d9efff5",
            textAlign: "center",
            fontSize: "0.8rem",
            padding: "0.2rem 0.4rem",
            minWidth: "100px",
          }}
        >
          {allModes.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
    </div>
  </div>
</div>



      {/* Log Event ON/OFF */}
      <div>
        <div
          style={{
            color: "#fff",
            backgroundColor: "#4378c9f5",
            border: "1px solid #6c757d",
            borderRadius: "0.375rem",
            fontWeight: "bold",
            padding: "0.5rem",
            marginBottom: "0.75rem",
            textAlign: "center",
          }}
        >
          LOG EVENT : ON / OFF
        </div>
        <Form.Group className="mb-0" controlId="log-event-dropdown">
          <Form.Select
            value={selectedApktOn}
            onChange={(e) => toggleServerAppOn(e.target.value)}
            disabled={saving}
            style={{
              color: "#fff",
              backgroundColor:
                selectedApktOn === "OFF" ? "#73d3c3ff" : "#5d9efff5",
              borderColor:
                selectedApktOn === "OFF" ? "#73d3c3ff" : "#5d9efff5",
              textAlign: "center",
            }}
          >
            <option value="ON">ON</option>
            <option value="OFF">OFF</option>
          </Form.Select>
        </Form.Group>
      </div>
    </div>
  </div>
</div>


  </div>




      <br/>
<br/>
  
           <CardWidgetMontor title="REKAP DATA EVENT">
  <div style={{ overflowX: "hidden" }}>
    <Row className="gx-2 gy-2"> {/* gx = gap horizontal, gy = gap vertical */}
      {boxKomulatif?.map((item: any) => (
        <Col key={item?.fieldName} md={3} sm={6} xs={12}> 
          {/* 4 card per baris di desktop, 2 di tablet, 1 di mobile */}
          <RekapTrafoGardupornas
            variant={item?.variant}
            label={item?.label}
            suffix={item?.suffix}
            fieldName2={item?.fieldName2}
            height="10rem"
            fieldName={item?.fieldName}
            iconClass={item.iconClass}
            value={item?.value}
            data={rekapKafkaData}
          />

        </Col>
      ))}
    </Row>
  </div>


</CardWidgetMontor>


<br></br>
{/* <Col md={12}>
  <div className="d-flex justify-content-left py-2">
    <div
      style={{
        backgroundColor: "#6394b4ff", // warna card-like
        padding: "0.75rem 1rem",
        borderRadius: "0.5rem",
        minWidth: "220px",
        textAlign: "center",
      }}
    >
      <div style={{ color: "#fff", fontWeight: "600", marginBottom: "0.5rem" }}>
        Mode Kirim Pornas
      </div>
      <Form.Group className="mb-0" controlId="app-mode-dropdown">
        <Form.Select
          value={selectedMode}
          onChange={(e) => toggleAppMode(e.target.value)}
          disabled={saving}
          style={{
            color: "#fff",
            backgroundColor: selectedMode === "MANUAL" ? "#73d3c3ff" : "#4378c9f5",
            borderColor: selectedMode === "MANUAL" ? "#73d3c3ff" : "#4378c9f5",
            textAlign: "center",
          }}
        >
          {allModes.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
    </div>
  </div>
</Col> */}


      <Row className="">
        <Col md={12} className="mb-4 position-static">
                      
          <Card className="card-widget position-static">
            <Card.Body>
            <TopBarLoader isLoading={loading} position="inline" />
                  
           
  <>
    <TableDataListActionDetailPage
      add={roleActions?.create}
      columns={columns}
      setColumns={setColumns}
      spaceTop={0}
      
      onClickAdd={handleAddClick}
      exporting={true}
      path={API_PATH().apkt.event_kirim_pornas}
      filterParams={{}}
      title="PORNAS - GROUP EVENT"
    />
<br/>
<br/>
 {scada && (
    <TableDataKirimpornas
      columnsConfig={dataColumns}
      respDataApi={handleRespDataApi}
      rowData={dataRows}
          RowExpand={{ RowExpand }}
             handleExpandRow={handleExpandRow}
      path={API_PATH().apkt.event_kirim_pornas}
      primaryKey={"id_group_event"}
      selected={dataSelected}
      rowSelect={false}
  
      pagingPresistance={false}
      rowSelectType={"radio"}
      onCheckedRows={handleSelectedRows}
      filterParams={{ sort_by: "-datum_event" }}
    />
    )}
  </>


            </Card.Body>
          </Card>
        </Col>


          <>
            <br />
            <br />
            {/* <DetailMonitoringGardu pointName={rowSelected?.point_number} /> */}
            <Col md={12} className="mb-4 position-static">
              <Card className="card-widget position-static">
               <EventKirimPornasDetailOnTableDetail
               trigger={trigger}
               />
                {/* <Card.Header className='text-uppercase'>HISTORI STATUS PADAM/NYALA GARDU</Card.Header> */}
                <Card.Body>
   
                  
                </Card.Body>
              </Card>
            </Col>
          </>
   
      </Row>

      <ModalFormWO modalProps={{ ...modal, setShow: handleClose }}>
        <HistoriKalkukasiFormPage
    // setSubmitSuccess={setSubmitSuccess} // jangan panggil langsung
    handleClose={handleClose} 
    // getAllData={getAllData}
/>

         </ModalFormWO>

            <ModalFormWO modalProps={{ ...modaledit, setShow: handleClose }}>
              <EventFormPageEdit
                event_status={dataSelectedEventStatus}
                dataSelectedDatum={dataSelectedDatum}
                dataSelected={dataSelected}
                handleClose={handleClose}
              />
            </ModalFormWO>

        
                 <ModalForm modalProps={modaleditNyala} ids='ids'>
              <EventFormPageEditNyala
                dataSelectedDatum={dataSelectedDatum}
                dataSelected={dataSelected}
                // handleClose={handleClose}
              />
          
          </ModalForm>
            <ModalForm modalProps={modallog} ids='ids'>
        <EventFormPagePayload
        dataSelected =  {dataSelected}
        ></EventFormPagePayload>



      </ModalForm>
           
    </>
  );
}
