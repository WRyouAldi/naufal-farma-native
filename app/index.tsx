import { StyleSheet, Text, View } from "react-native";
import { AppShell } from "../src/components/AppShell";
import { colors, radii, spacing } from "../src/theme";
export default function HomeScreen(){return <AppShell><View style={styles.panel}><Text style={styles.title}>Master barang</Text><Text style={styles.copy}>Responsive shell tersedia. Search, filter, daftar barang, dan database akan dikembangkan pada modul berikutnya.</Text></View></AppShell>}
const styles=StyleSheet.create({panel:{backgroundColor:colors.surface,borderColor:colors.border,borderWidth:1,borderRadius:radii.md,padding:spacing.lg,gap:spacing.sm},title:{fontSize:16,fontWeight:"600",color:colors.text},copy:{fontSize:14,lineHeight:21,color:colors.muted}});