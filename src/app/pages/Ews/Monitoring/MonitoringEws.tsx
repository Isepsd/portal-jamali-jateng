/* eslint-disable no-unused-vars, @typescript-eslint/no-unused-vars */
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
// import Speedometer from "./Speedometer";
// import { Card, Row, Col, ProgressBar } from "react-bootstrap";
import { Card, Row, Col } from "react-bootstrap";
import { getAllByPath } from "@app/services/main.service";
import { API_PATH } from "@app/services/_path.service";
import axios from "axios";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import MonitoringEwsSensor from "./MonitoringEwsSensor";

function MonitoringEws() {
  const source = axios.CancelToken.source();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null); // Change initial state to null
  const [total, setTotal] = useState<any>(0);
  const navigate = useNavigate();

  const getInfoSistem = async () => {
    setLoading(true);
    try {
      const req: any = await getAllByPath(
        API_PATH().master.jaringan.ref_lokasi,
        {
          page: -1,
          limit: -1,
          sort_by: "nama_lokasi",
          jenis_layanan: "NON KTT",
          id_ref_jenis_lokasi: (JENIS_LOKASI() as any)["gardu_induk"],
        },
        source.token
      );
      const { results } = req;
      // console.log(results);
      setData(results); // Expecting results[0] to contain the data object
      setTotal(results.length);
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
      console.error("Error fetching system info:", err); // Log the error for debugging
    }
  };

  useEffect(() => {
    getInfoSistem();
  }, []);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     getInfoSistem();
  //   }, 30000); // Update every 30 seconds

  //   return () => clearInterval(interval);
  // }, []);

  const handleNavigate = (data: any) => {
    console.log("handleNavigate");
    console.log(data);
    if (data.id_ref_lokasi !== "") {
      navigate(`../ews-mon-sensor/${data.id_ref_lokasi}`);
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

  return (
    <>
      <Card
        className="mb-10"
        style={{
          marginTop: "-22px",
          // left: "100px",
        }}
      >
        {/* <TopBarLoader isLoading={loading} /> */}
        <Card.Header>
          <Row className="text-center my-0">
            <Col xs={12}>
              <strong
                className="text-center my-3"
                style={{ fontSize: "1.15rem" }}
              >
                EWS GARDU INDUK ({total + " GI" ?? ""})
              </strong>
            </Col>
          </Row>
        </Card.Header>
      </Card>

      <Row className="my-3">
        <TopBarLoader isLoading={loading} />
        {/* Health Section */}

        {/* <Col xs={12} md={12}>
          <Card>
            <Card.Body> */}
        {data && data?.length > 0 ? ( // Check if data and storage exist
          data.map((row: any, index: number) => {
            let warna = "rgb(45, 204, 34,1)";
            let blink = "none";
            if (
              index == 5 ||
              index == 8 ||
              index == 10 ||
              index == 19 ||
              index == 21 ||
              index == 40 ||
              index == 51
            ) {
              warna = "rgb(220, 53, 69)";
              blink = "blink 1s infinite";
            }

            // sukses = rgb(45, 204, 34,1)
            // gagal = rgb(220, 53, 69)
            return (
              <>
                <Col xs={12} md={2} key={index} className="mb-2">
                  <Card
                    style={{
                      height: "30px",
                      border: `1px solid rgb(203, 203, 203,1)`,
                      borderRadius: "8px",
                      boxShadow: "0 2px 10px rgba(0, 0, 0, .1)",
                      padding: "0px",
                      cursor: "pointer",
                      // background: `${warna}`,
                    }}
                  >
                    <Card.Body
                      onClick={() => handleNavigate(row)}
                      style={{
                        cursor: "pointer",
                      }}
                    >
                      <Col xs={3} md={3}>
                        <div
                          className="text-center align-items-center"
                          style={{
                            content: "",
                            height: "20px",
                            width: "20px",
                            position: "absolute",
                            background: `${warna}`,
                            border: `2px solid ${warna}`,
                            borderRadius: "50%",
                            boxShadow: "0 2px 10px rgba(0, 0, 0, .1)",
                            padding: "0px",
                            // marginTop: "-4px",
                            marginTop: "-9px",
                            marginLeft: "-7px",
                            animation: `${blink}`,
                            // left: "100px",
                          }}
                        ></div>
                      </Col>
                      <Col xs={12} md={12}>
                        <h6
                          className="fw-bold"
                          style={{
                            fontSize: "12px",
                            marginLeft: "23px",
                            // marginTop: "4px",
                            marginTop: "-6px",
                          }}
                        >
                          {" "}
                          {row.kode_lokasi}
                        </h6>
                      </Col>

                      {/* <p className="mt-2 text-center">{`${row.kode_lokasi}`}</p> */}
                    </Card.Body>
                  </Card>
                </Col>
              </>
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
        {/* </Card.Body>
          </Card>
        </Col> */}
      </Row>
    </>
  );
}

export default MonitoringEws;
