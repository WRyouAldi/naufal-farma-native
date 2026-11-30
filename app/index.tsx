import { View, Text, StyleSheet } from "react-native";
import { colors, spacing } from "@/theme";
export default function HomeScreen() { return <View style={styles.container}><Text style={styles.title}>Naufal Farma</Text><Text style={styles.subtitle}>POS Native · Foundation</Text></View>; }
const styles = StyleSheet.create({container:{flex:1,backgroundColor:colors.background,justifyContent:"center",padding:spacing.xl},title:{fontSize:24,fontWeight:"700",color:colors.text},subtitle:{marginTop:8,fontSize:14,color:colors.muted}});
