import { Link as RouterLink, useLocation } from 'react-router-dom'
import {
  Flex,
  Box,
  Link,
  Heading,
  Spacer,
  Icon,
  HStack,
  Button,
  Circle,
  Text,
} from '@chakra-ui/react'
import { FaShoppingCart, FaCompass } from 'react-icons/fa'
import { useCart } from '../../cart/CartContext'

export const Navbar = () => {
  const { state } = useCart()
  const location = useLocation()

  const totalQty = state.items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <Box
      as="nav"
      position="sticky"
      top="0"
      zIndex="docked"
      bg="white"
      boxShadow="sm"
      borderBottomWidth="1px"
      borderColor="gray.100"
    >
      <Flex px={{ base: 4, md: 8 }} py={4} align="center" gap={6}>
        <HStack spacing={3}>
          <Circle size="44px" bgGradient="linear(to-br, brand.500, brand.700)" color="white">
            <Icon as={FaCompass} boxSize="5" />
          </Circle>
          <Box>
            <Heading size="md">Shop Explorer</Heading>
            <Text fontSize="xs" color="gray.500">
              Discover great products
            </Text>
          </Box>
        </HStack>
        <Spacer />
        <HStack spacing={2}>
          <Link
            as={RouterLink}
            to="/"
            fontWeight={location.pathname === '/' ? 'bold' : 'medium'}
            color={location.pathname === '/' ? 'brand.700' : 'gray.700'}
            px={3}
            py={2}
            borderRadius="md"
            _hover={{ bg: 'gray.100' }}
          >
            Products
          </Link>
          <Button
            as={RouterLink}
            to="/cart"
            leftIcon={<FaShoppingCart />}
            variant="solid"
            colorScheme="brand"
            borderRadius="full"
            position="relative"
          >
            Cart
            {totalQty > 0 && (
              <Circle
                size="20px"
                bg="white"
                color="brand.700"
                position="absolute"
                top="-6px"
                right="-6px"
                borderWidth="1px"
                borderColor="brand.100"
                fontWeight="bold"
                fontSize="xs"
              >
                {totalQty}
              </Circle>
            )}
          </Button>
        </HStack>
      </Flex>
    </Box>
  )
}
