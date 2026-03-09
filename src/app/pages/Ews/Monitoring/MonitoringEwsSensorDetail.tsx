/* eslint-disable no-unused-vars, @typescript-eslint/no-unused-vars */
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
// import Speedometer from "./Speedometer";
// import { Card, Row, Col, ProgressBar } from "react-bootstrap";
import { Card, Row, Col, Button } from "react-bootstrap";
import { getAllByPath } from "@app/services/main.service";
import { API_PATH } from "@app/services/_path.service";
import axios from "axios";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import qs from "query-string";

function MonitoringEwsSensor() {
  const source = axios.CancelToken.source();
  const [loading, setLoading] = useState(false);
  //   const [data, setData] = useState<any>(null); // Change initial state to null
  const navigate = useNavigate();
  // const { __idgi, __idjenis } = useParams();
  const queryParams = qs.parse(location.search);
  const [lokasi, setLokasi] = useState<any>(null);
  const [sensor, setSensor] = useState<any>(null);
  const [namaSensor, setNamaSensor] = useState<any>(null);
  let __idgi = queryParams?.__idgi ? queryParams?.__idgi : null;
  let __idjenis = queryParams?.__idjenis ? queryParams?.__idjenis : null;

  const getInfoSistem = async () => {
    // setLoading(true);

    try {
      if (__idgi) {
        const req: any = await getAllByPath(
          API_PATH().master.jaringan.ref_lokasi,
          {
            page: 1,
            limit: 1,
            sort_by: "nama_lokasi",
            id_ref_lokasi: __idgi,
            id_ref_jenis_lokasi: (JENIS_LOKASI() as any)["gardu_induk"],
          },
          source.token
        );
        const { results } = req;
        setLokasi(results[0]);
        console.log(results[0]);
        // setLoading(false);
      } else {
        // setLoading(false);
      }
    } catch (err: any) {
      //   setLoading(false);
      console.error("Error fetching system info:", err); // Log the error for debugging
    }
  };

  const getSensor = async () => {
    setLoading(true);
    try {
      if (__idjenis) {
        const req: any = await getAllByPath(
          API_PATH().master.ews.scd_ref_ews_jenis,
          {
            page: -1,
            limit: -1,
            id_scd_ref_ews_jenis: __idjenis,
            sort_by: "nama",
          },
          source.token
        );
        const { results } = req;
        //   console.log(results);
        setSensor(results); // Expecting results[0] to contain the data object
        setNamaSensor(results[0]);
        setLoading(false);
      } else {
        setLoading(false);
      }
    } catch (err: any) {
      setLoading(false);
      console.error("Error fetching system info:", err); // Log the error for debugging
    }
  };

  useEffect(() => {
    getInfoSistem();
    getSensor();
  }, []);

  const handleNavigate = (data: any) => {
    console.log("handleNavigate");
    console.log(data);
    if (data.id_scd_ref_ews_jenis !== "") {
      navigate(`../ews-mon-sensor-detail/${data.id_scd_ref_ews_jenis}`);
    }
    // if (routeDetail) {
    //   const kesimpulan =
    //     routeDetail === "Total RTU"
    //       ? "VALID"
    //       : routeDetail === "Total OOP"
    //       ? "INVALID"
    //       : "";
    //   navigate(routeDetail, { state: { kesimpulan } });
    // }
  };

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     getInfoSistem();
  //   }, 30000); // Update every 30 seconds

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <>
      {!loading && (
        <div>
          <Card className="mb-10">
            {/* <TopBarLoader isLoading={loading} /> */}
            <Card.Header>
              <Row className="text-center my-0">
                <Col xs={1} className="text-start">
                  <Button
                    className="me-2 btn btn-sm"
                    variant={"primary"}
                    onClick={() => navigate(-1)}
                  >
                    <i className="fa fa-arrow-left"></i>
                  </Button>
                </Col>
                <Col xs={11}>
                  <strong
                    className="text-center my-3"
                    style={{ fontSize: "1.15rem" }}
                  >
                    {namaSensor?.nama ?? ""} GARDU INDUK{" "}
                    {lokasi?.nama_lokasi ?? ""}
                  </strong>
                </Col>
              </Row>
            </Card.Header>
          </Card>

          <Row className="my-3">
            <TopBarLoader isLoading={loading} />

            {sensor && sensor?.length > 0 ? ( // Check if data and storage exist
              sensor.map((row: any, index: number) => {
                let warna = "rgb(45, 204, 34,1)";
                let blink = "none";
                if (index == 5) {
                  warna = "rgb(220, 53, 69)";
                  blink = "blink 1s infinite";
                }

                // sukses = rgb(45, 204, 34,1)
                // gagal = rgb(220, 53, 69)
                return (
                  <Col xs={12} md={3} key={index} className="mb-2">
                    <Card
                      style={{
                        height: "100px",
                        border: `1px solid rgb(203, 203, 203,1)`,
                        borderRadius: "8px",
                        boxShadow: "0 2px 10px rgba(0, 0, 0, .1)",
                        padding: "0px",
                        // background: `${warna}`,
                      }}
                    >
                      <Card.Body
                        onClick={() => handleNavigate(row)}
                        style={{
                          cursor: "pointer",
                        }}
                      >
                        <Col xs={12} md={12}>
                          <h6
                            className="fw-bold text-center"
                            style={{ fontSize: "13px" }}
                          >
                            {" "}
                            {row.nama}
                          </h6>
                        </Col>
                        <div
                          className="text-center align-items-center"
                          style={{
                            content: "",
                            height: "50px",
                            width: "50px",
                            // position: "absolute",
                            background: `${warna}`,
                            border: `2px solid ${warna}`,
                            borderRadius: "50%",
                            boxShadow: "0 2px 10px rgba(0, 0, 0, .1)",
                            padding: "0px",
                            // marginTop: "5px",
                            margin: "auto",
                            animation: `${blink}`,
                            // marginLeft: "-7px",
                            // left: "100px",
                          }}
                        ></div>
                        {/* <p className="mt-2 text-center">{`${row.kode_lokasi}`}</p> */}
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })
            ) : (
              <Col xs={12} md={12}>
                <Card className="mb-3 fixed-height-card card">
                  <Card.Body>
                    <p className="text-center">No information available.</p>
                  </Card.Body>
                </Card>
              </Col>
            )}
          </Row>
        </div>
      )}
    </>
  );
}

export default MonitoringEwsSensor;
