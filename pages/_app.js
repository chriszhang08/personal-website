import "../styles/global.css";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/footer/footer";
import Head from "next/head";
import { ChakraProvider, Flex, theme as chakraTheme } from "@chakra-ui/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import React from "react";
import { motion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";

// The site is dark-only. Chakra writes data-theme="<mode>" on <html>, which
// would switch tokens.css to the light palette, so pin its colour mode to dark
// and ignore any mode saved in localStorage from the old site.
const darkOnlyColorModeManager = {
  type: "localStorage",
  ssr: false,
  get: () => "dark",
  set: () => {},
};

// Custom Chakra UI theme
const customChakraTheme = {
  ...chakraTheme,
  config: {
    ...chakraTheme.config,
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  fonts: {
    ...chakraTheme.fonts,
    heading: '"Fraunces", Georgia, serif',
    body: '"Figtree", system-ui, sans-serif',
  },
  colors: {
    ...chakraTheme.colors,
    brand: {
      500: "#99ddc8",
      600: "#556f44",
    },
  },
};

// Custom Material-UI theme
const customMuiTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#99ddc8",
    },
    background: {
      default: "#1b2b28",
      paper: "#283f3b",
    },
    text: {
      primary: "#eaf4ec",
      secondary: "#a9c2b6",
    },
  },
  typography: {
    fontFamily: '"Figtree", system-ui, sans-serif',
    h1: { fontFamily: '"Fraunces", Georgia, serif', fontWeight: 500 },
    h2: { fontFamily: '"Fraunces", Georgia, serif', fontWeight: 500 },
    h3: { fontFamily: '"Fraunces", Georgia, serif', fontWeight: 500 },
  },
});

export default function App({ Component, pageProps }) {
  return (
    <ChakraProvider
      theme={customChakraTheme}
      colorModeManager={darkOnlyColorModeManager}
    >
      <ThemeProvider theme={customMuiTheme}>
        <CssBaseline />
        <Flex direction={"column"} flexFlow="column" minHeight="100vh">
          <Head>
            <title>Chris Zhang</title>
            <meta name="description" content="Gaia — the Earth named as a living body, and what that asks of us now." />
          </Head>
          <Navbar />
          {/* Main content */}
          <Component {...pageProps} />
          <Analytics />
        </Flex>
      </ThemeProvider>
    </ChakraProvider>
  );
}
