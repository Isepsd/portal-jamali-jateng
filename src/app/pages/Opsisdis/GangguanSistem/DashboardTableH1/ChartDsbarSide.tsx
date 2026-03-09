import React, { useEffect, useRef, useState } from 'react';
import Highcharts from 'highcharts/highstock';
import HighchartsReact from 'highcharts-react-official';
import highchartsExporting from 'highcharts/modules/exporting';
import highchartsExportData from 'highcharts/modules/export-data';
import highchartsAccessibility from 'highcharts/modules/accessibility';
import CardWidget from '@app/components/Card/CardWidget';

import highchartsMore from 'highcharts/highcharts-more';
highchartsMore(Highcharts);

highchartsExporting(Highcharts);
highchartsExportData(Highcharts);
highchartsAccessibility(Highcharts);

interface IChart {
    titles: string;
    series: any;
    categories: any;
    typeChart?: string;
}
export default function ChartDsbarSide({ 
  titles, 
  series, 
  categories, 
  typeChart = 'bar' 
}: IChart) {

  const chartRef = useRef<any>(null);
  const [options, setOptions] = useState<Highcharts.Options>({});

  const uniqueColors = [
    '#FF6F61','#6EC6FF','#FFD54F','#81C784','#FFB74D',
    '#CE93D8','#4DD0E1','#FFF176','#AED581','#F06292',
    '#BA68C8','#64B5F6','#E57373','#FF8A65','#4DB6AC',
    '#90CAF9','#FFF59D','#A5D6A7','#FFCC80','#F48FB1'
  ];

  useEffect(() => {

  if (!categories?.length || !series?.length) return;

  /* =============================
     PIE MODE
  ============================= */
  if (typeChart === 'pie') {

    // series langsung array number
    const pieData = categories.map((cat: string, i: number) => ({
      name: cat,
      y: Number(series[i]) || 0,
      color: uniqueColors[i % uniqueColors.length]
    }));

    setOptions({
      chart: {
        type: 'pie',
        height: 500
      },
      title: {
        text: titles,
        align: 'center',
        style: { fontSize: '16px', fontWeight: 'bold' }
      },
      credits: { enabled: false },
      legend: {
        align: 'center',
        verticalAlign: 'bottom',
        layout: 'horizontal'
      },
      tooltip: {
        pointFormat: '<b>{point.percentage:.1f}%</b> ({point.y})'
      },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: 'pointer',
          dataLabels: {
            enabled: true,
            format: '{point.name}: {point.y}'
          }
        }
      },
      series: [{
        type: 'pie',
        name: 'Jumlah Gangguan',
        data: pieData
      }]
    });

    return; // penting supaya tidak lanjut ke bar
  }

  /* =============================
     BAR MODE
  ============================= */

  const sortedSeries = [...series].sort((a, b) => {
    const sum = (arr: number[]) => arr.reduce((t, v) => t + v, 0);
    return sum(b.data) - sum(a.data);
  });

  const processedSeries = sortedSeries.map((s: any, index: number) => ({
    ...s,
    color: uniqueColors[index % uniqueColors.length],
    type: 'bar'
  }));

  setOptions({
  chart: {
  type: 'bar',
  marginRight: 140,
  height: 570
},
    title: {
      text: titles,
      align: 'center',
      style: { fontSize: '16px', fontWeight: 'bold' }
    },
    credits: { enabled: false },
    xAxis: {
      categories: categories,
      labels: { style: { fontSize: '12px' } }
    },
    yAxis: {
      min: 0,
      title: { text: null },
      opposite: true,
      labels: { enabled: false }
    },
    legend: {
      align: 'right',
      verticalAlign: 'middle',
      layout: 'vertical'
    },
    plotOptions: {
      series: {
        stacking: 'normal',
        dataLabels: {
          enabled: true,
          format: '{point.y}'
        }
      }
    },
    series: processedSeries
  });

}, [series, titles, categories, typeChart]);

  return (
    <CardWidget>
      <HighchartsReact
        highcharts={Highcharts}
        options={options}
        callback={(chart: any) => (chartRef.current = chart)}
      />
    </CardWidget>
  );
}