const assert = require('node:assert/strict');
const test = require('node:test');
const { configureStore } = require('@reduxjs/toolkit');

const {
  default: shoppingReducer,
  addItem,
  deleteItem,
  editItem,
  restoreItems,
  togglePurchased,
} = require('../src/store/shoppingSlice.ts');
const { loadShoppingItems, watchShoppingItems } = require('../src/storage/shoppingStorage.ts');

function createStore() {
  return configureStore({ reducer: { shopping: shoppingReducer } });
}

function createMemoryStorage(initialValue = null) {
  const values = new Map();
  if (initialValue !== null) values.set('tote.shopping-list.v1', initialValue);

  return {
    async getItem(key) {
      return values.get(key) ?? null;
    },
    async setItem(key, value) {
      values.set(key, value);
    },
  };
}

test('adds, checks, edits, and deletes an item without changing its neighbour', () => {
  const store = createStore();

  store.dispatch(addItem('Apples', 3));
  store.dispatch(addItem('Milk', 1));
  const [apples, milk] = store.getState().shopping;
  assert.equal(apples.quantity, 3);
  assert.equal(apples.purchased, false);
  assert.notEqual(apples.id, milk.id);

  store.dispatch(togglePurchased(apples.id));
  store.dispatch(editItem({ id: apples.id, name: 'Green apples', quantity: 5 }));
  assert.deepEqual(store.getState().shopping, [
    { id: apples.id, name: 'Green apples', quantity: 5, purchased: true },
    milk,
  ]);

  store.dispatch(togglePurchased(apples.id));
  assert.equal(store.getState().shopping[0].purchased, false);
  store.dispatch(deleteItem(apples.id));
  assert.deepEqual(store.getState().shopping, [milk]);
});

test('restores the latest list after rapid changes and keeps writes in order', { timeout: 2000 }, async (t) => {
  const storage = createMemoryStorage();
  const store = createStore();
  const firstWrite = Promise.withResolvers();
  const finished = Promise.withResolvers();
  const outcomes = [];
  const write = storage.setItem;
  let startedWrites = 0;

  storage.setItem = async (key, value) => {
    startedWrites += 1;
    if (startedWrites === 1) await firstWrite.promise;
    await write(key, value);
  };

  const connection = watchShoppingItems(store, storage, (failed) => {
    outcomes.push(failed);
    if (outcomes.length === 3) finished.resolve();
  });
  t.after(connection.unsubscribe);

  assert.deepEqual(await loadShoppingItems(storage), []);
  assert.equal(startedWrites, 0);
  store.dispatch(addItem('Apples', 3));
  const [apples] = store.getState().shopping;
  store.dispatch(togglePurchased(apples.id));
  store.dispatch(editItem({ id: apples.id, name: 'Apples', quantity: 5 }));

  await Promise.resolve();
  assert.equal(startedWrites, 1);
  firstWrite.resolve();
  await finished.promise;
  assert.deepEqual(outcomes, [false, false, false]);

  const reopenedStore = createStore();
  reopenedStore.dispatch(restoreItems(await loadShoppingItems(storage)));
  assert.deepEqual(reopenedStore.getState().shopping, [
    { id: apples.id, name: 'Apples', quantity: 5, purchased: true },
  ]);
});

test('reports a failed save and writes the current list when retried', { timeout: 2000 }, async (t) => {
  const storage = createMemoryStorage();
  const store = createStore();
  const failure = Promise.withResolvers();
  const outcomes = [];
  const write = storage.setItem;
  let failOnce = true;

  storage.setItem = async (key, value) => {
    if (failOnce) {
      failOnce = false;
      throw new Error('Storage unavailable');
    }
    await write(key, value);
  };

  const connection = watchShoppingItems(store, storage, (failed) => {
    outcomes.push(failed);
    failure.resolve(failed);
  });
  t.after(connection.unsubscribe);

  store.dispatch(addItem('Milk', 1));
  assert.equal(await failure.promise, true);
  assert.deepEqual(await loadShoppingItems(storage), []);
  await connection.retrySave();
  assert.deepEqual(outcomes, [true, false]);
  assert.deepEqual(await loadShoppingItems(storage), store.getState().shopping);
});

test('rejects a saved list with invalid item data', async () => {
  const storage = createMemoryStorage(JSON.stringify([
    { id: 'apples', name: 'Apples', quantity: 0, purchased: false },
  ]));

  await assert.rejects(loadShoppingItems(storage), /saved shopping list is invalid/);
});
