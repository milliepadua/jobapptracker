import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & {
    label: string;
    error?: string;
};

// A label, a text box, and an error message. The box turns red when there is an error.
export default function FormField({ label, error, ...rest }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}> {label} </Text>
            <TextInput
                style={[styles.input, error ? styles.inputError : null ]}
                {...rest} />
                {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create ({
    container: { marginBottom: 14 },
    label: { fontSize: 14, fontWeight: "600", marginBottom: 4 },
    input: { 
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 6,
        padding: 10,
        fontSize: 16,
        backgroundColor: "white",
     },
    inputError: { borderColor: "#dc2626", backgroundColor: "#fef2f2" },
    errorText: { color: "#dc2626", fontSize: 13, marginTop: 4 },
});