// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import TableGangguanSistemUp3Mingguan from "@app/modules/opsisdis/TableGangguanSistemUp3Bulanan";
import TableGangguanSistemUp3MingguanKom from "@app/modules/opsisdis/TableGangguanSistemUp3BulananKom";
import Filter from "./FilterColNewULP";
// import { timeFormSelect } from '@app/helper/time.helper';
// import { useSelector } from 'react-redux';

import { infoLabelsNewTarget } from "@app/configs/opsis-select.config";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import {
  TARGET_BULANAN_ULP,
  TARGET_BULANAN_ULP_KOMULATIF,
} from "@app/configs/jqwidget/pengukuran-beban-penyulang.column.config";
import moment from "moment";
import { Tab, Tabs } from "react-bootstrap";
// import { useSelector } from 'react-redux';

export default function BulananULPPage() {
  const url = API_PATH().opsisdis.rekap_padam.target_bulanan;
  const url_komulatif =
    API_PATH().opsisdis.rekap_padam.target_ulp_bulanan_komulatif;
  // const urlCounull = API_PATH().opsisdis.pengukuran_beban.penyulang_col;
  // const [add, setAdd] = useState<any>(false)

  // const [loading] = useState<any>(true)
  // const source = axios.CancelToken.source();
  const [columns, setColumns] = useState<any>([]);
  const [columnsKomulatif, setColumnsKomulatif] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataRowsKomulatif, setDataRowsKomulatif] = useState<any>([]);

  // const [columns2, setColumns2] = useState<any>([]);
  // const [columnsKomulatif2, setColumnsKomulatif2] = useState<any>([]);
  const [dataRows2, setDataRows2] = useState<any>([]);
  const [dataRowsKomulatif2, setDataRowsKomulatif2] = useState<any>([]);

  const [dataRows3, setDataRows3] = useState<any>([]);
  const [dataRowsKomulatif3, setDataRowsKomulatif3] = useState<any>([]);

  // const [id_roles, setIdRoles] = useState<string >(''); // atau number jika id-nya numerik

  const [roleActions, setRoleActions] = useState<any>({});
  const [activeTab, setActiveTab] = useState("zona1");
  // const { currentUser } = useSelector((state: any) => state.auth);
  // const customFilter = [{
  //   search: "__pemilik",
  //   field: "id_pemilik",
  // }, {
  //   search: "__ref_lokasi_gi",
  //   field: "id_ref_lokasi_gi",
  // }
  // , {
  //   search: "__regional",
  //   field: "id_regional",
  // }
  // ,
  // ]

  // const [optionsTimes, setOptionsTimes] = useState<any>([]);

  // const { application } = useSelector((state: any) => state.ui);

  useEffect(() => {
    let roleAccess = ROLE_ACCESS("penyulang-col");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
    };
    setRoleActions(roleAct);
    // setOptionsTimes(times)

    return () => {
      // source.cancel()
      // setOptionsTimes(null)
    };
  }, []);

  useEffect(() => {
    let fields: any = TARGET_BULANAN_ULP();
    setColumns(fields);
  }, [roleActions]);

  useEffect(() => {
    let fields: any = TARGET_BULANAN_ULP_KOMULATIF();
    setColumnsKomulatif(fields);
  }, [roleActions]);
  //  useEffect(() => {
  //           getAllData();
  //         }, []);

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

    // ✅ Sort berdasarkan nama_lokasi secara ascending (A-Z)
    dataTableValue.sort((a: any, b: any) => {
      if (a.nama_lokasi < b.nama_lokasi) return -1;
      if (a.nama_lokasi > b.nama_lokasi) return 1;
      return 0;
    });

    dataTableValue = dataTableValue.map((item: any, index: number) => ({
      ...item,
      number: index + 1,
    }));

    setDataRows(() => {
      return dataTableValue;
    });
  };

  const handleRespDataApiKomulatif = (data: any) => {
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
    setDataRowsKomulatif(() => {
      return dataTableValue;
    });
  };
  useEffect(() => {
    if (dataRowsKomulatif.length > 0) {
      console.log("🔄 Data Komulatif berubah, trigger aksi otomatis!");

      // Lakukan aksi otomatis DI SINI:
      // - refresh table
      // - re-render chart
      // - kirim log
      // - apa pun yang kamu inginkan

      // ⛔️ Jangan panggil getAllData() atau setDataRowsKomulatif() di sini
    }
  }, [dataRowsKomulatif]);

  const handleRespDataApi2 = (data: any) => {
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

    dataTableValue.sort((a: any, b: any) => {
      if (a.nama_lokasi < b.nama_lokasi) return -1;
      if (a.nama_lokasi > b.nama_lokasi) return 1;
      return 0;
    });

    dataTableValue = dataTableValue.map((item: any, index: number) => ({
      ...item,
      number: index + 1,
    }));

    setDataRows2(() => {
      return dataTableValue;
    });
  };

  const handleRespDataApiKomulatif2 = (data: any) => {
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
    setDataRowsKomulatif2(() => {
      return dataTableValue;
    });
  };

  const handleRespDataApi3 = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_lokasi = item?.nama_lokasi;
      item.pemilik = item?.pemilik;
      item.nama_gardu_induk = item?.gardu_induk;
      item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
      item.i_max = item?.i_max;
      item.jenis_gangguan = item?.jenis_gangguan;

      item.datum = moment(item?.datum).format("DD MMMM YYYY");
      return item;
    });

    dataTableValue.sort((a: any, b: any) => {
      if (a.nama_lokasi < b.nama_lokasi) return -1;
      if (a.nama_lokasi > b.nama_lokasi) return 1;
      return 0;
    });

    dataTableValue = dataTableValue.map((item: any, index: number) => ({
      ...item,
      number: index + 1,
    }));

    setDataRows3(() => {
      return dataTableValue;
    });
  };

  const handleRespDataApiKomulatif3 = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_lokasi = item?.nama_lokasi;
      item.pemilik = item?.pemilik;
      item.nama_gardu_induk = item?.gardu_induk;
      item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
      item.i_max = item?.i_max;
      item.jenis_gangguan = item?.jenis_gangguan;

      item.datum = moment(item?.datum).format("DD MMMM YYYY");
      return item;
    });
    setDataRowsKomulatif3(() => {
      return dataTableValue;
    });
  };

  return (
    <>
      {roleActions?.view && <Filter />}

      <br />
      <br />

      <Tabs
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(k ?? "zona1")}
        id="zona-tabs"
        className="mb-3"
      >
        <Tab eventKey="zona1" title="ZONA 1">
          {activeTab === "zona1" && roleActions?.view && (
            <>
              <TableGangguanSistemUp3Mingguan
                editAble={true}
                path={url}
                primaryKey="id"
                filterable={true}
                exportbtn={false}
                infoLabels={infoLabelsNewTarget()}
                filterParams={{
                  sort_by: "nama_lokasi",
                  zona: "ZONA 1",
                  jenis: "ULP",
                  jenis_gangguan: "PERMANEN"
                }}
                respDataApi={handleRespDataApi}
                rowData={dataRows}
                columnsConfig={columns}
              />

              <br />

              <TableGangguanSistemUp3MingguanKom
                editAble={true}
                path={url_komulatif}
                primaryKey="id"
                filterable={true}
                exportbtn={false}
                infoLabels={false}
                trigger={dataRows}
                filterParams={{ sort_by: "nama_lokasi", zona: "ZONA 1", jenis_gangguan: "PERMANEN" }}
                respDataApi={handleRespDataApiKomulatif}
                rowData={dataRowsKomulatif}
                columnsConfig={columnsKomulatif}
              />
            </>
          )}
        </Tab>

        <Tab eventKey="zona2" title="ZONA 2">
          {activeTab === "zona2" && roleActions?.view && (
            <>
              <TableGangguanSistemUp3Mingguan
                editAble={true}
                path={url}
                primaryKey="id"
                filterable={true}
                exportbtn={false}
                infoLabels={infoLabelsNewTarget()}
                filterParams={{
                  sort_by: "nama_lokasi",
                  zona: "ZONA 2",
                  jenis: "ULP",
                  jenis_gangguan: "PERMANEN"
                }}
                respDataApi={handleRespDataApi2}
                rowData={dataRows2}
                columnsConfig={columns}
              />

              <br />

              <TableGangguanSistemUp3MingguanKom
                editAble={true}
                path={url_komulatif}
                primaryKey="id"
                filterable={true}
                exportbtn={false}
                infoLabels={false}
                trigger={dataRows2}
                filterParams={{ sort_by: "nama_lokasi", zona: "ZONA 2", jenis_gangguan: "PERMANEN" }}
                respDataApi={handleRespDataApiKomulatif2}
                rowData={dataRowsKomulatif2}
                columnsConfig={columnsKomulatif}
              />
            </>
          )}
        </Tab>
        <Tab eventKey="temporer" title="TEMPORER">
          {activeTab === "temporer" && roleActions?.view && (
            <>
              <TableGangguanSistemUp3Mingguan
                editAble={true}
                path={url}
                primaryKey="id"
                filterable={true}
                exportbtn={false}
                infoLabels={infoLabelsNewTarget()}
                filterParams={{
                  sort_by: "nama_lokasi",
                  zona: "TEMPORER",
                  jenis: "ULP",
                  jenis_gangguan: "TEMPORER"
                }}
                respDataApi={handleRespDataApi3}
                rowData={dataRows3}
                columnsConfig={columns}
              />

              <br />

              <TableGangguanSistemUp3MingguanKom
                editAble={true}
                path={url_komulatif}
                primaryKey="id"
                filterable={true}
                exportbtn={false}
                infoLabels={false}
                trigger={dataRows3}
                filterParams={{ sort_by: "nama_lokasi", zona: "TEMPORER", jenis_gangguan: "TEMPORER" }}
                respDataApi={handleRespDataApiKomulatif3}
                rowData={dataRowsKomulatif3}
                columnsConfig={columnsKomulatif}
              />
            </>
          )}
        </Tab>
      </Tabs>
    </>
  );
}
