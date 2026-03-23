import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useSubmitLead } from "@workspace/api-client-react";
import { getWhatsAppLink, WA_MESSAGES } from "@/config";

const formSchema = z.object({
  name: z.string().trim().min(2, "Zadejte prosím své jméno"),
  contact: z.string().trim().min(4, "Zadejte prosím e-mail nebo WhatsApp číslo"),
});

type FormValues = z.infer<typeof formSchema>;

interface LeadFormProps {
  language: string;
  page: string;
}

export default function LeadForm({ language, page }: LeadFormProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const submitLead = useSubmitLead();

  const onSubmit = (data: FormValues) => {
    setStatus("idle");
    submitLead.mutate(
      {
        name: data.name,
        contact: data.contact,
        language,
        page,
        pageUrl: window.location.href,
      },
      {
        onSuccess: () => {
          setStatus("success");
          reset();
        },
        onError: () => {
          setStatus("error");
        },
      }
    );
  };

  if (status === "success") {
    return (
      <div className="glass-panel p-8 rounded-2xl text-center bg-green-50/50 border-green-100 flex flex-col items-center animate-in fade-in zoom-in duration-300">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-green-900 mb-2">Děkujeme!</h3>
        <p className="text-green-700">Ozveme se vám co nejdříve.</p>
      </div>
    );
  }

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="glass-panel p-6 sm:p-8 rounded-3xl w-full max-w-md mx-auto"
      data-form="lead"
    >
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1 ml-1">Jméno</label>
          <input
            {...register("name")}
            id="name"
            placeholder="Vaše jméno"
            disabled={submitLead.isPending}
            className={`w-full px-5 py-3.5 bg-white border-2 rounded-xl outline-none transition-all duration-200 ${
              errors.name ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10" : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
            }`}
          />
          {errors.name && <p className="text-destructive text-sm mt-1.5 ml-1">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="contact" className="block text-sm font-medium text-foreground mb-1 ml-1">WhatsApp nebo e-mail</label>
          <input
            {...register("contact")}
            id="contact"
            placeholder="Kam se vám máme ozvat?"
            disabled={submitLead.isPending}
            className={`w-full px-5 py-3.5 bg-white border-2 rounded-xl outline-none transition-all duration-200 ${
              errors.contact ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10" : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
            }`}
          />
          {errors.contact && <p className="text-destructive text-sm mt-1.5 ml-1">{errors.contact.message}</p>}
        </div>

        <button
          type="submit"
          disabled={submitLead.isPending}
          className="w-full pill-button-primary mt-4 py-4"
        >
          {submitLead.isPending ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" /> Odesílám...
            </span>
          ) : "Odeslat nezávaznou poptávku"}
        </button>

        {status === "error" && (
          <div className="mt-4 p-4 bg-destructive/5 border border-destructive/20 rounded-xl text-sm flex gap-3 text-destructive animate-in fade-in">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <div>
              <p className="font-medium">Něco se nepodařilo.</p>
              <p className="mt-1 opacity-90">
                Zkuste to prosím znovu nebo nám raději <a href={getWhatsAppLink(WA_MESSAGES.general)} target="_blank" rel="noopener" className="underline font-semibold hover:text-destructive">napište přímo na WhatsApp</a>.
              </p>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
