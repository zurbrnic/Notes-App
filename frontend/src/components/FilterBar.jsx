import React from 'react'
import { useMemo, useState } from "react"
import { Container, Text, HStack, createListCollection } from '@chakra-ui/react'
import { FiFilter } from "react-icons/fi";
import { useSelector, useDispatch } from 'react-redux'

import { updateFilter } from '../features/filter/filterSlice'

import MultiSelectFilter from './MultiSelectFilter';
import SearchSortBar from './SearchSortBar';

function FilterBar() {

  const dispatch = useDispatch()

  // Redux state
  const { allNotes, isNotesInitialized } = useSelector((state) => state.filter)

  const sortOptions = [
    "Date",
    "Class",
    "Title"
  ]

  // Get all unique Classes, Ratings, and Tags from allNotes
  const uniqueClasses = useMemo(() => {
    if (!isNotesInitialized || !allNotes) return [];
    return [...new Set(Object.values(allNotes).map(note => note.class))];
  }, [isNotesInitialized, allNotes]);

  const uniqueRatings = useMemo(() => {
    if (!isNotesInitialized || !allNotes) return [];
    return [...new Set(Object.values(allNotes).map(note => note.rating))];
  }, [isNotesInitialized, allNotes]);

  const uniqueTags = useMemo(() => {
    if (!isNotesInitialized || !allNotes) return [];
    return [...new Set(Object.values(allNotes).flatMap(note => note.tags || []))];
  }, [isNotesInitialized, allNotes]);


  // States Search Bar
  const [searchTermValue, setSearchTermValue] = useState("");


  // States Filter
  const [searchValueClassFilter, setSearchValueClassFilter] = useState("");   // State to contain search value in the class filter input field
  const [selectedClassFilter, setSelectedClassFilter] = useState([]);         // State to contain all selected class filter values

  const [searchValueRatingFilter, setSearchValueRatingFilter] = useState(""); // State to contain search value in the rating filter input field
  const [selectedRatingFilter, setSelectedRatingFilter] = useState([]);       // State to contain all selected rating filter values

  const [searchValueTagFilter, setSearchValueTagFilter] = useState("");       // State to contain search value in the tag filter input field
  const [selectedTagFilter, setSelectedTagFilter] = useState([]);             // State to contain all selected tag filter values

  // States Sort
  const [sortValue, setSortValue] = useState("");
  const [selectedSort, setSelectedSort] = useState([]);


  // Custom Hook to filter items based on the input provided by search term and create a collection based on them
  function useFilterCollection(allItems, searchTerm) {
    // Filters allItems for the searchTerm 
    const filtered = useMemo(() =>
      allItems.filter(item =>
        item?.toLowerCase().includes(searchTerm.toLowerCase())
      ), [searchTerm, allItems]);

    // Creates a collection with only the searchTerm
    const collection = useMemo(() =>
      createListCollection({ items: filtered }), [filtered]);

    return { filtered, collection };
  }

  // Custom Function to create a Filter Handler
  const makeFilterHandler = (filterName, setSelected) => (details) => {
    const value = details?.value ?? [];
    setSelected(value);
    dispatch(updateFilter({ filterName, updatedData: value }))
  };


  // Class Filter
  // Filters classes for the input value in the class filter field and creates a collection
  const { filtered: filteredItemsClassFilter, collection: collectionClassFilter } =
    useFilterCollection(uniqueClasses, searchValueClassFilter);

  // Handler for selection of new filter value in the class filter
  const handleValueChangeClassFilter = makeFilterHandler("class", setSelectedClassFilter);


  // Rating Filter
  // Filters ratings for the input value in the rating filter field and creates a collection
  const { filtered: filteredItemsRatingFilter, collection: collectionRatingFilter } =
    useFilterCollection(uniqueRatings, searchValueRatingFilter);

  // Handler for selection of new filter value in the rating filter
  const handleValueChangeRatingFilter = makeFilterHandler("rating", setSelectedRatingFilter);


  // Tag Filter
  // Filters tags for the input value in the tag filter field and creates a collection
  const { filtered: filteredItemsTagFilter, collection: collectionTagFilter } =
    useFilterCollection(uniqueTags, searchValueTagFilter);

  // Handler for selection of new filter value in the tag filter
  const handleValueChangeTagFilter = makeFilterHandler("tags", setSelectedTagFilter);


  // Search Bar Handle
  const handleSearchValueChange = (event) => {
    setSearchTermValue(event.target.value)
    dispatch(updateFilter({ searchTerm: event.target.value }))
  }

  // Sort Handle
  const handleSortValueChange = (details) => {
    setSortValue(details.value)
    setSelectedSort(details.value)
    dispatch(updateFilter({ filterName: 'sort', updatedData: details.value }))
  }

  return (

    <Container
      maxW={"1140px"}
      // h={"50px"}
      px={4}
      pb={{ base: "2", sm: "4" }}
      border={10}
      borderColor="black"
      borderRadius="sm"
      boxShadow="md"
      mb={4} mt={4}
      position="sticky"
      top={{ base: "112px", sm: "112px" }}
      zIndex={998}
      bg={"white"}
      alignContent={"center"}
    >

      <Text fontWeight={"bold"} py={2} fontSize={"lg"} textAlign={"center"} flex={1}>
        Filter
      </Text>

      <HStack
        align={"flex-start"}
        gapX={{ base: 2, sm: 4 }}
        height={"130px"}
      >
        <SearchSortBar
          collectionSortComponent={createListCollection({ items: sortOptions })}
          sortByItems={sortOptions}
          onChangeSearchValue={(details) => handleSearchValueChange(details)}
          onChangeSortValue={handleSortValueChange}
        />

        <MultiSelectFilter
          label="Class"
          value={selectedClassFilter}
          collection={collectionClassFilter}
          onChange={(details) => handleValueChangeClassFilter(details)}
          onInputChange={(details) => setSearchValueClassFilter(details.inputValue)}
          filteredItems={filteredItemsClassFilter}
        />

        <MultiSelectFilter
          label="Rating"
          value={selectedRatingFilter}
          collection={collectionRatingFilter}
          onChange={(details) => handleValueChangeRatingFilter(details)}
          onInputChange={(details) => setSearchValueRatingFilter(details.inputValue)}
          filteredItems={filteredItemsRatingFilter}
        />

        <MultiSelectFilter
          label="Tags"
          value={selectedTagFilter}
          collection={collectionTagFilter}
          onChange={(details) => handleValueChangeTagFilter(details)}
          onInputChange={(details) => setSearchValueTagFilter(details.inputValue)}
          filteredItems={filteredItemsTagFilter}
        />
      </HStack>
    </Container >
  )
}

export default FilterBar