import { Badge, Box, Button, ButtonGroup, Card, Flex, Heading, HStack, Icon, IconButton, Image, Pagination, SimpleGrid, Span, Text, VStack, } from "@chakra-ui/react";
import { LuBan, LuChevronLeft, LuChevronRight, LuDownload, LuShield, LuShieldCheck, LuUserPlus } from "react-icons/lu";
import { matrixdata, usersCard } from "../data";
import FilterCard from "../components/FilterCard";
import { MdLockReset, MdOutlineEditNote } from "react-icons/md";


const Users = () => {
  return (
    <Flex direction="column" gap="6">
        {/* Header */}
        <HStack justify="space-between" w="full">
            <Box>
                <Text fontSize="2xs" fontWeight="semibold" color="text.muted" mb="1">AURA CORE &gt; <Span color="brand.primary">USER DIRECTORY & ACCESS CONTROL</Span> </Text>
                <Flex gap={{base: "1", xl: "2"}} align={{base: "start", xl: "center"}} direction={{base: "column", xl: "row"}}>
                    <Heading fontSize={{base: "lg", lg: "2xl"}}>Identity & Role-Based Governance</Heading>
                    <Badge bg="chart.grid" color="brand.primary" borderRadius="sm" px="2" py="1" fontSize="2xs"> <LuShieldCheck /> RBAC V4.2 ENFORCED</Badge>
                </Flex>
            </Box>

            <HStack flexDirection={{base: "column", lg: "row"}} gap="2">
                <Button size={{base: "xs", md: "sm"}} bg="bg.surface" color="text.primary" fontWeight="medium"  py="2" px="3.5" gap="1.5" borderRadius="lg" whiteSpace="nowrap" border="none">
                    <Icon as={LuDownload} />
                    <Text fontSize="xs">Export CSV</Text>
                </Button>
                <Button size={{base: "xs", md: "sm"}} bg="brand.primary" color="white" fontWeight="medium"  py="2" px="3.5" gap="1.5" borderRadius="lg" border="none">
                    <Icon as={LuUserPlus} />
                    <Text fontSize="xs">Invite User</Text>
                </Button>
            </HStack>
        </HStack>

        {/* Cards */}
        <SimpleGrid columns={{base: 1, sm: 2, xl: 4}} gap= "3">
            {usersCard.map(user => (
                <Card.Root key={user.id} bg="bg.surface" boxShadow="0 1px 8px rgba(0, 0, 0, 0.05)" borderRadius="lg" overflow="hidden" p="4" gap="2">
                    <Card.Header display="flex" flexDirection="row" alignItems="center" justifyContent="space-between" p="0">
                        <Text textTransform="uppercase" fontSize="2xs" color="text.muted" fontWeight="bold" letterSpacing="wide"> {user.title} </Text>
                        <Box w="7" h="7" textAlign="center" borderRadius="sm" bg="chart.grid" color="brand.primary">
                            <Icon as={user.icon} />
                        </Box>
                    </Card.Header>

                    <Card.Body p="0" gap="4">
                        <HStack gap="1.5" align="end">
                            <Heading fontSize="lg" lineHeight="short" fontWeight="bold"> {user.figure} </Heading>

                            <Badge gap="1" px="2" py="0" borderRadius="full" {...user.tagColor}> 
                                <Span fontSize="2xs">{user.percent} </Span>
                            </Badge>
                        </HStack>
                            
                        <HStack justify="space-between">
                            <Text fontSize={{base: "xs", md: "xs"}} fontWeight="medium" color="text.muted"> {user.description} </Text>
                            <Span fontSize={{base: "2xs", md: "xs"}} color={user.textColor} fontWeight="semibold"> {user.text} </Span>
                        </HStack>
                            
                    </Card.Body>
                </Card.Root>
            ))}
        </SimpleGrid>
        
        <SimpleGrid columns={{ base: 1, xl: 2 }} gap="4" templateColumns={{ xl: "minmax(0, 2fr) minmax(320px, 0.9fr)" }} alignItems="start">
            <Box borderRadius="lg" shadow="xs" bg="bg.surface" minW="0">
                <FilterCard />

                <HStack bg="bg.subtles" p="4" borderTop="1.6px solid" borderColor="border.default" justify="space-between" gap="4" align="start" flexDirection={{base: "column", sm: "row"}} >
                    <HStack color="text.subtle" flexWrap="wrap">
                        <Text fontSize="xs" >
                            Showing <Span color="text.primary" fontWeight="medium"> 1-5 </Span>
                            of <Span color="text.primary" fontWeight="medium">48,210</Span> users
                        </Text>

                        <Text fontSize="xs">Per page: <Span ml="1" bg="bg.surface" color="text.primary" pl="3" pr="6" py="1" borderRadius="md" shadow="xs" fontWeight="semibold">10</Span></Text>
                    </HStack>

                    <Pagination.Root count={48210} pageSize={10} defaultPage={1} boundaryCount={1} siblingCount={0} alignSelf="self-end">
                        <ButtonGroup variant="ghost" size="2xs">
                            <Pagination.PrevTrigger asChild>
                                <IconButton as={LuChevronLeft} aria-label="Previous page" />
                            </Pagination.PrevTrigger>

                            <Pagination.Items 
                                render={page => (
                                    <IconButton
                                        variant={{base: "ghost", _selected: "solid"}}
                                        _selected={{bg: "brand.primary"}}
                                        aria-label="{`Page ${page.value}`}"
                                    >
                                        {page.value.toLocaleString()}
                                    </IconButton>
                                )}
                            />

                            <Pagination.NextTrigger asChild >
                                <IconButton as={LuChevronRight} aria-label="Next page" />
                            </Pagination.NextTrigger>
                        </ButtonGroup>
                    </Pagination.Root>
                </HStack>
            </Box>

            <Box p="4" bg="bg.surface" shadow="xs" borderRadius="lg" minW="0">
                <HStack justify="space-between"> 
                    <HStack >
                        <Image src="/images/permissionMatrix-icon.png" alt="Permission" />
                        <Heading fontSize="md">Permission Matrix</Heading>
                    </HStack>

                    <Badge px="2" py="1" bg="success.soft" color="success.default" rounded="sm" fontSize="2xs" textTransform="uppercase">
                        Active
                    </Badge>
                </HStack>

                <Box bg="bg.subtles" p="3" my="3" rounded="lg">
                    <Text textTransform="uppercase" color="text.muted" fontSize="2xs" fontWeight="semibold">Inspected Subject</Text>

                    <HStack align="start" justify="space-between" gap="2" w="full" my="1.5">
                        <Box>
                            <Heading fontSize="md" fontWeight="semibold" lineHeight="shorter" >Dr Marcus Brody</Heading>
                            <Text fontSize="xs" fontWeight="medium" lineHeight="short" color="text.subtle" mt="1">brody.m@aura-systems.internal</Text>
                        </Box>

                        <Badge color="brand.secondary" fontSize="2xs" fontWeight="bold" bg="brand.primaryLight" borderRadius="xs" textTransform="uppercase" px="2">Super Admin</Badge>
                    </HStack>

                    <HStack color="brand.secondary" fontWeight="semibold" gap="1">
                        <Icon as={LuShield} size="xs" /> 
                        <Span fontSize="2xs"> FIDO2 WebAuthn Hardware Token </Span>
                    </HStack>
                </Box>

                <Box>
                    <HStack textTransform="uppercase" fontWeight="bold" fontSize="2xs" color="text.subtle" justify="space-between">
                        <Text>Core Domain</Text>
                        <Text> Policy Scope</Text>
                    </HStack>

                    <VStack align="flex-start" mt="2" gap="2">
                        {matrixdata.map(card => (
                            <Card.Root key={card.id} w="full" bg="transparent" border="none">
                                <Card.Body p="2">
                                    <HStack justify="space-between">
                                        <HStack gap="2">
                                            <Icon as={card.icon} color={card.iconColor} />

                                            <Box>
                                                <Heading fontSize="sm" fontWeight="semibold" lineHeight="short" mb="0.5"> {card.title} </Heading>
                                                <Text fontSize="xs" fontWeight="medium" letterSpacing="wide" color="text.muted"> {card.description} </Text>
                                            </Box>
                                        </HStack>

                                        <Badge bg="success.soft" color="success.default" py="1" px="3" textTransform="uppercase" fontSize="2xs" fontWeight="bold"> {card.badgeText} </Badge>
                                    </HStack>
                                </Card.Body>
                            </Card.Root>
                        ))}
                    </VStack>
                </Box>

                <Flex direction="column" gap="2">
                    <Buttons bg="brand.primary" color="white"py="6" fontSize="sm">
                        <Icon as={MdOutlineEditNote}/>
                        Modify Role Scope
                    </Buttons>

                    <HStack>
                        <Buttons flex="1" bg="bg.hover" color="text.primary" >
                            <Icon as={MdLockReset} />
                            Reset MFA
                        </Buttons>

                        <Buttons flex="1" bg="error.light" color="error.default">
                            <Icon as={LuBan} />
                            Revoke Session
                        </Buttons>
                    </HStack>
                </Flex>
            </Box>
        </SimpleGrid>
    </Flex>
  )
}

export default Users;

const Buttons = ({children, ...props}) => {
    return (
        <Button 
            type="button" 
            fontSize="xs"  w="full" gap="1.5" borderRadius="lg"
            {...props}
        >
            {children}
        </Button>
    )
}