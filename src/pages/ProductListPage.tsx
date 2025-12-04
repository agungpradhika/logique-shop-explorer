import { useQuery } from '@tanstack/react-query'
import { getProducts } from '../api/products'
import type { Product } from '../types/product'
import {
  SimpleGrid,
  Spinner,
  Center,
  Text,
  Box,
  Heading,
  Stack,
  Badge,
  HStack,
  Button,
} from '@chakra-ui/react'
import { useEffect, useMemo, useState } from 'react'
import { ProductCard } from '../components/products/ProductCard'
import { ProductFilters } from '../components/products/ProductFilters'

export const ProductListPage = () => {
  const { data, isLoading, isError } = useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 12

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleCategoryChange = (value: string) => {
    setCategory(value)
    setPage(1)
  }

  const resetFilters = () => {
    setSearch('')
    setCategory('')
    setPage(1)
  }

  const categories = useMemo(() => {
    const cats = new Set<string>()
    data?.forEach(p => cats.add(p.category))
    return Array.from(cats)
  }, [data])

  const filtered = useMemo(() => {
    if (!data) return []
    return data.filter(p => {
      const matchTitle = p.title.toLowerCase().includes(search.toLowerCase())
      const matchCategory = category ? p.category === category : true
      return matchTitle && matchCategory
    })
  }, [data, search, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages)
    }
  }, [page, totalPages])

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page, pageSize])

  if (isLoading) {
    return (
      <Center py={10}>
        <Spinner />
      </Center>
    )
  }

  if (isError) {
    return (
      <Center py={10}>
        <Text>Failed to load products.</Text>
      </Center>
    )
  }

  return (
    <Stack spacing={6}>
      <Box
        bgGradient="linear(to-r, brand.50, white)"
        borderRadius="xl"
        p={{ base: 4, md: 6 }}
        shadow="sm"
        borderWidth="1px"
        borderColor="gray.100"
      >
        <Stack spacing={3}>
          <HStack spacing={3}>
            <Badge colorScheme="brand" variant="solid" borderRadius="md">
              Live catalog
            </Badge>
            <Text fontSize="sm" color="gray.600">
              Powered by Platzi Fake Store API
            </Text>
          </HStack>
          <Heading size="lg">Discover products you’ll love</Heading>
          <Text color="gray.600" maxW="2xl">
            Browse the catalog, search instantly, and narrow down by category with clean filters.
          </Text>
          <HStack spacing={3}>
            <Badge colorScheme="brand" variant="subtle" borderRadius="md">
              {filtered.length} products
            </Badge>
            <Badge colorScheme="gray" variant="subtle" borderRadius="md">
              {categories.length} categories
            </Badge>
          </HStack>
        </Stack>
      </Box>

      <ProductFilters
        search={search}
        onSearchChange={handleSearchChange}
        category={category}
        onCategoryChange={handleCategoryChange}
        categories={categories}
        onReset={resetFilters}
      />

      {filtered.length === 0 ? (
        <Center
          py={12}
          bg="white"
          borderRadius="xl"
          borderWidth="1px"
          borderColor="gray.100"
          shadow="sm"
          textAlign="center"
          flexDirection="column"
          gap={2}
        >
          <Heading size="md">No results</Heading>
          <Text color="gray.600" maxW="sm">
            Try adjusting your keywords or picking another category.
          </Text>
          <Button mt={2} onClick={resetFilters} colorScheme="brand" variant="solid">
            Reset filters
          </Button>
        </Center>
      ) : (
        <Stack spacing={5}>
          <SimpleGrid columns={[1, 2, 3, 4]} spacing={5}>
            {paginated.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </SimpleGrid>
          <HStack justify="space-between" align="center">
            <Text color="gray.600" fontSize="sm">
              Showing {(page - 1) * pageSize + 1}-
              {Math.min(page * pageSize, filtered.length)} of {filtered.length} products
            </Text>
            <HStack spacing={2}>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                isDisabled={page === 1}
              >
                Previous
              </Button>
              <Badge colorScheme="brand" borderRadius="md" px={3} py={1}>
                Page {page} / {totalPages}
              </Badge>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                isDisabled={page >= totalPages}
              >
                Next
              </Button>
            </HStack>
          </HStack>
        </Stack>
      )}
    </Stack>
  )
}
