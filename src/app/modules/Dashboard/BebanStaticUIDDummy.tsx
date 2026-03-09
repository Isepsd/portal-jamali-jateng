import React, { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';

import CardSummary from '@app/components/Card/CardSummary';
import CardSummaryBottom from '@app/components/Card/CardSummaryBottom';
import axios from 'axios';
// import { getAllByPath } from '@app/services/main.service';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
// import { API_PATH } from '@app/services/_path.service';
import { dateTimeFormat } from '@app/helper/time.helper';

function commify(n: any) {
  let parts = n.toString().split(".");
  const numberPart = parts[0];
  const decimalPart = parts[1];
  const thousands = /\B(?=(\d{3})+(?!\d))/g;
  return numberPart.replace(thousands, ".") + (decimalPart ? "," + decimalPart : "");
}

function BebanStaticUID() {
  const source = axios.CancelToken.source();
  const [loading, setLoading] = useState<boolean>();
  const [data, setData] = useState<any>([
    {
      id: 'total',
      value: 0,
      sufixTitle: 'MW',
      classBgCard: 'bg-info',
      labelFooter: 'Beban Tertinggi Hari ini',
      secondTitle: "2020-10-10 10:10:10",
      btnDetail: false,
      bebanmax: [
        {
          beban_max_siang: 0,
          sufixTitle: 'MW',
          classBgCard: 'bg-warning',
          secondTitle: "17-11-2022 10:00:00 ",
          labelFooter: "Beban Max Siang",
          labelFooter2: "Hari ini",
          btnDetail: false,
        },
        {
          beban_max_malam: 0,
          sufixTitle: 'MW',
          classBgCard: 'bg-warning',
          secondTitle: "17-11-2022 10:00:00 ",
          labelFooter: "Beban Max Malam",
          labelFooter2: "Hari ini",
          btnDetail: false,
        }

      ]
    },
    {
      id: 'belumdisetujui',
      value: 0,
      sufixTitle: 'MW',
      classBgCard: 'bg-info',
      labelFooter: 'Beban Tertinggi Bulan ini',
      secondTitle: "2020-10-10 10:10:10",
      btnDetail: false,
      bebanmax: [
        {
          beban_max_siang: 0,
          sufixTitle: 'MW',
          classBgCard: 'bg-warning',
          secondTitle: "17-11-2022 10:00:00 ",
          labelFooter: "Beban Max Siang",
          labelFooter2: "Bulan ini",
          btnDetail: false,
        },
        {
          beban_max_malam: 0,
          sufixTitle: 'MW',
          classBgCard: 'bg-warning',
          secondTitle: "17-11-2022 10:00:00 ",
          labelFooter: "Beban Max Malam",
          labelFooter2: "Bulan ini",
          btnDetail: false,
        }
      ]
    },
    {
      id: 'disetujui',
      value: 0,
      sufixTitle: 'MW',
      classBgCard: 'bg-info',
      labelFooter: 'Beban Tertinggi Tahun ini',
      secondTitle: "2020-10-10 10:10:10",
      btnDetail: false,
      bebanmax: [

        {
          beban_max_siang: 0,
          sufixTitle: 'MW',
          classBgCard: 'bg-warning',
          secondTitle: "17-11-2022 10:00:00 ",
          labelFooter: "Beban Max Siang",
          labelFooter2: "Tahun ini",
          btnDetail: false,
        },
        {
          beban_max_malam: 0,
          sufixTitle: 'MW',
          classBgCard: 'bg-warning',
          secondTitle: "17-11-2022 10:00:00 ",
          labelFooter: "Beban Max Malam",
          labelFooter2: "Tahun ini",
          btnDetail: false,
        }
      ]
    },
    {
      id: 'close',
      value: 0,
      sufixTitle: 'MW',
      classBgCard: 'bg-info',
      labelFooter: 'Beban Tertinggi Pernah Tercapai',
      secondTitle: "2020-10-10 10:10:10",
      btnDetail: false,
      bebanmax: [
        {
          beban_max_siang: 0,
          sufixTitle: 'MW',
          classBgCard: 'bg-warning',
          secondTitle: "17-11-2022 10:00:00 ",
          labelFooter: "Beban Max Siang",
          labelFooter2: "Pernah Tercapai",
          btnDetail: false,
        },
        {
          beban_max_malam: 0,
          sufixTitle: 'MW',
          classBgCard: 'bg-warning',
          secondTitle: "17-11-2022 10:00:00 ",
          labelFooter: "Beban Max Malam",
          labelFooter2: "Pernah Tercapai",
          btnDetail: false,
        }
      ]
    },
  ])


  /** GET DATA  */
  const getAllData = async () => {
    setLoading(true);
  
    await new Promise((resolve) => setTimeout(resolve, 300));
  
    try {
      // Dummy Data
      const results = {
        beban_hari_ini: [
          [{ beban: 1200, tanggal: "2025-03-03 12:00:00", tanggal_max_siang: "2025-03-03 12:00:00", label: "Hari ini", beban_max: [[{ beban_max_siang: 1300 }], [{ beban_max_malam: 1100 }]] }]
        ],
        beban_bulan_ini: [
          [{ beban: 35000, tanggal: "2025-03-01 00:00:00", tanggal_max_siang: "2025-03-03 12:00:00", label: "Bulan ini", beban_max: [[{ beban_max_siang: 36000 }], [{ beban_max_malam: 34000 }]] }]
        ],
        beban_tahun_ini: [
          [{ beban: 420000, tanggal: "2025-01-01 00:00:00", tanggal_max_siang: "2025-03-03 12:00:00", label: "Tahun ini", beban_max: [[{ beban_max_siang: 430000 }], [{ beban_max_malam: 410000 }]] }]
        ],
        beban_tertinggi: [
          [{ beban: 500000, tanggal: "2024-12-31 23:59:59", tanggal_max_siang: "2025-03-03 12:00:00", label: "Tertinggi", beban_max: [[{ beban_max_siang: 510000 }], [{ beban_max_malam: 490000 }]] }]
        ]
      };
  
      let newData = data;
  
      newData[0].value = commify(results.beban_hari_ini[0][0].beban);
      newData[0].secondTitle = dateTimeFormat(results.beban_hari_ini[0][0].tanggal, "DD-MM-YYYY HH:mm:ss");
      newData[0].labelFooter = results.beban_hari_ini[0][0].label;
      newData[0].bebanmax = [
        results.beban_hari_ini[0][0].beban_max[0][0],
        results.beban_hari_ini[0][0].beban_max[1][0]
      ];
  
      newData[1].value = commify(results.beban_bulan_ini[0][0].beban);
      newData[1].secondTitle = dateTimeFormat(results.beban_bulan_ini[0][0].tanggal, "DD-MM-YYYY HH:mm:ss");
      newData[1].labelFooter = results.beban_bulan_ini[0][0].label;
      newData[1].bebanmax = [
        results.beban_bulan_ini[0][0].beban_max[0][0],
        results.beban_bulan_ini[0][0].beban_max[1][0]
      ];
  
      newData[2].value = commify(results.beban_tahun_ini[0][0].beban);
      newData[2].secondTitle = dateTimeFormat(results.beban_tahun_ini[0][0].tanggal, "DD-MM-YYYY HH:mm:ss");
      newData[2].labelFooter = results.beban_tahun_ini[0][0].label;
      newData[2].bebanmax = [
        results.beban_tahun_ini[0][0].beban_max[0][0],
        results.beban_tahun_ini[0][0].beban_max[1][0]
      ];
  
      newData[3].value = commify(results.beban_tertinggi[0][0].beban);
      newData[3].secondTitle = dateTimeFormat(results.beban_tertinggi[0][0].tanggal, "DD-MM-YYYY HH:mm:ss");
      newData[3].labelFooter = results.beban_tertinggi[0][0].label;
      newData[3].bebanmax = [
        results.beban_tertinggi[0][0].beban_max[0][0],
        results.beban_tertinggi[0][0].beban_max[1][0]
      ];
  
      setData([...newData]);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };
  


  useEffect(() => {
    getAllData()

    return () => {
      source.cancel()
      setData([])
    }
  }, [])


  return (
    <>
      <TopBarLoader isLoading={loading} />
      <Row>
        {data.map((item: any, index: number) => (

          <Col key={index} md={3} xs={12} className='mb-4 mb-md-0 px-1'>
            <CardSummary {...item} />
            <Col key={index} md={12} xs={12} className='mb-4 mb-md-0 px-1'>
              <CardSummaryBottom {...item.bebanmax} />
            </Col>
          </Col>
        ))}




      </Row>
    </>
  );
}

export default BebanStaticUID;
