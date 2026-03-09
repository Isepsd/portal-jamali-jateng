import React, { useEffect, useState } from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import ChartDs from './ChartDs';
import ChartDsbarSide from './ChartDsbarSide';
import NoData from '@app/components/Error/NoData';
import axios from 'axios';

export default function ResponsePembangkitPage({resultTopAnev,PerbandinganKaliZone,GangguanPerbulan,GangguanPerbulanKomulatif}:any) {
  const source = axios.CancelToken.source();
  const [loading] = useState(false);

  const [dataTripAiron, setTripAiron] = useState<any>({});
  const [dataTripAirof, setTripAirof] = useState<any>({});
  // const [dataTripAirofs, setTripAirofs] = useState<any>({});
  const [dataTrip150kv, setTrip150kv] = useState<any>({});
  const [dataTrip150kv20kv, setTrip150kv20kv] = useState<any>({});

  // const dummyGangguan = [
  //   ['Pohon', 42, 16, 0, 4, 3, 0, 65, 1],
  // ['Jointing Kabel Tanah Rusak', 0, 6, 14, 5, 15, 3, 43, 2],
  // ['Binatang', 20, 0, 2, 0, 1, 2, 25, 3],
  // ['Konduktor Putus', 10, 8, 0, 3, 3, 0, 24, 4],
  // ['Flashover', 6, 3, 0, 0, 4, 1, 14, 5],
  // ['Isolator Tumpu / Tarik Rusak', 10, 2, 1, 0, 0, 1, 14, 6],
  // ['Mounting CO Pecah / Retak / Rusak', 4, 1, 2, 2, 0, 2, 11, 7],
  // ['Jumperan Putus', 6, 1, 0, 2, 0, 1, 10, 8],
  // ['Instalasi Milik Pelanggan Rusak', 0, 0, 3, 1, 0, 3, 7, 9],
  // ['Ground Steel Wire (GSW) Putus / Lepas', 2, 0, 0, 3, 0, 1, 6, 10],
  // ['Armtie Lepas', 5, 0, 0, 0, 0, 1, 6, 11],
  // ['Arrester Rusak', 0, 2, 0, 0, 0, 4, 6, 12],
  // ['Kegagalan Peralatan Proteksi  Petir', 1, 0, 0, 3, 1, 1, 6, 13],
  // ['Konektor TM Putus', 3, 0, 0, 0, 0, 2, 5, 14],
  // ['Sambungan Kendor / Loss Kontak', 3, 0, 0, 0, 0, 0, 3, 15],
  // ['Layangan / Kawat', 0, 0, 0, 1, 1, 1, 3, 16],
  // ['Pekerjaan Konstruksi Pihak Ketiga', 0, 0, 0, 0, 2, 1, 3, 17],
  // ['MV Cell Incoming / Outgoing Rusak', 0, 0, 0, 0, 2, 0, 2, 18],
  // ['Partial Discharge', 0, 0, 2, 0, 0, 0, 2, 19],
  // ['Terminasi Indoor Rusak', 0, 0, 0, 0, 0, 1, 1, 20],
  // ['Koordinasi Proteksi', 0, 0, 1, 0, 0, 0, 1, 21],
  // ['Fuse Tube Terbakar', 0, 0, 1, 0, 0, 0, 1, 22],
  // ['Busbar Coupler Terbakar', 0, 0, 1, 0, 0, 0, 1, 23],
  // ['Kendaraan', 0, 1, 0, 0, 0, 0, 1, 24],
  // ['Trafo Rusak', 0, 0, 0, 0, 1, 0, 1, 25],
  // ['Kabel MVTIC Rusak', 0, 0, 0, 0, 0, 1, 1, 26],
  // ['Tiang Patah / Roboh', 1, 0, 0, 0, 0, 0, 1, 27],
  // ['Kabel Tanah Rusak', 0, 0, 0, 1, 0, 0, 1, 28],
  // ['Gangguan Tidak Diketahui', 1, 0, 0, 0, 0, 0, 1, 29],
  // ];
const convertPerbandinganKaliToChart = (rawData: any) => {
  if (!rawData || !rawData.data) return { categories: [], series: [] };

  const categories = rawData.data.map((item: any) => item.nama_lokasi);
  const data2024 = rawData.data.map((item: any) => item.tahun_lalu);
  const data2025 = rawData.data.map((item: any) => item.tahun_ini);

  return {
    categories,
    series: [
      { name: String(rawData.tahun_lalu), data: data2024 },
      { name: String(rawData.tahun_ini), data: data2025 },
    ]
  };
};

const convertGangguanPerbulanToChart = (rawData: any) => {
  if (!rawData || !rawData.data) return { categories: [], series: [] };

  const categories = rawData.data.map((item: any) => item.bulan);
  const data2024 = rawData.data.map((item: any) => item.tahun_lalu);
  const data2025 = rawData.data.map((item: any) => item.tahun_ini);

  return {
    categories,
    series: [
      { name: String(rawData.tahun_lalu), data: data2024 },
      { name: String(rawData.tahun_ini), data: data2025 },
    ],
  };
};
const convertGangguanPerbulanKomulatifToChart = (rawData: any) => {
  if (!rawData || !rawData.data) return { categories: [], series: [] };

  const categories = rawData.data.map((item: any) => item.bulan);
  const data2024 = rawData.data.map((item: any) => item.tahun_lalu);
  const data2025 = rawData.data.map((item: any) => item.tahun_ini);

  return {
    categories,
    series: [
      { name: String(rawData.tahun_lalu), data: data2024 },
      { name: String(rawData.tahun_ini), data: data2025 },
    ],
  };
};

const convertTopAnevToChart = (data: any[]) => {
   if (!Array.isArray(data)) return { categories: [], series: [] };

  const categories: string[] = [];
  const series: { name: string; data: number[] }[] = [];

  data.forEach(item => {
    const [, ...labelParts] = item.dampak_kerusakan.split(" ");
    const label = labelParts.join(" ");
    categories.push(label);

    // Sort data UP3 dari jumlah kecil ke besar
    const sortedUp3 = [...item.data].sort((a, b) => a.jumlah - b.jumlah);

    sortedUp3.forEach((up3Item, index) => {
      const up3Name = up3Item.up3;
      const jumlah = up3Item.jumlah;

      // pastikan series[index] sudah ada
      if (!series[index]) {
        series[index] = {
          name: up3Name,
          data: Array(data.length).fill(0)
        };
      }

      // isi data sesuai posisi kategori
      series[index].data[categories.length - 1] = jumlah;
    });
  });

  return { categories, series };
};


  useEffect(() => {
    const chartConverted = convertPerbandinganKaliToChart(PerbandinganKaliZone);
    setTrip150kv(chartConverted); // ✅ pakai data dari props

  }, [PerbandinganKaliZone]); // pastikan pakai dependency biar update kalau props berubah

  useEffect(() => {
    const chartConverted = convertGangguanPerbulanToChart(GangguanPerbulan);
    setTrip150kv20kv(chartConverted); // ⬅️ atur ke state yang digunakan oleh chart
  }, [GangguanPerbulan]);
  useEffect(() => {
    const chartConverted = convertGangguanPerbulanKomulatifToChart(GangguanPerbulanKomulatif);
    setTripAiron(chartConverted); // ⬅️ atur ke state yang digunakan oleh chart
  }, [GangguanPerbulanKomulatif]);
  // const convertDummyToChart = (data: any) => {
  //   const up3Names = ['BANTEN SELATAN', 'BANTEN UTARA', 'CIKOKOL', 'CIKUPA', 'SERPONG', 'TELUK NAGA'];
  //   const categories = data.map((row: any) => row[0]);
  //   const series = up3Names.map((name, index) => ({
  //     name,
  //     data: data.map((row: any) => row[index + 1])
  //   }));
  //   return { categories, series };
  // };
useEffect(() => {
  if (resultTopAnev) {
    const converted = convertTopAnevToChart(resultTopAnev);
    setTripAirof(converted);
  }
}, [resultTopAnev]);

  useEffect(() => {
    // const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    // const up3 = ['BANTEN SELATA', 'BANTEN UTARA', 'CIKOKOL', 'CIKUPA', 'SERPONG', 'TELUK NAGA', 'UID BANTEN'];

    // const seriesBulan = [
    //   { name: '2024', data: [3, 5, 2, 6, 7, 4, 3, 2, 5, 6, 4, 3] },
    //   { name: '2025', data: [2, 4, 3, 5, 6, 5, 4, 3, 6, 5, 4, 2] }
    // ];

    // const seriesUP3 = [
    //   { name: '2024', data: [3, 5, 2, 6, 7, 4, 3] },
    //   { name: '2025', data: [2, 4, 3, 5, 6, 5, 4] }
    // ];

    // const data20Penyulang = {
    //   categories: [
    //     'BAWANG', 'CIBALIUNG', 'CIPANAS', 'CIHARA', 'CIOMAS',
    //     'LEUWIDAMAR', 'SINAGAR', 'CARITA', 'JIPUT', 'KANGKUNG',
    //     'MITRA', 'TELUK', 'BAROS', 'CANCER', 'CISIMEUT',
    //     'PANIMBANG', 'SALADA', 'TEGALUMBU', 'AGOGO', 'BAYAH KOTA'
    //   ],
    //   series: [{ name: 'Jumlah Gangguan', data: [10, 9, 7, 6, 6, 6, 6, 5, 5, 5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 3] }]
    // };

    // setTripAiron({ categories: bulan, series: seriesBulan });
    // setTrip150kv({ categories: up3, series: seriesUP3 });
    // setTrip150kv20kv({ categories: bulan, series: seriesBulan });
    // setTripAirofs(data20Penyulang);
    // setTripAirof(convertDummyToChart(dummyGangguan));

    return () => {
      source.cancel('Request cancelled');
    };
  }, []);

  const renderChart = (title: string, data: any, typeChart = 'column', isSideBar = false) => {
    if (!data?.series?.length) {
      return (
        <div className="border">
          <div className="position-relative">
            <NoData />
          </div>
        </div>
      );
    }
    return isSideBar ? (
      <ChartDsbarSide titles={title} series={data.series} categories={data.categories} typeChart={typeChart} />
    ) : (
      <ChartDs titles={title} series={data.series} categories={data.categories} typeChart={typeChart} />
    );
  };

  return (
    <>
      <TopBarLoader isLoading={loading} />
      <Card className="card-widget">
        <Card.Header>
          <h4>Grafik Dashboard Gangguan</h4>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={12} className="mb-4">
              {renderChart('PERBANDINGAN KALI GANGGUAN ZONE 1 KUMULATIF UP3 2024 VS 2025', dataTrip150kv)}
            </Col>
            <Col md={12} className="mb-4">
              {renderChart('GANGGUAN ZONE 1 BULANAN UID BANTEN 2024 VS 2025', dataTrip150kv20kv)}
            </Col>
            <Col md={12} className="mb-4">
              {renderChart('GANGGUAN ZONE 1 KUMULATIF UID BANTEN 2024 VS 2025', dataTripAiron)}
            </Col>
            <Col md={12} className="mb-4">
              {renderChart('TOP 30 ANEV GANGGUAN UID BANTEN TAHUN 2025', dataTripAirof, 'column', true)}
            </Col>
            {/* <Col md={12} className="mb-4">
              {renderChart('TOP 20 KALI GANGGUAN PENYULANG ALL ZONE UID BANTEN TAHUN 2025', dataTripAirofs)}
            </Col> */}
          </Row>
        </Card.Body>
      </Card>
    </>
  );
}
