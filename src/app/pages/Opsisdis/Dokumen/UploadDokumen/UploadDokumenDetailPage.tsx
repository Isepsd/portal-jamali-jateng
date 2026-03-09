import React, { useRef, useState } from 'react';

/** CONFIG */
import { OPSISDIS_DAFTAR_DOKUMEN_DETAIL_COLUMN_JQX } from "@app/configs/react-table/opsisdis.column.config";

/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';
import JqxTabs from "jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs";
import UploadDokumenDetailFormPage from "./UploadDokumenDetailFormPage";
import UploadDokumenDetailFormPageEdit from "./UploadDokumenDetailFormPageEdit";

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import ModalFormWO from '@app/components/Modals/ModalFormWO';

export default function UploadDokumenDetailPage({ filterParams }: any) {
    let roleAccess = ROLE_ACCESS("upload-dokumen");
    const roleActions = {
        view: ROLE_ACTION(roleAccess, 'view'),
        create: ROLE_ACTION(roleAccess, "create"),
        update: ROLE_ACTION(roleAccess, "update"),
        delete: ROLE_ACTION(roleAccess, "delete"),
    };

    const dataSelected = useRef<any>();

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const month = String(date.getMonth() + 1).padStart(2, '0'); // getMonth() dimulai dari 0
        const day = String(date.getDate()).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${month}/${day}/${year} ${hours}:${minutes}:${seconds}`;
    };

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            if (item?.kat_dok_id === filterParams?.kat_dok_id) {
                dataTableValue.push({
                    number: item?.number,
                    kat_dok_detail_id: item?.kat_dok_detail_id,
                    nama: item?.nama,
                    keterangan: item?.keterangan,
                    created_at: formatDate(item?.created_at),
                });
            }
        });
        return dataTableValue;
    }

    const [modal, setModal] = useState<any>({
        approved: false,
        size: "lg",
        title: `Tambah Detail Kategori Dokumen`,
        kat_dok_id: filterParams?.kat_dok_id,
        // mode: 'add', // 'edit' for update mode
        // data: null,
    });

    const [modaledit, setModalEdit] = useState<any>({
        approved: false,
        size: "lg",
        title: `Detail Kategori Dokumen`,
        kat_dok_id: filterParams?.kat_dok_id,
        // mode: 'add', // 'edit' for update mode
        // data: null,
    });

    /** HANDLE ADD */
    const handleAddClick = () => {
        setModal((prevState: any) => ({
            ...prevState,
            show: true,
            // mode: 'add',
            // kat_dok_id: filterParams?.kat_dok_id,
            // title: `Tambah Detail Kategori Dokumen`,
            // data: null,
        }));
    };

    /** HANDLE EDIT */
    const handleEditClick = () => {
        if (dataSelected.current) {
            setModalEdit((prevState: any) => ({
                ...prevState,
                show: true,
                // mode: 'edit',
                // title: `Detail Kategori Dokumen`,
                // data: dataSelected.current,
            }));
        } else {
            alert("Pilih data terlebih dahulu!");
        }
    };

    const handleRowSelected = (data: any) => {
        dataSelected.current = data;
    }

    const handleClose = () => {
        setModal((prevState: any) => ({ ...prevState, show: false }));
        setModalEdit((prevState: any) => ({ ...prevState, show: false }));
        const searchParams = new URLSearchParams(window.location.search);
        searchParams.delete('id');
        const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
        window.history.replaceState({}, '', newUrl);
    };

    return (
        <>
            {roleActions.view && roleActions.create && roleActions.update && roleActions.delete && (
                <JqxTabs theme='light'>
                    <ul style={{ marginLeft: 10 }} key="1">
                        <li>
                            <i className="fa fa-file"></i> Detail Kategori Dokumen
                        </li>
                    </ul>
                    <div key="2">

                        <TableDataJqxGridNew
                            addbtn={roleActions.create}
                            onClickAdd={handleAddClick}
                            updatebtn={roleActions.update}
                            onClickUpdate={handleEditClick}
                            deletebtn={roleActions.delete}
                            // onClickDelete={handleDeleteClick}
                            path={API_PATH().opsisdis.dokumen.kategori_dokumen_detail}
                            filterParams={filterParams}
                            dataFieldsColsConfig={OPSISDIS_DAFTAR_DOKUMEN_DETAIL_COLUMN_JQX()}
                            primaryKey={'kat_dok_detail_id'}
                            respDataApi={handleRespDataApi}
                            filterable={true}
                            onRowSelected={handleRowSelected}
                            exportbtn={false}
                            reloadbtn={true}
                        />


                    </div>
                </JqxTabs>
            )}

            <ModalFormWO modalProps={{ ...modal, setShow: handleClose }}>
                <UploadDokumenDetailFormPage
                    kat_dok_id={filterParams?.kat_dok_id}
                    handleClose={handleClose}
                />
            </ModalFormWO>

            <ModalFormWO modalProps={{ ...modaledit, setShow: handleClose }}>
                <UploadDokumenDetailFormPageEdit
                    handleClose={handleClose}
                    kat_dok_id={filterParams?.kat_dok_id}
                />
            </ModalFormWO>
        </>
    )
}
