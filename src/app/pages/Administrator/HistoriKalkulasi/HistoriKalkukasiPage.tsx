import React, { useEffect, useState } from 'react';

/** CONFIG */

import { KALKULASI_COLUMN } from "@app/configs/react-hiskalkulasi-table.config";
/** COMPONENTS */

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { Badge } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import ModalForm from '@app/components/Modals/ModalForm';
import HistoriKalkukasiFormPage from './HistoriKalkukasiFormPage'

export default function JarGarduDistribusiJQ() {
    const [dataDetailRows, setDataDetailRows] = useState<any>([]);
    const [dataSelectedDetail,setDataSelectedDetail] = useState<any>();
    const [columnsDetail,SetcolumnsDetail] = useState<any>(KALKULASI_COLUMN());
    const [dataColumnsDetail, setDataColumnsDetail] = useState<any>([])
    const [roleActions, setRoleActions] = useState<any>({});
    const [action, setAction] = useState<string>();
    const { closeModal } = useSelector((state: any) => state.ui);
      /** MODAL JENIS POINT */
    const [modal,setModal] = useState<any>({
      approved: false,
      size: 'lg',
      title: `Rekon`,
       
    });
    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
              number:item?.number,
              action: (
                <div className="d-flex gap-2">
                  {roleActions?.update && (
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                  )}
                  {roleActions?.delete && (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(item)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              ),
              id:item?.id,
              datum:item?.datum,
              name:item?.name,
              jenis:item?.jenis,
              mulai_kalkulasi:item?.mulai_kalkulasi,
              selesai_kalkulasi:item?.selesai_kalkulasi,
              id_pemilik:item?.id_pemilik,
              status: (
                <Badge
                  bg={
                    String(item?.status) === '0' ? 'danger' : 
                    String(item?.status) === '1' ? 'primary' : 
                    String(item?.status) === '2' ? 'success' : 
                    String(item?.status) === '3' ? 'secondary' : 'danger'
                  }
                  className="text-white"
                >
                  {String(item?.status) === '0' ? 'Gagal DiHitung' : 
                   String(item?.status) === '1' ? 'Di Hitung' : 
                   String(item?.status) === '2' ? 'Selesai Hitung' : 
                   String(item?.status) === '3' ? 'Tidak Dihitung' : 'Unknown'}
                </Badge>
              ),
              
              
            });
        });
        setDataDetailRows(dataTableValue);
    }


    const handleEdit = (item: any) => {
        setDataSelectedDetail(item);
        setAction('edit.modal');
      };
    const handleDelete = (item: any) => {
        setDataSelectedDetail(item);
        setAction('delete');
      };
      useEffect(() => {
      
        let colsdetail:any = columnsDetail?.filter(({ show }: any) => show === true);
      
        let roleAccess = ROLE_ACCESS("histori-kalkulasi")
        const roleAct = {
          view: ROLE_ACTION(roleAccess, 'view'),
          update: ROLE_ACTION(roleAccess, 'update'),
          delete: ROLE_ACTION(roleAccess, 'delete'),
          upload: ROLE_ACTION(roleAccess, 'upload'),
        };
        setRoleActions(roleAct);
     
        if (!roleAct?.delete && !roleAct?.update) {
          colsdetail = colsdetail?.filter((item: any) => {
            return item?.accessor != "action"
          })
        }
      
        setDataColumnsDetail(colsdetail);
      }, [columnsDetail]);


      /** HANDLE CLOSE MODAL */
      useEffect(() => {
        if (closeModal && action) {
          setAction(undefined)
        }
      }, [closeModal])
     
      const handleAddClick = () => {
        setDataSelectedDetail(undefined);
        setModal((prevState: any) => ({
          ...prevState,
          show: true,
        }));
      };
    
    return (
        <>
             
  <>
  <TableDataListAction
  add={true}
  columns={columnsDetail}
   title='Administrator '
  setColumns={SetcolumnsDetail}
  filterLayout='card'
  onClickAdd={handleAddClick}
>   
  </TableDataListAction>

      <TableData
        columnsConfig={dataColumnsDetail}
        respDataApi={handleRespDataApi}
        rowData={dataDetailRows}
        path={API_PATH().admin.his_kalkulasi}
        primaryKey={'id'}
        // deleteConfirmation={true}
        action={action}
        selected={dataSelectedDetail}
        filterParams={{sort_by:'-datum'}}
      
        ids={'ids'}
        pagingPresistance={false}
      />
                 

               
      </>
          
      <ModalForm modalProps={modal} ids='ids'>
        <HistoriKalkukasiFormPage></HistoriKalkukasiFormPage>
      </ModalForm>
        </>
    );
}
