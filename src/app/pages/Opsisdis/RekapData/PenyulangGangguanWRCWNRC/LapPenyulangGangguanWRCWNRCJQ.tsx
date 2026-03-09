import React, { useEffect, useState } from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_PENYULANG_WRCWNRC_JQX, } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function LapPenyulangGangguanWRCWNRCJQ() {
    const [roleActions, setRoleActions] = useState<any>({});

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                valid: item?.valid,
                jenis_manuver: item?.jenis_manuver,
                area_jaringan: item?.area_jaringan,
                gi: item?.gi,
                feeder: item?.feeder,
                ampere_out: item?.ampere_out,
                ampere_in: item?.ampere_in,
                no_ggn: item?.no_ggn,
                jam_padam: item?.jam_padam,
                tgl_wrc: item?.tgl_wrc,
                lama_wrc: item?.lama_wrc,
                penyebab_ggn: item?.penyebab_ggn,
                gardu_wrc: item?.gardu_wrc,
                dispatcher1: item?.dispatcher1,
                dispatcher2: item?.dispatcher2,
                pengawas: item?.pengawas,
                oc: item?.oc,
                ocm: item?.ocm,
                gf: item?.gf,
                gfm: item?.gfm,
                r: item?.r,
                s: item?.s,
                t: item?.t,
                ufr: item?.ufr,
                bc: item?.bc,
                no_indication: item?.no_indication,
                arus_ggnl1: item?.arus_ggnl1,
                arus_ggnl2: item?.arus_ggnl2,
                arus_ggnl3: item?.arus_ggnl3,
                arus_ggnl0: item?.arus_ggnl0,
                trf_gi_trip: item?.trf_gi_trip

            });
        });
        return dataTableValue;
    }

    const handleCheckedRows = (data: any) => {
        return data;
    }

    useEffect(() => {
        let roleAccess = ROLE_ACCESS("penyulang/wrcwnrc");
        const roleAct = {
            view: ROLE_ACTION(roleAccess, 'view'),

        };
        setRoleActions(roleAct);
        console.log('roleAct', roleAct);

    }, []);


    return (
        <>
            {roleActions.view &&
                <JqxTabs theme="light">
                    <ul style={{ marginLeft: 10 }} key="1">
                        <li><i className="fa-solid fa-server"></i> LAPORAN GANGGUAN PENYULANG - WRC & WNRC </li>
                    </ul>
                    <div key="2">
                        <TableDataJqxGridNew
                            //AKSI 
                            // addbtn={roleActions?.create}
                            // editable={roleActions?.update} // Edit on table
                            // addbtn={roleActions.create}
                            // updatebtn={roleActions.update}
                            // deletebtn={roleActions.delete}



                            //TABLE DATA
                            path={API_PATH().fasop.kinerja.analog_hari}
                            filterParams={{}}
                            dataFieldsColsConfig={GANGGUAN_PENYULANG_WRCWNRC_JQX()}
                            primaryKey={'id_kin_analog_harian'}
                            respDataApi={handleRespDataApi}
                            filterable={true}
                            onRowSelected={handleCheckedRows}
                            exportbtn={true}
                        />
                    </div>

                </JqxTabs>
            }
        </>
    );
}
