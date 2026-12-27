import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { errorMessage } from "../../shared/api/client";
import { Button } from "../../shared/components/Button";

interface SubmitStatus {
  type: "success" | "error" | null;
  message: string;
}

export const MessageForm = () => {
  // Création de state pour la gestion du fomulaire de contact//
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({
    type: null,
    message: "",
  });

  // Fonction de soumission du formulaire //
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });
    
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      const autoReplyTemplateId = import.meta.env
        .VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID;

      // Vérification des variables d'environnement
      if (!serviceId || !templateId || !publicKey || !autoReplyTemplateId) {
        throw new Error(
          "Configuration EmailJS incomplète dans le fichier .env",
        );
      }

      // 1. Envoi de la notification à TOI (Admin)
      await emailjs.send(
        serviceId,
        templateId,
        {
          user_name: formData.name,
          user_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        publicKey,
      );

      // 2. Accusé de réception au visiteur (template séparé)
      await emailjs.send(
        serviceId,
        autoReplyTemplateId,
        {
          user_name: formData.name,
          user_email: formData.email,
          to_email: formData.email,
          email: formData.email,
          subject: formData.subject,
        },
        publicKey,
      );

      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitStatus({
        type: "success",
        message: "Message envoyé avec succès !",
      });
      // Ajout du timer pour effacer le message après 3 seconde
      setTimeout(() => {
        setSubmitStatus({ type: null, message: "" });
      }, 3000);
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: "Erreur lors de l'envoi : " + errorMessage(err),
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium mb-2"
          >
            Nom
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            id="name"
            className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
            placeholder="votre nom..."
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium mb-2"
          >
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            id="email"
            className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
            placeholder="contact@exemple.com"
          />
        </div>
        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium mb-2"
          >
            Sujet
          </label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            required
            id="subject"
            className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
            placeholder="Votre sujet..."
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            rows={5}
            className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer resize-none"
            placeholder="Bonjour..."
          />
        </div>
        {submitStatus.message && (
          <div
            className={`p-4 rounded-xl text-sm border animate-in fade-in duration-300 ${
              submitStatus.type === "success"
                ? "bg-primary/10 text-primary border-primary/20"
                : "bg-red-500/10 text-red-500 border-red-500/20"
            }`}
          >
            {submitStatus.message}
          </div>
        )}

        <Button
          className="w-full"
          type="submit"
          size="lg"
          disabled={isLoading}
        >
          {isLoading ? "Envoi en cours..." : "Envoyer"}
          <Send />
        </Button>
      </form>
    </div>
  );
};
