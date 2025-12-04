# Project Constitution: gortayMobile

## Project Overview
**Name:** gortayMobile  
**Type:** React Native Mobile Application  
**Version:** 0.0.1  
**React Native Version:** 0.73.11  
**Target Platforms:** iOS & Android

## Technology Stack

### Core Framework
- **React Native:** 0.73.11
- **React:** 18.2.0
- **TypeScript:** 5.0.4
- **Node.js:** >=18

### Build & Development Tools
- **Metro Bundler:** 0.73.5 (default React Native bundler)
- **Babel:** 7.20.0+ with `@react-native/babel-preset`
- **Gradle:** For Android builds
- **CocoaPods:** For iOS dependency management
- **Xcode:** Required for iOS development
- **Android Studio:** Required for Android development

### Code Quality & Testing
- **ESLint:** 8.19.0+ with `@react-native` config
- **Prettier:** 2.8.8
- **Jest:** 29.6.3
- **React Test Renderer:** 18.2.0

## Project Structure

```
gortayMobile/
├── android/               # Android native code and build configuration
│   ├── app/
│   │   ├── src/main/     # Android main application code
│   │   └── build.gradle  # App-level Gradle configuration
│   ├── build.gradle      # Project-level Gradle configuration
│   └── gradle/           # Gradle wrapper
├── ios/                  # iOS native code and build configuration
│   ├── gortayMobile/     # iOS application
│   │   ├── AppDelegate.h/mm
│   │   ├── Info.plist
│   │   └── Images.xcassets/
│   ├── Pods/             # CocoaPods dependencies
│   ├── gortayMobile.xcodeproj/
│   └── gortayMobile.xcworkspace/
├── __tests__/            # Test files
│   └── App.test.tsx
├── App.tsx               # Root application component
├── index.js              # Application entry point
├── package.json          # Node dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── babel.config.js       # Babel configuration
├── metro.config.js       # Metro bundler configuration
├── jest.config.js        # Jest testing configuration
├── .eslintrc.js          # ESLint configuration
├── .prettierrc.js        # Prettier configuration
└── app.json              # React Native app configuration
```

## Coding Standards

### TypeScript
- **Configuration:** Extends `@react-native/typescript-config`
- **Type Safety:** Use TypeScript for all new files (.tsx for components, .ts for utilities)
- **Type Annotations:** Prefer explicit typing for props and function parameters
- **React Types:** Use `React.JSX.Element` for component return types
- **Props Types:** Use type aliases or interfaces for component props (e.g., `PropsWithChildren<{...}>`)

### Code Style (Prettier)
```javascript
{
  arrowParens: 'avoid',        // x => x instead of (x) => x
  bracketSameLine: true,       // Opening bracket on same line
  bracketSpacing: false,       // No spaces in object literals {foo: bar}
  singleQuote: true,           // Use single quotes
  trailingComma: 'all',        // Trailing commas everywhere
}
```

### Linting (ESLint)
- **Config:** Extends `@react-native` preset
- **Root:** True (this is the root ESLint config)
- **Command:** `npm run lint`

### Component Structure
```tsx
/**
 * Component description
 * @format
 */

import React from 'react';
import type {PropsWithChildren} from 'react';
import {View, Text, StyleSheet} from 'react-native';

type ComponentProps = PropsWithChildren<{
  title: string;
}>;

function Component({children, title}: ComponentProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // styles
  },
  title: {
    // styles
  },
});

export default Component;
```

### Styling Guidelines
- **StyleSheet API:** Use `StyleSheet.create()` for all styles
- **Style Organization:** Define styles at the bottom of the file
- **Naming Convention:** Use camelCase for style names (e.g., `sectionContainer`)
- **Dynamic Styles:** Use inline styles or style arrays for conditional styling
- **Theme Support:** Use `useColorScheme()` hook for dark/light mode support
- **Colors:** Use `Colors` from `react-native/Libraries/NewAppScreen` or define custom theme

### Import Organization
1. React imports
2. React Native core imports
3. Third-party libraries
4. Local components
5. Types
6. Assets

Example:
```tsx
import React from 'react';
import type {PropsWithChildren} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {Colors} from 'react-native/Libraries/NewAppScreen';
```

## Testing Standards

### Jest Configuration
- **Preset:** `react-native`
- **Test Files:** `__tests__/*.test.tsx`
- **Command:** `npm test`

### Test Structure
```tsx
/**
 * @format
 */

import 'react-native';
import React from 'react';
import {it} from '@jest/globals';
import renderer from 'react-test-renderer';

import ComponentName from '../ComponentName';

it('renders correctly', () => {
  renderer.create(<ComponentName />);
});
```

### Testing Guidelines
- Write tests for all components
- Use snapshot testing for UI components
- Test user interactions and state changes
- Mock external dependencies
- Aim for high code coverage

## File Naming Conventions

### Components
- **Format:** PascalCase
- **Extension:** `.tsx`
- **Example:** `App.tsx`, `UserProfile.tsx`

### Utilities/Helpers
- **Format:** camelCase
- **Extension:** `.ts`
- **Example:** `utils.ts`, `helpers.ts`

### Tests
- **Format:** `ComponentName.test.tsx`
- **Location:** `__tests__/` directory
- **Example:** `App.test.tsx`

