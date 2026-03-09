import React, { useState, useEffect } from "react";
import { Form, Modal, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { postByPath } from "@app/services/main.service";
// import { API_PATH } from "@app/services/_path.service";
import Button from "@app/components/Button/Button";
import RequiredInfo from "@app/components/Info/RequiredInfo";
import axios from "axios";
import { addNotification } from "@app/store/notification/notification.action";
import { notificationTemplate } from "@app/helper/notificationTemplate";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
import { generatingData } from "@app/store/reducers/app";

function AsetUpload({ handleClose }: any) {
  const { currentUser } = useSelector((state: any) => state.auth);
  const source = axios.CancelToken.source();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>(null);

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    id_ref_aset_group: Yup.mixed().required("Wajib dipilih"),
    id_ref_aset_kategori: Yup.mixed().required("Wajib dipilih"),
    file: Yup.mixed().required("Wajib diisi"),
  });

  const [formModel] = useState<any>({ status: "1" });
  const { register, handleSubmit, setValue, control, formState } = useForm<any>(
    {
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    }
  );
  const { errors }: any = formState || {};
  const watchGroup = useWatch({ control, name: "id_ref_aset_group" });
  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    setData(null);
    const formData = new FormData();
    formData.append("file", data.file[0]);
    formData.append("id_ref_aset_group", data.id_ref_aset_group);
    formData.append("id_ref_aset_kategori", data.id_ref_aset_kategori);
    formData.append("id_user_entri", currentUser.id_user);

    upsertData(formData);
  };

  useEffect(() => {
    setValue("id_ref_aset_kategori", null);
    dispatch(generatingData(null));
  }, [watchGroup]);

  /** PUT / UPDATE DATA REQUEST */
  const upsertData = async (formData: any) => {
    setLoading(true);
    let path = `master/eam/aset/upload-excel`;
    try {
      const request = await postByPath(path, formData, source.token);
      const { results }: any = request;
      setData(results);
      setLoading(false);
      dispatchNotification(`Success import data excel Aset`, "success");
      handleClose();
    } catch (err: any) {
      setLoading(false);
      setData(null);
      dispatchNotification(
        `Failed import data excel Aset: ${
          err?.response?.data?.results
            ? err?.response?.data?.results
            : err.response?.data?.message
        }`,
        "danger"
      );
    }
  };

  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = "", type: string = "") => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  useEffect(() => {
    return () => {
      source.cancel("Request Canceled");
    };
  }, []);

  /** RENDER TABLE */
  const renderTable = (rows: any[]) => {
    if (!rows || rows.length === 0) return <p>No data available.</p>;

    return (
      <table className="table table-bordered">
        <thead>
          <tr>
            {data.header.map((headerItem: string, index: number) => (
              <th key={index}>{headerItem}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row: any, index: number) => (
            <tr key={index}>
              {Object.values(row).map((value: any, i: number) => (
                <td key={i}>{value === "None" ? null : value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  const renderDetails = () => {
    if (!data) return <p>No data available.</p>;

    return (
      <div>
        <h5>Import data result</h5>

        {/* Berhasil Diupdate */}
        <details>
          <summary>
            Berhasil Diupdate: {data.berhasil_diupdate.length} rows
          </summary>
          {renderTable(data.berhasil_diupdate)}
        </details>

        {/* Gagal Diupdate */}
        <details>
          <summary>Gagal Diupdate: {data.gagal_diupdate.length} rows</summary>
          {renderTable(data.gagal_diupdate)}
        </details>

        {/* Tidak Diupdate */}
        <details>
          <summary>Tidak Diupdate: {data.tidak_diupdate.length} rows</summary>
          {renderTable(data.tidak_diupdate)}
        </details>
      </div>
    );
  };

  return (
    <>
      <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
        <TopBarLoader isLoading={loading} />
        <Modal.Body>
          <Row>
            <Form.Group className="mb-3">
              <Form.Label>Group</Form.Label>
              <SelectAsyncDynamic
                fieldName="id_ref_aset_group"
                pathServiceName="master.eam.eam_ref_aset_group"
                labelField="nama"
                valueField="id_ref_aset_group"
                placeholder="SEMUA"
                isClearable={true}
                errors={errors}
                control={control}
                queryParams={{
                  page: -1,
                  limit: -1,
                  sort_by: "nama",
                  id_pusat: currentUser?.lokasi_unit?.id_pusat,
                  id_regional: currentUser?.lokasi_unit?.id_regional,
                  id_pemilik: currentUser?.lokasi_unit?.id_pemilik,
                  id_pengelola: currentUser?.lokasi_unit?.id_pengelola,
                  id_sub_pengelola: currentUser?.lokasi_unit?.id_sub_pengelola,
                }}
              />
              <Form.Control.Feedback type="invalid">
                {errors?.id_ref_aset_group?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Kategori</Form.Label>

              <SelectAsyncDynamic
                fieldName="id_ref_aset_kategori"
                pathServiceName="master.eam.eam_ref_aset_kategori"
                labelField="nama"
                valueField="id_ref_aset_kategori"
                placeholder="SEMUA"
                isClearable={true}
                errors={errors}
                control={control}
                isDisabled={!watchGroup}
                watchParent={watchGroup}
                queryParams={{
                  page: -1,
                  limit: -1,
                  sort_by: "nama",
                  id_ref_aset_group: watchGroup,
                  id_pusat: currentUser?.lokasi_unit?.id_pusat,
                  id_regional: currentUser?.lokasi_unit?.id_regional,
                  id_pemilik: currentUser?.lokasi_unit?.id_pemilik,
                  id_pengelola: currentUser?.lokasi_unit?.id_pengelola,
                  id_sub_pengelola: currentUser?.lokasi_unit?.id_sub_pengelola,
                }}
              />
              <Form.Control.Feedback type="invalid">
                {errors?.id_ref_aset_kategori?.message}
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>
                Upload File
                <RequiredInfo />
              </Form.Label>
              <Form.Control
                isInvalid={errors?.file as boolean | undefined}
                type="file"
                accept=".xlsx, .xls"
                {...register("file")}
              />
              <Form.Control.Feedback type="invalid">
                {errors?.file?.message}
              </Form.Control.Feedback>
              <i className="mt-4">Upload file harus .xlsx</i>
            </Form.Group>
          </Row>

          {loading && (
            <code>
              <center>
                <strong>
                  Proses import sedang berlangsung. jangan menutup jendela atau
                  keluar dari halaman ini samapai proses selesai!...
                </strong>
              </center>
            </code>
          )}

          {data && <div className="mt-2">{renderDetails()}</div>}
        </Modal.Body>

        <Modal.Footer>
          <div className="d-flex gap-2">
            <Button type="button" variant={"page"} onClick={handleClose}>
              Close
            </Button>

            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              isLoading={loading}
            >
              Proses
            </Button>
          </div>
        </Modal.Footer>
      </Form>
    </>
  );
}

export default AsetUpload;
