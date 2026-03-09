import React, { useEffect, useState } from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import ChartDs from './ChartDs';
import ChartDsbarSide from './ChartDsbarSide';
import ChartDsbarSide2 from './ChartDsbarSide2';
import NoData from '@app/components/Error/NoData';

export default function ResponsePembangkitPage({ dataZonaALLPeny, resultTopAnev }: any) {

  const [loading] = useState(false);

  const [dataTripAirof, setTripAirof] = useState<any>({
    categories: [],
    series: []
  });

  const [dataTripAirofs, setTripAirofs] = useState<any>({
    labels: [],
    series: []
  });

  /* ===============================
     CONVERT ANEV (STACKED BAR)
  =============================== */
  const convertTopAnevToChart = (data: any[]) => {
    if (!Array.isArray(data)) return { categories: [], series: [] };

    const categories: string[] = [];
    const seriesMap: any = {};

    data.forEach((item) => {
      const label = item.dampak_kerusakan ?? '-';
      categories.push(label);

      item.data?.forEach((up3Item: any) => {
        const up3Name = up3Item.up3;
        const jumlah = up3Item.jumlah;

        if (!seriesMap[up3Name]) {
          seriesMap[up3Name] = {
            name: up3Name,
            data: Array(data.length).fill(0)
          };
        }

        seriesMap[up3Name].data[categories.length - 1] = jumlah;
      });
    });

    return {
      categories,
      series: Object.values(seriesMap)
    };
  };

  /* ===============================
     CONVERT PENYULANG (PIE)
  =============================== */
  const convertTopGangguanPenyulang = (rawData: any[]) => {
    if (!Array.isArray(rawData)) return { labels: [], series: [] };

    const labels = rawData.map((item: any) => item.penyulang ?? '-');
    const series = rawData.map((item: any) => item.jumlah ?? 0);

    return { labels, series };
  };

  /* ===============================
     EFFECTS
  =============================== */
  useEffect(() => {
    if (resultTopAnev) {
      setTripAirof(convertTopAnevToChart(resultTopAnev));
    }
  }, [resultTopAnev]);

  useEffect(() => {
    if (dataZonaALLPeny) {
      setTripAirofs(convertTopGangguanPenyulang(dataZonaALLPeny));
    }
  }, [dataZonaALLPeny]);

  /* ===============================
     RENDER CHART
  =============================== */
  const renderChart = (
    title: string,
    data: any,
    typeChart: 'column' | 'bar' | 'pie' = 'column',
    isSideBar = false
  ) => {

    const isPie = typeChart === 'pie';
    const hasData = isPie
      ? data?.series?.length
      : data?.series?.length && data?.categories?.length;

    if (!hasData) {
      return (
        <div className="border">
          <div className="position-relative">
            <NoData />
          </div>
        </div>
      );
    }

    return isSideBar ? (
      <ChartDsbarSide
        titles={title}
        series={data.series}
        categories={isPie ? data.labels : data.categories}
        typeChart={typeChart}
      />
    ) : (
      <ChartDs
        titles={title}
        series={data.series}
        categories={isPie ? data.labels : data.categories}
        typeChart={typeChart}
      />
    );
  };
  const renderChart2 = (
    title: string,
    data: any,
    typeChart: 'column' | 'bar' | 'pie' = 'column',
    isSideBar = false
  ) => {

    const isPie = typeChart === 'pie';
    const hasData = isPie
      ? data?.series?.length
      : data?.series?.length && data?.categories?.length;

    if (!hasData) {
      return (
        <div className="border">
          <div className="position-relative">
            <NoData />
          </div>
        </div>
      );
    }

    return isSideBar ? (
      <ChartDsbarSide2
        titles={title}
        series={data.series}
        categories={isPie ? data.labels : data.categories}
        typeChart={typeChart}
      />
    ) : (
      <ChartDs
        titles={title}
        series={data.series}
        categories={isPie ? data.labels : data.categories}
        typeChart={typeChart}
      />
    );
  };

  /* ===============================
     RETURN
  =============================== */
  return (
    <>
      <TopBarLoader isLoading={loading} />

     <Row>
  {/* KIRI */}
  <Col md={6}>
   <Card className="card-widget">
  <Card.Header>
    <h4>20 Besar Event Pickup</h4>
  </Card.Header>

  <Card.Body style={{height: "350px"}}>
    <Row>
      <Col md={12}>
        {renderChart(
          'JUMLAH EVENT PER TANGGAL (KALI)',
          dataTripAirof,
          'bar',
          true
        )}
      </Col>
    </Row>
  </Card.Body>
</Card>
  </Col>

  {/* KANAN */}
  <Col md={6}>
    <Card className="card-widget h-100">
      <Card.Header>
        <h4>Rekap Indikasi Phasa & Relay</h4>
      </Card.Header>

      <Card.Body>
        <Row>

          <Col md={12} className="mb-4">
            {renderChart2(
              'Indikasi Phasa',
              dataTripAirof,
              'bar',
              true
            )}
          </Col>

          <Col md={12} className="mb-4">
            {renderChart2(
              'Indikasi Relay',
              dataTripAirofs,
              'pie'
            )}
          </Col>

        </Row>
      </Card.Body>
    </Card>
  </Col>
</Row>
    </>
  );
}