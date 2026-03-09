import React, { useState, useEffect, useMemo, useRef } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import "ag-grid-enterprise";

import { API_PATH } from "@app/services/_path.service";
import { getAllByPath } from "@app/services/main.service";
import CardWidget from "@app/components/Card/CardPage";
import TopBarLoader from "@app/components/Loader/TopBarLoaderInLine";
import axios from "axios";

export default function HistoryLogPornasPage() {
  const [dataRows, setDataRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [topics, setTopics] = useState<any[]>([]);
  const [selectedMode, setSelectedMode] = useState<string>("");
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const gridRef = useRef<AgGridReact>(null);

  const source = axios.CancelToken.source();
  const appId = "ffe2d064-53c5-42c4-8ea3-881a6648d0fe";

  /** Ambil daftar topic dari admin.settings */
  const getAllDataApp = async () => {
    setLoading(true);
    try {
      const params = { page: -1, limit: -1, id: appId };
      const req: any = await getAllByPath(API_PATH().admin.settings, params, source.token);
      const { results } = req;

      const unit =
        results?.flatMap((item: any) =>
          item.value
            ? item.value.split(";").map((v: string) => ({ value: v, label: v }))
            : []
        ) || [];

      setTopics(unit);
      if (unit.length) setSelectedMode(unit[0].value);
    } catch (err) {
      console.error("Error fetch topics:", err);
      setTopics([]);
      setSelectedMode("");
    } finally {
      setLoading(false);
    }
  };

  /** Format timestamp */
  const formatTimestamp = (ts: number) => {
    if (!ts) return "-";
    const date = new Date(ts);
    return new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Makassar",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  };

  /** Transform messages jadi rowData untuk grid */
 /** Transform messages jadi rowData untuk grid */
const handleRespLogPornas = (messages: any[]) => {
  const tableData = messages.map((msg: any, idx: number) => ({
    id: `${msg.offset}_${msg.partition}`, // unique row id
    rowNumber: idx + 1,
    kafkaTimestamp: msg.timestamp, // simpan raw timestamp (number)
    topic: msg.topic,
    partition: msg.partition,
    offset: msg.offset,
    key: msg.key,
    jumlahData: msg.value?.data ? Object.keys(msg.value.data).length : null,
    tipeQuery: msg.value?.query_type || null,
    value: msg.value, // simpan biar nanti bisa dipakai di detail
  }));

  setDataRows(tableData.slice(0, 100));
};

  
  /** Ambil log pornas berdasarkan topic */
  const getLogPornas = async () => {
    if (!selectedMode) return;
    setLoading(true);
    setDataRows([]);
    setSelectedRow(null);
    try {
      const params = { sort_by: "-timestamp", topic: selectedMode, page: 1, limit: 101 };
      const resp: any = await getAllByPath(API_PATH().apkt.log_pornas, params, source.token);

      let messages = resp?.messages || resp?.data?.messages || [];
      if (!Array.isArray(messages)) messages = [messages];

      // sort desc by timestamp
      messages.sort((a: any, b: any) => (b?.timestamp || 0) - (a?.timestamp || 0));

      handleRespLogPornas(messages);
    } catch (err) {
      console.error("Error fetch log_pornas:", err);
      setDataRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllDataApp();
    return () => source.cancel("Component unmounted");
  }, []);

  /** Hitung jumlah data */
  const getJumlahData = (value: any) => {
    if (!value) return 0;
    if (value.data) return Array.isArray(value.data) ? value.data.length : 1;
    if (Array.isArray(value)) return value.length;
    return 1;
  };

  /** Column defs (tanpa value) */
const [columnDefs] = useState<ColDef[]>([
  {
    headerName: "Aksi",
    cellRenderer: (p: any) => (
      <button
        className="btn btn-outline-info btn-sm"
        style={{ padding: "1px 4px", lineHeight: 1 }}
        onClick={() => setSelectedRow(p.data)}
      >
        <i className="bi bi-eye"></i> Detail
      </button>
    ),
    width: 100,
    filter: false,
  },
  {
    headerName: "Kafka Timestamp",
    valueGetter: (p: any) => formatTimestamp(p.data?.kafkaTimestamp),
    width: 200,
  },
  { headerName: "Topic", field: "topic", width: 200 },
  { headerName: "Partition", field: "partition", width: 120 },
  { headerName: "Offset", field: "offset", width: 120 },
  { headerName: "Key", field: "key", width: 150 },
  { headerName: "Jumlah Data", field: "jumlahData", width: 130 },
  { headerName: "Tipe Query", field: "tipeQuery", width: 150 },
]);


  const defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    floatingFilter: true,
    menuTabs: ["generalMenuTab", "columnsMenuTab"],
  };

  const autoGroupColumnDef = useMemo<ColDef>(
    () => ({
      minWidth: 200,
      cellRendererParams: { suppressCount: false },
    }),
    []
  );

  return (
    <div className="p-3">
      <div className="d-flex align-items-center gap-3">
        <label className="fw-bold me-2">Pilih Topic</label>
        <div className="input-group input-group-sm" style={{ maxWidth: "300px" }}>
          <select
            className="form-select"
            value={selectedMode}
            onChange={(e) => setSelectedMode(e.target.value)}
          >
            {topics.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <button className="btn btn-primary" onClick={getLogPornas}>
            <i className="bi bi-funnel me-1"></i> Filter
          </button>
        </div>
      </div>

      <br />

      <div className="row">
        <div className="col-md-7">
          <CardWidget title="LOG PORNAS">
            <TopBarLoader isLoading={loading} position="inline" />
            <div className="ag-theme-alpine" style={{ height: 600, width: "100%" }}>
              <AgGridReact
                ref={gridRef}
                rowData={dataRows}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                autoGroupColumnDef={autoGroupColumnDef}
                getRowId={(params) => params.data?.id ?? `${params.data?.offset}_${params.data?.partition}`}
                animateRows={true}
                pagination={true}
                paginationPageSize={20}
                suppressBrowserResizeObserver={true}
                sideBar={false}
                getMainMenuItems={(params) => {
                  const defaultItems = params.defaultItems ?? [];
                  return ["sortAscending", "sortDescending", "separator", "separator", ...defaultItems];
                }}

              />
              {!loading && dataRows.length === 0 && (
                <div className="text-center text-muted mt-3">
                  Tidak ada data untuk ditampilkan.
                </div>
              )}
            </div>
          </CardWidget>
        </div>

        <div className="col-md-5">
          <CardWidget title="DETAIL">
          {selectedRow ? (
  <div style={{ maxHeight: "70vh", overflowY: "auto" }}>
    <h6 className="fw-bold">Metadata</h6>
    <ul className="list-group list-group-flush mb-3">
      <li className="list-group-item">
        <strong>Kafka Timestamp:</strong> {formatTimestamp(selectedRow.kafkaTimestamp)}
      </li>
      <li className="list-group-item"><strong>Topic:</strong> {selectedRow.topic}</li>
      <li className="list-group-item"><strong>Partition:</strong> {selectedRow.partition}</li>
      <li className="list-group-item"><strong>Offset:</strong> {selectedRow.offset}</li>
      <li className="list-group-item"><strong>Key:</strong> {selectedRow.key}</li>
      <li className="list-group-item">
        <strong>Jumlah Data:</strong> {getJumlahData(selectedRow.value)}
      </li>
    </ul>

    <h6 className="fw-bold mt-3">Payload</h6>
    <pre className="bg-light p-2 rounded small border">
      {JSON.stringify(selectedRow.value, null, 2)}
    </pre>
  </div>
) : (
  <p className="text-muted">Klik tombol detail pada tabel untuk melihat isi pesan.</p>
)}

          </CardWidget>
        </div>
      </div>
    </div>
  );
}
