# 🅿️ ParkRent — FSD Architecture for React Native

> Feature-Sliced Design for a Car Parking Place Rental App

---

Layout reference - https://www.figma.com/design/4MI8XzbVx6ccWCrXyft52p/Parking-App--Community-?node-id=1-195&t=WaOCIXV6Nc4gcS8C-0

<img width="1376" height="768" alt="ParkRent demo" src="https://github.com/user-attachments/assets/143a675b-d62f-4bf6-a01d-e59df047ef56" />


## 📐 Core FSD Layers (bottom → top dependency direction)

```
src/
├── app/                    # App initialization, providers, navigation root
├── processes/              # Cross-feature flows (checkout, auth flow)
├── pages/                  # Screen compositions
├── widgets/                # Independent composite UI blocks
├── features/               # User interactions / use-cases
├── entities/               # Business domain models & local state
└── shared/                 # Reusable infra: UI kit, utils, API, configs
```

---

## 🗂️ Full Directory Tree

```
src/
│
├── app/
│   ├── index.tsx                        # Entry point, registers everything
│   ├── providers/
│   │   ├── AppProvider.tsx              # Combines all providers
│   │   ├── ThemeProvider.tsx            # Light/dark theme
│   │   ├── QueryProvider.tsx            # React Query / TanStack
│   │   ├── NotificationProvider.tsx     # Push notifications (expo-notifications)
│   │   └── AuthProvider.tsx             # Auth state context
│   ├── navigation/
│   │   ├── RootNavigator.tsx            # Auth ↔ Main switch
│   │   ├── AuthStack.tsx                # Onboarding → Login → Register
│   │   ├── MainTabs.tsx                 # Bottom tab navigator
│   │   ├── HomeStack.tsx                # Map → Spot Detail → Booking
│   │   ├── ProfileStack.tsx             # Profile → Settings → History
│   │   └── types.ts                     # Navigation param types
│   └── store/
│       ├── rootReducer.ts
│       └── store.ts                     # Redux Toolkit store setup
│
├── processes/
│   ├── booking-checkout/
│   │   ├── index.ts
│   │   ├── model/
│   │   │   ├── bookingMachine.ts        # XState machine (step flow)
│   │   │   └── selectors.ts
│   │   └── ui/
│   │       └── BookingFlow.tsx          # Multi-step booking orchestrator
│   ├── auth/
│   │   ├── index.ts
│   │   ├── model/
│   │   │   └── authFlow.ts              # Login → OTP → Complete flow
│   │   └── ui/
│   │       └── AuthGate.tsx
│   └── onboarding/
│       ├── index.ts
│       └── ui/
│           └── OnboardingFlow.tsx       # Swipeable intro screens
│
├── pages/
│   ├── splash/
│   │   └── ui/SplashPage.tsx
│   ├── onboarding/
│   │   └── ui/OnboardingPage.tsx
│   ├── auth/
│   │   ├── ui/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   └── OtpVerificationPage.tsx
│   ├── home/
│   │   ├── ui/
│   │   │   └── HomePage.tsx             # Map + search bar + nearby spots
│   │   └── index.ts
│   ├── spot-detail/
│   │   ├── ui/
│   │   │   └── SpotDetailPage.tsx       # Photos, amenities, pricing, reviews
│   │   └── index.ts
│   ├── booking/
│   │   ├── ui/
│   │   │   ├── SelectTimePage.tsx       # Date/time picker
│   │   │   ├── SelectSpotPage.tsx       # Floor map selector
│   │   │   ├── PaymentPage.tsx          # Payment method + summary
│   │   │   └── BookingConfirmPage.tsx   # Success screen + QR
│   ├── my-bookings/
│   │   ├── ui/
│   │   │   ├── MyBookingsPage.tsx       # Active + past bookings list
│   │   │   └── BookingDetailPage.tsx    # Single booking detail + QR
│   ├── search/
│   │   ├── ui/
│   │   │   └── SearchPage.tsx           # Filter + results list
│   ├── profile/
│   │   ├── ui/
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── EditProfilePage.tsx
│   │   │   └── VehiclesPage.tsx         # Manage registered vehicles
│   ├── notifications/
│   │   └── ui/
│   │       └── NotificationsPage.tsx
│   └── settings/
│       └── ui/
│           └── SettingsPage.tsx
│
├── widgets/
│   ├── parking-map/
│   │   ├── ui/
│   │   │   ├── ParkingMap.tsx           # react-native-maps wrapper with spot markers
│   │   │   ├── SpotMarker.tsx           # Custom map pin (available/taken/selected)
│   │   │   └── MapControls.tsx          # Locate me, zoom, filter toggles
│   │   ├── model/
│   │   │   └── useMapSpots.ts           # Fetches + clusters nearby spots
│   │   └── index.ts
│   ├── spot-card/
│   │   ├── ui/
│   │   │   ├── SpotCard.tsx             # Card shown in bottom sheet / list
│   │   │   └── SpotCardSkeleton.tsx
│   │   └── index.ts
│   ├── booking-summary/
│   │   ├── ui/
│   │   │   └── BookingSummaryCard.tsx   # Duration, price breakdown, spot info
│   │   └── index.ts
│   ├── bottom-sheet-spot-preview/
│   │   ├── ui/
│   │   │   └── SpotPreviewSheet.tsx     # Gorhom bottom sheet with spot info
│   │   └── index.ts
│   ├── search-bar/
│   │   ├── ui/
│   │   │   └── SearchBar.tsx            # Location autocomplete input
│   │   └── index.ts
│   ├── filter-panel/
│   │   ├── ui/
│   │   │   └── FilterPanel.tsx          # Price, distance, type, amenities filters
│   │   └── index.ts
│   ├── header/
│   │   ├── ui/
│   │   │   └── AppHeader.tsx
│   │   └── index.ts
│   └── tab-bar/
│       ├── ui/
│       │   └── CustomTabBar.tsx         # Custom bottom tab bar design
│       └── index.ts
│
├── features/
│   ├── auth/
│   │   ├── login-with-phone/
│   │   │   ├── ui/LoginForm.tsx
│   │   │   ├── model/useLoginWithPhone.ts
│   │   │   └── index.ts
│   │   ├── verify-otp/
│   │   │   ├── ui/OtpInput.tsx
│   │   │   ├── model/useVerifyOtp.ts
│   │   │   └── index.ts
│   │   ├── login-with-google/
│   │   │   ├── ui/GoogleSignInButton.tsx
│   │   │   ├── model/useGoogleSignIn.ts
│   │   │   └── index.ts
│   │   └── logout/
│   │       ├── ui/LogoutButton.tsx
│   │       └── model/useLogout.ts
│   │
│   ├── spot/
│   │   ├── search-spots/
│   │   │   ├── ui/SpotSearchInput.tsx
│   │   │   ├── model/useSearchSpots.ts  # Debounced search + geocoding
│   │   │   └── index.ts
│   │   ├── filter-spots/
│   │   │   ├── ui/FilterChips.tsx
│   │   │   ├── model/
│   │   │   │   ├── filterSlice.ts       # Redux slice for active filters
│   │   │   │   └── useFilterSpots.ts
│   │   │   └── index.ts
│   │   ├── toggle-favorite/
│   │   │   ├── ui/FavoriteButton.tsx
│   │   │   ├── model/useToggleFavorite.ts
│   │   │   └── index.ts
│   │   └── rate-spot/
│   │       ├── ui/RatingModal.tsx
│   │       ├── model/useRateSpot.ts
│   │       └── index.ts
│   │
│   ├── booking/
│   │   ├── select-time-slot/
│   │   │   ├── ui/TimeSlotPicker.tsx    # Calendar + time range picker
│   │   │   ├── model/useAvailability.ts
│   │   │   └── index.ts
│   │   ├── select-vehicle/
│   │   │   ├── ui/VehicleSelector.tsx
│   │   │   ├── model/useSelectVehicle.ts
│   │   │   └── index.ts
│   │   ├── select-payment/
│   │   │   ├── ui/PaymentMethodPicker.tsx
│   │   │   ├── model/usePaymentMethod.ts
│   │   │   └── index.ts
│   │   ├── apply-promo/
│   │   │   ├── ui/PromoCodeInput.tsx
│   │   │   ├── model/useApplyPromo.ts
│   │   │   └── index.ts
│   │   ├── confirm-booking/
│   │   │   ├── ui/ConfirmBookingButton.tsx
│   │   │   ├── model/useConfirmBooking.ts
│   │   │   └── index.ts
│   │   ├── cancel-booking/
│   │   │   ├── ui/CancelBookingButton.tsx
│   │   │   ├── model/useCancelBooking.ts
│   │   │   └── index.ts
│   │   └── extend-booking/
│   │       ├── ui/ExtendTimeModal.tsx
│   │       ├── model/useExtendBooking.ts
│   │       └── index.ts
│   │
│   ├── payment/
│   │   ├── add-card/
│   │   │   ├── ui/AddCardForm.tsx       # Stripe CardField integration
│   │   │   ├── model/useAddCard.ts
│   │   │   └── index.ts
│   │   └── top-up-wallet/
│   │       ├── ui/TopUpModal.tsx
│   │       ├── model/useTopUpWallet.ts
│   │       └── index.ts
│   │
│   ├── profile/
│   │   ├── edit-profile/
│   │   │   ├── ui/EditProfileForm.tsx
│   │   │   ├── model/useEditProfile.ts
│   │   │   └── index.ts
│   │   ├── manage-vehicles/
│   │   │   ├── ui/
│   │   │   │   ├── VehicleList.tsx
│   │   │   │   └── AddVehicleForm.tsx
│   │   │   ├── model/useVehicles.ts
│   │   │   └── index.ts
│   │   └── upload-avatar/
│   │       ├── ui/AvatarUploader.tsx
│   │       ├── model/useUploadAvatar.ts
│   │       └── index.ts
│   │
│   └── notifications/
│       ├── toggle-notifications/
│       │   ├── ui/NotificationToggle.tsx
│       │   └── model/useNotificationSettings.ts
│       └── mark-as-read/
│           └── model/useMarkNotificationsRead.ts
│
├── entities/
│   ├── user/
│   │   ├── model/
│   │   │   ├── types.ts                 # User, UserProfile interfaces
│   │   │   ├── userSlice.ts             # Redux slice
│   │   │   ├── selectors.ts
│   │   │   └── api.ts                   # RTK Query endpoints: getMe, updateMe
│   │   ├── ui/
│   │   │   ├── UserAvatar.tsx
│   │   │   └── UserBadge.tsx
│   │   └── index.ts
│   │
│   ├── spot/
│   │   ├── model/
│   │   │   ├── types.ts                 # ParkingSpot, SpotAmenity, SpotStatus
│   │   │   ├── spotSlice.ts
│   │   │   ├── selectors.ts
│   │   │   └── api.ts                   # getSpots, getSpotById, getAvailability
│   │   ├── ui/
│   │   │   ├── SpotStatusBadge.tsx      # Available / Occupied / Reserved
│   │   │   ├── SpotAmenityIcon.tsx      # EV charging, covered, CCTV, etc.
│   │   │   └── SpotPriceTag.tsx
│   │   └── index.ts
│   │
│   ├── booking/
│   │   ├── model/
│   │   │   ├── types.ts                 # Booking, BookingStatus, TimeSlot
│   │   │   ├── bookingSlice.ts
│   │   │   ├── selectors.ts
│   │   │   └── api.ts                   # createBooking, getBookings, cancelBooking
│   │   ├── ui/
│   │   │   ├── BookingStatusBadge.tsx   # Active / Upcoming / Completed / Cancelled
│   │   │   └── BookingQRCode.tsx        # QR for entry/exit
│   │   └── index.ts
│   │
│   ├── vehicle/
│   │   ├── model/
│   │   │   ├── types.ts                 # Vehicle, VehicleType
│   │   │   ├── vehicleSlice.ts
│   │   │   └── api.ts
│   │   ├── ui/
│   │   │   ├── VehicleCard.tsx
│   │   │   └── VehicleTypeIcon.tsx
│   │   └── index.ts
│   │
│   ├── payment/
│   │   ├── model/
│   │   │   ├── types.ts                 # PaymentMethod, Transaction, Wallet
│   │   │   ├── paymentSlice.ts
│   │   │   └── api.ts                   # getPaymentMethods, getTransactions
│   │   ├── ui/
│   │   │   ├── PaymentMethodCard.tsx    # Visa/Mastercard/Wallet display
│   │   │   └── TransactionRow.tsx
│   │   └── index.ts
│   │
│   ├── review/
│   │   ├── model/
│   │   │   ├── types.ts                 # Review, Rating
│   │   │   └── api.ts
│   │   ├── ui/
│   │   │   ├── ReviewCard.tsx
│   │   │   └── StarRating.tsx
│   │   └── index.ts
│   │
│   └── notification/
│       ├── model/
│       │   ├── types.ts                 # AppNotification, NotificationType
│       │   ├── notificationSlice.ts
│       │   └── api.ts
│       ├── ui/
│       │   └── NotificationItem.tsx
│       └── index.ts
│
└── shared/
    ├── api/
    │   ├── baseApi.ts                   # RTK Query base with auth headers
    │   ├── httpClient.ts                # Axios instance
    │   └── endpoints.ts                 # All API URL constants
    ├── config/
    │   ├── env.ts                       # Expo Constants env vars
    │   ├── maps.ts                      # Google Maps API key, region defaults
    │   └── stripe.ts                    # Stripe publishable key
    ├── lib/
    │   ├── storage/
    │   │   └── secureStorage.ts         # expo-secure-store wrapper
    │   ├── location/
    │   │   └── useCurrentLocation.ts    # expo-location hook
    │   ├── analytics/
    │   │   └── analytics.ts             # Mixpanel/Amplitude wrapper
    │   ├── push/
    │   │   └── pushNotifications.ts     # expo-notifications setup
    │   └── payments/
    │       └── stripe.ts                # @stripe/stripe-react-native setup
    ├── hooks/
    │   ├── useDebounce.ts
    │   ├── usePermissions.ts
    │   ├── useBottomSheet.ts
    │   └── useKeyboardAvoid.ts
    ├── ui/
    │   ├── components/
    │   │   ├── Button/
    │   │   │   ├── Button.tsx
    │   │   │   └── Button.types.ts
    │   │   ├── Input/
    │   │   │   ├── TextInput.tsx
    │   │   │   └── PhoneInput.tsx
    │   │   ├── Card/
    │   │   │   └── Card.tsx
    │   │   ├── Modal/
    │   │   │   └── BottomModal.tsx
    │   │   ├── Typography/
    │   │   │   └── Text.tsx             # Typed variants: h1/h2/body/caption
    │   │   ├── Skeleton/
    │   │   │   └── Skeleton.tsx
    │   │   ├── Badge/
    │   │   │   └── Badge.tsx
    │   │   ├── Divider/
    │   │   │   └── Divider.tsx
    │   │   ├── Icon/
    │   │   │   └── Icon.tsx             # Wrapped @expo/vector-icons
    │   │   ├── Image/
    │   │   │   └── FastImage.tsx        # react-native-fast-image wrapper
    │   │   ├── Screen/
    │   │   │   └── Screen.tsx           # SafeAreaView + KeyboardAvoid wrapper
    │   │   └── EmptyState/
    │   │       └── EmptyState.tsx
    │   └── theme/
    │       ├── colors.ts
    │       ├── typography.ts
    │       ├── spacing.ts
    │       ├── shadows.ts
    │       ├── borderRadius.ts
    │       └── index.ts
    └── utils/
        ├── format/
        │   ├── formatPrice.ts           # "$3.50/hr"
        │   ├── formatDuration.ts        # "2h 30m"
        │   └── formatDistance.ts        # "1.2 km"
        ├── validation/
        │   ├── schemas.ts               # Zod schemas
        │   └── validators.ts
        ├── geo/
        │   └── calculateDistance.ts     # Haversine formula
        └── date/
            └── dateHelpers.ts           # date-fns wrappers
```

