import React, { useEffect, useState } from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { LAP_SIAGA1JTM_JQX, } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function Siaga1JTMPageJQ() {
    const [roleActions, setRoleActions] = useState<any>({});

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                area_jaringan: item?.area_jaringan,
                rownum: item?.rownum,
                gi: item?.gi,
                feeder: item?.feeder,
                kawasan_wcs: item?.kawasan_wcs,
                no_ggn: item?.no_ggn,
                jam_padam: item?.jam_padam,
                tgl_selesai_perbaikan: item?.tgl_selesai_perbaikan,
                tgl_bertegangan: item?.tgl_bertegangan,
                tgl_penormalan: item?.tgl_penormalan,
                lok_ggn_sktm: item?.lok_ggn_sktm,
                ket_siaga1: item?.ket_siaga1,
                merk: item?.merk,
                hasil_ukur_deteksi: item?.hasil_ukur_deteksi,
                panjang_kbl: item?.panjang_kbl,

            });
        });
        return dataTableValue;
    }

    const handleCheckedRows = (data: any) => {
        return data;
    }

    useEffect(() => {
        let roleAccess = ROLE_ACCESS("siaga1jtm");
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
                        <li><i className="fa-solid fa-server"></i> LAPORAN SIAGA 1 JTM </li>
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
                            dataFieldsColsConfig={LAP_SIAGA1JTM_JQX()}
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
