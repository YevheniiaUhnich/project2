/**
 * BadgeMessage styles
 * @format
 */

import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: 306,
    height: 37,
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    borderRadius: 99,
    backgroundColor: '#D5EF70',
    shadowColor: '#1B1C1D',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  text: {
    fontFamily: 'Montserrat',
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 21,
    color: '#4A4A4A',
  },
});
