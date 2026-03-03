export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );