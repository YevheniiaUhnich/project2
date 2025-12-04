/**
 * HomeScreen tests
 * @format
 */

import 'react-native';
import React from 'react';
import {it, describe, expect} from '@jest/globals';
import renderer from 'react-test-renderer';

import HomeScreen from '../src/screens/HomeScreen';

describe('HomeScreen', () => {
  it('renders correctly', () => {
    const tree = renderer.create(<HomeScreen />);
    expect(tree).toBeTruthy();
  });

  it('displays the welcome message "Вітаємо у Гортай!"', () => {
    const tree = renderer.create(<HomeScreen />);
    const instance = tree.root;
    const welcomeText = instance.findByProps({children: 'Вітаємо у Гортай!'});
    expect(welcomeText).toBeTruthy();
  });

  it('displays the greeting "Привіт👋"', () => {
    const tree = renderer.create(<HomeScreen />);
    const instance = tree.root;
    const greetingText = instance.findByProps({children: 'Привіт👋'});
    expect(greetingText).toBeTruthy();
  });

  it('displays the subtitle badge', () => {
    const tree = renderer.create(<HomeScreen />);
    const instance = tree.root;
    const subtitleText = instance.findByProps({
      children: 'Твоя книжкова історія починається тут!',
    });
    expect(subtitleText).toBeTruthy();
  });

  it('displays action button "Організуй свої книжки 📚"', () => {
    const tree = renderer.create(<HomeScreen />);
    const instance = tree.root;
    const actionText = instance.findByProps({
      children: 'Організуй свої книжки 📚',
    });
    expect(actionText).toBeTruthy();
  });

  it('displays action button "Трекінгуй читацький прогрес 📈"', () => {
    const tree = renderer.create(<HomeScreen />);
    const instance = tree.root;
    const actionText = instance.findByProps({
      children: 'Трекінгуй читацький прогрес 📈',
    });
    expect(actionText).toBeTruthy();
  });

  it('displays action button "Знаходь однодумців 🫂"', () => {
    const tree = renderer.create(<HomeScreen />);
    const instance = tree.root;
    const actionText = instance.findByProps({
      children: 'Знаходь однодумців 🫂',
    });
    expect(actionText).toBeTruthy();
  });

  it('displays the create account button', () => {
    const tree = renderer.create(<HomeScreen />);
    const instance = tree.root;
    const buttonText = instance.findByProps({children: 'Створити акаунт'});
    expect(buttonText).toBeTruthy();
  });

  it('matches snapshot', () => {
    const tree = renderer.create(<HomeScreen />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
