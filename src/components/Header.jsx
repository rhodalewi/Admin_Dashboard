import { Box, Flex, Heading, HStack, Icon, Image, Input, InputGroup, Span, Text, VStack } from '@chakra-ui/react';
import { LuBell, LuSearch } from 'react-icons/lu';
import ThemeToggle from './ThemeToggle';
import { SidebarHeader } from './SideBar';

const Header = () => {
  return (
    <Flex as="header"
      justify="space-between" align="center" w="full"
      px={{base: "4", sm: "6", md: "8"}} py={{base: "3", lg: "4.5"}}
      bg="bg.surface" zIndex="sticky" borderBottom="1px solid" borderColor="border.default"
    >
      {/* Logo */}
      <HStack display={{base: "flex", lg: "none"}}>
          <SidebarHeader />
      </HStack>
    
     {/* Search box */}
      <InputGroup display={{base: "none", lg: "block"}} startElement={<LuSearch />} maxW={{md: "xs", lg: "sm"}} border="1px solid" borderColor="border.default" borderRadius="xl" _focusWithin={{outline: "1px solid", outlineColor: "text.muted"}}>
        <Input type="search" size="sm" placeholder='Search anything...' _placeholder={{fontSize: "xs"}} border="none" outline="none" />
      </InputGroup>


      <HStack gap={{base: "4", md: "6"}}>
        {/* Theme Switch button */}
        <ThemeToggle />

        {/* Notification Bell */}
        <Box pos="relative">
          <Icon as={LuBell} color="text.muted" />
          <Span w="1.5" h="1.5" bg="red" display="inline-flex" borderRadius="full" pos="absolute" right="0" top="1" />
        </Box>

        <Flex align="center" gap="2">
          <Image src='/images/headshot.png' alt='Profile Picture' borderRadius="full" boxSize="8" />
          <VStack gap="0.5" align="start" display={{base: "none", md: "flex"}}>
            <Heading fontSize="xs" fontWeight="medium" lineHeight="short" >Elena Vance</Heading>
            <Text fontSize="2xs" fontWeight="semibold" color="text.muted" >Lead Systems Admin</Text>
          </VStack>
        </Flex>
      </HStack>
    </Flex>
  )
};

export default Header;