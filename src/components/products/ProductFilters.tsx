import type { ChangeEvent, FC } from 'react'
import {
  Input,
  Select,
  Flex,
  InputGroup,
  InputLeftElement,
  HStack,
  Button,
} from '@chakra-ui/react'
import { FiSearch, FiFilter, FiX } from 'react-icons/fi'

interface Props {
  search: string
  onSearchChange: (value: string) => void
  category: string
  onCategoryChange: (value: string) => void
  categories: string[]
  onReset?: () => void
}

export const ProductFilters: FC<Props> = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  onReset,
}) => (
  <Flex
    gap={4}
    mb={6}
    flexWrap="wrap"
    align="center"
    justify={{ base: 'flex-start', md: 'space-between' }}
  >
    <InputGroup maxW={{ base: '100%', md: '340px' }}>
      <InputLeftElement pointerEvents="none" color="gray.400">
        <FiSearch />
      </InputLeftElement>
      <Input
        placeholder="Search products..."
        value={search}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
        bg="white"
        borderRadius="lg"
        shadow="xs"
      />
    </InputGroup>
    <HStack spacing={3}>
      <InputGroup>
        <InputLeftElement pointerEvents="none" color="gray.400">
          <FiFilter />
        </InputLeftElement>
        <Select
          placeholder="All categories"
          value={category}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => onCategoryChange(e.target.value)}
          minW="200px"
          bg="white"
          borderRadius="lg"
          shadow="xs"
          pl="42px"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>
      </InputGroup>
      <Button
        variant="ghost"
        leftIcon={<FiX />}
        onClick={() => onReset?.()}
        isDisabled={!search && !category}
      >
        Clear
      </Button>
    </HStack>
  </Flex>
)
