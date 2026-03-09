import React, { useEffect, useState } from "react";
import { Button,  Dropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Check from "@app/components/Checkbox/Check";
import SubHeader from "../AppsLayout/Header/SubHeader";

import { useDispatch, useSelector } from "react-redux";
import {
  // exportingData,
  reloadingData,
  generatingData,
} from "@app/store/reducers/app";
import moment from "moment";
import ButtonCustom from "@app/components/Button/ButtonCustom";
import { nanoid } from "@reduxjs/toolkit";
import JqxButton from "jqwidgets-scripts/jqwidgets-react-tsx/jqxbuttons";

type Props = {
  children?: any;
  childrenPosition?: any;
  add?: any;
  onClickAdd?: any;
  filter?: boolean | false;
  columns?: any;
  column?: any;
  setColumns?: any;
  handleExportData?: any;
  exporting?: boolean;
  exportingOptions?: any;
  module?: any;
  generate?: boolean;
  reload?: boolean;
  spaceTop?: any;
  exportOptions?: any;
  infoLabels?: any[any];
  filterLayout?: "dropdown" | "card";
  isUpload?: boolean;
  onShowModal?: any;
};

const exportOptionsDefault = [
  { label: "MS-Excel", type: "xlsx" },
];



function TableDataListAction({
  children,
  exportOptions = exportOptionsDefault,
  childrenPosition = "filter",
  add = true,
  filter = true,
  columns = [],
  setColumns,
  handleExportData,
  onClickAdd,
  generate = false,
  exporting = true,
  column = true,
  reload = true,
  exportingOptions = "all",
  module = null,

  filterLayout = "dropdown",
  infoLabels,
  isUpload = false,
  onShowModal,
}: Props) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { generateData, exportData } = useSelector((state: any) => state.app);
  const [columnOptions, setColumnOptions] = useState<any>([]);
  const [loaderDownload, setLoaderDownload] = useState<any>(false);
  const [themeJqx] = useState<any>('light');
  useEffect(() => {
    if (columns.length > 0) {
      setColumnOptions(columns);
    }
  }, [columns]);

  useEffect(() => {
    return () => {
      setColumnOptions(null);
    };
  }, []);

  const onChangeColumn = (show: boolean, accessor: string) => {
    const cols = columns.map((x: any) => {
      if (x.accessor === accessor) x.show = !show;
      return x;
    });
    setColumns(cols);
  };

  const handleAddClick = (e: any) => {
    if (onClickAdd) {
      onClickAdd(e);
    } else {
      const target = typeof add === "boolean" ? "add" : add;
      navigate(target);
    }
  };

  const handleReloadData = () => {
    const reload = module ? module : "default-" + moment().valueOf();
    dispatch(reloadingData(reload));
  };

// Fungsi untuk mengekspor data ke Excel


  const handleGenerateClick = () => {
    dispatch(generatingData({ table: module }));
  };

  useEffect(() => {
    if (!exportData) {
      setLoaderDownload(false);
    }
  }, [exportData]);

  return (
    <>
      {filter && (
        <SubHeader filterLayout={filterLayout}>
          {filter && children && children}
        </SubHeader>
      )}

     
<div style={{ backgroundColor: '#347c98', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Left side for the title */}
            <div style={{ fontWeight: 'bold', fontSize: '20px', color: 'white', flex: 1 }}>
              REKAP GANGGUAN
            </div>
            <div style={{ textAlign: 'right' }}>
            {add && (
              <Button variant="primary" onClick={handleAddClick}>
                Tambah Data
              </Button>
            )}
            {generate && (
              <ButtonCustom
                isLoading={generateData}
                disabled={generateData}
                variant={"primary"}
                onClick={handleGenerateClick}
                className="mb-1 me-1"
              >
                Generate Data
              </ButtonCustom>
            )}

            {infoLabels && (
              <div>
                {infoLabels.map((item: any) => (
                  <Button
                    variant={item?.color}
                    key={nanoid()}
                    className="ms-1 btn-sm mb-1"
                    style={{ color: "var(--black)" }}
                  >
                    {item?.name}
                  </Button>
                ))}
              </div>
            )}
            {childrenPosition === "left" && children}
          </div>

          <div>
          <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
         
             
             {exporting && (
              <Dropdown className="hide-toogle">
                <Dropdown.Toggle
                  variant=""
                  id="dropdown-download"
            
           
                  className="jqx-button-custom"
                  style={{   width:130,
                  height :31, backgroundColor: '#0484cc', color: '#fff' }}
                  disabled={loaderDownload}
                >
                 <span>⬇️ Download Excel</span>
                 <i className="fa-solid fa-file-download"></i>
                  {loaderDownload && (
                    <i className="fa-solid fa-file-download"></i>
                  )}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  {exportOptions
                    .filter(
                      (f: any) =>
                        exportingOptions === "all" ||
                        exportingOptions?.includes(f.type)
                    )
                    .map((d: any) => (
                      <Dropdown.Item
                        key={nanoid()}
                        onClick={() => handleExportData(d.type)}
                      
                      >
                        {d.label}
                      </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
              </Dropdown>
            )}
                 {reload && (
              <JqxButton
              theme={themeJqx}
                  onClick={handleReloadData}
                  width={120}
                  height={20}
                
                  className="jqx-button-custom" 
                >
                    <span>🔄 Refresh Data</span>
                    <i className="fa-solid fa-rotate"></i>
                  </JqxButton>
              )}
</div>
            {isUpload && (
                <Button
                  variant=""
                  onClick={onShowModal}
                  style={{
                    borderTopRightRadius: 0,
                    borderBottomRightRadius: 0,
                  }}
                >
                  <i className="fa-solid fa-upload"></i>
                </Button>
              )}

              {column && (
                <Dropdown className="hide-toogle">
                  <Dropdown.Toggle
                    variant=""
                    id="dropdown-download"
                    className="dropdown-group border-radius-left-0"
                    style={{
                      borderTopRightRadius: 0,
                      borderBottomRightRadius: 0,
                    }}
                  >
                    <i className="fa-solid fa-list-check"></i>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="px-3">
                    {columnOptions
                      ?.filter((cf: any) => cf.Header && !cf?.hideColumn)
                      ?.map(({ show, Header, accessor }: any, index: any) => (
                        <Check
                          key={index}
                          checked={show}
                          label={Header}
                          defaultValue={show}
                          onChange={() => onChangeColumn(show, accessor)}
                        />
                      ))}
                  </Dropdown.Menu>
                </Dropdown>
              )}
             
             </div>
          </div>
    
    </>
  );
}

export default React.memo(TableDataListAction);
