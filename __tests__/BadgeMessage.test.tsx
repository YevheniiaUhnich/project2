/**
 * BadgeMessage tests
 * @format
 */

import 'react-native';
import React from 'react';
import {it, describe, expect} from '@jest/globals';
import renderer from 'react-test-renderer';

import BadgeMessage from '../src/components/BadgeMessage';

describe('BadgeMessage', () => {
  it('renders correctly', () => {
    const tree = renderer.create(
      <BadgeMessage message="Твоя книжкова історія починається тут!" />,
    );
    expect(tree).toBeTruthy();
  });

  it('displays the provided message', () => {
    const tree = renderer.create(
      <BadgeMessage message="Твоя книжкова історія починається тут!" />,
    );
    const instance = tree.root;
    const messageText = instance.findByProps({
      children: 'Твоя книжкова історія починається тут!',
    });
    expect(messageText).toBeTruthy();
  });

  it('renders custom message text', () => {
    const customMessage = 'Test message';
    const tree = renderer.create(<BadgeMessage message={customMessage} />);
    const instance = tree.root;
    const messageText = instance.findByProps({children: customMessage});
    expect(messageText).toBeTruthy();
  });

  it('matches snapshot', () => {
    const tree = renderer
      .create(<BadgeMessage message="Твоя книжкова історія починається тут!" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
