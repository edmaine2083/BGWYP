import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import {
  Area,
  CheckField,
  CheckGroup,
  Field,
  FormShell,
  SelectField,
  email,
  optional,
  phoneOpt,
  req,
  useForm,
  zip,
} from "./forms";
import {
  WORKSHOP_DATES,
  WORKSHOP_LOCATION,
  WORKSHOP_OPTIONS,
  WORKSHOP_TIME,
  WORKSHOP_TOPIC,
} from "@/content/workshops";
const HELP = ["Mentor", "Guest speaker", "Shadow host", "Event volunteer", "Other"];
export function VolunteerForm() {
  const schema = z.object({
    full_name: req("Full name"),
    email,
    phone: phoneOpt,
    zip,
    help_type: req("How you'd like to help"),
    availability: req("Availability"),
    motivation: req("Why you want to volunteer"),
    acknowledged: z.literal(true, { errorMap: () => ({ message: "Please confirm to continue." }) }),
  });
  const f = useForm(schema, {
    full_name: "",
    email: "",
    phone: "",
    zip: "",
    help_type: "",
    availability: "",
    motivation: "",
    acknowledged: false,
  });
  return (
    <FormShell
      table="volunteer_applications"
      title="Volunteer Application"
      onValid={f.validate}
      submitLabel="Submit application"
      success="Thanks for applying. We'll contact you about next steps, including screening and training."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field form={f} name="full_name" label="Full name" required autoComplete="name" />
        <Field form={f} name="email" label="Email" type="email" required autoComplete="email" />
        <Field form={f} name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
        <Field form={f} name="zip" label="ZIP" required autoComplete="postal-code" />
      </div>
      <SelectField
        form={f}
        name="help_type"
        label="How you'd like to help"
        required
        options={HELP}
      />
      <Field form={f} name="availability" label="Availability" required />
      <Area form={f} name="motivation" label="Why you want to volunteer" required />
      <CheckField
        form={f}
        name="acknowledged"
        required
        label="I understand I must complete a background check and safeguarding training and sign the Code of Conduct."
      />
    </FormShell>
  );
}

const PROGRAMS = [
  "Full pathway (Summer Accelerator + School-Year Program)",
  "Summer Accelerator only",
  "School-Year Program only",
  "Not sure yet",
];

export function InterestForm({
  presetAge = "",
  presetProgram = "",
}: {
  presetAge?: string;
  presetProgram?: string;
}) {
  const schema = z.object({
    guardian_name: req("Name"),
    email,
    phone: optional,
    zip,
    age_range: req("Age range"),
    program_interest: req("Program"),
    self_signup: z.boolean(),
    heard_from: optional,
  });
  const f = useForm(schema, {
    guardian_name: "",
    email: "",
    phone: "",
    zip: "",
    age_range: presetAge,
    program_interest: presetProgram || PROGRAMS[0] || "",
    self_signup: false,
    heard_from: "",
  });
  useEffect(() => {
    if (presetAge) f.set("age_range", presetAge);
  }, [presetAge, f.set]);
  useEffect(() => {
    if (presetProgram) f.set("program_interest", presetProgram);
  }, [presetProgram, f.set]);
  const self = !!f.values["self_signup"];
  return (
    <FormShell
      table="interest_list"
      title="Interest List"
      onValid={f.validate}
      submitLabel="Join the interest list"
      success="Thanks. You're on the list. We'll email you when enrollment details are announced."
    >
      <p className="text-sm text-muted-foreground">
        For parents and guardians. We do not collect your young person's name or personal details.
      </p>
      <CheckField form={f} name="self_signup" label="I am 18–24 and signing up for myself" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          form={f}
          name="guardian_name"
          label={self ? "Your name" : "Parent/guardian name"}
          required
          autoComplete="name"
        />
        <Field form={f} name="email" label="Email" type="email" required autoComplete="email" />
        <Field form={f} name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
        <Field form={f} name="zip" label="ZIP" required autoComplete="postal-code" />
      </div>
      <SelectField
        form={f}
        name="age_range"
        label={self ? "Your age range" : "Young person's age range"}
        required
        options={["11–13", "14–15", "16–17", "18–24"]}
      />
      <SelectField
        form={f}
        name="program_interest"
        label="Which phases can your young person join?"
        required
        options={PROGRAMS}
      />
      <p className="text-sm text-muted-foreground">
        The full pathway is recommended. The Summer Accelerator launches the journey, and the
        School-Year Program carries it forward. If your family can only join one phase right now,
        let us know.
      </p>
      <Field form={f} name="heard_from" label="How did you hear about us?" />
    </FormShell>
  );
}

