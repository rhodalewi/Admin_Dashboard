import { Badge, Box, Button, Card, Flex, Heading, HStack, Icon, SimpleGrid, Span, Stack, Table, Text, VStack } from "@chakra-ui/react"
import { LuBadgeCheck, LuCalendarSync, LuCirclePlus, LuCreditCard, LuDownload, LuMailCheck, LuPlus } from "react-icons/lu";
import { MdBusiness, MdOutlinePictureAsPdf, MdOutlineRocketLaunch, MdOutlineSupportAgent, MdPayment } from "react-icons/md";
import { MetricNetworkChart } from "../components/AreaCharts";
import {billingTable, infraCards, metricsCard} from "../data";

const Billing = () => {
  return (
    <Flex direction="column" gap="6">
      {/* Header */}
      <Stack flexDirection={{base: "column", md: "row"}} justify="space-between" >
        <Box>
          <Text fontWeight="semibold" fontSize="2xs" color="text.subtle" lineHeight="short">
            <Span color="chart.accent">CORPORATE ACCOUNT</Span>  / <Span>Org ID: AUR-CORP-9882</Span>
          </Text>

          <Heading my="1" lineHeight="shorter" fontSize={{base: "lg", lg: "2xl"}}>Billing & Subscription Management</Heading>
          <Text fontWeight="normal" fontSize={{base: "xs", xl: "sm"}} color="text.subtle">Monitor enterprise quotas, manage multi-region compute contracts, and review ledger reconciliations.</Text>
        </Box>

        <Flex gap="2" direction={{base: "column", sm: "row", md: "column", xl: "row"}} alignSelf="self-end" alignItems="start">
          <HStack bg="bg.surface" p="2" gap="1.5" rounded="sm">
            <Icon as={MdPayment}/>
            <Text fontSize="xs" whiteSpace="nowrap">Manage Payment Methods</Text>
          </HStack>
          <HStack bg="brand.secondary" color="bg.surface" p="2" rounded="sm" gap="1.5">
            <Icon as={LuDownload}/>
            <Text fontSize="xs">Download Invoices</Text>
          </HStack>
        </Flex>
      </Stack>

      {/* Plans */}
      <SimpleGrid columns={{ base: 1, xl: 2 }} gap="4" templateColumns={{ xl: "minmax(0, 2fr) minmax(460px, 0.9fr)" }}>
        <Box bg="bg.surface"  borderRadius="lg" shadow="xs"  overflow="hidden">
          <VStack p="6" pos="relative" align="stretch" gap="4">
            <Span w="3xs" h="3xs" bg="#00A2E6" display="block" borderRadius="full" filter="blur(80px)" opacity="0.1" pos="absolute" right="-2" top="-16" zIndex={0} />

            <HStack justify="space-between">
              <Box>
                <Span fontSize="2xs" fontWeight="semibold" color="brand.secondary">Active Plan</Span>
                <Heading fontSize={{base: "lg", lg: "xl"}} fontWeight="semibold" lineHeight="short">Enterprise Custom Plan</Heading>
              </Box>
              <Badge bg="success.soft" color="success.default" textTransform="uppercase" fontSize="2xs" fontWeight="semibold" gap="1.5" borderRadius="xl" px="2" py="1" hideBelow="sm">
                <Span w="1.5" h="1.5" bg='success.default' borderRadius="lg" />
                Active Contract
              </Badge>
            </HStack>

            <HStack  align="flex-end">
              <Heading fontSize={{base: "2xl", lg: "3xl"}}>$14,500</Heading>
              <Text fontSize={{base: "xs", lg: "sm"}} color="text.muted">/ month (billed annually)</Text>
            </HStack>

            <Stack gap={{smDown: "1.5", sm: "3"}} justify="space-between" direction={{smDown: "column"}}>
              <Box bg="bg.subtles" p="3" rounded="sm" flex="1">
                <Text fontSize="2xs" textTransform="uppercase" letterSpacing="wide" color="text.muted" fontWeight="semibold"> Upcoming Renewal</Text>
                <Heading my="1" fontSize="sm" lineHeight="short"> <Icon color="chart.accent" as={LuCalendarSync} mr="1" /> November 1, 2025</Heading>
                <Text fontSize="2xs" color="text.muted">Auto-renews at standard contract rates</Text>
              </Box>

              <Box bg="bg.subtles" p="3" rounded="sm" flex="1">
                <Text fontSize="2xs" letterSpacing="wide" color="text.muted" fontWeight="semibold"> PRIMARY PAYMENT SOURCE </Text>

                <HStack justify="space-between" gap="1.5">
                  <Heading my="1" fontSize="sm" lineHeight="short"> <Icon color="chart.accent" as={LuCreditCard} mr="1" />Visa ending in 4288</Heading>

                  <Text color="success.default" fontSize="2xs" fontWeight="semibold">Verified</Text>
                </HStack>
                
                <Text fontSize="2xs" color="text.muted">Expires 08/28 • Backup configured</Text>
              </Box>
            </Stack>
          </VStack>

          <HStack justify="space-between" fontWeight="semibold" px="8" py="4" bg="bg.subtles">
            <Text fontSize="xs" color="brand.secondary" cursor="pointer" _hover={{opacity: "0.8"}} transition="opacity 0.4s ease">Explore Plan Tier Comparison & SLA Matrix &rarr;</Text>
            <Text fontSize="2xs"  color="text.muted" hideBelow="sm">Contract Reference: Aura-L3-Global-77</Text>
          </HStack>
        </Box>

        <Box bg="bg.surface" p="6" borderRadius="lg" shadow="xs"  overflow="hidden">
          <VStack align="stretch" gap="4" mb="6">
            <HStack justify="space-between">
              <Heading fontSize={{base: "sm", md: "md"}} fontWeight="semibold" lineHeight="short">Monthly Spend Projection</Heading>
          
              <Badge bg="brand.primaryLight" color="text.secondary" fontSize="2xs" fontWeight="bold">Day 19 / 30</Badge>
            </HStack>

            <HStack justify="space-between">
              <Box>
                <Text fontSize="2xs" fontWeight="bold" color="text.muted">ACCRUED USAGE TO DATE</Text>
                <Heading fontSize={{base: "lg", lg: "xl"}}>$11,842.10</Heading>
              </Box>
              <Box>
                <Text fontSize="2xs" fontWeight="bold" color="text.muted">ESTIMATED FINAL BILL</Text>
                <Heading fontSize={{base: "lg", lg: "xl"}} color="chart.accent">$14,500.00</Heading>
              </Box>
            </HStack>

            <Box bg="bg.subtles" borderRadius="sm" p="3">
              <HStack justify="space-between" mb="4">
                <Text fontSize="2xs" fontWeight="bold" color="text.muted">Daily Burn Velocity</Text>
                <Text fontSize="2xs" fontWeight="bold" color="success.default">Within Expected Variance</Text>
              </HStack>

              {metricsCard.map(metric =>(
                metric.type === "network" && <MetricNetworkChart key={metric.id} metric={metric} />
              ))}
            </Box>
          </VStack>

          <HStack justify="space-between" fontWeight="semibold" >
            <Text fontSize="2xs" color="text.muted" >Cycle zero-reset: Oct 31, 23:59 UTC</Text>
            <Text fontSize="2xs" color="chart.accent" cursor="pointer" _hover={{opacity: "0.8"}} transition="opacity 0.4s ease">View Consumption Logs</Text>
          </HStack>
        </Box>
      </SimpleGrid>

      {/* Cards */}
      <SimpleGrid gap="3" columns={{base: 1, md: 3}}>
        {infraCards.map((card, index) => (
          <Card.Root key={card.id} bg="bg.surface"  borderRadius="lg" shadow="xs">
            <Card.Body p="5" flexDirection="column" gap="2">
              <HStack justify="space-between">
                <HStack align="center" gap="1">
                  <Icon as={card.icon} color={card.color} />
                  <Text fontSize="2xs" lineHeight="shorter">{card.name}</Text>
                </HStack>

                <Badge fontSize="2xs" fontWeight="bold" bg="bg.muted" color={card.color}>{card.percentUsed} USED</Badge>
              </HStack>

              <VStack align="stretch">
                <HStack justify="space-between" align="flex-end">
                  <Heading > {card.figure} </Heading>
                  <Text fontSize="2xs" fontWeight="bold" color="text.muted"> of {card.outOf} </Text>
                </HStack>
                <Box h="1.5" borderRadius="xl" bg="bg.subtles">
                  <Box h="inherit" bg={card.color} borderRadius="xl" w={card.percentUsed} />
                </Box>
              </VStack>
            </Card.Body>

            <Card.Footer p="5" display="flex" justifyContent="space-between">
              <HStack>
                <Box h="1.5" w="1.5" borderRadius="full" display="block" bg={card.color} />
                <Text fontSize="2xs" fontWeight="bold" color="text.muted"> {card.remaining} remaining </Text>
              </HStack>

              <Text fontSize="2xs" fontWeight="bold" color={index === infraCards.length - 1 ? "success.default" : "text.secondary"}> {card.type} </Text>
            </Card.Footer>
          </Card.Root>
        ))}
      </SimpleGrid>

      {/* Enhancements */}
      <Flex bg="bg.surface" p={{base: "5", md: "8"}} rounded="lg" shadow="xs" direction={{base: "column", lg: "row"}} align={{base: "end", lg: "center"}}   gap="4">
        <Stack direction={{base: "column", sm: "row"}} align="start" gap="3">
          <Box p="2" borderRadius="sm" bg="bg.hover" ><Icon as={MdOutlineRocketLaunch} size="md" color="brand.primary" /> </Box>
          <Box>
            <Text fontSize="2xs" fontWeight="bold" color="chart.accent">ENTERPRISE SCALE ENHANCEMENTS</Text>
            <Heading fontSize={{base: "lg", md: "xl"}} my="0.5">Accelerate Throughput with Dedicated Add-Ons</Heading>
            <Text fontSize={{base: "xs", lg: "sm"}} width={{base: "full", md: "4/5"}} color="text.subtle">Add dedicated 8x NVIDIA H100 GPU clusters with sub-millisecondinterconnects or upgrade to a guaranteed 99.999% uptime SLA with direct 24/7 SRE bridge access.</Text>
          </Box>
        </Stack>

        <Flex gap="2" direction={{base: "column", sm: "row", lg: "column", xl: "row"}} align="start">
          <Button whiteSpace="nowrap" size="2xs" px="3" py="4" bg="bg.subtles" color="text.primary">
            <Icon as={LuCirclePlus} />
            Add Dedicated AI GPU Cluster
          </Button>

          <Badge px="3" py="2" whiteSpace="nowrap" bg="brand.primary" color="bg.surface"> <Icon as={MdOutlineSupportAgent} /> 24/7 SLA Support</Badge>
        </Flex>
      </Flex>

      {/* History, Tax & Dispatch */}
      <SimpleGrid columns={{ base: 1, xl: 2 }} templateColumns={{ xl: "minmax(0, 2fr) minmax(400px, 0.9fr)" }} gap="5" alignItems="start">
        {/* History */}
        <Box bg="bg.surface" rounded="lg" shadow="xs" minW="0">
          <Stack justify="space-between" p="5" direction={{base: "column", sm: "row"}} align={{base: "end", sm: "center"}}>
            <Box>
              <Heading fontSize="md">Billing History & Official Receipts</Heading>
              <Text fontSize="xs" color="text.muted">Audited invoices generated and settled via automated ACH / Wire transfer</Text>
            </Box>
            <HStack gap="1" bg="bg.subtles" p="1" borderRadius="sm">
              <Span cursor="pointer" fontSize={{base: "2xs", sm: "xs"}} px="3" py="1"  bg="bg.surface" borderRadius="xs">2026</Span>
              <Span fontSize={{base: "2xs", sm: "xs"}} px="3" py="1" color="text.subtle">2025</Span>
            </HStack>
          </Stack>

          <Table.ScrollArea borderWidth="1px">
            <Table.Root variant="outline">
              <Table.Header>
                <Table.Row textTransform="uppercase" bg="bg.subtles" fontSize="2xs">
                  <Table.ColumnHeader color="text.muted" fontWeight="semibold"> Invoice ID </Table.ColumnHeader>
                  <Table.ColumnHeader color="text.muted" fontWeight="semibold"> Billing Period </Table.ColumnHeader>
                  <Table.ColumnHeader color="text.muted" fontWeight="semibold"> Amount </Table.ColumnHeader>
                  <Table.ColumnHeader color="text.muted" fontWeight="semibold"> Status </Table.ColumnHeader>
                  <Table.ColumnHeader color="text.muted" fontWeight="semibold" textAlign="end"> Download </Table.ColumnHeader>
                </Table.Row>
              </Table.Header>

              <Table.Body >
                {billingTable.map((data, ind) => (
                  <Table.Row key={data.id}>
                    <Table.Cell color="brand.secondary" fontSize={{base: "2xs", md: "xs"}} textWrap="wrap"> {data.id} </Table.Cell>
                    <Table.Cell color="text.muted" fontSize= "xs" textWrap="wrap" w="48"> {data.period} </Table.Cell>
                    <Table.Cell fontSize="xs" fontWeight="medium"> {data.amount} </Table.Cell>
                    <Table.Cell textTransform="uppercase"> 
                      <Badge 
                        gap="1" rounded="sm" px="1.5" py="0.5" 
                        bg={ind === billingTable.length - 1 ? "brand.primaryLight" : "success.soft"} 
                        color={ind === billingTable.length - 1 ? "chart.accent" : "success.default"} 
                        fontSize="2xs" fontWeight="semibold"
                      >
                        <Span w= "1.5" h= "1.5" rounded="full" display= "block" bg={ind === billingTable.length - 1 ? "chart.accent" : "success.default"} />
                        {data.status}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell textAlign="end"> <Icon as={MdOutlinePictureAsPdf} size={{base: "sm", md: "md"}} color="text.subtle" /> </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>
        </Box>

        {/* Tax  & Dispatch*/}
        <Stack gap="3" direction={{base: "row", xl: "column"}} flexWrap="wrap">
          {/* Tax */}
          <Box bg="bg.surface" p="5" flex="1">
            <HStack align="center" justify="space-between">
              <HStack gap="1">
                <Icon as={MdBusiness} color="chart.accent" />
                <Heading fontSize="md">Entity & Tax</Heading>
              </HStack>
              <Button  size="2xs" variant="ghost" fontWeight="bold" color="brand.secondary">Edit</Button>
            </HStack>

            <Box my="3">
              <Text fontSize="2xs" fontWeight="semibold" color="text.subtle">CORPORATE BILLING ADDRESS</Text>
              <Heading fontSize="sm" lineHeight="moderate">Aura Systems Technologies Inc. <br /> 548 Market Street, Suite 94002 <br /> San Francisco, CA 94104, USA</Heading>
            </Box>

            <Box>
              <Text fontSize="2xs" fontWeight="semibold" color="text.subtle">TAX REGISTRATION / VAT ID</Text> 
              <HStack justify="space-between" bg="bg.subtles" p="2" borderRadius="sm" mt="1">
                <Heading fontWeight="bold" fontSize="xs">US-EIN: 84-2938102</Heading>
                <Icon as={LuBadgeCheck} color="success.default"/>
              </HStack>
            </Box>
          </Box>

          {/* Dispatch */}
          <Box bg="bg.surface" p="5" flex="1">
            <HStack align="center" justify="space-between">
              <HStack gap="1">
                <Icon as={LuMailCheck} color="brand.secondary" />
                <Heading fontSize="md">Billing Dispatch</Heading>
              </HStack>
              <Button  size="2xs" variant="ghost" fontWeight="bold" color="brand.secondary"> <LuPlus /> </Button>
            </HStack>

            <HStack my="3" justify="space-between" bg="bg.subtles" p="3" rounded="sm">
              <Box>
                <Heading fontSize="sm" lineHeight="moderate">Finance & AP Team</Heading>
                <Text fontSize="2xs" color="text.muted">ap-ledger@aurasystems.internal</Text>
              </Box>

              <Badge color="brand.secondary" bg="brand.primary/15" size="xs" fontWeight="bold" px="2.5" py="1.5">Primary</Badge>
            </HStack>

            <HStack justify="space-between" bg="bg.subtles" p="3" rounded="sm">
              <Box>
                <Heading fontSize="sm" lineHeight="moderate">Elena Vance</Heading>
                <Text fontSize="2xs" color="text.muted">e.vance@aurasystems.internal</Text>
              </Box>

              <Badge color="text.secondary" bg="brand.primaryLight" size="xs" fontWeight="bold" px="2.5" py="1.5">Admin CC</Badge>
            </HStack>
          </Box>
        </Stack>
      </SimpleGrid>
    </Flex>
  )
};

export default Billing;