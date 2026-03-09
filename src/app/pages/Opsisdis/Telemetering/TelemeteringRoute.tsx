import Error404 from "@app/components/Error/Error404";
import React from "react";
import { Route, Routes } from "react-router-dom";

import TopBarLoader from "@app/components/Loader/TopBarLoader";

/** PAGE */

// const PbPenyulangCol1PhasePage = React.lazy(
//   () =>
//     import(
//       "@app/pages/Opsisdis/Telemetering/Penyulang/PbPenyulangCol1PhasePage"
//     )
// );
const PbPenyulangColPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/Penyulang/PbPenyulangCol1PhasePageBackup")
);
const PbPLTDPulauPanjangColPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/PLTDPulauPanjang/PbPLTDPulauPanjangCol1PhasePageBackup")
);
const PbPLTDPenyulangNolNullColPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/PenyulangNolNull/PbPenyulangNolNullCol1PhasePageBackup")
);
const PbPLTDTrafoGINolNullColPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/TrafoGINolNull/PbTrafoGINolNullCol1PhasePageBackup")
);
const PbPLTDTeganganTrafoGINolNullColPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/TeganganTrafoGINolNull/PbTeganganTrafoGINolNullCol1PhasePageBackup")
);
const PbPLTDPantauanUPSColPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/PantauanUPS/PbPantauanUPSCol1PhasePageBackup")
);
const PbRecRTUSSOColPage = React.lazy(
() => import("@app/pages/Opsisdis/Telemetering/RecRTUSSO/RecRTUSSOCol1PhasePageBackup")
);
const PbMonitCBOGColPage = React.lazy(
() => import("@app/pages/Opsisdis/Telemetering/MonitCBOG/MonitCBOGCol1PhasePageBackup")
);
const PbMonitRTUColPage = React.lazy(
() => import("@app/pages/Opsisdis/Telemetering/MonitRTU/MonitRTUCol1PhasePageBackup")
);
const PbMonitTagsColPage = React.lazy(
() => import("@app/pages/Opsisdis/Telemetering/MonitTags/PbMonitTagsCol1PhasePageBackup")
);
const PbMonitTagsFormPage = React.lazy(
() => import("@app/pages/Opsisdis/Telemetering/MonitTags/MonitTagsForm")
);
const PbTrafoGIColPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/TrafoGI/TrafoGICol1PhasePage150824")
);

const PbTrafoKTTCol1PhasePage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/TrafoGIKTT/TrafoGIKTTColpage")
);
// const PbTrafoKTTCol3PhasePage = React.lazy(() => import("@app/pages/Opsisdis/Telemetering/TrafoGIKTT/PbTrafoKTTCol3PhasePage"))
const PbTeganganTrafoGISmart = React.lazy(
  () =>
    import(
      "@app/pages/Opsisdis/Telemetering/TeganganTrafoGI/PbTrafoGIColPageNew"
    )
);
// const PbTeganganTrafoGIForm = React.lazy(
//   () =>
//     import(
//       "@app/pages/Opsisdis/Telemetering/TeganganTrafoGI/KinRtuDetailPageForm"
//     )
// );

const PbPembangkitColPage = React.lazy(
  () =>
    import("@app/pages/Opsisdis/Telemetering/Pembangkit/PbPembangkitColPage")
);
const PbGarduHubungColPage = React.lazy(
  () =>
    import("@app/pages/Opsisdis/Telemetering/GarduHubung/PbGarduHubungColPageNew")
);

const PbKeyPointColPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/KeyPoint/PbKeyPointColPageNew")
);

const DccPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/RencanaBeban/DccPageNew")
);

const UidPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/RencanaBeban/UidPageNew")
);
const EnergyHarianPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/EnergyKWH/EnergyHarianPageNew")
);
const EnergyBulananPage = React.lazy(
  () => import("@app/pages/Opsisdis/Telemetering/EnergyKWHBulanan/EnergyHarianPageNew")
);

export default function TelemeteringRoute() {
  return (
    <>
      <Routes>
        <Route
          path="rencana-beban-unit"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <UidPage />
            </React.Suspense>
          }
        />
        <Route
          path="rencana-beban-dcc"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <DccPage />
            </React.Suspense>
          }
        />
        <Route
          path="keypoint-col"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbKeyPointColPage />
            </React.Suspense>
          }
        />
        <Route
          path="gh-col"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbGarduHubungColPage />
            </React.Suspense>
          }
        />
        <Route
          path="pembangkit-col"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbPembangkitColPage />
            </React.Suspense>
          }
        />
        <Route
          path="penyulang-col"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbPenyulangColPage />
            </React.Suspense>
          }
        />
        <Route
          path="pltd-pulau-panjang"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbPLTDPulauPanjangColPage />
            </React.Suspense>
          }
        />
        <Route
          path="penyulang-nolnull"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbPLTDPenyulangNolNullColPage />
            </React.Suspense>
          }
        />
        <Route
          path="trafogi-nolnull"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbPLTDTrafoGINolNullColPage />
            </React.Suspense>
          }
        />
        <Route
          path="teg-trafo-gi-nolnull"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbPLTDTeganganTrafoGINolNullColPage />
            </React.Suspense>
          }
        />
        <Route
          path="pantauan-ups"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbPLTDPantauanUPSColPage />
            </React.Suspense>
          }
        />
        <Route
          path="rec-rtu-sso"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbRecRTUSSOColPage />
            </React.Suspense>
          }
        />
        <Route
          path="monit-cbog"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbMonitCBOGColPage />
            </React.Suspense>
          }
        />
        <Route
          path="monit-rtu"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbMonitRTUColPage />
            </React.Suspense>
          }
        />
        {/* <Route
          path="monit-tags"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbMonitTagsColPage />
            </React.Suspense>
          }
        /> */}
        <Route path="monit-tags">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><PbMonitTagsColPage /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><PbMonitTagsFormPage /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><PbMonitTagsFormPage /></React.Suspense>} />
        </Route>
        <Route
          path="trafo-gi-ktt-col-1phase"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbTrafoKTTCol1PhasePage />
            </React.Suspense>
          }
        />
        {/* <Route path="trafo-gi-ktt-col-3phase" element={<React.Suspense fallback={<TopBarLoader />}><PbTrafoKTTCol3PhasePage /></React.Suspense>} /> */}

        <Route
          path="trafo-gi-col-1phase"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbTrafoGIColPage />
            </React.Suspense>
          }
        />

        <Route
          path="teg-trafo-gi"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <PbTeganganTrafoGISmart />
            </React.Suspense>
          }
        />
          <Route path='teg-trafo-gi'>
                  <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><PbTeganganTrafoGISmart /></React.Suspense>} />
                  {/* <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><JarPenyulangForm /></React.Suspense>} /> */}
                  {/* <Route path="edit" element={<React.Suspense fallback={<TopBarLoader />}><PbTeganganTrafoGIForm /></React.Suspense>} /> */}
                </Route>
        <Route
          path="energy-harian"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <EnergyHarianPage />
            </React.Suspense>
          }
        />
        <Route
          path="energy-bulanan"
          element={
            <React.Suspense fallback={<TopBarLoader />}>
              <EnergyBulananPage />
            </React.Suspense>
          }
        />

        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  );
}
