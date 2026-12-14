import "server-only";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { Role } from "@/lib/enums";

export type TeamMember = {
  id: string; name: string; email: string; role: Role; isActive: boolean;
  lastLoginAt: Date | null; createdAt: Date; openTasks: number;
};

export async function listTeam() {
  await requireUser();
  return sql<TeamMember[]>`
    select u.id, u.name, u.email::text, u.role, u.is_active, u.last_login_at, u.created_at,
           (select count(*) from tasks t where t.assignee_id = u.id and t.status <> 'done')::int as open_tasks
    from users u
    order by u.is_active desc, u.name`;
}

/** Active people, for "assignee" and "account manager" pickers. */
export async function teamOptions() {
  await requireUser();
  return sql<{ value: string; label: string }[]>`
    select id as value, name as label from users where is_active order by name`;
}
