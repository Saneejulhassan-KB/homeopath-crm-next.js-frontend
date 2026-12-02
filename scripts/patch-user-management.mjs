import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const umDir = path.join(root, "components", "user-management");

function patchIndex() {
  const file = path.join(umDir, "user-management-page.tsx");
  const s = fs.readFileSync(file, "utf8");
  const mainStart = s.indexOf("// ─── Main Page ───");
  if (mainStart < 0) throw new Error("index markers missing");

  const header = `"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EMPTY_USER_FORM,
  USER_MANAGEMENT_CLINICS,
  USER_MANAGEMENT_ROLES,
  initialUserManagementUsers,
} from "@/data/user-management";
import { ROLE_COLOR_MAP } from "@/lib/roleAccess";
import type { UserRecord } from "@/types";
import {
  ChevronDown,
  ChevronUp,
  Lock,
  Pencil,
  Plus,
  Shield,
  Trash2,
  UserCog,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

`;

  let body = s.slice(mainStart)
    .replace("function UserManagementPage()", "export function UserManagementPageClient()")
    .replace("const navigate = useNavigate();", "const router = useRouter();")
    .replace(
      /navigate\(\{\s*to: "\/user-management\/\$userId",\s*params: \{ userId: user\.id \},\s*\}\)/g,
      "router.push(`/user-management/${user.id}`)",
    )
    .replace(
      /navigate\(\{\s*to: "\/user-management\/roles\/\$roleId",\s*params: \{ roleId: role\.id \},\s*\}\)/g,
      "router.push(`/user-management/roles/${role.id}`)",
    )
    .replace(
      "useState<UserRecord[]>(DEMO_USERS)",
      "useState<UserRecord[]>(initialUserManagementUsers)",
    )
    .replace("useState(ROLES_TABLE)", "useState(USER_MANAGEMENT_ROLES)")
    .replace(
      'useState<Omit<UserRecord, "id">>(EMPTY_FORM)',
      'useState<Omit<UserRecord, "id">>(EMPTY_USER_FORM)',
    )
    .replace("setForm(EMPTY_FORM)", "setForm(EMPTY_USER_FORM)")
    .replace(/\{DEMO_CLINICS\.map/g, "{USER_MANAGEMENT_CLINICS.map");

  fs.writeFileSync(file, header + body);
}

function patchProfile() {
  const file = path.join(umDir, "user-profile-page.tsx");
  const s = fs.readFileSync(file, "utf8");
  const helperStart = s.indexOf("// ─── Role color helper");
  const pageStart = s.indexOf("// ─── Page ───");
  if (helperStart < 0 || pageStart < 0) throw new Error("profile markers missing");

  const header = `"use client";

import { initialUserManagementUsers } from "@/data/user-management";
import {
  ArrowLeft,
  Banknote,
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  Droplets,
  Heart,
  Home,
  IdCard,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  UserCog,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";

const DEMO_USERS = initialUserManagementUsers;

`;

  let body = s.slice(helperStart, pageStart);
  body += s
    .slice(pageStart)
    .replace("function UserProfilePage()", "export function UserProfilePageClient()")
    .replace(
      'const { userId } = useParams({ from: "/user-management/$userId" });',
      "const params = useParams();\n  const userId = params.userId as string;",
    )
    .replace("const navigate = useNavigate();", "const router = useRouter();")
    .replace(/navigate\(\{ to: "\/user-management" \}\)/g, 'router.push("/user-management")');

  fs.writeFileSync(file, header + body);
}

function patchRolePerms() {
  const file = path.join(umDir, "role-permissions-page.tsx");
  let s = fs.readFileSync(file, "utf8");

  s = s
    .replace(
      'import { ROLE_COLOR_MAP } from "@/utils/roleAccess";',
      'import { ROLE_COLOR_MAP } from "@/lib/roleAccess";',
    )
    .replace(/import \{ createRoute, useNavigate, useParams \} from "@tanstack\/react-router";\n/, "")
    .replace(/import \{ Route as userManagementRoute \} from "\.\/user-management";\n\nexport const Route = createRoute\(\{[\s\S]*?\}\);\n\n/, '"use client";\n\n')
    .replace("function RolePermissionsEditor()", "export function RolePermissionsPageClient()")
    .replace(
      'const { roleId } = useParams({ from: "/user-management/roles/$roleId" });',
      "const params = useParams();\n  const roleId = params.roleId as string;",
    )
    .replace("const navigate = useNavigate();", "const router = useRouter();")
    .replace(
      'navigate({ to: "/user-management", search: { tab: "roles" } })',
      'router.push("/user-management")',
    );

  if (!s.startsWith('"use client"')) {
    s = '"use client";\n\n' + s;
  }

  if (!s.includes('from "next/navigation"')) {
    s = s.replace(
      'import { Button } from "@/components/ui/button";',
      'import { Button } from "@/components/ui/button";\nimport { useParams, useRouter } from "next/navigation";',
    );
  }

  // Remove localStorage persistence — in-memory only (original keys preserved in comments via behavior)
  s = s.replace(
    /const LS_KEY = \(roleId: string\) => `role_perms_\$\{roleId\}`;\n\nfunction loadSaved\(roleId: string\): string\[] \| null \{[\s\S]*?\}\n\n/,
    "",
  );

  s = s.replace(
    "return loadSaved(roleId) ?? defaultPerms;",
    "return defaultPerms;",
  );

  s = s.replace(
    /useEffect\(\(\) => \{\s*setPermissions\(loadSaved\(roleId\) \?\? DEFAULT_PERMISSIONS\[roleId\] \?\? \[\]\);\s*\}, \[roleId\]\);\n\n/,
    `useEffect(() => {
    setPermissions(DEFAULT_PERMISSIONS[roleId] ?? []);
  }, [roleId]);

`,
  );

  s = s.replace(
    "localStorage.setItem(LS_KEY(roleId), JSON.stringify(permissions));",
    "void permissions;",
  );

  s = s.replace(
    "localStorage.removeItem(LS_KEY(roleId));",
    "",
  );

  fs.writeFileSync(file, s);
}

patchIndex();
patchProfile();
patchRolePerms();
console.log("Patched user-management components.");