---

## 🔑 Key Architecture Decisions & Nuances

### 1. State Management Strategy
- **Redux Toolkit** for global persistent state: auth, user, active booking, filters
- **React Query (TanStack Query)** for server state: spots, bookings list, reviews
- **Local useState/useReducer** for ephemeral UI state within features
- **XState** for the multi-step booking flow (process layer)

### 2. API Layer (RTK Query)
- Single `baseApi` in `shared/api` — all entities inject their endpoints
- Automatic cache invalidation: booking creation invalidates spots availability
- Optimistic updates for: favorites toggle, booking status changes

### 3. Navigation Architecture
- React Navigation v6 with typed params
- Deep linking for booking confirmation QR scans
- Auth gate at RootNavigator level (no page-level guards)

### 4. The Booking Flow (Process Layer)
The checkout is the most complex flow — it spans multiple pages:
```
SelectTime → SelectSpot → SelectVehicle → Payment → Confirm
```
XState machine owns step state + data. Pages are just UI consumers of the machine context.

### 5. Map Performance
- Cluster markers client-side with `react-native-maps-super-cluster`
- Only fetch spots within the visible map region (bbox query)
- Virtualized list for search results

### 6. Dependency Rule (CRITICAL)
```
app → pages → widgets → features → entities → shared
```
- `shared` imports NOTHING from above layers
- `entities` import only from `shared`
- `features` import from `entities` + `shared`
- Cross-entity imports are FORBIDDEN — use a feature or process to orchestrate

