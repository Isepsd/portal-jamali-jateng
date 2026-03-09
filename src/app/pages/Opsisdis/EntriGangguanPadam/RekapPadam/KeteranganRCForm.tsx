// import {  STATUS_PADAM,OPTION_PROTEKSI} from "@app/configs/select-options/rekap_padam.select";
import {  KET_RC_PENGUSUTAN,KET_RC_STATUS_START,KET_RC_STATUS_END} from "@app/configs/select-options/rekap_padam.select";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";

import React, { useEffect } from "react";
import { useWatch } from "react-hook-form";
import {  Col, Row, Form  } from "react-bootstrap";
import CardWidget from '@app/components/Card/CardWidgetBlack';
// import { getAllByPath } from "@app/services/main.service";
// import { API_PATH } from "@app/services/_path.service";
// import axios from "axios";

interface KeteranganRCForm {
  control: any
  errors: any
  register: any
  watch: any
  setValue?: any
  getValues?: any
  
}

export default function KeteranganRCForm({
  control,
  errors,
  setValue,
  // getValues,
  // register,
  
}: KeteranganRCForm) {

  const watch_pengusutan = useWatch({ control, name: "ket_rc_pengusutan" });
  const watch_penormalan = useWatch({ control, name: "ket_rc_penormalan" });
  
  useEffect(() => {
    // Pengusutan → pengaruh ke Status Start
    if (watch_pengusutan === "NORMAL BISA RC") {
      setValue("ket_rc_status_start", "RC");
    } else {
      setValue("ket_rc_status_start", "LOKAL");
    }

    // Penormalan → pengaruh ke Status End
    if (watch_penormalan === "NORMAL BISA RC") {
      setValue("ket_rc_status_end", "RC");
    } else {
      setValue("ket_rc_status_end", "LOKAL");
    }
  }, [watch_pengusutan, watch_penormalan, setValue]);
  
  return (

    <>
    
        <Col md={3} sm>
        {/* <CardWidget className="mb-4" title='Peralatan'> */}
        <CardWidget className="mb-4 card-bordered" title='Keterangan RC'>
        
          <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>
            Pengusutan
            </Form.Label>
            <Col md={8}>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName={`ket_rc_pengusutan`}
                options={KET_RC_PENGUSUTAN}
              />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>
            Status Start
            </Form.Label>
            <Col md={8}>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName={`ket_rc_status_start`}
                options={KET_RC_STATUS_START}
              />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>
            Penormalan
            </Form.Label>
            <Col md={8}>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName={`ket_rc_penormalan`}
                options={KET_RC_PENGUSUTAN}
              />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className='mb-3'>
            <Form.Label column md={4}>
            Status End
            </Form.Label>
            <Col md={8}>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName={`ket_rc_status_end`}
                options={KET_RC_STATUS_END}
              />
            </Col>
          </Form.Group>
          </CardWidget>
        </Col>
     
    </>
  )
}