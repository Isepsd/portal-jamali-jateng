import React, { useEffect, useState } from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_TRAFODIS_BULAN_JQX, } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function LapTrafoDisGangguanBulanPageJQ() {
    const [roleActions, setRoleActions] = useState<any>({});

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                area: item?.area,
                sktm01: item?.sktm01,
                sktm02: item?.sktm02,
                sktm03: item?.sktm03,
                sktm04: item?.sktm04,
                sktm05: item?.sktm05,
                sktm06: item?.sktm06,
                sktm07: item?.sktm07,
                sktm08: item?.sktm08,
                sktm09: item?.sktm09,
                sktm10: item?.sktm10,
                sktm11: item?.sktm11,
                sktm12: item?.sktm12,
                sktm13: item?.sktm13,
                sktm14: item?.sktm14,
                sktm15: item?.sktm15,
                sktm16: item?.sktm16,
                sktm17: item?.sktm17,
                sktm18: item?.sktm18,
                sktm19: item?.sktm19,
                sktm20: item?.sktm20,
                sktm21: item?.sktm21,
                sktm22: item?.sktm22,
                sktm23: item?.sktm23,
                sktm24: item?.sktm24,
                sktm25: item?.sktm25,
                sktm26: item?.sktm26,
                sktm27: item?.sktm27,
                sktm28: item?.sktm28,
                sktm29: item?.sktm29,
                sktm30: item?.sktm30,
                sktm31: item?.sktm31,
                jlh: item?.jlh
            });
        });
        return dataTableValue;
    }

    const handleCheckedRows = (data: any) => {
        return data;
    }

    useEffect(() => {
        let roleAccess = ROLE_ACCESS("trafo-dis/bulan");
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
                        <li><i className="fa-solid fa-server"></i> LAPORAN GANGGUAN TRAFO DISTRIBUSI - BULAN </li>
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
                            dataFieldsColsConfig={GANGGUAN_TRAFODIS_BULAN_JQX()}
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
