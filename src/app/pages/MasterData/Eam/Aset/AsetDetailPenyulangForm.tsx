import { API_PATH } from "@app/services/_path.service";
import React, { useState } from "react";
// import { useSelector } from "react-redux";
import { Col, Form, Modal, Row } from "react-bootstrap";
import { Button, ButtonCancel } from "@app/components";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
// import FormData from "@app/modules/Form/FormDataWAGroup";
import FormData from "@app/modules/Form/FormData";
import * as Yup from "yup";
// import { useNavigate } from "react-router-dom";

interface IAsetKategoriExtAtrForm {
  modalDecline?: any;
  paramid?: any;
  filterLayout?: any;
  idAtribut?: any;
  idPenyulang?: any;
}

export const IBlacklistFeild = {
  id: null,
  zona: "",
  alamat: "",
  koordinat: "",

  // gardu
  jenis_gardu: "",
  fasilitas_scada: 0,
  dual_master: 0,

  // RTU
  merek_rtu: "",
  tipe_rtu: "",
  kondisi_rtu: "",
  ssr: 0,

  merek_modul_io: "",
  tipe_modul_io: "",

  merek_rectifier: "",
  tipe_rectifier: "",
  kondisi_rectifier: "",

  // Battery
  jenis_battery: "",
  merek_battery: "",
  tipe_battery: "",
  cell_battery: "",
  tahun_pasang_battery: "",
  tahun_pasang_battery_2: "",
  usia_dlm_hari_battery: "",
  usia_dlm_tahun_battery: "",
  kondisi_battery: "",

  // Medkom
  jenis_medkom_1: "",
  merek_medkom_1: "",
  tipe_medkom_1: "",
  sn_medkom_1: "",

  jenis_medkom_2: "",
  merek_medkom_2: "",
  tipe_medkom_2: "",
  sn_medkom_2: "",

  jenis_medkom_3: "",
  merek_medkom_3: "",
  tipe_medkom_3: "",
  sn_medkom_3: "",

  // Antena & IP
  jenis_antena_radio: "",
  tipe_antena_radio: "",
  merek_antena_radio: "",

  provider_server_1_ip_address_1: "",
  ip_address_server_1_ip_address_1: "",
  provider_server_1_ip_address_2: "",
  ip_address_server_1_ip_address_2: "",
  provider_server_2_ip_address_1: "",
  ip_address_server_2_ip_address_1: "",
  provider_server_2_ip_address_2: "",
  ip_address_server_2_ip_address_2: "",

  // Kubikel
  penyulang: "",
  arah: "",
  merek_kubikel: "",
  tipe_kubikel: "",
  motorize_kubikel: 0,

  arah_status: "",
  rc_status: "",
  wiring_status: "",
  motorized_status: "",
  hfd_status: "",
  lr_status: "",
  dcfm_status: "",
  fmd_status: "",

  // Metering
  relay_auxilary: "",
  merek_power_meter: "",
  tipe_power_meter: "",
  merek_ct: "",
  tipe_ct: "",
  note_ct: "",

  // HFD
  merek_hfd: "",
  tipe_hfd: "",
  kondisi_hfd: "",
  note_hfd: "",

  // Lainnya
  keterangan: "",
  problem: "",
  update_data: "",
  tahun: "",
  spk: "",
  vendor: "",
};

