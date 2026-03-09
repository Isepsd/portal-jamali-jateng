import React, { useEffect, useState } from 'react';
import { API_PATH } from '@app/services/_path.service';
import { getAllByPath } from '@app/services/main.service';
import axios from 'axios';

interface RekapPadamPageNewwDetailProps {
  id: any;
}

const RekapPadamPageNewwDetail: React.FC<RekapPadamPageNewwDetailProps> = ({ id }) => {
  const [subRows, setSubRows] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const source = axios.CancelToken.source();

    const fetchData = async () => {
      const penyulangfiPath = API_PATH().opsisdis.rekap_padam.kronologis;
      const params = {
        page: -1,
        limit: -1,
        id_trans_anev_gangguan: id,
      };

      try {
        const data: any = await getAllByPath(penyulangfiPath, params, source.token);
        if (data?.results && Array.isArray(data.results)) {
          setSubRows(data.results);
        } else {
          setSubRows([]);
        }
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error('Error fetching detail gangguan:', error);
        }
        setSubRows([]);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }

    return () => {
      source.cancel('Cancelled on unmount');
    };
  }, [id]);

  if (loading) {
    return <div>Loading detail data...</div>;
  }

  if (subRows.length === 0) {
    return <div>Data Manuver Masih Kosong</div>;
  }

  return (
    <div className="p-2">
      <table className="table table-bordered table-sm">
        <thead>
             {/* HEADER PALING ATAS */}
      <tr>
        <th colSpan={23} style={{ textAlign: "left", fontWeight: "bold", background: "#f2f2f2" }}>
          PENORMALAN
        </th>
      </tr>
         <tr>
            <th rowSpan={2}>NO</th>
            <th rowSpan={2}>UP3</th>
            <th rowSpan={2}>GARDU INDUK</th>
            <th rowSpan={2}>TRAFO</th>
            <th rowSpan={2}>FEEDER</th>
            <th rowSpan={2}>PERALATAN SWITCHING</th>
            <th rowSpan={2}>JENIS PERALATAN</th>

            <th colSpan={4}>KONTROL OPEN</th>
            <th colSpan={4}>KONTROL CLOSE</th>

            <th colSpan={2}>BEBAN (AMPERE)</th>

            <th rowSpan={2}>TEGANGAN (KV)</th>
            <th rowSpan={2}>DURASI</th>
            <th rowSpan={2}>DAYA HILANG (KW)</th>
            <th rowSpan={2}>ENERGI HILANG (KWH)</th>
            <th rowSpan={2}>KLASIFIKASI PEKERJAAN</th>
            <th rowSpan={2}>KETERANGAN</th>
            <th rowSpan={2}>KONFIGURASI JARINGAN PASCA PEKERJAAN</th>
          </tr>

          <tr>
            <th>TANGGAL</th>
            <th>JAM</th>
            <th>R/L/S</th>
            <th>KOMUNIKASI</th>

            <th>TANGGAL</th>
            <th>JAM</th>
            <th>R/L/S</th>
            <th>KOMUNIKASI</th>

            <th>SEBELUM</th>
            <th>SESUDAH</th>
          </tr>
        </thead>

        <tbody>
          {subRows.map((item, index) => (
            <tr key={item.id || index}>
              <td>{index + 1}</td>

              <td>{item.up3 ?? '-'}</td>
              <td>{item.gardu_induk ?? '-'}</td>
              <td>{item.trafo ?? '-'}</td>
              <td>{item.feeder ?? '-'}</td>
              <td>{item.peralatan_switching ?? '-'}</td>
              <td>{item.jenis_peralatan ?? '-'}</td>

              {/* KONTROL OPEN */}
              <td>{item.open_tanggal ?? '-'}</td>
              <td>{item.open_jam ?? '-'}</td>
              <td>{item.open_rls ?? '-'}</td>
              <td>{item.open_komunikasi ?? '-'}</td>

              {/* KONTROL CLOSE */}
              <td>{item.close_tanggal ?? '-'}</td>
              <td>{item.close_jam ?? '-'}</td>
              <td>{item.close_rls ?? '-'}</td>
              <td>{item.close_komunikasi ?? '-'}</td>

              {/* BEBAN */}
              <td>{item.beban_sebelum ?? '-'}</td>
              <td>{item.beban_sesudah ?? '-'}</td>

              <td>{item.tegangan ?? '-'}</td>
              <td>{item.durasi ?? '-'}</td>
              <td>{item.daya_hilang ?? '-'}</td>
              <td>{item.energi_hilang ?? '-'}</td>
              <td>{item.klasifikasi_pekerjaan ?? '-'}</td>
              <td>{item.keterangan ?? '-'}</td>
              <td>{item.konfigurasi_jaringan ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RekapPadamPageNewwDetail;
