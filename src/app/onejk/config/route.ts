import { readSupabaseEnv } from "@/lib/supabase/env";

// หน้าเกม /onejk/index.html เป็นไฟล์ static อ่าน env เองไม่ได้ เลยมาขอค่าจากตรงนี้
// ส่งเฉพาะ URL กับ anon key ซึ่งเป็นค่าสาธารณะที่อยู่ในหน้าเว็บทุกหน้าอยู่แล้ว
// เกมใช้ Realtime broadcast อย่างเดียว ไม่อ่านไม่เขียนตารางไหนเลย
export const dynamic = "force-static";

export function GET() {
  const { url, anonKey, missing } = readSupabaseEnv();

  if (missing.length > 0) {
    return Response.json({ error: "ยังไม่ได้ตั้งค่า Supabase" }, { status: 503 });
  }

  return Response.json({ url, key: anonKey });
}
