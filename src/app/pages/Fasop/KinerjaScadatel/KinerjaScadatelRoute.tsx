import Error404 from "@app/components/Error/Error404";
import React from "react";
import { Route, Routes } from "react-router-dom";

import TopBarLoader from "@app/components/Loader/TopBarLoader";
// import JarJenisPembangkitPage from './JenisPembangkit/JarJenisPembangkitPage';
// import JarJenisPembangkitFormPage from './JenisPembangkit/JarJenisPembangkitFormPage';

/** PAGE */
// const JarGarduDistribusiPage = React.lazy(() => import("@app/pages/MasterData/Jaringan/GarduDistribusi/JarGarduDistribusiPage"))
// const JarGarduDistribusiForm = React.lazy(() => import("@app/pages/MasterData/Jaringan/GarduDistribusi/JarGarduDistribusiFormPage"))

const KinTelemeteringPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/Telemetering/KinTelemeteringPage"));
const KinTelesignalPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/Telesignal/KinTelesignalPage"));
const KinTelesignalDetailFormPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/Telesignal/KinTelesignalDetailFormPage"));
const KinCatuDayaPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/CatuDaya/KinCatuDayaPage"));
const KinCatuDayaDetailFormPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/CatuDaya/KinCatuDayaDetailFormPage"));
const KinRtuPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/Rtu/KinRtuPage"));
const KinRtuDetailPageForm = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/Rtu/KinRtuDetailPageForm"));
const KinMasterStationPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/MasterStation/KinMasterStationPage"));
const KinMasterStationDetailformPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/MasterStation/KinMasterStationDetailformPage"));
const TripPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/Trip/KinTripPage"));
const KinRemoteControlPage = React.lazy(() => import("@app/pages/Fasop/KinerjaScadatel/RemoteControl/KinRemoteControlPage"));
// const KinEstimatorStatePage = React.lazy(() => import("@app/pages/Fasop/Scadatel/NewKinerjaScadatel/EstimatorState/KinEstimatorStateJQ"));





export default function KinerjaScadatelRoute() {
  return (
    <>
      <Routes>
        {/* <Route path="/state-estimator">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <KinEstimatorStatePage />
              </React.Suspense>
            }
          />
        </Route> */}
        <Route path="/telemetering">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <KinTelemeteringPage />
              </React.Suspense>
            }
          />
        </Route>

        <Route path='telesignal'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><KinTelesignalPage /></React.Suspense>} />
          {/* <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          {/* <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          <Route path="detail/:ids" element={<React.Suspense fallback={<TopBarLoader />}><KinTelesignalDetailFormPage /></React.Suspense>} />
        </Route>
        <Route path='catu-daya'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><KinCatuDayaPage /></React.Suspense>} />
          {/* <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          {/* <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          <Route path="detail/:ids" element={<React.Suspense fallback={<TopBarLoader />}><KinCatuDayaDetailFormPage /></React.Suspense>} />
        </Route>
        <Route path='rtu'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><KinRtuPage /></React.Suspense>} />
          {/* <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          {/* <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          <Route path="detail/:ids" element={<React.Suspense fallback={<TopBarLoader />}><KinRtuDetailPageForm /></React.Suspense>} />
        </Route>
        <Route path='master-station'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><KinMasterStationPage /></React.Suspense>} />
          {/* <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          {/* <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          <Route path="detail/:ids" element={<React.Suspense fallback={<TopBarLoader />}><KinMasterStationDetailformPage /></React.Suspense>} />
        </Route>

      

        <Route path="/trip">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <TripPage />
              </React.Suspense>
            }
          />
        </Route>

        <Route path="/remote-control">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <KinRemoteControlPage />
              </React.Suspense>
            }
          />
        </Route>

        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  );
}
