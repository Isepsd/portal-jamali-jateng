import React, { useEffect, useState } from 'react'
import FilterMonGar from './FilterMonGar copy';
import axios from 'axios';
import { getAllByPath } from '@app/services/main.service';
import { API_PATH } from '@app/services/_path.service';
import { get } from 'lodash';
import { Col, Modal, Row } from 'react-bootstrap';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import CardWidget from '@app/components/Card/CardWidget';
export default function ManuverTopJaringanPage() {
 const [showModal, setShowModal] = useState(false);
// let filterParams
   const [dataRekap, setDataRekap] = useState<any>(null);
// const [dataRekap, setDataRekap] = useState({
//   jumlah_mapping: "1,250",
//   persen_mapping: 62.5,
//   jumlah_not_mapping: "750",
//   persen_not_mapping: 37.5,
//   jumlah_aset: "2,000",
//   persen_nyala: 70.0,
//   jumlah_nyala: "1,400",
//   persen_padam: 30.0,
//   jumlah_padam: "600"
// });

  const [loading, setLoading] = useState<boolean>(true);

  const source = axios.CancelToken.source();
  const mappedCardData = dataRekap
    ? [
        {
          id: "mapping",
          icon: "fa-sync-alt",
          iconBg: "#E6F4F9",
          iconColor: "#4FC3F7",
          value: Number(dataRekap.jumlah_mapping.replace(/,/g, "")),
          subname: "On asset mapping",
          percentage: `${dataRekap.persen_mapping.toFixed(2)}%`,
          text: "than total asset",
        },
      ]
    : [];

  const mappedCardData2 = dataRekap
    ? [
        {
          id: "not-mapping",
          icon: "fa-ban",
          iconBg: "#FFF4E5",
          iconColor: "#FFA726",
          value: Number(dataRekap.jumlah_not_mapping.replace(/,/g, "")),
          subname: "On asset not mapping",
          percentage: `${dataRekap.persen_not_mapping.toFixed(2)}%`,
          text: "than total asset",
        },
      ]
    : [];

  const handleCardClick = () => {
    setShowModal(true);
  };

  
const CardInfoBox = ({ item }: any) => {
  return (
    <div
      style={{
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
        backgroundColor: '#fff',
        height: '100%',
        border: '2px solid #22c594ff', // Tosca border
      }}
    >
      {/* Icon Box */}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          backgroundColor: item.iconBg,
          color: item.iconColor,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: 18,
          marginBottom: 12,
        }}
      >
        <i className={`fa ${item.icon}`} style={{ fontSize: 18 }}></i>
      </div>

      {/* Value */}
      <h4 style={{ fontWeight: 600, marginBottom: 4 }}>
        {item.value.toLocaleString()}
      </h4>

      {/* Subtitle */}
      <div style={{ color: '#555', fontSize: 14 }}>{item.subname}</div>

      {/* Percentage */}
      <div style={{ marginTop: 6, fontSize: 13 }}>
        <span style={{ fontWeight: 600 }}>{item.percentage}</span>{' '}
        <span style={{ color: '#999' }}>{item.text}</span>
      </div>
    </div>
  );
};



  /** GET DATA PAGINATION */
  const getAllData = async () => {
    setLoading(true);
  
    try {
      const params = {
   
    // filterParams
    };
      const req: any = await getAllByPath(
        get(API_PATH(), 'apkt.dashboard_apkt'),
        params,
        source.token
      );
      const { results } = req;
        if (results) {
        setDataRekap(results); // ini menyimpan hasil rekap yang asli
      }

   
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    getAllData();
    return () => {
      source.cancel();
      // setSeries([]);
      // setCategories([]);
      // setSeriesKin([]);
      // setCategorieskin([]);
      
    };
  }, []); // Adding filterParams as dependency

  return (
    <>
    <TopBarLoader isLoading={loading}></TopBarLoader>
    <Col md={12} lg={5}>
 <CardWidget title="Rekap Asset" className="mb-3">
  <Row className="g-4 justify-content-between">
    {/* Kolom Pertama - Pojok kiri */}
    <Col md={12} lg={5} className="d-flex flex-column gap-4">
      {mappedCardData.map((item) => (
        <div
          key={item.id}
          style={{ cursor: "pointer" }}
          title="Lihat Detail Data"
          onClick={handleCardClick}
        >
          <CardInfoBox item={item} />
        </div>
      ))}
    </Col>

    {/* Kolom Kedua - Pojok kanan */}
    <Col md={12} lg={5} className="d-flex flex-column gap-4">
      {mappedCardData2.map((item) => (
        <div
          key={item.id}
          style={{ cursor: "pointer" }}
          title="Lihat Detail Data"
          onClick={handleCardClick}
        >
          <CardInfoBox item={item} />
        </div>
      ))}
    </Col>
  </Row>
</CardWidget>

</Col>
<FilterMonGar />


       <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Detail Data</Modal.Title>
        </Modal.Header>
        <Modal.Body>Detail data</Modal.Body>
      </Modal>
    </>
  )
}
