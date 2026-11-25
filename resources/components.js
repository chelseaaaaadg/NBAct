import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from './theme';

export function PrimaryButton({ title, onPress, style, textStyle }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [s.btn, s.btnPrimary, pressed && s.pressed, style]}
    >
      <Text style={[s.btnText, { color: '#fff', fontWeight: '700' }, textStyle]}>
        {title}
      </Text>
    </Pressable>
  );
}

export function OutlineButton({ title, onPress, style, textStyle }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [s.btn, s.btnOutline, pressed && s.pressed, style]}
    >
      <Text style={[s.btnText, { color: '#000', fontWeight: '500' }, textStyle]}>
        {title}
      </Text>
    </Pressable>
  );
}

export function BackButton({ onPress }) {
  return (
    <Pressable onPress={onPress} style={s.back} hitSlop={8}>
      <Ionicons name="arrow-back" size={22} color="#000" />
    </Pressable>
  );
}

export function Avatar({ initials, size = 43, onPress, ring = false }) {
  const avatar = (
    <View
      style={[
        s.avatar,
        { width: size, height: size, borderRadius: size / 2 },
        ring && {
          backgroundColor: colors.bg,
          borderColor: colors.blue,
          borderWidth: 5,
        },
      ]}
    >
      <Text
        style={{
          fontSize: ring ? 36 : size * 0.55,
          fontWeight: '700',
          color: ring ? colors.blue : '#000',
        }}
      >
        {initials}
      </Text>
    </View>
  );
  return onPress ? <Pressable onPress={onPress}>{avatar}</Pressable> : avatar;
}

export function Field({ label, style, labelStyle, inputStyle, ...props }) {
  return (
    <View style={style}>
      <Text style={[s.fieldLabel, labelStyle]}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.label}
        autoCapitalize="none"
        style={[s.input, inputStyle]}
        {...props}
      />
    </View>
  );
}

export const cardStyle = {
  backgroundColor: colors.cardFill,
  borderWidth: 1,
  borderColor: colors.cardBorder,
  borderRadius: radius.card,
};

const s = StyleSheet.create({
  btn: {
    height: 57,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: { backgroundColor: colors.blue },
  btnOutline: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#000' },
  btnText: { fontSize: 22 },
  pressed: { opacity: 0.85 },
  back: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#f1f1f1',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    backgroundColor: colors.avatar,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.label,
    marginLeft: 11,
    marginBottom: 4,
  },
  input: {
    height: 49,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    backgroundColor: colors.cardFill,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#000',
  },
});
