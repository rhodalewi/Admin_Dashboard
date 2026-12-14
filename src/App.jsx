import { Box, Flex } from "@chakra-ui/react";
import { Routes, Route } from "react-router-dom";
import SideBar from "./components/SideBar";
import Header from "./components/Header";
import Overview from "./pages/Overview";
import Footer from "./components/Footer";
import Users from "./pages/Users";
import Infrastructure from "./pages/Infrastructure";
import Billing from "./pages/Billing";

const App = () => {
  return (
    <Flex pos="relative" w="full" minH="dvh" overflow="hidden">
      <SideBar />

      <Flex flex="1" direction="column" minW="0" h="dvh">
        <Header />

        <Box flex="1" overflowY="auto" overflowX="hidden" px={{base: "4", sm: "6", md: "8"}} pt="2" pb="6">
          <Routes>
            <Route path="/" element={<Overview /> } /> 
            <Route path="/users" element={<Users />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/billing" element={<Billing />} />
          </Routes>
        </Box>

          <Footer />
      </Flex>
    </Flex>
  )
}

export default App;