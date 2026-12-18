import { Box, Stack, StackDivider } from "@chakra-ui/react";
import * as React from "react";
import { Copyright } from "./copyright";
import { LinkGrid } from "./linkGrid";
import { SocialMediaLinks } from "./socialMediaLinks.jsx";

const Footer = () => (
  <Box
    as="footer"
    role="contentinfo"
    bg="var(--surface-200)"
    borderTop="1px solid var(--line)"
    height="14vh"
    justifyItems="center"
  >
    <Stack
      direction={{
        base: "column-reverse",
        md: "row",
      }}
      justifyContent="space-between"
      alignItems="center"
      paddingX="10"
      height="100%"
    >
      <Copyright />
      <SocialMediaLinks />
    </Stack>
  </Box>
);

export default Footer;
