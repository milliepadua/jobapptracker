import { z } from "zod";
import { getToday } from "../utils/date";

const dateFormat = /^\d{4}-\d{2}-\d{2}$/;
const digitsOnly = /^\d*$/;

export const applicationSchema = z
  .object({
    company: z
      .string()
      .trim()
      .min(1, "Please enter the company/organization name."),
    jobTitle: z.string().trim().min(1, "Please enter the job title."),
    referenceNumber: z
      .string()
      .trim()
      .min(1, "Please enter a reference number"),
    location: z
      .string()
      .trim()
      .min(1, "Please enter a city, or type Remote or Hybrid."),
    dateApplied: z
      .string()
      .regex(
        dateFormat,
        "Use the format YYYY-MM-DD (Year-Month-Day), eg. 2026-09-01",
      ),
    status: z.enum(["Applied", "Interview", "Offer", "Rejected"], {
      message: "Please select a status.",
    }),
    salaryMin: z
      .string()
      .regex(digitsOnly, "Numbers only, no $ or commas or dots"), //the numbers will stay as string in the form, and use Number() when comparing
    salaryMax: z
      .string()
      .regex(digitsOnly, "Numbers only, no $ or commas or dots"), //the numbers will stay as string in the form, and use Number() when comparing
    interviewDate: z
      .string()
      .regex(
        dateFormat,
        "Use the format YYYY-MM-DD (Year-Month-Day), eg. 2026-09-01",
      )
      .or(z.literal("")),
    offerAmount: z
      .string()
      .regex(digitsOnly, "Numbers only, no $ or commas or dots"),
    contactEmail: z
      .email("Enter a valid email, or leave it empty")
      .or(z.literal("")),
    notes: z
      .string()
      .max(
        1000,
        "Notes can be at most 1000 characters; you can write here the link to the job posting",
      ),
  })

  //Rules from this point onward

  // Number 1: Date applied cannot be in the future
  .refine((data) => data.dateApplied <= getToday(), {
    message:
      "Date entered cannot be a future date, it must be a past or current date",
    path: ["dateApplied"],
  })

  // Number 2: max salary must be at least the same as the min salary, if both are filled.
  .refine(
    (data) =>
      data.salaryMin === "" ||
      data.salaryMax === "" ||
      Number(data.salaryMax) >= Number(data.salaryMin),
    {
      message: "Maximum salary must be the same or more than the minimum.",
      path: ["salaryMax"],
    },
  )

  // Number 3: Interview status must have an interview date
  .refine((data) => data.status !== "Interview" || data.interviewDate !== "", {
    message: "Please enter the interview date",
    path: ["interviewDate"],
  })

  // Number 4: Interview date must be on or after the date of application
  .refine(
    (data) =>
      data.interviewDate === "" || data.interviewDate >= data.dateApplied,
    {
      message: "The interview date must be on or after the date applied",
      path: ["interviewDate"],
    },
  )

  // Number 5: Offer status needs to have an offer amount
  .refine((data) => data.status !== "Offer" || data.offerAmount !== "", {
    message: "Enter the offer amount as a whole number",
    path: ["offerAmount"],
  })

  // Number 6: Offer amount must be empty when status is not on "Offer"
  .refine((data) => data.status === "Offer" || data.offerAmount === "", {
    message: "Leave the offer amount empty, unless the status is Offer",
    path: ["offerAmount"],
  });

export type ApplicationForm = z.infer<typeof applicationSchema>; // type of the form data

export type Application = ApplicationForm & { id: string }; // saved application is the form data plus the id
