import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type ShoppingItem = {
  id: string,
  name: string,
  quantity: number,
  purchased: boolean
}

const initialState: ShoppingItem[] = [];

const shoppingSlice = createSlice({
  name: 'shopping',
  initialState,
  reducers: {
    addItem: {
      prepare(name: string, quantity: number) {
        return {
          payload: { id: nanoid(), name, quantity, purchased: false },
        };
      },
      reducer(items, action: PayloadAction<ShoppingItem>) {
        items.push(action.payload);
      },
    },
  },
});

export const { addItem } = shoppingSlice.actions;
export default shoppingSlice.reducer;