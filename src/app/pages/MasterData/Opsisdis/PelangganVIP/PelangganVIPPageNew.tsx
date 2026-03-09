
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { API_PATH } from '@app/services/_path.service';
import { MASTER_PELANGGAN_VIP } from '@app/configs/react-table/master-opsisdis.columns.config';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import TableDataUpdate from '@app/modules/Table/TableDataUpdate';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import { Modal, Button } from 'react-bootstrap'; // Import Modal dari react-bootstrap

export default function PelangganVIPPage() {
  const navigate = useNavigate();
  const path = API_PATH().master.opsisdis.rekap_padam.pelanggan_vip
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelectedtion, setDataSelected] = useState<any>();
  const [action, setAction] = useState<any>();

  const [columns, setColumns] = useState<any>(MASTER_PELANGGAN_VIP());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});

  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction('delete')
  };

  const handleEdit = (item: any) => {
    navigate(`edit/${item?.id}`);
  };

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item.number,
        id: item?.id,
        status: (<BadgeStatus status={item?.status}></BadgeStatus>),
        action: (
          <div className="d-flex gap-2">
            {roleActions?.update && (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => handleEdit(item)}
              >
                <i className="fas fa-edit"></i> Edit
              </button>
            )}
            {roleActions?.delete && (
              <button
                className="btn btn-danger" // Apply danger style for Delete
                onClick={() => handleDelete(item)}
              >
                Delete
              </button>
            )}
          </div>
        ),
      });
    });

    setDataRows(dataTableValue);
  };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("pelanggan-vip")
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      create: ROLE_ACTION(roleAccess, 'create'),
      update: ROLE_ACTION(roleAccess, 'update'),
      delete: ROLE_ACTION(roleAccess, 'delete'),
    };
    setRoleActions(roleAct);
    if (!roleAct?.delete && !roleAct?.update) {
      cols = cols?.filter((item: any) => {
        return item?.accessor != "action"
      })
    }
    setDataColumns(cols);
  }, [columns]);

  // State untuk modal gambar
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>(''); // Path gambar
  // Fungsi buka modal gambar
  const handleViewImage = () => {
    setSelectedImage('/assets/images/pelanggan_vip_rule.jpeg'); // Ganti path gambar statis kamu
    setShowImageModal(true);
  };

  return (
    <>
      <TableDataListAction 
      add={roleActions?.create} 
      columns={columns} 
      setColumns={setColumns} 
      // exporting={false}
      title='Master Data - Pelanggan VIP'
       />
      <br></br>
      
      <br></br>
      {/* Tambah tombol global "Lihat Kategori" di sini */}
      <div className="mb-3">
        <Button
          variant="info"
          className="text-white"
          onClick={handleViewImage}
        >
          <i className="fas fa-eye"></i> Lihat Kriteria Kategori Prioritas
        </Button>
      </div>
      {/* <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={path}
        primaryKey={'id'}
        deleteConfirmation
        action={action}
        selected={dataSelectedtion}
        onCloseModal={setAction}
      /> */}
      <TableDataUpdate
          columnsConfig={dataColumns}
          respDataApi={handleRespDataApi}
          rowData={dataRows}
          primaryKey={"id"}
          // rowSelect={true}
          action={action}
          // rowSelectType={"radio"}
          path={path}
          filterParams={{
            sort_by: '-tanggal_gangguan',
            }}
          selected={dataSelectedtion}
          pagingPresistance={false}
          deleteConfirmation
          ids="ids"
      />
      {/* Modal untuk tampilkan gambar statis */}
      <Modal
        show={showImageModal}
        onHide={() => setShowImageModal(false)}
        size="xl" // Ukuran besar biar gambar jelas
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Kriteria Kategori Pelanggan Prioritas</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Tampilkan gambar statis */}
          <img
            src={selectedImage}
            alt="Kategori Prioritas Pelanggan VIP"
            style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowImageModal(false)}>
            Tutup
          </Button>
        </Modal.Footer>
      </Modal>  
    </>
  )
}
