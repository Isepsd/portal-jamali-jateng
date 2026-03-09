import React, { useState, useEffect } from 'react';

/** CONFIG */
import { SCADATEL_HISTORI_TELESIGNAL_COLUMN } from '@app/configs/react-table/fasop/spectrum-history.column';

/** COMPONENTS */
import TableDataFasop from '@app/modules/Table/TableDataFasop';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import HistoryFilter from './HistoryFilter';
import { useSelector } from 'react-redux';
import { Badge } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import ModalFormWO from '@app/components/Modals/ModalFormWO';
import ShRemoteControlPageForm from './ShCatuDayaPageForm'



export default function HisTelesignalPage() {
  /** DATA RESP */
  const { closeModal } = useSelector((state: any) => state.ui);
  const [dataRows, setDataRows] = useState<any>([]);
  // const [dataSelected] = useState<any>();
  const [dataSelected,setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [columns, setColumns] = useState<any>(SCADATEL_HISTORI_TELESIGNAL_COLUMN());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});
      const [modalEdit, setModalEdit] = useState<any>({
          approved: false,
          size: "lg",
          title: `Edit Data`,
        });
      const location = useLocation();
      const navigate = useNavigate();  
      /** COLUMN SHOW HIDE EVENT HANDLE */
      useEffect(() => {
        let cols: any = columns?.filter(({ show }: any) => show === true);
        let roleAccess = ROLE_ACCESS("catu-daya")
        const roleAct = {
          view: ROLE_ACTION(roleAccess, 'view'),
          update: ROLE_ACTION(roleAccess, 'update'),
          delete: ROLE_ACTION(roleAccess, 'delete'),
          upload: ROLE_ACTION(roleAccess, 'upload'),
        };
        setRoleActions(roleAct);
        if (!roleAct?.delete && !roleAct?.update) {
          cols = cols?.filter((item: any) => {
            return item?.accessor != "action"
          })
        }
        setDataColumns(cols);
      }, [columns]);
      
      const handleEdit = (item: any) => {
        setDataSelected(item);
        setModalEdit((prevState: any) => ({
          ...prevState,
          show: true,
        }));
    
        // Add `id` parameter to URL
        const params = new URLSearchParams(location.search);
        params.set('id', item.id || '');
        navigate(`${location.pathname}?${params.toString()}`, { replace: true });
      };
      const handleClose = () => {
        setModalEdit((prevState: any) => ({
          ...prevState,
          show: false,
        }));
       
    
        // Remove the `id` parameter from the URL search parameters
        const searchParams = new URLSearchParams(window.location.search);
        searchParams.delete('id');
        const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
        window.history.replaceState({}, '', newUrl);
      };
    
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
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
          </div>
        ),
        number: item?.number,
        id_his: item?.id_his,
        id: item?.id,
        point_number: item?.point_number,
        jenis: item?.jenis,
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
        path4: item?.path4,
        path5: item?.path5,
        datum_1: item?.datum_1,
        status_1: item?.status_1,
        value_1: item?.value_1,
        msec_1: item?.msec_1,
        datum_2: item?.datum_2,
        status_2: item?.status_2,
        value_2: item?.value_2,
        msec_2: item?.msec_2,
        durasi: item?.durasi,
        kesimpulan:(
          <Badge bg={item?.kesimpulan ==='VALID' ? 'success' : 'danger'} className="text-white">
            {item?.kesimpulan === 'VALID' ? 'VALID' : 'INVALID'}
          </Badge>
        ),
       
      });
    });

    setDataRows(dataTableValue)
  }

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
   
    setDataColumns(cols);
  }, [columns]);

    /** HANDLE CLOSE MODAL */
    useEffect(() => {
      if (closeModal && action) {
        setAction(undefined)
      }
    }, [closeModal])

  return (
    <>
      
      <TableDataListAction 
        add={false} 
        columns={columns} 
        setColumns={setColumns} 
        filterLayout='card'
        title='Fasop - Histori Status'
      >
        <HistoryFilter  />
      </TableDataListAction>

      <TableDataFasop 
      columnsConfig={dataColumns} 
      respDataApi={handleRespDataApi} 
      rowData={dataRows} 
      selected={dataSelected}
      action={action}
      // primaryKey={'id_his'}
      primaryKey={'id'}
      path={API_PATH().fasop.history.digital}
      filterParams={{ id_induk_pointtype: "929f79d6-549a-463a-a2ea-c2f7abd216f6" }}
      deleteConfirmation
      pagingPresistance={false}
      />
      <ModalFormWO modalProps={{ ...modalEdit, setShow: handleClose }}>
        <ShRemoteControlPageForm handleClose={handleClose} dataSelected={dataSelected} />
      </ModalFormWO>
    </>

    
  );
  
}
