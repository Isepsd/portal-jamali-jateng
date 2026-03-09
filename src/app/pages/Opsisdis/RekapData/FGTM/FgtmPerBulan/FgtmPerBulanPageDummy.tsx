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
    // Dummy data untuk rows
    const dummyData = [
      {
        area: 'BANTEN SELATAN',
        penyulang: 15,
        jtm: 120.5,
        i1: 5,
        i2: 3,
        i3: 2,
        i4: 1,
        jumlahin: 11,
        e1: 4,
        e2: 2,
        e3: 1,
        e4: 3,
        jumlaheks: 10,
        '<5': 6,
        '>5': 21,
        perkms: 14.2,
      },
      {
        area: 'BANTEN UTARA',
        penyulang: 12,
        jtm: 110.3,
        i1: 6,
        i2: 4,
        i3: 1,
        i4: 2,
        jumlahin: 13,
        e1: 5,
        e2: 1,
        e3: 2,
        e4: 4,
        jumlaheks: 12,
        '<5': 7,
        '>5': 25,
        perkms: 15.1,
      },
      {
        area: 'CIKOKOL',
        penyulang: 10,
        jtm: 95.4,
        i1: 4,
        i2: 2,
        i3: 2,
        i4: 1,
        jumlahin: 9,
        e1: 3,
        e2: 2,
        e3: 1,
        e4: 2,
        jumlaheks: 8,
        '<5': 5,
        '>5': 17,
        perkms: 12.8,
      },
      {
        area: 'CIKUPA',
        penyulang: 8,
        jtm: 85.0,
        i1: 3,
        i2: 3,
        i3: 1,
        i4: 2,
        jumlahin: 9,
        e1: 2,
        e2: 3,
        e3: 1,
        e4: 1,
        jumlaheks: 7,
        '<5': 6,
        '>5': 16,
        perkms: 10.4,
      },
      {
        area: 'SERPONG',
        penyulang: 20,
        jtm: 200.1,
        i1: 7,
        i2: 6,
        i3: 3,
        i4: 4,
        jumlahin: 20,
        e1: 6,
        e2: 5,
        e3: 3,
        e4: 4,
        jumlaheks: 18,
        '<5': 10,
        '>5': 38,
        perkms: 20.3,
      },
      {
        area: 'TELUK NAGA',
        penyulang: 14,
        jtm: 130.7,
        i1: 5,
        i2: 4,
        i3: 2,
        i4: 3,
        jumlahin: 14,
        e1: 5,
        e2: 4,
        e3: 2,
        e4: 3,
        jumlaheks: 14,
        '<5': 9,
        '>5': 28,
        perkms: 17.5,
      },
      {
        area: 'UP2D JATENG',
        penyulang: 25,
        jtm: 300.3,
        i1: 10,
        i2: 8,
        i3: 5,
        i4: 6,
        jumlahin: 29,
        e1: 8,
        e2: 7,
        e3: 6,
        e4: 5,
        jumlaheks: 26,
        '<5': 15,
        '>5': 55,
        perkms: 30.2,
      },
    ];
  
    let col: any = [
      { Header: 'Area', accessor: 'area', minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Jumlah Penyulang (BUAH)', accessor: 'penyulang', minWidth: '150px', disableFilters: false, show: true },
      { Header: 'Jumlah Panjang JTM (KMS)', accessor: 'jtm', minWidth: '150px', disableFilters: false, show: true },
      {
        Header: 'GANGGUAN',
        accessor: '',
        minWidth: '120px',
        show: true,
        disableFilters: true,
        disableSortBy:true,
        columns: [
          {
            Header: 'PENYEBAB INTERNAL',
            accessor: '',
            minWidth: '120px',
            show: true,
            disableFilters: true,
            disableSortBy:true,
            columns: [
              { Header: 'I-1', accessor: 'i1', minWidth: '50px', disableFilters: false, show: true },
              { Header: 'I-2', accessor: 'i2', minWidth: '50px', disableFilters: false, show: true },
              { Header: 'I-3', accessor: 'i3', minWidth: '50px', disableFilters: false, show: true },
              { Header: 'I-4', accessor: 'i4', minWidth: '50px', disableFilters: false, show: true },
              { Header: 'Jumlah(9=5+6+7+8)', accessor: 'jumlahin', minWidth: '50px', disableFilters: false, show: true },
            ],
          },
          {
            Header: 'PENYEBAB EKSTERNAL',
            accessor: '',
            minWidth: '120px',
            show: true,
            disableFilters: true,
            disableSortBy:true,
            columns: [
              { Header: 'E-1', accessor: 'e1', minWidth: '50px', disableFilters: false, show: true },
              { Header: 'E-2', accessor: 'e2', minWidth: '50px', disableFilters: false, show: true },
              { Header: 'E-3', accessor: 'e3', minWidth: '50px', disableFilters: false, show: true },
              { Header: 'E-4', accessor: 'e4', minWidth: '50px', disableFilters: false, show: true },
              { Header: 'Jumlah(14=10+11+12+13)', accessor: 'jumlaheks', minWidth: '50px', disableFilters: false, show: true },
            ],
          },
          {
            Header: 'JUMLAH GANGGUAN',
            accessor: '',
            minWidth: '120px',
            show: true,
            disableFilters: true,
            disableSortBy:true,
            columns: [
              { Header: '<=5 (15)', accessor: '<5', minWidth: '50px', disableFilters: false, show: true },
              { Header: '>5 (16=9+14)', accessor: '>5', minWidth: '50px', disableFilters: false, show: true },
            ],
          },
        ],
      },
      { Header: 'PER 100 KMS (KALI) 17', accessor: 'perkms', minWidth: '150px', disableFilters: false, show: true },
    ];
  
    setDataRows(dummyData); // Set rows dengan data dummy
    setColumns(col); // Set kolom
  }, [window.location.search]);
  
  
  const calculateTotals = () => {
    // Ambil nama kolom numerik yang ingin dihitung totalnya
    const numericColumns = [
      'penyulang',
      'jtm',
      'i1',
      'i2',
      'i3',
      'i4',
      'jumlahin',
      'e1',
      'e2',
      'e3',
      'e4',
      'jumlaheks',
      '<5',
      '>5',
      'perkms',
    ];
  
    // Hitung total untuk setiap kolom numerik
    return numericColumns.map((columnKey) => {
      return dataRows.reduce((acc: number, row: any) => acc + (row[columnKey] || 0), 0);
    });
  };
  
  const totals = calculateTotals();
  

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
      <TableDataListAction add={false} 
      columns={columns} 
      setColumns={setColumns} 
      title="Opsisdis - Rekap Data - FGTM">

      </TableDataListAction>

      <TableDataForDummy
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi} // Pastikan fungsi ini dipanggil dengan benar
        rowData={dataRows}
        path="https://example.com/dummy/path" // Tidak perlu path karena kita menggunakan data dummy langsung
        primaryKey={'area'} // Gunakan key yang sesuai dengan data dummy
        deleteConfirmation
      />

      {/* Totals Card */}
      <div>
      <table style={{ marginTop: '20px', borderCollapse: 'collapse', width: '100%', textAlign: 'center' }}>
      <thead>
        <tr style={{ background: '#f8f9fa' }}>
          {['Jumlah Penyulang', 'Jumlah Panjang JTM', 'I-1', 'I-2', 'I-3', 'I-4', 'Jumlah Internal', 'E-1', 'E-2', 'E-3', 'E-4', 'Jumlah Eksternal', '<=5', '>5', 'Per 100 KMS'].map((header, index) => (
            <th key={index} style={{ border: '1px solid #ddd', padding: '10px' }}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {totals.map((total, index) => (
            <td key={index} style={{ border: '1px solid #ddd', padding: '10px' }}>{total}</td>
          ))}
        </tr>
      </tbody>
    </table>

{/* Keterangan */}
<div style={{ marginTop: '20px', fontSize: '14px', lineHeight: '1.6' }}>
    <strong>KETERANGAN :</strong>
    <ul style={{ listStyle: 'none', padding: 0 }}>
      <li><strong>I-1:</strong> KOMPONEN JTM</li>
      <li><strong>I-2:</strong> PERALATAN JTM</li>
      <li><strong>I-3:</strong> TRAFO DAN LAINNYA</li>
      <li><strong>I-4:</strong> TIANG</li>
      <li><strong>E-1:</strong> POHON</li>
      <li><strong>E-2:</strong> BENCANA ALAM</li>
      <li><strong>E-3:</strong> PEKERJAAN PIHAK III/BINATANG</li>
      <li><strong>E-4:</strong> LAYANG-LAYANG/UMBUL-UMBUL, DLL</li>
    </ul>
  </div>
  </div>


    </>
  );
}
