import type { store } from '../store';
import type { ShoppingItem } from '../store/shoppingSlice';

const STORAGE_KEY = 'tote.shopping-list.v1';

type ShoppingStorage = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};

function isShoppingItem(value: unknown): value is ShoppingItem {
  if (typeof value !== 'object' || value === null) return false;

  const item = value as Partial<ShoppingItem>;

  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.quantity === 'number' &&
    Number.isSafeInteger(item.quantity) &&
    item.quantity >= 1 &&
    typeof item.purchased === 'boolean'
  );
}

export async function loadShoppingItems(storage: ShoppingStorage): Promise<ShoppingItem[]> {
  const saved = await storage.getItem(STORAGE_KEY);
  if (saved === null) return [];

  const items: unknown = JSON.parse(saved);
  if (!Array.isArray(items) || !items.every(isShoppingItem)) {
    throw new Error('The saved shopping list is invalid.');
  }

  return items;
}

export function watchShoppingItems(
  shoppingStore: typeof store,
  storage: ShoppingStorage,
  onSaveError: (failed: boolean) => void,
) {
  let latestItems = shoppingStore.getState().shopping;
  let pendingSave = Promise.resolve();

  function save(items: ShoppingItem[]) {
    // Finish older writes first so they cannot overwrite a newer list.
    pendingSave = pendingSave.then(async () => {
      try {
        await storage.setItem(STORAGE_KEY, JSON.stringify(items));
        onSaveError(false);
      } catch {
        onSaveError(true);
      }
    });
    return pendingSave;
  }

  const unsubscribe = shoppingStore.subscribe(() => {
    const items = shoppingStore.getState().shopping;
    if (items === latestItems) return;

    latestItems = items;
    void save(items);
  });

  return { unsubscribe, retrySave: () => save(latestItems) };
}
