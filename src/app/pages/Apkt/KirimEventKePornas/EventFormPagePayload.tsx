import React from "react";
import { Modal } from "react-bootstrap";

export default function EventFormPagePayload({ dataSelected }: any) {
  let formatted = "Tidak ada payload";

  try {
    if (dataSelected) {
      // kalau masih string JSON → parse
      const parsed =
        typeof dataSelected === "string" ? JSON.parse(dataSelected) : dataSelected;

      // format rapi dengan indentasi
      formatted = JSON.stringify(parsed, null, 2);
    }
  } catch (err) {
    formatted = "Payload tidak valid (gagal parse JSON)";
  }

  return (
    <div className="px-4 py-3">
      <h5 className="text-center fw-bold text-primary mb-3">
        Payload Kafka
      </h5>

      <pre
        className="border rounded bg-dark text-light p-4"
        style={{
          fontFamily: "monospace",
          fontSize: "1rem",
          lineHeight: 1.5,
          maxHeight: "400px",
          overflowY: "auto",
        }}
      >
        {formatted}
      </pre>

      <Modal.Footer className="d-flex justify-content-center mt-3">
        <small className="text-muted">
          Payload hanya ditampilkan untuk dibaca (read-only)
        </small>
      </Modal.Footer>
    </div>
  );
}
