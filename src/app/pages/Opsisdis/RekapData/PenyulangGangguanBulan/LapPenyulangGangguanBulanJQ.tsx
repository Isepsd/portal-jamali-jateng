import React, { useEffect, useState } from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_PENYULANG_BULAN_JQX, } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function LapPenyulangGangguanBulanJQ() {
    const [roleActions, setRoleActions] = useState<any>({});

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                area: item?.area,
                jlh_sktm: item?.jlh_sktm,
                jlh_sutm: item?.jlh_sutm,
                sktm_1: item?.sktm_1,
                sutm_1: item?.sutm_1,
                sktm_2: item?.sktm_2,
                sutm_2: item?.sutm_2,
                sktm_3: item?.sktm_3,
                sutm_3: item?.sutm_3,
                sktm_4: item?.sktm_4,
                sutm_4: item?.sutm_4,
                sktm_5: item?.sktm_5,
                sutm_5: item?.sutm_5,
                sktm_6: item?.sktm_6,
                sutm_6: item?.sutm_6,
                sktm_7: item?.sktm_7,
                sutm_7: item?.sutm_7,
                sktm_8: item?.sktm_8,
                sutm_8: item?.sutm_8,
                sktm_9: item?.sktm_9,
                sutm_9: item?.sutm_9,
                sktm_10: item?.sktm_10,
                sutm_10: item?.sutm_10,
                sktm_11: item?.sktm_11,
                sutm_11: item?.sutm_11,
                sktm_12: item?.sktm_12,
                sutm_12: item?.sutm_12,
                sktm_13: item?.sktm_13,
                sutm_13: item?.sutm_13,
                sktm_14: item?.sktm_14,
                sutm_14: item?.sutm_14,
                sktm_15: item?.sktm_15,
                sutm_15: item?.sutm_15,
                sktm_16: item?.sktm_16,
                sutm_16: item?.sutm_16,
                sktm_17: item?.sktm_17,
                sutm_17: item?.sutm_17,
                sktm_18: item?.sktm_18,
                sutm_18: item?.sutm_18,
                sktm_19: item?.sktm_19,
                sutm_19: item?.sutm_19,
                sktm_20: item?.sktm_20,
                sutm_20: item?.sutm_20,
                sktm_21: item?.sktm_21,
                sutm_21: item?.sutm_21,
                sktm_22: item?.sktm_22,
                sutm_22: item?.sutm_22,
                sktm_23: item?.sktm_23,
                sutm_23: item?.sutm_23,
                sktm_24: item?.sktm_24,
                sutm_24: item?.sutm_24,
                sktm_25: item?.sktm_25,
                sutm_25: item?.sutm_25,
                sktm_26: item?.sktm_26,
                sutm_26: item?.sutm_26,
                sktm_27: item?.sktm_27,
                sutm_27: item?.sutm_27,
                sktm_28: item?.sktm_28,
                sutm_28: item?.sutm_28,
                sktm_29: item?.sktm_29,
                sutm_29: item?.sutm_29,
                sktm_30: item?.sktm_30,
                sutm_30: item?.sutm_30,
                sktm_31: item?.sktm_31,
                sutm_31: item?.sutm_31
            });
        });
        return dataTableValue;
    }

    const handleCheckedRows = (data: any) => {
        return data;
    }

    useEffect(() => {
        let roleAccess = ROLE_ACCESS("penyulang/bulan");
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
                        <li><i className="fa-solid fa-server"></i> LAPORAN GANGGUAN PENYULANG - BULAN </li>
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
                            dataFieldsColsConfig={GANGGUAN_PENYULANG_BULAN_JQX()}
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
