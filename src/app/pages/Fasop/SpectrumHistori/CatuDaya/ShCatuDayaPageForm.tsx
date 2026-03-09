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

export default function ShTelesignalPageForm({ handleClose }: any) {
  // const source = axios.CancelToken.source();

  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  // const [dataSelected, setDataSelected] = useState<any>();

  const option_Kesimpulan_Rekon = [
    { label: "BATERE HILANG (VANDALISME)", value: "BATERE HILANG (VANDALISME)" },
    { label: "BATERE DROP", value: "BATERE DROP" },
    { label: "MODUL SMPS RUSAK", value: "MODUL SMPS RUSAK" },
    { label: "MCB 220 TRIP", value: "MCB 220 TRIP" },
    { label: "JUMPER KABEL BATERE PUTUS", value: "JUMPER KABEL BATERE PUTUS" },
    { label: "VT RUSAK", value: "VT RUSAK" },
    { label: "FUSE 220 VAC PUTUS", value: "FUSE 220 VAC PUTUS" },
    { label: "SWITCH BATERE POSISI OFF", value: "SWITCH BATERE POSISI OFF" },
    { label: "MODUL CHARGING RUSAK", value: "MODUL CHARGING RUSAK" },
    { label: "MODUL SWITCHING BATERAI PUTUS", value: "MODUL SWITCHING BATERAI PUTUS" },
    { label: "TIDAK ADA SUPPLAI 220 (KABEL RUSAK)", value: "TIDAK ADA SUPPLAI 220 (KABEL RUSAK)" },
    { label: "RECTIFIER RUSAK", value: "RECTIFIER RUSAK" },
    { label: "TIDAK ADA SUPPLAI 220(SUMB)", value: "TIDAK ADA SUPPLAI 220(SUMB)" },
    { label: "MODUL SCC ERROR", value: "MODUL SCC ERROR" },
    { label: "TIDAK ADA SUPPLAI 220 (SUPL)", value: "TIDAK ADA SUPPLAI 220 (SUPL)" },
    { label: "MODUL TEGANGAN 24 VDC RECTIFIER", value: "MODUL TEGANGAN 24 VDC RECTIFIER" },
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
