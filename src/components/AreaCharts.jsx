import { Box, Button, Flex, Heading, HStack, Span, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { Area, Bar, BarChart, CartesianGrid, ComposedChart, LineChart, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";
import { chartData } from "../data";

const ranges = ["24h", "7d", "30d", "90d", "YTD"];

function CustomiseTooltip({active, payload, label}) {
  if(!active || !payload?.length) return null;

  const point = payload[0].payload;

 return (
   <Box
      bg="bg.surface" color="text.muted" borderRadius="md" shadow="lg" p="3" border="1px solid" borderColor= "border.light"
    >
      <Text mb="1.5" fontSize="xs" fontWeight="medium" pb="1" borderBottom="1px solid" borderColor="border.light"> {label}, 18:00 UTC </Text>

      <HStack align="center" gap="1.5" mb="2">
        <Span boxSize="2" bg="brand.primary" borderRadius="full" />
        <Text fontSize="xs">Throughput: <Span fontWeight="semibold">{point?.throughput}M RPC/s</Span></Text>
      </HStack>

      <HStack align="center" gap="1.5">
        <Span boxSize="2" bg="chart.accent" borderRadius="full" />
        <Text fontSize="xs">Run Meter: <Span fontWeight="semibold">${point?.revenue}k/hr</Span></Text>
      </HStack>
    </Box>
  )  
};

const AreaCharts = () => {
  const [range, setRange] = useState("30d");
  const [selectedDate, setSelectedDate] = useState("Oct 24");

  return (
    <Box 
      bg="bg.surface" border="1px solid" borderColor="border.light" borderRadius="lg" p={{base: 3, md: 6}} w="100%" overflow="hidden"
    >
      {/* header */}
      <Flex justify="space-between" align={{base: "start", md: "center"}} gap="4" direction={{base: "column", lg: "row"}} mb="6">
        <Box>
          <Heading fontSize={{base: "md", md: "lg"}} lineHeight="tall" fontWeight="semibold">Ingestion Throughput & Revenue Trajectory</Heading>
          <Text fontSize="xs" color="text.muted">Aggregated cluster RPC load mapped against dynamic metering tiers</Text>
        </Box>

        <Flex
          bg="bg.subtles" color="text.muted" py="1" borderRadius="md"
        >
          {ranges.map(item => (
            <Button
              key={item}
              size="xs" variant="ghost" h="6"
              bg={range === item ? "bg.surface" : "inherit"}
              color={range === item ? "brand.primary" : "inherit"}
              onClick={() => setRange(item)} 
            >
              {item}
            </Button>
          ))}
        </Flex>
      </Flex>

      {/* Legend */}
      <Flex 
        gap="5" mb="2" justify="end" wrap="wrap" 
      >
        <Flex color="text.muted" align="center" gap="1">
          <Span boxSize="3" bg="brand.primary" borderRadius="xs" />

          <Text fontSize="xs" >
            Throughput (M req/s)
          </Text>
        </Flex>

        <Flex align="center" gap="1" color="text.muted">
          <Box boxSize="3" bg="brand.primaryLight" borderRadius="xs" />
          <Text fontSize="xs" >
            Revenue Vector ($k)
          </Text>
        </Flex>
      </Flex>

      {/* Chart */}
      <Box w="full" h="80" minW="0">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 10, right: 5, left: 5, bottom: 5 }}
            onClick={(event) => {
              const point = event?.activePayload?.[0]?.payload;

              if (point) {
                setSelectedDate(point.date);
              }
            }}
          >
            <defs>
              <linearGradient
                id="throughputGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#bcb5ff"
                  stopOpacity={0.36}
                />

                <stop
                  offset="100%"
                  stopColor="#bcb5ff"
                  stopOpacity={0.01}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="var(--chakra-colors-border-light)"
              strokeDasharray="3 4"
            />

            <XAxis
              dataKey="date"
              tick={{ fill: "var(--chakra-colors-text-muted)", style: {fontSize: "12px"} }}
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              interval={0}
              padding={{ left: 12, right: 12 }}
            />

            <YAxis
              hide
              domain={[0, 6]}
            />

            <Tooltip
              content={<CustomiseTooltip />}
              cursor={false}
            />

            <ReferenceLine
              x={selectedDate}
              stroke="var(--chakra-colors-text-muted)"
              strokeDasharray="3 4"
            />

            <Area
              dataKey="throughput"
              type="natural"
              stroke="#bcb5ff"
              strokeWidth={2.5}
              fill="url(#throughputGradient)"
              dot={false}
              activeDot={{
                r: 5,
                fill: "#bcb5ff",
                stroke: "#1b1e29",
                strokeWidth: 2,
              }}
              isAnimationActive={false}
            />

            <Line
              dataKey="revenue"
              type="natural"
              stroke="#79d5ff"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              activeDot={{
                r: 4,
                fill: "#79d5ff",
                stroke: "#1b1e29",
                strokeWidth: 2,
              }}
              isAnimationActive={false}
            />

          </ComposedChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  )
};

