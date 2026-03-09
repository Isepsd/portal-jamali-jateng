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
    const thn_bln = searchParams.get('thn_bln');
  
    // Dummy data untuk rows
    const dummyData = [
      { area: 'BANTEN SELATAN' },
      { area: 'BANTEN UTARA' },
      { area: 'CIKOKOL' },
      { area: 'CIKUPA' },
      { area: 'SERPONG' },
      { area: 'TELUK NAGA' },
      { area: 'UP2D JATENG' },
    ];
  
    let col: any = [{ Header: 'Area', accessor: 'area', minWidth: '150px', disableFilters: false, show: true }];
  
    // Generate angka acak untuk tiap bulan dan tambahkan ke dummyData
    dummyData.forEach((row:any) => {
      for (let index = 1; index <= 12; index++) {
        const randomValue = thn_bln === '2024-10' || thn_bln === '2024-09' ? Math.floor(Math.random() * 100) : 0;
        row[`jlh_${index}`] = randomValue; // Tambahkan nilai acak ke kolom bulan
      }
    });
  
    // Loop through months (1 to 12) untuk menambahkan kolom
    for (let index = 1; index <= 12; index++) {
      const name: any = moment(`2024${index}`, 'YYYYM').format('MMMM');
  
      col.push({
        Header: `${name}`,
        accessor: `jlh_${index}`,
        minWidth: '50px',
        disableFilters: false,
        show: true,
        Cell: ({ value }: any) => value || 0, // Gunakan nilai dari dummyData
      });
    }
  
    setDataRows(dummyData); // Set rows dengan data yang berisi angka acak
    setColumns(col); // Set kolom
  }, [window.location.search]);
  
  /** CALCULATE TOTALS FOR EACH MONTH */
  const calculateTotals = () => {
    return Array.from({ length: 12 }, (_, index) => {
      const columnKey = `jlh_${index + 1}`;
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
      <TableDataListAction add={false} columns={columns} setColumns={setColumns} title="Opsisdis - Rekap Data"></TableDataListAction>

      <TableDataForDummy
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi} // Pastikan fungsi ini dipanggil dengan benar
        rowData={dataRows}
        path="https://example.com/dummy/path" // Tidak perlu path karena kita menggunakan data dummy langsung
        primaryKey={'area'} // Gunakan key yang sesuai dengan data dummy
        deleteConfirmation
      />

      {/* Totals Card */}


<table style={{ marginTop: '20px', borderCollapse: 'collapse', width: '100%', textAlign: 'center' }}>
  <thead>
    <tr style={{ background: '#f8f9fa' }}>
      {Array.from({ length: 12 }).map((_, index) => (
        <th key={index} style={{ border: '1px solid #ddd', padding: '10px' }}>
          {moment(`2024-${index + 1}`, 'YYYY-M').format('MMMM')}
        </th>
      ))}
    </tr>
  </thead>
  <tbody>
    <tr>
      {totals.map((total, index) => (
        <td key={index} style={{ border: '1px solid #ddd', padding: '10px' }}>
          {total}
        </td>
      ))}
    </tr>
  </tbody>
</table>


    </>
  );
}
