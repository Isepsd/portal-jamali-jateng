import React, { useRef } from 'react';

/** CONFIG */
import { JENIS_POINT_DETAIL_COLUMNS_JQ } from './master-fasop.columns.config';
/** COMPONENTS */
import TableDataJqxGridNewDashboard from '@app/modules/Table/TableDataJqxGridNewDashboard';
// import JenisPointDetailForm from './JenisPointDetailForm';

// import { IFasopPointTypeState } from '@app/interface/fasop-pointtype-state.interface';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
// import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

export default function FasJenisPointDetailPageJQ({ filterParams }: any) {
    // let roleAccess = ROLE_ACCESS("jenis-point");
    // const roleActions = {
    //     view: ROLE_ACTION(roleAccess, 'view'),
    //     create: ROLE_ACTION(roleAccess, 'create'),
    //     update: ROLE_ACTION(roleAccess, 'update'),
    //     delete: ROLE_ACTION(roleAccess, 'delete'),
    // };
    const dataSelected = useRef<any>();

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                point_number: item?.point_number,
                path1: item.path1,
                path2: item?.path2,
                path3: item.path3 ,
                path4: item?.path4 ,
                path5: item.path5,
                datum_2: item.datum_2,
                status_2: item.status_2,
                durasi: item.durasi,
                keterangan: item.keterangan,
              
            });
        });
        return dataTableValue;
    }




    const handleRowSelected = (data: any) => {
        dataSelected.current = data;
    }

    return (
        <>
            {filterParams &&
                <TableDataJqxGridNewDashboard
                    //AKSI 
                    reloadbtn={true}
                    //TABLE DATA
                    path={API_PATH().master.fasop.gangguan_scada}
                    filterParams={{status:1,...filterParams}}
                    dataFieldsColsConfig={JENIS_POINT_DETAIL_COLUMNS_JQ()}
                    primaryKey={'id_pointtype_state'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={true}
                    editable={true}
                />
            }


        </>
    );
}
