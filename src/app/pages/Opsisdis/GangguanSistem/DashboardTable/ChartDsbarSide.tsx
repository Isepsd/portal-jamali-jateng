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

export default function ChartDs({ titles, series, categories }: IChart) {
    const chartRef = useRef<any>(null);
    const [options, setOptions] = useState<Highcharts.Options>({});

 const uniqueColors = [
  '#FF6F61', // Coral Red
  '#6EC6FF', // Sky Blue
  '#FFD54F', // Bright Yellow
  '#81C784', // Light Green
  '#FFB74D', // Orange
  '#CE93D8', // Light Purple
  '#4DD0E1', // Turquoise
  '#FFF176', // Lemon
  '#AED581', // Lime Green
  '#F06292', // Pink
  '#BA68C8', // Violet
  '#64B5F6', // Light Blue
  '#E57373', // Soft Red
  '#FF8A65', // Peach
  '#4DB6AC', // Aqua
  '#90CAF9', // Pale Blue
  '#FFF59D', // Soft Yellow
  '#A5D6A7', // Pastel Green
  '#FFCC80', // Creamy Orange
  '#F48FB1'  // Pastel Pink
];


  // Urutkan series dari total data terkecil ke terbesar (agar yang kecil di depan)
const sortedSeries = [...series].sort((a, b) => {
  const sum = (arr: number[]) => arr.reduce((t, v) => t + v, 0);
  return sum(b.data) - sum(a.data);
});

// Proses warna dan type
const processedSeries = sortedSeries.map((s: any, index: number) => ({
  ...s,
  color: uniqueColors[index % uniqueColors.length],
  type: 'bar'
}));


const optionsChart: any = {
chart: {
  type: 'bar',
  animation: { duration: 500 },
  marginRight: 140,
  spacingBottom: 30,
  spacingTop: 30,
  height: Math.max(500, categories.length * series.length * 10), // ✅ inilah kuncinya
},
  title: {
    text: titles,
    align: 'center',
    style: { fontSize: '16px', fontWeight: 'bold' },
  },
  credits: { enabled: false },
  xAxis: {
    categories: categories,
    title: { text: null },
    labels: {
      style: {
        fontSize: '12px',
      }
    },
    tickPadding: 10, // ✅ jarak antara label kategori di sumbu Y
  },
 yAxis: {
  min: 0,
  title: { text: null },
  opposite: true,
  gridLineDashStyle: 'Dash',
  labels: {
    enabled: false // ✅ Sembunyikan angka total di atas bar
  }
}
,

  legend: {
    enabled: true,
    align: 'right',
    verticalAlign: 'middle',
    layout: 'vertical',
    itemStyle: {
      fontWeight: 'bold',
      fontSize: '12px',
    }
  },
plotOptions: {
  series: {
    stacking: 'normal', // ✅ Bar ditumpuk bukan disandingkan
    pointPadding: 0,
    groupPadding: 0,
    pointWidth: 20,
    borderWidth: 0,
    dataLabels: {
      enabled: true,
      format: '{point.y}',
      style: {
        fontSize: '10px',
        fontWeight: 'bold',
      }
    }
  }
}
,
  tooltip: {
    headerFormat: '<b>{point.key}</b><br/>',
    pointFormat: '{series.name}: <b>{point.y}</b><br/>',
    shared: true,
    useHTML: true,
  },
  series: processedSeries,
};

    useEffect(() => {
        if (chartRef.current) {
            const chart = chartRef.current.chart;
            const btn = chart?.container.querySelector('.highcharts-a11y-proxy-button.highcharts-no-tooltip') as HTMLElement;
            if (btn && !btn.title) {
                btn.title = Highcharts.getOptions().lang?.contextButtonTitle ?? 'Chart context menu';
            }
        }
        setOptions(optionsChart);
    }, [series, titles]);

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
