import React, { useState, useEffect } from 'react';
import BarChart from '@app/modules/Highcharts/BarChart';
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';
// import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTable';
import { Modal, Button, Form } from "react-bootstrap";
// import { API_PATH } from '@app/services/_path.service';
import { DETAIL_TRIP_PER_TANGGAL_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';
// import moment from 'moment'; // Import moment
export default function ChartlaporanNyoba({
  // page = "",
  // path,
  // format,
  // tabActive
  // selectedMonth, 
  // selectedYear
  selectedStartDate,
  selectedEndDate,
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
    // { id: 1, nama_penyulang: 'ALAM SUTERA', jumlah_kali_trip: 9, bulan: 'November', tahun: '2024',tgl_padam:'2024-11-17',tanggal_gangguan:'2024-November-17, Sun' },
    // // { id: 2, nama_penyulang: 'SERPONG', jumlah_kali_trip: 4, bulan: 'November', tahun: '2024',tgl_padam:'2024-11-17' },
    // // { id: 3, nama_penyulang: 'CIKUPA', jumlah_kali_trip: 2, bulan: 'November', tahun: '2024',tgl_padam:'2024-11-17' },
  
    //2025
    { id: 1, nama_penyulang: 'ALAM SUTERA', jumlah_kali_trip: 9, bulan: 'January', tahun: '2025',tgl_padam:'2025-01-07',tanggal_gangguan:'2025-January-7, Tue' },
  ];
  
  useEffect(() => {
    if (selectedStartDate && selectedEndDate) {
      const filteredData = DUMMY_DATA1.filter((item) => {
        const tglPadam = new Date(item.tgl_padam);
        const startDate = new Date(selectedStartDate);
        const endDate = new Date(selectedEndDate);
  
        return tglPadam >= startDate && tglPadam <= endDate;
      });
  
      setCategoryChart(filteredData.map((item) => item.tanggal_gangguan));
      setSeriesChart([
        {
          name: 'Tanggal Gangguan',
          data: filteredData.map((item) => item.jumlah_kali_trip),
          color: 'blue',
        },
      ]);
    } else {
      // Default data tanpa filter
      setCategoryChart(DUMMY_DATA1.map((item) => item.tanggal_gangguan));
      setSeriesChart([
        {
          name: 'Tanggal Gangguan',
          data: DUMMY_DATA1.map((item) => item.jumlah_kali_trip),
          color: 'blue',
        },
      ]);
    }
    setLoading(false);
  }, [selectedStartDate, selectedEndDate]);
  
  
  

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
    const filtered = DUMMY_DATA.filter(item => item.tanggal_gangguan === category);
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
    // { id: 1, gardu_induk: 'ALAM SUTERA', number: 1, lamaPadam: 120,no_trafo:'TRAFO 1', nama_up3:'CIKOKOL',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'BC',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
    // { id: 10, gardu_induk: 'ALAM SUTERA', number: 2, lamaPadam: 120,no_trafo:'TRAFO 1', nama_up3:'CIKOKOL',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'BC',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
    // { id: 11, gardu_induk: 'ALAM SUTERA', number: 3, lamaPadam: 120,no_trafo:'TRAFO 1', nama_up3:'CIKOKOL',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'BC',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
    // { id: 2, gardu_induk: 'ALAM SUTERA', number: 1, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'SERPONG',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
    // { id: 20, gardu_induk: 'ALAM SUTERA', number: 2, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'SERPONG',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
    // { id: 21, gardu_induk: 'ALAM SUTERA', number: 3, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'SERPONG',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
    // { id: 22, gardu_induk: 'ALAM SUTERA', number: 4, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'SERPONG',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
    // { id: 3, gardu_induk: 'ALAM SUTERA', number: 1, lamaPadam: 150,no_trafo:'TRAFO 3', nama_up3:'CIKUPA',nama_penyulang:'BILEO',no_ggn:'227649',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'OCM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' , bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
    // { id: 30, gardu_induk: 'ALAM SUTERA', number: 2, lamaPadam: 150,no_trafo:'TRAFO 3', nama_up3:'CIKUPA',nama_penyulang:'BILEO',no_ggn:'227649',tgl_gangguan:'2024-11-17', tgl_nyala_gangguan:'2024-11-18',lama_padam:'120', ampere_trafo:'12',indikator_relei:'OCM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' , bulan:'November',tahun:'2024',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2024-November-17, Sun',jenis_jaringan:'SUTM'},
  
  //2025
    { id: 1, gardu_induk: 'ALAM SUTERA', number: 1, lamaPadam: 120,no_trafo:'TRAFO 1', nama_up3:'CIKOKOL',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'BC',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
    { id: 10, gardu_induk: 'ALAM SUTERA', number: 2, lamaPadam: 120,no_trafo:'TRAFO 1', nama_up3:'CIKOKOL',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'BC',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
    { id: 11, gardu_induk: 'ALAM SUTERA', number: 3, lamaPadam: 120,no_trafo:'TRAFO 1', nama_up3:'CIKOKOL',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'BC',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
    { id: 2, gardu_induk: 'ALAM SUTERA', number: 4, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'SERPONG',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
    { id: 20, gardu_induk: 'ALAM SUTERA', number: 5, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'SERPONG',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
    { id: 21, gardu_induk: 'ALAM SUTERA', number: 6, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'SERPONG',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
    { id: 22, gardu_induk: 'ALAM SUTERA', number: 7, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'SERPONG',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'', bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
    { id: 3, gardu_induk: 'ALAM SUTERA', number: 8, lamaPadam: 150,no_trafo:'TRAFO 3', nama_up3:'CIKUPA',nama_penyulang:'BILEO',no_ggn:'227649',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'OCM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' , bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
    { id: 30, gardu_induk: 'ALAM SUTERA', number: 9, lamaPadam: 150,no_trafo:'TRAFO 3', nama_up3:'CIKUPA',nama_penyulang:'BILEO',no_ggn:'227649',tgl_gangguan:'2025-01-07', tgl_nyala_gangguan:'2025-01-08',lama_padam:'120', ampere_trafo:'12',indikator_relei:'OCM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' , bulan:'January',tahun:'2025',penyebab_ggn:'TIDAK ADA',tanggal_gangguan:'2025-January-7, Tue',jenis_jaringan:'SUTM'},
  ];

  return (
    <div className='px-4'>
      {/* Tambahkan judul di sini dengan class text-center */}
      <h2 className='mb-4 text-center'>Jumlah Penyulang Trip Per Tanggal</h2>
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
              columnsConfig={DETAIL_TRIP_PER_TANGGAL_COLUMN_JQWidget()} 
              primaryKey={'id'} 
              tabActive={'beban_perjam'} 
              label="laporan beban pembangkit" 
              columnsGroupConfig={null} 
              filterParams={{
                ...filterParams,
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
  selectedStartDate?: any
  selectedEndDate?: any
}
