import React, { useEffect, useState } from "react";
import { Spinner, Modal, Button, Collapse, Table } from "react-bootstrap";
import { getAllByPath } from "@app/services/main.service";
import { cdnUrl } from "@app/helper/cdn.helper";
import * as XLSX from "xlsx";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import TopBarLoader from "../Loader/TopBarLoaderInLine";

interface InputDownloadNewProps {
  fieldName?: string;
  path: string;
  modules?: string;
}

const InputDownloadNew: React.FC<InputDownloadNewProps> = ({
  fieldName = "Dokumen",
  path,
  modules,
}) => {
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<any[]>([]);
  const [currentFolder, setCurrentFolder] = useState<string>("soe");
  const [excelData, setExcelData] = useState<any[][]>([]);

  const [showModal, setShowModal] = useState(false);
  const [previewData, setPreviewData] = useState<{ title: string; file: string } | null>(null);
  const [fileType, setFileType] = useState<string>("");
  const [openYears, setOpenYears] = useState<Record<string, boolean>>({});
  const [openMonths, setOpenMonths] = useState<Record<string, Record<string, boolean>>>({});
const [zipLoading, setZipLoading] = useState(false);

  const fetchFiles = async (source: any, folder: string) => {
    setLoading(true);
    try {
      const params: any = { page: -1, limit: -1, root: "portal", folder };
      if (modules) params.modules = modules;

      const req: any = await getAllByPath(path, params, source.token);
      setFiles(req?.results || []);
    } catch (err) {
      console.error("Gagal ambil file/folder:", err);
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };
const handleDownload = async (fileUrl: string, fileName: string) => {
  try {
    const res = await fetch(`${process.env.PUBLIC_URL}${cdnUrl(fileUrl)}`);
    if (!res.ok) throw new Error("Gagal ambil file");
    const blob = await res.blob();
    saveAs(blob, fileName);
  } catch (err) {
    console.error("Download gagal:", err);
  }
};

  const handlePreview = async (fileName: string, fileUrl: string) => {
    let type = "other";
    if (fileUrl.endsWith(".pdf")) type = "pdf";
    else if (/\.(jpg|jpeg|png|gif)$/i.test(fileUrl)) type = "image";
    else if (/\.(xlsx|xls|csv)$/i.test(fileUrl)) type = "excel";

    setFileType(type);
    setPreviewData({ title: fileName, file: fileUrl });

    if (type === "excel") {
      try {
        const res = await fetch(`${process.env.PUBLIC_URL}${cdnUrl(fileUrl)}`);
        const arrayBuffer = await res.arrayBuffer();
        const data = new Uint8Array(arrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const jsonData: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1 });
        setExcelData(jsonData);
      } catch (err) {
        console.error("Gagal membaca file Excel:", err);
        setExcelData([]);
      }
    }

    setShowModal(true);
  };

  const handleBack = () => {
    setCurrentFolder((prev) => {
      if (prev === "soe") return "soe";
      return prev.split("/").slice(0, -1).join("/");
    });
  };

  useEffect(() => {
    const source = { token: "" }; // dummy cancel token
    fetchFiles(source, currentFolder);
  }, [path, modules, currentFolder]);

  // Group files by year and month
  const filesByYearMonth: Record<string, Record<string, any[]>> = {};
  files
    .filter((f) => f.type !== "folder")
    .forEach((file) => {
      const date = new Date(file.created_at);
      const year = date.getFullYear();
      const month = date.toLocaleString("id-ID", { month: "long" });
      if (!filesByYearMonth[year]) filesByYearMonth[year] = {};
      if (!filesByYearMonth[year][month]) filesByYearMonth[year][month] = [];
      filesByYearMonth[year][month].push(file);
    });

  const toggleYear = (year: string) => {
    setOpenYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const toggleMonth = (year: string, month: string) => {
    setOpenMonths((prev) => ({
      ...prev,
      [year]: { ...(prev[year] || {}), [month]: !((prev[year] || {})[month]) },
    }));
  };

  // Download ZIP per bulan

const handleDownloadMonthZip = async (files: any[], year: string, month: string) => {
  setZipLoading(true);
  const zip = new JSZip();
  const folder = zip.folder(`${year}-${month}`);

  for (const file of files) {
    try {
      const res = await fetch(`${process.env.PUBLIC_URL}${cdnUrl(file.url)}`);
      const blob = await res.blob();
      folder?.file(file.description, blob);
    } catch (err) {
      console.error("Gagal ambil file", file.description, err);
    }
  }

  const content = await zip.generateAsync({ type: "blob" });
  saveAs(content, `${year}-${month}.zip`);
  setZipLoading(false);
};

  return (
    
    <div>
         <TopBarLoader isLoading={zipLoading} position="inline" />
      <label className="fw-bold mb-2 d-block">{fieldName}</label>

      <div className="mb-3">
        
        {currentFolder !== "soe" && (
          <Button size="sm" variant="outline-secondary" onClick={handleBack}>
            ⬅ Kembali
          </Button>
        )}
      </div>

      {loading && <Spinner animation="border" size="sm" />}
      {!loading && files.length === 0 && <div className="text-muted">Tidak ada file</div>}

      <div className="flex-fill p-2">
        {Object.keys(filesByYearMonth)
          .sort((a, b) => Number(b) - Number(a))
          .map((year) => (
            <div key={year} className="mb-3">
              <Button
                variant="light"
                className="w-100 text-start fw-bold"
                onClick={() => toggleYear(year)}
              >
                {year} {openYears[year] ? "▲" : "▼"}
              </Button>

              <Collapse in={!!openYears[year]}>
                <div className="mt-2 ps-3">
                  {Object.keys(filesByYearMonth[year])
                    .sort(
                      (a, b) =>
                        new Date(`${b} 1, ${year}`).getMonth() -
                        new Date(`${a} 1, ${year}`).getMonth()
                    )
                    .map((month) => (
                      <div key={month} className="mb-2">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <Button
                            variant="light"
                            className="w-100 text-start"
                            onClick={() => toggleMonth(year, month)}
                          >
                            {month} {openMonths[year]?.[month] ? "▲" : "▼"}
                          </Button>
                          <Button
                            size="sm"
                            variant="warning"
                            onClick={() =>
                              handleDownloadMonthZip(filesByYearMonth[year][month], year, month)
                            }
                          >
                            Download ZIP
                          </Button>
                        </div>

                        <Collapse in={!!openMonths[year]?.[month]}>
                          <div className="mt-2 ps-3">
                            <Table striped bordered hover size="sm" className="mb-0">
                              <thead>
                                <tr>
                                  <th style={{ width: "40px" }}>📄</th>
                                  <th>Nama File</th>
                                  <th style={{ width: "180px" }}>Aksi</th>
                                </tr>
                              </thead>
                              <tbody>
                                {filesByYearMonth[year][month].map((file, idx) => (
                                  <tr key={idx}>
                                    <td>📄</td>
                                    <td>{file.description}</td>
                                    <td>
                                      <div className="d-flex gap-2">
                                        <Button
                                          size="sm"
                                          variant="outline-primary"
                                          onClick={() =>
                                            handlePreview(file.description, file.url)
                                          }
                                        >
                                          Preview
                                        </Button>
                                      <Button
                                        size="sm"
                                        variant="success"
                                        onClick={() => handleDownload(file.url, file.description)}
                                      >
                                        Download
                                      </Button>

                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </Table>
                          </div>
                        </Collapse>
                      </div>
                    ))}
                </div>
              </Collapse>
            </div>
          ))}
      </div>

      {/* Modal Preview */}
      <Modal centered scrollable show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Lampiran {previewData?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {fileType === "pdf" && (
            <iframe width="100%" height="460" src={cdnUrl(previewData?.file || "")} />
          )}
          {fileType === "image" && (
            <img src={cdnUrl(previewData?.file || "")} className="img-fluid" />
          )}
          {fileType === "excel" && excelData.length > 0 && (
            <div style={{ overflowX: "auto", maxHeight: "400px" }}>
              <table className="table table-bordered table-sm mb-0">
                <tbody>
                  {excelData.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell: any, cellIndex: number) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
     {fileType === "excel" && excelData.length === 0 && (
          <div className="text-center">
            <strong>File Excel kosong atau gagal dibaca</strong>
            <div>
              <span
                className="pointer text-primary"
                onClick={() =>
                  previewData?.file &&
                  handleDownload(previewData.file, previewData?.title || "file.xlsx")
                }
              >
                <u>Download File</u>
              </span>
            </div>
          </div>
        )}

          {fileType === "other" && (
            <div className="text-center text-muted">Tidak ada preview tersedia</div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default InputDownloadNew;
