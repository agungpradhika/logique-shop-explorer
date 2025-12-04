import {
  Box,
  Heading,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Text,
  Flex,
  Stack,
  Divider,
  Button,
} from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { useCart } from '../cart/CartContext'
import { CartItemRow } from '../components/cart/CartItemRow'

export const CartPage = () => {
  const { state, increment, decrement, remove } = useCart()

  const subtotal = state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )

  if (state.items.length === 0) {
    return (
      <Box
        bg="white"
        borderRadius="xl"
        shadow="md"
        borderWidth="1px"
        borderColor="gray.100"
        p={8}
        textAlign="center"
      >
        <Stack spacing={3} align="center">
          <Heading size="lg">Your cart is empty</Heading>
          <Text color="gray.600" maxW="sm">
            Add some favorites and continue shopping.
          </Text>
          <Button as={RouterLink} to="/" colorScheme="brand" mt={2}>
            Start shopping
          </Button>
        </Stack>
      </Box>
    )
  }

  return (
    <Box>
      <Stack spacing={2} mb={4}>
        <Heading size="lg">Your Cart</Heading>
        <Text color="gray.600">Review your picks before checkout.</Text>
      </Stack>

      <Box
        bg="white"
        borderRadius="xl"
        shadow="md"
        borderWidth="1px"
        borderColor="gray.100"
        overflow="hidden"
      >
        <Table>
          <Thead bg="gray.50">
            <Tr>
              <Th>Product</Th>
              <Th>Price</Th>
              <Th>Qty</Th>
              <Th>Total</Th>
              <Th></Th>
            </Tr>
          </Thead>
          <Tbody>
            {state.items.map(item => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onIncrement={() => increment(item.product.id)}
                onDecrement={() => decrement(item.product.id)}
                onRemove={() => remove(item.product.id)}
              />
            ))}
          </Tbody>
        </Table>
      </Box>

      <Flex justify="flex-end" mt={4}>
        <Stack
          spacing={2}
          bg="white"
          borderRadius="xl"
          shadow="md"
          borderWidth="1px"
          borderColor="gray.100"
          p={4}
          minW="260px"
        >
          <Text fontSize="sm" color="gray.500">
            Summary
          </Text>
          <Divider />
          <Text fontSize="lg" fontWeight="semibold">
            Subtotal: ${subtotal.toFixed(2)}
          </Text>
          <Text fontSize="xl" fontWeight="bold" color="brand.700">
            Total: ${subtotal.toFixed(2)}
          </Text>
        </Stack>
      </Flex>
    </Box>
  )
}