export default function AsetKategoriExtAtrForm({
  // modalDecline,
  paramid
}: IAsetKategoriExtAtrForm) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  // const { currentUser } = useSelector((state: any) => state.auth);

  const validationSchema = Yup.object().shape({
    nama: Yup.string().nullable(),
    satuan: Yup.string().nullable(),
    // urutan: Yup.number().required("Urutan harus number"),
    // status: Yup.number()
    //   .nullable()
    //   .transform((_, v) => (v == 1 ? 1 : 0)),
  });

  const [formModel] = useState<any>({});
  const { register, handleSubmit, setValue, setError, 
    // control, 
    formState } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  const { errors }: any = formState || {};
  // const navigate = useNavigate();
  const onSubmitForm = (data: any) => {
      (data.id = paramid),
      // (data.id_penyulang = idPenyulang),

    // (data.id_ref_aset_kategori = paramid),
    //   (data.id_pusat = currentUser?.lokasi_unit?.id_pusat),
    //   (data.id_regional = currentUser?.lokasi_unit?.id_regional),
    //   (data.id_pemilik = currentUser?.lokasi_unit?.id_pemilik),
    //   (data.id_pengelola = currentUser?.lokasi_unit?.id_pengelola),
    //   (data.id_sub_pengelola = currentUser?.lokasi_unit?.id_sub_pengelola),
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
                link="/eam/aset-ref"
                  fields={IBlacklistFeild}
                  path={API_PATH().master.eam.eam_ref_aset_penyulang}
                  onLoading={setLoading}
                >
                  <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
                    <Row>
                    <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Zona</Form.Label>
                      <Form.Control
                        {...register("zona")}
                        isInvalid={errors.zona}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors?.zona?.message}
                      </Form.Control.Feedback>
                    </Form.Group>
                    </Col>
                    <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Alamat</Form.Label>
                      <Form.Control
                        {...register("alamat")}
                        isInvalid={errors.alamat}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors?.alamat?.message}
                      </Form.Control.Feedback>
                    </Form.Group>
                    </Col>
                    <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Koordinat</Form.Label>
                      <Form.Control
                        {...register("koordinat")}
                        isInvalid={errors.koordinat}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors?.koordinat?.message}
                      </Form.Control.Feedback>
                    </Form.Group>
                    </Col>
                    </Row>
                    <Row>
                      <Col md={4}>
                        <Form.Group>
                          <Form.Label>Jenis Gardu</Form.Label>
                          <Form.Control {...register("jenis_gardu")} />
                        </Form.Group>
                      </Col>

                      <Col md={4}>
                        <Form.Group>
                          <Form.Label>Fasilitas SCADA</Form.Label>
                          <Form.Select {...register("fasilitas_scada")}>
                            <option value={0}>Tidak</option>
                            <option value={1}>Ya</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>

                      <Col md={4}>
                        <Form.Group>
                          <Form.Label>Dual Master</Form.Label>
                          <Form.Select {...register("dual_master")}>
                            <option value={0}>Tidak</option>
                            <option value={1}>Ya</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                    </Row>
                    <Row>
                    <Col md={4}><Form.Group><Form.Label>Merek RTU</Form.Label><Form.Control {...register("merek_rtu")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Tipe RTU</Form.Label><Form.Control {...register("tipe_rtu")} /></Form.Group></Col>
                    <Col md={4}>
                      <Form.Group>
                        <Form.Label>Kondisi RTU</Form.Label>
                        <Form.Select {...register("kondisi_rtu")}>
                          <option value="">-- Pilih --</option>
                          <option value="Baik">Baik</option>
                          <option value="Rusak">Rusak</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={4}>
                      <Form.Group>
                        <Form.Label>SSR</Form.Label>
                        <Form.Select {...register("ssr")}>
                          <option value={0}>Tidak</option>
                          <option value={1}>Ya</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={4}><Form.Group><Form.Label>Merek Rectifier</Form.Label><Form.Control {...register("merek_rectifier")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Tipe Rectifier</Form.Label><Form.Control {...register("tipe_rectifier")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Kondisi Rectifier</Form.Label><Form.Control {...register("kondisi_rectifier")} /></Form.Group></Col>
                  </Row>

                  <Row>
                    <Col md={3}><Form.Group><Form.Label>Jenis Battery</Form.Label><Form.Control {...register("jenis_battery")} /></Form.Group></Col>
                    <Col md={3}><Form.Group><Form.Label>Merek Battery</Form.Label><Form.Control {...register("merek_battery")} /></Form.Group></Col>
                    <Col md={3}><Form.Group><Form.Label>Tipe Battery</Form.Label><Form.Control {...register("tipe_battery")} /></Form.Group></Col>
                    <Col md={3}><Form.Group><Form.Label>Cell</Form.Label><Form.Control {...register("cell_battery")} /></Form.Group></Col>
                  </Row>

                  <Row>
                    <Col md={4}><Form.Group><Form.Label>Tahun Pasang 1</Form.Label><Form.Control {...register("tahun_pasang_battery")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Tahun Pasang 2</Form.Label><Form.Control {...register("tahun_pasang_battery_2")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Kondisi Battery</Form.Label><Form.Control {...register("kondisi_battery")} /></Form.Group></Col>
                  </Row>
                  {[1,2,3].map((i) => (
                    <Row key={i}>
                      <Col md={3}><Form.Group><Form.Label>Jenis Medkom {i}</Form.Label><Form.Control {...register(`jenis_medkom_${i}`)} /></Form.Group></Col>
                      <Col md={3}><Form.Group><Form.Label>Merek</Form.Label><Form.Control {...register(`merek_medkom_${i}`)} /></Form.Group></Col>
                      <Col md={3}><Form.Group><Form.Label>Tipe</Form.Label><Form.Control {...register(`tipe_medkom_${i}`)} /></Form.Group></Col>
                      <Col md={3}><Form.Group><Form.Label>SN</Form.Label><Form.Control {...register(`sn_medkom_${i}`)} /></Form.Group></Col>
                    </Row>
                  ))}
                  <Row>
                    <Col md={4}><Form.Group><Form.Label>Jenis Antena</Form.Label><Form.Control {...register("jenis_antena_radio")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Tipe Antena</Form.Label><Form.Control {...register("tipe_antena_radio")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Merek Antena</Form.Label><Form.Control {...register("merek_antena_radio")} /></Form.Group></Col>
                  </Row>

                  <Row>
                    <Col md={3}><Form.Group><Form.Label>Provider S1 IP1</Form.Label><Form.Control {...register("provider_server_1_ip_address_1")} /></Form.Group></Col>
                    <Col md={3}><Form.Group><Form.Label>IP</Form.Label><Form.Control {...register("ip_address_server_1_ip_address_1")} /></Form.Group></Col>
                    <Col md={3}><Form.Group><Form.Label>Provider S1 IP2</Form.Label><Form.Control {...register("provider_server_1_ip_address_2")} /></Form.Group></Col>
                    <Col md={3}><Form.Group><Form.Label>IP</Form.Label><Form.Control {...register("ip_address_server_1_ip_address_2")} /></Form.Group></Col>
                  </Row>
                  <Row>
                    <Col md={4}><Form.Group><Form.Label>Merek Kubikel</Form.Label><Form.Control {...register("merek_kubikel")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Tipe Kubikel</Form.Label><Form.Control {...register("tipe_kubikel")} /></Form.Group></Col>
                    <Col md={4}>
                      <Form.Group>
                        <Form.Label>Motorize</Form.Label>
                        <Form.Select {...register("motorize_kubikel")}>
                          <option value={0}>Tidak</option>
                          <option value={1}>Ya</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}><Form.Group><Form.Label>Keterangan</Form.Label><Form.Control as="textarea" {...register("keterangan")} /></Form.Group></Col>
                    <Col md={6}><Form.Group><Form.Label>Problem</Form.Label><Form.Control as="textarea" {...register("problem")} /></Form.Group></Col>
                  </Row>

                  <Row>
                    <Col md={4}><Form.Group><Form.Label>Tahun</Form.Label><Form.Control {...register("tahun")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>SPK</Form.Label><Form.Control {...register("spk")} /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label>Vendor</Form.Label><Form.Control {...register("vendor")} /></Form.Group></Col>
                  </Row>

                    <Modal.Footer>
                      <div className="d-flex gap-2">
                        <ButtonCancel
                          // type="modal"
                          // onClick={modalDecline}
                          //   ids="id_detail"
                          // type="page"
                          // onClick={() => {
                          //   navigate("/eam/aset-ref");
                          // }}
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
