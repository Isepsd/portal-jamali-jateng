import React from "react";
import { Modal, Button, Table } from "react-bootstrap";

interface MyModalProps {
  title: string;
  data: any[];
  onClose: () => void;
  onConfirm: () => void;
}

const MyModal: React.FC<MyModalProps> = ({ title, data, onClose, onConfirm }) => {
  return (
    <Modal show onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>Apakah Anda yakin ingin melakukan aksi ini untuk data berikut?</p>
        {data && data.length > 0 ? (
          <Table bordered hover size="sm">
            <thead>
              <tr>
                <th>#</th>
                <th>Nama Lokasi</th>
                <th>Kode Aset APKT</th>
                <th>SSOT Number</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, idx) => (
                <tr key={idx}>
                  <td>{idx + 1}</td>
                  <td>{item.nama_lokasi}</td>
                  <td>{item.kode_aset_apkt}</td>
                  <td>{item.ssot_number}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <p className="text-muted">Tidak ada data terpilih.</p>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Batal
        </Button>
        <Button variant="primary" onClick={onConfirm}>
          Konfirmasi
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default MyModal;
