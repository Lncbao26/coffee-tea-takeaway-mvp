import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  // items = mảng các món trong giỏ: [{ id, name, price, image, quantity }]
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  // Mọi thay đổi giỏ đều đi qua hàm này: cập nhật state VÀ lưu vào localStorage.
  const updateItems = (newItems) => {
    setItems(newItems)
    localStorage.setItem('cart', JSON.stringify(newItems))
  }

  const addToCart = (product) => {
    const existing = items.find((i) => i.id === product.id)
    if (existing) {
      updateItems(items.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)))
    } else {
      updateItems([
        ...items,
        { id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 },
      ])
    }
  }

  const setQuantity = (id, quantity) =>
    updateItems(items.map((i) => (i.id === id ? { ...i, quantity } : i)))

  const removeItem = (id) => updateItems(items.filter((i) => i.id !== id))

  const clearCart = () => updateItems([])

  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0)
  const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addToCart, setQuantity, removeItem, clearCart, totalQuantity, totalAmount }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)