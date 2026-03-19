import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";
import type { ContactRequestLanguage } from "@workspace/api-client-react/src/generated/api.schemas";

// Matching schema from API spec exactly
const formSchema = z.object({
  name: z.string().min(2, { message: "Jméno musí mít alespoň 2 znaky" }),
  email: z.string().email({ message: "Zadejte platný email" }),
  phone: z.string().optional(),
  language: z.enum(["french", "spanish", "english", "other"] as const, {
    required_error: "Vyberte prosím jazyk",
  }),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [success, setSuccess] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      language: "english",
      message: "",
    },
  });

  const { mutate: submitContact, isPending, isError, error } = useSubmitContact({
    mutation: {
      onSuccess: () => {
        setSuccess(true);
        form.reset();
        // Hide success message after 5 seconds
        setTimeout(() => setSuccess(false), 5000);
      }
    }
  });

  const onSubmit = (data: FormValues) => {
    submitContact({ data });
  };

  return (
    <div id="kontakt" className="w-full max-w-xl mx-auto bg-card rounded-3xl p-8 sm:p-10 shadow-xl shadow-primary/5 border border-border/50">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-display font-bold text-foreground">Rezervovat první lekci</h3>
        <p className="mt-2 text-muted-foreground">Vyplňte formulář a my se vám ozveme do 24 hodin s návrhem termínu.</p>
      </div>

      {success ? (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3 animate-in fade-in zoom-in duration-300">
          <CheckCircle className="w-12 h-12 text-green-500" />
          <p className="font-semibold text-lg">Děkujeme! Ozveme se vám do 24 hodin.</p>
        </div>
      ) : (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-foreground ml-1">Jméno a příjmení *</label>
            <input 
              {...form.register("name")}
              placeholder="Jan Novák"
              className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            />
            {form.formState.errors.name && (
              <p className="text-destructive text-sm ml-1">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground ml-1">E-mail *</label>
              <input 
                {...form.register("email")}
                placeholder="jan@email.cz"
                className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
              />
              {form.formState.errors.email && (
                <p className="text-destructive text-sm ml-1">{form.formState.errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground ml-1">Telefon</label>
              <input 
                {...form.register("phone")}
                placeholder="+420 777 123 456"
                className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-foreground ml-1">Zvolte jazyk *</label>
            <select 
              {...form.register("language")}
              className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all appearance-none cursor-pointer"
            >
              <option value="english">Angličtina</option>
              <option value="french">Francouzština</option>
              <option value="spanish">Španělština</option>
              <option value="other">Jiný (napište do zprávy)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-foreground ml-1">Zpráva / Vaše cíle</label>
            <textarea 
              {...form.register("message")}
              placeholder="Chci se připravit na pohovor / Chci se domluvit na dovolené..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none"
            />
          </div>

          {isError && (
            <div className="p-4 rounded-xl bg-destructive/10 text-destructive flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm font-medium">Něco se pokazilo. Zkuste to prosím znovu nebo nám zavolejte.</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200"
          >
            {isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Odesílám...
              </>
            ) : (
              <>
                Odeslat žádost
                <Send className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
          
          <p className="text-center text-xs text-muted-foreground mt-4">
            Odesláním formuláře souhlasíte se zpracováním osobních údajů pro účely kontaktování.
          </p>
        </form>
      )}
    </div>
  );
}
