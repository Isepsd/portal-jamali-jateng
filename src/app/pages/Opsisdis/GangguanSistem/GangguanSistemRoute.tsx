import Error404 from '@app/components/Error/Error404';
import React from 'react';
import { Route, Routes } from 'react-router-dom';

import TopBarLoader from '@app/components/Loader/TopBarLoader';

/** PAGE */
// const RekapPadamPage = React.lazy(() => import('@app/pages/Opsisdis/EntriGangguanPadam/RekapPadam/RekapPadamPage'));
// const RekapPadamDetail = React.lazy(() => import('@app/pages/Opsisdis/EntriGangguanPadam/RekapPadam/DetailRekapPadam'));
// const AddRekapPadam = React.lazy(() => import('@app/pages/Opsisdis/EntriGangguanPadam/RekapPadam/AddRekapPadam'));
// const RincianPadamPage = React.lazy(() => import('@app/pages/Opsisdis/EntriGangguanPadam/RincianPadam/RincianPadamPage'));
const RekapPadamPageJQ = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/GangguanSubsistem/RekapPadamPageJQ'));
const UpdateRekapPadam = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/GangguanSubsistem/UpdateRekapPadam'));
const UpdateRekapPadamEdit = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/GangguanSubsistem/UpdateRekapPadamEdit'));
const OlsPageJQ = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/OLS/MLS/OlsPageJQ'));
const UpdateAddOLS = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/OLS/MLS/UpdateAddOLS'));
const UpdateEditOLS = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/OLS/MLS/UpdateEditOLS'));
const GangguanUFRPageJQ = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/GangguanUFR/GangguanUFRPageJQ'));
const UpdateGangguanUFR = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/GangguanUFR/UpdateGangguanUFR'));
const UpdateGangguanUFREdit = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/GangguanUFR/UpdateGangguanUFREdit'));

// const TrafoPageJQ = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/TrafoGI/TrafoGIPageJQ'));
// const UpdateAddTrafo = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/TrafoGI/UpdateAddTrafo'));
// const UpdateEditTrafo = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/TrafoGI/UpdateEditTrafo'));

const TrafoPageJQ = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/TrafoGINew/TrafoGIPageJQ'));
const UpdateAddTrafo = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/TrafoGINew/UpdateAddTrafo'));
const UpdateEditTrafo = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/TrafoGINew/UpdateEditTrafo'));

const CBOGPageJQ = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/CBOGRecloserSSO/CBOGPageJQ'));
const UpdateAddCBOG = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/CBOGRecloserSSO/UpdateAddCBOG'));
const UpdateEditCBOG = React.lazy(() => import('@app/pages/Opsisdis/GangguanSistem/CBOGRecloserSSO/UpdateEditCBOG'));
// const EnergyHarianPage = React.lazy(
//   () => import("@app/pages/Opsisdis/GangguanSistem/TargetUP3/EnergyHarianPageNew")
// );
const MingguanUp3Page = React.lazy(
  () => import("@app/pages/Opsisdis/GangguanSistem/TargetRealisasi/TargetUp3Bulan/MingguanUp3Page")
);
const BulananUp3Page = React.lazy(
  () => import("@app/pages/Opsisdis/GangguanSistem/TargetRealisasi/TargetUp3BulanReal/BulananUp3Page")
);
const BulananULPPage = React.lazy(
  () => import("@app/pages/Opsisdis/GangguanSistem/TargetRealisasi/TargetULPBulan/BulananULPPage")
);
const LapPenyulangGangguanHariJQDummy = React.lazy(
  () => import("@app/pages/Opsisdis/GangguanSistem/DashboardTable/FgtmGangguanPage")
);
const LapPenyulangGangguanHariH1JQDummy = React.lazy(
  () => import("@app/pages/Opsisdis/GangguanSistem/DashboardTableH1/FgtmGangguanPage")
);
export default function GangguanSistemRoute() {
  return (
    <>

        
      <Routes>
      <Route path='gangguan-sub-sistem'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><RekapPadamPageJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} />
          <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadamEdit /></React.Suspense>} />
        </Route>
      <Route path='ols-mls'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><OlsPageJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateAddOLS /></React.Suspense>} />
          {/* <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateEditOLS /></React.Suspense>} /> */}
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><UpdateEditOLS /></React.Suspense>} />
        </Route>
       
      <Route path='gangguan-ufr'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><GangguanUFRPageJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateGangguanUFR /></React.Suspense>} />
          <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateGangguanUFR /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><UpdateGangguanUFREdit /></React.Suspense>} />
        </Route>

      <Route path='gangguan-trafo-gi'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><TrafoPageJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateAddTrafo /></React.Suspense>} />
          {/* <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateGangguanUFR /></React.Suspense>} /> */}
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><UpdateEditTrafo /></React.Suspense>} />
        </Route>
        <Route path='cbog-recloser-sso'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><CBOGPageJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateAddCBOG /></React.Suspense>} />
          {/* <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateGangguanUFR /></React.Suspense>} /> */}
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><UpdateEditCBOG /></React.Suspense>} />
        </Route>    
       {/* <Route path='target-gangguan-up3'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><EnergyHarianPage /></React.Suspense>} />
          </Route>     */}
       <Route path='target-mingguan-up3'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><MingguanUp3Page /></React.Suspense>} />
          </Route>    
          <Route path='target-bulanan-up3'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><BulananUp3Page /></React.Suspense>} />
          </Route>   
        <Route path='target-bulanan-ulp'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><BulananULPPage /></React.Suspense>} />
          </Route>   
       <Route path='dashboard-gangguan'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanHariJQDummy /></React.Suspense>} />
          </Route>
       <Route path='dashboard-gangguan-h1'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><LapPenyulangGangguanHariH1JQDummy /></React.Suspense>} />
          </Route>       
        <Route path='*' element={<Error404 type='admin' />}></Route>
      </Routes>
    </>
  );
}
