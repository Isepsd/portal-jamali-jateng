import React, { useState, useEffect, useRef } from "react";
import { Tab, Tabs, Card, Col, Row, Modal, Button, Form } from "react-bootstrap";
import { head } from "lodash";
import qs from "query-string";
import { exportingData } from "@app/store/reducers/app";
import { useDispatch } from "react-redux";

/** COMPONENT */
// import TableDataJqxGridNew from "@app/modules/Table/TableDataJqxGridNew";
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNewButtonOutbox';
import Filter from "./SubSistemFilter_outbox";
import moment from "moment";

/** CONFIG */
import {
  OUTBOX_COLUMN,
} from "@app/configs/react-table/opsisdis/padam-penyulang/padam-penyulang";
import { OUTBOX_COLUMN_JQWidget } from "@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column";

/** SERVICE */
import { API_PATH } from "@app/services/_path.service";

const tabOptions = [
  {
    label: "Pesan",
    value: "beban_perjam",
    format: "DD/MM/YYYY HH:mm",
    pathService: API_PATH().master.fasop.whatsapp.log,
    // pathService: API_PATH().master.fasop.whatsapp.message,
    column: OUTBOX_COLUMN(),
    primaryKey: "id",
  },
];
// export default function Outbox({ optionCurrentUser }: any) {
export default function Outbox() {
  const queryParams = qs.parse(location.search);
  const dispatch = useDispatch();
  // const { currentUser } = useSelector((state: any) => state.auth);

  const [tabActive, setTabActive] = useState<string>(tabOptions[0]["value"]);
  const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0]);
  const dataSelected = useRef<any>();
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");
  const [errormessage, setErrorMessage] = useState("");

  // const handleOpenModal = () => setShowModal(true);
  const handleOpenModal = () => {
    console.log("Modal dibuka");
    setShowModal(true);
  };
  useEffect(() => {
    console.log("State showModal berubah:", showModal);
  }, [showModal]);
  
  const handleCloseModal = () => setShowModal(false);



  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        // LOG
        number: item?.number,
        id: item?.id,
        nama_kontak: item?.kontak?.nama,
        no_kontak: item?.kontak?.no_kontak,
        msg: item?.msg,
        datum_sent: item?.datum_sent,
        status_sent: item?.status_sent === 1 ? "Terkirim" : item?.status_sent === 2 ? "Tidak Terkirim" : "Pending",
        datum_created: item?.datum_created,
        pesan_error: item?.pesan_error,
      });
    });
    return dataTableValue;
  };

  const [filterValues, setFilterValues] = useState<any>({
    datum_after: moment().subtract(1, "day").format("YYYY-MM-DD HH:mm:ss"),
    datum_before: moment().format("YYYY-MM-DD HH:mm:ss"),

    msg: null,
    // id_pusat:
    //   optionCurrentUser?.level == "PUSAT"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__pusat,
    // id_regional:
    //   optionCurrentUser?.level == "REGIONAL"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__regional,
    // id_pemilik:
    //   optionCurrentUser?.level == "UNIT_INDUK"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__pemilik,
    // id_pengelola:
    //   optionCurrentUser?.level == "UP2D" || optionCurrentUser?.level == "UP3"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__pengelola,
    // id_sub_pengelola:
    //   optionCurrentUser?.level == "ULP"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__subpengelola,
  });

  const handleFilterChange = (newFilterValues: any) => {
    setFilterValues(newFilterValues);
  };


  useEffect(() => {
    const active: any = head(
      tabOptions.filter((x: any) => x.value == tabActive)
    );
    setTabActiveConf(active);
    dispatch(exportingData(null));
  }, [tabActive]);

  const handleRowSelected = (data: any) => {
    dataSelected.current = data.current;
    setMessage(dataSelected?.current?.msg); // mengisi data pesan
    setErrorMessage(dataSelected?.current?.pesan_error); // mengisi data pesan
    // handleOpenModal(); // membuka modal
  };

  const handleView = (data: any) => {
    console.log("Data yang diterima di handleView:", data);
    handleOpenModal();
  };
  

  return (
    <>
      <Row>
        <Col md={12} className="mb-4 mt-4 position-static">
          <Card className="card-widget position-static">
            <Card.Body>
              <Tabs
                defaultActiveKey="1"
                activeKey={tabActive}
                onSelect={(k: any) => setTabActive(k)}
                className="mb-3 tab-sm"
              >
                {tabOptions.map((tab: any) => (
                  <Tab key={tab.value} eventKey={tab.value} title={tab.label} />
                ))}
              </Tabs>
              <div>
                <Filter
                  onFilterChange={handleFilterChange}
                // optionCurrentUser={currentUser}
                // optionCurrentUser={currentUser}
                />
              </div>
              <hr />
            </Card.Body>
            {Object.keys(queryParams).length > 0 && (
              <Card.Body>
                {tabActive == "beban_perjam" && (
                  <TableDataJqxGridNew
                    //LOG
                    path={API_PATH().master.fasop.whatsapp.log}
                    dataFieldsColsConfig={OUTBOX_COLUMN_JQWidget()}
                    autorowheight={false}
                    primaryKey={tabActiveConf.primaryKey}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    SetView
                    onClickSetView={handleView}
                    onRowSelected={handleRowSelected}
                    filterParams={{
                      ...filterValues,
                    }}
                  />
                )}
              </Card.Body>
            )}
          </Card>
        </Col>
      </Row>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Pesan</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="formMessage">
              <Form.Label>Pesan</Form.Label>
              <Form.Control
                as="textarea"
                rows={20}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="formMessage">
              <Form.Label>Response Gateway WA</Form.Label>
              <Form.Control
                as="textarea"
                rows={10}
                value={errormessage}
                onChange={(e) => setErrorMessage(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Tutup
          </Button>
        </Modal.Footer>
      </Modal>

    </>
  );
}