---

## 📦 Key Dependencies

| Package | Purpose |
|---|---|
| `react-navigation` v6 | Navigation |
| `@reduxjs/toolkit` | State management |
| `@tanstack/react-query` | Server state |
| `xstate` | Booking flow machine |
| `react-native-maps` | Map rendering |
| `@gorhom/bottom-sheet` | Spot preview sheet |
| `@stripe/stripe-react-native` | Payments |
| `expo-location` | GPS |
| `expo-notifications` | Push notifications |
| `expo-secure-store` | Token storage |
| `react-native-fast-image` | Cached image loading |
| `zod` | Schema validation |
| `date-fns` | Date utilities |
| `react-hook-form` | Form management |

---

## 🧩 Entity Type Contracts

```typescript
// entities/spot/model/types.ts
export interface ParkingSpot {
  id: string;
  ownerId: string;
  title: string;
  address: string;
  coordinates: { lat: number; lng: number };
  photos: string[];
  pricePerHour: number;
  pricePerDay?: number;
  amenities: SpotAmenity[];
  status: 'available' | 'occupied' | 'reserved';
  rating: number;
  reviewCount: number;
  vehicleTypes: VehicleType[];
  floorLevel?: string;
  operatingHours: { open: string; close: string }[];
}

// entities/booking/model/types.ts
export interface Booking {
  id: string;
  spotId: string;
  userId: string;
  vehicleId: string;
  startTime: string;        // ISO 8601
  endTime: string;
  totalPrice: number;
  status: BookingStatus;
  qrCode: string;
  paymentMethodId: string;
  promoCode?: string;
  createdAt: string;
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'active'
  | 'completed'
  | 'cancelled'
  | 'expired';
```

---

*Generated for ParkRent RN App — FSD v2 compliant*
