import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { RadialGradient, Stop, Svg, Defs, Rect } from 'react-native-svg';

export const GradientBackground = ({ children }) => {
  return (
    <View style={StyleSheet.absoluteFill}>
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient
            id="background"
            cx="50%"
            cy="0%"
            rx="100%"
            ry="100%"
            gradientUnits="userSpaceOnUse"
          >
            <Stop offset="0" stopColor="#0066FF" stopOpacity="1" />
            <Stop offset="1" stopColor="#000000" stopOpacity="1" />
          </RadialGradient>
        </Defs>
        <Rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="url(#background)"
        />
      </Svg>
      {children}
    </View>
  );
};