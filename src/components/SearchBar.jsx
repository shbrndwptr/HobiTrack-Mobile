import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, TextInput, Animated, Pressable } from 'react-native';
import { Search, ArrowLeft, X } from 'lucide-react-native';
import { colors } from '../../assets/theme';
import { useNavigation } from '@react-navigation/native';

const SearchBar = ({ searchPhrase, setSearchPhrase }) => {
  const navigation = useNavigation();
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          gap: animation.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 12],
          }),
        },
      ]}
    >
      <Animated.View
        style={{
          transform: [{
            scale: animation.interpolate({
              inputRange: [0, 0.8, 1],
              outputRange: [0, 1.2, 1],
            }),
          }],
        }}
      >
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
        >
          <ArrowLeft color={colors.grey(0.6)} size={24} />
        </Pressable>
      </Animated.View>

      <View style={styles.bar}>
        <Search
          size={18}
          color={searchPhrase ? colors.black() : colors.grey(0.5)}
        />
        <TextInput
          style={styles.textInput}
          placeholder="Cari hobi..."
          placeholderTextColor={colors.grey(0.5)}
          value={searchPhrase}
          onChangeText={setSearchPhrase}
          underlineColorAndroid="transparent"
          autoCorrect={false}
          autoFocus={true}
          returnKeyType="search"
        />
        {searchPhrase ? (
          <Pressable
            onPress={() => setSearchPhrase('')}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          >
            <X size={18} color={colors.black()} />
          </Pressable>
        ) : null}
      </View>
    </Animated.View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bar: {
    flexDirection: 'row',
    padding: 10,
    gap: 10,
    alignItems: 'center',
    backgroundColor: 'rgba(120,130,150,0.07)',
    borderRadius: 12,
    flex: 1,
  },
  textInput: {
    fontSize: 14,
    color: '#0a0a0a',
    flex: 1,
    padding: 0,
  },
});