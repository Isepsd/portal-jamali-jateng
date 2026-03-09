import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { nanoid } from "@reduxjs/toolkit";
import { useApp } from "@app/context/AppContext";

export default function FilterActionButton({
  textSubmit = "Terapkan",
  loading,
  onClickReset,
  top = "mt-4",
}: IFilterActionButton) {
  const navigate = useNavigate();
  const location = useLocation();
  const { onClickSubmit } = useApp();

  const [showMessage, setShowMessage] = useState(false);

  const submitFilter = () => {
    onClickSubmit(nanoid());

    // tampilkan pesan 3 detik
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 4000);
  };

  const handleResetFilter = () => {
    navigate({ search: "" });
    submitFilter();

    if (onClickReset) onClickReset();
  };

  return (
    <Form.Group className={`${top} d-flex flex-column align-items-start`}>
      <div className="d-flex align-items-center">
        <Button
          onClick={submitFilter}
          type="submit"
          variant="primary"
          className="me-2"
          disabled={loading}
        >
          {textSubmit}
        </Button>
        {onClickReset && (
          <Button
            type="button"
            variant=""
            onClick={handleResetFilter}
            className="me-4"
            disabled={location.search == ""}
          >
            Reset
          </Button>
        )}
      </div>

      {/* Pesan muncul di bawah tombol */}
      {showMessage && (
        <small className="text-muted mt-2">
          Sedang mengambil data, mohon tunggu...
        </small>
      )}
    </Form.Group>
  );
}

interface IFilterActionButton {
  loading?: boolean;
  onClickReset?: any;
  textSubmit?: string;
  className?: string;
  top?: string;
}
