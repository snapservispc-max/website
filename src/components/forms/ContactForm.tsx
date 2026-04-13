"use client";

import { useForm, ValidationError } from "@formspree/react";
import { Send, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [state, handleSubmit] = useForm("mjgpwdvz");

  if (state.succeeded) {
    return (
      <div className="bg-success/10 border border-success/30 p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
        <CheckCircle2 size={48} className="text-success" />
        <h3 className="text-2xl font-bold font-heading text-foreground">Děkujeme, zpráva byla odeslána!</h3>
        <p className="text-foreground/70">
          Váš požadavek jsme v pořádku přijali. Naši technici se na něj podívají a ozveme se vám zpět na zadané telefonní číslo co nejdříve to bude možné.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-bold text-foreground">Jméno a příjmení <span className="text-primary">*</span></label>
          <input 
            type="text" 
            id="name" 
            name="name"
            required
            placeholder="Jan Novák" 
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
          />
          <ValidationError prefix="Jméno" field="name" errors={state.errors} className="text-red-600 text-sm" />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-bold text-foreground">Telefon <span className="text-primary">*</span></label>
          <input 
            type="tel" 
            id="phone" 
            name="phone"
            required
            placeholder="+420 123 456 789" 
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
          />
          <ValidationError prefix="Telefon" field="phone" errors={state.errors} className="text-red-600 text-sm" />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="device" className="text-sm font-bold text-foreground">Značka a model zařízení <span className="text-slate-400 font-normal">(Volitelné)</span></label>
        <input 
          type="text" 
          id="device" 
          name="device"
          placeholder="Např. iPhone 13, Samsung S22, HP Pavilion..." 
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-bold text-foreground">Popis problému <span className="text-primary">*</span></label>
        <textarea 
          id="message" 
          name="message"
          required
          rows={4} 
          placeholder="Co se zařízení stalo? Displej přestal reagovat po pádu, notebook hučí..." 
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-y"
        ></textarea>
        <ValidationError prefix="Popis problému" field="message" errors={state.errors} className="text-red-600 text-sm" />
      </div>

      <div className="text-xs text-foreground/50">
        Odesláním formuláře souhlasíte se zpracováním údajů pro účely kalkulace nezávazné opravy. <span className="text-primary">* označuje povinná pole.</span>
      </div>

      <button 
        type="submit" 
        disabled={state.submitting}
        className="w-full bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-white font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-transform shadow-md"
      >
        {state.submitting ? (
          <span className="animate-pulse">Odesílám...</span>
        ) : (
          <>
            <Send size={20} /> Odeslat poptávku
          </>
        )}
      </button>
    </form>
  );
}
