import { useNavigation } from "@react-navigation/native";
import { ScrollView, Text, TouchableOpacity, View, Animated } from "react-native";
import { useEffect, useRef } from "react";
import { useRoute } from '@react-navigation/native';
import { Edit2, Trash2 } from 'lucide-react-native';
import NavBar from "../components/NavBar";

export default function Index() {
  const navigation = useNavigation();
  const route = useRoute();
  const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 0,
  }).format(amount);
};
  const goals = [
    { name: "Emergency Fund", target: 10000, saved: 3500, percentage: 35 },
    { name: "Vacation to Bali", target: 5000, saved: 2000, percentage: 24 },
    { name: "New Laptop", target: 1500, saved: 750, percentage: 50 },
  ];

  // Create animated values for each goal's progress bar
  const progressAnimations = useRef(
    goals.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Animate all progress bars with staggered effect
    Animated.stagger(
      100,
      progressAnimations.map((animation, idx) =>
        Animated.timing(animation, {
          toValue: goals[idx].percentage,
          duration: 1500,
          useNativeDriver: false,
        })
      )
    ).start();
  }, [progressAnimations, goals]);

  

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView
        style={{ flex: 1, paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ paddingTop: 20, paddingBottom: 24, alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#E8E8E8" }}>
          <Text style={{ fontSize: 24, fontWeight: "600" }}>Goals</Text>
        </View>

        {/* My Goals Section */}
        <View style={{ margin: 16, backgroundColor: "#F0F0FF", padding: 20, borderRadius: 12 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <Text style={{ fontSize: 18, fontWeight: "600" }}>My Goals</Text>
            <TouchableOpacity>
              <Text style={{ color: "#5856D6", fontSize: 14, fontWeight: "500" }}>View All →</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 14, color: "#666", marginBottom: 16, lineHeight: 20 }}>
            Set clear financial targets, track your progress, and stay motivated to achieve your dreams.
          </Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate("addGoals")}
            style={{ backgroundColor: "#5856D6", paddingVertical: 14, borderRadius: 8, alignItems: "center" }}>
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>+ Add New Goal</Text>
          </TouchableOpacity>
        </View>

        {/* My Existing Goals */}
        <View style={{ paddingHorizontal: 16, marginBottom: 294 }}>
          <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 16 }}>My Existing Goals</Text>

          {goals.map((goal, idx) => {
            const progressWidth = progressAnimations[idx].interpolate({
              inputRange: [0, 100],
              outputRange: ["0%", "100%"],
            });

            return (
              <View
                key={idx}
                style={{
                  backgroundColor: "#fff",
                  borderWidth: 1,
                  borderColor: "#E8E8E8",
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 12,
                }}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <Text style={{ fontSize: 16, fontWeight: "600" }}>{goal.name}</Text>
                  <Text style={{ fontSize: 16, fontWeight: "600", color: "#333" }}>
                    {formatCurrency(goal.target)}</Text>
                </View>

                <View style={{ marginBottom: 12 }}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
                    <Text style={{ fontSize: 13, color: "#666" }}>Saved: {formatCurrency(goal.saved)}</Text>
                    <Text style={{ fontSize: 13, color: "#666" }}>{goal.percentage}%</Text>
                  </View>
                  <View style={{ height: 8, backgroundColor: "#E8E8E8", borderRadius: 4, overflow: "hidden" }}>
                    <Animated.View
                      style={{
                        height: "100%",
                        width: progressWidth,
                        backgroundColor: "#5856D6",
                        borderRadius: 4,
                      }}
                    />
                  </View>
                </View>

                <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 12 }}>
                  <TouchableOpacity>
                    <Edit2 size={20} color="#5856D6" />
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Trash2 size={20} color="#E74C3C" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
        
      </ScrollView>
          <NavBar active={route.goals} />
      <NavBar onAddPress={() => console.log("Add pressed")} />
    </View>
  );
}
