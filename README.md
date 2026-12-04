# Tote

Tote is a mobile shopping list for **Task 4 — React Native Shopping List App**. Add what you need, check items off as you shop, and pick up where you left off the next time you open the app. The interface uses a mint palette, an animated basket splash, and native Liquid Glass controls on supported iPhones.

## What you can do

- Add a grocery item with a name and quantity.
- Tap a row to mark an item as purchased or undo the checkmark.
- Use the pencil to edit an item and the trash icon to delete it after confirming.
- Close and reopen the app to get back your list, including quantities and checkmarks.
- See a short confirmation after an add, edit, or delete. The form explains invalid input, and a failed save offers a retry.

## Run Tote locally

You’ll need Git, Node.js **22.13 or later**, and an Expo Go version compatible with **Expo SDK 58**. [Expo SDK 58 requirements](https://docs.expo.dev/versions/v58.0.0/)

```powershell
git clone https://github.com/Kgwale-NN/tote.git
cd tote
npm.cmd ci
npm.cmd start
```

On macOS or Linux, use `npm ci` and `npm start`. Connect your phone and computer to the same Wi-Fi network. Scan the terminal’s QR code with **Camera** on iPhone or the **Expo Go** scanner on Android. Press `a` to open an Android emulator, or `i` to open an iOS Simulator on a Mac with Xcode. [Expo device setup](https://docs.expo.dev/get-started/start-developing/)

Native Liquid Glass is available on supported iPhones running iOS 26 or later. Other devices use the app’s mint fallback for the controls. [Expo GlassEffect](https://docs.expo.dev/versions/v58.0.0/sdk/glass-effect/)

## User guide

1. Tap **+ Add item**, type a name, and enter a whole-number quantity of **1 or more**. Tap **Add to list**.
2. Tap the item’s row to check it off. A checkmark appears and the name is crossed out. Tap the row again to undo it.
3. Tap the **pencil**, update the name or quantity, and tap **Save changes**. Use **Cancel** or tap outside the form to leave the item as it was.
4. Tap the **trash icon**, then tap **Delete** to remove the item or **Cancel** to keep it.
5. Reopen Tote on the same device to see your saved list. The list is stored locally on that device.

The item controls have screen-reader labels, and the checkbox announces whether the item is purchased.

## How the code fits together

Tote uses **React Native and TypeScript** for the screen and reusable components, **Redux Toolkit and React Redux** for the active list, and **AsyncStorage** for keeping a local copy between sessions.

| Location | Job |
| --- | --- |
| [`index.ts`](index.ts) and [`App.tsx`](App.tsx) | Start the app, connect the Redux store, and show the splash while opening the app. |
| [`src/screens/`](src/screens/) | Display the animated splash and shopping list. |
| [`src/components/`](src/components/) | Hold reusable pieces, including the item form, grocery row, glass buttons, and feedback message. |
| [`src/store/`](src/store/) | Define the shopping item data and the actions that add, edit, check, or delete items. |
| [`src/storage/`](src/storage/) | Load the saved list before the app starts writing changes. |

For example, tapping **Add to list** sends an action to Redux. The reducer adds the item, the screen displays it, and AsyncStorage saves the updated list.

## Check the app

Run the automated integration tests and the TypeScript check from the project folder:

```powershell
npm.cmd test
npx.cmd tsc --noEmit
```

The [integration tests](tests/shoppingList.test.cjs) send actions to a Redux store with Tote’s real reducer. They also use in-memory storage to check that the latest list is restored and a failed write can be retried. On macOS or Linux, use `npm test` and `npx tsc --noEmit`.

Use the following checks in Expo Go to review the app on a phone.

| Try this | Expected result |
| --- | --- |
| Save a blank name or a quantity of `0`. | The form stays open and explains what to fix. |
| Add Apples with quantity `3` and Milk with quantity `1`. | Both items appear with their own quantities. |
| Check off Apples, then edit its quantity to `5`. | Apples stays checked and Milk is unchanged. |
| Close and reopen Tote. | Both items and the new quantity are restored. |
| Tap the trash icon for Apples and choose **Cancel**, then try again and confirm **Delete**. | Cancel keeps Apples. Confirming removes Apples and shows a short confirmation. |
| Remove the final item. | The centred empty state and **+ Add item** button return. |
