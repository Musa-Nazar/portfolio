"use client";
import { useRef, useTransition } from "react";
import ScreenScale from "./ScreenScale";
import { useInView, motion } from "framer-motion";
import contactme from "@/app/actions/contactme";
import useForm from "@/hooks/useForm";
import { showToast } from "nextjs-toast-notify";
import { error } from "console";

export interface submittedSchema {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

interface styles {
  inputField: string;
  input: string;
  btn: string;
  error: string;
}

const styles: styles = {
  inputField: "mb-[3.7rem] max-lg:mb-8 relative",
  input:
    "font-['DM_Sans'] font-bold text-[1.6rem] leading-[1.8rem] text-[#4F4F4F] border-b border-[#4F4F4F] w-full py-4 focus:border-[#27AE60] focus:outline-0 transition-[border-color] duration-300 ease-linear placeholder:text-[1.4rem] relative",
  btn: "px-[3.3rem] py-[1.2rem] block mx-auto font-['DM_Sans'] font-medium text-[1.4rem] leading-[1.8rem] text-white bg-[#27AE60] hover:opacity-90 active:scale-90 transition-[scale] duration-150 ease-linear",
  error:
    "absolute bottom-0 translate-y-[100%] left-0 text-[1.2rem] font-['DM_Sans'] text-red-500 max-lg:text-[1rem]",
};

const schema = {
  firstName: { pattern: /^[A-Za-z]{3,}$/ },
  lastName: { pattern: /^[A-Za-z]{3,}$/ },
  email: { pattern: /^[\w\d!@#$%^&*/]{3,}@[\w\d]{3,5}.com$/ },
  message: { pattern: /^[\w\d\s\.,]{15,}$/ },
};

const ContactSec: React.FC = () => {
  // MOTION SETUP
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // USE FORM
  const { handleChange, newSchema: formData, clearForm } = useForm(schema);

  // USE TRANSITION
  const [isPending, StartFunction] = useTransition();

  // FORM SUBMIT
  const formSubmit = () => {
    // IF ITS ALREADY SENDING
    if (isPending)
      return showToast.warning("Message is sending, please wait", {
        duration: 500,
        position: "bottom-right",
        transition: "bounceIn",
        sound: true,
        progress: false,
      });

    // CHECK FORM VALIDITY
    const formIsValid: boolean =
      formData?.firstName?.isValid &&
      formData?.lastName?.isValid &&
      formData?.email?.isValid &&
      formData?.message?.isValid;

    // IF ORM IS NOT VALID
    if (!formIsValid)
      return showToast.error(`Please fill the form appropriately`, {
        duration: 2000,
        position: "bottom-right",
        transition: "bounceIn",
        sound: true,
        progress: false,
      });

    // IF FORM IS VALID
    StartFunction(async () => {
      try {
        const submittedFormData: submittedSchema = {
          firstName: formData?.firstName?.value,
          lastName: formData?.lastName?.value,
          email: formData?.email?.value,
          message: formData?.message?.value,
        };
        await contactme(submittedFormData);
        showToast.success("Message Sent Sucessfully", {
          duration: 1000,
          position: "bottom-right",
          transition: "bounceIn",
          sound: true,
        });
      } catch (error: any) {
        if (error?.error)
          return showToast.error(error?.message, {
            duration: 1000,
            position: "bottom-right",
            transition: "bounceIn",
            sound: true,
          });
      }
    });
  };

  // XML
  const xml: React.ReactNode = (
    <section
      className="bg-(--bg-color) pb-40 max-lg:pb-12"
      ref={ref}
      id="contact"
    >
      <ScreenScale type="div">
        <h1 className="mb-[8.2rem] font-bold font-['DM_Sans'] text-[4.8rem] leading-[6.2rem] text-center text-white max-lg:text-[3rem] max-lg:leading-[1.1] max-lg:mb-8">
          Contact Me
        </h1>
        <motion.form
          className="max-w-[75.3rem] mx-auto"
          action={formSubmit}
          initial={{ scale: 0 }}
          animate={{ scale: isInView ? 1 : 0 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          {/* NAMES */}
          <div className="flex gap-[3.7rem]">
            <div className={`${styles.inputField} w-[50%]`}>
              <input
                type="text"
                name="firstName"
                id="firstName"
                className={`${styles.input} ${
                  formData.firstName?.isTouched && !formData.firstName?.isValid
                    ? "border-red-500"
                    : " "
                }`}
                placeholder="First Name"
                onChange={handleChange}
              />
              {formData.firstName?.isTouched &&
                !formData.firstName?.isValid && (
                  <p className={`${styles.error}`}>
                    First name should have atleast 3 chracters
                  </p>
                )}
            </div>
            <div className={`${styles.inputField} w-[50%]`}>
              <input
                type="text"
                name="lastName"
                id="lastName"
                className={`${styles.input} ${
                  formData.lastName?.isTouched && !formData.lastName?.isValid
                    ? "border-red-500"
                    : " "
                }`}
                placeholder="Last Name"
                onChange={handleChange}
              />
              {formData.lastName?.isTouched && !formData.lastName?.isValid && (
                <p className={`${styles.error}`}>
                  Last name should have atleast 3 chracters
                </p>
              )}
            </div>
          </div>
          {/* EMAIL */}
          <div className={`${styles.inputField} `}>
            <input
              type="email"
              name="email"
              id="email"
              className={`${styles.input} ${
                formData.email?.isTouched && !formData.email?.isValid
                  ? "border-red-500"
                  : " "
              }`}
              placeholder="Email"
              onChange={handleChange}
            />
            {formData.email?.isTouched && !formData.email?.isValid && (
              <p className={`${styles.error}`}>Email is not valid</p>
            )}
          </div>
          {/* MESSAGE */}
          <div className={`${styles.inputField}`}>
            <textarea
              name="message"
              id="message"
              className={`${styles.input} border! py-4 px-[1.2rem]! min-h-[10.9rem] ${
                formData.message?.isTouched && !formData.message?.isValid
                  ? "border-red-500!"
                  : " "
              }`}
              placeholder="Message"
              onChange={handleChange}
            />
            {formData.message?.isTouched && !formData.message?.isValid && (
              <p className={`${styles.error}`}>
                Message should be atleast 15 charcters, no spec chars
              </p>
            )}
          </div>
          {/* SUBMIT BUTTON */}
          <button className={`${styles.btn}`} disabled={isPending}>
            {isPending ? "Sending" : "Send Message"}
          </button>
        </motion.form>
      </ScreenScale>
    </section>
  );
  return xml;
};

export default ContactSec;