const ATTENDEES = ["I'm a parent or guardian", "I'm 18 and signing up for myself"];

/** Saved with contact messages under the topic "Workshop sign-up", so no new table is needed. */
export function WorkshopForm() {
  const schema = z.object({
    name: req("Your name"),
    email,
    phone: phoneOpt,
    signer: req("Who is signing up"),
    teens: req("Number of teens"),
    workshops: z.array(z.string()).min(1, "Choose at least one workshop."),
    notes: z.string().trim().max(500, "Please keep this under 500 characters."),
  });
  const f = useForm(schema, {
    name: "",
    email: "",
    phone: "",
    signer: "",
    teens: "1",
    workshops: [],
    notes: "",
  });
  return (
    <FormShell
      table="contact_messages"
      title="Workshop sign-up"
      id="signup"
      formClassName="scroll-mt-32"
      onValid={() => {
        const data = f.validate();
        if (!data) return null;
        return {
          name: data.name,
          email: data.email,
          phone: data.phone || "",
          topic: WORKSHOP_TOPIC,
          message: [
            `Workshops: ${data.workshops.join("; ")}`,
            `Signing up as: ${data.signer}`,
            `Number of teens: ${data.teens}`,
            ...(data.notes ? [`Notes: ${data.notes}`] : []),
          ].join("\n"),
        };
      }}
      submitLabel="Sign up"
      doneTitle="Thanks for signing up."
      success={`The workshops are at ${WORKSHOP_LOCATION}, ${WORKSHOP_TIME}. We'll email you what to expect.`}
    >
      <p>
        Saturday workshops, {WORKSHOP_DATES}, {WORKSHOP_TIME}, at {WORKSHOP_LOCATION}.
      </p>
      <p className="text-sm text-muted-foreground">
        If the teen is under 18, a parent or guardian needs to sign up. Please do not include a young
        person's name or personal details.
      </p>
      <CheckGroup
        form={f}
        name="workshops"
        legend="Which workshops? *"
        options={WORKSHOP_OPTIONS}
      />
      {f.errors["workshops"] ? (
        <p role="alert" className="text-sm text-destructive">
          {f.errors["workshops"]}
        </p>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField form={f} name="signer" label="Who is signing up?" required options={ATTENDEES} />
        <SelectField
          form={f}
          name="teens"
          label="How many teens, ages 14 to 18?"
          required
          options={["1", "2", "3", "4 or more"]}
        />
        <Field form={f} name="name" label="Your name" required autoComplete="name" />
        <Field form={f} name="email" label="Email" type="email" required autoComplete="email" />
        <Field form={f} name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
      </div>
      <Area form={f} name="notes" label="Questions or anything we should know?" />
    </FormShell>
  );
}

export const IN_KIND_OFFER = "In-kind goods or services";
const OFFERS = [
  "Sector shadow",
  "Meeting room or space",
  "Guest session",
  "Sponsor a Student ($6,630)",
  "Year-round partnership (any level)",
  IN_KIND_OFFER,
  "Other",
];
const LEVELS = [
  "Not sure yet",
  "Presenting Partner ($25,000)",
  "Pillar Partner ($15,000)",
  "Stage Partner ($7,500)",
  "Mentor Circle Partner ($5,000)",
  "Program Supporter ($2,500)",
  "Neighborhood Partner ($1,000)",
];
export function PartnerForm({ presetOffer = "" }: { presetOffer?: string }) {
  const schema = z.object({
    organization: req("Organization"),
    contact_name: req("Contact name"),
    title: optional,
    email,
    phone: optional,
    partner_type: req("Partner type"),
    offers: z.array(z.string()),
    sponsorship_level: optional,
    message: optional,
    wants_template: z.boolean(),
  });
  const f = useForm(schema, {
    organization: "",
    contact_name: "",
    title: "",
    email: "",
    phone: "",
    partner_type: "",
    offers: presetOffer ? [presetOffer] : [],
    sponsorship_level: "",
    message: "",
    wants_template: false,
  });
  const offers = f.values["offers"] as string[];
  const lastPreset = useRef(presetOffer);
  useEffect(() => {
    if (presetOffer && presetOffer !== lastPreset.current && !offers.includes(presetOffer)) {
      f.set("offers", [...offers, presetOffer]);
    }
    lastPreset.current = presetOffer;
  }, [presetOffer, offers, f.set]);
  return (
    <FormShell
      table="partner_inquiries"
      title="Partner Inquiry"
      heading={false}
      onValid={f.validate}
      submitLabel="Send introduction"
      success="We'll follow up within two business days."
      extraAboveSubmit={
        <div className="space-y-3">
          <button
            type="button"
            className="btn btn-outline-deep mr-3"
            aria-pressed={!!f.values["wants_template"]}
            onClick={() => f.set("wants_template", !f.values["wants_template"])}
          >
            {f.values["wants_template"]
              ? "✓ Letter of commitment template requested"
              : "Request a letter of commitment template"}
          </button>
          <p className="text-sm text-muted-foreground">
            Submitting this form is not a commitment, and we won&apos;t ask for payment until
            partnerships open.
          </p>
        </div>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          form={f}
          name="organization"
          label="Organization"
          required
          autoComplete="organization"
        />
        <Field form={f} name="contact_name" label="Contact name" required autoComplete="name" />
        <Field form={f} name="title" label="Title" autoComplete="organization-title" />
        <Field form={f} name="email" label="Email" type="email" required autoComplete="email" />
        <Field form={f} name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
        <SelectField
          form={f}
          name="partner_type"
          label="Partner type"
          required
          options={["School", "Employer", "Bank", "College", "Community group", "Credit union", "Housing organization", "Other"]}
        />
      </div>
      <CheckGroup form={f} name="offers" legend="What could you offer?" options={OFFERS} />
      <SelectField
        form={f}
        name="sponsorship_level"
        label="Level you're interested in"
        options={LEVELS}
      />
      <Area form={f} name="message" label="Message" />
    </FormShell>
  );
}

const TOPICS = ["General", "Family", "Volunteer", "Partner", "Donation", "Safety concern"];
export function ContactForm({ presetTopic = "" }: { presetTopic?: string }) {
  const schema = z.object({
    name: req("Name"),
    email,
    phone: optional,
    topic: req("Topic"),
    message: req("Message"),
  });
  const f = useForm(schema, { name: "", email: "", phone: "", topic: presetTopic, message: "" });
  useEffect(() => {
    if (presetTopic) f.set("topic", presetTopic);
  }, [presetTopic, f.set]);
  const safety = f.values["topic"] === "Safety concern";
  return (
    <FormShell
      table={safety ? "safety_reports" : "contact_messages"}
      title="Send us a message"
      onValid={() => {
        const data = f.validate();
        if (!data) return null;
        if (data.topic === "Safety concern") {
          return {
            name: data.name,
            email: data.email,
            phone: data.phone || "",
            message: data.message,
          };
        }
        return data;
      }}
      submitLabel="Send message"
      doneTitle={
        safety
          ? "Thank you. A safeguarding lead will review this within 24 hours. If a young person is in danger, call 911."
          : "Thanks. We'll reply soon."
      }
      success={
        safety
          ? ""
          : "Thanks. We'll reply soon." /* TODO(BGWYP): reply time */
      }
      extraAboveSubmit={
        safety ? (
          <p
            role="alert"
            className="rounded-lg border-2 border-destructive p-4 font-semibold text-destructive"
          >
            If a young person is in danger, call 911.
          </p>
        ) : null
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field form={f} name="name" label="Name" required autoComplete="name" />
        <Field form={f} name="email" label="Email" type="email" required autoComplete="email" />
        <Field form={f} name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
        <SelectField form={f} name="topic" label="Topic" required options={TOPICS} />
      </div>
      <Area form={f} name="message" label="Message" required />
    </FormShell>
  );
}

const PROGRAM_UPDATE_AUDIENCES = [
  "Parent or guardian",
  "Young adult 18 or older",
  "School or community group",
];

export function ProgramUpdatesForm() {
  const f = useForm(
    z.object({
      email,
      audience: req("I am a..."),
    }),
    { email: "", audience: "" },
  );
  return (
    <FormShell
      table="program_updates"
      title="Get program updates"
      heading={false}
      onValid={() => {
        const data = f.validate();
        if (!data) return null;
        return { ...data, list_name: "program updates" };
      }}
      submitLabel="Keep me posted"
      success=""
      doneTitle="You're on the list. Our first cohort launches June 2027 in Baltimore."
    >
      <Field form={f} name="email" label="Email" type="email" required autoComplete="email" />
      <SelectField
        form={f}
        name="audience"
        label="I am a..."
        required
        options={PROGRAM_UPDATE_AUDIENCES}
      />
      <p className="text-sm text-muted-foreground">Under 18? Please ask a parent or guardian to sign up.</p>
    </FormShell>
  );
}

export function NotifyForm() {
  const f = useForm(z.object({ email, sponsor_interest: z.boolean() }), {
    email: "",
    sponsor_interest: false,
  });
  const [, force] = useState(0);
  return (
    <FormShell
      table="donation_notify_list"
      onValid={() => {
        force((n) => n + 1);
        return f.validate();
      }}
      submitLabel="Notify me"
      success="Thanks. We'll email you when giving opens."
    >
      <Field form={f} name="email" label="Email" type="email" required autoComplete="email" />
      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          className="mt-1"
          checked={!!f.values["sponsor_interest"]}
          onChange={(event) => f.set("sponsor_interest", event.target.checked)}
        />
        <span>I'm interested in sponsoring</span>
      </label>
    </FormShell>
  );
}

export function InvolvementForm({ interest }: { interest: string }) {
  const requireAck = interest === "Mentor or volunteer";
  const schema = z
    .object({
      full_name: req("Full name"),
      email,
      phone: phoneOpt,
      organization: optional,
      acknowledged: z.boolean(),
    })
    .superRefine((value, ctx) => {
      if (requireAck && !value.acknowledged) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["acknowledged"],
          message: "Please confirm to continue.",
        });
      }
    });
  const f = useForm(schema, {
    full_name: "",
    email: "",
    phone: "",
    organization: "",
    acknowledged: false,
  });
  return (
    <FormShell
      table="contact_messages"
      title={`Get involved: ${interest}`}
      heading={false}
      onValid={() => {
        const data = f.validate();
        if (!data) return null;
        const organization = data.organization?.trim();
        return {
          name: data.full_name,
          email: data.email,
          phone: data.phone || "",
          topic: interest,
          message: organization
            ? `Organization / affiliation: ${organization}`
            : "Organization / affiliation: not provided",
        };
      }}
      submitLabel="Send my details"
      success="Thank you! Our team will reach out shortly."
    >
      <p className="text-sm">
        Type of interest: <span className="font-semibold text-gold-deep">{interest}</span>
      </p>
      {interest === "Refer a family" ? (
        <p className="text-sm text-muted-foreground">
          We do not collect a young person&apos;s name or personal details on this form.
        </p>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field form={f} name="full_name" label="Full name" required autoComplete="name" />
        <Field
          form={f}
          name="email"
          label="Email address"
          type="email"
          required
          autoComplete="email"
        />
        <Field form={f} name="phone" label="Phone number (optional)" type="tel" autoComplete="tel" />
        <Field
          form={f}
          name="organization"
          label="Organization / affiliation"
          autoComplete="organization"
        />
      </div>
      {requireAck ? (
        <CheckField
          form={f}
          name="acknowledged"
          required
          label="I understand I must complete a background check and safeguarding training and sign the Code of Conduct."
        />
      ) : null}
    </FormShell>
  );
}
