import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import axios from 'axios';
import { Card, Spinner, Alert, Table } from 'react-bootstrap';
import { getAllByPath } from '@app/services/main.service';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import BadgeStatusKirimPornas from '@app/components/Status/BadgeStatusKirimPornas';
import BadgeStatusListrikPornas from '@app/components/Status/BadgeStatusListrikPornas';
import BadgeStatusMappingPornas from '@app/components/Status/BadgeStatusMappingPornas';

interface JaringanItem {
  id_ref_lokasi: number;
  id?: number; // untuk compatibility
  nama_lokasi: string;
  nama_jenis_lokasi: string;
  jenis_lokasi: string;
  kode_lokasi?: string;
  kode_aset_apkt: string;
  fungsi_lokasi: string;
  ssot_number: string;
  status_listrik: string;
  kafka: string;
  point_number?: string; // untuk compatibility
  apd_code?: string;
  status_mapping?: any;
  status_time?: string;
  station?: string;
  children?: JaringanItem[];
  hiddenCheck?: boolean;
  subRows?: JaringanItem[]; // untuk compatibility dengan struktur existing
  level?: number;
  key?: number;
  id_ref_jenis_lokasi?: string;
  jenis_laporan?: string;
  no_tiang?: string;
  tgl_padam?: string;
  alamat?: string;
  coverage?: string;
}

interface SimpleJaringanTreeSelectorProps {
  filterparams?: any;
  onCheckedRows: (selectedItems: any[]) => void;
}

