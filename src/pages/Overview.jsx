import { Badge, Box, Card, Flex, Heading, HStack, Icon, Link, SimpleGrid, Span, Stack, Switch, Table, Text, VStack } from "@chakra-ui/react";
import { LuArrowRight, LuArrowUpRight, LuCircleCheck, LuCirclePlus, LuDot, LuDownload,LuFingerprint, LuRefreshCcw, LuTrendingUp, LuUserPlus } from "react-icons/lu";
import { auditField, overViewCard, regionalDistribution } from "../data";
import AreaCharts from "../components/AreaCharts";
import { BiShieldQuarter, BiWorld } from "react-icons/bi";



const Overview = () => {
  return (
    <Flex flexDir="column" gap="6">
      {/* Header */}
      <HStack w="full" justify="space-between">
        <Box>
          <HStack mb={{md: "0.5", xl: "2"}} display={{base: "none", md: "flex"}} whiteSpace="nowrap">
            <Text  fontSize="2xs"  fontWeight="semibold" color="text.miuted" display={{md: "none", xl: "block"}}>SYSTEM TELEMETRY CONTROL &nbsp; /</Text>
            <Span color="brand.primary" fontSize="xs" fontWeight="medium" >Cluster mesh: v4.19-prod</Span>
          </HStack>

          <HStack gap={{md: "1", xl: "3"}} flexDir={{base: "column", xl: "row"}} align={{base: "start", xl: "center"}}>
            <Heading fontSize={{ base: "lg", lg: "2xl"}} whiteSpace="nowrap">Executive Overview</Heading>

            <TagContainer borderRadius="xl">
              <Span w='1.5' h='1.5' display="inline-flex" alignItems="center" borderRadius="full" backgroundColor="success.default"/>
              <Text fontSize="2xs">Live Ingestion Active</Text>
            </TagContainer>
          </HStack>
        </Box>

        <SimpleGrid columns={{md: "3", xl: "4"}} gap="2" display={{base: "none", md: "grid"}}>
          <TagContainer py={{base: "1.5", md: "2"}}  bg="brand.primary" color="bg.surface" cursor="pointer">
            <Icon size={{base: "xs", md: "sm"}}> <LuCirclePlus /> </Icon>
            <Text fontSize="xs">Provision Node</Text>
          </TagContainer>  

          <TagContainer  bg="bg.surface" color="text.primary" fontWeight="medium"  py="1.5" cursor="pointer">
            <Icon as={LuUserPlus} />
            <Text fontSize="xs">Invite Admin</Text>
          </TagContainer>

          <TagContainer bg="bg.surface" color="text.primary" fontWeight="medium"  py="1.5" cursor="pointer">
            <Icon as={LuDownload} />
            <Text fontSize="xs">Export CSV</Text>
          </TagContainer>   

          <TagContainer bg="transparent" py="0" >
            <Span fontSize="xs"  color="text.muted"> Maint. Mode</Span>
            <Switch.Root readOnly size="sm" cursor="pointer">
              <Switch.HiddenInput />
              <Switch.Control />
            </Switch.Root>
          </TagContainer>       
        </SimpleGrid>

        <HStack bg="bg.subtles" p="0.5" fontWeight="semibold" borderRadius="md" display={{base: "flex", md: "none"}} cursor="pointer">
          <Text px="3" py="1" fontSize="xs" >24h</Text>
          <Text px="3" py="1" fontSize="xs">7d</Text>
          <Text px="3" py="1" fontSize="xs" bg="white" color="brand.primary" >30d</Text>
        </HStack>
      </HStack>
      
      {/* Cards */}
      <SimpleGrid columns={{base: "1", sm: "2", xl: "4"}} gap= "3">
        {overViewCard.map(card => {
          const percentIcon = card.percent.includes("+") ? LuTrendingUp : "" ;
          return (
            <Card.Root key={card.id} bg="bg.surface" boxShadow="0 1px 8px rgba(0, 0, 0, 0.05)" borderRadius="lg" overflow="hidden" p="4" gap="2">
            <Card.Header display="flex" flexDirection="row" alignItems="center" justifyContent="space-between" p="0"> 
              <Text textTransform="uppercase" fontSize="2xs" color="text.muted" fontWeight="bold" letterSpacing="wide"> {card.title} </Text>
              <Box w="7" h="7" textAlign="center" borderRadius="sm" bg="bg.muted">
                <Icon as={card.icon} color={card.style.bg} />
              </Box>
            </Card.Header>

            <Card.Body p="0" gap="2">
              <HStack gap="1.5" align="flex-end">
                <Heading fontSize="lg" lineHeight="short" fontWeight="bold"> {card.figure} </Heading>
                <TagContainer gap="1" px="2" py="0" borderRadius="xl" {...card.tagColor}> 
                  {percentIcon && <Icon as={percentIcon} size="xs" />}
                  <Span fontSize="2xs">{card.percent} </Span>
                </TagContainer>
              </HStack>
              
              <Text fontSize="xs" color="text.muted"> {card.description} </Text>
            </Card.Body>

            <Card.Footer h="1" p="0" borderRadius="xl" mt="4" bg="chart.grid">
              <Span {...card.style} h="inherit" borderRadius="inherit" />
            </Card.Footer>
          </Card.Root>
          )       
        })}
      </SimpleGrid>

      {/* Chart */}
      <AreaCharts />

        {/* Regional Distribution & Admin Audit feed */}
      <Flex gap="6" direction={{base: "column", xl: "row"}}>
        {/* Regional Distribution */}
        <Flex flex="1" align="start" bg="bg.surface" borderRadius="lg" direction="column" justify="space-between" p="4" boxShadow="0 1px 8px rgba(0, 0, 0, 0.04)">
          <Box w="full">
            <HStack justify="space-between" w="full" pb="3" borderBottom="1px solid" borderColor="border.light">
              <HStack gap="1">
                <Icon as={BiWorld} color="brand.primary" size="md"/>
                <Heading fontSize={{base: "md", lg: "lg"}} fontWeight="bold">Regional Distribution</Heading>
              </HStack>
              
                <Text fontSize="xs" color="text.muted" fontWeight="bold">3 Global Zones</Text>
              
            </HStack>

            <VStack w="full" align="start" mt="6" gap="4">
              {regionalDistribution.map(zone => (
                <Flex key={zone.id} direction="column" w="inherit" gap="1.5">
                  {/* Header */}
                  <HStack justify="space-between">
                    <HStack gap="1" align="center">
                      <Span boxSize="2" bg="success.default" borderRadius="full" />
                      <Text fontSize="xs" fontWeight="normal" color="text.muted"> <Span fontWeight="semibold" color="text.primary">{zone.region}</Span> ({zone.location}) </Text>
                    </HStack>

                    <HStack gap="2">
                      <Text fontSize="xs" fontWeight="semibold"> {zone.nodes} nodes </Text>
                      <Text fontWeight="medium" fontSize="xs" color="text.muted"> ({zone.percent}%) </Text>
                    </HStack>
                  </HStack>

                  {/*   Body */}
                  <Flex h="1.5" borderRadius="xl" bg="chart.grid">
                    <Span h="inherit" borderRadius="inherit" {...zone.style} />
                  </Flex>

                  {/* footer */}
                  <HStack justify="space-between">
                    <Text fontSize="xs" fontWeight="semibold" color="text.muted">Avg Latency: {zone.avgLatency}ms</Text>

                    <HStack color="success.default" fontWeight="semibold" gap="1">
                      <Icon as={LuCircleCheck} size="xs"  />
                      <Text fontSize="xs"> 
                        Healthy
                        <Icon as={LuDot} size="lg" />
                        0 alarms 
                      </Text>
                    </HStack>
                  </HStack>
                </Flex>
              ))}
            </VStack>
          </Box>

          <HStack mt="10" pt='6' borderTop="1px solid" borderColor="border.light" w="full" justify="space-between">
            <HStack gap="1" fontWeight="medium" color="text.muted" justu>
              <Icon as={LuRefreshCcw} size="xs" />
              <Text fontSize="xs">Global WAN Sync: Synchronized</Text>
            </HStack>

            <Link href="/" color="brand.primary" fontSize="xs" fontWeight="bold" fontFamily="heading" letterSpacing="wide" textDecor="none" _hover={{color: "brand.secondary"}} gap="0.5">
              Cluster Map <Icon as={LuArrowRight}  />
            </Link>
          </HStack>
        </Flex>

        {/* Administrative Audit feed */}
        <Flex flex="1" align="start" bg="bg.surface" borderRadius="lg" direction="column" p="4" boxShadow="0 1px 8px rgba(0, 0, 0, 0.04)">
          <Stack direction={{smDown: "column"}} justify="space-between" w="full" pb="3" borderBottom="1px solid" borderColor="border.light" >
            <HStack gap="1" whiteSpace="nowrap">
              <Icon as={BiShieldQuarter} size="lg" color="brand.primary" />
              <Heading fontSize={{base: "md", lg: "lg"}} fontWeight="bold">Administrative Audit Feed</Heading>
            </HStack>
            
            <Link href="/" fontSize="xs" color="brand.primary" fontWeight="semibold" textDecor="none" _hover={{color: "brand.secondary"}} gap="0.5" alignSelf={{smDown: "end"}}>View All Logs <Icon as={LuArrowUpRight}  /></Link>
          </Stack>

          <VStack w="full" align="start" mt="6" gap="4" >
            <Table.Root >
              <Table.Header fontFamily="heading" >
                <Table.Row bg="transparent" fontWeight="bold">
                  <Table.ColumnHeader fontWeight="bold">OPERATOR</Table.ColumnHeader>
                  <Table.ColumnHeader fontWeight="bold">ACTION EVENT</Table.ColumnHeader>
                  <Table.ColumnHeader fontWeight="bold">ENTITY TARGET</Table.ColumnHeader>
                  <Table.ColumnHeader fontWeight="bold" textAlign="end">STATUS</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>

              <Table.Body>
                {auditField.map(field => (
                  <Table.Row key={field.id} bg="transparent" >
                    <Table.Cell> 
                      <Box>
                        <Text fontWeight="semibold">{field.name}</Text>
                        <Span fontSize="xs" fontWeight="medium" color="text.muted"> {field.email} </Span>
                      </Box>
                    </Table.Cell>

                    <Table.Cell fontWeight="medium" fontSize={{base: "xs", md: "sm"}}> {field.event} </Table.Cell>
                    <Table.Cell> <Badge bg="bg.subtles" color="text.primary" fontWeight="medium">{field.target}</Badge> </Table.Cell>
                    <Table.Cell textAlign="end"> <Badge {...field.style} px="2">{field.status}</Badge> </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </VStack>

          <HStack mt="10" pt='6' borderTop="1px solid" borderColor="border.light" w="full" justify="space-between">
            <HStack gap="1" fontWeight="medium" color="text.muted" justu>
              <Icon as={LuFingerprint} size="xs" color="brand.primary" />
              <Text fontSize="xs">Immutable Ledger: SHA-256 verified</Text>
            </HStack>

            <Text color="text.muted" fontSize="xs" fontWeight="medium">
              Last event logged: 2 mins ago
            </Text>
          </HStack>
        </Flex> 
      </Flex>
    </Flex>
  )
};

export default Overview;

const TagContainer = ({children, ...props}) => {
  return (
    <HStack
      bg="success.light"
      color="success.dark" borderRadius="sm"
      fontWeight="semibold"
      px="2.5" py="0.5" whiteSpace="nowrap"
      {...props}
    >
        {children}
    </HStack>
  )
};