import {  TYPE_GANGGUAN} from "@app/configs/select-options/rekap_padam.select";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLD";
// import SelectAsyncDynamicPenyulangpadam from "@app/modules/SelectForm/SelectAsyncDynamicPenyulangpadam";

import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
import React, { } from "react";
// import InputDate from '@app/components/Date/InputDate';
import {  Col, Row, Form  } from "react-bootstrap";
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import CardWidget from '@app/components/Card/CardWidgetBlack';
// import { useWatch } from 'react-hook-form';

interface IDetailLanjutanForm {
  control: any
  errors: any
  register: any
  watch: any
  setValue?: any
  
}

export default function DetailLanjutanFormAdd({
  control,
  errors,
  setValue,
  register,
  watch,
  
}: IDetailLanjutanForm) {

  const typeGangguan = watch('type_gangguan'); // akan bernilai 'TEMPORER' atau 'PERMANEN'
  
  
  return (

    <>
            
        <Col md={6} sm>
       
        </Col>
<Row>
    
        <Col md={3} sm>
        <CardWidget>
          
        <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>
           Type Gangguan
            </Form.Label>
            <Col md={8}>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName={`type_gangguan`}
                options={TYPE_GANGGUAN}
              />
            </Col>
          </Form.Group>
          
          
        <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>Dampak Kerusakan </Form.Label>
            <Col md={8}>
              <SelectAsyncDynamic
                required={false}
                // fieldName={'kat_gangguan'}
                fieldName={'dampak_kerusakan_id'}
                pathServiceName={'master.opsisdis.rekap_padam.kategori_gangguan'}
                labelField={'nama'}
                valueField={'id'}
                placeholder={'Pilih...'}
                isClearable={true}
                errors={errors}
                control={control}
              />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>Kategori Gangguan</Form.Label>
            <Col md={8}>
              <SelectAsyncDynamic
                required={false}
                fieldName={'kategori_gangguan_id'}
                pathServiceName={'master.opsisdis.rekap_padam.kategori_gangguan'}
                labelField={'nama'}
                valueField={'id'}
                placeholder={'Pilih...'}
                isClearable={true}
                errors={errors}
                control={control}
              />
            </Col>
          </Form.Group>
                  <hr />
          </CardWidget>
        </Col>

        <Col md={3} sm>
        <CardWidget>
          
        <Form.Group as={Row} className='mb-3'>
          <Form.Label column md={4}>
            Peralatan
          </Form.Label>
          <Col md={8}>
            <SelectAsyncDynamic
              fieldName="peralatan_id"
              control={control}
              errors={errors}
              labelField={'nama_lokasi'}
              valueField={'id_ref_lokasi'}
              pathServiceName={'master.jaringan.ref_lokasi'}
              queryParams={{
                  id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,
                page:1
                  ,limit:100
                }}
              setValue={setValue}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>Fasilitas </Form.Label>
            <Col md={8}>
              <SelectAsyncDynamic
                required={false}
                // fieldName={'kat_gangguan'}
                fieldName={'fasilitas_id'}
                pathServiceName={'master.opsisdis.rekap_padam.kategori_gangguan'}
                labelField={'nama'}
                valueField={'id'}
                placeholder={'Pilih...'}
                isClearable={true}
                errors={errors}
                control={control}
              />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>Sub Fasilitas </Form.Label>
            <Col md={8}>
              <SelectAsyncDynamic
                required={false}
                // fieldName={'kat_gangguan'}
                fieldName={'sub_fasilitas_id'}
                pathServiceName={'master.opsisdis.rekap_padam.kategori_gangguan'}
                labelField={'nama'}
                valueField={'id'}
                placeholder={'Pilih...'}
                isClearable={true}
                errors={errors}
                control={control}
              />
            </Col>
          </Form.Group>        
          </CardWidget>
        </Col>
        <Col md={6}>
       {/* <CardWidget className="mb-4" title='Kendala Recovery'> */}
       <CardWidget className="mb-4" title={`${typeGangguan || '...'}`}>
       <Form.Group  style={{ display: 'flex', flexDirection: 'row', gap: '2rem' }} controlId='kendala_apkt'>
       <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
       <label style={{ marginBottom: '0.5rem', borderBottom: '1px solid #000', paddingBottom: '0.2rem' }}>SLD Tidak Update</label>
   
            <Form.Check
                {...register('kendala_apkt')}
                inline
                type='radio'
                value='SLDTidakUpdate'
              />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <label style={{ marginBottom: '0.5rem', borderBottom: '1px solid #000', paddingBottom: '0.2rem', paddingTop: '0.1rem' }}>Gagal RC</label>
              <Form.Check
                {...register('kendala_apkt')}
                inline
                type='radio'
                value='gagal_rc'
               
              />
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <label style={{ marginBottom: '0.5rem', borderBottom: '1px solid #000', paddingBottom: '0.2rem', paddingTop: '0.2rem' }}>Non RC</label>
              <Form.Check
                {...register('kendala_apkt')}
                inline
                type='radio'
                value='non_rc'
               
              />
                </div>
                
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <label style={{ marginBottom: '0.5rem', borderBottom: '1px solid #000', paddingBottom: '0.3rem' }}>Tidak Bisa Manuver Karena Jaringan</label>
              <Form.Check
                {...register('kendala_apkt')}
                inline
                type='radio'
                 value='tidak_bisa_manuver'
            
              />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <label style={{ marginBottom: '0.5rem', borderBottom: '1px solid #000', paddingBottom: '0.3rem' }}>Manuver Tidak Sesuai</label>
              <Form.Check
                {...register('kendala_apkt')}
                inline
                type='radio'
                value='manuver_tidak_sesuai'
               
              />
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <label style={{ marginBottom: '0.5rem', borderBottom: '1px solid #000', paddingBottom: '0.3rem' }}>Cuaca</label>
              <Form.Check
                {...register('kendala_apkt')}
                inline
                type='radio'
               value='cuaca'
            
              />
                   </div>
                   
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <label style={{ marginBottom: '0.5rem', borderBottom: '1px solid #000', paddingBottom: '0.2rem' }}>Tidak Bisa Manuver Karena Beban Tinggi</label>
              <Form.Check
                {...register('kendala_apkt')}
                type='radio'
                value='tidak_bisa_manuver_karena_beban_tinggi'
                style={{ margin: 0 }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
              <label style={{ marginBottom: '0.5rem', borderBottom: '1px solid #000', paddingBottom: '0.2rem', paddingTop: '0.1rem' }}>Ditahan Unit</label>
              <Form.Check
                {...register('kendala_apkt')}
                type='radio'
                value='ditahan_unit'
                style={{ margin: 0 }}
              />
            </div>
          </Form.Group>
          </CardWidget>

        </Col>
      </Row>
     
    </>
  )
}