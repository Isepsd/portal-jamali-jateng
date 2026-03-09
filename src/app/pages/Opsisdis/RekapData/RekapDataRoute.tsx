import Error404 from '@app/components/Error/Error404';
import React from 'react'
import { Route, Routes } from 'react-router-dom';

import TopBarLoader from '@app/components/Loader/TopBarLoader';

/** PAGE */
const LapPenyulangGangguanTahunJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/PenyulangGangguanPerTahun/LapPenyulangGangguanTahunJQDummy"))
const LapPenyulangGangguanBulanJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/PenyulangGangguanBulan/LapPenyulangGangguanBulanJQDummy"))
const LapPenyulangGangguanHariJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/PenyulangGangguanHari/LapPenyulangGangguanHariJQDummy"))
const LapPenyulangGangguanTanggalJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/PenyulangGangguanPerTanggal/LapPenyulangGangguanTanggalJQDummy"))
const LapPenyulangGangguanPerJenisGangguanJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/PenyulangGangguanPerJenisGangguan/LapPenyulangGangguanPerJenisGangguanJQDummy"))
const LapPenyulangGangguanWRCWNRCJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/PenyulangGangguanWRCWNRC/LapPenyulangGangguanWRCWNRCJQDummy"))
const LapPenyulangGangguanRecoveryTimeJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/PenyulangGangguanRecoveryTime/LapPenyulangGangguanRecoveryTimeJQDummy"))
const LapPenyulangGangguanWRCJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/PenyulangGangguanWRC/LapPenyulangGangguanWRCJQDummy"))

const LapTrafoGiLaporanTahunPage = React.lazy(() => import("@app/pages/Opsisdis/RekapData/TrafoGiLaporanTahun/TrafoGiLaporanTahunPageDummy"))
const LapTrafoGiLaporanBulanPage = React.lazy(() => import("@app/pages/Opsisdis/RekapData/TrafoGiLaporanBulan/LapTrafoGiLaporanBulanPageDummy"))
const LapTrafoGiLaporanHariPage = React.lazy(() => import("@app/pages/Opsisdis/RekapData/TrafoGiLaporanHari/LapTrafoGiLaporanHariPageDummy"))

const LapMVCELLGangguanTahunJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/MvcellGangguanTahun/LapMVCELLGangguanTahunJQDummy"))
const LapMVCELLGangguanBulanJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/MvcellGangguanBulan/LapMVCELLGangguanBulanJQDummy"))
const LapMVCELLGangguanHariJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/MvcellGangguanHari/LapMVCELLGangguanHariJQDummy"))

const LapSiaga1JTMPage = React.lazy(() => import("@app/pages/Opsisdis/RekapData/LaporanSiaga1JTM/Siaga1JTMPageJQDummy"))
const RekapDeteksiJTMJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/LaporanSiaga1JTM/RekapDeteksiJTMJQDummy"))

const RekapGarduBanjirPageJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/LaporanGarduPadam/RekapGarduBanjirPageJQDummy"))
const RekapGarduPadamrPageJQ = React.lazy(() => import("@app/pages/Opsisdis/RekapData/LaporanGarduPadam/RekapGarduPadamPageJQDummy"))
const RekapSaidiSaifiDummy = React.lazy(() => import("@app/pages/Opsisdis/RekapData/LaporanGarduPadam/RekapSaidiSaifiDummy"))

const LapTrafoDisGangguanTahunPage = React.lazy(() => import("@app/pages/Opsisdis/RekapData/TrafoDisGangguanTahun/LapTrafoDisGangguanTahunPageDummy"))
const LapTrafoDisGangguanBulanPage = React.lazy(() => import("@app/pages/Opsisdis/RekapData/TrafoDisGangguanBulan/LapTrafoDisGangguanBulanPageDummy"))
const LapTrafoDisGangguanHariPage = React.lazy(() => import("@app/pages/Opsisdis/RekapData/TrafoDisGangguanHari/LapTrafoDisGangguanHariPageDummy"))

const FgtmPerBulanPageDummy = React.lazy(() => import("@app/pages/Opsisdis/RekapData/FGTM/FgtmPerBulan/FgtmPerBulanPageDummy"))
const LapGgnPenyulangValidasiPageDummy = React.lazy(() => import("@app/pages/Opsisdis/RekapData/FGTM/LapGgnPenyulangValidasi/LapGgnPenyulangValidasiPageDummy"))
const LapGgnCBOPageDummy = React.lazy(() => import("@app/pages/Opsisdis/RekapData/FGTM/LapGgnCBO/LapGgnCBOPageDummy"))
const LaptekKitPHTGIPageDummy = React.lazy(() => import("@app/pages/Opsisdis/RekapData/FGTM/LaptekKitPHTGI/LaptekKitPHTGIPageDummy"))

