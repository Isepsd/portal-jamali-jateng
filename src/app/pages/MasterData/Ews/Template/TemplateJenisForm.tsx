import { API_PATH } from "@app/services/_path.service";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Col, Form, Modal, Row } from "react-bootstrap";
import { Button, ButtonCancel } from "@app/components";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, useWatch } from "react-hook-form";
import FormData from "@app/modules/Form/FormDataWAGroup";
import * as Yup from "yup";

interface ITemplateJenisForm {
  modalDecline?: any;
  paramid?: any;
  filterLayout?: any;
}

export const IBlacklistFeild = {
  id_scd_ref_ews_template: null,
  nama: "",
  keterangan: "",
  point_type: "",
  no_urut: "",
  status: 1,
};

export default function TemplateJenisForm({
  modalDecline,
  paramid,
}: ITemplateJenisForm) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const { currentUser } = useSelector((state: any) => state.auth);

  const validationSchema = Yup.object().shape({
    nama: Yup.string().required("Nama Wajib diisi"),
    keterangan: Yup.string().nullable(),
    point_type: Yup.string().nullable(),
    no_urut: Yup.number().required("Urutan harus number"),
    status: Yup.number()
      .nullable()
      .transform((_, v) => (v == 1 ? 1 : 0)),
  });

  const [formModel] = useState<any>({});
  const { register, handleSubmit, setValue, setError, control, formState } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  const { errors }: any = formState || {};
  const watchStatus = useWatch({ control, name: "status" });

  const onSubmitForm = (data: any) => {
    (data.id_scd_ref_ews_jenis = paramid),
      (data.id_pusat = currentUser?.lokasi_unit?.id_pusat),
      (data.id_regional = currentUser?.lokasi_unit?.id_regional),
      (data.id_pemilik = currentUser?.lokasi_unit?.id_pemilik),
      (data.id_pengelola = currentUser?.lokasi_unit?.id_pengelola),
      (data.id_sub_pengelola = currentUser?.lokasi_unit?.id_sub_pengelola),
      setDataParams(data);
  };

  return (
    <>
      <Row className="animate__animated animate__fadeIn">
        <div className="col-md-12 p-4">
          <div className={`ms-md-0`}>
            <Row>
              <Col md={12}>
                <FormData
                  setError={setError}
                  setValue={setValue}
                  hideTitle={true}
                  dataParams={dataParams}
                  fields={IBlacklistFeild}
                  path={API_PATH().master.ews.scd_ref_ews_template}
                  onLoading={setLoading}
                >
                  <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
                    <Form.Group className="mb-3">
                      <Form.Label>Nama</Form.Label>
                      <Form.Control
                        {...register("nama")}
                        isInvalid={errors.nama}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors?.nama?.message}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Keterangan</Form.Label>
                      <Form.Control
                        {...register("keterangan")}
                        isInvalid={errors.keterangan}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors?.keterangan?.message}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Point Type</Form.Label>
                      <Form.Control
                        {...register("point_type")}
                        isInvalid={errors.point_type}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors?.point_type?.message}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>No Urut</Form.Label>
                      <Form.Control
                        {...register("no_urut")}
                        isInvalid={errors.no_urut}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors?.no_urut?.message}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Aktif</Form.Label>
                      <div className="ms-3 py-2">
                        <Form.Check
                          type="switch"
                          id="aktif"
                          {...register("status")}
                          label={watchStatus === false ? "Tidak" : "Ya"}
                        />
                      </div>
                    </Form.Group>
                    <Modal.Footer>
                      <div className="d-flex gap-2">
                        <ButtonCancel
                          type="modal"
                          //   ids="id_detail"
                          onClick={modalDecline}
                        />
                        <Button
                          type="submit"
                          variant="primary"
                          isLoading={loading}
                        >
                          {" "}
                          Simpan{" "}
                        </Button>
                      </div>
                    </Modal.Footer>
                  </Form>
                </FormData>
              </Col>
            </Row>
          </div>
        </div>
      </Row>
    </>
  );
}
