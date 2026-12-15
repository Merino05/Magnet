import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { rules, validate } from "../utils/validate";
import { parseApiError } from "../utils/errors";
export default function Login() {
  const { login } = useAuth(),
    go = useNavigate(),
    { state } = useLocation();
  const [v, set] = useState({ username: "", password: "" }),
    [err, setErr] = useState({}),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const found = validate(v, {
      username: [rules.required],
      password: [rules.required],
    });
    setErr(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await login(v);
      go(state?.from || "/profile", { replace: true });
    } catch (x) {
      const p = parseApiError(x);
      setErr({ ...p.fields, form: p.message });
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      noValidate
      onSubmit={submit}
      className="mx-auto max-w-sm space-y-4 p-6"
    >
      {[
        ["username", "نام کاربری", "text"],
        ["password", "رمز عبور", "password"],
      ].map(([k, label, type]) => (
        <label key={k} className="block text-sm">
          {label}
          <input
            type={type}
            value={v[k]}
            maxLength={128}
            autoComplete={k === "password" ? "current-password" : "username"}
            aria-invalid={!!err[k]}
            onChange={(e) => set({ ...v, [k]: e.target.value })}
            className="mt-1 w-full rounded-lg border p-2"
          />
          {err[k] && <span className="text-red-600">{err[k]}</span>}
        </label>
      ))}
      {err.form && (
        <p role="alert" className="text-sm text-red-600">
          {err.form}
        </p>
      )}
      <button
        disabled={busy}
        className="w-full rounded-full bg-brand p-2 text-white disabled:opacity-50"
      >
        ورود
      </button>
    </form>
  );
}
