import React, {  } from 'react';
import ContainerHighcharts from './ContainerHighcharts';
import Highcharts from 'highcharts';
import exportingInit from 'highcharts/modules/exporting';
import exportDataInit from 'highcharts/modules/export-data';
// import NoData from '@app/components/Error/NoData';

// Initialize modules
exportingInit(Highcharts);
exportDataInit(Highcharts);

interface IAreaSpline {
  series?: any;
  categories?: any;
  legend?: any;
  title?: string;
  loading?: any;
  exporting?: any;
  height?: string;
  titleY?: string;
  pathServiceName?: any;
}

function SplineChart({
  categories,
  series,
  loading,
  height,
  legend = {
    layout: 'horizontal',
    align: 'center',
    verticalAlign: 'bottom',
  },
  title = '',
  titleY = '',
}: IAreaSpline) {
  // const [seriesDataLength, setSeriesDataLength] = useState<number>();

 

  if (!categories || !series) return null;

  const uniqueSeriesColors = [
    '#FF9900', '#3366CC', '#109618',
    '#990099', '#0099C6', '#DD4477'
  ];
  const barSeriesNames = ['Nyala', 'Padam', 'Sukses Terkirim',  'Belum Dikirim', 'Tidak Kirim','Gagal Kirim'];

  const coloredSeries = series.map((item: any, index: number) => {
    const isBar = barSeriesNames.includes(item.name);
    return {
      ...item,
      type: isBar ? 'column' : 'line',
      color: uniqueSeriesColors[index % uniqueSeriesColors.length],
      marker: {
        enabled: !isBar,
        symbol: 'circle',
      },
    };
  });

  const chartOptions: Highcharts.Options = {
    chart: {
      backgroundColor: 'transparent',
      height: height,
    },
    title: { text: title },
    credits: { enabled: false },
    exporting: {
      enabled: true,
      buttons: {
        contextButton: {
          y: -10,
          menuItems: [
            'printChart',
            'downloadJPEG',
            'downloadPDF',
            'downloadXLS',
            'downloadCSV',
          ],
          align: 'right',
          verticalAlign: 'top',
        },
      },
    },
    xAxis: {
      categories: categories,
    },
    yAxis: {
  type: 'logarithmic',
  title: { text: titleY || 'Jumlah' }, // ✅ tetap tampilkan judul Y
  gridLineWidth: 0,       // ❌ hilangkan garis utama
  minorGridLineWidth: 0,  // ❌ hilangkan garis minor
  labels: {
    formatter: function () {
      const value = this.value as number;
      if (value >= 1000000) return (value / 1000000).toFixed(1) + 'M';
      if (value >= 1000) return (value / 1000).toFixed(1) + 'K';
      return String(value);
    },
  },
  minorTickInterval: 0.1,
},

    legend: legend,
    tooltip: {
      shared: true,
      valueSuffix: '',
    },
    plotOptions: {
      column: {
        grouping: true,
        borderWidth: 0,
      },
      line: {
        dataLabels: {
          enabled: false,
        },
      },
    },
    series: coloredSeries,
  };

  return (
    <>
      {loading ? (
        'Loading...'
      ) : (
        <>
          {categories.length > 0 && (
            <ContainerHighcharts chartOptions={chartOptions} />
          )}
         
        </>
      )}
    </>
  );
}

export default SplineChart;
