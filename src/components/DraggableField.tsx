import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { 
  GripVertical, 
  Trash2, 
  ShieldCheck, 
  Mail, 
  Phone, 
  ChevronDown, 
  CheckSquare, 
  Type, 
  AlertCircle,
  GripHorizontal,
  Pencil
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DraggableFieldProps {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  required: boolean;
  onDelete: (id: string) => void;
  onToggleRequired: (id: string) => void;
  onLabelChange: (id: string, label: string) => void;
  onPlaceholderChange: (id: string, placeholder: string) => void;
}

const typeIcons = {
  text: Type,
  email: Mail,
  phone: Phone,
  dropdown: ChevronDown,
  checkbox: CheckSquare,
};

const typeLabels = {
  text: "Short Text",
  email: "Email",
  phone: "Phone",
  dropdown: "Dropdown",
  checkbox: "Checkbox",
};

export default function DraggableField({ 
  id, 
  type, 
  label, 
  placeholder,
  required, 
  onDelete, 
  onToggleRequired,
  onLabelChange,
  onPlaceholderChange
}: DraggableFieldProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const Icon = typeIcons[type as keyof typeof typeIcons] || Type;
  const typeLabel = typeLabels[type as keyof typeof typeLabels] || "Short Text";

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative flex flex-col gap-6 p-8 bg-muted/10 border border-border rounded-[2.5rem] transition-all",
        isDragging ? "z-50 opacity-50 shadow-2xl scale-105 border-accent bg-accent/5" : "hover:border-accent/40"
      )}
    >
      {/* Row 1: Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div 
            {...attributes} 
            {...listeners} 
            className="cursor-grab active:cursor-grabbing p-2 text-foreground/10 hover:text-accent transition-colors"
          >
            <GripHorizontal className="w-5 h-5" />
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-muted/40 border border-border rounded-xl">
             <Pencil className="w-3.5 h-3.5 text-accent" />
             <span className="text-[10px] font-bold text-foreground uppercase tracking-widest">{typeLabel}</span>
             <ChevronDown className="w-3.5 h-3.5 text-foreground/20" />
          </div>

          <button 
            onClick={() => onToggleRequired(id)}
            className={cn(
               "px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border",
               required 
                ? "bg-accent/10 border-accent/40 text-accent" 
                : "bg-muted/10 border-border text-foreground/40 hover:text-foreground"
            )}
          >
             {required ? "Required" : "Optional"}
          </button>
        </div>

        <button 
           onClick={() => onDelete(id)}
           className="p-2.5 text-foreground/20 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Row 2: Inputs */}
      <div className="space-y-4">
        <div className="relative">
           <input
             type="text"
             value={label}
             onChange={(e) => onLabelChange(id, e.target.value)}
             placeholder="Field Label"
             className="w-full bg-muted/20 border border-border focus:border-accent/50 p-4 rounded-xl text-foreground font-medium text-sm outline-none transition-all"
           />
        </div>
        <div className="relative">
           <input
             type="text"
             value={placeholder}
             onChange={(e) => onPlaceholderChange(id, e.target.value)}
             placeholder="Field Placeholder"
             className="w-full bg-muted/20 border border-border focus:border-accent/50 p-4 rounded-xl text-foreground font-medium text-sm outline-none transition-all"
           />
        </div>
      </div>
    </div>
  );
}
