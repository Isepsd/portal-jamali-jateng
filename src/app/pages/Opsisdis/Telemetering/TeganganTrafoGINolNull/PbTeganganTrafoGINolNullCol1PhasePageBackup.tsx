import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import Filter from "../Filter/FilterPenyulangNolNull";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import moment from "moment";
import { TEG_TRAFOGI_NOLNULL } from '@app/configs/react-table/master-opsisdis.columns.config';

import TableDataUpdate from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

export default function PbPenylanbPage() {
  const url = API_PATH().opsisdis.pengukuran_beban.tegangan_trafogi_nolnull;
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});
  
  useEffect(() => {
    let roleAccess = ROLE_ACCESS("teg-trafo-gi-nolnull");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
    };
    setRoleActions(roleAct);
    return () => {
      // source.cancel()
      // setOptionsTimes(null)
    };
  }, []);

  useEffect(() => {
    let fields: any = TEG_TRAFOGI_NOLNULL();
    setDataColumns(fields);
  }, [roleActions]);
  
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_lokasi = item?.nama_lokasi;
      item.pemilik = item?.pemilik;
      item.nama_gardu_induk = item?.gardu_induk;
      item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
      item.i_max = item?.i_max;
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
            title={"Tegangan Trafo GI Nol Null"}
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
                date: moment().format("YYYY-MM-DD"),
                datum_after: moment().format("YYYY-MM-DD"),
                datum_before: moment().format("YYYY-MM-DD"),
                // jenis_layanan:'NON KTT',
                sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi",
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
