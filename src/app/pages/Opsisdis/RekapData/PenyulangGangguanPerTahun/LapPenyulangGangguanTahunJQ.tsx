import React, { useEffect, useState } from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_PENYULANG_TAHUN_JQX, } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function LapPenyulangGangguanTahunJQ() {
    const [roleActions, setRoleActions] = useState<any>({});

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                area: item?.area,
                sktm_1: item?.sktm_1,
                sutm_1: item?.sutm_1,
                sktm_1_5: item?.sktm_1_5,
                sutm_1_5: item?.sutm_1_5,
                jlh_bulan01: item?.jlh_bulan01,
                sktm_2: item?.sktm_2,
                sutm_2: item?.sutm_2,
                sktm_2_5: item?.sktm_2_5,
                sutm_2_5: item?.sutm_2_5,
                jlh_bulan02: item?.jlh_bulan02,
                sktm_3: item?.sktm_3,
                sutm_3: item?.sutm_3,
                sktm_3_5: item?.sktm_3_5,
                sutm_3_5: item?.sutm_3_5,
                jlh_bulan03: item?.jlh_bulan03,
                sktm_4: item?.sktm_4,
                sutm_4: item?.sutm_4,
                sktm_4_5: item?.sktm_4_5,
                sutm_4_5: item?.sutm_4_5,
                jlh_bulan04: item?.jlh_bulan04,
                sktm_5: item?.sktm_5,
                sutm_5: item?.sutm_5,
                sktm_5_5: item?.sktm_5_5,
                sutm_5_5: item?.sutm_5_5,
                jlh_bulan05: item?.jlh_bulan05,
                sktm_6: item?.sktm_6,
                sutm_6: item?.sutm_6,
                sktm_6_5: item?.sktm_6_5,
                sutm_6_5: item?.sutm_6_5,
                jlh_bulan06: item?.jlh_bulan06,
                sktm_7: item?.sktm_7,
                sutm_7: item?.sutm_7,
                sktm_7_5: item?.sktm_7_5,
                sutm_7_5: item?.sutm_7_5,
                jlh_bulan07: item?.jlh_bulan07,
                sktm_8: item?.sktm_8,
                sutm_8: item?.sutm_8,
                sktm_8_5: item?.sktm_8_5,
                sutm_8_5: item?.sutm_8_5,
                jlh_bulan08: item?.jlh_bulan08,
                sktm_9: item?.sktm_9,
                sutm_9: item?.sutm_9,
                sktm_9_5: item?.sktm_9_5,
                sutm_9_5: item?.sutm_9_5,
                jlh_bulan09: item?.jlh_bulan09,
                sktm_10: item?.sktm_10,
                sutm_10: item?.sutm_10,
                sktm_10_5: item?.sktm_10_5,
                sutm_10_5: item?.sutm_10_5,
                jlh_bulan010: item?.jlh_bulan010,
                sktm_11: item?.sktm_11,
                sutm_11: item?.sutm_11,
                sktm_11_5: item?.sktm_11_5,
                sutm_11_5: item?.sutm_11_5,
                jlh_bulan011: item?.jlh_bulan011,
                sktm_12: item?.sktm_12,
                sutm_12: item?.sutm_12,
                sktm_12_5: item?.sktm_12_5,
                sutm_12_5: item?.sutm_12_5,
                jlh_bulan012: item?.jlh_bulan012,

            });
        });
        return dataTableValue;
    }

    const handleCheckedRows = (data: any) => {
        return data;
    }

    useEffect(() => {
        let roleAccess = ROLE_ACCESS("penyulang/tahun");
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
                        <li><i className="fa-solid fa-server"></i> LAPORAN GANGGUAN PENYULANG - TAHUN </li>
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
                            dataFieldsColsConfig={GANGGUAN_PENYULANG_TAHUN_JQX()}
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
