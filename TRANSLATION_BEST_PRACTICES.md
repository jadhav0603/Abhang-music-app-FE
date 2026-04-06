# 🎓 Developer Guide: Proper Translation Implementation

## Quick Reference

### ✅ The Correct Pattern
```tsx
import { useI18n } from '../../utils/i18n';

const MyComponent = () => {
  const { t } = useI18n();  // Call once at component top
  
  return (
    <Text>{t('myKey')}</Text>  // Always call directly in render
  );
};
```

### ❌ Common Mistakes to Avoid
```tsx
// ❌ WRONG: Storing in useState
const [label] = useState(() => t('myKey'));
return <Text>{label}</Text>;  // Won't update on language change

// ❌ WRONG: Not using hook
return <Text>Hardcoded String</Text>;  // Never translates

// ❌ WRONG: Assigning outside render
const label = t('myKey');  // Might not update
return <Text>{label}</Text>;

// ❌ WRONG: Missing dependency
useEffect(() => {
  setTitle(t('title'));
}, []);  // Missing 't' in dependency array
```

---

## Complete Example: Proper Screen Implementation

### Complete Working Example
```tsx
import React, { useCallback, useMemo } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useI18n } from '../../utils/i18n';
import { useAppTheme } from '../../hooks/useAppTheme';
import { createStyles } from './styles';

const MyScreen = () => {
  // 1️⃣ Get translations
  const { t } = useI18n();
  
  // 2️⃣ Get other hooks
  const { colors } = useAppTheme();
  const navigation = useNavigation();
  
  // 3️⃣ Create memoized styles (should include colors as dependency)
  const styles = useMemo(() => createStyles(colors), [colors]);
  
  // 4️⃣ Create callbacks with dependencies
  const handlePress = useCallback(() => {
    navigation.navigate('SomeScreen');
  }, [navigation]);
  
  // 5️⃣ Use t() directly in JSX
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('myScreenTitle')}</Text>
      <Text style={styles.subtitle}>{t('myScreenSubtitle')}</Text>
      
      <TouchableOpacity onPress={handlePress}>
        <Text>{t('buttonLabel')}</Text>
      </TouchableOpacity>
      
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.name}</Text>
            <Text>{t('listItemSubtitle')}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default MyScreen;
```

---

## Scenario-Based Examples

### Scenario 1: Using Translations in Callbacks

✅ **CORRECT:**
```tsx
const MyComponent = () => {
  const { t } = useI18n();
  
  // Include 't' in dependency array if using in useCallback/useEffect
  const handleError = useCallback(() => {
    showToast(t('errorMessage'), 'error');
  }, [t]);  // ✅ 't' is a dependency
  
  return <Button onPress={handleError} title={t('buttonText')} />;
};
```

❌ **WRONG:**
```tsx
const MyComponent = () => {
  const { t } = useI18n();
  
  // Missing 't' from dependencies
  const handleError = useCallback(() => {
    showToast(t('errorMessage'), 'error');  // Might use stale translation
  }, []);  // ❌ Missing 't'
  
  return <Button onPress={handleError} title={t('buttonText')} />;
};
```

### Scenario 2: Conditional Translation Keys

✅ **CORRECT:**
```tsx
const MyComponent = ({ isError }) => {
  const { t } = useI18n();
  
  // Determine key based on condition
  const messageKey = isError ? 'errorMessage' : 'successMessage';
  
  return <Text>{t(messageKey)}</Text>;  // ✅ Dynamic key
};
```

### Scenario 3: Translations with Interpolation

✅ **CORRECT:**
```tsx
// In JSON file
{
  "welcomeMessage": "Welcome, {{name}}!"
}

// In component
const MyComponent = ({ userName }) => {
  const { t } = useI18n();
  
  return (
    <Text>{t('welcomeMessage', { name: userName })}</Text>
  );
};
```

### Scenario 4: Translations in useMemo

✅ **CORRECT:**
```tsx
const MyComponent = ({ items }) => {
  const { t } = useI18n();
  
  const processedItems = useMemo(
    () => items.map(item => ({
      ...item,
      label: t(`category_${item.type}`),  // ✅ Uses t() inside memoized function
    })),
    [items, t]  // ✅ Include 't' in dependencies
  );
  
  return (
    <FlatList
      data={processedItems}
      renderItem={({ item }) => <Text>{item.label}</Text>}
    />
  );
};
```

---

## Tab Navigation with Translations

### ❌ Old Way (Doesn't Update)
```tsx
const tabs = [
  { name: 'Home' },
  { name: 'Songs' },
  { name: 'Profile' },
];

const TabBar = ({ state, navigation }) => {
  return (
    <View>
      {tabs.map((tab, index) => (
        <TouchableOpacity key={tab.name} onPress={() => navigation.navigate(tab.name)}>
          <Text>{tab.name}</Text>  {/* ❌ Static, never updates */}
        </TouchableOpacity>
      ))}
    </View>
  );
};
```

### ✅ New Way (Updates on Language Change)
```tsx
const tabs = [
  { name: 'Home', labelKey: 'home' },
  { name: 'Songs', labelKey: 'songs' },
  { name: 'Profile', labelKey: 'profile' },
];

const TabBar = ({ state, navigation }) => {
  const { t } = useI18n();  // ✅ Get translations
  
  return (
    <View>
      {tabs.map((tab, index) => {
        const label = t(tab.labelKey);  // ✅ Translate dynamically
        return (
          <TouchableOpacity key={tab.name} onPress={() => navigation.navigate(tab.name)}>
            <Text>{label}</Text>  {/* ✅ Updates on language change */}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
```

