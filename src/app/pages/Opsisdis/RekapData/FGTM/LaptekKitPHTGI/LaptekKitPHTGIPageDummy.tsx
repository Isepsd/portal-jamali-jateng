import React, { useState, useEffect } from 'react';

/** COMPONENTS */
import TableDataForDummy from '@app/modules/Table/TableDataForDummy';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

/** SERVICE */
import moment from 'moment';
import CardWidget from '@app/components/Card/CardWidget';
moment.locale('id');
import Filter from './Filter';

export default function LapTrafoGiLaporanBulanPageDummy() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [columns, setColumns] = useState<any>([]);
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = async () => {
    const path: any = 'https://example.com/dummy/path'; // Path for API or dummy data

    if (path === 'https://example.com/dummy/path') {
      // Data dummy
     
    } else {
      // If not dummy path, make API request
      const params: any = { page: 1, limit: 10, keyword: '' };

      // Create query string from params
      const queryParams = new URLSearchParams(params).toString();
      const fullPath = `${path}?${queryParams}`;

      // Fetch data from API
      const req: any = await fetch(fullPath, { method: 'GET' });
      const data: any = await req.json();

      // Set the data
      setDataRows(data.results || []);
    }
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const datum_range_after = searchParams.get("datum_range_after") || moment().subtract(1, "day").format("YYYY-MM-DD");
    const datum_range_before = searchParams.get("datum_range_before") || moment().format("YYYY-MM-DD");
    const kesimpulan = searchParams.get("kesimpulan") || "";

  
    // Dummy data untuk rows
    const dummyData = [
      {
        no: '1',
        listrik: 'PLN12345',
        noGangguan: 'GN001',
        dcc: 'DCC001',
        siaga1: 'Aktif',
        jamPadam: "2024-12-08T12:00:00",
        jamNyala: "2024-12-08T15:00:00",
        penyulang: 'Penyulang A',
        gi: 'GI001',
        status: 'VALID',
        area: 'Area 1',
        jenisJaringan: 'Distribusi',
        pmtOutStatus: 'Trip',
        cboStatus: 'Aktif',
        recloserStatus: 'Aktif',
        ampereKeluar: '200 A',
        ampereMasuk: '180 A',
        oc: 'Ya',
        ocm: 'Tidak',
        gf: 'Ya',
        gfm: 'Tidak',
        r: '50 A',
        s: '60 A',
        t: '70 A',
        ufr: 'Tidak',
        bc: 'Tidak',
        noIndication: 'Tidak',
        l1: '200 A',
        l2: '180 A',
        l3: '190 A',
        l0: '0 A',
        trafoGiTrip: 'Trafo 1',
        lokasiGangguan: 'Jl. Raya PLN',
        penyebabGangguan: 'Pohon tumbang',
        daerahPadam: 'Kelurahan ABC',
        jenisManuver: 'Switching',
        sisiGangguan: 'Penyulang A',
        pgc: 'Aktif',
        statusPgdb: 'Normal',
        estimasiNyala: '3 jam',
        adaGarduPadam: 'Ya',
        kirimTelegram: 'Ya',
        keterangan: 'Pemadaman akibat cuaca buruk',
        dispatcher1: 'John Doe',
        dispatcher2: 'Jane Smith',
        pengawas: 'Supervisor A',
        indikatorRelayTrafo: 'Relay Aktif',
      },
      {
        no: '2',
        listrik: 'PLN67890',
        noGangguan: 'GN002',
        dcc: 'DCC002',
        siaga1: 'Non-Aktif',
        jamPadam: "2024-12-08T12:00:00",
        jamNyala: "2024-12-08T15:00:00",
        penyulang: 'Penyulang B',
        gi: 'GI002',
        status: 'INVALID',
        area: 'Area 2',
        jenisJaringan: 'Transmisi',
        pmtOutStatus: 'Normal',
        cboStatus: 'Tidak Aktif',
        recloserStatus: 'Tidak Aktif',
        ampereKeluar: '250 A',
        ampereMasuk: '230 A',
        oc: 'Tidak',
        ocm: 'Ya',
        gf: 'Tidak',
        gfm: 'Ya',
        r: '45 A',
        s: '55 A',
        t: '65 A',
        ufr: 'Ya',
        bc: 'Ya',
        noIndication: 'Ya',
        l1: '210 A',
        l2: '200 A',
        l3: '220 A',
        l0: '0 A',
        trafoGiTrip: 'Trafo 2',
        lokasiGangguan: 'Jl. Listrik PLN',
        penyebabGangguan: 'Kabel putus',
        daerahPadam: 'Kelurahan XYZ',
        jenisManuver: 'Load Shedding',
        sisiGangguan: 'Penyulang B',
        pgc: 'Non-Aktif',
        statusPgdb: 'Abnormal',
        estimasiNyala: '2 jam',
        adaGarduPadam: 'Tidak',
        kirimTelegram: 'Tidak',
        keterangan: 'Perbaikan kabel transmisi',
        dispatcher1: 'Michael Scott',
        dispatcher2: 'Pam Beesly',
        pengawas: 'Supervisor B',
        indikatorRelayTrafo: 'Relay Tidak Aktif',
      },
    ];
    
  
    let col = [
      { Header: 'No', accessor: 'no', minWidth: '50px', disableFilters: true, show: true },
      { Header: 'Listrik', accessor: 'listrik',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'No Gangguan', accessor: 'noGangguan',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'DCC', accessor: 'dcc',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Siaga1', accessor: 'siaga1' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Jam Padam', accessor: 'jamPadam',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Jam Nyala', accessor: 'jamNyala',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Penyulang', accessor: 'penyulang',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'GI', accessor: 'gi' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Status', accessor: 'status',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Area', accessor: 'area' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Jenis Jaringan', accessor: 'jenisJaringan',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'PMT Out Status', accessor: 'pmtOutStatus',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'CBO Status', accessor: 'cboStatus',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Recloser Status', accessor: 'recloserStatus' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Ampere Keluar', accessor: 'ampereKeluar',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Ampere Masuk', accessor: 'ampereMasuk',  minWidth: '150px', disableFilters: false, show: true },
      {
        Header: 'Indikasi Relay',  minWidth: '150px', disableFilters: false, show: true,
        columns: [
          { Header: 'OC', accessor: 'oc' ,  minWidth: '50px', disableFilters: false, show: true},
          { Header: 'OCM', accessor: 'ocm' ,  minWidth: '50px', disableFilters: false, show: true},
          { Header: 'GF', accessor: 'gf' ,  minWidth: '50px', disableFilters: false, show: true},
          { Header: 'GFM', accessor: 'gfm',  minWidth: '50px', disableFilters: false, show: true },
          { Header: 'R', accessor: 'r',  minWidth: '50px', disableFilters: false, show: true },
          { Header: 'S', accessor: 's',  minWidth: '50px', disableFilters: false, show: true },
          { Header: 'T', accessor: 't' ,  minWidth: '50px', disableFilters: false, show: true},
          { Header: 'UFR', accessor: 'ufr',  minWidth: '50px', disableFilters: false, show: true },
          { Header: 'BC', accessor: 'bc', minWidth: '50px', disableFilters: false, show: true },
          { Header: 'No Indication', accessor: 'noIndication',  minWidth: '50px', disableFilters: false, show: true },
          { Header: 'L1', accessor: 'l1' ,  minWidth: '50px', disableFilters: false, show: true},
          { Header: 'L2', accessor: 'l2',  minWidth: '50px', disableFilters: false, show: true },
          { Header: 'L3', accessor: 'l3' ,  minWidth: '50px', disableFilters: false, show: true},
          { Header: 'L0', accessor: 'l0' ,  minWidth: '50px', disableFilters: false, show: true},
        ],
      },
      { Header: 'Trafo GI Trip', accessor: 'trafoGiTrip',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Lokasi Gangguan', accessor: 'lokasiGangguan',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Penyebab Gangguan', accessor: 'penyebabGangguan' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Daerah Padam', accessor: 'daerahPadam',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Jenis Manuver', accessor: 'jenisManuver' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Sisi Gangguan di', accessor: 'sisiGangguan' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'PGC', accessor: 'pgc' },
      { Header: 'Status PGDB', accessor: 'statusPgdb',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Estimasi Nyala', accessor: 'estimasiNyala',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Ada Gardu Padam', accessor: 'adaGarduPadam' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Kirim Telegram', accessor: 'kirimTelegram',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Keterangan', accessor: 'keterangan',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Dispatcher1', accessor: 'dispatcher1' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Dispatcher2', accessor: 'dispatcher2',  minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Pengawas', accessor: 'pengawas' ,  minWidth: '150px', disableFilters: false, show: true},
      { Header: 'Indikator Relay Trafo', accessor: 'indikatorRelayTrafo',  minWidth: '150px', disableFilters: false, show: true },
    ];
    // Generate angka acak untuk tiap bulan dan tambahkan ke dummyData

   // Filter data berdasarkan range tanggal
   const filteredData = dummyData.filter((data) => {
    const jamPadam = moment(data.jamPadam);
    return (
      jamPadam.isSameOrAfter(moment(datum_range_after, "YYYY-MM-DD")) &&
      jamPadam.isSameOrBefore(moment(datum_range_before, "YYYY-MM-DD")) &&
      (kesimpulan === "" || data.status.includes(kesimpulan))
    );
  });
  if (moment(datum_range_after).isAfter(moment("2024-12-06"))) {
    filteredData.push(  {
      no: '3',
      listrik: 'PLN67890',
      noGangguan: 'GN002',
      dcc: 'DCC002',
      siaga1: 'Non-Aktif',
      jamPadam: '13:30',
      jamNyala: '16:45',
      penyulang: 'Penyulang B',
      gi: 'GI002',
      status: 'VALID',
      area: 'Area 2',
      jenisJaringan: 'Transmisi',
      pmtOutStatus: 'Normal',
      cboStatus: 'Tidak Aktif',
      recloserStatus: 'Tidak Aktif',
      ampereKeluar: '250 A',
      ampereMasuk: '230 A',
      oc: 'Tidak',
      ocm: 'Ya',
      gf: 'Tidak',
      gfm: 'Ya',
      r: '45 A',
      s: '55 A',
      t: '65 A',
      ufr: 'Ya',
      bc: 'Ya',
      noIndication: 'Ya',
      l1: '210 A',
      l2: '200 A',
      l3: '220 A',
      l0: '0 A',
      trafoGiTrip: 'Trafo 2',
      lokasiGangguan: 'Jl. Listrik PLN',
      penyebabGangguan: 'Kabel putus',
      daerahPadam: 'Kelurahan XYZ',
      jenisManuver: 'Load Shedding',
      sisiGangguan: 'Penyulang B',
      pgc: 'Non-Aktif',
      statusPgdb: 'Abnormal',
      estimasiNyala: '2 jam',
      adaGarduPadam: 'Tidak',
      kirimTelegram: 'Tidak',
      keterangan: 'Perbaikan kabel transmisi',
      dispatcher1: 'Michael Scott',
      dispatcher2: 'Pam Beesly',
      pengawas: 'Supervisor B',
      indikatorRelayTrafo: 'Relay Tidak Aktif',
    },);
  }


  setDataRows(filteredData); // Set rows dengan data yang sudah difilter
    setColumns(col); // Set kolom
  }, [window.location.search]);
  


  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    const cols = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);

  return (
    <>
      <CardWidget title="Filter">
        <br />
        <Filter />
      </CardWidget>
      <br />
      <TableDataListAction add={false} columns={columns} setColumns={setColumns} title="Opsisdis - Rekap Data"></TableDataListAction>

      <TableDataForDummy
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi} // Pastikan fungsi ini dipanggil dengan benar
        rowData={dataRows}
        path="https://example.com/dummy/path" // Tidak perlu path karena kita menggunakan data dummy langsung
        primaryKey={'area'} // Gunakan key yang sesuai dengan data dummy
        deleteConfirmation
      />
    </>
  );
}
