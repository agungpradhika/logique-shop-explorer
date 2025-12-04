import type { FC } from 'react'
import type { CartItem } from '../../types/cart'
import {
  Tr,
  Td,
  IconButton,
  Text,
  HStack,
} from '@chakra-ui/react'
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa'

interface Props {
  item: CartItem
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
}

export const CartItemRow: FC<Props> = ({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}) => {
  return (
    <Tr>
      <Td>
        <Text noOfLines={2}>{item.product.title}</Text>
      </Td>
      <Td>${item.product.price}</Td>
      <Td>
        <HStack>
          <IconButton
            aria-label="Decrement"
            icon={<FaMinus />}
            size="xs"
            onClick={onDecrement}
          />
          <Text>{item.quantity}</Text>
          <IconButton
            aria-label="Increment"
            icon={<FaPlus />}
            size="xs"
            onClick={onIncrement}
          />
        </HStack>
      </Td>
      <Td>${(item.product.price * item.quantity).toFixed(2)}</Td>
      <Td>
        <IconButton
          aria-label="Remove"
          icon={<FaTrash />}
          size="sm"
          onClick={onRemove}
          variant="ghost"
        />
      </Td>
    </Tr>
  )
}
