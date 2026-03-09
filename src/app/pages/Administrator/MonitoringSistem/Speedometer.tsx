import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import highchartsMore from 'highcharts/highcharts-more';
highchartsMore(Highcharts);

interface SpeedometerProps {
    title: string;
    value: number;
    max: number;
    label: string;
}

function Speedometer({ title, value, max, label }: SpeedometerProps) {
    const getColor = (): string => {
        if (value >= max * 0.8) return '#DF5353'; // Red
        if (value >= max * 0.6) return '#DDDF0D'; // Yellow
        return '#55BF3B'; // Green
    };

    const options: Highcharts.Options = {
        chart: {
            type: 'gauge',
            height: '60%',  // Gauge size
        },
        title: {
            text: undefined, //
        },
        credits: {
            enabled: false,  // Disable the Highcharts watermark
        },
        pane: {
            center: ['50%', '85%'],
            size: '100%',
            startAngle: -110,
            endAngle: 110,
            background: [
                {
                    outerRadius: '100%',
                    innerRadius: '60%',
                    backgroundColor: '#EEE',
                    borderWidth: 0,
                },
            ],
        },
        yAxis: {
            min: 0,
            max: max,
            lineWidth: 0,
            tickWidth: 0,
            minorTickInterval: undefined,
            tickAmount: 2,
            title: {
                text: title,
            },
            labels: {
                y: 16,
            },
            plotBands: [
                {
                    from: 0,
                    to: max * 0.6,
                    color: '#55BF3B',
                },
                {
                    from: max * 0.6,
                    to: max * 0.8,
                    color: '#DDDF0D',
                },
                {
                    from: max * 0.8,
                    to: max,
                    color: '#DF5353',
                },
            ],
        },
        plotOptions: {
            gauge: {
                dial: {
                    backgroundColor: '#000',
                },
            },
        },
        series: [
            {
                type: 'gauge',
                name: title,
                data: [value],
            },
        ],
    };

    return (
        <div style={{ width: '100%', maxWidth: '450px', margin: 'auto' }}>
            <HighchartsReact highcharts={Highcharts} options={options} />
            {/* Display the value and label outside the gauge */}
            <div style={{ marginTop: '-2px' }}>
                <h3 className="fw-bold" style={{ color: getColor(), fontSize: '20px', textAlign: 'center' }}>
                    {value}%
                </h3>
                <p style={{ textAlign: 'center', fontSize: '12px', marginTop: '-8px' }}>
                    {label}
                </p>
            </div>
        </div>
    );
}

export default Speedometer;