export default AreaCharts;


//INFRASTRUCTURE PAGE CHARTS
export const MetricLineChart =({metric}) => {
  return (
    <Box w="full" h={11} minW="0">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={metric.chartData}  margin={{ top: 4, right: 2, bottom: 2, left: 2 }}>
          <defs>
            <linearGradient
              id="metricGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="var(--chakra-colors-chart-secondary)"
                stopOpacity={0.3}
              />
              <stop
                offset="100%"
                stopColor="var(--chakra-colors-chart-secondary)"
                stopOpacity={0.01}
              />
            </linearGradient>
          </defs>

          <Area
            type="monotone"
            dataKey="value"
            stroke="none"
            fill="url(#metricGradient)"
          />

          <Line 
              type="monotone" 
              dataKey="value"
              stroke= "var(--chakra-colors-chart-secondary)"
              strokeWidth={2}
              dot={false} activeDot={false}
            />
        </ComposedChart>
      </ResponsiveContainer>
    </Box>
  )
};

export const MetricProgressChart =({metric}) => {
  return (
    <VStack align="stretch" gap="2.5">
      <HStack
        w="full" h="2" gap="0" overflow="hidden" borderRadius="full" bg="bg.hover"
      >
        {metric.segments.map(segment => (
          <Box key={segment.label} h="full" w={`${segment.value}%`} bg={segment.color} />
        ))}
      </HStack>

      <HStack justify="space-between" gap="1">
        {metric.segments.map(segment => (
          <HStack key={segment.label} gap="1" align="center">
            <Span w="2" h="2" borderRadius="full" bg={segment.color} />
            <Text fontSize="2xs" color="text.muted" fontWeight="semibold" whiteSpace="nowrap" lineHeight="normal" > {segment.label} </Text>
          </HStack>
        ))}
      </HStack>
    </VStack>
  )
};

export const MetricNetworkChart = ({metric}) => {
  return (
    <Box w="full" h={11}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={metric.chartData} margin={{ top: 4, right: 2, bottom: 2, left: 2 }}>
          <Line 
            type="monotone"
            dataKey="incoming"
            stroke="var(--chakra-colors-chart-accent)"
            strokeWidth={2}
            dot={false}
          />

          <Line 
            type="monotone"
            dataKey="outgoing"
            stroke="var(--chakra-colors-text-muted)"
            strokeWidth={1.5}
            strokeDasharray="3 4"
            dot={false} isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  )
};

export const MetricBarChart = ({metric}) => {
  return (
    <Box w="full" h={11} minW={0}>
      <ResponsiveContainer width="100%" height="100%">
        
        <BarChart
          data={metric.chartData}
          barCategoryGap="20%"
          margin={{ top: 4, right: 2, bottom: 2, left: 2 }}
        >
          <Bar dataKey="value" radius={4}>
            {metric.chartData.map((_, index) => (
              <Cell 
                key={index} 
                fill={index === metric.chartData.length - 1 || index === metric.chartData.length - 3 ? "var(--chakra-colors-success-light)" : "var(--chakra-colors-success-default)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Box>
  )
};