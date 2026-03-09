import Error404 from "@app/components/Error/Error404";
import React from "react";
import { Route, Routes } from "react-router-dom";

import TopBarLoader from "@app/components/Loader/TopBarLoader";

/** PAGE */

const MonitoringEws = React.lazy(
  () => import("@app/pages/Ews/Monitoring/MonitoringEws")
);
const MonitoringEwsSensor = React.lazy(
  () => import("@app/pages/Ews/Monitoring/MonitoringEwsSensor")
);

const MonitoringEwsSensorDetail = React.lazy(
  () => import("@app/pages/Ews/Monitoring/MonitoringEwsSensorDetail")
);

export default function FasopRoute() {
  return (
    <>
      <Routes>
        <Route path="ews-mon">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <MonitoringEws />
              </React.Suspense>
            }
          />
        </Route>
        <Route path="ews-mon-sensor/:id">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <MonitoringEwsSensor />
              </React.Suspense>
            }
          />
        </Route>

        <Route path="ews-mon-sensor-detail">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <MonitoringEwsSensorDetail />
              </React.Suspense>
            }
          />
        </Route>

        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  );
}
