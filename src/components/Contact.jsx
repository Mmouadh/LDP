import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import { useTranslation } from "react-i18next";

export default function ContactForm() {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    if (!form.service) {
      setStatus(t("contact.alertService"));
      return;
    }

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_PUBLIC_KEY
      );
      setStatus(t("contact.success"));
      setForm({ name: "", email: "", service: "", budget: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus(t("contact.error"));
    }
  };

  const inputStyle =
    "w-full bg-black/10 border border-gray-700 rounded-[12px] px-4 py-3 text-white focus:outline-none focus:border-blue-500";

  return (
    <section id="contact" className="flex items-center justify-center py-16 bg-white">
      <div
        style={{
          background: "#555",
          borderRadius: "16px",
          boxShadow: "0 2px 16px rgba(0,0,0,0.4)",
          padding: "1.5rem 1.5rem",
          width: "90%",
          maxWidth: "1200px",
        }}
      >
        <h2 className="text-2xl font-bold mb-7 text-center text-blue-300">
          {t("contact.title")}
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name */}
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder={t("contact.name")}
            className={inputStyle}
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder={t("contact.email")}
            className={inputStyle}
          />

          {/* Service */}
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
            className={`${inputStyle} ${
              form.service === "" ? "text-gray-400" : "text-gray-200"
            }`}
          >
            <option value="" disabled>
              {t("contact.selectService")}
            </option>
            <option className="text-gray-700" value="Portfolio Website">
              {t("contact.service1")}
            </option>
            <option className="text-gray-700" value="Landing Page / Vitrine">
              {t("contact.service2")}
            </option>
            <option className="text-gray-700" value="Single Page App">
              {t("contact.service3")}
            </option>
            <option className="text-gray-700" value="E-commerce Website">
              {t("contact.service4")}
            </option>
            <option className="text-gray-700" value="Other">
              {t("contact.service5")}
            </option>
          </select>

          {/* Budget */}
          <div className="relative">
            <input
              type="number"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              placeholder={t("contact.budget")}
              className={`${inputStyle} pr-14`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">
              TND
            </span>
          </div>

          {/* Message */}
          <textarea
            name="message"
            required
            value={form.message}
            onChange={handleChange}
            rows={screenWidth > 700 ? 5 : 4}
            placeholder={t("contact.message")}
            className={`${inputStyle} resize-none`}
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-400 text-white py-3 px-6 rounded font-semibold transition hover:bg-blue-300 hover:scale-[1.02]"
          >
            {t("contact.button")}
          </button>
        </form>

        {status && (
          <div className="mt-4 text-center text-sm text-green-400">{status}</div>
        )}
      </div>
    </section>
  );
}
