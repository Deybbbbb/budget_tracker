import { useNavigation, useRoute } from "@react-navigation/native";
import React from 'react';
import { View, Text, TouchableOpacity, Platform, StyleSheet } from 'react-native';
import { Home, Target, Plus, CheckSquare, MoreHorizontal } from 'lucide-react-native';

const NavBar = () => {
  const navigation = useNavigation();
  const route = useRoute();

  return (
    <View style={styles.navbar}>
      <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('home')}>
        <Home size={24} color={route.name === 'home' ? "#4f46e5" : "#94a3b8"} />
        <Text style={route.name === 'home' ? styles.navTextActive : styles.navText}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('goals')}>
        <Target size={24} color={route.name === 'goals' ? "#4f46e5" : "#94a3b8"} />
        <Text style={route.name === 'goals' ? styles.navTextActive : styles.navText}>Goals</Text>
      </TouchableOpacity>

      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('add')}>
          <Plus size={30} color="#fff" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('transaction')}>
        <CheckSquare size={24} color={route.name === 'transaction' ? "#4f46e5" : "#94a3b8"} />
        <Text style={route.name === 'transaction' ? styles.navTextActive : styles.navText}>Transaction</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('more')}>
        <MoreHorizontal size={24} color={route.name === 'more' ? "#4f46e5" : "#94a3b8"} />
        <Text style={route.name === 'more' ? styles.navTextActive : styles.navText}>More</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: Platform.OS === 'ios' ? 60 : 85,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '700',
    marginTop: 4,
  },
  navTextActive: {
    fontSize: 10,
    color: '#4f46e5',
    fontWeight: '700',
    marginTop: 4,
  },
  fabContainer: {
    top: -30,
  },
  fab: {
    width: 60,
    height: 60,
    backgroundColor: '#4f46e5',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#fff',
    shadowColor: '#4f46e5',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
});

export default NavBar;