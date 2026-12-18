import { Text } from '@chakra-ui/layout'
import * as React from 'react'

export const Copyright = (props) => (
  <Text fontSize="sm" color="var(--ink-muted)" {...props}>
    &copy; {new Date().getFullYear()} Chris Zhang.
  </Text>
)