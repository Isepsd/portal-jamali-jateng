import React, { FC, useEffect, useState, useRef } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import fileDownload from "js-file-download";
import { Card, FormControl, InputGroup } from "react-bootstrap";
import { Button } from "@app/components";
import ReactTable from "@app/components/ReactTable";
import Pagination from "@app/components/Pagination/Pagination";
import { addNotification } from "@app/store/notification/notification.action";
import { notificationTemplate } from "@app/helper/notificationTemplate";
import TopBarLoader from "@app/components/Loader/TopBarLoader";

import {
  managementUploadFile,
  getUploadTemp,
  deleteUploadTemp,
  uploadExcelTemp,
  uploadFileExcelTemp,
} from "@app/services/management-upload.service";
// import { head } from 'lodash';
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import {
  GARDU_DISTRIBUSI,
  GARDU_DISTRIBUSI_COLUMNS,
  GARDU_HUBUNG,
  GARDU_INDUK,
  PEMBANGKIT_COLUMNS,
  PENYULANG,
  SECTION,
  SEGMENT,
  TRAFO_GI,
  UNIT_PEMBANGKIT,
  ZONE,
  PENGAMANAN_SUTM,
} from "@app/configs/react-table/master-jaringan-management.columns.config";
import BadgeStatus from "@app/components/Status/BadgeStatus";
import moment from "moment";

type Props = {
  name: string;
  idRefJenisLokasi: number;
  nameRefJenisLokasi: string;
};

