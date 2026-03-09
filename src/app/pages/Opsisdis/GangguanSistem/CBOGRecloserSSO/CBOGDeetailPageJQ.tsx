// import React, { useRef,useEffect, useState } from 'react';
import React, { useRef } from 'react';

/** CONFIG */
import { GANGGUAN_DETAIL_TRAFO_GI_GRID,GANGGUAN_DETAIL_PENYULANG_TRAFO_GI_GRID,GANGGUAN_DETAIL_GARDU_TRAFO_GI_GRID } from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';
// import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNewToolTip';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';
// import CardSummary from "@app/components/Card/CardSummary";
// import axios from "axios";
// import { getAllByPath } from "@app/services/main.service";
// import { get } from "lodash";
// import { setLoading } from "@app/store/reducers/ui";
// import { Col, Row } from "react-bootstrap";

// const bgCard: any = {
//     "Laporan Open": "bg-primary",
//     "Laporan Close": "bg-secondary",
//     "Gardu Nyala": "bg-success",
//     "Gardu Padam": "bg-danger",
//   };


  // export default function RekapPadamDetailPageJQ({ filterParams, filterValues,trigger }: any) {
  export default function RekapPadamDetailPageJQ({ filterParams, filterValues }: any) {
    const dataSelected = useRef<any>();

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                id:item?.id,
                id_gangguan:item?.id_gangguan,
                dispatcher_id:item?.dispatcher_id,
                tanggal:item?.itanggal,
                uraian:item?.uraian,
                peralatan:item?.peralatan,
                nama:item?.nama,
                gardu_padam:item?.gardu_padam,
                arus:item?.arus,
                rele_kerja:item?.rele_kerja,
                remote:item?.remote,
                titik_manuver:item?.titik_manuver,
                arus_r:item?.arus_r,
                arus_s:item?.arus_s,
                arus_t:item?.arus_t,
                arus_n:item?.arus_n,
                ens:item?.ens,

                kode: item?.kode,
                gardu: item?.gardu,
                area: item?.area,
                wilayah_padam: item?.wilayah_padam,
                jam_padam: item?.jam_padam,
                jam_nyala: item?.jam_nyala,
                lama_padam: item?.lama_padam,
                // status: item?.status,
                status: item?.jam_nyala === null ? "Padam" : "Nyala",
                id_gi: item?.id_gi,
                id_trafo: item?.id_trafo,
                nama_gi: item?.nama_gi,
                nama_trafo: item?.nama_trafo,
                nama_penyulang: item?.nama_penyulang,
                nama_gardu: item?.nama_gardu,
                nama_area: item?.nama_area,
                kode_lokasi: item?.kode_lokasi,
                id_feeder: item?.id_feeder,
                id_gardu: item?.id_gardu,
                sisi_gangguan: item?.sisi_gangguan,

            });
        });
        return dataTableValue;
    }

    const id_gangguan = filterParams?.id_gangguan || null;

   

     const mergedFilterParams = {
        ...filterParams,
        ...filterValues,
        id_gangguan,
  
       
    };

    const handleRowSelected = (data: any) => {
        dataSelected.current = data.current;
    }

    // const [data, setData] = useState<any>([]);
  // const [data, setData] = useState<any>(dummyData);

  // const source = axios.CancelToken.source();
  /** GET DATA PAGINATION */
  // const getAllData = async () => {
  //   await new Promise((resolve) => setTimeout(resolve, 300));
  //   setLoading(true);

  //   try {
  //     const req: any = await getAllByPath(
  //       get(API_PATH(), "apkt.trans_jar_box"),
  //       {},
  //       source.token
  //     );
  //     const { results } = req;

  //     // let data = results?.map((item: any) => ({ ...item, classBgCard: bgCard[item.name] }))
  //     // setData(data)
  //     let apidata = results?.map((item: any) => ({
  //       ...item,
  //       classBgCard: bgCard[item.name],
  //     }));
  //     setData(apidata);

  //     setLoading(false);
  //   } catch (err: any) {
  //     // console.log("error",);

  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   getAllData();
  //   // const timer = setInterval(() => {
  //   //   getAllData()
  //   // }, 30000);

  //   return () => {
  //     source.cancel();
  //     // clearInterval(timer)
  //   };
  // }, [trigger]);

    return (
        <>
            {filterParams?.id_gangguan &&
            <JqxTabs
            width={'100%'}
            position={"top"}
            animationType={"none"}
            selectionTracker={true}
            theme={"light"}
          >
            <ul style={{ marginLeft: 10 }} key="1">
            <li><i className="fa-solid fa-server"></i> STATUS TRAFO</li>
            <li><i className="fa-solid fa-business-time"></i> STATUS PENYULANG</li>
            <li><i className="fa-solid fa-business-time"></i> STATUS GARDU</li>
            {/* <li><i className="fa-solid fa-business-time"></i> REKAP AWAL</li>
            <li><i className="fa-solid fa-business-time"></i> REKAP PADAM</li>
            <li><i className="fa-solid fa-business-time"></i> REKAP NYALA</li> */}
          </ul>
          <div key="2">
          <div className='d-flex'></div>
                <TableDataJqxGridNew
                    // TABLE DATA
                    path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                    filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"TRAFO GI"}}
                    dataFieldsColsConfig={GANGGUAN_DETAIL_TRAFO_GI_GRID()}
                    primaryKey={'id_scd_statusgardu'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    reloadbtn={false}
                    autorowheight={false}
                />
            </div>
            <div key="3">
          <div className='d-flex'></div>
                <TableDataJqxGridNew
                    // TABLE DATA
                    path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                    filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"PENYULANG" }}
                    dataFieldsColsConfig={GANGGUAN_DETAIL_PENYULANG_TRAFO_GI_GRID()}
                    primaryKey={'id_scd_statusgardu'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    reloadbtn={false}
                    autorowheight={false}
                />
            </div>  
            <div key="4">
          <div className='d-flex'></div>
                <TableDataJqxGridNew
                    // TABLE DATA
                    path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                    filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"GARDU"}}
                    dataFieldsColsConfig={GANGGUAN_DETAIL_GARDU_TRAFO_GI_GRID()}
                    primaryKey={'id_scd_statusgardu'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    reloadbtn={false}
                    autorowheight={false}
                />
            </div>
            {/* <div key="5">
          <div className='d-flex'></div>
          <Row className="gx-2">
            {data.map((item: any, index: number) => (
            <Col key={index} className="mb-2 col-md-6">
                <CardSummary
                {...item}
                sufixTitle=""
                secondTitle={item.name}
                value={item?.jlh}
                btnDetail={false}
                />
            </Col>
            ))}
        </Row>
            </div>
            <div key="6">
          <div className='d-flex'></div>
          <Row className="gx-2">
        {data.map((item: any, index: number) => (
          <Col key={index} className="mb-2 col-md-6">
            <CardSummary
              {...item}
              sufixTitle=""
              secondTitle={item.name}
              value={item?.jlh}
              btnDetail={false}
            />
          </Col>
        ))}
      </Row>
            </div>
            <div key="7">
          <div className='d-flex'></div>
          <Row className="gx-2">
        {data.map((item: any, index: number) => (
          <Col key={index} className="mb-2 col-md-6">
            <CardSummary
              {...item}
              sufixTitle=""
              secondTitle={item.name}
              value={item?.jlh}
              btnDetail={false}
            />
          </Col>
        ))}
      </Row>
            </div> */}
        </JqxTabs>
            }
        </>
    );
}
