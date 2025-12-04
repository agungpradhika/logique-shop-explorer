import type { FC } from 'react'
import type { Product } from '../../types/product'
import {
  Card,
  CardBody,
  Image,
  Heading,
  Text,
  Button,
  Stack,
  Badge,
  Box,
  Flex,
} from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'

interface Props {
  product: Product
}

export const ProductCard: FC<Props> = ({ product }) => {
  return (
    <Card
      overflow="hidden"
      shadow="md"
      bg="white"
      transition="all 0.2s ease"
      _hover={{ shadow: 'xl', transform: 'translateY(-4px)' }}
    >
      <Box bg="gray.50" display="grid" placeItems="center" minH="180px">
        <Image
          src={product.images?.[0]}
          alt={product.title}
          maxH="160px"
          objectFit="contain"
          p={4}
        />
      </Box>
      <CardBody>
        <Stack spacing={2}>
          <Badge alignSelf="flex-start" variant="subtle" colorScheme="brand" borderRadius="md">
            {product.category}
          </Badge>
          <Heading size="sm" noOfLines={2}>
            {product.title}
          </Heading>
          <Text noOfLines={2} color="gray.600" fontSize="sm">
            {product.description}
          </Text>
          <Flex align="center" justify="space-between" pt={1}>
            <Text fontSize="xl" fontWeight="extrabold" color="brand.700">
              ${product.price}
            </Text>
          </Flex>
          <Button
            as={RouterLink}
            to={`/products/${product.id}`}
            size="md"
            mt={2}
            colorScheme="brand"
            w="full"
          >
            View details
          </Button>
        </Stack>
      </CardBody>
    </Card>
  )
}
