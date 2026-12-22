// Creates a staff account from the command line. Use it for the first Super Administrator.
//   node --env-file=.env.local scripts/create-staff.mjs --email a@b.co.za --name "Full Name" --role super_admin [--department DTIS]
// The temporary password is read from STAFF_PASSWORD, or generated and printed once.
import { randomInt } from "node:crypto";
import { parseArgs } from "node:util";
import { createClient } from "@supabase/supabase-js";

const { values } = parseArgs({ options: { email: { type: "string" }, name: { type: "string" }, role: { type: "string" }, department: { type: "string" }, "keep-password": { type: "boolean" } } });
if (!values.email || !values.name || !values.role) {
  console.error("Usage: create-staff --email <address> --name <full name> --role <role> [--department <code>]");
  process.exit(1);
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY first.");

const alphabet = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
const generated = Array.from({ length: 18 }, () => alphabet[randomInt(alphabet.length)]).join("") + "aA7";
const password = process.env.STAFF_PASSWORD ?? generated;

const db = createClient(url, key, { auth: { persistSession: false } });
let department_id = null;
if (values.department) {
  const { data, error } = await db.from("departments").select("id").eq("code", values.department).single();
  if (error) throw new Error(`Department ${values.department} was not found`);
  department_id = data.id;
}
const { data, error } = await db.auth.admin.createUser({ email: values.email, password, email_confirm: true });
if (error) throw error;
const profile = await db.from("profiles").insert({
  id: data.user.id, email: values.email, full_name: values.name, role: values.role, department_id, must_change_password: !values["keep-password"],
});
if (profile.error) {
  await db.auth.admin.deleteUser(data.user.id);
  throw profile.error;
}
console.log(`Created ${values.role} ${values.email}`);
if (!process.env.STAFF_PASSWORD) console.log(`Temporary password (shown once): ${password}`);
