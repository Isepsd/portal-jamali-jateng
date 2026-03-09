// TableLoader.tsx
import React from "react";
import { Spinner } from "react-bootstrap";

interface TableLoaderProps {
  isLoading: boolean;
}

const TableLoader: React.FC<TableLoaderProps> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="table-loader-overlay">
      <Spinner animation="border" variant="light" role="status" />
      <span className="loading-text">Loading...</span>
    </div>
  );
};

export default TableLoader;
