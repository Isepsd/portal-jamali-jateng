import React, { FC, useEffect, useState } from 'react';
import {
  useTable,
  useSortBy,
  useFilters,
  useGlobalFilter,
  useExpanded,
  useRowSelect,
} from 'react-table';
import styled from 'styled-components';
import NoDataIllustration from '../Illustration/NoDataIllustration';
import IndeterminateCheckbox from './IndeterminateCheckbox';
import { DefaultColumnFilter } from './ReactTableFilter';
import { ReactTableStyle } from './ReactTableStyle';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { useNavigate } from 'react-router-dom';

type Props = {
  columns: any;
  data: any;
  onSort?: any;
  onFilters?: any;
  columnFilters?: boolean;
  containerClass?: string;
  rowSelectType?: string;
  rowSelect?: boolean;
  onCheckedRows?: any;
  selectedRows?: any;
  loading?: boolean;
  showNoResul?: boolean;
  styles?: any;
  handleFilterChange?: any;
};

const NoData = styled.div`
  border-radius: 1rem;
  margin: 0 auto;
  text-align: center;
  padding: 20px;
  color: var(--gray, #888);
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;

  th, td {
    border: 1px solid var(--border-color, #ddd);
    padding: 8px;
    text-align: left;
  }

  th {
    background-color: var(--white);
    color: var(--black);
  }

  tr:hover {
    background-color: var(--hover-bg, #f1f1f1);
  }
`;

const ReactTable: FC<Props> = ({
  columns,
  data,
  onSort,
  onFilters,
  columnFilters = false,
  containerClass = 'table my-3',
  rowSelectType = 'checkbox',
  rowSelect = false,
  onCheckedRows,
  selectedRows = {},
  styles,
  loading,
  showNoResul = true,
  handleFilterChange
}) => {
  const navigate = useNavigate(); // Menggunakan useNavigate untuk mengganti URL
  const [stylesReactTable] = useState(styles);
  const [filterValues, setFilterValues] = useState<any>({}); // Store filter values
  const [sortState, setSortState] = useState<any[]>([]);
const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string[] }>(() => {
  const init: { [key: string]: string[] } = {};
  columns.forEach((col:any) => {
    const colId = col.id || col.accessor;
    if (colId) init[colId] = [];
  });
  return init;
});

  function multiSelectFilterFn(rows: any[], id: string, filterValues: string[]) {
  if (!filterValues || filterValues.length === 0) return rows; // kalau kosong, tampilkan semua
  return rows.filter(row => filterValues.includes(row.values[id]));
}

// di useTable
const defaultColumn: any = React.useMemo(() => ({
  Filter: DefaultColumnFilter,
  filter: multiSelectFilterFn,
}), []);
  const initialState: any = React.useMemo(
    () => ({
      selectedRowIds: selectedRows,
      sortBy: sortState.length > 0 ? sortState : [], // Gunakan sortState jika ada
    }),
    [selectedRows, sortState]
  );
  const getColumnStyle = (column: any) => {
    if (column.pinned || (rowSelectType === 'radio' && column.accessor === 'selection')) {
      return {
        position: 'sticky',
        left: 0,
        zIndex: 10,
        backgroundColor: 'var(--white)', // Tambahkan latar belakang agar kolom tetap terlihat
      };
    }
    return {};
  };

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    selectedFlatRows,
    state: { sortBy, filters },
  }: any = useTable(
    {
      columns,
      data,
      defaultColumn,
      initialState: initialState,
      stateReducer: (newState: any, action: any) => {
        if (action.type === 'toggleRowSelected' && rowSelectType === 'radio') {
          newState.selectedRowIds = {
            [action.id]: true,
          };
        }
        return newState;
      },
    },
    useFilters,
    useGlobalFilter,
    useSortBy,
    useExpanded,
    useRowSelect,
    (hooks) => {
      rowSelect &&
        hooks.visibleColumns.push((columns: any) => {
          return [
            {
              Header: rowSelectType === "checkbox" ? ({ getToggleAllRowsSelectedProps }: any) => (
                <IndeterminateCheckbox {...getToggleAllRowsSelectedProps()} />
              ) : "",
              accessor: 'selection',
              minWidth: '20px',
              canFilter: false,
              disableSortBy: true,
              show: true,
              disableFilters: true,
              pinned: rowSelectType === 'radio',  // Kolom ini dipin jika rowSelectType adalah radio
              style: getColumnStyle,  // Terapkan style dari getColumnStyle
              Cell: ({ row }: any) => {
                if (row?.original?.hiddenCheck === true) {
                  return (<></>);
                }
                return (<IndeterminateCheckbox
                  type={rowSelectType}
                  {...row.getToggleRowSelectedProps()}
                />);
              },
            },
            ...columns,
          ];
        });
    }
  );
