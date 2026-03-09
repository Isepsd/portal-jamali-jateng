import Error404 from '@app/components/Error/Error404';
import React from 'react'
import { Route, Routes } from 'react-router-dom';

import TopBarLoader from '@app/components/Loader/TopBarLoader';

/** PAGE */
const ShAnalogPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/Analog/ShAnalogPage"))
const ShDigitalPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/Digital/ShDigitalPage"))
const ShIPPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/IP/ShIPPage"))
const ShMasterPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/Master/ShMasterPage"))
const ShMessagePage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/Message/ShMessagePage"))
const ShPengukuranPageJQ = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/Pengukuran/ShPengukuranPageJQ"))
const ShRTUPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/RTU/ShRTUPage"))
const ShRTUPageForm = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/RTU/ShRTUPageForm"))
const ShRemoteControlPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/RemoteControl/ShRemoteControlPage"))
const ShRemoteControlPageForm = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/RemoteControl/ShRemoteControlPageForm"))
const ShTRIPPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/TRIP/ShTRIPPage"))
const ScadaPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/SCADA/ScadaPageJQ"))
const HisTelemetringPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/Telemetering/HisTelemetringPage"))
const HisTelesignalPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/Telesignal/HisTelesignalPage"))
const ShTelesignalPageForm = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/Telesignal/ShTelesignalPageForm"))
const HisCatuDayaPage = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/CatuDaya/HisCatuDayaPage"))
const ShCatuDayaPageForm = React.lazy(() => import("@app/pages/Fasop/SpectrumHistori/CatuDaya/ShCatuDayaPageForm"))

export default function SpectrumHistoriRoute() {
  return (
    <>
      <Routes>
        <Route path="analog" element={<React.Suspense fallback={<TopBarLoader />}><ShAnalogPage /></React.Suspense>} />
        <Route path="scada" element={<React.Suspense fallback={<TopBarLoader />}><ScadaPage /></React.Suspense>} />
        <Route path="digital" element={<React.Suspense fallback={<TopBarLoader />}><ShDigitalPage /></React.Suspense>} />
        <Route path="ip" element={<React.Suspense fallback={<TopBarLoader />}><ShIPPage /></React.Suspense>} />
        <Route path="master" element={<React.Suspense fallback={<TopBarLoader />}><ShMasterPage /></React.Suspense>} />
        <Route path="message" element={<React.Suspense fallback={<TopBarLoader />}><ShMessagePage /></React.Suspense>} />
        <Route path="pengukuran" element={<React.Suspense fallback={<TopBarLoader />}><ShPengukuranPageJQ /></React.Suspense>} />
        {/* <Route path="remote-control" element={<React.Suspense fallback={<TopBarLoader />}><ShRemoteControlPage /></React.Suspense>} /> */}
        <Route path='remote-control'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><ShRemoteControlPage /></React.Suspense>} />
          {/* <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          {/* <Route path="rekap/add" element={<React.Suspense fallback={<TopBarLoader />}><UpdateRekapPadam /></React.Suspense>} /> */}
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><ShRemoteControlPageForm /></React.Suspense>} />
        </Route>
        {/* <Route path="rtu" element={<React.Suspense fallback={<TopBarLoader />}><ShRTUPage /></React.Suspense>} /> */}
        <Route path='rtu'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><ShRTUPage /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><ShRTUPageForm /></React.Suspense>} />
        </Route>
        <Route path="trip" element={<React.Suspense fallback={<TopBarLoader />}><ShTRIPPage /></React.Suspense>} />
        <Route path="telemetering" element={<React.Suspense fallback={<TopBarLoader />}><HisTelemetringPage /></React.Suspense>} />
        {/* <Route path="telesignal" element={<React.Suspense fallback={<TopBarLoader />}><HisTelesignalPage /></React.Suspense>} /> */}
        <Route path='telesignal'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><HisTelesignalPage /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><ShTelesignalPageForm /></React.Suspense>} />
        </Route>
        {/* <Route path="catu-daya" element={<React.Suspense fallback={<TopBarLoader />}><HisCatuDayaPage /></React.Suspense>} /> */}
        <Route path='catu-daya'>
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><HisCatuDayaPage /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><ShCatuDayaPageForm /></React.Suspense>} />
        </Route>
        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  )
}
