import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import Filter from "../Filter/FilterRecRTUSSO";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import moment from "moment";
import { REC_RTU_SSO } from '@app/configs/react-table/master-opsisdis.columns.config';

import TableDataUpdate from '@app/modules/Table/TableDataRecSSOVmin';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

export default function PbPenylanbPage() {
  const url = API_PATH().opsisdis.pengukuran_beban.pltd_pulau_panjang;
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  
  const [roleActions, setRoleActions] = useState<any>({});
  
  useEffect(() => {
    let roleAccess = ROLE_ACCESS("rec-rtu-sso");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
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
    let fields: any = REC_RTU_SSO();
    setDataColumns(fields);
  }, [roleActions]);
  //  useEffect(() => {
            // getAllData();
  //         }, []);

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_lokasi = item?.nama_lokasi;
      item.pemilik = item?.pemilik;
      item.nama_gardu_induk = item?.gardu_induk;
      item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
      item.i_max = item?.i_max;
      // item.teg_terendah = item?.nama_path3 == 'Battery' ? item.tegangan_terendah : null ;
      item.teg_terendah =
      item?.nama_path3 === 'BATTERY'
        ? item?.tegangan_terendah ??
          item?.tegangan_terendah_internal ??
          0
        : null;

      // item.pembangkitnya = 'PLTD PULAU PANJANG';

      item.datum = moment(item?.datum).format("DD MMMM YYYY");
      return item;
    });
    setDataRows(() => {
      return dataTableValue;
    });
  };

  return (
    <>
      <>
        <TopBarLoader isLoading={0} />
          <Filter
          />
        <br></br>
        <TableDataListAction
            generate={false}
            column={false}
            add={false}
            reload={false}
            title={"Capture Rec SSO"}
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
              // rowSelect={true}
              // action={action}
              // rowSelectType={"radio"}
              path={url}
              // datamin={1000}
              filterParams={{
                // id_pembangkit:'4783,216,4784',
                // id_pembangkit_in:'4783,4784',
                id_pembangkit_not_in:'1737,216,4745,4748,4749,4750,4784,9',
                name_pembangkitnya_in : 'REC_,SSO_',
                // date: moment().format("YYYY-MM-DD"),
                datum_after: moment().format("YYYY-MM-DD"),
                datum_before: moment().format("YYYY-MM-DD"),
                sort_by: '-pembangkitnya',
                }}
              // selected={dataSelectedtion}
              pagingPresistance={false}
              deleteConfirmation
              ids="ids"
          />
        </div>
      </>
    </>
  );
}
