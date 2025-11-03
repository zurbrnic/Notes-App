import React from 'react'
import { Input, VStack, InputGroup, Select, Portal } from '@chakra-ui/react'
import { FaSearch } from "react-icons/fa";


function SearchSortBar({
    collectionSortComponent,
    sortByItems,
    onChangeSearchValue,
    onChangeSortValue
}) {

    return (
        <VStack
            width={"25%"}
            gapY={3}
            pt={6}
            mr={{ base: "20px", sm: "60px" }}
        >
            {/* Search Notes */}
            <InputGroup startElement={<FaSearch />}>
                <Input
                    width="100%"
                    size={{ base: "xs", sm: "sm" }}
                    placeholder="Search Notes"
                    onChange={onChangeSearchValue}
                />
            </InputGroup>

            {/* Sort Notes */}
            <Select.Root
                size={{ base: "xs", sm: "sm" }}
                collection={collectionSortComponent}
                onChange={onChangeSortValue}
            >
                <Select.HiddenSelect />
                <Select.Label>Sort Notes</Select.Label>
                <Select.Control>
                    <Select.Trigger>
                        <Select.ValueText placeholder="Sort by" />
                    </Select.Trigger>
                    <Select.IndicatorGroup>
                        <Select.Indicator />
                    </Select.IndicatorGroup>
                </Select.Control>
                <Portal>
                    <Select.Positioner>
                        <Select.Content>
                            {sortByItems.map((item) => (
                                <Select.Item key={item} item={item}>
                                    {item}
                                    <Select.ItemIndicator />
                                </Select.Item>
                            ))}
                        </Select.Content>
                    </Select.Positioner>
                </Portal>
            </Select.Root>
        </VStack>
    )
}

export default SearchSortBar