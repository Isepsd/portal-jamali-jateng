import React, { useState } from 'react';
import { Row, Col, Form, Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';
import { IFasopRC, IFasopRCField } from '@app/interface/fasop-histori-rtu.interface';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
// import moment from 'moment';

export default function ShRemoteControlPageForm({ handleClose }: any) {
  // const source = axios.CancelToken.source();

  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  // const [dataSelected, setDataSelected] = useState<any>();

  const option_Kesimpulan_Rekon = [
    { label: "RTU HANG", value: "RTU HANG" },
    { label: "MCB 220 TRIP", value: "MCB 220 TRIP" },
    { label: "TIDAK ADA SUPLAI 220", value: "TIDAK ADA SUPLAI 220" },
    { label: "RECTIFIER RUSAK", value: "RECTIFIER RUSAK" },
    { label: "RTU RUSAK", value: "RTU RUSAK" },
    { label: "PEKERJAAN UP3 - PENGAMANAN JARINGAN", value: "PEKERJAAN UP3 - PENGAMANAN JARINGAN" },
    { label: "KARTU TIDAK DAPAT IP", value: "KARTU TIDAK DAPAT IP" },
    { label: "SOCKET POWER MODEM LEPAS", value: "SOCKET POWER MODEM LEPAS" },
    { label: "FO DOWN FAILOVER MODEM GAGAL", value: "FO DOWN FAILOVER MODEM GAGAL" },
    { label: "PEKERJAAN UP3 - PENGGANTIAN KUBIKEL", value: "PEKERJAAN UP3 - PENGGANTIAN KUBIKEL" },
    { label: "MODEM ERROR", value: "MODEM ERROR" },
    { label: "MCB 220 PELANGGAN TERBAKAR", value: "MCB 220 PELANGGAN TERBAKAR" },
    { label: "KIPAS MODEM TERBAKAR", value: "KIPAS MODEM TERBAKAR" },
    { label: "PEKERJAAN UP3 - RELOKASI KEYPOINT", value: "PEKERJAAN UP3 - RELOKASI KEYPOINT" },
    { label: "KABEL POWER SOLAR CELL KENDOR", value: "KABEL POWER SOLAR CELL KENDOR" },
    { label: "LOAD 24 RECTIFIER RUSAK", value: "LOAD 24 RECTIFIER RUSAK" },
    { label: "EKSTERNAL LOAD SUPLAI MODEM OFF", value: "EKSTERNAL LOAD SUPLAI MODEM OFF" },
    { label: "KEYPOINT - MODUL PCB RUSAK", value: "KEYPOINT - MODUL PCB RUSAK" },
    { label: "FIRMWARE", value: "FIRMWARE" },
    { label: "PORT SERIAL KENDOR", value: "PORT SERIAL KENDOR" },
    { label: "MODEM HANG", value: "MODEM HANG" },
    { label: "ANTENA MODEM PUTUS", value: "ANTENA MODEM PUTUS" },
    { label: "MODEM RUSAK", value: "MODEM RUSAK" },
    { label: "SETTINGAN GATEWAY BALIK KE DEFAULT", value: "SETTINGAN GATEWAY BALIK KE DEFAULT" },
    { label: "PANEL FTU BLANK", value: "PANEL FTU BLANK" },
    { label: "KABEL KOMUNIKASI LEPAS", value: "KABEL KOMUNIKASI LEPAS" },
    { label: "ANTENA MODEM LONGGAR", value: "ANTENA MODEM LONGGAR" },
    { label: "MCB 48 TRIP", value: "MCB 48 TRIP" },
  ];

  const option_Peralatan = [
    { label: "TALUS", value: "TALUS" },
    { label: "PNCTECH/R200 (JOONGWON)", value: "PNCTECH/R200 (JOONGWON)" },
    { label: "INTEK UC-5303G", value: "INTEK UC-5303G" },
    { label: "SEL", value: "SEL" },
    { label: "PNCTECH/R200", value: "PNCTECH/R200" },
    { label: "SAITEL", value: "SAITEL" },
    { label: "TECHPRO-RT200P", value: "TECHPRO-RT200P" },
    { label: "BRODERSEN", value: "BRODERSEN" },
    { label: "NEOPIS D300", value: "NEOPIS D300" },
    { label: "JINKWANG P200C", value: "JINKWANG P200C" },
    { label: "INTEK UC-5403G", value: "INTEK UC-5403G" },
    { label: "JINGKWANG P100", value: "JINGKWANG P100" },
    { label: "ADVANTECH", value: "ADVANTECH" },
    { label: "MOX", value: "MOX" },
    { label: "SETEC", value: "SETEC" },
    { label: "KEMAPOWER", value: "KEMAPOWER" },
    { label: "CDP", value: "CDP" },
    { label: "SHENZEN", value: "SHENZEN" },
    { label: "SCHNEIDER T200", value: "SCHNEIDER T200" },
    { label: "ENTEC ETMFC610", value: "ENTEC ETMFC610" },
    { label: "SANXING", value: "SANXING" },
    { label: "INHAND", value: "INHAND" },
    { label: "ROBUSTEL", value: "ROBUSTEL" },
    { label: "EMERSON", value: "EMERSON" },
  ];

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    // nama_lokasi: Yup.string().required('Nama Wajib diisi'),
    // rekon: Yup.string().nullable().transform((_, v) => (v == '1' ? '1' : '0')),
    // kesimpulan_rekon: Yup.string().nullable(),
    keterangan: Yup.string().nullable(),
    peralatan_lama: Yup.string().nullable(),
    peralatan_baru: Yup.string().nullable(),
    

  });

  const [formModel] = useState<any>({ rekon: '1', id_ref_province: process.env.ADM_PROVINCE });
  const {
    // register,
    handleSubmit,
    setValue,
    setError,
    control,
    formState,
    // watch
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};
  /** SUBSCRIBE FORM CHANGES */
  const onSubmitForm = (data: IFasopRC) => {
      // data.datum_rekon= moment().format('YYYY-MM-DD HH:mm:ss');
    setDataParams(data);
    handleClose();
  };

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={IFasopRCField}
        path={API_PATH().fasop.history.digital}
        customLabel={'hide'}
        isModal={true}
        onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            {/* LEFT COLUMN  */}
            <Col md="12">
              <Form.Group className='mt-3 d-flex align-items-center'>
                <Form.Label className='mb-0' style={{ minWidth: '120px' }}>Keterangan</Form.Label>
                <div className='d-flex align-items-center flex-grow-1'>
                  <span className='mx-2'>:</span>
                  <div style={{ width: '98%' }}>
                  <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName='keterangan'
                  options={option_Kesimpulan_Rekon}
                  placeholder="-"
                />

                  </div>
                </div>
              </Form.Group>

            </Col>
            <Col md="12">
              <Form.Group className='mt-3 d-flex align-items-center'>
                <Form.Label className='mb-0' style={{ minWidth: '120px' }}>Peralatan Lama</Form.Label>
                <div className='d-flex align-items-center flex-grow-1'>
                  <span className='mx-2'>:</span>
                  <div style={{ width: '98%' }}>
                  <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName='peralatan_lama'
                  options={option_Peralatan}
                  placeholder="-"
                />

                  </div>
                </div>
              </Form.Group>
            </Col>
            <Col md="12">
              <Form.Group className='mt-3 d-flex align-items-center'>
                <Form.Label className='mb-0' style={{ minWidth: '120px' }}>Peralatan Baru</Form.Label>
                <div className='d-flex align-items-center flex-grow-1'>
                  <span className='mx-2'>:</span>
                  <div style={{ width: '98%' }}>
                  <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName='peralatan_baru'
                  options={option_Peralatan}
                  placeholder="-"
                />

                  </div>
                </div>
              </Form.Group>
            </Col>

          </Row>

          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br><br></br>
          <br></br>
          <br></br>

          <Modal.Footer>
            <ButtonCancel type='modal' onClick={handleClose} />
            <Button type='submit' variant='primary' isLoading={loading}>Simpan</Button>
          </Modal.Footer>

        </Form>
      </FormData>
    </>
  );
}
