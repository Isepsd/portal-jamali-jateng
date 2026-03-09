import React, { useEffect, useRef, useState } from 'react';
import { SCADATEL_KINERJA_DETAIL_COLUMN_JQX } from "@app/configs/react-table/fasop/scadatel-column";
import TableDataJqxGridNewButton from '@app/modules/Table/TableDataJqxGridNewButton';

import { useLocation, useNavigate } from 'react-router-dom';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import ModalFormWO from "@app/components/Modals/ModalFormWO";

import KinTelesignalDetailFormPage from './KinTelesignalDetailFormPage';
import { API_PATH } from '@app/services/_path.service';

export default function KinTelemeteringDetailPage({ filterParams, filterValues }: any) {
    const dataSelected = useRef<any>();
    const [roleActions, setRoleActions] = useState<any>({});
    const location = useLocation();
    const navigate = useNavigate();
    
    const [modalEdit, setModalEdit] = useState<any>({
        approved: false,
        size: "lg",
        title: `Edit Data`,
    });

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                id_kin_digital_harian: item?.id_kin_digital_harian,
                thn_bln: item?.thn_bln,
                point_number: item?.point_number,
                path1: item?.path1,
                path2: item?.path2,
                path3: item?.path3,
                path4: item?.path4,
                path5: item?.path5,
                status_2: item?.status_2,
                datum: item?.datum,
                durasi_alltime: item?.durasi_alltime,
                durasi_uptime: item?.durasi_uptime,
                durasi_downtime: item?.durasi_downtime,
                avability: item?.avability,
                kinerja: item?.kinerja,
                rekon: item?.rekon, // Just keep the value as is
                datum_rekon: item?.datum_rekon,
                kesimpulan_rekon: item?.kesimpulan_rekon,
                keterangan: item?.keterangan,
                kesimpulan: item?.kesimpulan,
                performance_rekon: item?.performance_rekon,
            });
        });
        return dataTableValue;
    }

    // const handleUpdateRekon = async (id: string, value: string) => {
    //     try {
    //         const rekonValue = value === "1" ? 1 : 0; // Mengubah status rekon
    //         const response = await fetch(`${API_PATH().fasop.kinerja.digital}/${id}`, {
    //             method: 'PUT',
    //             headers: {
    //                 'Content-Type': 'application/json'
    //             },
    //             body: JSON.stringify({ rekon: rekonValue })
    //         });

    //         if (!response.ok) {
    //             throw new Error('Network response was not ok');
    //         }

    //         const result = await response.json();
    //         console.log('Update successful:', result);
    //         // Jika perlu, refresh data di sini
    //     } catch (error) {
    //         console.error('Error updating data:', error);
    //     }
    // };

    const path1 = filterParams?.path1 || null;
    const path2 = filterParams?.path2 || null;
    const path3 = filterParams?.path3 || null;
    const path4 = filterParams?.path4 || null;
    const path5 = filterParams?.path5 || null;
    const nama_pointtype = filterParams?.nama_pointtype || null;
    const point_number = filterParams?.point_number || null;

    const mergedFilterParams = {
        ...filterParams,
        ...filterValues,
        path1,
        path2,
        path3,
        path4,
        path5,
        nama_pointtype,
        point_number,
    };

    const handleEdit = (item: any) => {
        dataSelected.current = item.current;
        setModalEdit((prevState: any) => ({
            ...prevState,
            show: true,
        }));

        const params = new URLSearchParams(location.search);
        params.set('id', item.current?.id_kin_digital_harian || '');
        navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    };

    const handleClose = () => {
    
        setModalEdit((prevState: any) => ({
            ...prevState,
            show: false,
        }));

        const searchParams = new URLSearchParams(window.location.search);
        searchParams.delete('id');
        const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
        window.history.replaceState({}, '', newUrl);
    };

    useEffect(() => {
        let roleAccess = ROLE_ACCESS("rtu");
        const roleAct = {
            view: ROLE_ACTION(roleAccess, 'view'),
            update: ROLE_ACTION(roleAccess, 'update'),
        };
        setRoleActions(roleAct);
        console.log('roleAct', roleAct);
    }, []);

    const handleRowSelected = (data: any) => {
        dataSelected.current = data;
    }

    return (
        <>
            {filterParams?.path1 &&
                <TableDataJqxGridNewButton
                    updaterekonbtn={roleActions.update}
                    onClickUpdateRekon={handleEdit}
                  
                    //TABLE DATA
                    path={API_PATH().fasop.kinerja.digital}
                    filterParams={{ sort_by: '-datum', ...mergedFilterParams }}
                    dataFieldsColsConfig={SCADATEL_KINERJA_DETAIL_COLUMN_JQX()}
                    primaryKey={'id_kin_digital_harian'}
                    respDataApi={handleRespDataApi}
                    filterable={true}
                    onRowSelected={handleRowSelected}
                    exportbtn={true}
                    minWidth={120}
                 
                    maxWidth={600}
                    editable={true}
                    // selectionmode={'checkbox'}
                />
            }
            
            <ModalFormWO modalProps={{ ...modalEdit, setShow: handleClose }}>
                <KinTelesignalDetailFormPage  />
            </ModalFormWO>
        </>
    );
}
