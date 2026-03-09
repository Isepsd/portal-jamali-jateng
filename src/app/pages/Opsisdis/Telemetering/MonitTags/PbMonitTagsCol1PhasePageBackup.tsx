import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
// import Filter from "../Filter/FilterTanggal";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import moment from "moment";
import { MONIT_TAGS } from '@app/configs/react-table/master-opsisdis.columns.config';

import TableDataUpdate from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import { useNavigate } from 'react-router-dom';

export default function PbPenylanbPage() {
  const url = API_PATH().opsisdis.pengukuran_beban.tags;
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  
  const [roleActions, setRoleActions] = useState<any>({});
  const [dataSelectedtion, setDataSelected] = useState<any>();
  const [action, setAction] = useState<any>();
  const navigate = useNavigate();

  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction('delete')
  };

  const handleEdit = (item: any) => {
    navigate(`edit/${item?.id}`);
  };

  useEffect(() => {
    let roleAccess = ROLE_ACCESS("monitoring-tags");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
      delete: ROLE_ACTION(roleAccess, "delete"),
    };
    setRoleActions(roleAct);
    // setOptionsTimes(times)
    // getAllData();
    return () => {
      // source.cancel()
      // setOptionsTimes(null)
    };
  }, []);

  useEffect(() => {
    let fields: any = MONIT_TAGS();
    setDataColumns(fields);
  }, [roleActions]);

  // const handleRespDataApi = (data: any) => {
  //   let dataTableValue: any = [];
  //   dataTableValue = data?.map((item: any) => {
  //     item.nama_lokasi = item?.nama_lokasi;
  //     item.pemilik = item?.pemilik;
  //     item.nama_gardu_induk = item?.gardu_induk;
  //     item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
  //     item.i_max = item?.i_max;
      
  //     // item.pembangkitnya = 'PLTD PULAU PANJANG';

  //     item.datum = moment(item?.datum).format("DD MMMM YYYY");
  //     return item;
  //   });
  //   setDataRows(() => {
  //     return dataTableValue;
  //   });
  // };

  const handleRespDataApi = (data: any) => {
      let dataTableValue: any = [];
      data?.forEach((item: any) => {
        dataTableValue.push({
          ...item,
          number: item.number,
          id: item?.id,
          time: item?.time,
          status: (<BadgeStatus status={item?.status}></BadgeStatus>),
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
  
      setDataRows(dataTableValue);
    };

  return (
    <>
      <>
        <TopBarLoader isLoading={0} />
          {/* <Filter/> */}
        <br></br>
        <TableDataListAction
            generate={false}
            column={false}
            add={roleActions?.create} 
            reload={false}
            title={"Tags"}
            filterLayout="card"
            exporting={true}
            // infoLabels={infoLabelsNew()}
          >
           
          </TableDataListAction>
        <div>
            <TableDataUpdate
              columnsConfig={dataColumns}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              primaryKey={"id"}
              path={url}
              // datamin={1000}
              filterParams={{
                // id_pembangkit:'1737',
                // date: moment().format("YYYY-MM-DD"),
                // datum_after: moment().format("YYYY-MM-DD"),
                // datum_before: moment().format("YYYY-MM-DD"),
                sort_by: '-time',
                }}
              selected={dataSelectedtion}
              pagingPresistance={false}
              action={action}
              deleteConfirmation
              ids="ids"
          />
        </div>
      </>
    </>
  );
}
