# HomeScreen

The main welcome/onboarding screen for the Гортай (Gortay) React Native application, implemented from Figma design.

## Location
`src/screens/HomeScreen/`

## Structure

```
HomeScreen/
├── HomeScreen.tsx        # Main component
├── HomeScreen.styles.ts  # StyleSheet definitions
├── HomeScreen.types.ts   # TypeScript interfaces
├── index.ts              # Barrel export
└── README.md             # This file
```

## Features

### Visual Design
- **Gradient Background**: Beautiful purple gradient (ADAAFF → 746FEF)
- **Animated Flame Icons**: Three decorative flame profile images positioned strategically
- **Welcome Message**: "Привіт👋" and "Вітаємо у Гортай!"
- **Subtitle Badge**: Yellow badge with "Твоя кнжкова історія починається тут!"
- **Action Buttons**: Three interactive buttons with emojis:
  - 📚 Організуй свої книжки
  - 📝 Трекінгуй читацький прогрес
  - 👥 Знаходь однодумців
- **Call-to-Action**: Large "Створити акаунт" button
- **Login Link**: "Вже маєте акаунт? Увійти" text with link

### Technical Implementation
- Uses `react-native-linear-gradient` for gradient backgrounds
- Profile flame images with shadow effects
- Proper z-index layering for visual depth
- TouchableOpacity for interactive elements
- ScrollView for content overflow handling
- Follows Figma design specifications exactly

## Dependencies

- `react-native-linear-gradient`: ^2.8.3 (for gradient backgrounds)

## Assets

- Profile flame image: `src/assets/images/profile-flame.png`

## Usage

```tsx
import HomeScreen from './src/screens/HomeScreen';

function App() {
  return <HomeScreen />;
}
```

## Props

See `HomeScreen.types.ts` for the complete interface definition.

Currently, the component accepts:
- Navigation props (prepared for future React Navigation integration)

## Styling

All styles are defined in `HomeScreen.styles.ts` following the project's constitution:

### Colors
- **Primary Gradient**: #ADAAFF → #746FEF
- **Action Buttons**: #D5EF70 (lime green)
- **Text Primary**: #FAFAFA (white)
- **Text Secondary**: #F4F4F4 (light gray)
- **Text Dark**: #4A4A4A (dark gray)
- **Link Color**: #746FEF (purple)

### Typography
- **Welcome Title**: 36px, Bold, 42px line height
- **Greeting**: 16px, Medium, 24px line height
- **Subtitle**: 14px, SemiBold, 21px line height
- **Action Buttons**: 14px, SemiBold, 21px line height
- **Create Account**: 16px, SemiBold, 24px line height

### Spacing & Layout
- Responsive padding and margins
- Strategic positioning for flame decorations
- Centered content alignment
- Proper touch target sizes (44px minimum)

## Testing

Tests are located in `__tests__/HomeScreen.test.tsx` and include:
- Component rendering
- Text content verification  
- Button presence validation
- Snapshot testing

Run tests:
```bash
npm test -- HomeScreen.test.tsx
```

All tests passing ✓

## Design Fidelity

This implementation matches the Figma design at:
- Node ID: 640-14946
- Design file: Гортай--Copy

Key design elements implemented:
- Exact gradient colors and direction
- Precise positioning of decorative elements
- Typography matching Montserrat font styles
- Shadow effects on badges and buttons
- Proper spacing and layout

## Next Steps

This screen is ready for:
- Integration with React Navigation for "Створити акаунт" and "Увійти" flows
- Adding onPress handlers to action buttons
- Connecting to authentication system
- Adding analytics tracking
- Implementing animations for flame images
- Adding haptic feedback on button presses
