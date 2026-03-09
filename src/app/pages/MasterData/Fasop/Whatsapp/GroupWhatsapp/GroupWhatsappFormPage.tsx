import React, { useState } from 'react';
import { Form, Col } from 'react-bootstrap';

import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import { IFasopWhatsappGroup, FasopWhatsappGroupField } from '@app/interface/master-data/fasop-whatsapp-group.interface';

import FormData from '@app/modules/Form/FormData';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamicOLD';
import Button from '@app/components/Button/Button';


// import { useSearchParams } from 'react-router-dom';
export default function GroupWhatsappFormPage() {
    const [loading, setLoading] = useState<boolean>(false);
    const [dataParams, setDataParams] = useState<any>();
    // let [searchParams] = useSearchParams();
    /** FORM  HANDLE
     */
    const validationSchema = Yup.object().shape({
        nama: Yup.string().required('Nama Wajib diisi'),
        status: Yup.number()
            .nullable()
            .transform((_, v) => (v == 1 ? 1 : 0)),
        id_pemilik: Yup.string().nullable(),
    });

    const [formModel] = useState<any>({});

    const {
        register,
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

    /** WATCH / SUBSCRIBVE FORM CHANGES */
    //  const watchIdPointTypeID = useWatch({ control, name: 'id_wa_group' });

    const watchStatus = useWatch({ control, name: 'status' });

    /** SUBMIT FORM HANDLING */
    const onSubmitForm = (data: IFasopWhatsappGroup) => {
        setDataParams(data);
    };

    return (
        <>
            <FormData
                setError={setError}
                setValue={setValue}
                dataParams={dataParams}
                fields={FasopWhatsappGroupField}
                path={API_PATH().master.fasop.whatsapp.group}
                onLoading={setLoading}
            // customLabel={'hide'}
            // isModal={true}

            >

                <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
                <Col md="6" xs="12">
                        <Form.Group className='mb-3'>
                            <Form.Label>Nama</Form.Label>
                            <Form.Control {...register('nama')} isInvalid={errors.nama} />
                            <Form.Control.Feedback type='invalid'>
                                {errors?.nama?.message}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className='mb-3'>
                            <Form.Label>Bot</Form.Label>
                            <SelectAsyncDynamic
                                fieldName='id_wa_bot'
                                pathServiceName='master.fasop.whatsapp.bot'
                                // path='master/fasop/whatsapp/bot'
                                labelField='nama'
                                valueField='id_wa_bot'
                                placeholder='Pilih...'
                                isClearable={true}
                                errors={errors}
                                control={control}
                            // isSearchable={false}
                            />
                        </Form.Group>
                        <Form.Group className='mt-3' controlId='id_pemilik'>
                                        <Form.Label>
                                          Pemilik{/* Jika Anda memiliki komponen RequiredInfo, tambahkan di sini */}
                                        </Form.Label>
                                        <SelectAsyncDynamic
                                          fieldName='id_pemilik'
                                          pathServiceName='master.jaringan.ref_lokasi'
                                          labelField='nama_lokasi'
                                          valueField='id_ref_lokasi'
                                          placeholder='Pilih...'
                                          isClearable={true}
                                          errors={errors}
                                          control={control}
                                          queryParams={{
                                            page: -1,
                                            limit: -1,
                                            status: 1,
                                            id_ref_jenis_lokasi_in: `${JENIS_LOKASI().uiw},${JENIS_LOKASI().uid},${JENIS_LOKASI().up2d},${JENIS_LOKASI().up2b},${JENIS_LOKASI().up3}`,
                                          }}
                                        />
                                      </Form.Group>
                        <Form.Group className='mb-3'>
                            <Form.Label>Aktif</Form.Label>
                            <div className='ms-3 py-2'>
                                <Form.Check
                                    type='switch'
                                    id='aktif'
                                    {...register('status')}
                                    label={watchStatus === true ? 'Ya' : 'Tidak'}
                                />
                            </div>
                        </Form.Group>
                        </Col>

                    <Form.Group className='mt-4'>
                        <Button type='submit' variant='primary' disabled={loading}> Simpan </Button>
                        <ButtonCancel />
                    </Form.Group>
                </Form>

            </FormData>
        </>
    );
}
