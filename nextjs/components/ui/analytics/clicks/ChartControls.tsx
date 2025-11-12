import {
  Button,
  Grid,
  GridItem,
  HStack,
  IconButton,
  Switch,
  Stack,
  Text,
  Tooltip
} from '@chakra-ui/react';

import { AiOutlineLineChart, AiOutlineBarChart } from 'react-icons/ai';

import { Duration } from '../common/Duration';
import { ClickChartType } from '../common/ClickChartType';

export default function ChartControls({
  chartType,
  isCumulative,
  timescale,
  setChartType,
  setIsCumulative,
  setTimescale
}: {
  chartType: ClickChartType;
  isCumulative: boolean;
  timescale: Duration;
  setChartType: (chartType: ClickChartType) => void;
  setIsCumulative: (isCumulative: boolean) => void;
  setTimescale: (duration: Duration) => void;
}) {
  return (
    <Stack
      direction={{ base: 'column', md: 'row' }}
      alignItems="center"
      justifyContent="center"
      marginBottom={5}
    >
      <HStack>
        <Tooltip label="Line Chart">
          <IconButton
            aria-label="line chart"
            bgColor={chartType === ClickChartType.Line ? 'gray.200' : 'white'}
            icon={<AiOutlineLineChart />}
            onClick={() => setChartType(ClickChartType.Line)}
            textColor="gray.500"
            variant="ghost"
          />
        </Tooltip>
        <Tooltip label="Bar Chart">
          <IconButton
            aria-label="bar chart"
            bgColor={chartType === ClickChartType.Bar ? 'gray.200' : 'white'}
            icon={<AiOutlineBarChart />}
            onClick={() => setChartType(ClickChartType.Bar)}
            textColor="gray.500"
            variant="ghost"
          />
        </Tooltip>
        <Text fontWeight="semibold" fontSize="xs" textColor="gray.500">
          Cumulative
        </Text>
        <Switch
          colorScheme="purple"
          size="sm"
          isChecked={isCumulative}
          onChange={() => setIsCumulative(!isCumulative)}
        ></Switch>
      </HStack>
      <Grid
        templateColumns={{ base: 'repeat(4, 1fr)', sm: 'repeat(8, 1fr)' }}
        gap={0.5}
      >
        {Object.values(Duration).map((duration) => (
          <GridItem key={duration}>
            <Button
              fontSize="xs"
              fontWeight="semibold"
              margin={0}
              onClick={() => setTimescale(duration)}
              paddingX={0}
              paddingY={0.5}
              textColor="gray.500"
              variant="ghost"
              {...(timescale == duration
                ? { bgColor: 'gray.200' }
                : { bgColor: 'white' })}
            >
              {duration}
            </Button>
          </GridItem>
        ))}
      </Grid>
    </Stack>
  );
}
