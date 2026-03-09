import React, { useState,useEffect } from 'react';
import { Row, Col, Form } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ButtonCancel from '@app/components/Button/ButtonCancel';

import { API_PATH } from '@app/services/_path.service';
import FormData from '@app/modules/Form/FormData';
import { PelangganVIPField, IPelangganVIP } from '@app/interface/master-data/pelanggan-vip.interface';
import Button from '@app/components/Button/Button';
import FormInputControl from '@app/components/Input/FormInputControl';
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLD";
import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import { getAllByPath } from "@app/services/main.service";
import axios from "axios";
import { useWatch } from "react-hook-form";

export default function PelangganVIPForm() {
  const [path] = useState(API_PATH().master.opsisdis.rekap_padam.pelanggan_vip);
  const [dataParams, setDataParams] = useState<any>();
  const [loading, setLoading] = useState<boolean>(false);

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    pelanggan: Yup.string().required(),
    id_up3 : Yup.string().nullable(),
    up3 : Yup.string().nullable(),
    id_pelanggan : Yup.string().nullable(),
    gardu :  Yup.string().nullable(),
    daya_kva :  Yup.string().nullable(),
    layanan_lapis :  Yup.string().nullable(),
    kategori :  Yup.string().nullable(),
    pasokan_utama_penyulang :  Yup.string().nullable(),
    pasokan_utama_trafo :  Yup.string().nullable(),
    pasokan_utama_gardu_induk :  Yup.string().nullable(),
    pasokan_utama_subsistem :  Yup.string().nullable(),
    pasokan_cadangan_penyulang :  Yup.string().nullable(),
    pasokan_cadangan_trafo :  Yup.string().nullable(),
    pasokan_cadangan_gardu_induk :  Yup.string().nullable(),
    pasokan_cadangan_subsistem :  Yup.string().nullable(),
    backup_genset_kva :  Yup.string().nullable(),
    // created_at :  Yup.string().nullable(),
    // id_up3 :  Yup.string().nullable(),
    // id_gardu :  Yup.string().nullable(),
    id_pas_utama_penyulang :  Yup.string().nullable(),
    id_pas_utama_trafo :  Yup.string().nullable(),
    id_pas_utama_gi :  Yup.string().nullable(),
    // id_pas_subsistem :  Yup.string().nullable(),
    id_pas_cadangan_penyulang :  Yup.string().nullable(),
    id_pas_cadangan_trafo :  Yup.string().nullable(),
    id_pas_cadangan_gi :  Yup.string().nullable(),
    // id_pas_cadangan_subsistem :  Yup.string().nullable(),

  });
  const { control,register, handleSubmit, setValue, setError,  formState } =
    useForm<IPelangganVIP>({
      resolver: yupResolver(validationSchema),
    });
  const selectedUP3Id = useWatch({ control, name: "id_up3" });
  
  const source = axios.CancelToken.source(); 
  
  ////*************UP3 */
  const fetchUP3Data = async (UP3Id: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${UP3Id}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      //UP3
      const idUP3 = req?.results?.nama_lokasi || null; // Update this based on actual response structure
      console.log("Extracted id_up3:", idUP3);
      setValue("up3", idUP3); // Store id_trafo_gi in a state variable
      } catch (error) {
      console.error("Error fetching Trafo data:", error);
    }
  };
    
  useEffect(() => {
      if (selectedUP3Id) {
        console.log("Selected Penyulang ID:", selectedUP3Id);
        fetchUP3Data(selectedUP3Id); // Panggil di sini
      }
    }, [selectedUP3Id]);

    ///*******************Penyulang Utama
    const selectedPenyulangUtamaId = useWatch({ control, name: "id_pas_utama_penyulang" });
  
    const fetchPenyulangData = async (UP3Id: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${UP3Id}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      //UP3
      const idUP3 = req?.results?.nama_lokasi || null; // Update this based on actual response structure
      console.log("Extracted id_pas_utama_penyulang:", idUP3);
      setValue("pasokan_utama_penyulang", idUP3); // Store id_trafo_gi in a state variable
      } catch (error) {
      console.error("Error fetching Trafo data:", error);
    }
  };
    
  useEffect(() => {
      if (selectedPenyulangUtamaId) {
        console.log("Selected Penyulang ID:", selectedPenyulangUtamaId);
        fetchPenyulangData(selectedPenyulangUtamaId); // Panggil di sini
      }
    }, [selectedPenyulangUtamaId]);

  ///*******************Penyulang Cadangan
    const selectedPenyulangCadanganId = useWatch({ control, name: "id_pas_cadangan_penyulang" });
  
    const fetchPenyulangCadanganData = async (UP3Id: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${UP3Id}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      //UP3
      const idUP3 = req?.results?.nama_lokasi || null; // Update this based on actual response structure
      console.log("Extracted id_pas_cadangan_penyulang:", idUP3);
      setValue("pasokan_cadangan_penyulang", idUP3); // Store id_trafo_gi in a state variable
      } catch (error) {
      console.error("Error fetching Penyulang Cadangan data:", error);
    }
  };
    
  useEffect(() => {
      if (selectedPenyulangCadanganId) {
        console.log("Selected Penyulang ID:", selectedPenyulangCadanganId);
        fetchPenyulangCadanganData(selectedPenyulangCadanganId); // Panggil di sini
      }
    }, [selectedPenyulangCadanganId]);
    
  ///*******************Trafo Utama
    const selectedTrafoUtamaId = useWatch({ control, name: "id_pas_utama_trafo" });
  
    const fetchTrafoUtamaData = async (UP3Id: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${UP3Id}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      //UP3
      const idUP3 = req?.results?.nama_lokasi || null; // Update this based on actual response structure
      console.log("Extracted id_pas_utama_trafo:", idUP3);
      setValue("pasokan_utama_trafo", idUP3); // Store id_trafo_gi in a state variable
      } catch (error) {
      console.error("Error fetching Trafo data:", error);
    }
  };
    
  useEffect(() => {
      if (selectedTrafoUtamaId) {
        console.log("Selected Penyulang ID:", selectedTrafoUtamaId);
        fetchTrafoUtamaData(selectedTrafoUtamaId); // Panggil di sini
      }
    }, [selectedTrafoUtamaId]);
    
  ///*******************Trafo Cadangan
    const selectedTrafoCadanganId = useWatch({ control, name: "id_pas_cadangan_trafo" });
  
    const fetchTrafoCadanganData = async (UP3Id: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${UP3Id}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      //UP3
      const idUP3 = req?.results?.nama_lokasi || null; // Update this based on actual response structure
      console.log("Extracted id_pas_cadangan_trafo:", idUP3);
      setValue("pasokan_cadangan_trafo", idUP3); // Store id_trafo_gi in a state variable
      } catch (error) {
      console.error("Error fetching Trafo data:", error);
    }
  };
    
  useEffect(() => {
      if (selectedTrafoCadanganId) {
        console.log("Selected Penyulang ID:", selectedTrafoCadanganId);
        fetchTrafoCadanganData(selectedTrafoCadanganId); // Panggil di sini
      }
    }, [selectedTrafoCadanganId]);  
    
  ///*******************GI Utama
    const selectedGIUtamaId = useWatch({ control, name: "id_pas_utama_gardu_induk" });
  
    const fetchGIUtamaData = async (UP3Id: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${UP3Id}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      //UP3
      const idUP3 = req?.results?.nama_lokasi || null; // Update this based on actual response structure
      console.log("Extracted id_pas_utama_gardu_induk:", idUP3);
      setValue("pasokan_utama_gardu_induk", idUP3); // Store id_trafo_gi in a state variable
      } catch (error) {
      console.error("Error fetching Trafo data:", error);
    }
  };
    
  useEffect(() => {
      if (selectedGIUtamaId) {
        console.log("Selected Penyulang ID:", selectedGIUtamaId);
        fetchGIUtamaData(selectedGIUtamaId); // Panggil di sini
      }
    }, [selectedGIUtamaId]);
    
  ///*******************GI Cadangan
    const selectedGICadanganId = useWatch({ control, name: "id_pas_cadangan_gardu_induk" });
  
    const fetchGICadanganData = async (UP3Id: any) => {
    try {
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${UP3Id}`,
        {},
        source.token
      );
      console.log("API response:", req); // Inspect API response

      //UP3
      const idUP3 = req?.results?.nama_lokasi || null; // Update this based on actual response structure
      console.log("Extracted id_pas_cadangan_gardu_induk:", idUP3);
      setValue("pasokan_cadangan_gardu_induk", idUP3); // Store id_trafo_gi in a state variable
      } catch (error) {
      console.error("Error fetching Trafo data:", error);
    }
  };
    
  useEffect(() => {
      if (selectedGICadanganId) {
        console.log("Selected Penyulang ID:", selectedGICadanganId);
        fetchGICadanganData(selectedGICadanganId); // Panggil di sini
      }
    }, [selectedGICadanganId]);  
   
  ////************Ini yang nge link untuk GI dan Trafo Utama*/
  const [selectedTrafoGi, setSelectedTrafoGi] = useState<string | null>(null);
  const [selectedoGi, setSelectedoGi] = useState<string | null>(null);
  const [namaselectedTrafoGi, setnamaSelectedTrafoGi] = useState<string | null>(null);
  const [namaselectedoGi, setnamaSelectedoGi] = useState<string | null>(null);

  const fetchTrafoGIData = async (penyulangId: any) => {
      try {
        const req: any = await getAllByPath(
          `${API_PATH().master.jaringan.ref_lokasi}/${penyulangId}`,
          {},
          source.token
        );
        console.log("API response:", req); // Inspect API response
  
        //Trafo
        const idTrafoGi = req?.results?.id_parent_lokasi || null; // Update this based on actual response structure
        const namaTrafoGi = req?.results?.parent_lokasi || null; // Update this based on actual response structure
        console.log("Extracted id_trafo_gi:", idTrafoGi);
        setSelectedTrafoGi(idTrafoGi); // Store id_trafo_gi in a state variable
        setnamaSelectedTrafoGi(namaTrafoGi); // Store id_trafo_gi in a state variable
  
        //GI
        const idGi = req?.results?.id_gardu_induk || null; // Update this based on actual response structure
        const namaGi = req?.results?.gardu_induk || null; // Update this based on actual response structure
        console.log("Extracted id_gardu_induk:", idGi);
        setSelectedoGi(idGi); // Store id_trafo_gi in a state variable
        setnamaSelectedoGi(namaGi); // Store id_trafo_gi in a state variable
  
      } catch (error) {
        console.error("Error fetching Trafo data:", error);
      }
    };
  useEffect(() => {
      if (selectedPenyulangUtamaId) {
        console.log("Selected Penyulang ID:", selectedPenyulangUtamaId);
        fetchTrafoGIData(selectedPenyulangUtamaId);
        }
    }, [selectedPenyulangUtamaId]);
    
  // Effect to update form field when selectedTrafoGi changes
    useEffect(() => {
      if (selectedTrafoGi) {
        setValue("id_pas_utama_trafo", selectedTrafoGi); // Set form value for trafo_id
      }
    }, [selectedTrafoGi, setValue]); // Tambahkan setValue sebagai dependency
  
    useEffect(() => {
      if (selectedoGi) {
        setValue("id_pas_utama_gardu_induk", selectedoGi); // Set form value for trafo_id
      }
    }, [selectedoGi, setValue]); // Tambahkan setValue sebagai dependency
  
    // Effect to update form field when selectedTrafoGi changes
    useEffect(() => {
      if (namaselectedTrafoGi) {
        setValue("pasokan_utama_trafo", namaselectedTrafoGi); // Set form value for trafo_id
      }
    }, [namaselectedTrafoGi, setValue]); // Tambahkan setValue sebagai dependency
  
    useEffect(() => {
      if (namaselectedoGi) {
        setValue("pasokan_utama_gardu_induk", namaselectedoGi); // Set form value for trafo_id
      }
    }, [namaselectedoGi, setValue]); // Tambahkan setValue sebagai dependency
    
  ////************Ini yang nge link untuk GI dan Trafo Cadangan*/
  const [selectedTrafoGiCadangan, setSelectedTrafoGiCadangan] = useState<string | null>(null);
  const [selectedoGiCadangan, setSelectedoGiCadangan] = useState<string | null>(null);
  const [namaselectedTrafoGiCadangan, setnamaSelectedTrafoGiCadangan] = useState<string | null>(null);
  const [namaselectedoGiCadangan, setnamaSelectedoGiCadangan] = useState<string | null>(null);
     
  const fetchTrafoGICadanganData = async (penyulangId: any) => {
      try {
        const req: any = await getAllByPath(
          `${API_PATH().master.jaringan.ref_lokasi}/${penyulangId}`,
          {},
          source.token
        );
        console.log("API response:", req); // Inspect API response
  
        //Trafo
        const idTrafoGi = req?.results?.id_parent_lokasi || null; // Update this based on actual response structure
        const namaTrafoGi = req?.results?.parent_lokasi || null; // Update this based on actual response structure
        console.log("Extracted id_trafo_gi:", idTrafoGi);
        setSelectedTrafoGiCadangan(idTrafoGi); // Store id_trafo_gi in a state variable
        setnamaSelectedTrafoGiCadangan(namaTrafoGi); // Store id_trafo_gi in a state variable
  
        //GI
        const idGi = req?.results?.id_gardu_induk || null; // Update this based on actual response structure
        const namaGi = req?.results?.gardu_induk || null; // Update this based on actual response structure
        console.log("Extracted id_gardu_induk:", idGi);
        setSelectedoGiCadangan(idGi); // Store id_trafo_gi in a state variable
        setnamaSelectedoGiCadangan(namaGi); // Store id_trafo_gi in a state variable
  
      } catch (error) {
        console.error("Error fetching Trafo data:", error);
      }
    };
  useEffect(() => {
      if (selectedPenyulangCadanganId) {
        console.log("Selected Penyulang ID:", selectedPenyulangCadanganId);
        fetchTrafoGICadanganData(selectedPenyulangCadanganId);
        }
    }, [selectedPenyulangCadanganId]);
    
  // Effect to update form field when selectedTrafoGiCadangan changes
    useEffect(() => {
      if (selectedTrafoGiCadangan) {
        setValue("id_pas_cadangan_trafo", selectedTrafoGiCadangan); // Set form value for trafo_id
      }
    }, [selectedTrafoGiCadangan, setValue]); // Tambahkan setValue sebagai dependency
  
    useEffect(() => {
      if (selectedoGiCadangan) {
        setValue("id_pas_cadangan_gardu_induk", selectedoGiCadangan); // Set form value for trafo_id
      }
    }, [selectedoGiCadangan, setValue]); // Tambahkan setValue sebagai dependency
    
  // Effect to update form field when selectedTrafoGiCadangan changes
    useEffect(() => {
      if (namaselectedTrafoGiCadangan) {
        setValue("pasokan_cadangan_trafo", namaselectedTrafoGiCadangan); // Set form value for trafo_id
      }
    }, [namaselectedTrafoGiCadangan, setValue]); // Tambahkan setValue sebagai dependency
  
    useEffect(() => {
      if (namaselectedoGiCadangan) {
        setValue("pasokan_cadangan_gardu_induk", namaselectedoGiCadangan); // Set form value for trafo_id
      }
    }, [namaselectedoGiCadangan, setValue]); // Tambahkan setValue sebagai dependency
    
  const KategoriPelangganOptions: any = [
    { label: 'TT', value: 'TT' },
    { label: 'TM', value: 'TM' },
    { label: 'TR', value: 'TR' }
  ]

  const { errors }: any = formState || {};

  const onSubmitForm = (data: any) => {
    const params = { ...data };
    setDataParams(params);
  };
  

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={PelangganVIPField}
        path={path}
        customLabel='state'
        onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            <Col md='6'>
              <FormInputControl
                required={true}
                labelName='pelanggan'
                type='text'
                register={register('pelanggan')}
                isInvalid={errors?.pelanggan as boolean | undefined}
                message={errors?.pelanggan?.message}
                placeholder='pelanggan'
              />
            </Col>
          </Row>
          <Row className='mb-3'>
            <Col md='6'>
              <FormInputControl
                labelName='ID Pelanggan'
                type='text'
                register={register('id_pelanggan')}
                isInvalid={errors?.id_pelanggan}
                message={errors?.id_pelanggan?.message}
                placeholder='ID Pelanggan'
              />
            </Col>

            <Col md='6'>
              <FormInputControl
                labelName='Gardu'
                type='text'
                register={register('gardu')}
                isInvalid={errors?.gardu}
                message={errors?.gardu?.message}
                placeholder='Gardu'
              />
            </Col>
          </Row>

          <Row className='mb-3'>
            <Col md='6'>
              <FormInputControl
                labelName='Daya (kVA)'
                type='number'
                register={register('daya_kva')}
                isInvalid={errors?.daya_kva}
                message={errors?.daya_kva?.message}
                placeholder='Daya (kVA)'
              />
            </Col>

            <Col md='6'>
              <FormInputControl
                labelName='Layanan Lapis'
                type='number'
                register={register('layanan_lapis')}
                isInvalid={errors?.layanan_lapis}
                message={errors?.layanan_lapis?.message}
                placeholder='Layanan Lapis'
              />
            </Col>
          </Row>

          <Row className='mb-3'>
            <Col md='6'>
              <FormInputControl
                labelName='Kategori'
                type='text'
                register={register('kategori')}
                isInvalid={errors?.kategori}
                message={errors?.kategori?.message}
                placeholder='Kategori'
              />
            </Col>
            <Col md='6'>
              {/* <FormInputControl
                labelName='UP3'
                type='text'
                register={register('up3')}
                isInvalid={errors?.up3}
                message={errors?.up3?.message}
                placeholder='up3'
              /> */}
              <Form.Label>
                UP3
              </Form.Label>
              <SelectAsyncDynamic
                fieldName="id_up3"
                control={control}
                errors={errors}
                labelField={"nama_lokasi"}
                valueField={"id_ref_lokasi"}
                pathServiceName={"master.jaringan.ref_lokasi"}
                queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().up3 }}
                setValue={setValue}
              ></SelectAsyncDynamic>
            </Col>
          </Row>

          <hr />

          <h6>Pasokan Utama</h6>

          <Row className='mb-3'>
            <Col md='6'>
              {/* <FormInputControl
                labelName='Penyulang'
                type='text'
                register={register('pasokan_utama_penyulang')}
                isInvalid={errors?.pasokan_utama_penyulang}
                message={errors?.pasokan_utama_penyulang?.message}
                placeholder='Penyulang Utama'
              /> */}
              <Form.Label>
                Penyulang
              </Form.Label>
              <SelectAsyncDynamic
                fieldName="id_pas_utama_penyulang"
                control={control}
                errors={errors}
                labelField={"nama_lokasi"}
                valueField={"id_ref_lokasi"}
                pathServiceName={"master.jaringan.ref_lokasi"}
                queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,page:1,limit:100 }}
                setValue={setValue}
              ></SelectAsyncDynamic>
            </Col>

            <Col md='6'>
              {/* <FormInputControl
                labelName='Trafo'
                type='text'
                register={register('pasokan_utama_trafo')}
                isInvalid={errors?.pasokan_utama_trafo}
                message={errors?.pasokan_utama_trafo?.message}
                placeholder='Trafo Utama'
              /> */}
              <Form.Label>
                Trafo GI
              </Form.Label>
              <SelectAsyncDynamic
                fieldName="id_pas_utama_trafo"
                control={control}
                errors={errors}
                labelField={"nama_lokasi"}
                valueField={"id_ref_lokasi"}
                pathServiceName={"master.jaringan.ref_lokasi"}
                queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gi,page:1,limit:100 }}
                setValue={setValue}
              ></SelectAsyncDynamic>
            </Col>
          </Row>

          <Row className='mb-3'>
            <Col md='6'>
              {/* <FormInputControl
                labelName='Gardu Induk'
                type='text'
                register={register('pasokan_utama_gardu_induk')}
                isInvalid={errors?.pasokan_utama_gardu_induk}
                message={errors?.pasokan_utama_gardu_induk?.message}
                placeholder='Gardu Induk'
              /> */}
              <Form.Label>
                Gardu Induk
              </Form.Label>
              <SelectAsyncDynamic
                fieldName="id_pas_utama_gardu_induk"
                control={control}
                errors={errors}
                labelField={"nama_lokasi"}
                valueField={"id_ref_lokasi"}
                pathServiceName={"master.jaringan.ref_lokasi"}
                queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,page:1,limit:100 }}
                setValue={setValue}
              ></SelectAsyncDynamic>
            </Col>

            <Col md='6'>
              <FormInputControl
                labelName='Subsistem'
                type='text'
                register={register('pasokan_utama_subsistem')}
                isInvalid={errors?.pasokan_utama_subsistem}
                message={errors?.pasokan_utama_subsistem?.message}
                placeholder='Subsistem'
              />
            </Col>
          </Row>

          <hr />

          <h6>Pasokan Cadangan</h6>

          <Row className='mb-3'>
            <Col md='6'>
              {/* <FormInputControl
                labelName='Penyulang'
                type='text'
                register={register('pasokan_cadangan_penyulang')}
                isInvalid={errors?.pasokan_cadangan_penyulang}
                message={errors?.pasokan_cadangan_penyulang?.message}
                placeholder='Penyulang Cadangan'
              /> */}
              <Form.Label>
                Penyulang
              </Form.Label>
              <SelectAsyncDynamic
                fieldName="id_pas_cadangan_penyulang"
                control={control}
                errors={errors}
                labelField={"nama_lokasi"}
                valueField={"id_ref_lokasi"}
                pathServiceName={"master.jaringan.ref_lokasi"}
                queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,page:1,limit:100 }}
                setValue={setValue}
              ></SelectAsyncDynamic>
            </Col>

            <Col md='6'>
              {/* <FormInputControl
                labelName='Trafo'
                type='text'
                register={register('pasokan_cadangan_trafo')}
                isInvalid={errors?.pasokan_cadangan_trafo}
                message={errors?.pasokan_cadangan_trafo?.message}
                placeholder='Trafo Cadangan'
              /> */}
              <Form.Label>
                Trafo GI
              </Form.Label>
              <SelectAsyncDynamic
                fieldName="id_pas_cadangan_trafo"
                control={control}
                errors={errors}
                labelField={"nama_lokasi"}
                valueField={"id_ref_lokasi"}
                pathServiceName={"master.jaringan.ref_lokasi"}
                queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gi,page:1,limit:100 }}
                setValue={setValue}
              ></SelectAsyncDynamic>
            </Col>
          </Row>

          <Row className='mb-3'>
            <Col md='6'>
              {/* <FormInputControl
                labelName='Gardu Induk'
                type='text'
                register={register('pasokan_cadangan_gardu_induk')}
                isInvalid={errors?.pasokan_cadangan_gardu_induk}
                message={errors?.pasokan_cadangan_gardu_induk?.message}
                placeholder='Gardu Induk Cadangan'
              /> */}
              <Form.Label>
                Gardu Induk
              </Form.Label>
              <SelectAsyncDynamic
                fieldName="id_pas_cadangan_gardu_induk"
                control={control}
                errors={errors}
                labelField={"nama_lokasi"}
                valueField={"id_ref_lokasi"}
                pathServiceName={"master.jaringan.ref_lokasi"}
                queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,page:1,limit:100 }}
                setValue={setValue}
              ></SelectAsyncDynamic>
            </Col>

            <Col md='6'>
              <FormInputControl
                labelName='Subsistem'
                type='text'
                register={register('pasokan_cadangan_subsistem')}
                isInvalid={errors?.pasokan_cadangan_subsistem}
                message={errors?.pasokan_cadangan_subsistem?.message}
                placeholder='Subsistem Cadangan'
              />
            </Col>
          </Row>

          <hr />

          <Row className='mb-3'>
            <Col md='6'>
              <FormInputControl
                labelName='Backup Genset (kVA)'
                type='text'
                register={register('backup_genset_kva')}
                isInvalid={errors?.backup_genset_kva}
                message={errors?.backup_genset_kva?.message}
                placeholder='Contoh: 2x1000 kVA'
              />
            </Col>
            <Col md='6'>
              <Form.Label>Kategori Pelanggan</Form.Label>
              <SelectFormStatic
                options={KategoriPelangganOptions}
                fieldName='kategori_pelanggan'
                placeholder='Pilih...'
                errors={errors}
                control={control}
              />
            </Col>
          </Row>


          <Form.Group className='mt-4'>
            <Button type='submit' variant='primary' isLoading={loading}>
              Save
            </Button>
            <ButtonCancel />
          </Form.Group>
        </Form>
      </FormData>
    </>
  );
}
