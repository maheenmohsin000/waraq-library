"use client";

import { useState } from "react";
import {
  UserRound,
  Mail,
  Feather,
  MessageSquareText,
  Send,
  CircleCheck,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const MAX_MESSAGE_LENGTH = 1500;

function toUrduNumber(value) {
  return String(value).replace(
    /\d/g,
    (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]
  );
}

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "براہِ کرم اپنا نام درج کریں۔";
  } else if (values.name.trim().length < 2) {
    errors.name = "نام کم از کم دو حروف پر مشتمل ہونا چاہیے۔";
  }

  if (!values.email.trim()) {
    errors.email = "براہِ کرم اپنا ای میل پتہ درج کریں۔";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "درست ای میل پتہ درج کریں۔";
  }

  if (!values.subject.trim()) {
    errors.subject = "براہِ کرم پیغام کا موضوع درج کریں۔";
  }

  if (!values.message.trim()) {
    errors.message = "براہِ کرم اپنا پیغام لکھیں۔";
  } else if (values.message.trim().length < 10) {
    errors.message = "پیغام کم از کم دس حروف پر مشتمل ہونا چاہیے۔";
  } else if (values.message.length > MAX_MESSAGE_LENGTH) {
    errors.message = "پیغام کی مقررہ حد سے تجاوز ہو گیا ہے۔";
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    const validationErrors = validateForm(values);

    setErrors((previous) => ({
      ...previous,
      [name]: validationErrors[name] || "",
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm(values);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField = Object.keys(validationErrors)[0];

      event.currentTarget.elements.namedItem(firstInvalidField)?.focus();

      return;
    }

    setIsSubmitted(true);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setIsSubmitted(false);
  }

  if (isSubmitted) {
    return (
      <div
        className="contact-success"
        role="status"
        aria-live="polite"
      >
        <div className="contact-success-icon">
          <CircleCheck size={42} strokeWidth={1.4} />
        </div>

        <h2>آپ کا شکریہ!</h2>

        <p>
          آپ کا پیغام درست طریقے سے درج ہو گیا ہے۔
        </p>

        <p className="contact-demo-note">
          یہ ایک نمائشی فارم ہے۔ آپ کا پیغام ارسال نہیں کیا گیا۔
        </p>

        <button
          type="button"
          className="contact-reset-button"
          onClick={handleReset}
        >
          <RotateCcw size={18} />
          <span>نیا پیغام لکھیں</span>
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="contact-form-heading">
        <h2>اپنا پیغام لکھیں</h2>

        <p>
          تمام خانے پُر کرنا ضروری ہیں۔
        </p>
      </div>

      <div className="contact-form-row">
        {/* Name */}

        <div
          className={`contact-field ${
            errors.name ? "has-error" : ""
          }`}
        >
          <label htmlFor="contact-name">
            <UserRound size={18} />
            <span>آپ کا نام</span>
          </label>

          <input
            id="contact-name"
            name="name"
            type="text"
            dir="auto"
            placeholder="اپنا مکمل نام لکھیں"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={80}
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={
              errors.name ? "contact-name-error" : undefined
            }
          />

          {errors.name && (
            <p
              id="contact-name-error"
              className="contact-field-error"
              role="alert"
            >
              <CircleAlert size={15} />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Email */}

        <div
          className={`contact-field ${
            errors.email ? "has-error" : ""
          }`}
        >
          <label htmlFor="contact-email">
            <Mail size={18} />
            <span>ای میل پتہ</span>
          </label>

          <input
            id="contact-email"
            name="email"
            type="email"
            dir="ltr"
            placeholder="example@email.com"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={254}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "contact-email-error" : undefined
            }
          />

          {errors.email && (
            <p
              id="contact-email-error"
              className="contact-field-error"
              role="alert"
            >
              <CircleAlert size={15} />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      {/* Subject */}

      <div
        className={`contact-field ${
          errors.subject ? "has-error" : ""
        }`}
      >
        <label htmlFor="contact-subject">
          <Feather size={18} />
          <span>موضوع</span>
        </label>

        <input
          id="contact-subject"
          name="subject"
          type="text"
          dir="auto"
          placeholder="آپ کس بارے میں بات کرنا چاہتے ہیں؟"
          value={values.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={150}
          required
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
        />

        {errors.subject && (
          <p
            id="contact-subject-error"
            className="contact-field-error"
            role="alert"
          >
            <CircleAlert size={15} />
            <span>{errors.subject}</span>
          </p>
        )}
      </div>

      {/* Message */}

      <div
        className={`contact-field ${
          errors.message ? "has-error" : ""
        }`}
      >
        <label htmlFor="contact-message">
          <MessageSquareText size={18} />
          <span>آپ کا پیغام</span>
        </label>

        <textarea
          id="contact-message"
          name="message"
          dir="auto"
          rows={6}
          placeholder="یہاں اپنا پیغام لکھیے۔۔۔"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={MAX_MESSAGE_LENGTH}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message
              ? "contact-message-count contact-message-error"
              : "contact-message-count"
          }
          data-lenis-prevent
        />

        <div className="contact-message-footer">
          <div>
            {errors.message && (
              <p
                id="contact-message-error"
                className="contact-field-error"
                role="alert"
              >
                <CircleAlert size={15} />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <span
            id="contact-message-count"
            className={`contact-character-count ${
              values.message.length >= 1350 ? "near-limit" : ""
            }`}
            dir="ltr"
          >
            {toUrduNumber(values.message.length)}
            {" / "}
            {toUrduNumber(MAX_MESSAGE_LENGTH)}
          </span>
        </div>
      </div>

      {/* Submit */}

      <div className="contact-form-actions">
        <button
          type="submit"
          className="contact-submit-button"
        >
          <span>پیغام جمع کریں</span>
          <Send size={18} strokeWidth={1.6} />
        </button>

        <p className="contact-demo-note">
          یہ نمائشی فارم ہے۔ پیغامات محفوظ یا ارسال نہیں کیے جاتے۔
        </p>
      </div>
    </form>
  );
}