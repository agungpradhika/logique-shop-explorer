import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import { getProductById } from '../api/products'
import type { Product } from '../types/product'
import type { CartState } from '../types/cart'
import {
  Box,
  Image,
  Heading,
  Text,
  Spinner,
  Center,
  Button,
  Stack,
  useToast,
  Tag,
  HStack,
} from '@chakra-ui/react'
import { useCart } from '../cart/CartContext'
import { fakeAddToCart } from '../api/cart'

export const ProductDetailPage = () => {
  const { id } = useParams()
  const productId = Number(id)
  const { addItem, setState, state } = useCart()
  const toast = useToast()

  const { data, isLoading, isError } = useQuery<Product>({
    queryKey: ['product', productId],
    queryFn: () => getProductById(productId),
    enabled: !!productId,
  })

  const mutation = useMutation<
    { success: boolean; productId: number },
    Error,
    Product,
    { previousState: CartState }
  >({
    mutationFn: fakeAddToCart,
    // optimistic update
    onMutate: async (product: Product) => {
      const previousState = state
      addItem(product)
      toast({
        status: 'info',
        title: 'Adding to cart...',
        duration: 1000,
      })
      return { previousState }
    },
    onSuccess: () => {
      toast({
        status: 'success',
        title: 'Added to cart',
        duration: 1500,
      })
    },
    onError: (_error, _product, context) => {
      if (context?.previousState) {
        setState(context.previousState)
      }
      toast({
        status: 'error',
        title: 'Failed to add to cart',
        description: 'Please try again.',
      })
    },
  })

  if (isLoading) {
    return (
      <Center py={10}>
        <Spinner />
      </Center>
    )
  }

  if (isError || !data) {
    return (
      <Center py={10}>
        <Text>Failed to load product.</Text>
      </Center>
    )
  }

  const handleAddToCart = () => {
    mutation.mutate(data)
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
        <Text textTransform="uppercase" fontSize="xs" color="gray.600" letterSpacing="wider">
          Product details
        </Text>
        <Heading size="lg" mt={1}>
          {data.title}
        </Heading>
        <Text color="gray.600" mt={2}>
          Review full info before adding to your cart.
        </Text>
      </Box>

      <Stack direction={['column', 'row']} spacing={6} align="stretch">
        <Box
          flex="1"
          bg="white"
          borderRadius="xl"
          shadow="md"
          borderWidth="1px"
          borderColor="gray.100"
          display="grid"
          placeItems="center"
          p={6}
        >
          <Image
            src={data.images?.[0]}
            alt={data.title}
            maxH="320px"
            objectFit="contain"
          />
        </Box>

        <Stack
          flex="2"
          spacing={4}
          bg="white"
          borderRadius="xl"
          shadow="md"
          borderWidth="1px"
          borderColor="gray.100"
          p={{ base: 5, md: 6 }}
        >
          <HStack spacing={3}>
            <Tag colorScheme="brand" borderRadius="md">
              {data.category}
            </Tag>
            <Tag variant="subtle" colorScheme="gray" borderRadius="md">
              Platzi Fake Store
            </Tag>
          </HStack>
          <Heading size="lg">{data.title}</Heading>
          <Text fontSize="2xl" fontWeight="extrabold" color="brand.700">
            ${data.price}
          </Text>
          <Text color="gray.700" lineHeight="1.7">
            {data.description}
          </Text>
          <Button
            colorScheme="brand"
            onClick={handleAddToCart}
            isLoading={mutation.isPending}
            size="lg"
            alignSelf="flex-start"
          >
            Add to Cart
          </Button>
        </Stack>
      </Stack>
    </Stack>
  )
}
