export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export async function submitContactForm(data: ContactFormData) {
  const web3formsKey = process.env["NEXT_PUBLIC_WEB3FORMS_KEY"];

  if (!web3formsKey) {
    console.error("Web3Forms key not configured");
    throw new Error("Unable to submit form. Please try again or contact via WhatsApp.");
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3formsKey,
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
        from_name: "Portfolio Contact Form",
      }),
    });

    const result = await response.json();

    if (!result.success) {
      console.error("Web3Forms error:", result);
      throw new Error(result.message || "Failed to send message");
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    throw error;
  }
}