// State
const [openMenu, setOpenMenu] = useState<any>(null);
const [menuSearch, setMenuSearch] = useState<any>({});



  useEffect(() => {
    if (sortBy.length > 0) {
      setSortState(sortBy);

      onSort && onSort({ sortBy });

    }
  }, [onSort, sortBy]);

  useEffect(() => {
    onFilters && onFilters({ filters });
  }, [onFilters, filters]);

  useEffect(() => {
    onCheckedRows && onCheckedRows(selectedFlatRows.map((d: any) => d.original));
  }, [selectedFlatRows]);

  const [columnOptions, setColumnOptions] = useState<{ [key: string]: string[] }>({});

useEffect(() => {
  if (!data) return;

  const flatten = (arr: any[]): any[] =>
    arr.reduce((acc, item) => {
      acc.push(item);
      if (item.subRows?.length) acc.push(...flatten(item.subRows));
      return acc;
    }, [] as any[]);

  const flatData = flatten(data);

  const options: { [key: string]: string[] } = {};

  columns.forEach((col: any) => {
    const colId = col.id || col.accessor;
    if (!colId) return;

    const values = flatData
      .map((d) => d[colId])
      .filter((v) => v !== null && v !== undefined);

    options[colId] = Array.from(new Set(values)); // unik
  });

  setColumnOptions(options);
}, [data, columns]);

// Helper
const getFilteredColumnOptions = (id: string) => {
  const search = (menuSearch[id] || '').toLowerCase();
  return columnOptions[id]?.filter((opt) =>
    opt.toString().toLowerCase().includes(search)
  ) || [];
};

const isOptionSelected = (id: string, option: any) =>
  selectedOptions[id]?.includes(option);

const areAllOptionsSelected = (id: string) =>
  selectedOptions[id]?.length === columnOptions[id]?.length;

const toggleOption = (id: string, option: any) => {
  setSelectedOptions((prev: any) => {
    const current = prev[id] || [];
    return current.includes(option)
      ? { ...prev, [id]: current.filter((o: any) => o !== option) }
      : { ...prev, [id]: [...current, option] };
  });
};

