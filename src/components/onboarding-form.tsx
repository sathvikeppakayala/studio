"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { UserData } from "@/lib/types";

const interests = [
  { id: "school", label: "School" },
  { id: "friends", label: "Friends" },
  { id: "family", label: "Family" },
  { id: "future", label: "My Future" },
  { id: "hobbies", label: "Hobbies" },
  { id: "health", label: "Health & Wellness" },
];

const onboardingSchema = z.object({
  age: z.number().min(13, { message: "You must be at least 13 years old." }).max(25),
  interests: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one interest.",
  }),
});

type OnboardingFormValues = z.infer<typeof onboardingSchema>;

export function OnboardingForm() {
  const router = useRouter();
  const [ageValue, setAgeValue] = useState(18);

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      age: 18,
      interests: ["school"],
    },
  });

  function onSubmit(data: OnboardingFormValues) {
    const userData: UserData = {
      age: data.age,
      interests: data.interests,
    }
    localStorage.setItem("onboardingComplete", "true");
    localStorage.setItem("userData", JSON.stringify(userData));
    router.push("/chat");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="age"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Age: {ageValue}</FormLabel>
              <FormControl>
                <Slider
                  min={13}
                  max={25}
                  step={1}
                  defaultValue={[field.value]}
                  onValueChange={(vals) => {
                    field.onChange(vals[0]);
                    setAgeValue(vals[0]);
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="interests"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel className="text-base">What's on your mind?</FormLabel>
                <FormDescription>
                  Select a few topics you'd like to explore.
                </FormDescription>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {interests.map((item) => (
                  <FormField
                    key={item.id}
                    control={form.control}
                    name="interests"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={item.id}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, item.id])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== item.id
                                      )
                                    );
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">
                            {item.label}
                          </FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" size="lg">Get Started</Button>
      </form>
    </Form>
  );
}
