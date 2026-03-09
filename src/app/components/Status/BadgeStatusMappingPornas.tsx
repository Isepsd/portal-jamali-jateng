import React from 'react';
import { Badge } from 'react-bootstrap';

export default function BadgeStatusMappingPornas({ status }: any) {
  const isMapped = status && status !== ""; // cek ada isi atau tidak

  return (
    <Badge
      className="d-flex align-items-center gap-1"
      bg={isMapped ? "primary-subtle" : "warning-subtle"}
      text={isMapped ? "primary" : "warning"}
      style={{ fontWeight: "500" }}
    >
      <i className={`fa ${isMapped ? "fa-check-circle" : "fa-exclamation-circle"}`} />
      {isMapped ? "MAPPING" : "NOT MAPPING"}
    </Badge>
  );
}
