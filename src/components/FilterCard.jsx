import { Avatar, Badge, Button, Checkbox, Circle, CloseButton, Flex, Float, Heading, HStack, Icon, IconButton, Input, InputGroup, NativeSelect, SimpleGrid, Span, Table, Text, VStack } from "@chakra-ui/react"
import { useMemo, useState } from "react";
import { usersTable } from "../data";
import {  LuCircleAlert, LuEllipsisVertical, LuRotateCw, LuSearch } from "react-icons/lu"

const FilterCard = () => {
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("");
  const [mfaFilter, setmfaFilter] = useState("");
  const [status, setStatus] = useState("");
  const [checkedUsers, setCheckedUsers] = useState([]);
  
  const filteredStatus = [...new Set(usersTable.map((user) => user.activeStatus))];
  const filteredRoles = [...new Set(usersTable.map(role => role.role))];
  const hasFilter = Boolean( search || roleFilter  || mfaFilter  || status  );
  const clearAllFilters = () => {
    setSearch("");
    setRoleFilter("");
    setmfaFilter("");
    setStatus("");
  };

  //checkbox selection
  const allSelected = checkedUsers.length === usersTable.length;
  const someSelected = checkedUsers.length > 0 && !allSelected;
  const toggleRow = (id) => {
    setCheckedUsers((prev) => prev.includes(id) ? prev.filter((userId) => userId !== id) : [...prev, id])
  };

  /* Function to display the users in a table */
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return usersTable.filter(user => {
      const matchSearch = !query || user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query) || user.role.toLowerCase().includes(query);
      const matchRole = !roleFilter || user.role === roleFilter;
      const matchMFA = !mfaFilter || user.MFAstatus === mfaFilter;
      const matchStatus = !status || user.activeStatus === status;

      return (matchSearch && matchRole && matchMFA && matchStatus);
    });
  }, [search, roleFilter, mfaFilter, status]);


  return (
    <Flex p='4' gap='2'  flexDirection="column">
      <SimpleGrid 
        gap="2" templateColumns={{base: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(4, 1fr) auto",}} justifyContent="start"
      >     
        <InputGroup startElement={<LuSearch />}>
            <Input 
              type="search" variant="subtle" placeholder="Filter by name, email or role..." _placeholder={{fontSize: "xs", color: "text.muted"}} 
              px="4" size="xs" bg="bg.subtles"
              value={search} onChange={(e) => setSearch(e.target.value)}
            />
        </InputGroup>

        <HStack bg="bg.subtles" pl="2.5" py="0" borderRadius="sm" gap="0">
          <Text fontSize="xs" fontWeight="medium">Role: </Text>
          
          <NativeSelect.Root size="xs" >
            <NativeSelect.Field 
              fontWeight= "medium" fontSize="xs" outline="none" border="none" cursor="pointer"
              value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="">All Roles</option>

              {filteredRoles.map(role => (
                <option key={role} value={role}> {role} </option>
              ))}
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </HStack>

        <HStack bg="bg.subtles" pl="2.5" py="0" borderRadius="sm" gap="0">
          <Text fontSize="xs" fontWeight="medium">MFA: </Text>
          
          <NativeSelect.Root size="xs">
            <NativeSelect.Field 
              fontWeight= "medium" fontSize="xs" outline="none" border="none" cursor="pointer"
              value={mfaFilter} onChange={(e) => setmfaFilter(e.target.value)}
            >
              <option value="">Any State</option>

              {usersTable.map(status => (
                <option key={status.id} value={status.MFAstatus}> {status.MFAstatus} </option>
              ))}
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </HStack>

        <HStack bg="bg.subtles" pl="2.5" py="0" borderRadius="sm" gap="0">
            <Text fontSize="xs" fontWeight="medium">Status: </Text>
          
          <NativeSelect.Root  size="xs" p="0">
            <NativeSelect.Field 
              fontWeight= "medium" fontSize="xs" outline="none" border="none"
              value={status} onChange={(e) => setStatus(e.target.value)} cursor="pointer"
            >
              <option value="">All</option>

              {filteredStatus.map(status => (
                <option key={status} value={status}> {status} </option>
              ))}
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </HStack>

        <IconButton variant="subtle" w="fit" flex="0" size="xs" onClick={clearAllFilters}><LuRotateCw /></IconButton>
      </SimpleGrid>

      {hasFilter && (
        <Flex fontWeight="semibold" align="center" gap="2">
          <Text fontSize="xs" color="text.muted">Active Filters:</Text>
          {search && (
            <FilteredBadge textTransform="capitalize">
              {search}
              <CloseButton aria-label="Remove search filter" size="2xs" onClick={() => setSearch("")} />
            </FilteredBadge>
          )}

          {roleFilter && (
            <FilteredBadge>
              {roleFilter}
              <CloseButton aria-label="Remove role filter" size="2xs" onClick={() => setRoleFilter("")} />
            </FilteredBadge>
          )}

          {mfaFilter && (
            <FilteredBadge>
              {mfaFilter}
              <CloseButton aria-label="Remove MFA filter" size="2xs" onClick={() => setmfaFilter("")} />
            </FilteredBadge>
          )}

          {status && (
            <FilteredBadge>
              {status}
              <CloseButton aria-label="Remove status filter" size="2xs" onClick={() => setStatus("")} />
            </FilteredBadge>
          )}

          <Button 
            variant="ghost" color="brand.primary" fontSize="xs" size="2xs"
            onClick={clearAllFilters}
          >
            Clear All
          </Button>
        </Flex>
      )}

      {/* User not found */}
      {filteredUsers.length === 0 ? (
        <VStack gap="2" mt="8">
          <Icon as={LuCircleAlert} boxSize="1/12" />
          <Text fontSize="sm" color="text.muted" textAlign="center" > No users found matching your filters! </Text>
        </VStack>
      ) : (
        <Table.ScrollArea borderWidth="1px">
          <Table.Root variant="outline" size="sm" mt="4">
            <Table.Header bg="bg.subtles">
              <Table.Row fontSize="xs" fontFamily="heading">
                <Table.ColumnHeader>
                  <Checkbox.Root 
                    size={{base: "xs", md: "sm"}} mt="0.5" colorPalette="blue" variant="solid" border="1px solid" borderColor="text.secondary" borderRadius="sm" _checked={{borderColor: "bg.subtles"}} 
                    aria-label="Select all users" cursor="pointer"
                    checked={someSelected ? "indeterminate" : allSelected} 
                    onCheckedChange={() => setCheckedUsers(allSelected ? [] : usersTable.map(data => data.id))}
                  >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                  </Checkbox.Root>
                </Table.ColumnHeader>
                <Table.ColumnHeader  fontWeight="semibold">PRINCIPAL / IDENTITY</Table.ColumnHeader> 
                <Table.ColumnHeader  fontWeight="semibold">ROLE</Table.ColumnHeader>
                <Table.ColumnHeader  fontWeight="semibold">MFA STATUS</Table.ColumnHeader>
                <Table.ColumnHeader  fontWeight="semibold">LAST ACTIVE</Table.ColumnHeader>
                <Table.ColumnHeader  fontWeight="semibold" textAlign="end"> ACTIONS</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>

            <Table.Body>
              {filteredUsers.map((users, index) => {
                const isSelected = checkedUsers.includes(users.id);
                const isLastRow = index === usersTable.length - 1;
                return (
                  <Table.Row key={users.id} bg={isLastRow ? "error.light" : isSelected ? "chart.grid" : "transparent"}>
                      <Table.Cell>
                        <Checkbox.Root
                          size={{base: "xs", md: "sm"}} mt="0.5" colorPalette="blue" variant="solid" border="1px solid" borderColor="text.secondary" borderRadius="sm" _checked={{borderColor: "bg.subtles"}} cursor="pointer"
                          aria-label="{`Select ${users.name}`}"
                          checked={checkedUsers.includes(users.id)}
                          onCheckedChange={() => toggleRow(users.id)}
                        >
                          <Checkbox.HiddenInput />
                          <Checkbox.Control />
                        </Checkbox.Root>
                      </Table.Cell>

                      <Table.Cell>
                        <HStack gap="2">
                          <Avatar.Root shape="full" variant="subtle" size="xs" {...users.avatarStyle}>
                            <Avatar.Fallback name={users.name} />
                            {<Avatar.Image src={users.avatar} />}
                            <Float placement="bottom-end" offsetX="1" offsetY="1">
                              <Circle
                                bg={users.badgeStyle.color}
                                size="2"
                                outline="0.2em solid"
                                outlineColor="bg"
                              />
                            </Float>
                          </Avatar.Root>

                          <VStack gap="0" align="start">
                            <Heading 
                              fontSize="sm" lineHeight="short" color={isLastRow ? users.badgeStyle.color : "inherit"}
                            > 
                              {users.name} {isLastRow ? (
                                <Badge textTransform="uppercase" fontSize="2xs" {...users.avatarStyle} ml="1.5">Suspended</Badge>
                              ) : ""} 
                            </Heading>
                            <Text fontSize="xs" color="text.muted" lineHeight="shorter"> {users.email} </Text>
                            <Text fontSize="2xs" color="text.secondary" fontWeight="medium" >Dept: {users.dept} </Text>
                          </VStack>
                        </HStack>
                      </Table.Cell>

                      <Table.Cell>
                        <Badge 
                          fontSize="2xs" textTransform="uppercase" lineHeight="moderate" letterSpacing="widest" fontWeight="semibold" px="2.5" py="0.5"
                          {...users.avatarStyle} {...users.roleStyle}
                          textDecoration={isLastRow ? "line-through" : "auto"}
                          
                        > 
                          {users.role.split(" ")[0]}  <br /> {users.role.split(" ")[1]}
                        </Badge>
                      </Table.Cell>

                      <Table.Cell>
                        <Badge fontSize="2xs" fontWeight="semibold" py="2" px="2" rounded="xl" {...users.badgeStyle}>
                          <Icon as={users.icon} />
                          {users.MFAstatus}
                        </Badge>
                      </Table.Cell>

                      <Table.Cell fontSize="xs" fontWeight="medium">
                        <Text>{users.activeTime} </Text>
                        <Span color={isLastRow ? "error.default" : "text.subtle"}>{users.ipAddress}</Span>
                      </Table.Cell>

                      <Table.Cell textAlign="end" color={isLastRow ? "error.dark" : "inherit"} cursor="pointer">
                        <Icon as={LuEllipsisVertical}  />
                      </Table.Cell>
                  </Table.Row>
                )
              })}
            
            </Table.Body>
          </Table.Root>
        </Table.ScrollArea>
      )}
    </Flex>
  )
};

export default FilterCard;

const FilteredBadge = ({children, ...props}) => (
  <Badge
    variant="subtle"
    bg="bg.hover" color="text.primary" fontSize="xs" fontWeight="semibold"
    borderRadius="md" gap="1" px="1.5" 
    {...props}
  >
    {children}
  </Badge>
);