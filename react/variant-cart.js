export function makeAddToCart(setCartItems) {
  const addToCart = (product, quantity = 1, variant = null) => {
    setCartItems((prev) => {
      const key = variant ? `${product.id}-${variant.vid}` : product.id;
      const existing = prev.find((i) => i.cartKey === key);

      if (existing) {
        return prev.map((i) =>
          i.cartKey === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }

      return [
        ...prev,
        {
          cartKey: key,
          id: product.id,
          name: product.name,
          price: variant?.price ?? product.price,
          image: product.images?.[0] || '',
          sku: variant?.sku || product.sku,
          vid: variant?.vid || product.variants?.[0]?.vid || '',
          variant: variant?.name || 'Standard',
          quantity,
        },
      ];
    });
  };


return addToCart
}
