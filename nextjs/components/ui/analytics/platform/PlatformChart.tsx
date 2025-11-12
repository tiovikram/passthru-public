import { useRef, useState } from 'react';

import { Card, Text } from '@chakra-ui/react';

import { Chart as ChartJS } from 'chart.js/auto';
import type { ChartData } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register({});

const testData = {
  labels: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ]
};

const testDataset = {
  label: 'Clicks',
  data: [0, 1, 2, 3, 4, 5, 6],
  fill: true
};

export default function PlatformChart({}) {
  const chartRef = useRef<ChartJS>(null);
  const [chartData, setChartData] = useState<ChartData<'bar'>>({
    datasets: []
  });

  return (
    <Card padding={2}>
      <Text display="flex" fontWeight="bold" justifyContent="center">
        Platform analytics
      </Text>
      <Bar
        data={{ ...testData, datasets: [testDataset] }}
        options={{
          indexAxis: 'y' as const,
          responsive: true,
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }}
      ></Bar>
    </Card>
  );
}
