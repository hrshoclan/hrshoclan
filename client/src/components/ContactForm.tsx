import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Mail, User, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t("contact.required_field");
    }

    if (!formData.email.trim()) {
      newErrors.email = t("contact.required_field");
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t("contact.invalid_email");
    }

    if (!formData.message.trim()) {
      newErrors.message = t("contact.required_field");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Simulate API call - in production, replace with actual API endpoint
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Here you would send the data to your backend
      console.log("Form submitted:", formData);

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");

      // Reset error message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div className="relative">
          <label htmlFor="name" className="block text-sm font-display font-bold text-white mb-2">
            {t("contact.name")}
          </label>
          <div className="relative">
            <User className="absolute left-4 top-3.5 w-5 h-5 text-primary/50 pointer-events-none" />
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t("contact.name_placeholder")}
              className={`w-full bg-black/40 border ${
                errors.name ? "border-red-500" : "border-white/10"
              } text-white placeholder-muted-foreground pl-12 pr-4 py-3 font-body focus:outline-none focus:border-primary transition-colors`}
              disabled={isSubmitting}
            />
          </div>
          {errors.name && (
            <p className="text-red-500 text-xs mt-1 font-mono">{errors.name}</p>
          )}
        </div>

        {/* Email Field */}
        <div className="relative">
          <label htmlFor="email" className="block text-sm font-display font-bold text-white mb-2">
            {t("contact.email")}
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-3.5 w-5 h-5 text-primary/50 pointer-events-none" />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t("contact.email_placeholder")}
              className={`w-full bg-black/40 border ${
                errors.email ? "border-red-500" : "border-white/10"
              } text-white placeholder-muted-foreground pl-12 pr-4 py-3 font-body focus:outline-none focus:border-primary transition-colors`}
              disabled={isSubmitting}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1 font-mono">{errors.email}</p>
          )}
        </div>

        {/* Message Field */}
        <div className="relative">
          <label htmlFor="message" className="block text-sm font-display font-bold text-white mb-2">
            {t("contact.message")}
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-3.5 w-5 h-5 text-primary/50 pointer-events-none" />
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={t("contact.message_placeholder")}
              rows={6}
              className={`w-full bg-black/40 border ${
                errors.message ? "border-red-500" : "border-white/10"
              } text-white placeholder-muted-foreground pl-12 pr-4 py-3 font-body focus:outline-none focus:border-primary transition-colors resize-none`}
              disabled={isSubmitting}
            />
          </div>
          {errors.message && (
            <p className="text-red-500 text-xs mt-1 font-mono">{errors.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-black hover:bg-white font-display font-bold text-lg py-6 clip-corner-br tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? t("contact.sending") : t("contact.send")}
        </Button>

        {/* Success Message */}
        {submitStatus === "success" && (
          <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/50 text-green-400 font-mono text-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>{t("contact.success")}</span>
          </div>
        )}

        {/* Error Message */}
        {submitStatus === "error" && (
          <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/50 text-red-400 font-mono text-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{t("contact.error")}</span>
          </div>
        )}
      </form>
    </div>
  );
}