export default function SimpleJaringanTreeSelector({
  filterparams,
  onCheckedRows
}: SimpleJaringanTreeSelectorProps) {
  const source = useRef(axios.CancelToken.source()).current;
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<JaringanItem[]>([]);
  const [expandedNodes, setExpandedNodes] = useState<Set<number>>(new Set());
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [error, setError] = useState<string>('');

  // Use ref to prevent infinite loops
  const onCheckedRowsRef = useRef(onCheckedRows);
  onCheckedRowsRef.current = onCheckedRows;

  // Stable transform function using ref to prevent infinite loops
  const transformDataRef = useRef<(apiData: any[]) => JaringanItem[]>();
  transformDataRef.current = (apiData: any[]): JaringanItem[] => {
    return apiData.map(item => ({
      id_ref_lokasi: item.id_ref_lokasi,
      nama_lokasi: item.nama_lokasi,
      nama_jenis_lokasi: item.nama_jenis_lokasi,
      jenis_lokasi: item.jenis_lokasi,
      kode_aset_apkt: item.kode_aset_apkt,
      fungsi_lokasi: item.fungsi_lokasi,
      ssot_number: item.ssot_number,
      status_listrik: item.status_listrik,
      kafka: item.kafka,
      apd_code: item.apd_code,
      status_mapping: item.status_mapping,
      status_time: item.status_time,
      station: item.station,
      children: item.children && transformDataRef.current ? transformDataRef.current(item.children) : undefined,
      subRows: item.subRows && transformDataRef.current ? transformDataRef.current(item.subRows) : undefined,
      hiddenCheck: item.hiddenCheck
    }));
  };

/** INIT DATA TREE */
const remappedTreeJaringanData = (
  tree: any[],
  level = 0,
  parentPath = '',
  onlyRoot = false
): any[] => {
  return tree
    ? tree.map((d: any, index: number) => {
        // Create unique path-based ID to prevent duplicates
        const currentPath = parentPath ? `${parentPath}-${index}` : `${index}`;
        const uniqueId = d?.id_ref_lokasi || parseInt(`${Date.now()}-${index}`) || 0;
        
        return {
        nama_lokasi: d?.nama_lokasi,
        id_ref_lokasi: uniqueId, // Use consistent property name
        id: uniqueId, // Keep for compatibility
        key: `${uniqueId}-${currentPath}`, // Unique key for React
        id_ref_jenis_lokasi: d?.nama_jenis_lokasi,
        jenis_lokasi: d?.jenis_lokasi,
        kode_lokasi: d?.kode_aset_apkt,
        fungsi_lokasi: d?.fungsi_lokasi,
        ssot_number: d?.ssot_number,
        apd_code: d?.ssot_number || d?.kode_aset_apkt,
        status_mapping: <BadgeStatusMappingPornas status={d?.ssot_number} />,
        status_listrik: <BadgeStatusListrikPornas status={d?.status_listrik} />,
        kafka: <BadgeStatusKirimPornas status={d?.kafka} />,
        jenis_laporan: d?.jenis_laporan,
        no_tiang: d?.no_tiang,
        tgl_padam: d?.tgl_padam,
        alamat: d?.alamat,
        coverage: d?.coverage,
        subRows: onlyRoot ? [] : remappedTreeJaringanData(d?.children || [], level + 1, currentPath, false),
        level: level,
        // Add original data for debugging
        _originalId: d?.id_ref_lokasi,
        _path: currentPath,
      }})
    : [];
};

  // Use stringified filterparams for comparison to prevent infinite loops
  const filterParamsString = useMemo(() => {
    return JSON.stringify(filterparams || {});
  }, [filterparams]);

  // Find TRAFO GD items recursively - sesuai dengan kebutuhan user
  const findTrafoGD = useCallback((nodes: any[]): any[] => {
    if (!Array.isArray(nodes)) return [];
    let result: any[] = [];
    for (const node of nodes) {
      // kalau ketemu TRAFO GD, masukin
      if (node.jenis_lokasi?.toUpperCase() === "TRAFO GD") {
        result.push(node);
      }
      // kalau punya subRows, cari lagi di dalamnya
      if (node.subRows?.length) {
        result = result.concat(findTrafoGD(node.subRows));
      }
      // kalau punya children, cari lagi di dalamnya
      if (node.children?.length) {
        result = result.concat(findTrafoGD(node.children));
      }
    }
    return result;
  }, []);

  // Check if node has TRAFO GD recursively
  const hasTrafoGDRecursive = useCallback((node: JaringanItem): boolean => {
    if (node.jenis_lokasi?.toUpperCase() === "TRAFO GD") {
      return true;
    }
    if (node.subRows) {
      return node.subRows.some(child => hasTrafoGDRecursive(child));
    }
    if (node.children) {
      return node.children.some(child => hasTrafoGDRecursive(child));
    }
    return false;
  }, []);

  // Handle selection - Support induk-child relationship dengan proper cascade
  const handleSelection = useCallback((item: JaringanItem) => {
    setSelectedItems(prev => {
      const newSet = new Set(prev);
      const isCurrentlySelected = newSet.has(item.id_ref_lokasi);
      
      
      // Function to check all parents recursively
      const getAllParents = (items: JaringanItem[], targetId: number, parents: JaringanItem[] = []): JaringanItem[] => {
        for (const currentItem of items) {
          const children = [...(currentItem.subRows || []), ...(currentItem.children || [])];
          if (children.some(child => child.id_ref_lokasi === targetId)) {
            parents.push(currentItem);
            return getAllParents(data, currentItem.id_ref_lokasi, parents);
          }
          const foundParents = getAllParents(children, targetId, parents);
          if (foundParents.length > 0) return foundParents;
        }
        return parents;
      };
      
      // Function to get ALL children recursively (not just TRAFO GD)
      const getAllChildren = (node: JaringanItem): JaringanItem[] => {
        let result: JaringanItem[] = [];
        const children = [...(node.subRows || []), ...(node.children || [])];
        children.forEach(child => {
          result.push(child);
          result = result.concat(getAllChildren(child));
        });
        return result;
      };

      // Function to get only TRAFO GD children recursively (for parent checking logic)
      const getAllTrafoGDChildren = (node: JaringanItem): JaringanItem[] => {
        let result: JaringanItem[] = [];
        const children = [...(node.subRows || []), ...(node.children || [])];
        children.forEach(child => {
          if (child.jenis_lokasi?.toUpperCase() === "TRAFO GD") {
            result.push(child);
          }
          result = result.concat(getAllTrafoGDChildren(child));
        });
        return result;
      };
      
      if (isCurrentlySelected) {
        // Uncheck item
        newSet.delete(item.id_ref_lokasi);
        
        // Jika ini adalah TRAFO GD, uncheck semua parents yang tidak memiliki TRAFO GD children lain
        if (item.jenis_lokasi?.toUpperCase() === "TRAFO GD") {
          const allParents = getAllParents(data, item.id_ref_lokasi);
          allParents.forEach(parent => {
            const trafoGDChildren = getAllTrafoGDChildren(parent);
            const otherSelectedTrafoGD = trafoGDChildren.filter(child => 
              child.id_ref_lokasi !== item.id_ref_lokasi && newSet.has(child.id_ref_lokasi)
            );
            
            // Uncheck parent jika tidak ada TRAFO GD lain yang selected
            if (otherSelectedTrafoGD.length === 0) {
              newSet.delete(parent.id_ref_lokasi);
            }
          });
        } else {
          // Jika ini adalah parent, uncheck SEMUA children (tidak hanya TRAFO GD)
          const allChildren = getAllChildren(item);
          allChildren.forEach(child => {
            const childIds = getAllChildIdsRecursive(child);
            childIds.forEach(id => newSet.delete(id));
          });
        }
      } else {
        // Check item
        newSet.add(item.id_ref_lokasi);
        
        // Jika ini adalah TRAFO GD, check semua parents
        if (item.jenis_lokasi?.toUpperCase() === "TRAFO GD") {
          const allParents = getAllParents(data, item.id_ref_lokasi);
          allParents.forEach(parent => {
            newSet.add(parent.id_ref_lokasi);
          });
        }
        
        // Jika ini adalah parent, check SEMUA children (tidak hanya TRAFO GD)
        if (item.subRows || item.children) {
          const allChildren = getAllChildren(item);
          allChildren.forEach(child => {
            newSet.add(child.id_ref_lokasi);
          });
        }
      }
      
      return newSet;
    });
  }, [data]);

  // Helper function to get all child IDs recursively
  const getAllChildIdsRecursive = (node: JaringanItem): number[] => {
    let ids: number[] = [node.id_ref_lokasi];
    const children = [...(node.subRows || []), ...(node.children || [])];
    children.forEach(child => {
      ids = ids.concat(getAllChildIdsRecursive(child));
    });
    return ids;
  };

  // Toggle node expansion
  const toggleExpansion = useCallback((nodeId: number) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  }, []);

  // Fetch data only when filter params actually change
  useEffect(() => {
    const getAllData = async () => {
      console.log("getAllData called with filterparams:", filterparams);
      setLoading(true);
      setError('');

      try {
        if (!filterparams || filterparams.length === 0) {
          console.log("No filterparams or empty array, setting data to []");
          setData([]);
          setLoading(false);
          return;
        }

        const allData: any[] = [];

        // Map ID ke hasil
        const resultsMap: Record<string, any[]> = {};

        console.log("Making parallel API calls for:", filterparams);

        await Promise.all(
          filterparams.map(async (id_ref_lokasi: string) => {
            console.log("Fetching data for id_ref_lokasi:", id_ref_lokasi);
            const params = {
              page: 1,
              limit: 1000,
              id_ref_lokasi,
            };

            const req: any = await getAllByPath(
              'master/jaringan/tree-jaringan',
              params,
              source.token
            );

            console.log("API Response for", id_ref_lokasi, ":", req);

            if (req?.results?.length > 0) {
              resultsMap[id_ref_lokasi] = remappedTreeJaringanData(req.results);
            } else {
              resultsMap[id_ref_lokasi] = [];
            }
          })
        );

        // Gabungkan hasil sesuai urutan filterparams
        filterparams.forEach((id:any) => {
          if (resultsMap[id]?.length > 0) {
            allData.push(...resultsMap[id]);
          }
        });

        console.log("Final API Response:", allData);
        console.log("Transformed Data:", allData);
        
        // Debug: Cari TRAFO GD di semua data
        const allTrafoGDInData = findTrafoGD(allData);
        console.log("All TRAFO GD in data:", allTrafoGDInData);
        
        setData(allData);
        
      } catch (err: any) {
        if (!axios.isCancel(err)) {
          console.error('Error fetching jaringan data:', err);
          setError('Gagal memuat data jaringan. Silakan coba lagi.');
          setData([]);
        }
      } finally {
        setLoading(false);
      }
    };

    // Check if filterparams is an array (new approach) or single object (old approach)
    console.log("filterparams type check:", Array.isArray(filterparams), filterparams);
    
    if (Array.isArray(filterparams)) {
      console.log("Using array approach");
      if (filterparams.length > 0) {
        getAllData();
      } else {
        console.log("Empty array, setting data to []");
        setData([]);
      }
    } else {
      console.log("Using object approach");
      // Fallback to original logic for single filterparam
      const fetchData = async () => {
        if (!filterparams?.id_ref_lokasi) {
          setData([]);
          return;
        }

        setLoading(true);
        setError('');

        try {
          const params = {
            page: 1,
            limit: 1000,
            ...filterparams
          };

          const response: any = await getAllByPath(
            'master/jaringan/tree-jaringan',
            params,
            source.token
          );

          console.log("API Response:", response);

          if (response.results && response.results.length > 0) {
            const transformedData = transformDataRef.current ? transformDataRef.current(response.results) : [];
            console.log("Transformed Data:", transformedData);
            
            // Debug: Cari TRAFO GD di semua data
            const allTrafoGDInData = findTrafoGD(transformedData);
            console.log("All TRAFO GD in data:", allTrafoGDInData);
            
            setData(transformedData);
          } else {
            setData([]);
          }
        } catch (err: any) {
          if (!axios.isCancel(err)) {
            console.error('Error fetching jaringan data:', err);
            setError('Gagal memuat data jaringan. Silakan coba lagi.');
            setData([]);
          }
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }
  }, [filterParamsString, source.token]);

  // Function to flatten tree data for table display with expand/collapse support
  const flattenTreeData = useCallback((items: JaringanItem[], level: number = 0): JaringanItem[] => {
    let result: JaringanItem[] = [];
    
    items.forEach(item => {
      // Add current item with level information
      result.push({
        ...item,
        level: level
      });
      
      // Recursively add children only if parent is expanded
      const isExpanded = expandedNodes.has(item.id_ref_lokasi);
      if (isExpanded) {
        if (item.subRows && item.subRows.length > 0) {
          result = result.concat(flattenTreeData(item.subRows, level + 1));
        }
        if (item.children && item.children.length > 0) {
          result = result.concat(flattenTreeData(item.children, level + 1));
        }
      }
    });
    
    return result;
  }, [expandedNodes]);

  // Get flattened data for table
  const flattenedData = useMemo(() => {
    return flattenTreeData(data);
  }, [data, flattenTreeData]);

  // Calculate selected TRAFO GD count
  const selectedTrafoGDCount = useMemo(() => {
    if (data.length === 0) return 0;
    
    // Cari SEMUA TRAFO GD dari seluruh data
    const allTrafoGDInData: any[] = findTrafoGD(data);
    
    // Filter hanya TRAFO GD yang sedang dipilih
    const selectedTrafoGD = allTrafoGDInData.filter(trafoGD => 
      selectedItems.has(trafoGD.id_ref_lokasi || trafoGD.id)
    );
    
    return selectedTrafoGD.length;
  }, [selectedItems, data.length, findTrafoGD]);

  // Update parent with selected TRAFO GD items - HANYA TRAFO GD SESUAI KEBUTUHAN USER
  useEffect(() => {
    if (data.length === 0) return;
    
    // Cari SEMUA TRAFO GD dari seluruh data, bukan hanya yang selected
    const allTrafoGDInData: any[] = findTrafoGD(data);
    
    // Filter hanya TRAFO GD yang sedang dipilih
    const selectedTrafoGD = allTrafoGDInData.filter(trafoGD => 
      selectedItems.has(trafoGD.id_ref_lokasi || trafoGD.id)
    ).map(trafoGD => ({
      nama_lokasi: trafoGD.nama_lokasi,
      jenis_lokasi: trafoGD.jenis_lokasi,
      id_ref_lokasi: trafoGD.id_ref_lokasi || trafoGD.id,
      point_number: trafoGD.point_number,
      ssot_number: trafoGD.ssot_number,
    }));

    console.log("SEMUA TRAFO GD di data:", allTrafoGDInData);
    console.log("TRAFO GD yang dipilih:", selectedTrafoGD);
    onCheckedRowsRef.current(selectedTrafoGD);
  }, [selectedItems, data.length, findTrafoGD]);

  // Memoize render function to prevent unnecessary re-renders
  const renderTableRow = useCallback((item: JaringanItem): JSX.Element => {
    const isSelected = selectedItems.has(item.id_ref_lokasi);
    const itemHasTrafoGD = hasTrafoGDRecursive(item);
    const canSelect = !item.hiddenCheck;
    const isTrafoGD = item.jenis_lokasi?.toUpperCase() === "TRAFO GD";
    const hasChildren = (item.subRows && item.subRows.length > 0) || (item.children && item.children.length > 0);
    const isExpanded = expandedNodes.has(item.id_ref_lokasi);

    const handleCheckboxClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      handleSelection(item);
    };

    const handleExpandClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      toggleExpansion(item.id_ref_lokasi);
    };

    // Create indentation for hierarchy level
    const indentStyle = {
      paddingLeft: `${(item.level || 0) * 20 + 8}px`
    };

    return (
      <tr 
        key={`${item.id_ref_lokasi}-${item.level}`} 
        className={isSelected ? 'table-selected' : ''}
      >
        {/* Expand/Collapse button */}
        <td className="text-center" style={{ width: '40px' }}>
          {hasChildren ? (
            <button
              className="expand-collapse-btn"
              onClick={handleExpandClick}
              style={{
                transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease'
              }}
            >
              <i className="fas fa-chevron-right" />
            </button>
          ) : (
            <div className="node-indicator">
              <i className="fas fa-circle" style={{ fontSize: '8px', color: '#dee2e6' }} />
            </div>
          )}
        </td>

        {/* Checkbox column */}
        <td className="text-center" style={{ width: '60px' }}>
          {canSelect && itemHasTrafoGD && (
            <button
              className={`table-checkbox ${isSelected ? 'checked' : ''}`}
              onClick={handleCheckboxClick}
            >
              {isSelected ? (
                <i className="fas fa-check-square" />
              ) : (
                <i className="far fa-square" />
              )}
            </button>
          )}
        </td>

        {/* Location name with hierarchy */}
        <td style={indentStyle}>
          <div className="table-location-name">
            <span className="location-name">{item.nama_lokasi}</span>
            {isTrafoGD && (
              <span className="trafo-gd-badge-table">
                <i className="fas fa-bolt" /> TRAFO GD
              </span>
            )}
          </div>
        </td>

        {/* Location type */}
        {/* <td style={{ width: '120px' }}>
          <span className="badge badge-jenis-table">{item.nama_jenis_lokasi}</span>
        </td> */}

        {/* Code */}
        <td style={{ width: '120px' }}>
          {item.kode_lokasi || '-'}
        </td>

        {/* Function */}
        <td style={{ width: '150px' }}>
          {item.fungsi_lokasi || '-'}
        </td>

        {/* SSOT Status */}
        <td style={{ width: '120px' }}>
          {typeof item.status_mapping === 'object' ? item.status_mapping : <BadgeStatusMappingPornas status={item.ssot_number} />}
        </td>

        {/* Electricity Status */}
        <td style={{ width: '120px' }}>
          {typeof item.status_listrik === 'object' ? item.status_listrik : <BadgeStatusListrikPornas status={item.status_listrik} />}
        </td>

        {/* Send Status */}
        <td style={{ width: '120px' }}>
          {typeof item.kafka === 'object' ? item.kafka : <BadgeStatusKirimPornas status={item.kafka} />}
        </td>

        {/* Additional Info */}
        <td style={{ width: '200px' }}>
          <div className="table-additional-info">
            {item.apd_code && (
              <div className="additional-item-small">
                <i className="fas fa-microchip" />
                <span>{item.apd_code}</span>
              </div>
            )}
            {item.status_time && (
              <div className="additional-item-small">
                <i className="fas fa-clock" />
                <span>{item.status_time}</span>
              </div>
            )}
            {item.station && (
              <div className="additional-item-small">
                <i className="fas fa-broadcast-tower" />
                <span>{item.station}</span>
              </div>
            )}
          </div>
        </td>
      </tr>
    );
  }, [selectedItems, expandedNodes, handleSelection, toggleExpansion, hasTrafoGDRecursive]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      source.cancel('Component unmounted');
    };
  }, [source]);

  return (
    <>
      <TopBarLoader isLoading={loading} />
      
      <Card className="shadow-sm">
        <Card.Header className="bg-primary text-white">
          <h5 className="mb-0">
            <i className="fa fa-table me-2"></i>
            Tabel Jaringan - Pilih TRAFO GD
          </h5>
        </Card.Header>
        
        <Card.Body className="p-0" style={{ maxHeight: '600px', overflowY: 'auto' }}>
          {error && (
            <Alert variant="danger" className="m-3">
              {error}
            </Alert>
          )}
          
          {loading && (
            <div className="text-center p-4">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
              <p className="mt-2">Memuat data jaringan...</p>
            </div>
          )}
          
          {!loading && !error && data.length === 0 && (
            <div className="text-center p-4 text-muted">
              <i className="fa fa-info-circle fa-3x mb-3"></i>
              <p>Tidak ada data jaringan yang tersedia.</p>
              <p>Silakan pilih lokasi terlebih dahulu.</p>
            </div>
          )}
          
          {!loading && !error && data.length > 0 && (
            <div className="table-responsive">
              <Table striped hover className="jaringan-table">
                <thead className="table-dark sticky-top">
                  <tr>
                    <th className="text-center" style={{ width: '40px' }}></th>
                    <th className="text-center" style={{ width: '60px' }}>Pilih</th>
                    <th style={{ minWidth: '250px' }}>Lokasi</th>
                    {/* <th style={{ width: '120px' }}>Jenis</th> */}
                    <th style={{ width: '120px' }}>Kode</th>
                    <th style={{ width: '150px' }}>Fungsi</th>
                    <th style={{ width: '120px' }}>SSOT</th>
                    <th style={{ width: '120px' }}>Listrik</th>
                    <th style={{ width: '120px' }}>Kirim</th>
                    <th style={{ width: '200px' }}>Kode SSOT</th>
                  </tr>
                </thead>
                <tbody>
                  {flattenedData.map(item => renderTableRow(item))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
        
        {selectedItems.size > 0 && (
          <Card.Footer className="bg-light">
            <div className="d-flex justify-content-between align-items-center">
              <small className="text-muted">
                <i className="fa fa-check-circle me-1"></i>
                {selectedItems.size} item{selectedItems.size > 1 ? 's' : ''} dipilih ({selectedTrafoGDCount} TRAFO GD)
              </small>
              <button 
                className="btn btn-sm btn-outline-danger"
                onClick={() => setSelectedItems(new Set())}
              >
                <i className="fa fa-times me-1"></i>
                Clear Selection
              </button>
            </div>
          </Card.Footer>
        )}
      </Card>

      {/* <style>{`
        .jaringan-table {
          font-size: 0.9rem;
        }
        
        .expand-collapse-btn {
          width: 24px;
          height: 24px;
          border-radius: 4px;
          border: 1px solid #007bff;
          background: #007bff;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .expand-collapse-btn:hover {
          background: #0056b3;
          border-color: #0056b3;
        }
        
        .node-indicator {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .table-checkbox {
          width: 20px;
          height: 20px;
          border-radius: 4px;
          border: 2px solid #6c757d;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .table-checkbox:hover {
          border-color: #007bff;
          background: #f8f9ff;
        }
        
        .table-checkbox.checked {
          background: #28a745;
          border-color: #28a745;
          color: white;
        }
        
        .table-selected {
          background-color: #e7f3ff !important;
        }
        
        .table-location-name {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .location-name {
          font-weight: 500;
          color: #2c3e50;
        }
        
        .trafo-gd-badge-table {
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: white;
          padding: 2px 6px;
          border-radius: 8px;
          font-size: 10px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }
        
        .badge-jenis-table {
          background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
          color: white;
          padding: 2px 6px;
          border-radius: 6px;
          font-size: 10px;
          font-weight: 500;
        }
        
        .table-additional-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        
        .additional-item-small {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: #6c757d;
        }
        
        .additional-item-small i {
          color: #007bff;
          width: 12px;
        }
        
        .jaringan-table th {
          position: sticky;
          top: 0;
          z-index: 10;
          background-color: #343a40 !important;
        }
        
        .jaringan-table tbody tr:hover {
          background-color: #f8f9fa;
        }
      `}</style> */}
    </>
  );
}
