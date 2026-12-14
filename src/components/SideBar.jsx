import { Box,  Flex, Heading, HStack, Icon, Image, Link, Span, Strong, Text, VStack } from "@chakra-ui/react";
import { navItems } from "../data";
import { LuBadgeCheck } from "react-icons/lu";
import { NavLink } from "react-router-dom";


export const SidebarHeader = () => {
    return (
        <>
            <Image src="/images/brand-logo.png" alt="Logo" boxSize={{base: "6", md: "8" }} />
            <Text color="brand.secondary" fontSize={{base: "xs", md: "sm"}}> <Strong fontSize={{base: "md", md: "lg"}} fontFamily="heading" color="text.primary" fontWeight="bold">AURA</Strong> Systems</Text>
        </>
    )
};

const NavItem = ({item}) => {
    return (
        <Link 
            as={NavLink}
            to={item.href}
            end={item.end}
            textDecor="none"
            w="full"
        >
           {({isActive}) => (
                <HStack 
                    w="inherit" pl="4" py="2" rounded="lg" gap="2" fontWeight="medium"
                    bg={isActive ? "brand.primary" : "transparent"}
                    color={isActive ? "white" : "text.muted"}
                    _hover={{bg: "bg.hover", color: "text.muted"}}
                    transition="all 0.4s ease-in-out"
                    
                >
                    <Icon as={item.icon} />
                    <Text fontSize="sm" > {item.title} </Text>
                </HStack>
           )}
        </Link>  
    )
};

const SidebarNav = ({items}) => {
    return (
        <VStack
            px={{ base: "0", lg: "4" }}
            align="start"
            gap="2"
            w="full"
        >
            {items.map(item => (
                <NavItem key={item.id} item={item} />
            ))}
        </VStack>
    )
};


const SideBar = () => {
    return (
        <>
            {/* Desktop sidebar */}
            <Flex as="aside"
                h="vh" w={{lg: "56", xl: "64"}} bg="bg.surface" borderRight="1px solid" borderColor="border.default" boxShadow="0 1px 8px rgba(0, 0, 0, 0.04)" direction="column" display={{base: "none", lg: "flex"}} justify="space-between" position="sticky" left="0" top="0" 
            >
                <Box >
                    {/* Logo */}
                    <HStack align="center" gap="2" px="4" py="5" borderBottom="1px solid" borderColor="border.default">
                        <SidebarHeader />
                    </HStack>

                    <Heading textTransform="uppercase" fontSize="2xs" color="text.muted" fontWeight="semibold" fontFamily="body" px="4" pt="8" pb="1.5" >Core Orchestration</Heading>

                    <SidebarNav items={navItems.filter(item => item.section === "core")} />
                </Box>

                <Box py='6'>
                    <HStack backgroundColor="bg.subtles" borderRadius="lg" px="4" py="2" mx="4" justify="space-between" mb="2">
                        <Text fontSize="xs" fontWeight="semibold">
                            <Span w='2' h='2' display="inline-flex" alignItems="center" borderRadius="full" backgroundColor="success.default" mr='1'></Span>
                            99.98% Operational
                        </Text>
                        <Icon as={LuBadgeCheck} color="success.default"/>
                    </HStack>

                    
                    <SidebarNav items={navItems.filter(item => item.section === "secondary")} />
                </Box>
            </Flex>
        </>
    )
};

export default SideBar;