import { useEffect, useRef, useState } from 'react';

import { add, differenceInSeconds, formatDistanceToNow, sub } from "date-fns";
import type { Duration as DateFnsDuration } from "date-fns";

import {
  Box,
  Card,
  Flex,
  Spinner,
  Text,
  useToast
} from '@chakra-ui/react';

import { Chart as ChartJS } from 'chart.js/auto';
import type { ChartData, ChartArea } from 'chart.js';

import { Chart } from 'react-chartjs-2';

import getClicks from '@/server/get-clicks';

import ChartControls from './ChartControls';
import { Duration } from '../common/Duration';
import { ClickChartType } from '../common/ClickChartType';

ChartJS.register({}); // TODO: Clean this up

const NUM_INTERVALS = 30;

export default function ClickGraph({ linkId }: { linkId: string }) {
  const toast = useToast();

  const chartRef = useRef<ChartJS>(null);
  const [chartData, setChartData] = useState<ChartData<'line'>>({
    datasets: []
  });

  const [chartType, setChartType] = useState<ClickChartType>(
    ClickChartType.Line
  );
  const [isCumulative, setIsCumulative] = useState<boolean>(true);
  const [timescale, setTimescale] = useState<Duration>(Duration.OneDay);

  const [intervals, setIntervals] = useState<Date[]>([]);
  const [clicks, setClicks] = useState<number[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  function createGradient(ctx: CanvasRenderingContext2D, area: ChartArea) {
    const gradient = ctx.createLinearGradient(0, area.bottom, 0, area.top);
    gradient.addColorStop(0, 'rgba(154, 119, 207, 0.8)');
    gradient.addColorStop(1, 'rgba(154, 119, 207, 0.3)');
    return gradient;
  }

  async function loadClickData(duration: Duration, now: Date) {
    setIsLoading(true);

    let analyticsWindow: DateFnsDuration = { days: 1 };

    if (duration === Duration.OneDay) {
      analyticsWindow = { days: 1 };
    } else if (duration === Duration.OneWeek) {
      analyticsWindow = { weeks: 1 };
    } else if (duration === Duration.TwoWeeks) {
      analyticsWindow = { weeks: 2 };
    } else if (duration === Duration.OneMonth) {
      analyticsWindow = { months: 1 };
    } else if (duration === Duration.ThreeMonths) {
      analyticsWindow = { months: 3 };
    } else if (duration === Duration.SixMonths) {
      analyticsWindow = { months: 6 };
    } else if (duration === Duration.OneYear) {
      analyticsWindow = { years: 1 };
    } else if (duration === Duration.All) {
      analyticsWindow = { years: 1 };
    }

    const singleIntervalDuration = differenceInSeconds(add(now, analyticsWindow), now) / NUM_INTERVALS;

    let intervals: Date[] = [now];

    for (let i = 0; i < NUM_INTERVALS; i++) {
      intervals.push(
        sub(
          intervals[i],
          { seconds: singleIntervalDuration },
        )
      );
    }

    intervals = intervals.reverse();

    getClicks(
      linkId,
      intervals.map((date: Date) => date.toISOString())
    ).then((clicks: number[]) => {
      setIntervals(intervals);
      setClicks(clicks);
      setIsLoading(false);
    }, (error: Error) => {
      toast({
        title: "Unable to load clicks for link",
        description: `${error.toString()}`,
        status: "error",
        duration: 3000,
        isClosable: true,
      })
    });
  }

  function formatChartData(clicks: number[], isCumulative: boolean) {
    if (isCumulative) {
      let cumulativeCount = 0;
      return clicks.map((clickCount: number) => {
        cumulativeCount += clickCount;
        return cumulativeCount;
      });
    } else {
      const formattedClickCounts: number[] = Array.of(...clicks);
      formattedClickCounts[0] = 0;
      return formattedClickCounts;
    }
  }

  useEffect(() => {
    const chart = chartRef.current;

    if (clicks.length === 0) {
      loadClickData(timescale, new Date());
    }

    if (!chart) {
      toast({
        title: 'Unable to display chart',
        description: 'Please check your browser settings',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    } else {
      const chartDataset: ChartData<'line'> = {
        labels: intervals.map((interval) => formatDistanceToNow(interval, { addSuffix: true })),
        datasets: [
          {
            backgroundColor: createGradient(chart.ctx, chart.chartArea),
            borderWidth: 3,
            borderColor: '#9a77cf',
            data: formatChartData(clicks, isCumulative),
            fill: true,
            label: 'Clicks'
          }
        ]
      };
      setChartData(chartDataset);
    }
  }, [clicks, isCumulative]);

  return (
    <Card padding={2} width="fit-content" height="fit-content">
      <Text
        display="flex"
        fontWeight="bold"
        justifyContent="center"
        marginY={3}
      >
        Clicks
      </Text>
      <ChartControls
        chartType={chartType}
        isCumulative={isCumulative}
        timescale={timescale}
        setChartType={setChartType}
        setIsCumulative={setIsCumulative}
        setTimescale={(duration: Duration) => {
          setTimescale(duration);
          loadClickData(duration, new Date());
        }}
      ></ChartControls>
      <Box w="full" h="full" position="relative">
        <Chart
          height="100v"
          ref={chartRef}
          type={chartType}
          data={chartData}
          options={{
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              y: {
                min:
                  !isLoading && isCumulative && clicks.length !== 0
                    ? clicks[0]
                    : 0
              }
            }
          }}
        ></Chart>
        {isLoading ? (
          <Flex
            w="full"
            h="full"
            bgColor="#ffffffa0"
            borderRadius={5}
            overflow="hidden"
            top={0}
            left={0}
            position="absolute"
            padding={2}
            zIndex={2}
            justifyContent="center"
            alignItems="center"
          >
            <Spinner
              color="gray.400"
              emptyColor="gray.200"
              size="md"
              speed="0.65s"
              thickness="3px"
            ></Spinner>
          </Flex>
        ) : (
          <></>
        )}
      </Box>
    </Card>
  );
}
