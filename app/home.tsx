import React, { useState, useEffect } from 'react';
import NavBar from '../components/NavBar';
import { useNavigation } from "@react-navigation/native";
import { useRoute } from '@react-navigation/native';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  Dimensions,
  Platform
} from 'react-native';
import { 
  Home, 
  Zap, 
  Plus, 
  CheckSquare, 
  MoreHorizontal, 
  ChevronDown,
  Sparkles,
  ArrowRight,
  Wallet
} from 'lucide-react-native';

 
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 0, // remove decimals if you don’t want them
  }).format(amount);
};

const { width } = Dimensions.get('window');

const App = () => {
  const route = useRoute();
  const navigation = useNavigation();
 const [selectedBudgetTier, setSelectedBudgetTier] = useState(10000);
const [spentAmount, setSpentAmount] = useState(route.params?.spentAmount || 0);
const [progress, setProgress] = useState(0);

useEffect(() => {
  const totalBudget = selectedBudgetTier;
  const targetProgress = Math.min(spentAmount / totalBudget, 1);

  const timeout = setTimeout(() => setProgress(targetProgress), 200);
  return () => clearTimeout(timeout);
}, [spentAmount, selectedBudgetTier]);

  const budgetTiers = [
    { amount: 1000, label: "1K", split: { food: 400, transport: 300, others: 300 } },
    { amount: 5000, label: "5K", split: { food: 2000, transport: 1000, others: 2000 } },
    { amount: 10000, label: "10K", split: { food: 4000, transport: 2000, savings: 2000, others: 2000 } },
    { amount: 20000, label: "20K", split: { food: 7000, transport: 3000, savings: 6000, others: 4000 } },
  ];

  const transactions = [
  { category: "Travel", date: "28-11-23", amount: 10000, icon: "🚗" },
  { category: "Food", date: "24-11-23", amount: 2000, icon: "🍽️" },
  { category: "Shopping", date: "23-11-23", amount: 3000, icon: "🛒" },
  { category: "Groceries", date: "22-11-23", amount: 4500, icon: "🛒" },
];

  const barData = [
    { label: "WEEK 1", height: 0.6 },
    { label: "WEEK 2", height: 0.9 },
    { label: "WEEK 3", height: 0.8 },
    { label: "WEEK 4", height: 0.65 },
  ];

  const currentTier = budgetTiers.find(t => t.amount === selectedBudgetTier) || budgetTiers[0];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoBox}>
               <View style={styles.logoDiamond} />
            </View>
            <Text style={styles.headerTitle}>Budget Tracker</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('addAThome')}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Balance Section */}
    <View style={styles.balanceSection}>
  <View style={styles.balanceRow}>
    <Text style={styles.balanceMain}>{formatCurrency(spentAmount)}</Text>
    <Text style={styles.balanceSub}>/{formatCurrency(selectedBudgetTier)}</Text>
  </View>

  <View style={styles.mainProgressContainer}>
    <View style={[styles.mainProgressFill, { width: `${progress * 100}%` }]} />
  </View>

  <View style={styles.progressLabels}>
    {[
      0,
      Math.round(selectedBudgetTier / 2),
      selectedBudgetTier,
    ].map((label, idx) => (
      <Text key={idx} style={styles.labelSmall}>
        {formatCurrency(label)}
      </Text>
    ))}
  </View>
