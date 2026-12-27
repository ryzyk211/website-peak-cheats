import { getAuthStorageKey } from "../../lib/auth-session";

/**
 * The page comes from the server without knowing who is looking at it. This runs before anything is drawn and
 * marks <html>, so the navbar is right from the first moment and not only once React and the database are ready:
 *   data-signed-in  this browser has a session; --first-avatar and --first-initials belong to its user
 * It only decides what is shown first. Who the user really is gets checked as before.
 */
function markFirstPaint(root, { authKey }) {
  try {
    const session = JSON.parse(localStorage.getItem(authKey) || "null");
    const user = JSON.parse(localStorage.getItem(`${authKey}-user`) || "null")?.user || (session?.access_token && session.user);
    if (!user) return;

    const { full_name: fullName, name, avatar_url: avatar } = user.user_metadata || {};
    const words = String(fullName || name || user.email || "Discord user").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const initials = words.slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    root.dataset.signedIn = "";
    root.style.setProperty("--first-initials", JSON.stringify(avatar ? "" : initials));
    if (avatar) root.style.setProperty("--first-avatar", `url(${JSON.stringify(String(avatar))})`);
  } catch {
    // Without storage the navbar fills in a moment later.
  }
}

export default function FirstPaintScript() {
  const options = {
    authKey: getAuthStorageKey(),
  };
  const code = `(${markFirstPaint.toString()})(document.documentElement,${JSON.stringify(options)});`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
