import React, { useState, useEffect} from "react";


/** COMPONENT */
// import TableDataListActionDetailPage from "@app/modules/Table/TableDataListActionDetailPage";
import TableData from "@app/modules/Table/TableDataDetailPornass";


import { DETAIL_KIRIM_EVENT_TF_PORNAS } from '@app/configs/react-table/fasop/spectrum-history.column';
// import { CONFIG_BOX_KAFKA, CONFIG_BOX_PADAM_NYALA } from "@app/configs/monitoring-gardu.config";
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
/** SERVICE */
import { API_PATH } from "@app/services/_path.service";



import {  useSelector } from "react-redux";


// export default function MonitoringGarduPage({ optionCurrentUser }: Props) {
export default function MonitoringGarduPage({id}:any) {

 
 const [action, setAction] = useState<string>();
    const { closeModal } = useSelector((state: any) => state.ui);

  /** DATA RESP */

  const [detailRows, setDetailRows] = useState<any>([]);
  const [columns] = useState<any>(DETAIL_KIRIM_EVENT_TF_PORNAS());
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDetailApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      const formatDateTime = (isoDate: string) => {
        if (!isoDate) return "-";

        const date = new Date(isoDate);
        if (isNaN(date.getTime())) return "-";

        const year = date.getUTCFullYear();
        const month = (date.getUTCMonth() + 1).toString().padStart(2, "0");
        const day = date.getUTCDate().toString().padStart(2, "0");
        const hours = date.getUTCHours().toString().padStart(2, "0");
        const minutes = date.getUTCMinutes().toString().padStart(2, "0");
        const seconds = date.getUTCSeconds().toString().padStart(2, "0");

        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      };

      dataTableValue.push({
        ...item,
        ssot_number: item?.ssot_number,
        nama_gardu: item?.nama_gardu,
        nama_tfgd: item?.nama_trafo,
        status_pornas: item?.status_pornas,
        datetime_status_2: item?.datetime_status_2,
        f_path5: item?.path5,
        // status_1: item?.status_1,
        // status_2: item?.status_2,
      
        kafka_kirim_datum: formatDateTime(item?.kafka_kirim_datum),
        kafka_mulai_kirim_datum: formatDateTime(item?.kafka_mulai_kirim_datum),
        status_2: formatDateTime(item?.kafka_kirim_datum),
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
       
      });
    });

    setDetailRows(dataTableValue);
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
  
  // setRoleActions(roleAct);
  if (!roleAct?.delete && !roleAct?.update) {
    cols = cols?.filter((item: any) => {
      return item?.accessor != "action"
    })
  }
setDataColumns(cols)
}, [columns]);



  useEffect(() => {
        if (closeModal && action) {
          setAction(undefined)
        }
      }, [closeModal])
    

  return (
    <>
        
        {id && (
          <>
           
            {/* <DetailMonitoringGardu pointName={rowSelected?.point_number} /> */}
        
                {/* <Tabs
                  defaultActiveKey="1"
                  activeKey={tabActive}
                  onSelect={(k: any) => setTabActive(k)}
                  className="mb-3 tab-sm"
                >
                  {tabOptions.map((tab: any) => (
                    <Tab
                      key={tab.value}
                      eventKey={tab.value}
                      title={tab.label}
                    />
                  ))}
                </Tabs> */}
                {/* <Card.Header className='text-uppercase'>HISTORI STATUS PADAM/NYALA GARDU</Card.Header> */}
      
                  {/* <TableDataListActionDetailPage
                    add={false}
                    columns={columns}
                
                    setColumns={setColumns}
                    spaceTop={0}
                    exporting={true}
                    path={API_PATH().apkt.event_kirim_pornas_detail}
                    filterParams={{
                      id_group_event: id,
                    }}
                    title="DETAIL - PORNAS - GROUP EVENT"
                  ></TableDataListActionDetailPage> */}
                 
                  <TableData
                      columnsConfig={dataColumns}
                    respDataApi={handleRespDetailApi}
                    path={API_PATH().apkt.event_kirim_pornas_detail}
                    primaryKey="id_group_event"
                    rowData={detailRows}
                    pagingPresistance={false}
                    trigger={id}
                    filterParams={{ sort_by:"-datum_event",datetime_status_1:null ,datetime_status_2:null,id_group_event: id }}
                  />
          
          </>
        )}
     
    </>
  );
}
