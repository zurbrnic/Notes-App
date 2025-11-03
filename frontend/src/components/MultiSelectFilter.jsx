import {
  Combobox,
  Portal,
  Wrap,
  Badge,
  Button,
  Box,
} from '@chakra-ui/react';
import { MdClose } from 'react-icons/md';

const MultiSelectFilter = ({
  label,
  value,
  collection,
  onChange,
  onInputChange,
  filteredItems,
}) => {
  return (
    <Combobox.Root
      multiple
      size={{ base: "xs", sm: "sm" }}
      width="20%"
      value={value}
      collection={collection}
      onValueChange={onChange}
      onInputValueChange={onInputChange}
    >
      <Combobox.Label>{label}</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input />
        <Combobox.IndicatorGroup>
          {value.length > 0 && (
            <Button
              variant="plain"
              size="xs"
              onClick={() => onChange({ value: [] })}
            >
              <MdClose />
            </Button>
          )}
          <Combobox.Trigger />
        </Combobox.IndicatorGroup>
      </Combobox.Control>

      <Portal>
        <Combobox.Positioner>
          <Combobox.Content>
            <Combobox.ItemGroup>
              {filteredItems.map((item) => (
                <Combobox.Item key={item} item={item}>
                  {item}
                  <Combobox.ItemIndicator />
                </Combobox.Item>
              ))}
              <Combobox.Empty>No {label} found</Combobox.Empty>
            </Combobox.ItemGroup>
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>

      {value.length > 0 && (
        <Box maxH="60px" overflowY="auto" w="100%" css={{
          '&::-webkit-scrollbar': { width: '8px', opacity: 0 },
          '&:hover::-webkit-scrollbar': { opacity: 1 },
          '&:hover::-webkit-scrollbar-thumb': { backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '6px' },
          '&::-webkit-scrollbar-track': { background: 'transparent' },
        }}>
          <Wrap gap="2">
            {value.map((v) => (
              <Badge key={v}>{v}</Badge>
            ))}
          </Wrap>
        </Box>
      )}
    </Combobox.Root>
  );
};

export default MultiSelectFilter;