const LaporanPadamPage = React.lazy(() => import("@app/pages/Opsisdis/RekapData/LaporanPadam/LaporanPadamPage"))
const LaporanPadamForm = React.lazy(() => import("@app/pages/Opsisdis/RekapData/LaporanPadam/LaporanPadamForm"))
// const RekapPadamRoute = React.lazy(() => import("@app/pages/Opsisdis/RekapPadam/RekapPadamRoute"))

export default function RekapDataRoute() {
  return (
    <>
      <Routes>
        <Route path="penyulang/tahun" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanTahunJQ /></React.Suspense>} />
        <Route path="penyulang/bulan" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanBulanJQ /></React.Suspense>} />
        <Route path="penyulang/hari" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanHariJQ /></React.Suspense>} />
        <Route path="penyulang/tanggal" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanTanggalJQ /></React.Suspense>} />
        <Route path="penyulang/jenis_gangguan" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanPerJenisGangguanJQ /></React.Suspense>} />
        <Route path="penyulang/wrcwnrc" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanWRCWNRCJQ /></React.Suspense>} />
        <Route path="penyulang/recovery" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanRecoveryTimeJQ /></React.Suspense>} />
        <Route path="penyulang/wrc" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanWRCJQ /></React.Suspense>} />

        <Route path="trafo-gi/tahun" element={<React.Suspense fallback={<TopBarLoader />}><LapTrafoGiLaporanTahunPage /></React.Suspense>} />
        <Route path="trafo-gi/bulan" element={<React.Suspense fallback={<TopBarLoader />}><LapTrafoGiLaporanBulanPage /></React.Suspense>} />
        <Route path="trafo-gi/hari" element={<React.Suspense fallback={<TopBarLoader />}><LapTrafoGiLaporanHariPage /></React.Suspense>} />

        <Route path="mvcell/tahun" element={<React.Suspense fallback={<TopBarLoader />}><LapMVCELLGangguanTahunJQ /></React.Suspense>} />
        <Route path="mvcell/bulan" element={<React.Suspense fallback={<TopBarLoader />}><LapMVCELLGangguanBulanJQ /></React.Suspense>} />
        <Route path="mvcell/hari" element={<React.Suspense fallback={<TopBarLoader />}><LapMVCELLGangguanHariJQ /></React.Suspense>} />

        <Route path="siaga1jtm" element={<React.Suspense fallback={<TopBarLoader />}><LapSiaga1JTMPage /></React.Suspense>} />
        <Route path="rekap-deteksi-jtm" element={<React.Suspense fallback={<TopBarLoader />}><RekapDeteksiJTMJQ /></React.Suspense>} />

        <Route path="rekap-gardu-banjir" element={<React.Suspense fallback={<TopBarLoader />}><RekapGarduBanjirPageJQ /></React.Suspense>} />
        <Route path="rekap-gardu-padam" element={<React.Suspense fallback={<TopBarLoader />}><RekapGarduPadamrPageJQ /></React.Suspense>} />
        <Route path="saidi-saifi" element={<React.Suspense fallback={<TopBarLoader />}><RekapSaidiSaifiDummy /></React.Suspense>} />

        <Route path="trafo-dis/tahun" element={<React.Suspense fallback={<TopBarLoader />}><LapTrafoDisGangguanTahunPage /></React.Suspense>} />
        <Route path="trafo-dis/bulan" element={<React.Suspense fallback={<TopBarLoader />}><LapTrafoDisGangguanBulanPage /></React.Suspense>} />
        <Route path="trafo-dis/hari" element={<React.Suspense fallback={<TopBarLoader />}><LapTrafoDisGangguanHariPage /></React.Suspense>} />

        <Route path="fgtm-per-bulan" element={<React.Suspense fallback={<TopBarLoader />}><FgtmPerBulanPageDummy /></React.Suspense>} />
        <Route path="lap-ggn-penyulang-validasi" element={<React.Suspense fallback={<TopBarLoader />}><LapGgnPenyulangValidasiPageDummy /></React.Suspense>} />
        <Route path="lap-ggn-cbo" element={<React.Suspense fallback={<TopBarLoader />}><LapGgnCBOPageDummy /></React.Suspense>} />
        <Route path="laptek-kitphtgi" element={<React.Suspense fallback={<TopBarLoader />}><LaptekKitPHTGIPageDummy /></React.Suspense>} />

        <Route path="padam">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><LaporanPadamPage /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><LaporanPadamForm /></React.Suspense>} />
        </Route>
        {/* <Route path="padam" element={<React.Suspense fallback={<TopBarLoader />}><RekapPadamRoute /></React.Suspense>} /> */}
        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  )
}
