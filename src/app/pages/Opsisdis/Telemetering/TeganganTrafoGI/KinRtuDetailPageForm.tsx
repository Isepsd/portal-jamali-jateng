import React, { useEffect, useState } from 'react';
import { Row, Col, Form, Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';

import { getAllByPath, putByPath } from "@app/services/main.service";
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function KinRtuDetailPageForm({ handleClose, filterValues }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [id_roles, setid_roles] = useState<any>([]);
  const source = axios.CancelToken.source();
  const [searchParams] = useSearchParams();
  const idRefLokasiGi = searchParams.get('__ref_lokasi_gi') || '';
  const { currentUser } = useSelector((state: any) => state.auth);
  
  const getAllData = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    try {
      const params = {
        page: 1,
        limit: 100,
        id_ref_lokasi_gi: idRefLokasiGi,
        ...filterValues
      };

      const req: any = await getAllByPath(API_PATH().opsisdis.pengukuran_beban.teg_trafo_gi_non_ktt, params, source.token);

      if (req?.results && Array.isArray(req.results)) {
        setid_roles(req.results);
      } else {
        setid_roles([]);
      }
    } catch (err: any) {
      console.error("Error fetching data:", err);
      setid_roles([]);
    } finally {
      setLoading(false);
    }
  };

  const validationSchema = Yup.object().shape({
    rekon: Yup.string().nullable().transform((_, v) => (v === '1' ? '1' : '0')),
    kesimpulan_rekon: Yup.string().nullable(),
    keterangan: Yup.string().nullable(),
    performance_rekon: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({ rekon: '1' });
  const { register, handleSubmit, formState } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });

  const { errors }: any = formState || {};

  const onSubmitForm = async () => {
    if (Array.isArray(id_roles)) {
      setLoading(true);
      try {
        await Promise.all(
          id_roles.map(async (item: any) => {
            const prFields: any = {};
            for (let i = 0; i < 48; i++) {
              const hour = String(Math.floor(i / 2)).padStart(2, '0');
              const minute = i % 2 === 0 ? '00' : '30';
              const key = `${hour}${minute}`;
              prFields[`pr${key}`] = item[`pr${key}`];
            }

            const updatePayload = {
              ...prFields,
              id_user_update: currentUser?.id_user,
              id_parent_lokasi: item?.id_parent_lokasi,
              id_lokasi: item?.id_lokasi,
              no_urut_cell: item?.no_urut_cell,
              datum: filterValues?.datum,
            };

            const itemId = item?.id || item?.ids;

            await putByPath(
              API_PATH().opsisdis.pengukuran_beban.teg_trafo_gi_non_ktt,
              updatePayload,
              itemId,
              source.token
            );
          })
        );

        alert("Semua data berhasil diperbarui.");
        handleClose();
      } catch (error) {
        console.error("Gagal update:", error);
        alert("Terjadi kesalahan saat menyimpan data.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleChangeCellValue = (rowIndex: number, key: string, value: string) => {
    setid_roles((prev: any[]) => {
      const updated = [...prev];
      updated[rowIndex] = {
        ...updated[rowIndex],
        [key]: value,
      };
      return updated;
    });
  };

  useEffect(() => {
    getAllData();
  }, []);

  return (
    <>
      <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
        <Modal.Body>
          <Row className="mb-3">
            <Col md="12">
              <Form.Group className="mt-3 d-flex align-items-center" controlId="performance_rekon">
                <Form.Label className="mb-0" style={{ minWidth: '120px' }}>
                  Availability Rekon
                </Form.Label>
                <div className="d-flex align-items-center flex-grow-1">
                  <span className="mx-2">:</span>
                  <Form.Control {...register('performance_rekon')} isInvalid={errors.performance_rekon} />
                  <Form.Control.Feedback type="invalid">{errors?.performance_rekon?.message}</Form.Control.Feedback>
                </div>
              </Form.Group>
            </Col>
          </Row>

          {Array.isArray(id_roles) && id_roles.length > 0 && (
            <Form.Group className="mt-4">
              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead>
                    <tr>
                      <th>Lokasi</th>
                      <th>Gardu Induk</th>
                      <th>No Urut Cell</th>
                      <th>I Max</th>
                      {Array.from({ length: 48 }).map((_, index) => {
                        const hour = String(Math.floor(index / 2)).padStart(2, '0');
                        const minute = index % 2 === 0 ? '00' : '30';
                        const label = `${hour}:${minute}`;
                        return (
                          <th key={`col-${label}`} colSpan={2} className="text-center">
                            {label}
                          </th>
                        );
                      })}
                    </tr>
                    <tr>
                      <th>Parameter</th>
                      <th></th>
                      <th></th>
                      <th></th>
                      {Array.from({ length: 48 }).map((_, index) => (
                        <React.Fragment key={`row-header-${index}`}>
                          <th className="text-center">Teg. Primer (Kv)</th>
                          <th className="text-center">Teg. Sekunder (Kv)</th>
                        </React.Fragment>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {id_roles.map((item: any, rowIdx: number) => (
                      <tr key={`data-row-${rowIdx}`}>
                        <td>{item?.nama_lokasi || `Data #${rowIdx + 1}`}</td>
                        <td>{item?.nama_gardu_induk || '-'}</td>
                        <td>{item?.no_urut_cell || '-'}</td>
                        <td>{item?.i_max || '-'}</td>
                        {Array.from({ length: 48 }).map((_, index) => {
                          const hour = String(Math.floor(index / 2)).padStart(2, '0');
                          const minute = index % 2 === 0 ? '00' : '30';
                          const key = `${hour}${minute}`;
                          return (
                            <React.Fragment key={`cell-${key}`}>
                              <td className="text-center">
                                <Form.Control
                                  value={item[`pr${key}`] ?? ''}
                                  onChange={(e) => handleChangeCellValue(rowIdx, `pr${key}`, e.target.value)}
                                  className="text-center"
                                />
                              </td>
                              <td className="text-center">
                                <Form.Control
                                  value={item[`sk${key}`] ?? ''}
                                  onChange={(e) => handleChangeCellValue(rowIdx, `sk${key}`, e.target.value)}
                                  className="text-center"
                                />
                              </td>
                            </React.Fragment>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Form.Group>
          )}
        </Modal.Body>

        <Modal.Footer>
          <ButtonCancel type="modal" onClick={handleClose} />
          <Button type="submit" variant="primary" disabled={loading}>
            Simpan
          </Button>
        </Modal.Footer>
      </Form>
    </>
  );
}
