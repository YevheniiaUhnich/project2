/**
 * BadgeMessage - Badge component for displaying messages
 * @format
 */

import React from 'react';
import {Text, View} from 'react-native';

import {styles} from './BadgeMessage.styles';
import type {BadgeMessageProps} from './BadgeMessage.types';

function BadgeMessage({message}: BadgeMessageProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

export default BadgeMessage;
