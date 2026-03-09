import React, { useEffect, useRef, useState } from "react";
import { Card, Col, Form, Row, Button } from "react-bootstrap";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLD";
import TableUpdateJaringanTreeEventKirimPornas from "@app/modules/APKT/TableUpdateJaringanTreeEventKirimPornas";
import InputGarduForm from "./InputGarduForm";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";

interface FilterType {
  root_asset: string;
  id_ref_lokasi: string | null;
}

interface FormValues {
  filters: FilterType[];
}

export default function FilterMonGar({
  handleSelectedRows,
  handleSelectTF,
  rowSelectedDetailtf,
}: any) {
  const JENIS_LAYANAN = [
    { value: "GI", label: "Gardu Induk" },
    { value: "Trafo GI", label: "Trafo GI" },
    { value: "Penyulang", label: "Penyulang" },
    { value: "GD", label: "Gardu Distribusi" },
  ];

  const { control, formState, setValue } = useForm<FormValues>({
    defaultValues: {
      filters: [{ root_asset: "", id_ref_lokasi: null }],
    },
  });

  const { errors }: any = formState || {};
  const { fields, append, remove } = useFieldArray({
    control,
    name: "filters",
  });
  const filters = useWatch({ control, name: "filters" });

  const prevRootAssets = useRef<string[]>([]);
  const [showInputGardu, setShowInputGardu] = useState(false);

  // Reset lokasi jika root_asset berubah
  useEffect(() => {
    if (!filters) return;

   filters.forEach((f:any, idx:any) => {
  const prevRoot = prevRootAssets.current[idx];
  if (f.root_asset && f.root_asset !== prevRoot) {
    // reset lokasi ke null, cast key ke any
    setValue(`filters.${idx}.id_ref_lokasi` as any, null);
  }
  prevRootAssets.current[idx] = f.root_asset;
});

  }, [filters, setValue]);

  // Update URL params setiap kali filters berubah
  useEffect(() => {
    if (!filters) return;

    const params = new URLSearchParams();

    filters.forEach((f, idx) => {
      if (f.id_ref_lokasi) {
        params.set(`id_jaringan_${idx}`, f.id_ref_lokasi); // selalu string

        let idJenisLokasi: string | null = null;
        switch (f.root_asset) {
          case "GD":
            idJenisLokasi = JENIS_LOKASI().gardu_distribusi;
            break;
          case "Trafo GI":
            idJenisLokasi = JENIS_LOKASI().trafo_gi;
            break;
          case "GI":
            idJenisLokasi = JENIS_LOKASI().gardu_induk;
            break;
          case "Penyulang":
            idJenisLokasi = JENIS_LOKASI().penyulang;
            break;
        }

        if (idJenisLokasi) {
          params.set(`id_ref_jenis_lokasi_${idx}`, idJenisLokasi);
        }
      }
    });

    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${params.toString()}`
    );
  }, [filters]);

  return (
    <Form noValidate>
      <Card className="mb-4 shadow-sm">
        <Card.Header className="d-flex align-items-center justify-content-between">
          <div>
            <i className="fa fa-filter me-2" aria-hidden="true"></i>
            <b>Filter Tree Jaringan</b>
          </div>
          <Button
            variant="success"
            size="sm"
            onClick={() => append({ root_asset: "", id_ref_lokasi: null })}
          >
            + Tambah Root
          </Button>
        </Card.Header>

        <Card.Body>
          {fields.map((item, index) => {
            const rootAsset = filters?.[index]?.root_asset;

            return (
              <Row key={item.id} className="align-items-end mb-3">
                <Col md={2}>
                  <Form.Group>
                    <Form.Label>Root Asset</Form.Label>
                    <SelectFormStatic
                      control={control}
                      fieldName={`filters.${index}.root_asset`}
                      placeholder="--Pilih Layanan--"
                      isClearable
                      options={JENIS_LAYANAN}
                      errors={errors}
                    />
                  </Form.Group>
                </Col>

                {rootAsset && (
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Lokasi</Form.Label>
                      <SelectAsyncDynamic
                        key={`${rootAsset}-${index}`} // ⬅️ unik key
                        fieldName={`filters.${index}.id_ref_lokasi`}
                        control={control}
                        labelField="nama_lokasi"
                        pathServiceName="master.jaringan.ref_lokasi"
                        queryParams={{
                          page: 1,
                          limit: 50,
                          sort_by: "nama_lokasi",
                          id_ref_jenis_lokasi:
                            rootAsset === "GD"
                              ? JENIS_LOKASI().gardu_distribusi
                              : rootAsset === "Trafo GI"
                              ? JENIS_LOKASI().trafo_gi
                              : rootAsset === "GI"
                              ? JENIS_LOKASI().gardu_induk
                              : rootAsset === "Penyulang"
                              ? JENIS_LOKASI().penyulang
                              : null,
                        }}
                        setValue={setValue}
                        valueField="id_ref_lokasi"
                        errors={errors}
                      />
                    </Form.Group>
                  </Col>
                )}

                <Col md="auto">
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => remove(index)}
                  >
                    Hapus
                  </Button>
                </Col>
              </Row>
            );
          })}
        </Card.Body>
      </Card>

      <Col md={12} className="mt-2">
    

        <div
          style={{
            background: "linear-gradient(135deg, #919797ff, #4682b4)",
            borderTopLeftRadius: "6px",
            borderTopRightRadius: "6px",
            padding: "6px 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "white",
            fontWeight: "600",
            fontSize: "15px",
            lineHeight: "1",
          }}
        >
          <span>Tree Jaringan</span>

          <Button
            variant="secondary"
            size="sm"
            style={{
              backgroundColor: "white",
              color: "#4682b4",
              fontWeight: 600,
              fontSize: "13px",
              padding: "4px 10px",
              borderRadius: "4px",
            }}
            onClick={() => setShowInputGardu((prev) => !prev)}
          >
            {showInputGardu ? "Batal" : "Tambah Gardu"}
          </Button>
        </div>

        {showInputGardu && (
          <div
            style={{
              border: "1px solid #dee2e6",
              borderTop: "none",
              padding: "10px",
              backgroundColor: "#f8f9fa",
            }}
          >
            <InputGarduForm
              handleSelectTF={handleSelectTF}
              rowSelectedDetailtf={rowSelectedDetailtf}
            />
          </div>
        )}

        <div
          style={{
            border: "1px solid #dee2e6",
            borderTop: showInputGardu ? "none" : "none",
            borderRadius: "0 0 6px 6px",
            backgroundColor: "#ffffff",
            overflow: "hidden",
          }}
        >
          <TableUpdateJaringanTreeEventKirimPornas
            filterparams={filters
              .filter((f) => f.id_ref_lokasi)
              .map((f) => f.id_ref_lokasi as string)} // pastikan string
            onCheckedRows={handleSelectedRows}
          />
        </div>
      </Col>
    </Form>
  );
}
