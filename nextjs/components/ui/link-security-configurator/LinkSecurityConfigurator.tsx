import {
  Flex,
  HStack,
  IconButton,
  Input,
  PinInput,
  PinInputField,
  Text,
  Tooltip,
  VStack
} from '@chakra-ui/react';
import { CloseIcon, RepeatIcon } from '@chakra-ui/icons';

export default function LinkSecurityConfigurator({
  passcode,
  setPasscode,
  startDatetime,
  setStartDatetime,
  endDatetime,
  setEndDatetime
}: {
  passcode: string;
  setPasscode: (passcode: string) => void;
  startDatetime: Date | undefined;
  setStartDatetime: (date: Date) => void;
  endDatetime: Date | undefined;
  setEndDatetime: (date: Date) => void;
}) {
  const PASSCODE_LENGTH = 4;

  function getRandomPasscode(length: number) {
    const passcode: number[] = [];
    for (let _ = 0; _ < length; _++) {
      // Get random digits
      passcode.push(Math.floor(Math.random() * 10));
    }

    return passcode.join('');
  }

  function formatDatetimeForInputValue(datetime: Date) {
    const month = datetime.getMonth();
    const formattedMonth =
      month + 1 < 10 ? '0' + (month + 1).toString() : (month + 1).toString();

    const date = datetime.getDate();
    const formattedDate = date < 10 ? '0' + date.toString() : date.toString();

    const hour = datetime.getHours();
    const formattedHour = hour < 10 ? '0' + hour.toString() : hour.toString();

    const minutes = datetime.getMinutes();
    const formattedMinutes =
      minutes < 10 ? '0' + minutes.toString() : minutes.toString();

    return `${datetime.getFullYear()}-${formattedMonth}-${formattedDate}T${formattedHour}:${formattedMinutes}`;
  }

  return (
    <VStack alignItems="space-between">
      <Flex alignItems="center" justifyContent="space-between">
        <Text>Link Passcode</Text>
        <HStack>
          <PinInput
            type="number"
            onComplete={(value: string) => setPasscode(value)}
            value={passcode}
          >
            <PinInputField />
            <PinInputField />
            <PinInputField />
            <PinInputField />
          </PinInput>
          <Tooltip label="Clear Passcode">
            <IconButton
              aria-label="clear"
              icon={<CloseIcon />}
              fontSize="xs"
              onClick={() => setPasscode('')}
              variant="ghost"
            />
          </Tooltip>
          <Tooltip label="Generate Random Passcode">
            <IconButton
              aria-label="generate random passcode"
              icon={<RepeatIcon />}
              onClick={() => setPasscode(getRandomPasscode(PASSCODE_LENGTH))}
              variant="ghost"
            />
          </Tooltip>
        </HStack>
      </Flex>
      <Flex alignItems="center" justifyContent="space-between">
        <Text>Link Access Start Date & Time</Text>
        <Input
          onChange={($event) => setStartDatetime(new Date($event.target.value))}
          placeholder="Select Date and Time"
          size="md"
          type="datetime-local"
          value={
            startDatetime ? formatDatetimeForInputValue(startDatetime) : ''
          }
          w="280px"
        />
      </Flex>
      <Flex alignItems="center" justifyContent="space-between">
        <Text>Link Access End Date & Time</Text>
        <Input
          onChange={($event) => setEndDatetime(new Date($event.target.value))}
          placeholder="Select Date and Time"
          size="md"
          type="datetime-local"
          value={endDatetime ? formatDatetimeForInputValue(endDatetime) : ''}
          w="280px"
        />
      </Flex>
    </VStack>
  );
}
