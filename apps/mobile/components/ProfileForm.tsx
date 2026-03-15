import { View, Text, TextInput, Pressable, ScrollView } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BREEDS,
  PURPOSES,
  AUSTRALIAN_STATES,
  RIDER_LEVELS,
  buyerProfileSchema,
  type BuyerProfileFormData,
} from "@equimatch/shared";

interface ProfileFormProps {
  defaultValues?: Partial<BuyerProfileFormData>;
  onSubmit: (data: BuyerProfileFormData) => void | Promise<void>;
  isLoading?: boolean;
}

export function ProfileForm({ defaultValues, onSubmit, isLoading }: ProfileFormProps) {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BuyerProfileFormData>({
    resolver: zodResolver(buyerProfileSchema),
    defaultValues: {
      breed: "Any",
      purposes: [],
      locationStates: ["Anywhere"],
      ...defaultValues,
    },
  });

  const purposes = watch("purposes") ?? [];
  const locationStates = watch("locationStates") ?? [];

  const togglePurpose = (p: string) => {
    const next = purposes.includes(p)
      ? purposes.filter((x) => x !== p)
      : [...purposes, p];
    setValue("purposes", next, { shouldValidate: true });
  };

  const toggleState = (s: string) => {
    const next = locationStates.includes(s)
      ? locationStates.filter((x) => x !== s)
      : [...locationStates, s];
    setValue("locationStates", next, { shouldValidate: true });
  };

  return (
    <ScrollView className="mt-6" showsVerticalScrollIndicator={false}>
      <Controller
        control={control}
        name="naturalLanguageDescription"
        render={({ field: { onChange, value } }) => (
          <View className="mb-4">
            <Text className="mb-2 text-sm font-medium text-charcoal">Describe your ideal horse (optional)</Text>
            <TextInput
              value={value ?? ""}
              onChangeText={onChange}
              placeholder="e.g. A quiet schoolmaster for dressage..."
              multiline
              className="min-h-[80px] rounded-lg border border-stone/30 bg-linen p-3 text-charcoal"
              placeholderTextColor="#9A9A9A"
            />
          </View>
        )}
      />

      <Controller
        control={control}
        name="breed"
        render={({ field: { onChange, value } }) => (
          <View className="mb-4">
            <Text className="mb-2 text-sm font-medium text-charcoal">Breed</Text>
            <View className="flex-row flex-wrap gap-2">
              {BREEDS.slice(0, 7).map((b) => (
                <Pressable
                  key={b}
                  onPress={() => onChange(b)}
                  className={`rounded-full px-4 py-2 ${value === b ? "bg-saddle" : "bg-sand/30"}`}
                >
                  <Text className={`text-sm font-medium ${value === b ? "text-cream" : "text-charcoal"}`}>{b}</Text>
                </Pressable>
              ))}
            </View>
            <View className="mt-2 flex-row flex-wrap gap-2">
              {BREEDS.slice(7).map((b) => (
                <Pressable
                  key={b}
                  onPress={() => onChange(b)}
                  className={`rounded-full px-4 py-2 ${value === b ? "bg-saddle" : "bg-sand/30"}`}
                >
                  <Text className={`text-sm font-medium ${value === b ? "text-cream" : "text-charcoal"}`}>{b}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      />

      <View className="mb-4">
        <Text className="mb-2 text-sm font-medium text-charcoal">Purpose (select all that apply)</Text>
        <View className="flex-row flex-wrap gap-2">
          {PURPOSES.map((p) => (
            <Pressable
              key={p}
              onPress={() => togglePurpose(p)}
              className={`rounded-full px-4 py-2 ${purposes.includes(p) ? "bg-pasture" : "bg-sand/30"}`}
            >
              <Text className={`text-sm font-medium ${purposes.includes(p) ? "text-cream" : "text-charcoal"}`}>{p}</Text>
            </Pressable>
          ))}
        </View>
        {errors.purposes && <Text className="mt-1 text-sm text-red-600">{errors.purposes.message}</Text>}
      </View>

      <View className="mb-4 flex-row gap-4">
        <View className="flex-1">
          <Text className="mb-2 text-sm font-medium text-charcoal">Budget min ($)</Text>
          <Controller
            control={control}
            name="budgetMin"
            render={({ field: { onChange, value } }) => (
              <TextInput
                value={value ? String(value) : ""}
                onChangeText={(t) => onChange(t ? Number(t) : undefined)}
                keyboardType="numeric"
                className="rounded-lg border border-stone/30 bg-linen p-3 text-charcoal"
                placeholderTextColor="#9A9A9A"
              />
            )}
          />
        </View>
        <View className="flex-1">
          <Text className="mb-2 text-sm font-medium text-charcoal">Budget max ($)</Text>
          <Controller
            control={control}
            name="budgetMax"
            render={({ field: { onChange, value } }) => (
              <TextInput
                value={value ? String(value) : ""}
                onChangeText={(t) => onChange(t ? Number(t) : undefined)}
                keyboardType="numeric"
                className="rounded-lg border border-stone/30 bg-linen p-3 text-charcoal"
                placeholderTextColor="#9A9A9A"
              />
            )}
          />
        </View>
      </View>

      <View className="mb-4">
        <Text className="mb-2 text-sm font-medium text-charcoal">Location</Text>
        <View className="flex-row flex-wrap gap-2">
          {AUSTRALIAN_STATES.map((s) => (
            <Pressable
              key={s}
              onPress={() => toggleState(s)}
              className={`rounded-full px-4 py-2 ${locationStates.includes(s) ? "bg-saddle" : "bg-sand/30"}`}
            >
              <Text className={`text-sm font-medium ${locationStates.includes(s) ? "text-cream" : "text-charcoal"}`}>{s}</Text>
            </Pressable>
          ))}
        </View>
        {errors.locationStates && <Text className="mt-1 text-sm text-red-600">{errors.locationStates.message}</Text>}
      </View>

      <View className="mb-4 flex-row gap-4">
        <View className="flex-1">
          <Text className="mb-2 text-sm font-medium text-charcoal">Height min (cm)</Text>
          <Controller
            control={control}
            name="heightMin"
            render={({ field: { onChange, value } }) => (
              <TextInput
                value={value ? String(value) : ""}
                onChangeText={(t) => onChange(t ? Number(t) : undefined)}
                keyboardType="numeric"
                className="rounded-lg border border-stone/30 bg-linen p-3 text-charcoal"
                placeholderTextColor="#9A9A9A"
              />
            )}
          />
        </View>
        <View className="flex-1">
          <Text className="mb-2 text-sm font-medium text-charcoal">Height max (cm)</Text>
          <Controller
            control={control}
            name="heightMax"
            render={({ field: { onChange, value } }) => (
              <TextInput
                value={value ? String(value) : ""}
                onChangeText={(t) => onChange(t ? Number(t) : undefined)}
                keyboardType="numeric"
                className="rounded-lg border border-stone/30 bg-linen p-3 text-charcoal"
                placeholderTextColor="#9A9A9A"
              />
            )}
          />
        </View>
      </View>

      <View className="mb-4 flex-row gap-4">
        <View className="flex-1">
          <Text className="mb-2 text-sm font-medium text-charcoal">Age min</Text>
          <Controller
            control={control}
            name="ageMin"
            render={({ field: { onChange, value } }) => (
              <TextInput
                value={value ? String(value) : ""}
                onChangeText={(t) => onChange(t ? Number(t) : undefined)}
                keyboardType="numeric"
                className="rounded-lg border border-stone/30 bg-linen p-3 text-charcoal"
                placeholderTextColor="#9A9A9A"
              />
            )}
          />
        </View>
        <View className="flex-1">
          <Text className="mb-2 text-sm font-medium text-charcoal">Age max</Text>
          <Controller
            control={control}
            name="ageMax"
            render={({ field: { onChange, value } }) => (
              <TextInput
                value={value ? String(value) : ""}
                onChangeText={(t) => onChange(t ? Number(t) : undefined)}
                keyboardType="numeric"
                className="rounded-lg border border-stone/30 bg-linen p-3 text-charcoal"
                placeholderTextColor="#9A9A9A"
              />
            )}
          />
        </View>
      </View>

      <Controller
        control={control}
        name="riderLevel"
        render={({ field: { onChange, value } }) => (
          <View className="mb-4">
            <Text className="mb-2 text-sm font-medium text-charcoal">Rider level</Text>
            <View className="flex-row flex-wrap gap-2">
              {RIDER_LEVELS.map((l) => (
                <Pressable
                  key={l}
                  onPress={() => onChange(l)}
                  className={`rounded-full px-4 py-2 ${value === l ? "bg-saddle" : "bg-sand/30"}`}
                >
                  <Text className={`text-sm font-medium ${value === l ? "text-cream" : "text-charcoal"}`}>{l}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      />

      <Controller
        control={control}
        name="mustHaveTraits"
        render={({ field: { onChange, value } }) => (
          <View className="mb-6">
            <Text className="mb-2 text-sm font-medium text-charcoal">Must-have traits (comma-separated)</Text>
            <TextInput
              value={Array.isArray(value) ? value.join(", ") : (value ?? "")}
              onChangeText={(t) => onChange(t ? t.split(",").map((s) => s.trim()).filter(Boolean) : undefined)}
              placeholder="e.g. quiet, good to float"
              className="rounded-lg border border-stone/30 bg-linen p-3 text-charcoal"
              placeholderTextColor="#9A9A9A"
            />
          </View>
        )}
      />

      <Pressable
        onPress={handleSubmit(onSubmit)}
        disabled={isLoading}
        className="rounded-lg bg-saddle py-3"
      >
        <Text className="text-center font-semibold text-cream">{isLoading ? "Saving..." : "Save Profile"}</Text>
      </Pressable>
    </ScrollView>
  );
}
