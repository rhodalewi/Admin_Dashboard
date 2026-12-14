import { HStack, Icon, Link, Text, VStack } from "@chakra-ui/react";
import { navItems } from "../data";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <HStack as="footer"
        boxShadow="0 1px 8px rgba(0, 0, 0, 0.04)" bg="bg.surface" py="3" px={{base: "6", md: "8"}} display={{base: "flex", lg: "none"}} align="center" justify="space-evenly" zIndex="sticky"
    >
        {navItems.filter(item => item.section === "core").map(item => (
            <Link 
                key={item.id}
                as={NavLink}
                to={item.href}
                end={item.end}
                textDecor="none" 
            >
                {({isActive}) => (
                    <VStack
                        align="center" gap="1"
                        fontWeight="semibold" 
                        color={isActive ? "brand.primary" : "text.muted"} 
                        _hover={{color: "chart.accent"}}
                        transition="all 0.4s ease-in-out"
                    >
                        <Icon as={item.icon} />
                        <Text fontSize="xs">{item.mobileTitle}</Text>
                    </VStack>
                )}
                
            </Link>
        ))}
    </HStack>
  )
};

export default Footer;