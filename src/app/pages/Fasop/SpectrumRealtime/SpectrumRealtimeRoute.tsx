import Error404 from '@app/components/Error/Error404';
import React from 'react'
import { Route, Routes } from 'react-router-dom';

import TopBarLoader from '@app/components/Loader/TopBarLoader';

/** PAGE */
const SrMessagePage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/Message/SrMessagePage"))
const SrStatusDigitalPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/StatusDigital/SrStatusDigitalPage"))
const StatSoePage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/soe/StatSoePage"))
const SrStatusAnalogPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/StatusAnalog/SrStatusAnalogPage"))
const SrStatusMasterPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/StatusMaster/SrStatusMasterPage"))
const SrStatusRTUPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/StatusRTU/SrStatusRTUPage"))
const SrUFRPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/UFR/SrUFRPage"))
const StatTelemeteringPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/Telemetering/StatTelemeteringPage"))
const StatMasterStationPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/MasterStation/StatMasterStationPage"))
const StatRtuPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/RTU/StatRtuPage"))
const StatTelesignalPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/Telesignal/StatTelesignalPage"))
const StatCatuDayaPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/CatuDaya/StatCatuDayaPage"))
// const StatMonitoringFLISRPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/MonitoringFLISR/StatMonitoringFLISRPage"))
const StatMonitoringFLISRPage = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/MonitoringFLISR/StatMonitoringFLISR2Page"))
const TopologiStatusNetwork = React.lazy(() => import("@app/pages/Fasop/SpectrumRealtime/TopologiStatusNetwork/MonitoringGarduJQ"))

export default function SpectrumRealtimeRoute() {
  return (
    <>
      <Routes>
        <Route path="telemetering" element={<React.Suspense fallback={<TopBarLoader />}><StatTelemeteringPage /></React.Suspense>} />
        <Route path="soe-and-alarm-proteksi" element={<React.Suspense fallback={<TopBarLoader />}><StatSoePage /></React.Suspense>} />
        <Route path="master-station" element={<React.Suspense fallback={<TopBarLoader />}><StatMasterStationPage /></React.Suspense>} />
        <Route path="rtu" element={<React.Suspense fallback={<TopBarLoader />}><StatRtuPage /></React.Suspense>} />
        <Route path="telesignal" element={<React.Suspense fallback={<TopBarLoader />}><StatTelesignalPage /></React.Suspense>} />
        <Route path="catu-daya" element={<React.Suspense fallback={<TopBarLoader />}><StatCatuDayaPage /></React.Suspense>} />
        <Route path="monitoring-flisr" element={<React.Suspense fallback={<TopBarLoader />}><StatMonitoringFLISRPage /></React.Suspense>} />
        <Route path="topologi-status" element={<React.Suspense fallback={<TopBarLoader />}><TopologiStatusNetwork /></React.Suspense>} />
        <Route path="message" element={<React.Suspense fallback={<TopBarLoader />}><SrMessagePage /></React.Suspense>} />
        <Route path="status-digital" element={<React.Suspense fallback={<TopBarLoader />}><SrStatusDigitalPage /></React.Suspense>} />
        <Route path="status-analog" element={<React.Suspense fallback={<TopBarLoader />}><SrStatusAnalogPage /></React.Suspense>} />
        <Route path="status-master" element={<React.Suspense fallback={<TopBarLoader />}><SrStatusMasterPage /></React.Suspense>} />
        <Route path="status-rtu" element={<React.Suspense fallback={<TopBarLoader />}><SrStatusRTUPage /></React.Suspense>} />
        <Route path="ufr" element={<React.Suspense fallback={<TopBarLoader />}><SrUFRPage /></React.Suspense>} />
        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  )
}