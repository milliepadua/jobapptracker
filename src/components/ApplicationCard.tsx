import { Pressable, StyleSheet, Text, View } from "react-native";
import { Status_Colors } from "../constants/status";
import { Application } from "../schemas/applicationSchema";

type Props = {
    application: Application;
    onPress: () => void;
};

export default function ApplicationCard({ application, onPress } : Props) {
    const color = Status_Colors[application.status];

    return (
        <Pressable style={[ styles.card, { borderLeftColor: color }]} onPress={onPress}>
            <Text style={styles.company}>{application.company}</Text>
            <Text style={styles.title}>{application.jobTitle}</Text>
            <View style={styles.row}>
                <Text style={[styles.status, { color: color }]}>
                    {application.status}
                </Text>
                <Text style={styles.date}>{application.dateApplied}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: { 
        backgroundColor: "white",
        padding: 14,
        borderRadius: 8,
        borderLeftWidth: 6,
        marginBottom: 10,
     },
    company: { fontSize: 18, fontWeight: "bold" },
    title: { fontSize: 15, marginTop: 2 },
    row: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
    status: { fontWeight: "bold" },
    date: { color: "#555" },
});