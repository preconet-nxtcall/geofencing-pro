"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ChevronLeft, 
  LayoutList, 
  Save, 
  Type, 
  Mail, 
  Phone, 
  ChevronDown, 
  CheckSquare, 
  Trash2,
  Plus,
  X,
  Check
} from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import DraggableField from "@/components/DraggableField";
import LeadFormPreview from "@/components/LeadFormPreview";

let fieldCounter = 0;

interface Field {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  required: boolean;
}

export default function CreateLeadFormPage() {
  const [formName, setFormName] = useState("Leads form new");
  const [fields, setFields] = useState<Field[]>([
    { id: "f1", type: "text", label: "Full Name", placeholder: "Enter your full name", required: true },
    { id: "f2", type: "email", label: "Email Address", placeholder: "Enter your email", required: false },
    { id: "f3", type: "phone", label: "Phone Number", placeholder: "Enter your phone number", required: true },
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const addField = () => {
    const newField = {
      id: `field-${++fieldCounter}`,
      type: "text",
      label: "New Field",
      placeholder: "Enter value...",
      required: false,
    };
    setFields([...fields, newField]);
  };

  const deleteField = (id: string) => {
    setFields(fields.filter((f) => f.id !== id));
  };

  const toggleRequired = (id: string) => {
    setFields(fields.map((f) => f.id === id ? { ...f, required: !f.required } : f));
  };

  const updateLabel = (id: string, label: string) => {
    setFields(fields.map((f) => f.id === id ? { ...f, label } : f));
  };

  const updatePlaceholder = (id: string, placeholder: string) => {
    setFields(fields.map((f) => f.id === id ? { ...f, placeholder } : f));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setFields((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over?.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4">
      <div className="relative w-full max-w-2xl bg-background border border-border rounded-[3rem] shadow-2xl overflow-hidden flex flex-col h-[85vh] animate-in zoom-in-95 duration-500">
        
        {/* Header Section */}
        <div className="flex items-center justify-between p-8 border-b border-border bg-muted/10 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-6 bg-accent rounded-full" />
            <div>
              <h3 className="text-xl font-bold font-headings tracking-tight text-foreground uppercase">Edit Lead Form</h3>
              <p className="text-xs text-foreground/40 font-medium uppercase tracking-widest">Update fields and settings</p>
            </div>
          </div>
          <Link 
            href="/lead-forms"
            className="p-3 bg-muted/40 border border-border rounded-xl text-foreground/40 hover:text-foreground hover:bg-muted transition-all active:scale-95"
          >
            <X className="w-5 h-5" />
          </Link>
        </div>

        {/* Builder Content - Scrollable */}
        <div className="p-10 space-y-12 overflow-y-auto custom-scrollbar flex-1 pb-10">
          
          {/* Form Name Input */}
          <div className="space-y-4">
             <label className="text-xs font-bold text-foreground/70 uppercase tracking-widest ml-1">Form Name *</label>
             <div className="relative group">
                <input
                  type="text"
                  placeholder="e.g. Mumbai Mobile Users 25—40"
                  className="w-full px-8 py-5 bg-muted/10 border border-border rounded-2xl text-lg outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all font-headings uppercase font-bold tracking-tight"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                />
             </div>
          </div>

          {/* Active Fields Section */}
          <div className="space-y-8">
             <div className="flex items-center justify-between border-b border-border/10 pb-4">
                <h4 className="text-xs font-bold text-foreground uppercase tracking-[0.2em]">Form Fields</h4>
                <span className="text-[10px] font-bold text-foreground/20 uppercase tracking-widest leading-none">
                   {fields.length} / 8 fields
                </span>
             </div>
             
             <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={fields.map((f) => f.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-6">
                    {fields.map((field) => (
                      <DraggableField
                        key={field.id}
                        {...field}
                        onDelete={deleteField}
                        onToggleRequired={toggleRequired}
                        onLabelChange={updateLabel}
                        onPlaceholderChange={updatePlaceholder}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>

              {/* Add Field Button */}
              <button 
                onClick={addField}
                disabled={fields.length >= 8}
                className="w-full p-8 bg-muted/10 border border-dashed border-border rounded-3xl flex items-center justify-center gap-3 hover:border-accent/40 hover:bg-accent/5 transition-all group disabled:opacity-20 disabled:pointer-events-none"
              >
                 <Plus className="w-5 h-5 text-foreground/40 group-hover:text-accent group-hover:scale-110 transition-all font-bold" />
                 <span className="text-sm font-bold text-foreground/40 group-hover:text-accent uppercase tracking-widest">Add Field</span>
              </button>
          </div>

          {/* Live Preview Embed */}
          <div className="pt-10">
             <LeadFormPreview name={formName} fields={fields} />
          </div>

        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-8 bg-muted/20 border-t border-border shrink-0 backdrop-blur-md">
          <Link 
            href="/lead-forms"
            className="px-8 py-4 font-bold uppercase tracking-widest text-[11px] text-foreground/40 hover:text-foreground transition-all active:scale-95 bg-muted/20 rounded-xl"
          >
            Cancel
          </Link>
          <button 
            className="flex items-center gap-3 px-10 py-5 bg-accent text-background font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group uppercase tracking-widest text-[11px]"
          >
            <Check className="w-5 h-5" />
            Update Form
          </button>
        </div>
      </div>
      
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 229, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