### Configuration Files
- **Format:** kebab-case or standard naming
- **Examples:** `babel.config.js`, `metro.config.js`, `.eslintrc.js`

## Development Workflow

### Setup
```bash
# Install dependencies
npm install

# iOS: Install pods
cd ios && pod install && cd ..
```

### Running the App
```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

### Code Quality
```bash
# Lint code
npm run lint

# Run tests
npm test
```

### Platform-Specific Development

#### Android
- Minimum SDK: Check `android/app/build.gradle`
- Build files: Gradle-based
- Emulator: Android Studio AVD or physical device
- Hot reload: Double-tap R or Cmd+M (macOS) / Ctrl+M (Windows/Linux)

#### iOS
- Deployment target: Check `ios/gortayMobile/Info.plist`
- Build files: Xcode project/workspace
- Simulator: Xcode Simulator or physical device
- Hot reload: Cmd+R in simulator

## Best Practices

### Component Design
1. **Functional Components:** Use function components with hooks
2. **Props Typing:** Always type component props
3. **Hooks:** Use React hooks for state and lifecycle management
4. **Composition:** Prefer composition over inheritance
5. **Reusability:** Create reusable components
6. **Single Responsibility:** Each component should have one clear purpose

### Performance
1. **Memoization:** Use `React.memo()` for expensive components
2. **Callback Optimization:** Use `useCallback` for function props
3. **State Management:** Keep state as local as possible
4. **List Rendering:** Use `FlatList` or `SectionList` for long lists
5. **Image Optimization:** Optimize image sizes and use appropriate formats

### State Management
- **Local State:** Use `useState` for component-level state
- **Context:** Use React Context for shared state (when needed)
- **Future:** Consider Redux, Zustand, or Recoil for complex state management

### Navigation
- **Future Implementation:** Plan to integrate React Navigation
- **Deep Linking:** Configure for iOS and Android
- **Type Safety:** Type navigation props and routes

### Error Handling
1. Use error boundaries for component errors
2. Handle async errors with try-catch
3. Provide user-friendly error messages
4. Log errors for debugging

### Accessibility
1. Use `accessibilityLabel` for interactive elements
2. Ensure sufficient color contrast
3. Support screen readers
4. Test with TalkBack (Android) and VoiceOver (iOS)

## Version Control

### Ignore Patterns
Ensure `.gitignore` includes:
- `node_modules/`
- `ios/Pods/`
- `ios/build/`
- `android/build/`
- `android/app/build/`
- `.DS_Store`
- `*.log`

### Commit Guidelines
- Use conventional commits format
- Write clear, descriptive commit messages
- Keep commits atomic and focused
- Reference issues in commit messages

## Documentation

### Code Comments
- Use JSDoc-style comments for functions and components
- Include `@format` pragma at the top of files
- Document complex logic and business rules
- Explain "why" not "what" in comments

### README Requirements
- Setup instructions
- Running the app
- Testing procedures
- Troubleshooting tips
- Contributing guidelines

## Dependencies Management

### Adding Dependencies
```bash
# Add JavaScript dependency
npm install package-name

# For iOS: Update pods
cd ios && pod install && cd ..

# For native modules: Link if necessary
```

### Version Updates
- Review React Native upgrade helper before major updates
- Test thoroughly after dependency updates
- Update both package.json and native dependencies
- Keep React and React Native versions compatible

## Security Guidelines

1. **API Keys:** Never commit API keys or secrets
2. **Environment Variables:** Use environment configuration
3. **Data Storage:** Use secure storage for sensitive data
4. **Network Security:** Use HTTPS for all API calls
5. **Privacy:** Follow platform privacy guidelines (PrivacyInfo.xcprivacy)

## Build & Release

### Android Release
1. Configure signing in `android/app/build.gradle`
2. Generate release APK/AAB
3. Test release build thoroughly
4. Follow Google Play Store guidelines

### iOS Release
1. Configure signing in Xcode
2. Archive and validate app
3. Submit to TestFlight
4. Follow App Store guidelines

### Version Bumping
1. Update version in `package.json`
2. Update version code/name in `android/app/build.gradle`
3. Update version in `ios/gortayMobile/Info.plist`
4. Tag release in Git

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Review and fix lint warnings
- Maintain test coverage
- Update documentation
- Monitor crash reports
- Review performance metrics

### Technical Debt
- Track technical debt in issues
- Allocate time for refactoring
- Document known limitations
- Prioritize critical technical debt

## Platform Support

### Minimum Versions
- **iOS:** Check deployment target in Xcode project
- **Android:** Check minSdkVersion in build.gradle
- **Node.js:** >= 18

### Device Testing
- Test on various screen sizes
- Test on different OS versions
- Test on both platforms
- Test on physical devices, not just simulators

## Communication

### Code Review
- All changes require code review
- Review for functionality, style, and performance
- Provide constructive feedback
- Use PR templates

### Issue Tracking
- Use GitHub Issues
- Label issues appropriately
- Provide reproduction steps for bugs
- Link related issues and PRs

---

**Document Version:** 1.0  
**Last Updated:** December 3, 2025  
**Status:** Active

This constitution should be reviewed and updated as the project evolves.
