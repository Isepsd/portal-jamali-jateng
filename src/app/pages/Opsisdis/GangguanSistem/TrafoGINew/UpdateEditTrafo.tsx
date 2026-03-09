import React, { useState } from 'react';
import { Card, Col, Row, Form ,Modal} from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
// import {  STATUS_PADAM} from "@app/configs/select-options/rekap_padam.select";
// import { Dispatch } from 'redux'; // Sesuaikan dengan cara Anda mengimpor Dispatch
// import SelectFormStaticTable from "@app/modules/SelectForm/SelectFormStaticTable";
import FormData from '@app/modules/Form/FormData';
import Button from '@app/components/Button/Button';

import {
  EditRekapPadamField,
  IUpdateRekapPadam,
} from '@app/interface/rekap-padam/edit-form-rekap-padam-sistem.interface';

// import { FaChevronDown, FaChevronUp } from './helper/app.helpe'; // Mengimpor ikon dari react-icons
import 'bootstrap/dist/css/bootstrap.min.css'; // Jika belum menggunakan Bootstrap

import { API_PATH } from '@app/services/_path.service';
// import InfoRekapPadamForm from './InfoRekapPadamForm';
import OLSPemeriksaanLanjutanForm from './TrafoGIPemeriksaanLanjutanFormDefault';
// import CardWidgetMiddleTittle from '@app/components/Card/CardWidgetMiddleTittle';
import ButtonCancel from '@app/components/Button/ButtonCancel';
// import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
// import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';


function UpdateRekapPadam({ handleClose }: any) {
 
  const [loading, setLoading] = useState<boolean>(false);

  const [dataParams, setDataParams] = useState<any>();



  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
 
    tanggal: Yup.string().nullable(),
    jam_padam: Yup.string().nullable(),
    no_gangguan: Yup.string().nullable(),
    id_gangguan: Yup.string().nullable(),
    id_gi: Yup.string().nullable(),
    id_trafo: Yup.string().nullable(),
    id_feeder: Yup.string().nullable(),
    jenis_manuver: Yup.string().nullable(),
    penyebab_gangguan_id: Yup.string().nullable(),
    penyebab_gangguan: Yup.string().nullable(),
    tegangan: Yup.string().nullable(),
    keterangan_gangguan: Yup.string().nullable(),
    sisi_gangguan: Yup.string().nullable(),
    pengawas_id: Yup.string().nullable(),
    dispatcher1_id: Yup.string().nullable(),
    dispatcher2_id: Yup.string().nullable(),
    mgt_id: Yup.string().nullable(),
    apkt_id: Yup.string().nullable(),
    nama_gangguan: Yup.string().nullable(),
    
    kode_gangguan: Yup.string().nullable(),
    daerah_padam: Yup.string().nullable(),
    rele_trafo: Yup.string().nullable(),
    rele_penyulang: Yup.string().nullable(),
    amp_trafo: Yup.string().nullable(),
    amp_penyulang: Yup.string().nullable(),
    amp_trafo_masuk: Yup.string().nullable(),
    amp_penyulang_masuk: Yup.string().nullable(),
    lama_padam: Yup.string().nullable(),
    mva_lost: Yup.string().nullable(),
    kwh_lost: Yup.string().nullable(),

    no_ggn:Yup.string().nullable(),
    sisi_ggn:Yup.string().nullable(),
    keterangan_ggn:Yup.string().nullable(),
    jam_masuk: Yup.string().nullable(),
    jam_normal: Yup.string().nullable(),
    indikasi_rele_trafo: Yup.string().nullable(),
    indikasi_rele_penyulang: Yup.string().nullable(),
    amper_trafo: Yup.string().nullable(),
    amper_penyulang: Yup.string().nullable(),
    amper_masuk_trafo: Yup.string().nullable(),
    amper_masuk_penyulang: Yup.string().nullable(),
    kategori_ggn_id: Yup.string().nullable(),
    gardu_induk_id: Yup.string().nullable(),
    trafo_id: Yup.string().nullable(),
    penyebab_ggn_id: Yup.string().nullable(),
    
  });
 
  const [formModel] = useState<any>({
    status_data: 0,
  });

  const { handleSubmit, setValue, setError, control, formState ,register} = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};



const onSubmitForm = async (data: IUpdateRekapPadam) => {
  setDataParams(data); // Update form data
  handleClose();
};




  return (
    <>
      <Row>
        <Col md={12} className='mb-4 position-static'>
          <Card>
            <Card.Body>
            <Row>
          
              {/* form input pemadaman */}
              <FormData
                setError={setError}
                setValue={setValue}
                dataParams={dataParams}
                link="/opsisdis/gangguan-sistem/gangguan-trafo-gi"
                fields={EditRekapPadamField}
                // path={API_PATH().opsisdis.rekap_padam.trans_gangguan_sistem}
                path={API_PATH().opsisdis.rekap_padam.trafo_gi}
                onLoading={setLoading}
                customLabel={'hide'}
                isModal={true}
                hideTitle
                ids='ids'
               
              >
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>

                <Modal.Body>
                      <OLSPemeriksaanLanjutanForm
                 
                        control={control}
                        register={register}
                        errors={errors}
                        setValue={setValue}
                       
                      />
                      <hr className='mt-2' />
                      </Modal.Body>
                      <Modal.Footer>
                  <div className='d-flex gap-2 mt-1'>
                  <ButtonCancel type='modal' onClick={handleClose} />
                    <Button type='submit' variant='primary' isLoading={loading}>
                      Simpan
                    </Button>
                    
                    {/* <Button type='button' variant='primary' isLoading={loading} onClick={handleButtonClick}>
                      + Buat Jurnal Baru
                    </Button> */}
                 
                  </div>
                  </Modal.Footer>

                 
                </Form>
             </FormData>
          
        </Row>
     </Card.Body>
    </Card>
  </Col>
</Row>
 </>
  );
}

export default UpdateRekapPadam;
