import { TextStyle, Platform } from 'react-native';

// Use standard platform system fonts for absolute reliability
const serifFont = Platform.OS === 'ios' ? 'Georgia' : 'serif';
const sansFont = Platform.OS === 'ios' ? 'System' : 'sans-serif';
const sansMediumFont = Platform.OS === 'ios' ? 'System' : 'sans-serif-medium';
const sansBoldFont = Platform.OS === 'ios' ? 'System' : 'sans-serif-condensed';

export const typography = {
  fontFamilies: {
    serif: serifFont,
    serifBold: serifFont,
    serifRegular: serifFont,
    sans: sansFont,
    sansMedium: sansMediumFont,
    sansBold: sansBoldFont,
  },
  
  displayLg: {
    fontFamily: serifFont,
    fontSize: 44,
    lineHeight: 48,
    fontWeight: 'normal',
  } as TextStyle,
  
  displayMd: {
    fontFamily: serifFont,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: 'normal',
  } as TextStyle,
  
  headlineLg: {
    fontFamily: serifFont,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: 'bold',
  } as TextStyle,
  
  headlineMd: {
    fontFamily: serifFont,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: 'bold',
  } as TextStyle,

  bodyLg: {
    fontFamily: sansFont,
    fontSize: 16,
    lineHeight: 24,
  } as TextStyle,
  
  bodyMd: {
    fontFamily: sansFont,
    fontSize: 14,
    lineHeight: 20,
  } as TextStyle,

  bodySm: {
    fontFamily: sansFont,
    fontSize: 12,
    lineHeight: 16,
  } as TextStyle,

  labelCaps: {
    fontFamily: sansBoldFont,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    fontWeight: 'bold',
  } as TextStyle,
  
  quoteButton: {
    fontFamily: sansMediumFont,
    fontSize: 13,
    lineHeight: 14,
    letterSpacing: 0.5,
    fontWeight: '500',
  } as TextStyle,
};
