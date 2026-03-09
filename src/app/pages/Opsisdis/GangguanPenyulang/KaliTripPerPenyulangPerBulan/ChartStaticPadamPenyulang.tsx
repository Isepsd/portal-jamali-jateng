import React, { useState, useEffect } from 'react';
import BarChart from '@app/modules/Highcharts/BarChart';
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';
// import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTable';
import { Modal, Button, Form } from "react-bootstrap";
// import { API_PATH } from '@app/services/_path.service';
import { TOTAL_LAMA_PADAM_PENYULANG_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';

export default function ChartlaporanNyoba({
  // page = "",
  // path,
  // format,
  // tabActive
  selectedMonth, 
  selectedYear
}: IChartlaporanBeban) {
  const [seriesChart, setSeriesChart] = useState<any>([]);
  const [categoryChart, setCategoryChart] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>();
  const [showModal, setShowModal] = useState(false);
  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null); // Untuk menyimpan kategori yang dipilih
  console.log(selectedCategory);
  const [filterParams, setFilterParams] = useState<any>({}); // Untuk menyimpan filter params sesuai kategori yang dipilih
  console.log(filterParams);
  const [filteredData, setFilteredData] = useState<any[]>([]);

  const DUMMY_DATA1 = [
    // { id: 1, nama_penyulang: 'ABSTRAK', jumlah_kali_trip: 3, bulan: 'November', tahun: '2024' },
    // { id: 2, nama_penyulang: 'AMPANA', jumlah_kali_trip: 4, bulan: 'November', tahun: '2024' },
    // { id: 3, nama_penyulang: 'BILEO', jumlah_kali_trip: 2, bulan: 'November', tahun: '2024' },

    //2025
    { id: 1, nama_penyulang: 'ABSTRAK', jumlah_kali_trip: 3, bulan: 'Januari', tahun: '2025' },
    { id: 2, nama_penyulang: 'AMPANA', jumlah_kali_trip: 4, bulan: 'Januari', tahun: '2025' },
    { id: 3, nama_penyulang: 'BILEO', jumlah_kali_trip: 2, bulan: 'Januari', tahun: '2025' },
  ];

  useEffect(() => {
    console.log('Effect Triggered:', selectedMonth, selectedYear);
    // Filter data berdasarkan bulan dan tahun
    const filteredData = DUMMY_DATA1.filter(
      (data) => data.bulan == selectedMonth && data.tahun == selectedYear
    );

    // Set data untuk chart
    setCategoryChart(filteredData.map((item) => item.nama_penyulang));
    setSeriesChart([
      {
        name: "Jumlah Kali Trip",
        data: filteredData.map((item) => item.jumlah_kali_trip),
        color: "blue",
      },
    ]);
    setLoading(false);
    console.log('Filtered Data:', filteredData);
  }, [selectedMonth, selectedYear]);
  

  // /** DATA DUMMY */
  // const dummyCategories = ['ABSTRAK', 'AMPANA', 'BILEO'];
  // const dummySeries = [{
  //   name: 'Jumlah Kali Trip',
  //   data: [3,4,2],
  //   color: 'blue'
  // }];

  // useEffect(() => {
  //   // Set dummy data
  //   setCategoryChart(dummyCategories);
  //   setSeriesChart(dummySeries);
  //   setLoading(false);
  // }, []);

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);  // Menyimpan kategori yang dipilih
    setFilterParams({ category });  // Menyusun filter params berdasarkan kategori
    filterData(category); // Memfilter data berdasarkan kategori yang dipilih
    handleOpenModal();  // Membuka modal
  };

  const filterData = (category: string) => {
    const filtered = DUMMY_DATA.filter(item => item.nama_penyulang === category);
    setFilteredData(filtered); // Menyimpan data yang sudah difilter
  };

  const plotOptions = {
    series: {
      cursor: 'pointer',
      point: {
        events: {
          click: function(event:any) {
            const category = event.point.category; // Mendapatkan kategori dari titik yang diklik
            handleCategoryClick(category); // Mengirim kategori ke fungsi handler
          }
        }
      }
    }
  };
  

  const DUMMY_DATA = [
    // { id: 1, gi: 'ALAM SUTERA', number: 1, lamaPadam: 120,trafo_gi:'TRAFO 1', nama_up3:'UP3 BANTEN',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    // { id: 10, gi: 'ALAM SUTERA', number: 2, lamaPadam: 120,trafo_gi:'TRAFO 1', nama_up3:'UP3 BANTEN',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    // { id: 11, gi: 'ALAM SUTERA', number: 3, lamaPadam: 120,trafo_gi:'TRAFO 1', nama_up3:'UP3 BANTEN',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    // { id: 2, gi: 'ALAM SUTERA', number: 1, lamaPadam: 90,trafo_gi:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    // { id: 20, gi: 'ALAM SUTERA', number: 2, lamaPadam: 90,trafo_gi:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    // { id: 21, gi: 'ALAM SUTERA', number: 3, lamaPadam: 90,trafo_gi:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    // { id: 22, gi: 'ALAM SUTERA', number: 4, lamaPadam: 90,trafo_gi:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    // { id: 3, gi: 'ALAM SUTERA', number: 1, lamaPadam: 150,trafo_gi:'TRAFO 3', nama_up3:'UP3 BANTEN',nama_penyulang:'BILEO',no_ggn:'227649',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' , bulan:'November',tahun:'2024'},
    // { id: 30, gi: 'ALAM SUTERA', number: 2, lamaPadam: 150,trafo_gi:'TRAFO 3', nama_up3:'UP3 BANTEN',nama_penyulang:'BILEO',no_ggn:'227649',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' , bulan:'November',tahun:'2024'},
  
    //2025
    { id: 1, gardu_induk: 'ALAM SUTERA', number: 1, lamaPadam: 120,trafo_gi:'TRAFO 1', nama_up3:'UP3 BANTEN',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    { id: 10, gardu_induk: 'ALAM SUTERA', number: 2, lamaPadam: 120,trafo_gi:'TRAFO 1', nama_up3:'UP3 BANTEN',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    { id: 11, gardu_induk: 'ALAM SUTERA', number: 3, lamaPadam: 120,trafo_gi:'TRAFO 1', nama_up3:'UP3 BANTEN',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    { id: 2, gardu_induk: 'ALAM SUTERA', number: 1, lamaPadam: 90,trafo_gi:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    { id: 20, gardu_induk: 'ALAM SUTERA', number: 2, lamaPadam: 90,trafo_gi:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    { id: 21, gardu_induk: 'ALAM SUTERA', number: 3, lamaPadam: 90,trafo_gi:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    { id: 22, gardu_induk: 'ALAM SUTERA', number: 4, lamaPadam: 90,trafo_gi:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024'},
    { id: 3, gardu_induk: 'ALAM SUTERA', number: 1, lamaPadam: 150,trafo_gi:'TRAFO 3', nama_up3:'UP3 BANTEN',nama_penyulang:'BILEO',no_ggn:'227649',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' , bulan:'November',tahun:'2024'},
    { id: 30, gardu_induk: 'ALAM SUTERA', number: 2, lamaPadam: 150,trafo_gi:'TRAFO 3', nama_up3:'UP3 BANTEN',nama_penyulang:'BILEO',no_ggn:'227649',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relay:'GFM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' , bulan:'November',tahun:'2024'},
  
  ];

  return (
    <div className='px-4'>
      {/* Tambahkan judul di sini dengan class text-center */}
      <h2 className='mb-4 text-center'>Kali Trip Per Penyulang Per Bulan (Jumlah)</h2>
      <div className='mb-4 position-relative' style={{ height: '30vh' }}>
        <BarChart
          series={seriesChart}
          categories={categoryChart}
          loading={loading}
          plotOptions={plotOptions}
        />
        
        <Modal show={showModal} onHide={handleCloseModal}>
          <Modal.Header closeButton>
            <Modal.Title>Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <DynamicBebanAreaTable 
              // pathService={API_PATH().opsisdis.padam_penyulang.total_lama_padam_penyulang} 
              pathService={null} // Tidak lagi memanggil API
              dataDummy={filteredData} // Kirim data dummy
              columnsConfig={TOTAL_LAMA_PADAM_PENYULANG_COLUMN_JQWidget()} 
              primaryKey={'id'} 
              tabActive={'beban_perjam'} 
              label="laporan beban pembangkit" 
              columnsGroupConfig={null} 
              filterParams={{
                ...filterParams,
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
                //   optionCurrentUser?.level == "UP2D" ||
                //     optionCurrentUser?.level == "UP3"
                //     ? optionCurrentUser?.id_unit_lokasi
                //     : queryParams?.__pengelola,
                // id_sub_pengelola:
                //   optionCurrentUser?.level == "ULP"
                //     ? optionCurrentUser?.id_unit_lokasi
                //     : queryParams?.__subpengelola,
              }} />
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Tutup
            </Button>
            {/* <Button variant="primary" onClick={handleCloseModal}>
            Simpan
          </Button> */}
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
}

interface IChartlaporanBeban {
  path?: any
  page?: any
  format: any
  tabActive: string
  selectedMonth?: any
  selectedYear?: any
}