</View>

        {/* Spending Graph Card */}
        <View style={styles.graphCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your spending graph</Text>
            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>Nov</Text>
              <ChevronDown size={14} color="#4f46e5" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.graphContainer}>
            {barData.map((bar, idx) => (
              <View key={idx} style={styles.graphBarCol}>
                <View style={[styles.graphBar, { height: bar.height * 120 }]} />
                <Text style={styles.graphLabel}>{bar.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Suggested Budgets Section */}
        <View style={styles.section}>
          <View style={styles.titleWithIcon}>
            <Wallet size={20} color="#4f46e5" />
            <Text style={styles.sectionTitleWithIcon}>Suggested Budgets</Text>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tierScroll}>
            {budgetTiers.map((tier) => (
              <TouchableOpacity
                key={tier.amount}
                onPress={() => setSelectedBudgetTier(tier.amount)}
                style={[
                  styles.tierButton,
                  selectedBudgetTier === tier.amount && styles.tierButtonActive
                ]}
              >
                <Text style={[
                styles.tierButtonText,
                selectedBudgetTier === tier.amount && styles.tierButtonTextActive
              ]}>
                {formatCurrency(tier.amount)}
              </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Budget Detail Split Card */}
          <View style={styles.detailCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardHeaderSmall}>RECOMMENDED SPLIT</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>50/30/20 Rule</Text>
              </View>
            </View>
            
            {Object.entries(currentTier.split).map(([category, amount]) => {
              const perc = Math.round((amount / currentTier.amount) * 100);
              return (
                <View key={category} style={styles.splitRow}>
                  <View style={styles.splitInfo}>
                    <View>
                        <Text style={styles.splitLabelCaps}>{category}</Text>
                        <Text style={styles.splitAmountText}>{formatCurrency(amount)}</Text>
                    </View>
                    <Text style={styles.splitPercText}>{perc}%</Text>
                  </View>
                  <View style={styles.modernProgressBg}>
                    <View style={[styles.modernProgressFill, { width: `${perc}%` }]} />
                  </View>
                </View>
              );
            })}

            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Set as my Budget</Text>
              <ArrowRight size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Transaction History */}
        <View style={styles.transactionSection}>
          <Text style={styles.sectionTitle}>Recent transactions</Text>
          {transactions.map((t, idx) => (
            <TouchableOpacity key={idx} style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <View style={styles.iconBox}>
                  <Text style={styles.iconEmoji}>{t.icon}</Text>
                </View>
                <View>
                  <Text style={styles.transactionName}>{t.category}</Text>
                  <Text style={styles.transactionDate}>{t.date}</Text>
                </View>
              </View>
              <Text style={styles.amountText}>
                    -{formatCurrency(t.amount)}
                  </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <NavBar active={route.home} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBox: {
    width: 36,
    height: 36,
    backgroundColor: '#e0f2fe',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoDiamond: {
    width: 18,
    height: 18,
    backgroundColor: '#38bdf8',
    borderRadius: 4,
    transform: [{ rotate: '45deg' }],
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  editText: {
    color: '#4f46e5',
    fontWeight: '700',
    fontSize: 16,
  },
  balanceSection: {
    marginBottom: 24,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  balanceMain: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
  },
  balanceSub: {
    fontSize: 18,
    color: '#94a3b8',
    marginLeft: 4,
  },
  mainProgressContainer: {
    height: 10,
    backgroundColor: '#f1f5f9',
    borderRadius: 5,
    overflow: 'hidden',
  },
  mainProgressFill: {
    height: '100%',
    backgroundColor: '#4f46e5',
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  labelSmall: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94a3b8',
    textTransform: 'uppercase',
  },
  graphCard: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 24,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  dropdownText: {
    color: '#4f46e5',
    fontWeight: '700',
    fontSize: 14,
    marginRight: 4,
  },
  graphContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 140,
    paddingHorizontal: 10,
  },
  graphBarCol: {
    alignItems: 'center',
    flex: 1,
  },
  graphBar: {
    width: '70%',
    backgroundColor: '#4f46e5',
    borderRadius: 8,
    maxWidth: 40,
  },
  graphLabel: {
    marginTop: 10,
    fontSize: 10,
    fontWeight: '700',
    color: '#94a3b8',
  },
  section: {
    marginBottom: 24,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleWithIcon: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginLeft: 8,
  },
  tierScroll: {
    marginBottom: 20,
  },
  tierButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: '#f1f5f9',
    marginRight: 10,
  },
  tierButtonActive: {
    backgroundColor: '#4f46e5',
  },
  tierButtonText: {
    fontWeight: '700',
    color: '#64748b',
  },
  tierButtonTextActive: {
    color: '#fff',
  },
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardHeaderSmall: {
    fontSize: 10,
    fontWeight: '900',
    color: '#94a3b8',
    letterSpacing: 1,
  },
  badge: {
    backgroundColor: '#f5f3ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#4f46e5',
  },
  splitRow: {
    marginBottom: 20,
  },
  splitInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  splitLabelCaps: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  splitAmountText: {
    fontWeight: '700',
    color: '#1e293b',
    fontSize: 16,
  },
  splitPercText: {
    color: '#4f46e5',
    fontWeight: '700',
    fontSize: 14,
  },
  modernProgressBg: {
    height: 14,
    backgroundColor: '#f8fafc',
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 2,
  },
  modernProgressFill: {
    height: '100%',
    backgroundColor: '#4f46e5',
    borderRadius: 5,
  },
  primaryButton: {
    marginTop: 10,
    backgroundColor: '#4f46e5',
    paddingVertical: 18,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    marginRight: 8,
  },
  insightCard: {
    backgroundColor: '#4f46e5',
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  insightTitle: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1,
    marginLeft: 8,
  },
  insightBody: {
    color: '#fff',
    opacity: 0.9,
    lineHeight: 22,
    fontSize: 15,
    marginBottom: 18,
  },
  boldUnderline: {
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  ghostButton: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  ghostButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  transactionSection: {
    marginBottom: 20,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 48,
    height: 48,
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  iconEmoji: {
    fontSize: 22,
  },
  transactionName: {
    fontWeight: '700',
    color: '#1e293b',
    fontSize: 16,
  },
  transactionDate: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
    marginTop: 2,
  },
  amountText: {
    fontWeight: '700',
    color: '#ef4444',
    fontSize: 18,
  }
});

export default App;