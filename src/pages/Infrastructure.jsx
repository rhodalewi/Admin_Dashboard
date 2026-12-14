import { Badge, Box, Button, Card, Flex, Heading, HStack, Icon, SimpleGrid, Span, Stack, Text, VStack } from '@chakra-ui/react';
import { LuCirclePlay, LuCirclePlus, LuDot } from 'react-icons/lu';
import { metricsCard } from '../data';
import {  MetricBarChart, MetricLineChart, MetricNetworkChart, MetricProgressChart } from '../components/AreaCharts';
import InfrastructureGridsContent from '../components/InfrastructureGridsContent';

const Infrastructure = () => {
  return (
    <Flex flexDir="column" gap="6">
        {/* Header */}
        <Stack flexDirection={{base:"column", lg: "row"}} bg="bg.surface" p="5" borderRadius="lg" boxShadow="0 1px 8px rgba(0, 0, 0, 0.05)" gap={{base: "4", lg:"20"}}>
            <VStack gap="1" align="start">
                <HStack fontWeight="semibold" justify="space-between" w="full">
                    <HStack gap="2" wrap="wrap">
                        <Badge textTransform="uppercase" variant="surface" colorPalette="green" borderRadius="xl" px="2.5" fontSize="2xs">
                            <Span p="1" bg="success.default" borderRadius="full" />
                            Grid System Status
                        </Badge>

                        <Text fontSize="2xs" color="text.muted" whiteSpace="nowrap">EPOCH_ID: 9402.04</Text>
                    </HStack>

                    <HStack gap="1" display={{base:"none", sm: "flex", lg: "none"}}>
                        <Button type='button' size={{base: "xs", md: "sm"}} fontSize='xs' gap="1" borderRadius="lg" bg="bg.subtles" color="text.primary">
                             <Icon as={LuCirclePlay}  />
                            Run Diagnostics
                        </Button>

                        <Button type='button' gap="1" size={{base: "xs", md: "sm"}} fontSize="xs" borderRadius="lg" bg="brand.primary" color="white">
                            <Icon as={LuCirclePlus}  />
                            Deploy Cluster
                        </Button>
                    </HStack>
                </HStack>

                <Heading fontSize={{base: "lg", lg: "2xl"}} lg={{mt:"1"}}>All Systems Operational</Heading>
                <Text display={{sm: "none", lg: "block"}} color="success.default" fontWeight="medium" fontSize='xs'>99.98% Uptime in last 90 days</Text>
                <Span display={{base: "none", lg: "block"}} fontSize="xs" color="text.secondary"  >Global telemetry synchronized across 8 distributed cloud regions and 1,420 physical host nodes.</Span>

                <HStack whiteSpace="nowrap" gap="1" fontSize="xs" fontWeight="semibold" display={{base:"none", sm: "flex", lg: "none"}}>
                    <Text>99.98% <Span fontWeight="normal" color="text.muted">uptime (90d)</Span></Text>
                    <Icon as={LuDot} size="md"  />
                    <Text>38ms <Span fontWeight="normal" color="text.muted">Global Latency (p99)</Span></Text>
                    <Icon as={LuDot} size="md" />
                    <Text>4.2M <Span fontWeight="normal" color="text.muted">req/s Throughput</Span></Text>
                </HStack>
            </VStack>
            
            <VStack gap="3.5" align={{base: "center", lg: "start"}}  display={{base: "flex", sm:"none", lg: "flex"}} alignSelf="self-end" w="full">
                <HStack gap="6" bg="bg.subtles" px="4" py="2" rounded="lg">
                    <Box>
                        <Text textTransform="uppercase" fontSize="2xs" color="text.muted" fontWeight="semibold">Global Latency</Text>
                        <Heading fontSize="md" whiteSpace="nowrap">38ms <Span fontSize="2xs" color="success.default">p99</Span></Heading>
                    </Box>
                    <Box>
                        <Text fontSize="2xs" color="text.muted" fontWeight="semibold">THROUGHPUT</Text>
                        <Heading fontSize="md" whiteSpace="nowrap">4.2M  <Span fontSize="2xs" color="text.muted">req/s</Span></Heading>
                    </Box>
                </HStack>

                <HStack gap="1" flexDirection={{base: "row-reverse", lg: "row"}}>
                    <Button type='button' size={{base: "xs", md: "sm"}} fontSize='xs' gap="1" borderRadius="lg" bg="bg.subtles" color="text.primary">
                        <Icon as={LuCirclePlay} />
                        Run Diagnostics
                    </Button>
                    <Button type='button' gap="1" size={{base: "xs", md: "sm"}} fontSize="xs" borderRadius="lg" bg="brand.primary" color="white">
                        <Icon as={LuCirclePlus} />
                        Deploy Cluster
                    </Button>
                </HStack>
            </VStack>
        </Stack>

        {/* Card */}
        <SimpleGrid columns={{base: 1, sm: 2, xl: "4"}} gap="3">
            {metricsCard.map(metric => {
                return (
                    <Card.Root key={metric.id} borderRadius="lg" bg="bg.surface" gap="2" p="3">
                        <Card.Header p="0">
                            <HStack justify="space-between" align="center">
                                <Text color="text.muted" fontWeight="medium" fontSize="2xs" whiteSpace="nowrap"> {metric.title} </Text>
                                <Badge px="" py="0.5" borderRadius="xs" fontSize="2xs" fontWeight="semibold" colorPalette={metric.badgeColor ? metric.badgeColor : "green"} variant="surface"> {metric.badge} </Badge>
                            </HStack>
                        </Card.Header>

                        <Card.Body p="0" flex="1" gap="4">
                            <HStack justify="space-between" align="end">
                                <Heading fontSize="xl" lineHeight={{base: "short", lg: "shorter"}} fontWeight="bold" color="text.primary"> {metric.value} </Heading>
                                
                                <Span fontSize="2xs" color="text.muted"> {metric.subtitle} </Span>
                            </HStack>
                            <ChartCards metric={metric} />
                        </Card.Body>

                        <Card.Footer p="0" rounded="xs" bg="bg.subtles" px="2" py="1">
                            <HStack justify="space-between" w="full">
                                {metric.footer.map((item) => (
                                    <Text key={item} color="text.muted" fontWeight="medium" fontSize="2xs" whiteSpace="nowrap">
                                        {item}
                                    </Text>
                                ))}
                            </HStack>
                        </Card.Footer>
                    </Card.Root>
                );
            })}
        </SimpleGrid>

        <InfrastructureGridsContent />
    </Flex>
  )
};

export default Infrastructure;

const chartComponents = {
  line: MetricLineChart,
  progress: MetricProgressChart,
  network: MetricNetworkChart,
  bar: MetricBarChart,
};

//Card Charts
function ChartCards({metric}) {
    const ChartComponent = chartComponents[metric.type];

    if(!ChartComponent) {
        return null;
    }

    return <ChartComponent metric={metric} />
};
