import { Routes, Route } from 'react-router-dom'
import { ProductListPage } from '../pages/ProductListPage'
import { ProductDetailPage } from '../pages/ProductDetailPage'
import { CartPage } from '../pages/CartPage'
import { Navbar } from '../components/layout/Navbar'
import { Box, Container } from '@chakra-ui/react'

export const AppRouter = () => {
  return (
    <Box minH="100vh" bgGradient="linear(to-b, gray.50, white)">
      <Navbar />
      <Container maxW="6xl" py={8}>
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </Container>
    </Box>
  )
}
