import React, { useRef } from 'react';

/** CONFIG */
// import { GANGGUAN_DETAIL_TRAFO_GI_GRID,GANGGUAN_DETAIL_PENYULANG_TRAFO_GI_GRID } from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';
import { PESAN,DOKUMEN } from '@app/configs/jqwidget/laporan-beban-kwh-harian';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';
export default function RekapPadamDetailPageJQ() {
    const dataSelected = useRef<any>();

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                id:item?.id,
                datum_sent:item?.datum_sent,
                msg:item?.msg,
                nama_kontak: item?.kontak?.nama,
                no_kontak: item?.kontak?.no_kontak,

                
                kat_dok_detail_id: item?.kat_dok_detail_id,
                nama: item?.nama,
                keterangan: item?.keterangan,

            });
        });
        return dataTableValue;
    }

    const handleRowSelected = (data: any) => {
        dataSelected.current = data.current;
    }

    return (
        <>
            <JqxTabs
            width={'100%'}
            position={"top"}
            animationType={"none"}
            selectionTracker={true}
            theme={"light"}
          >
            <ul style={{ marginLeft: 10 }} key="1">
            <li><i className="fa-solid fa-server"></i> PESAN</li>
            <li><i className="fa-solid fa-business-time"></i> DOKUMEN</li>
            {/* <li><i className="fa-solid fa-business-time"></i> STATUS GARDU</li> */}
          </ul>
          <div key="2">
          <div className='d-flex'></div>
                <TableDataJqxGridNew
                    path={API_PATH().master.fasop.whatsapp.log}
                    filterParams={{sort_by:'-datum', sisi_gangguan:"TRAFO GI"}}
                    dataFieldsColsConfig={PESAN()}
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
                    path={API_PATH().opsisdis.dokumen.kategori_dokumen_detail}
                    filterParams={{sort_by:'-datum',sisi_gangguan:"PENYULANG" }}
                    dataFieldsColsConfig={DOKUMEN()}
                    primaryKey={'kat_dok_detail_id'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    reloadbtn={false}
                    autorowheight={false}
                />
            </div>  
            {/* <div key="4">
          <div className='d-flex'></div>
                <TableDataJqxGridNew
                    // TABLE DATA
                    path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                    filterParams={{sort_by:'-datum', sisi_gangguan:"GARDU"}}
                    dataFieldsColsConfig={GANGGUAN_DETAIL_GARDU_TRAFO_GI_GRID()}
                    primaryKey={'id_scd_statusgardu'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    reloadbtn={false}
                    autorowheight={false}
                />
            </div> */}
            
        </JqxTabs>
        </>
    );
}
