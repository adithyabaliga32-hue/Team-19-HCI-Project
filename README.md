ServeFlow
**Team 19 | HCI Project**

Link to Demo Video: https://youtube.com/shorts/ir2aWl1g7yc?feature=share

Overview and Purpose
ServeFlow is a mobile beverage-ordering interface focused on identifying and resolving ingredient conflicts during customization. It helps customers communicate dietary preferences clearly before submitting an order, reducing the need for staff to clarify ambiguous modifications and remake drinks.

The central solution is a contextual confirmation prompt. For example, selecting oat milk while dairy whipped cream remains selected prompts the customer to switch to vegan whip. The interface also uses dietary tags to identify conflicting ingredients when ordering for multiple people.

The project demonstrates this solution through three tasks: a quick order from the saved Oat Latte, a moderate drink customization, and a complex group order. Home lets customers quickly order their saved drinks and add/edit group members and Menu shows sample drinks for the selected restaurant. Menu items and prices are illustrative prototype data. The Profile tab lets a customer manage dietary preferences. Individual group-member tags drive the group-order conflict checks, and the saved-order badges reflect the Profile selections.

How the UI Functions
Customers select beverages, review dietary information, customize ingredients, and check their order before payment. When a supported customization conflicts with dietary preferences or another ingredient selection, the UI displays a prompt or warning and asks user to reolve the problem before adding the drink to cart.

For example:
You selected 2% milk but have vegan tag selected. The customize screen greys out the "Add" button and shows a message telling the user which selection conflicts with which dietary tag. Selecting Switch to oat milk resolves the illustrated dairy-topping conflict. In the group task, dietary tags belong to individual participants so ingredient checks can apply to the correct person.

Tasks:
1) Simple task: Go to the profile screen to review your dietary restrictions. Then head back to the homescreen and re-order the saved drink.
2) Head over to the menu screen and select a drink of your choice to customize. Try different combinations in the customize screen and see if you can trigger a conflict. After selecting a drink and resolving any conflicts, add it to your cart and place your order.
3) You want to order drinks for yourself and your friends. Find the group members section in the homescreen and add your friends. Set their dietary restrictions, then order drinks for everyone in the group.

## Run ServeFlow locally

### Prerequisites
- Node.js and npm.
- For Android: Android Studio with the Android SDK, plus an emulator or an Android device with USB debugging enabled.
- For iOS: macOS with Xcode and an iOS Simulator or connected device. Local iOS builds are not supported on Windows.

### Install and start
From the project root, install the locked dependencies and start Expo:

```sh
npm ci
npm run start
```

When the Expo development server is ready, use its terminal shortcuts to open the app:

- Press `w` to run the web version in a browser.
- Press `a` to build and open the Android app in an emulator or connected device.
- Press `i` to build and open the iOS app in the iOS Simulator (macOS only).

You can also start a platform directly with `npm run web`, `npm run android`, or `npm run ios`. The native commands require the platform tooling listed above. Keep the development server running while using the app.

The app opens directly to its home screen; no sign-in is required. Menu items and prices are sample prototype data. The saved Oat Latte and profile preferences are in-memory demonstration data and may reset when the app restarts.

### Useful checks
```sh
npm run lint
npm run typecheck
```
