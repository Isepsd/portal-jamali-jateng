import React, { useState } from "react";
import { Card, Col, Form, Row } from "react-bootstrap";
import { useForm, useWatch } from "react-hook-form";

import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLD";
import TableUpdateJaringanTree from '@app/modules/APKT/TableUpdateJaringanTreeNEw';
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
// import FiltersForm from "@app/modules/Filters/FilterFormMontor";

export default function FilterMonGar() {
  const JENIS_LAYANAN = [
    { value: "GI", label: "Gardu Induk" },
    { value: "Trafo GI", label: "TRAFO GI" },
    { value: "Penyulang", label: "Penyulang" },
    { value: "GD", label: "Gardu Distribusi" },
    { value: "TFGD", label: "Trafo GD" },
  ];
  const findTrafoGD = (nodes: any[]): any[] => {
  if (!Array.isArray(nodes)) return [];
  let result: any[] = [];
  for (const node of nodes) {
    if (node.jenis_lokasi?.toUpperCase() === "TRAFO GD") {
      result.push(node);
    }
    if (node.subRows?.length) {
      result = result.concat(findTrafoGD(node.subRows));
    }
  }
  return result;
};
const [rowSelectedInduk, setRowSelectedInduk] = useState<any[]>([]);
const handleSelectedRows = (checkedRows: any[]) => {
  const allowedInduk = ["PENYULANG","GARDU DISTRIBUSI","TRAFO GI","KP","GARDU INDUK"];
  const selectedIndukRows = checkedRows.filter((row) =>
    allowedInduk.includes(row.jenis_lokasi?.toUpperCase())
  );

  const rowSelectedData = selectedIndukRows.map((induk) => ({
    induk: {
      nama_lokasi: induk.nama_lokasi,
      jenis_lokasi: induk.jenis_lokasi,
      id_ref_lokasi: induk.id,
      point_number: induk.point_number,
    },
    children: findTrafoGD(induk.subRows || []).map((child) => ({
      nama_lokasi: child.nama_lokasi,
      jenis_lokasi: child.jenis_lokasi,
      id_ref_lokasi: child.id,
      point_number: child.point_number,
      ssot_number: child.ssot_number,
    }))
  }));

  setRowSelectedInduk(rowSelectedData);
};
  /** FORM HANDLE */
  const {setValue, control, formState: { errors } } = useForm({
    defaultValues: {
      root_asset: "",
      id_ref_lokasi: null,
    },
  });

  const rootAsset: any = useWatch({ control, name: "root_asset" });
  const selectedLokasi: any = useWatch({ control, name: "id_ref_lokasi" });

  /** Filter untuk table hanya dikirim jika lokasi dipilih */
  const filterParams = selectedLokasi ? { id_ref_lokasi: selectedLokasi, root_asset: rootAsset } : null;

  return (
   
      <Form noValidate>
        <Row className="align-items-end">
        <Card className="mb-4 shadow-sm">
<Card.Header className="d-flex align-items-center">
  <i className="fa fa-filter me-2" aria-hidden="true"></i>
  <span style={{ fontWeight: 'bold' }}>Filter Tree Jaringan</span>
</Card.Header>
  <Card.Body>
    <Row className="align-items-end">
      {/* Root Asset */}
      <Col md={2}>
        <Form.Group>
          <Form.Label>Root Asset</Form.Label>
          <SelectFormStatic
            control={control}
            fieldName="root_asset"
            placeholder="--Pilih Layanan--"
            isClearable
            options={JENIS_LAYANAN}
            errors={errors}
          />
        </Form.Group>
      </Col>

      {/* Conditional Lokasi */}
      {rootAsset === "GD" && (
        <Col md={2}>
          <Form.Group>
            <Form.Label>Gardu distribusi</Form.Label>
              <SelectAsyncDynamic
                  fieldName="id_ref_lokasi"
                  // fieldNameParent="id_parent_lokasi"
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  queryParams={{ 
                    page:1,
                    limit:10,
                    sort_by:"nama_lokasi",
                    id_ref_jenis_lokasi: JENIS_LOKASI().gardu_distribusi,
             
                  }}
                  setValue={setValue}
                  // isDisabled={!watchSegment}
      
                ></SelectAsyncDynamic>
          </Form.Group>
        </Col>
      )}

      {rootAsset === "Trafo GI" && (
        <Col md={2}>
          <Form.Group>
            <Form.Label>TRAFO GI</Form.Label>
            <SelectAsyncDynamic
              fieldName="id_ref_lokasi"
              control={control}
              labelField="nama_lokasi"
              valueField="id_ref_lokasi"
              pathServiceName="master.jaringan.ref_lokasi"
              queryParams={{
                page: 1,
                limit: 10,
                sort_by: "nama_lokasi",
                id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gi,
              }}
              errors={errors}
            />
          </Form.Group>
        </Col>
      )}

      {rootAsset === "GI" && (
        <Col md={2}>
          <Form.Group>
            <Form.Label>GARDU INDUK</Form.Label>
            <SelectAsyncDynamic
              fieldName="id_ref_lokasi"
              control={control}
              labelField="nama_lokasi"
              valueField="id_ref_lokasi"
              pathServiceName="master.jaringan.ref_lokasi"
              queryParams={{
                page: 1,
                limit: 10,
                sort_by: "nama_lokasi",
                id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,
              }}
              errors={errors}
            />
          </Form.Group>
        </Col>
      )}

      {rootAsset === "Penyulang" && (
        <Col md={2}>
          <Form.Group>
            <Form.Label>PENYULANG</Form.Label>
            <SelectAsyncDynamic
              fieldName="id_ref_lokasi"
              control={control}
              labelField="nama_lokasi"
              valueField="id_ref_lokasi"
              pathServiceName="master.jaringan.ref_lokasi"
              queryParams={{
                page: 1,
                limit: 10,
                sort_by: "nama_lokasi",
                id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,
              }}
              errors={errors}
            />
          </Form.Group>
        </Col>
      )}

      {rootAsset === "TFGD" && (
        <Col md={2}>
          <Form.Group>
            <Form.Label>TRAFO GD</Form.Label>
            <SelectAsyncDynamic
              fieldName="id_ref_lokasi"
              control={control}
              labelField="nama_lokasi"
              valueField="id_ref_lokasi"
              pathServiceName="master.jaringan.ref_lokasi"
              queryParams={{
                page: 1,
                limit: 10,
                sort_by: "nama_lokasi",
                id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gd,
              }}
              errors={errors}
            />
          </Form.Group>
        </Col>
      )}
    </Row>
  </Card.Body>
</Card>

          {/* Table Tree */}
        
           <Col md={12} className="mt-3">
          {/* Warning Info */}
          {/* <div
            style={{
              backgroundColor: "#fff3cd",
              border: "1px solid #ffeeba",
              color: "#856404",
              padding: "0.75rem 1rem",
              borderRadius: "0.375rem",
              marginBottom: "1rem",
              fontSize: "0.9rem",
              fontWeight: "500",
            }}
          >
            ⚠️ Saat ingin mengirim <b>1 penyulang</b>, pastikan <b>tree tabel dalam keadaan tertutup</b>.
          </div> */}

          <TableUpdateJaringanTree
            filterparams={filterParams}
            onCheckedRows={handleSelectedRows}
            rowSelectedInduk={rowSelectedInduk}
          />
        </Col>

        
        </Row>
      </Form>
  
  );
}
