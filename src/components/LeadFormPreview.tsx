import React from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Field {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  required: boolean;
}

interface LeadFormPreviewProps {
  name: string;
  fields: Field[];
}

export default function LeadFormPreview({ name, fields }: LeadFormPreviewProps) {
  return (
    <div className="w-full p-10 bg-muted/5 border border-border/10 rounded-[2.5rem] flex flex-col gap-10">
      <div className="flex flex-col gap-2">
         <h4 className="text-xs font-bold text-foreground/20 uppercase tracking-[0.2em] ml-1">Live Preview</h4>
         <div className="h-1 w-8 bg-accent rounded-full mb-4" />
      </div>

      <div className="space-y-8 max-w-lg mx-auto w-full">
        {fields.length === 0 ? (
          <div className="p-12 border border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-4 bg-muted/5 opacity-50">
             <AlertCircle className="w-10 h-10 text-foreground/10" />
             <p className="text-[11px] font-bold text-foreground/40 uppercase tracking-[0.2em] text-center leading-relaxed">
                Add fields to see your form preview live
             </p>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-500">
            {fields.map((field) => (
              <div key={field.id} className="space-y-4">
                <label className={cn(
                  "text-xs font-bold uppercase tracking-widest block transition-colors",
                  field.required ? "text-foreground" : "text-foreground/50"
                )}>
                   {field.label || "Untitled Field"}
                   {field.required && <span className="text-accent ml-1">*</span>}
                </label>
                
                <div className="relative group">
                   <input
                     disabled
                     type={field.type === "email" ? "email" : field.type === "phone" ? "tel" : "text"}
                     placeholder={field.placeholder || "Enter value..."}
                     className="w-full h-14 bg-muted/10 border border-border rounded-2xl px-6 text-sm text-foreground placeholder:text-foreground/20 outline-none transition-all group-hover:bg-muted/20"
                   />
                </div>
              </div>
            ))}
          </div>
        )}

        {fields.length > 0 && (
          <button className="w-full py-5 bg-accent text-background font-bold uppercase tracking-widest text-xs rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent flex items-center justify-center gap-3 mt-10">
            Submit Form
          </button>
        )}
      </div>
    </div>
  );
}
