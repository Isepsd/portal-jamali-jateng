import React, { useState, useEffect } from 'react';
/** CONFIG */
import { MASTER_FREQUENSI_METER_NEW } from '@app/configs/react-table/master-opsisdis.columns.config';

/** COMPONENTS */
import TableDataUpdate from '@app/modules/Table/TableDataUpdate';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import { IFrequensi } from '@app/interface/master-data-opsisdis-frequensi';
import { useSelector } from 'react-redux';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

export default function FrequensiMeterPage() {
  const { closeModal } = useSelector((state: any) => state.ui);

  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});
  const [columns, setColumns] = useState<any>(MASTER_FREQUENSI_METER_NEW());
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: IFrequensi) => {
      dataTableValue.push({
        //old
        // number: item.number,
        // id: item?.id_meter,
        // nama: item?.nama,
        // koneksi: item?.lokasi,
        // mode: item?.general_mode,
        // lokasi: item?.lokasi,
        // address: item?.general_address,
        // slave_id: item?.general_slaveid,
        // interval_logging: item?.general_interval_logging,
        // xonxoff: item?.serial_xonxoff ? 'RTU ENABLE' : 'RTU DISBALED',
        // byte_size: item?.serial_bytesize,
        // baud_rate: item?.serial_baudrate,
        // port: item?.serial_port,
        // stop_bits: item?.serial_stopbits ? 'ONE' : '-',
        // scale: item?.general_scale,
        // parity: item?.serial_parity,
        // serial: item?.serial_port,
        // ip_host: item?.ip_host,
        // ip_port: item?.ip_port,

        //new
        id: item?.id,
        number: item?.number,
        id_meter: item?.id_meter,
        nama: item?.nama,
        koneksi: item?.lokasi,
        mode: item?.general_mode,
        lokasi: item?.lokasi,
        address: item?.general_address,
        slave_id: item?.general_slaveid,
        interval_logging: item?.general_interval_logging,
        xonxoff: item?.serial_xonxoff ? 'RTU ENABLE' : 'RTU DISBALED',
        byte_size: item?.serial_bytesize,
        baud_rate: item?.serial_baudrate,
        port: item?.serial_port,
        stop_bits: item?.serial_stopbits ? 'ONE' : '-',
        scale: item?.general_scale,
        parity: item?.serial_parity,
        serial: item?.serial_port,
        ip_host: item?.ip_host,
        ip_port: item?.ip_port,
        status1: item?.status,
        general_logging: item?.general_logging,
        sumber_data: item?.sumber_data,
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
        point_number: item?.point_number,
        status: (
          <BadgeStatus status={item?.status}></BadgeStatus>
        ),
        logging: (
          <BadgeStatus status={item?.general_logging} trueMsg='True' falseMsg='False'></BadgeStatus>
        ),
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
            {roleActions?.delete && (
              <button
                className="btn btn-danger" // Apply danger style for Delete
                onClick={() => handleDelete(item)}
              >
                Delete
              </button>
            )}
          </div>
        ),
      });
    });

    setDataRows(dataTableValue)
  }

  /** DELETE HANDLING */
  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction('delete')
  };

  /** EDIT HANDLING */
  const handleEdit = (item: any) => {
    setDataSelected(item);
    setAction('edit')
  };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("frequensi-meter")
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

  /** HANDLE CLOSE MODAL */
  useEffect(() => {
    if (closeModal && action) {
      setAction(undefined)
    }
  }, [closeModal])

  return (
    <>
      <TableDataListAction
        add={roleActions?.create}
        columns={columns}
        setColumns={setColumns}
        exporting={false}
      title='Master Data - Frekuensi Meter'
      ></TableDataListAction>

      {/* <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={API_PATH().master.opsisdis.frequensi}
        primaryKey={'id_meter'}
        action={action}
        selected={dataSelected}
        deleteConfirmation
      ></TableData> */}
      <TableDataUpdate
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        // primaryKey={"id"}
        primaryKey={'id_meter'}
        rowSelect={true}
        action={action}
        rowSelectType={"radio"}
        path={API_PATH().master.opsisdis.frequensi}
        filterParams={{
          // sort_by: '-tanggal_gangguan',
          }}
        selected={dataSelected}
        pagingPresistance={false}
        deleteConfirmation
        ids="ids"
      />
    </>
  );
}