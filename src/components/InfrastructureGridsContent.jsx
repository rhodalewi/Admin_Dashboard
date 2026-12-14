import { Badge, Box, Button, Card, Flex, Heading, HStack, Icon, IconButton, SimpleGrid, Span, Stack, Table, Text, VStack } from '@chakra-ui/react';
import { LuBellRing, LuCircle, LuRefreshCcw, LuShield,  } from 'react-icons/lu';
import { metricTable, liveStreamData, latencyData } from '../data';



const InfrastructureGridsContent = () => {
    const tableHeader = ["Cluster Identifier", "Region / Engine", "Nodes / Units", "CPU / Mem Gauges"];

  return (
    <Flex direction={{base: "column", xl: "row"}} alignItems="start" gap="6">
        {/* content 1 */}
        <Box w="full" minH="0">
            <Flex direction={{base: "column", md: "row"}} gap="1.5" justify="space-between">
                <HStack gap="2">
                    <Heading fontSize={{base: "md", sm: "lg", lg: "xl"}} whiteSpace="nowrap">Cluster & Node Topology</Heading>
                    <Badge bg="bg.surface" color="text.secondary" fontSize="2xs" fontWeight="semibold" px="2" py="0.5">3 Active Clusters</Badge>
                </HStack>

                <SimpleGrid gap="1" templateColumns="repeat(1, 1fr) auto" justifyContent="flex-end" alignItems="center">
                    <HStack bg="bg.hover" p="0.5" borderRadius="lg" w="fit" flex="0" justifySelf="self-end">
                        <Text bg="bg.surface" px="3" py="1" fontSize="xs" fontWeight="semibold" borderRadius="sm" whiteSpace="nowrap">All Regions</Text>
                        <Text px="3" py="1" fontSize="xs" fontWeight="semibold" color="text.muted">Production</Text>
                        <Text px="3" py="1" fontSize="xs" fontWeight="semibold" color="text.muted">Elevated</Text>
                    </HStack>

                    <IconButton size="2xs" bg="bg.hover" color="text.muted" borderRadius="sm" w="fit" flex="0">< LuRefreshCcw /></IconButton>
                </SimpleGrid>
            </Flex>

            <Table.ScrollArea my="3" borderWidth="1px">
                <Table.Root variant="none" size="sm">
                    <Table.Header bg="bg.subtles">
                        <Table.Row color="text.subtle">
                            {tableHeader.map((header, index) => (
                                <Table.ColumnHeader key={index} color="text.muted" textTransform="uppercase" fontSize="2xs" px="3" py="4.5"> {header} </Table.ColumnHeader>
                            ))}
                        </Table.Row>
                    </Table.Header>

                    <Table.Body bg="bg.surface">
                        {metricTable.map((row, index) => (
                            <Table.Row key={row.id}>
                                <Table.Cell>
                                    <HStack gap="4">
                                        <Text fontSize="xs" fontWeight="semibold" textWrap="wrap" w="24"> {row.regionProduction} </Text>
                                        <Badge colorPalette={row.badgeColor} fontSize="2xs" rounded="xs" textTransform="uppercase"> {row.status} </Badge>
                                    </HStack>

                                    <Span color="text.muted" fontSize="2xs" fontWeight="medium" >VPC-ID: {row.VPCId} </Span>
                                </Table.Cell>

                                <Table.Cell textWrap="wrap">
                                    <Text fontSize="xs" w="20" fontWeight="medium" lineHeight="short"> {row.region} </Text>
                                    <Span color="text.muted" fontSize="2xs" lineHeight="shorter"> {row.engine} </Span>
                                </Table.Cell>

                                <Table.Cell textWrap="wrap"  w="20">
                                    <Text fontSize="xs" fontWeight="medium"> {row.nodes} </Text>
                                    <Span fontSize="2xs" fontWeight="semibold" lineHeight="shorter" color={index === metricTable.length - 1 ? "chart.accent" : "success.default"}> {row.unit} </Span>
                                </Table.Cell>

                                <Table.Cell>
                                    <HStack gap="6"> 
                                        <VStack gap="1.5">
                                            <HStack justify="space-between" fontWeight="semibold" gap="1.5">
                                                <Text fontSize="2xs" color="text.muted">CPU {row.CPUPercent} </Text>
                                                <Text fontSize="2xs" color="text.secondary">Mem {row.memory} </Text>
                                            </HStack>

                                            <Box w="full" h="1.5" borderRadius="xl" bg="chart.grid">
                                                <Span bg={row.memColor} display="block" w={row.CPUPercent} h="inherit" borderLeftRadius="xl" />
                                            </Box>
                                        </VStack>

                                        <HStack fontWeight="semibold">
                                            <Button size="2xs" fontSize="2xs" bg="bg.hover" color="text.primary"> Drain</Button>
                                            <Button size="2xs" fontSize="2xs" bg="brand.primary"> Scale</Button>
                                        </HStack>
                                    </HStack>
                                </Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table.Root>
            </Table.ScrollArea>

            <Stack gap="3" direction={{base: "column", sm: "row"}} w="full">
                <HStack p="3" bg="bg.surface" justify="space-between" borderRadius="lg" flex="1"> 
                    <HStack gap="2">
                        <Icon as={LuBellRing} color="brand.primary" />

                        <Box>
                            <Heading fontSize="sm" >Alert Policies</Heading>
                            <Text fontSize="2xs">24 PagerDuty webhooks active</Text>
                        </Box>
                    </HStack>

                    <Badge px="2.5" py="2" fontSize="2xs" cursor="pointer" fontWeight="semibold" bg="bg.muted">Configure Alerts</Badge>
                </HStack>

                <HStack p="3" justify="space-between" borderRadius="lg" bg="bg.surface" flex="1">
                    <HStack gap="2">
                        <Icon as={LuShield} color="success.default" />

                        <Box>
                            <Heading fontSize="sm">eBPF Security Guard</Heading>
                            <Text fontSize="2xs">Enforcing zero-trust network policies</Text>
                        </Box>
                    </HStack>

                    <Badge px="2.5" py="2" fontSize="2xs" cursor="pointer" fontWeight="semibold" bg="success.soft" color="success.default">Active</Badge>
                </HStack>
            </Stack>
        </Box>

        {/* Content 2 */}
        <Box>
            <HStack mb="3">
                <Icon as={LuCircle} size="xs" bg="error.default" borderRadius="full" />
                <Heading fontSize="lg" fontWeight="semibold">Live Incident Stream</Heading>
            </HStack>

            <VStack>
                <SimpleGrid columns={{base: 1, sm: 2, xl: 1}} gap="2">
                    {liveStreamData.map(data => (
                        <Card.Root key={data.id} w="full" bg="bg.subtles" >
                                <Card.Body p="3" gap="0.5">
                                    <HStack justify="space-between" >
                                        <Badge colorPalette={data.badgeColor} variant="subtle" fontSize="2xs" fontWeight="bold">{data.status}</Badge>
                                        <Text fontSize="2xs" fontWeight="bold"> {data.time} ago</Text>
                                    </HStack>

                                    <Heading fontSize="sm" lineHeight="moderate"> {data.title} </Heading>
                                    <Text fontSize="xs" color="text.muted"> {data.description} </Text>

                                    <HStack pt="2.5" justify="space-between">
                                        <Text fontWeight="semibold" fontSize="2xs" color="text.subtle"> {data.version} </Text>

                                        <Text fontSize="2xs" fontWeight="semibold" color={data.badgeColor}> {data.action} </Text>
                                    </HStack>
                                </Card.Body>
                        </Card.Root>
                    ))}
                </SimpleGrid>

                <Box p="4" bg="bg.subtles" w="full" borderRadius="lg">
                    <HStack justify="space-between" w="inherit">
                        <Heading fontSize="sm" fontWeight="bold">Edge Regional Latency</Heading>
                        <Text fontSize="xs" fontWeight="medium" color="success.default">100% Mesh</Text>
                    </HStack>

                    <Box>
                        {latencyData.map(data => (
                            <VStack key={data.id} gap="1.5" mb="1.5">
                                <HStack justify="space-between" w="full" fontWeight="semibold">
                                    <Text fontSize="2xs" color="text.secondary"> {data.text} </Text>
                                    <Span fontSize="2xs"> {data.time} </Span>
                                </HStack>

                                <Box w="full" h="1.5" bg="bg.hover" borderRadius="xl">
                                    <Span display="block" borderLeftRadius="xl" h="inherit" bg={data.color} w={data.width} />
                                </Box>
                            </VStack>
                        ))}
                    </Box>
                
                </Box>
            </VStack>
        </Box>
    </Flex>
  )
};

export default InfrastructureGridsContent;