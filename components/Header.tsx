import {
  Pressable,
  StyleSheet,
  GestureResponderEvent,
  View,
  Image,
  Text,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect } from 'react';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';

type Props = {};
const Header = (props: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.userInfo}>
        <Image
          source={{
            uri: 'https://xsgames.co/randomusers/avatar.php?g=male',
          }}
          style={styles.userImg}
        />
        <View style={{ gap: 3 }}>
          <Text style={styles.welcomeTxt}>Welcome</Text>
          <Text style={styles.userName}>John Doe! </Text>
        </View>
      </View>
      <TouchableOpacity onPress={() => {}}>
        <Ionicons name="notifications-outline" size={24} color={Colors.black} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userImg: {
    height: 50,
    borderRadius: 30,
    width: 50,
  },
  userInfo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  welcomeTxt: { fontSize: 12, color: Colors.darkGrey },
  userName: { fontSize: 18, fontWeight: '600', color: Colors.black },
});
