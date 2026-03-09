import InputDownloadNew from "@app/components/Upload/InputUploadNew copy";
import { API_PATH } from "@app/services/_path.service";
import React from "react";
import { Form, Modal } from "react-bootstrap";

export default function EventFormPagePayload() {
  return (
    <div className="px-4 py-3">
      <h5 className="text-center fw-bold text-primary mb-3">DOKUMEN SOE</h5>

      <Form.Group className="mt-3 d-flex align-items-center">
        <Form.Label className="mb-4" style={{ minWidth: "120px" }}>
       Daftar Dokumen
        </Form.Label>
        <div className="d-flex align-items-center flex-grow-1">
          <span className="mx-2 mb-4">:</span>
          <div style={{ width: "97%" }}>
            <InputDownloadNew
              fieldName=""

       
              path={API_PATH().cdn.cdn}
            />
          </div>
        </div>
        <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
      </Form.Group>

      <Modal.Footer className="d-flex justify-content-center mt-3">
        <small className="text-muted">
          Payload hanya ditampilkan untuk dibaca (read-only)
        </small>
      </Modal.Footer>
    </div>
  );
}
