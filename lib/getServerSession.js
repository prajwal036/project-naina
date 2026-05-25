import { getServerSession as _getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

/**
 * Server-side session helper.
 * Usage in Server Components / Route Handlers:
 *   const session = await getServerSession();
 *   if (!session?.user?.isAdmin) redirect('/');
 */
export function getServerSession() {
  return _getServerSession(authOptions);
}

/**
 * Throws a 401 JSON response if not authenticated.
 * Throws a 403 JSON response if authenticated but not admin.
 */
export async function requireAdmin() {
  const session = await getServerSession();
  if (!session) {
    return { error: "Unauthorized", status: 401 };
  }
  if (!session.user?.isAdmin) {
    return { error: "Forbidden", status: 403 };
  }
  return { session, error: null };
}