---

## List Rendering with Translations

### ✅ Correct Pattern
```tsx
const CategoryList = () => {
  const { t } = useI18n();
  const categories = ['music', 'dance', 'poetry'];
  
  const renderItem = useCallback(
    ({ item }) => (
      <View>
        <Text style={styles.title}>{t(`category_${item}`)}</Text>
        <Text style={styles.subtitle}>{t(`category_${item}_description`)}</Text>
      </View>
    ),
    [t]  // ✅ Include 't' in dependencies
  );
  
  return (
    <FlatList
      data={categories}
      renderItem={renderItem}
      keyExtractor={item => item}
    />
  );
};
```

---

## Error Messages and Status

### ✅ Correct Pattern
```tsx
const DataLoader = () => {
  const { t } = useI18n();
  const [status, setStatus] = useState('idle');  // idle | loading | error | success
  
  if (status === 'loading') {
    return <Text>{t('loadingMessage')}</Text>;  // ✅ Translates
  }
  
  if (status === 'error') {
    return <Text>{t('errorMessage')}</Text>;  // ✅ Translates
  }
  
  return <Text>{t('successMessage')}</Text>;  // ✅ Translates
};
```

---

## Translation File Organization

### ✅ Good Structure (en.json)
```json
{
  "common": {
    "home": "Home",
    "loading": "Loading...",
    "error": "Error"
  },
  "home": {
    "title": "Home",
    "subtitle": "Welcome back",
    "recentlyPlayed": "Recently Played"
  },
  "abhang": {
    "title": "Abhang",
    "subtitle": "Devotional songs",
    "gridView": "Grid View",
    "listView": "List View"
  },
  "songs": {
    "title": "Songs",
    "emptyMessage": "No songs found"
  }
}
```

### ✅ Using Nested Keys
```tsx
const HomeScreen = () => {
  const { t } = useI18n();
  
  return (
    <View>
      <Text>{t('home.title')}</Text>
      <Text>{t('home.subtitle')}</Text>
      <Text>{t('home.recentlyPlayed')}</Text>
    </View>
  );
};
```

---

## Performance Tips

### ✅ Memoize Components
```tsx
const TranslatedItem = React.memo(({ itemKey, t }) => (
  <Text>{t(itemKey)}</Text>
));

const MyList = () => {
  const { t } = useI18n();
  
  return (
    <FlatList
      data={items}
      renderItem={({ item }) => (
        <TranslatedItem itemKey={item.key} t={t} />
      )}
    />
  );
};
```

### ✅ Extract to Separate Variables (if used multiple times)
```tsx
const MyComponent = () => {
  const { t } = useI18n();
  
  // Extract once at top, use throughout component
  const title = t('screenTitle');
  const subtitle = t('screenSubtitle');
  const buttonText = t('buttonLabel');
  
  return (
    <View>
      <Text>{title}</Text>
      <Text>{subtitle}</Text>
      <Button title={buttonText} />
    </View>
  );
};
```

---

## Debugging Translation Issues

### Problem: Text not translating
**Solution:**
1. Check key exists in JSON file
2. Verify `useI18n()` is imported and called
3. Check key spelling matches exactly
4. Check language is changed correctly

### Problem: Language changes but component doesn't update
**Solution:**
1. Ensure component uses `useI18n()` hook
2. Check `t` is in dependency arrays
3. Verify not storing translated text in `useState`
4. Make sure calling `t()` directly in render

### Problem: Performance issues after translation
**Solution:**
1. Use `useMemo` for expensive calculations
2. Don't create new objects/arrays in render
3. Use `useCallback` for callbacks with `t` dependency
4. Consider `React.memo` for list items

---

## Quick Checklist for New Screens

- [ ] Imported `useI18n` from `'../../utils/i18n'`
- [ ] Called `const { t } = useI18n()` in component
- [ ] All hardcoded text replaced with `t('key')`
- [ ] All translation keys exist in both en.json and mr.json
- [ ] `t` is in dependency arrays where needed
- [ ] Not storing translated text in `useState`
- [ ] Tested language switching works immediately
- [ ] Tested in both English and Marathi

---

## Common Questions

**Q: Can I cache the translated string?**
A: No! Always call `t()` directly in render so it updates on language change.

**Q: Should I use `useTranslation()` or `useI18n()`?**
A: Use `useI18n()` - it's the custom hook that wraps `useTranslation()` and provides better typing.

**Q: What if I have a really long list?**
A: You can still use `t()` in the render function. React will handle it efficiently with `useMemo` and callbacks.

**Q: How do I translate dynamic content?**
A: Use interpolation: `t('message', { name: 'John' })` where JSON has `"message": "Hello {{name}}!"`

**Q: What about translations for user-generated content?**
A: Only translate content from your app. User data stays as-is.

---

## Resources

- i18n Documentation: `src/utils/i18n.ts`
- Translation Files: `src/locales/en.json`, `src/locales/mr.json`
- Example Screens: `src/screens/profile/ProfileScreen.tsx` (Profile - already working)
- Fixed Screens: `src/screens/abhang/AbhangScreen.tsx`, `src/screens/home/HomeScreen.tsx`
- Custom Tab: `src/components/BottomTab/CustomBottomTab.tsx`

---

**Last Updated:** 2026-04-06  
**Status:** Ready for Production ✅
