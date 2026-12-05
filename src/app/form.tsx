import { zodResolver } from "@hookform/resolvers/zod";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import FormField from "../components/FormField";
import { Status_Colors, Status } from "../constants/status";
import { useApplications } from "../context/ApplicationContext";
import { ApplicationForm, applicationSchema } from "../schemas/applicationSchema";
import { getToday } from "../utils/date";

export default function FormScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id?: string }>(); //search parameters
    const { applications, addApplication, updateApplication, removeApplication } = useApplications(); //application entry and removal

    const existing = applications.find((a) => a.id === id);

    const emptyForm: ApplicationForm = {
        company: "",
        jobTitle: "",
        location: "",
        dateApplied: getToday(),
        status: "Applied",
        salaryMin: "",
        salaryMax: "",
        interviewDate: "",
        offerAmount: "",
        contactEmail: "",
        notes: "",
    };

    const { control, handleSubmit, watch, setValue, formState: {errors}, } = useForm<ApplicationForm>({
        resolver: zodResolver(applicationSchema),
        defaultValues: existing ? existing : emptyForm,
        mode: "onTouched",
    });

    const status = watch("status");

    function onSave(data: ApplicationForm) {
        if (existing) {
            updateApplication({ ...data, id: existing.id }); //edits data of any existing id and keeps the id number
        } else {
            addApplication({ ...data, id: Date.now().toString() });
        }
        router.back();
    }

    function onDelete() {
        if (!existing) return;
        Alert.alert("Delete application?", "This cannot be undone.", [
            {text: "Cancel", style: "cancel" },
            {text: "Delete", style: "destructive", onPress: () => {
                removeApplication(existing.id);
                router.back();
            },
        },
        ]);
    }

    return (
        <KeyboardAvoidingView style ={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={90} >

            <Stack.Screen options={{
                title: existing ? "Edit Application" : "New Application" }} />

            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled" >
                    
                    <Controller
                        control={control}
                        name="company"
                        render={({ field }) => (
                            <FormField
                                label="Company *"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.company?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="jobTitle"
                        render={({ field }) => (
                            <FormField
                                label="Job title *"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.jobTitle?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="referenceNumber"
                        render={({ field }) => (
                            <FormField
                                label="Reference Number (if applicable, write none if none) *"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.referenceNumber?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="location"
                        render={({ field }) => (
                            <FormField
                                label="Location * (City or Remote)"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.location?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="dateApplied"
                        render={({ field }) => (
                            <FormField
                                label="Date applied *"
                                placeholder="YYYY-MM-DD"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.dateApplied?.message}
                            />
                        )}
                    />

                    {/* Status of the application (4 buttons inside the controller) */}
                    <Text style={styles.label}>Status *</Text>
                    <Controller
                        control={control}
                        name="status"
                        render={({ field }) => (
                            <View style={styles.statusRow}>
                                {Status.map((s) => (
                                    <Pressable 
                                        key={s}
                                        style={[styles.statusButton, field.value===s
                                            ? { backgroundColor: Status_Colors[s], borderColor: Status_Colors[s] }
                                            : null,
                                        ]}
                                        onPress={() => {
                                            field.onChange(s);
                                            //hidden fields must be emptied so they cannot block saving requests
                                            if (s !== "Interview") setValue("interviewDate", "");
                                            if (s !== "Offer") setValue("offerAmount", "");
                                        }}
                                    >
                                        <Text style={field.value === s ? styles.statusTextSelected : styles.statusText}> {s} </Text>
                                    </Pressable>
                                ))}
                            </View>
                        )}
                    />

                    {errors.status ? <Text style={styles.errorText}>{errors.status.message}</Text>                    
                    : null}

                    <Controller
                        control={control}
                        name="salaryMin"
                        render={({ field }) => (
                            <FormField
                                label="Salary minimum (optional)"
                                keyboardType="numeric"
                                placeholder="1.00"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.salaryMin?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="salaryMax"
                        render={({ field }) => (
                            <FormField
                                label="Salary maximum (optional)"
                                keyboardType="numeric"
                                placeholder="1.00"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.salaryMax?.message}
                            />
                        )}
                    />                   

                    {/* This will only be shown if the status is "Interview" */}
                    {status === "Interview" ? (
                    <Controller
                        control={control}
                        name="interviewDate"
                        render={({ field }) => (
                            <FormField
                                label="Interview date *"
                                placeholder="YYYY-MM-DD"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.interviewDate?.message}
                            />
                        )}
                    />
                    ) : null}

                    {/* This will only be shown if the status is "Offer" */}
                    {status === "Offer" ? (
                    <Controller
                        control={control}
                        name="offerAmount"
                        render={({ field }) => (
                            <FormField
                                label="Offer amount *"
                                keyboardType="numeric"
                                placeholder="1.00"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.offerAmount?.message}
                            />
                        )}
                    />
                    ) : null}

                    <Controller
                        control={control}
                        name="contactEmail"
                        render={({ field }) => (
                            <FormField
                                label="Contact email (optional)"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                placeholder="yourEmail@provider.com"
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.contactEmail?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="notes"
                        render={({ field }) => (
                            <FormField
                                label="Notes (optional, max 1000 characters)"
                                multiline
                                style={{ minHeight: 85,
                                    backgroundColor: "#ffffff",
                                    borderWidth: 1,
                                    borderColor: "#999",
                                    borderRadius: 6,
                                    padding: 10,
                                    fontSize: 16,
                                    textAlignVertical: "top",
                                 }}
                                value={field.value}
                                onChangeText={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.notes?.message}
                            />
                        )}
                    />

                    <Pressable style={styles.saveButton} 
                        onPress={() => handleSubmit(onSave, (errs) => console.log("ERRORS:", errs))()}>
                        <Text style={styles.buttonText}> Save </Text>
                    </Pressable>

                    {existing ? (
                        <Pressable style={styles.deleteButton} onPress={onDelete}>
                            <Text style={styles.buttonText}> Delete </Text>
                        </Pressable>
                    ) : null}
                </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    content: {padding: 16, paddingBottom: 60, backgroundColor: "#f3f4f6"},
    label: { fontSize: 14, fontWeight: "600", marginBottom: 4 },
    statusRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 14 },
    statusButton: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#999",
        marginRight: 6,
        marginBottom: 6,
        backgroundColor: "white",
    },
    statusText: { color: "#333" },
    statusTextSelected: { color: "white", fontWeight: "bold" },
    errorText: { color: "dc2626", fontSize: 13, marginBottom: 10 },
    saveButton: {
        backgroundColor: "#2563eb",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 8,
    },
    deleteButton: {
        backgroundColor: "#dc6d6d",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});

