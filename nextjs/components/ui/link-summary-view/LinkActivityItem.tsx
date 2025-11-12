import { formatDistanceToNow } from "date-fns";

import { Box, Flex, Tooltip } from '@chakra-ui/react';

import { LinkActivity, UserAction } from '@/models/link-activity';

export default function LinkActivityItem({
  linkActivity
}: {
  linkActivity: LinkActivity;
}) {
  function getBadgeColorScheme(userAction: UserAction) {
    switch (userAction) {
      case UserAction.Created:
        return '#d6a0ff80';
      case UserAction.Updated:
        return '#85c4ff80';
      case UserAction.Deleted:
        return '#8be58680';
    }
  }

  return (
    <Flex
      borderBottom={1}
      borderBottomColor="gray.400"
      borderBottomStyle="dashed"
      justifyContent="space-between"
      alignItems="center"
      paddingRight={3}
      paddingBottom={2}
      w="full"
    >
      <Box
        bgColor={getBadgeColorScheme(linkActivity.userAction)}
        borderRadius={3}
        fontSize="sm"
        fontWeight="bold"
        marginLeft={1}
        paddingX={2}
        paddingY={0.5}
      >
        {linkActivity.userAction.toUpperCase()}
      </Box>
      <Tooltip label={linkActivity.performedAt.toString()}>
        <Box fontSize="sm">{formatDistanceToNow(linkActivity.performedAt, { addSuffix: true })}</Box>
      </Tooltip>
    </Flex>
  );
}
