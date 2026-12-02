import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const file = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "components",
  "settings",
  "settings-page.tsx",
);

let s = fs.readFileSync(file, "utf8");

const header = `"use client";

import { useShell } from "@/components/providers/shell-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/ui/page-header";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { settingsClinics } from "@/data/settings-clinics";
import {
  MESSAGE_TEMPLATES,
  PLACEHOLDER_VARIABLES,
  initialAutoMessages,
} from "@/data/settings-messages";
import { ACCENT_COLORS, ACCENT_COLOR_MAP } from "@/lib/accentColors";
import { cn } from "@/lib/utils";
import type { Clinic } from "@/types";
import {
  Building2,
  Camera,
  Check,
  CreditCard,
  Globe,
  MessageSquareText,
  Moon,
  Palette,
  Save,
  Shield,
  Sun,
  Upload,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

`;

const start = s.indexOf("// ─── Clinic Switcher Row");
if (start < 0) throw new Error("settings markers missing");

let body = s.slice(start);

body = body
  .replace(/const storageKey = `[^`]+`;\n\n/g, "")
  .replace(
    /const \[form, setForm\] = useState\(\(\) => \{\s*try \{\s*const raw = localStorage\.getItem\(storageKey\);\s*if \(raw\) return \{ \.\.\.defaultForm, \.\.\.JSON\.parse\(raw\) \};\s*\} catch \{\s*\/\* ignore \*\/\s*\}\s*return defaultForm;\s*\}\);/g,
    "const [form, setForm] = useState(defaultForm);",
  )
  .replace(
    /const \[messages, setMessages\] = useState<Record<string, string>>\(\(\) => \{\s*try \{\s*const raw = localStorage\.getItem\(storageKey\);\s*if \(raw\) return JSON\.parse\(raw\);\s*\} catch \{\s*\/\* ignore \*\/\s*\}\s*const initial: Record<string, string> = \{\};\s*for \(const m of MESSAGE_TEMPLATES\) \{\s*initial\[m\.id\] = m\.placeholder;\s*\}\s*return initial;\s*\}\);/g,
    "const [messages, setMessages] = useState<Record<string, string>>(initialAutoMessages);",
  )
  .replace(/localStorage\.setItem\([^)]+\);\n/g, "")
  .replace(
    "function SettingsPage()",
    "export function SettingsPageClient()",
  )
  .replace(
    `  const [selectedClinicId, setSelectedClinicId] = useState<string>(() => {
    const user = getCurrentUser();
    const clinics = user ? _getUserClinics(user.id) : [];
    return clinics[0]?.id || "";
  });

  const currentUser = getCurrentUser();
  const clinics = currentUser ? _getUserClinics(currentUser.id) : [];
  const selectedClinic = clinics.find((c) => c.id === selectedClinicId);`,
    `  const clinics = settingsClinics;
  const [selectedClinicId, setSelectedClinicId] = useState<string>(
    () => clinics[0]?.id ?? "",
  );
  const selectedClinic = clinics.find((c) => c.id === selectedClinicId);`,
  )
  .replace(
    "  const { theme, toggleTheme, accentColor, setAccentColor } = useAppStore();",
    "  const { theme, toggleTheme, accentColor, setAccentColor } = useShell();",
  )
  .replace(
    /interface MessageTemplate \{[\s\S]*?\}\n\nconst MESSAGE_TEMPLATES: MessageTemplate\[\] = \[[\s\S]*?\];\n\nconst PLACEHOLDER_VARIABLES = \[[\s\S]*?\];\n\n/g,
    "",
  );

// Appearance: simplify handleAccentChange — shell applies accent; drop duplicate CSS block optional
body = body.replace(
  /const handleAccentChange = \(id: string\) => \{[\s\S]*?toast\.success\([\s\S]*?\);\s*\};/,
  `const handleAccentChange = (id: string) => {
    setAccentColor(id);
    toast.success(
      \`Theme colour changed to \${ACCENT_COLORS.find((c) => c.id === id)?.label ?? id}\`,
    );
  };`,
);

body = body.replace(
  /const apply = \(\) => \{\s*toast\.success\("Appearance settings saved!"\);\s*\};/,
  `const apply = () => {
    toast.success("Appearance settings saved!");
  };`,
);

fs.writeFileSync(file, header + body);
console.log("Patched settings-page.tsx");