import React, { useEffect, useState } from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_MVCELL_TAHUN_JQX, } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function LapMVCELLGangguanTahunJQ() {
    const [roleActions, setRoleActions] = useState<any>({});

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                area: item?.area,
                rusak01: item?.rusak01,
                corona01: item?.corona01,
                rusak02: item?.rusak02,
                corona02: item?.corona02,
                rusak03: item?.rusak03,
                corona03: item?.corona03,
                rusak04: item?.rusak04,
                corona04: item?.corona04,
                rusak05: item?.rusak05,
                corona05: item?.corona05,
                rusak06: item?.rusak06,
                corona06: item?.corona06,
                rusak07: item?.rusak07,
                corona07: item?.corona07,
                rusak08: item?.rusak08,
                corona08: item?.corona08,
                rusak09: item?.rusak09,
                corona09: item?.corona09,
                rusak10: item?.rusak10,
                corona10: item?.corona10,
                rusak11: item?.rusak11,
                corona11: item?.corona11,
                rusak12: item?.rusak12,
                corona12: item?.corona12,
                jlhrusak: item?.jlhrusak,
                jlhcorona: item?.jlhcorona
            });
        });
        return dataTableValue;
    }

    const handleCheckedRows = (data: any) => {
        return data;
    }

    useEffect(() => {
        let roleAccess = ROLE_ACCESS("mvcell/tahun");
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
                        <li><i className="fa-solid fa-server"></i> LAPORAN GANGGUAN MVCELL - TAHUN </li>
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
                            dataFieldsColsConfig={GANGGUAN_MVCELL_TAHUN_JQX()}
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