const FormUpload: FC<Props> = ({
  name,
  idRefJenisLokasi,
  nameRefJenisLokasi,
}) => {
  const dispatch = useDispatch();
  const source = axios.CancelToken.source();
  const { currentUser } = useSelector((state: any) => state.auth);
  const [roleActions, setRoleActions] = useState<any>({});
  const refUploadFile = useRef<any>();
  const [loadingUpload, setLoadingUpload] = useState<boolean>(false);
  const [loadingExcelTemp, setLoadingExcelTemp] = useState<boolean>(false);
  const [loadingDownloadExcel, setLoadingDownloadExcel] =
    useState<boolean>(false);
  const [loadingDownloadTemplate, setLoadingDownloadTemplate] =
    useState<boolean>(false);
  const [loadingSubmit, setLoadingSubmit] = useState<boolean>(false);
  const [loadingDelete, setLoadingDelete] = useState<boolean>(false);
  const [dataExcel, setDataExcel] = useState<any>([]);
  const [columns, setColumns] = useState<any>();
  const [pagination, setPagination] = useState({
    perPage: 10,
    offset: 0,
    currentPage: 0,
    pageCount: 0,
    totalData: 0,
    marginPagesDisplayed: 2,
    pageRangeDisplayed: 7,
  });

  /** DYNAMIC EXPORT DATA */
  const downloadXlsx = async (type = "download-template") => {
    const path = `master/management-upload/${nameRefJenisLokasi}/${type}`;
    if (type == "download-template") {
      setLoadingDownloadTemplate(true);
    } else {
      setLoadingDownloadExcel(true);
    }
    try {
      let req: any = await managementUploadFile(path, source.token);
      const dataBlob = req?.data;
      const headers = req?.headers;
      let content: string = headers["content-disposition"];
      const filename = content
        .replace("attachment; filename=", "")
        .replaceAll('"', "");
      fileDownload(
        dataBlob,
        `${filename.replace(".xlsx", "")}_${moment().format(
          "YYYYMMDDHHmmss"
        )}.xlsx`
      );
      if (type == "download-template") {
        setLoadingDownloadTemplate(false);
      } else {
        setLoadingDownloadExcel(false);
      }
    } catch (err: any) {
      if (type == "download-template") {
        setLoadingDownloadTemplate(false);
      } else {
        setLoadingDownloadExcel(false);
      }
    }
  };

  const uploadExcel = async (file: any) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    setLoadingUpload(true);
    try {
      const path = `master/management-upload/${nameRefJenisLokasi}/upload-excel-temporary`;
      const formData = new FormData();
      formData.append("file", file);
      formData.append("id_user", currentUser.id_user);

      await uploadFileExcelTemp(path, formData, source.token);
      setLoadingUpload(false);
      dispatchNotification(`Sukses upload ${nameRefJenisLokasi}`, "success");
      getExcelTemp();
    } catch (err: any) {
      setLoadingUpload(false);
      dispatchNotification(
        `Terjadi Kesalahan : ${err?.response?.data?.message}`,
        "danger"
      );
    }
  };

  const getExcelTemp = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    setLoadingExcelTemp(true);
    try {
      const params = {
        id_ref_jenis_lokasi: idRefJenisLokasi,
        id_user_entri: currentUser.id_user,
        page: pagination.currentPage + 1,
        limit: pagination.perPage,
      };

      const req: any = await getUploadTemp(params, source.token);
      const { results, total } = req;
      let dataRes: any = [];
      // const dataRes = results.map((d: any) => {
      //   d.parent_lokasi = d?.parent_lokasi?.nama_lokasi || ''
      //   d.penyulang = d?.penyulang?.nama_lokasi || ''
      //   d.section = d?.section?.nama_lokasi || ''
      //   d.segment = d?.segment?.nama_lokai || ''
      //   d.uid = d?.uid?.nama_lokasi || ''
      //   d.ulp = d?.ulp?.nama_lokasi || ''
      //   d.up3_1 = d?.up3_1?.nama_lokasi || ''
      //   d.up3_2 = d?.up3_1?.nama_lokasi || ''
      //   d.zone = d?.zone?.nama_lokasi || ''
      //   d.ref_jenis_lokasi = d?.ref_jenis_lokasi?.nama_jenis_lokasi || ''
      //   return d;
      // });
      results.map((item: any,index:number) => {
        dataRes.push({
          number: pagination.offset + index + 1, // Gunakan index + offset
          id: item?.id,
          event_upload: item?.event_upload,
          validasi: item?.validasi,
          id_ref_lokasi: item?.id_ref_lokasi,
          nama_lokasi: item?.nama_lokasi,
          kode_lokasi: item?.kode_lokasi,
  
          id_parent_lokasi: item?.id_parent_lokasi,
          id_ref_jenis_lokasi: item?.id_ref_jenis_lokasi,
          id_uid: item?.id_uid,
          id_up2b: item?.id_up2b,
          id_up2d: item?.id_up2d,
          id_up3b: item?.id_up3b,
          id_up3_1: item?.id_up3_1,
          id_up3_2: item?.id_up3_2,
          id_ulp_1: item?.id_ulp_1,
          id_ulp_2: item?.id_ulp_2,
          id_upt: item?.id_upt,
          id_ultg: item?.id_ultg,
          sub_sistem: item?.sub_sistem,
          id_unit_pembangkit: item?.id_unit_pembangkit,
          id_pembangkit: item?.id_pembangkit,
          id_ref_jenis_pembangkit: item?.id_ref_jenis_pembangkit,
          id_gardu_induk: item?.id_gardu_induk,
          id_trafo_gi: item?.id_trafo_gi,
          id_penyulang: item?.id_penyulang,
          id_gardu_hubung: item?.id_gardu_hubung,
          id_zone: item?.id_zone,
          id_section: item?.id_section,
          id_segment: item?.id_segment,
          id_gardu_distribusi: item?.id_gardu_distribusi,
          id_trafo_gd: item?.id_trafo_gd,
  
          parent_lokasi: item?.parent_lokasi?.nama_lokasi,
          ref_jenis_lokasi: item?.ref_jenis_lokasi?.nama_jenis_lokasi,
          unit_induk: item?.uid?.nama_lokasi,
          up2b: item?.up2b?.nama_lokasi,
          up2d: item?.up2d?.nama_lokasi,
          up3b: item?.up3b?.nama_lokasi,
          up3_1: item?.up3_1?.nama_lokasi,
          up3_2: item?.up3_2?.nama_lokasi,
          ulp_1: item?.ulp_1?.nama_lokasi,
          ulp_2: item?.ulp_2?.nama_lokasi,
          upt: item?.upt?.nama_lokasi,
          ultg: item?.ultg?.nama_lokasi,
          subsistem: item?.subsistem?.nama_lokasi,
          unit_pembangkit: item?.unit_pembangkit?.nama_lokasi,
          pembangkit: item?.pembangkit?.nama_lokasi,
          ref_jenis_pembangkit: item?.ref_jenis_pembangkit?.nama,
          gardu_induk: item?.gardu_induk?.nama_lokasi,
          trafo_gi: item?.trafo_gi?.nama_lokasi,
          penyulang: item?.penyulang?.nama_lokasi,
          gardu_hubung: item?.gardu_hubung?.nama_lokasi,
          zone: item?.zone?.nama_lokasi,
          section: item?.section?.nama_lokasi,
          segment: item?.segment?.nama_lokasi,
          gardu_distribusi: item?.gardu_distribusi?.nama_lokasi,
          trafo_gd: item?.trafo_gd?.nama_lokasi,
  
          id_ref_province: item?.id_ref_province,
          id_ref_regency: item?.id_ref_regency,
          id_ref_district: item?.id_ref_district,
          id_user_entri: item?.id_user_entri,
          id_user_update: item?.id_user_update,
          tgl_entri: item?.tgl_entri,
          tgl_update: item?.tgl_update,
          status_listrik: <BadgeStatus status={item?.status_listrik}></BadgeStatus>,
          tree_jaringan: (
                     <BadgeStatus status={item?.tree_jaringan}></BadgeStatus>
                   ),
          fungsi_lokasi: item?.fungsi_lokasi,
          no_tiang: item?.no_tiang,
          zona: item?.zona,
          alamat: item?.alamat,
          coverage: item?.coverage,
          kva: item?.kva,
          phase: item?.phase,
          lat: item?.lat,
          lon: item?.lon,
       
          status_penyulang: <BadgeStatus status={item?.status_penyulang}></BadgeStatus>,
          no_urut: item?.no_urut,
          fungsi_scada: item?.fungsi_scada,
          kapasitas: item?.kapasitas,
          pemilik: item?.pemilik,
       
          status_trafo: <BadgeStatus status={item?.status_trafo}></BadgeStatus>,
          ratio_ct: item?.ratio_ct,
          ratio_vt: item?.ratio_vt,
          fk_meter_pembanding: item?.fk_meter_pembanding,
          primer_tegangan_max: item?.primer_tegangan_max,
          primer_tegangan_min: item?.primer_tegangan_min,
          sekunder_tegangan_min: item?.sekunder_tegangan_min,
          sekunder_tegangan_max: item?.sekunder_tegangan_max,
          jenis_layanan: item?.jenis_layanan,
          jenis_gi: item?.jenis_gi,
          jenis_peralatan: item?.jenis_peralatan,
          jenis_gardu: item?.jenis_gardu,
          jenis_jaringan: item?.jenis_jaringan,
          jenis_trafo: item?.jenis_trafo,
          sinkron_data: item?.sinkron_data,
          path1: item?.path1,
          path2: item?.path2,
          path3: item?.path3,
          id_i: item?.id_i,
          id_v: item?.id_v,
          id_p: item?.id_p,
          id_amr: item?.id_amr,
          id_portal_ext: item?.id_portal_ext,
          url_webservice: item?.url_webservice,
  
           rekon_beban: (
                      <BadgeStatus
                        status={item?.rekon_beban}
                        trueMsg="IYA"
                        falseMsg="TIDAK"
                      ></BadgeStatus>
                    ),
          i_max: item?.i_max,
          faktor_meter: item?.faktor_meter,
          faktor_kali: item?.faktor_kali,
          dcc: item?.dcc,
          def_pengukuran_teg_primer: item?.def_pengukuran_teg_primer,
          def_pengukuran_teg_sekunder: item?.def_pengukuran_teg_sekunder,
          def_nilai_cosq: item?.def_nilai_cosq,
          ufr: item?.ufr,
          jumlah_jurusan: item?.jumlah_jurusan,
          jumlah_pelanggan: item?.jumlah_pelanggan,
          pelanggan_tm: item?.pelanggan_tm,
          pelanggan_vip: item?.pelanggan_vip,
          panjang_jaringan: item?.panjang_jaringan,
          id_ref_fungsi_lokasi: item?.id_ref_fungsi_lokasi,
          nama_eam: item?.nama_eam,
        });
      });
      setPagination((prevState) => ({
        ...prevState,
        pageCount: Math.ceil(total / pagination?.perPage),
        totalData: total,
      }));
      setDataExcel(dataRes || []);
      setLoadingExcelTemp(false);
    } catch (err: any) {
      setLoadingExcelTemp(false);
    }
  };

  /** DELETE HANDLING */
  const deleteData = async () => {
    setLoadingDelete(true);

    try {
      const params = {
        id_ref_jenis_lokasi: idRefJenisLokasi,
        id_user_entri: currentUser.id_user,
      };
      await deleteUploadTemp(params, currentUser.id_user, source.token);
      setLoadingDelete(false);
      dispatchNotification(`Sukses undo ${nameRefJenisLokasi}`, "success");
      getExcelTemp();
    } catch (err: any) {
      setLoadingDelete(false);
      dispatchNotification(`Gagal undo ${nameRefJenisLokasi}`, "danger");
    }
  };

  /** UPLOAD SEKARANG HANDLING */
  const submitData = async () => {
    setLoadingSubmit(true);

    try {
      const params = {
        id_ref_jenis_lokasi: idRefJenisLokasi,
        id_user_entri: currentUser.id_user,
      };
      await uploadExcelTemp(params, source.token);
      setLoadingSubmit(false);
      dispatchNotification(`Sukses submit ${nameRefJenisLokasi}`, "success");
      getExcelTemp();
    } catch (err: any) {
      setLoadingSubmit(false);
      const errorMessage = err?.response?.data?.message;
      const formattedErrorMessage = Array.isArray(errorMessage)
        ? errorMessage.join("\n")
        : errorMessage;
      const finalErrorMessage = formattedErrorMessage.replace(/\[|\]|'/g, "");
      dispatchNotification(
        `Terjadi Kesalahan:\n${finalErrorMessage}`,
        "danger"
      );
      // dispatchNotification(`Terjadi Kesalahan : ${err?.response?.data?.message}`, 'danger');
      // dispatchNotification(`Gagal submit ${nameRefJenisLokasi}`, 'danger');
      getExcelTemp();
    }
  };

  const onChangeFile = (event: any) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      uploadExcel(file);
    }
  };

  /**
   * ! Pagination
   * @param e
   */
  const handlePaginationClick = (e: any) => {
    const selectedPage = e.selected;
    const offset = selectedPage * pagination.perPage;

    setPagination((prevState) => ({
      ...prevState,
      offset: offset,
      currentPage: selectedPage,
    }));
  };

  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = "", type: string = "") => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  useEffect(() => {
    let roleAccess = ROLE_ACCESS("management-upload");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      input: ROLE_ACTION(roleAccess, "input"),
      upload: ROLE_ACTION(roleAccess, "upload"),
      undo: ROLE_ACTION(roleAccess, "undo"),
    };
    setRoleActions(roleAct);
  }, []);

  const getColumns = (nameRefJenisLokasi: any) => {
    let column: any = [];
    switch (nameRefJenisLokasi) {
      case "unit-pembangkit":
        column = UNIT_PEMBANGKIT();
        break;
      case "pembangkit":
        column = PEMBANGKIT_COLUMNS();
        break;
      case "gardu-induk":
        column = GARDU_INDUK();
        break;
      case "trafo-gi":
        column = TRAFO_GI();
        break;
      case "penyulang":
        column = PENYULANG();
        break;
      case "zona":
        column = ZONE();
        break;
      case "section":
        column = SECTION();
        break;
      case "penyulang":
        column = PENYULANG();
        break;
      case "segment":
        column = SEGMENT();
        break;
      case "gardu-distribusi":
        column = GARDU_DISTRIBUSI();
        break;
      case "trafo-gardu-distribusi":
        column = GARDU_DISTRIBUSI_COLUMNS();
        break;
      case "gardu-hubung":
        column = GARDU_HUBUNG();
        break;
      case "keypoint":
        column = PENGAMANAN_SUTM();
        break;
    }
    column = [
      ...column,
      {
        Header: "Event Upload",
        accessor: "event_upload",
        minWidth: "150px",
        show: true,
        disableFilters: true,
      },
    ];
    setColumns(column);
  };

  useEffect(() => {
    getColumns(nameRefJenisLokasi);
  }, [nameRefJenisLokasi]);
  useEffect(() => {
    getExcelTemp();
    return () => {
      source.cancel("Request Canceled");
    };
  }, [columns]);
  useEffect(() => {
    getExcelTemp();
  }, [pagination.currentPage]); // Jalankan ulang saat currentPage berubah
  
  return (
    <>
      <TopBarLoader isLoading={loadingExcelTemp} />
      <Card className="mb-3">
        <Card.Header as="h5">{name}</Card.Header>
        <Card.Body>
          <div className="d-flex justify-content-between">
            <Button
              onClick={() => refUploadFile.current.click()}
              variant="info"
              className="me-1"
              isLoading={loadingUpload}
              disabled={!roleActions?.upload}
            >
              <i className="fa fa-upload me-2"></i>Upload Excel
            </Button>
            <input
              ref={refUploadFile}
              type="file"
              accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
              onChange={onChangeFile}
              hidden
            />
            <Button
              onClick={() => downloadXlsx("download-excel")}
              variant="success"
              isLoading={loadingDownloadExcel}
              className="me-1"
            >
              <i className="fa fa-download me-1"></i>Download Excel
            </Button>
            <Button
              onClick={() => downloadXlsx("download-template")}
              variant="primary"
              isLoading={loadingDownloadTemplate}
              className="me-1"
            >
              <i className="fa fa-file-arrow-down me-1"></i>Download Template
            </Button>
            <Button
              onClick={deleteData}
              isLoading={loadingDelete}
              disabled={pagination.totalData == 0 || !roleActions?.undo}
              variant="danger"
              className="me-1"
            >
              <i className="fa fa-undo me-1"></i>Undo Upload
            </Button>
            <div className="me-1">
              <InputGroup>
                <InputGroup.Text id="basic-addon1">Jumlah Data</InputGroup.Text>
                <FormControl
                  value={pagination.totalData}
                  placeholder="0"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  disabled={true}
                  style={{ width: "80px" }}
                />
              </InputGroup>
            </div>
            <Button
              onClick={submitData}
              disabled={pagination.totalData == 0 || !roleActions?.input}
              isLoading={loadingSubmit}
              variant="warning"
              className="me-1"
            >
              <i className="fa fa-save me-2"></i>Input Sekarang
            </Button>
          </div>
          {columns && dataExcel?.length > 0 && (
            <>
              <hr />
              <ReactTable
                columns={columns}
                data={dataExcel || []}
                // columnFilters={true}
                containerClass="my-3 table table-responsive"
              />
              <Pagination
                pagination={pagination}
                handlePaginationClick={handlePaginationClick}
                isOptionsPerPage={false}
              />
            </>
          )}
        </Card.Body>
      </Card>
    </>
  );
};

export default FormUpload;
