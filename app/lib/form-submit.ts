const formSubmitEndpoint =
  "https://formsubmit.co/ajax/c405a9c58b3afeb2c94caac9d3ed80ba";

type FormFields = Record<string, string | undefined>;

type FormSubmitResponse = {
  success: boolean | string;
  message?: string;
};

function isFormSubmitResponse(value: unknown): value is FormSubmitResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    (typeof value.success === "boolean" || typeof value.success === "string") &&
    (!("message" in value) || typeof value.message === "string")
  );
}

export async function submitEmailForm(
  fields: FormFields,
  subject: string,
  replyTo: string
) {
  let response: Response;
  try {
    response = await fetch(formSubmitEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...fields,
        _subject: subject.replace(/[\r\n]/g, " "),
        _replyto: replyTo,
        _template: "table",
      }),
    });
  } catch {
    throw new Error("Could not connect to the email form service. Please try again.");
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("The email form service returned an unreadable response. Please try again.");
  }

  if (!isFormSubmitResponse(payload)) {
    throw new Error("The email form service returned an invalid response. Please try again.");
  }

  if (
    !response.ok ||
    (payload.success !== true && payload.success !== "true")
  ) {
    throw new Error(
      payload.message ?? "Your request could not be sent. Please try again."
    );
  }

  return payload.message ?? "Your request was sent successfully.";
}