const toggleSelectAll = (id: string) => {
  setSelectedOptions((prev: any) => ({
    ...prev,
    [id]:
      prev[id]?.length === columnOptions[id]?.length
        ? []  // kalau semua dipilih, clear
        : [...(columnOptions[id] || [])], // pilih semua opsi
  }));
};


  const handleColumnFilterChange = (column: any, event: React.ChangeEvent<HTMLInputElement>) => {
    const newFilterValues = { ...filterValues, [column.id]: event.target.value };
    setFilterValues(newFilterValues); // Update filter state

    // Update URL with new query parameter
    const queryParams = new URLSearchParams(window.location.search); // Get existing query params
    queryParams.set(column.id, event.target.value); // Add or update filter value in URL
    navigate({
      pathname: window.location.pathname, // Keep the current path
      search: queryParams.toString(), // Update query string
    });

    handleFilterChange && handleFilterChange(column, event); // Optional: Pass to the parent component
  };

  return (
    <>
      <ReactTableStyle
        className={containerClass}
        style={stylesReactTable || { minHeight: '18rem' }}
      >
        <PerfectScrollbar className="mb-3" style={{ height: '100%' }}>
          <StyledTable {...getTableProps()}>
            <thead>
              {headerGroups.map((headerGroup: any, iHeader: any) => (
                <tr key={iHeader} {...headerGroup.getHeaderGroupProps()}>
                  {headerGroup.headers.map((column: any, iColumn: any) => (
                    <th
                      key={`${iHeader}-${iColumn}`}
                      id={column.id}
                      style={{
                        minWidth: column?.minWidth,
                        textAlign: 'center',
                        ...(
                          column.pinned && {
                            position: 'sticky',
                            left: column.stickyLeft || 0,
                            zIndex: 10,
                            background: 'var(--white)',
                          }
                        ),
                      }}
                      {...column.getHeaderProps()}
                      className={column?.customClass}
                    >
                      {/* Header Content */}
                     <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                        {/* Header Text di tengah */}
                        <span style={{ display: 'block', textAlign: 'center', width: '100%' }}>
                          {column.render('Header')}
                        </span>

                          {/* Area Icon Sort & Filter di kanan */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        {/* Column Filter as Dropdown Menu */}
                        {/* Column Filter */}
                        {columnFilters && !column.disableFilters && column.accessor && (
                          <div style={{ position: 'relative' }}>
                            <i
                              className="fas fa-bars"
                              style={{ marginLeft: '8px', cursor: 'pointer' }}
                              onClick={() => setOpenMenu(openMenu === column.id ? null : column.id)}
                            ></i>

                            {openMenu === column.id && (
                              <div
                                style={{
                                  position: 'absolute',
                                  top: '100%',
                                  right: 0,
                                  background: '#fff',
                                  border: '1px solid #ddd',
                                  borderRadius: '4px',
                                  padding: '0.5rem',
                                  zIndex: 1000,
                                  width: '200px',
                                  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                                }}
                              >
                                {/* Search Box */}
                                <input
                                  type="text"
                                  placeholder="Search..."
                                  value={menuSearch[column.id] || ''}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setMenuSearch((prev: any) => ({ ...prev, [column.id]: val }));
                                    handleColumnFilterChange(column, e); // 🔹 langsung filter table
                                  }}
                                  style={{
                                    width: '100%',
                                    padding: '0.4rem 0.5rem',
                                    marginBottom: '0.5rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                  }}
                                />

                                {/* Select All */}
                                <label style={{ display: 'block', marginBottom: '0.3rem' }}>
                                  <input
                                    type="checkbox"
                                    checked={areAllOptionsSelected(column.id)}
                                    onChange={() => {
                                      toggleSelectAll(column.id);
                                      // 🔹 Kirim filter baru ke tabel
                                      const fakeEvent = { target: { value: areAllOptionsSelected(column.id) ? '' : columns[column.id].join(',') } };
                                      handleColumnFilterChange(column, fakeEvent as any);
                                    }}
                                  />{' '}
                                  (Select All)
                                </label>

                                {/* Filtered Options */}
                                <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                                  {getFilteredColumnOptions(column.id).map((option: any) => (
                                    <label key={option} style={{ display: 'block' }}>
                                      <input
                                        type="checkbox"
                                        checked={isOptionSelected(column.id, option)}
                                        onChange={() => {
                                          toggleOption(column.id, option);
                                          // 🔹 Kirim filter ke tabel sesuai opsi yang dipilih
                                          const fakeEvent = { target: { value: [...(selectedOptions[column.id] || []), option].join(',') } };
                                          handleColumnFilterChange(column, fakeEvent as any);
                                        }}
                                      />{' '}
                                      {option}
                                    </label>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                          </div>
                        )}
                        {/* Sorting Icons with title attribute */}
                        {columnFilters && column.accessor && !column.disableSortBy && (
                          <span
                            style={{
                              marginLeft: '5px',
                              cursor: 'pointer',
                              fontSize: '1.2rem',
                            }}
                            onClick={() => {
                              // If the column isn't sorted yet, start with ascending (true), then toggle to descending when clicked
                              column.toggleSortBy(column.isSortedDesc ? false : true);
                            }}
                            title={column.isSortedDesc ? 'Sort Descending' : column.isSorted ? 'Sort Ascending' : 'Click to Sort'} // Tooltip Text
                          >
                            {/* Show the default ascending arrow (↑) if not sorted, and toggle between ascending and descending */}
                            {column.isSortedDesc ? (
                              <i className="fas fa-arrow-down"></i>  // Descending
                            ) : column.isSorted ? (
                              <i className="fas fa-arrow-up"></i>  // Ascending
                            ) : (
                              <i className="fas fa-sort"></i>  // Default (not sorted)
                            )}
                          </span>


                        )}

                        {/* Clear Sort Icon with title */}
                        {column.isSorted && (
                          <span
                            style={{
                              marginLeft: '10px',
                              cursor: 'pointer',
                              fontSize: '1.2rem',
                            }}
                            onClick={() => {
                              column.clearSortBy();
                              setSortState([]); // Resetting the sort state
                              if (onSort) {
                                onSort({ sortBy: [] }); // Trigger callback
                              }
                            }}
                            title="Clear Sort"
                          >
                            <i className="fas fa-times-circle"></i>  {/* Clear sort icon */}
                          </span>
                        )}
                      </div>
           

</div>

                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody {...getTableBodyProps()}>
              {rows.map((row: any, i: any) => {
                prepareRow(row);
                return (
                  <tr {...row.getRowProps()} key={`tbody.tr${i}`}>
                    {row.cells.map((cell: any, indexTd: any) => {
                      // Extracting the values for `approvel_area` and `approvel_apd` from the row
                      const approvel_area = row.original.approvel_area;
                      const approvel_apd = row.original.approvel_apd;


                      // Conditional style logic for background color
                      let backgroundColor = '';
                      if (approvel_area === 1 && approvel_apd === 0) {
                        backgroundColor = '#FFFE99'; // Soft yellow (but not too pastel) for approvel_area = 1 and approvel_apd = 0
                      } else if (approvel_area === 1 && approvel_apd === 1) {
                        backgroundColor = '#81C784'; // Soft green (but not too pastel) for approvel_area = 1 and approvel_apd = 1
                      } else if (approvel_area === 1 && approvel_apd === 2) {
                        backgroundColor = '#FA8072'; // Salmon red for status_pekerjaan = "BATAL DILAKSANAKAN"
                      }


                      return (
                        <td
                          {...cell.getCellProps()}
                          key={`tbody.tr${i}.td${indexTd}`}
                          id={cell?.column?.id}
                          style={{
                            ...(cell?.column?.pinned && {
                              position: 'sticky',
                              left: cell?.column?.stickyLeft || 0,
                              zIndex: 10,
                              background: 'var(--white)', // Tambahkan background yang konsisten
                            }),
                            backgroundColor: backgroundColor || 'var(--white)', // Fallback jika backgroundColor kosong

                          }}
                        >
                          {cell.render('Cell')}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}

              {/* No Results Row */}
              {showNoResul && rows?.length === 0 && !loading && (
                <tr style={{ borderBottom: '1px solid var(--body-bg)' }}>
                  <td
                    colSpan={1000}
                    className="text-center fw-bold"
                    style={{ padding: '2rem 0', fontSize: '1.25rem' }}
                  >
                    <NoData>
                      <NoDataIllustration width={150} />
                    </NoData>
                    <Title className="mt-3">Tidak Tersedia</Title>
                    <p
                      className="small fw-normal"
                      style={{ color: 'var(--black-300)' }}
                    >
                      Maaf, data tidak tersedia di widget ini.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>

          </StyledTable>
        </PerfectScrollbar>
      </ReactTableStyle>
    </>
  );

};

const Title = styled.h4`
  font-size: 1.25rem;
`;

export default ReactTable;
