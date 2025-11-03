import React, { useContext, useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from "react-redux"
import { Fieldset, Button, IconButton, Box, Container, Stack, Input, Textarea, Flex, Text, HStack } from '@chakra-ui/react'
import { TbChevronsLeft, TbChevronsRight } from "react-icons/tb";

import FocusedNoteCard from './FocusedNoteCard'
import formatCreatedAt from '../lib/formatDate'

import NoNotesPlaceholder from './NoNotesPlaceholder'
import LoadingNoteSkeleton from './LoadingNoteSkeleton'
import SectionTitle from './sectionTitle'
import { SettingsContext } from '../context/settingsContext'

/* Either show:
    - Notes with a specific rating or higher (set in the settings)
    - Notes with a bookmark  
*/

function FocusBar(props) {
  // States
  const [isExpanded, setIsExpanded] = useState(true)

  // Redux States
  const { currentNotes } = useSelector(state => state.filter);

  const { currentSettings } = useContext(SettingsContext);

  // Get Expanded value from Section Title component
  const expandedValueSectionTitle = (expandedStateChild) => {
    setIsExpanded(expandedStateChild)
  };


  // Scroll horizontal states
  const scrollRef = useRef();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Scroll detection
  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    // console.log('scrollLeft:', el.scrollLeft, 'clientWidth:', el.clientWidth, 'scrollWidth:', el.scrollWidth);

    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    el?.addEventListener('scroll', checkScroll);
    return () => el?.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (direction) => {
    scrollRef.current?.scrollBy({
      left: direction === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };




  // Early return for loading state 
  if (props.loading) {
    return (
      <Container maxW={"1140px"} px={0} mb={4} mt={4}>
        <LoadingNoteSkeleton></LoadingNoteSkeleton>
      </Container>
    )
  };

  // Early Return when no notes are available
  if (!currentNotes || currentNotes.length === 0) {
    return (
      <Container maxW={"1140px"} px={0} mb={4} mt={4}>
        <NoNotesPlaceholder></NoNotesPlaceholder>
      </Container >
    )
  };

  // Filter the notes where the rating equals the currentSettings spotlight property
  let filteredNotes = [];
  if (Object.keys(currentNotes).length > 0) {
    filteredNotes = Object.values(currentNotes).filter(note => currentSettings.spotlight.includes(note.rating))
  };


  return (

    <Container
      maxW={"1140px"}
      px={0}
      pb={0}
      border={10}
      borderColor="black"
      borderRadius="sm"
      boxShadow="md"
      mb={4} mt={4}
    >
      <SectionTitle sectionTitle={"Notes Spotlight"} updateParent={expandedValueSectionTitle}></SectionTitle>

      {isExpanded ? (
        <Box position="relative">
          {/* Scroll Left Button */}
          {canScrollLeft && (
            <IconButton
              aria-label="Scroll left"
              size={{ base: "sm", sm: "sm" }}
              position="absolute"
              left={2}
              top="50%"
              transform="translateY(-50%)"
              zIndex={6}
              onClick={() => scroll('left')}
              // variant="ghost"
              rounded="full"
            >
              <TbChevronsLeft />
            </IconButton>
          )}

          {/* Scrollable Container */}
          <Flex
            className='note-holder'
            ref={scrollRef}
            overflowX="auto"
            whiteSpace="nowrap"
            gap={4}
            py={4}
            px={4}
            mx={7}
            scrollBehavior="smooth"
            css={{
              '&::-webkit-scrollbar': {
                height: '4px',
                opacity: 1,
                transition: 'opacity 0.3s ease',
              },
              '&:hover::-webkit-scrollbar': {
                opacity: 1,
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderRadius: '6px',
              },
              '&:hover::-webkit-scrollbar-thumb': {
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderRadius: '6px',
              },
              '&::-webkit-scrollbar-track': {
                // background: 'transparent',
                backgroundColor: 'rgba(0,0,0,0.1)',
                borderRadius: '6px',
              },
            }}
          >
            {
              //     // Iterate over the values of currentNotes (use Object.values to get the array of note objects)
              Object.values(filteredNotes).map((item) => (
                <FocusedNoteCard
                  key={item._id}
                  title={item.title}
                  date={formatCreatedAt(item.createdAt)}
                  className={item.class}
                  rating={item.rating}
                  text={item.text}
                  color={item.color}
                  abstract={item.abstract}
                // onClick={() => handleNoteCardClick(item)}
                />
              ))
            }
          </Flex>

          {/* Scroll Right Button */}
          {canScrollRight && (
            <IconButton
              aria-label="Scroll right"
              size={{ base: "sm", sm: "sm" }}
              position="absolute"
              right={2}
              top="50%"
              transform="translateY(-50%)"
              zIndex={6}
              onClick={() => scroll('right')}
              // variant="ghost"
              rounded="full"
            >
              <TbChevronsRight />
            </IconButton>
          )}
        </Box>
      ) :
        (
          <></>
        )
      }
    </Container>
  )
}

export default FocusBar