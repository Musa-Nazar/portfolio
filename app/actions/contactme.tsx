"use server";

import { submittedSchema } from "@/components/ContactSec";
import { BrevoClient } from "@getbrevo/brevo";

const brevoTransport = new BrevoClient({
  apiKey: process.env?.BREVO_API_KEY || "",
});
const contactme = async (formData: submittedSchema) => {
  try {
    await brevoTransport.transactionalEmails.sendTransacEmail({
      subject: "Contact Request",
      htmlContent: `<html>
    <body style="font-size: 16px; font-family: Arial;">
    <p>Hello, My name is ${formData?.firstName} ${formData?.lastName}</p>
    <h2>Content: </h2>
    <p>${formData?.message}</p>
    <br/>
    Plese reach out to me using this email <a href="${formData?.email}">${formData?.email}</a>
    </body>
    </html>`,
      sender: {
        name: `${formData?.firstName} ${formData?.lastName}`,
        email: "moses120509@gmail.com",
      },
      to: [{ email: "musa120509@gmail.com", name: "Musa Nazar" }],
    });
    return true;
  } catch (error) {
    throw { error: true, message: "Unable to send email, please try again" };
  }
};

export default contactme;
