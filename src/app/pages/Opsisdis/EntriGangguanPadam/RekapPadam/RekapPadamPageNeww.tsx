import React, { useState, useEffect, FC,useRef } from "react";
import { Button, Modal,Form, Dropdown } from "react-bootstrap";
import Button2 from '@app/components/Button/Button';
import RequiredInfo from '@app/components/Info/RequiredInfo';
/** CONFIG */
import { GANGGUAN_REKAP_PADAM_NEW } from "@app/configs/react-table/master-fasop.columns.config";
/** COMPONENTS */
import TableDataSubrow from "@app/modules/Table/TableDataSubrow";
import TableDataListAction from "@app/modules/Table/TableDataListAction";
import ModalFormWO from "@app/components/Modals/ModalFormWO";
import UploadFormPage from "./UploadFormPage";
import DynamicDropdown from '@app/components/DynamicDropdown/DynamicDropDownListWithCheckbox';

/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
import { useSelector } from "react-redux";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { Kirim_wa_field } from '@app/interface/master-data/fasop-whatsapp-kirim-wa';

import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import { useLocation, useNavigate } from "react-router-dom";
import Filter from "./UpdateFilter";
import { Badge } from "react-bootstrap";

import moment from "moment";
import { cdnUrl } from "@app/helper/cdn.helper";
import FormData from '@app/modules/Form/FormData';
export default function FasPointAnalogDigitalPage() {
  const { closeModal } = useSelector((state: any) => state.ui);
  
  const [formModel] = useState<any>({});
  const validationSchema = Yup.object().shape({
          id_wa_kontak: Yup.array().min(1, 'Data tidak valid').required('This field is required'),
          // msg: Yup.string().required('Please Input Message'),
      });
  const {
          // register,
          handleSubmit,
          setValue,
          setError,
          control,
          formState,
      } = useForm({
          resolver: yupResolver(validationSchema),
          defaultValues: formModel,
      });
      const { errors }: any = formState || {};
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");
  const [RowExpand, setRowExpand] = useState<string[]>([]);
  const handleExpandRow = (id: string) => {
    setRowExpand((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  const dropdownRef = useRef<any>(null);
  const [columns, setColumns] = useState<any>(GANGGUAN_REKAP_PADAM_NEW());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});

  const [loading] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate();

  const [modalPosting, setModalPosting] = useState<any>({
    approved: false,
    size: "s",
    title: `Upload Foto`,
  });

  const buildTreeDataWithSubrows = (tree: any) => {
    return tree
      ? tree.map((item: any) => {
          interface ExpandableTextCellProps {
            value: string;
            limit?: number;
          }
          const ExpandableTextCell: FC<ExpandableTextCellProps> = ({
            value,
            limit = 20,
          }) => {
            const [expanded, setExpanded] = useState(false);

            if (!value) return null;

            const isLong = value.length > limit;
            const displayText =
              !expanded && isLong ? value.slice(0, limit) + "..." : value;

            return (
              <div>
                {displayText}
                {isLong && (
                  <button
                    onClick={() => setExpanded(!expanded)}
                    style={{
                      color: "blue",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      marginLeft: "5px",
                      padding: 0,
                      fontSize: "0.85em",
                    }}
                  >
                    {expanded ? "See Less" : "See More"}
                  </button>
                )}
              </div>
            );
          };

          const row = {
            key: item?.key,
            action: (
              <div className="d-flex gap-2">
                {roleActions?.update && (
                  <button
                    className="btn btn-sm btn-primary"
                    title="ISI LOGSHEET"
                    onClick={() => handleEdit(item)}
                  >
                    <i className="fas fa-edit"></i>
                  </button>
                )}
                 <button
                  className="btn btn-sm"
                  // title={RowExpand.includes(item.id) ? 'Tutup Detail' : 'Lihat Detail'}
                  title="Lihat Penormalan"
                  style={{ backgroundColor: "#6c757d", color: "white" }}
                  onClick={() => handleExpandRow(item.id)}
                >
                  <i
                    className={`fas ${
                      RowExpand.includes(item.id)
                        ? "fa-chevron-down"
                        : "fas fa-arrows-v"
                    }`}
                  />
               
                </button>
                {roleActions?.update && (
                  <button
                    className="btn btn-sm"
                    title="Upload"
                    style={{ backgroundColor: "#6c757d", color: "white" }}
                    onClick={() => handlePosting(item)}
                  >
                    <i className="fas fa-upload"></i>
                  </button>
                )}
                <button
                  className="btn btn-sm"
                  title="Lihat Eviden"
                  style={{
                    backgroundColor: item?.foto ? "green" : "#6c757d", // hijau kalau ada foto, abu kalau tidak
                    color: "white",
                  }}
                  onClick={() => handleView(item)}
                >
                  <i className="fa-solid fa-image"></i>
                </button>
               
                {/* <button
                    className="btn btn-sm"
                    title="Copy WA"
                    style={{ backgroundColor: "#6c757d", color: "white" }}
                    onClick={() => handleCopyWA(item)}
                  >
                    <i className="fa fa-comment"></i>
                  </button> */}
                {roleActions?.delete && (
                  <button
                    className="btn btn-sm btn-danger"
                    title="Delete"
                    onClick={() => handleDelete(item)}
                  >
                    <i className="fas fa-trash-alt"></i>
                  </button>
                )}
              </div>
            ),
            progres: (
              <Badge
                bg={item?.f_status_gangguan === "Normal" ? "success" : item?.f_status_gangguan === "Normal belum lengkap" ? "warning" : "danger"}
                className="text-white"
              >
                {item?.f_status_gangguan}
              </Badge>
            ),
            //NEW
            number: item.number,
            id: item.id_trans_anev_gangguan,
            date: moment(item.tanggal_padam).format("DD-MM-YYYY HH:mm:ss"),
            penyulang_id: item.id_penyulang,
            up3: item?.nama_up3,
            penyulang: item?.nama_penyulang,
            ulp: item?.nama_ulp,
            penyebab_gangguan: item?.nama_penyebab,
            titik_gangguan: item?.titik_gangguan,
            zone: item?.zone,
            zona_next: item?.zona_next,
            proteksi_gangguan: item?.ket_lolos_proteksi,
            status:
              item?.status === 1
                ? "Kinerja"
                : item?.status === 0
                ? "Non Kinerja"
                : "",
            created_at: moment(item.created_at).format("DD-MM-YYYY"),
            f_padam_bulan: item?.f_padam_bulan,
            f_padam_tanggal: item?.f_padam_tanggal,
            f_trip_tanggal: item?.f_trip_tanggal,
            f_trip_jam: item?.f_trip_jam,
            f_nyala_tanggal: item?.f_nyala_tanggal,
            f_nyala_jam: item?.f_nyala_jam,
            f_durasi_rct_menit: item?.f_durasi_rct_menit,
            f_durasi_rct_detik: item?.f_durasi_rct_detik,
            f_kode_apkt: item?.kode_apkt,
            ket_penyebab_padam2: (
              <ExpandableTextCell value={item?.ket_penyebab_padam} />
            ),
            // status_gangguan_selesai_1: item?.status_gangguan_selesai === 1 ? "SUDAH" : "BELUM",
            status_gangguan_selesai_1:
              item?.status_gangguan_selesai === 1
                ? "SUDAH"
                : item?.status_gangguan_selesai === 0
                ? "BELUM"
                : "Status Belum Diupdate",
            // verifikasi_up3_1: item?.verifikasi_up3 === 1 ? "SESUAI" : "TIDAK SESUAI",
            verifikasi_up3_1:
              item?.verifikasi_up3 === 1
                ? "SESUAI"
                : item?.verifikasi_up3 === 0
                ? "TIDAK SESUAI"
                : "Belum Di Verifikasi",
            ...item,
          };

          return row;
        })
      : [];
  };
  const handleCloseModal = () => setShowModal(false);
  const handleRespDataApi = (data: any) => {
    const treeDataWithSubrows = buildTreeDataWithSubrows(data);
    setDataRows(treeDataWithSubrows);
  };

  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction("delete");
  };
  /** EDIT HANDLING */
  const handleEdit = (item: any) => {
    setDataSelected(item);
    setAction("edit");
  };
  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("entri_gangguan_padam");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      create: ROLE_ACTION(roleAccess, "create"),
      update: ROLE_ACTION(roleAccess, "update"),
      delete: ROLE_ACTION(roleAccess, "delete"),
    };
    setRoleActions(roleAct);
    if (!roleAct?.delete && !roleAct?.update) {
      cols = cols?.filter((item: any) => {
        return item?.accessor != "action";
      });
    }
    setDataColumns(cols);
  }, [columns]);

  /** HANDLE CLOSE MODAL */
  useEffect(() => {
    if (closeModal && action) {
      setAction(undefined);
    }
  }, [closeModal]);

  /** view HANDLING */

  const [jenisGID, setjenisGID] = useState<any>();
  const [tanggalPID, settanggalPID] = useState<any>();
  const [peralatan, setperalatan] = useState<any>();
  const [detailID, setdetailID] = useState<any>();

  const handlePosting = (item: any) => {
    setdetailID(item.id);
    setjenisGID(item.jenis_gangguan);
    settanggalPID(item.tanggal_padam);
    setperalatan(item.peralatan);
    setDataSelected(item);

    setModalPosting((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Add `id` parameter to URL
    const params = new URLSearchParams(location.search);
    params.set("id", item.id || "");
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  const [viewedImage, setViewedImage] = useState<string | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);

  const handleView = (item: any) => {
    if (item?.foto) {
      setViewedImage(item.foto);
      setShowImageModal(true); // tampilkan modal
    } else {
      alert("Gambar tidak tersedia.");
    }
  };


  const [dataParams, setDataParams] = useState<any>();
  const [dataSelected1, setDataSelected1] = useState<any>([]);
  const { currentUser } = useSelector((state: any) => state.auth);    
  

  const handleChecked = (selected: any) => {
    const selectedItems = selected.current || [];
    setDataSelected1(selectedItems);

    const ids = selectedItems.map((item: any) => item.id_wa_kontak);
    setValue('id_wa_kontak', ids); // Update RHF
  };

    const [loading1, setLoading] = useState<boolean>(false);
   const onSubmitForm = () => {
          const formattedData = dataSelected1.map((item: any) => ({
              id_user_created : currentUser.id_user,
              status : 1,
              status_sent : 0,
              date_send : moment().format('YYYY-MM-DD HH:mm:ss'),
              id_wa_kontak : item,
              msg : message
          }));
          const datas = { datas: formattedData };
          setDataParams(datas);
          clearDropdownSelection();
      };
  
      const clearDropdownSelection = () => {
          dropdownRef.current?.clearSelection();
      };  
  const handleClose = () => {
    // Close all modals

    setModalPosting((prevState: any) => ({
      ...prevState,
      show: false,
    }));

    // Remove the `id` parameter from the URL search parameters
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete("id");
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, "", newUrl);
  };

const handleAddClick = (type: string) => {
  if (type === "pmtgi") {
    navigate("/opsisdis/entri_gangguan_padam/rekap/addpmtgi");
  }

  if (type === "keypoint") {
    navigate("/opsisdis/entri_gangguan_padam/rekap/add20kv");
  }
};
  return (
    <>
      <TopBarLoader isLoading={loading} />
      
      <>
        <Filter />
        <TableDataListAction
          // add={roleActions?.create}
          add={false}
          columns={columns}
          setColumns={setColumns}
          filterLayout="card"
          title="Entri Gangguan"
          exporting={true}
        ></TableDataListAction>
          {roleActions?.create && (
          <Dropdown>
            <Dropdown.Toggle variant="primary">
              Tambah Data
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => handleAddClick("pmtgi")}>
                PMT GI
              </Dropdown.Item>

              <Dropdown.Item onClick={() => handleAddClick("keypoint")}>
                Keypoint 20 KV
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        )}
        <TableDataSubrow
          columnsConfig={dataColumns}
          respDataApi={handleRespDataApi}
          rowData={dataRows}
          path={API_PATH().opsisdis.rekap_padam.trans_gangguan_new}
          RowExpand={{ RowExpand }}
          // primaryKey={'id'}
          primaryKey={"id_trans_anev_gangguan"}
          action={action}
          handleExpandRow={handleExpandRow}
          filterParams={{
            sort_by: "-created_at",
            datum_after: moment()
              .subtract(1, "day")
              .format("YYYY-MM-DD 00:00:00"),
            datum_before: moment().add(2, "day").format("YYYY-MM-DD 23:59:00"),
          }}
          selected={dataSelected}
          // columnFilters={true}
          ids="ids"
          deleteConfirmation
          pagingPresistance={false}
        ></TableDataSubrow>

        <ModalFormWO modalProps={{ ...modalPosting, setShow: handleClose }}>
          
          <UploadFormPage
            handleClose={handleClose}
            // dataSelected={dataSelected}
            isAlreadyGangguanID={detailID}
            jenisGID={jenisGID}
            tanggalPID={tanggalPID}
            peralatan={peralatan}
          />
        </ModalFormWO>

        <Modal
          show={showImageModal}
          onHide={() => setShowImageModal(false)}
          size="lg"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Foto Eviden</Modal.Title>
          </Modal.Header>
          <Modal.Body className="text-center">
            {viewedImage ? (
              <img
                src={cdnUrl(viewedImage)}
                alt="Foto Item"
                style={{ maxWidth: "100%", maxHeight: "80vh" }}
              />
            ) : (
              <p>Gambar tidak ditemukan.</p>
            )}
          </Modal.Body>
        </Modal>
        
        <Modal show={showModal} onHide={handleCloseModal}>
        <FormData
          setError={setError}
          setValue={setValue}
          dataParams={dataParams}
          fields={Kirim_wa_field}
          path={API_PATH().master.fasop.whatsapp.kirim}
          onLoading={setLoading}
          onGetDataResult={setDataSelected1}
          redirectSubmitted={false}
        >
          <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
            
        <Modal.Header closeButton>
          <Modal.Title>Pesan</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group controlId="formMessage">
              <Form.Label>Pesan</Form.Label>
              <Form.Control
                as="textarea"
                rows={10}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                
              />
              <Form.Control.Feedback type='invalid'>
                  {errors?.msg?.message}
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group>
            <Form.Label>
                No Kontak <RequiredInfo />
            </Form.Label>
            <DynamicDropdown
                ref={dropdownRef} 
                pathServiceName='master.fasop.whatsapp.kontak'
                displayMember={'nama'}
                valueMember={'id_wa_kontak'}
                theme={'light'}
                checkboxes={true}
                filterable={false}
                placeHolder={'Silahkan Pilih Kontak'}
                width={'100%'}
                height={30}
                onSelected={handleChecked} 
                fieldName={'id_wa_kontak'} // Set the field name for validation
                errors={errors} 
                control={control}                         
            ></DynamicDropdown>
            <Form.Control.Feedback type='invalid'>
                {errors?.id_wa_kontak?.message}
            </Form.Control.Feedback>
        </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Form.Group>
          <Button2 type='submit' variant='primary' isLoading={loading1}>Simpan</Button2>
          <Button variant="secondary" onClick={handleCloseModal}>
            Tutup
          </Button>
          </Form.Group>
        </Modal.Footer>
        </Form>
        </FormData>
      </Modal>
      </>
    </>
  );
}
