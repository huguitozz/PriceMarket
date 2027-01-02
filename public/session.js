const $ = (id) => document.getElementById(id);
export let user = null;
export async function request(path, data) {
  const headers = { "X-PriceMarket": "1" };
  if (user) headers["X-PM-User"] = user;
  if (data) headers["Content-Type"] = "application/json";
  const res = await fetch("/api/" + path, {
    method: data ? "POST" : "GET",
    headers,
    body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(data ? 18000 : 45000),
    cache: "no-store",
  });
  let json;
  try { json = await res.json(); }
  catch {
    throw Object.assign(new Error("El servidor no ha respondido correctamente. Vuelve a intentarlo."), {status:res.status});
  }
  if (!res.ok) {
    if (res.status === 401 && user && path !== "password") {
      document.body.replaceChildren();
      location.reload();
    }
    throw Object.assign(new Error(json.error || "Error de conexión"), {
      status: res.status,
    });
  }
  return json;
}
function signIn(registration, register = false) {
  $("auth").innerHTML =
    `<h1>${register ? "Crear cuenta" : "Iniciar sesión"}</h1>
   <p>${register ? "Usa la invitación de tu servidor." : "Accede a tus gráficos, alertas y carteras."}</p>
   <form id="loginForm">
    <label>Usuario<input name="user" required minlength="3" maxlength="32" autocomplete="username" placeholder="Tu usuario"></label>
    <label>Contraseña<input name="password" type="password" required autocomplete="${register ? "new" : "current"}-password" placeholder="${register ? "Al menos 12 caracteres" : "Tu contraseña"}"></label>
    ${register ? '<label>Código de invitación<input type="password" name="invite" required autocomplete="off"></label>' : ""}
    <div role="alert" id="authError"></div>
    <button class="primary">${register ? "Crear cuenta" : "Entrar"}</button>
   </form>
   ${registration ? '<button id="switchLogin">' + (register ? "Ya tengo cuenta" : "Crear cuenta con invitación") + "</button>" : '<p class="muted">Registro cerrado. El administrador puede habilitarlo en el servidor.</p>'}`;
  if (registration)
    $("switchLogin").onclick = () => signIn(registration, !register);
  $("loginForm").onsubmit = async (e) => {
    e.preventDefault();
    const submit = e.target.querySelector("button");
    submit.disabled = true;
    try {
      await request(
        register ? "register" : "login",
        Object.fromEntries(new FormData(e.target)),
      );
      const session = await request("session");
      if (!session.user)
        throw Error(
          "El navegador no ha guardado la sesión. Usa HTTPS y permite las cookies.",
        );
      location.reload();
    } catch (err) {
      $("authError").textContent = err.message;
      submit.disabled = false;
    }
  };
}
let revision,
  saved = "",
  wanted = "",
  busy = null,
  conflict = false;
export let initial;
function status(message, warning = false) {
  $("sync").textContent = message;
  $("sync").classList.toggle("warn", warning);
  if ($("saveStatus")) $("saveStatus").textContent = message;
}
export function persist(state) {
  wanted = JSON.stringify(state);
  if (wanted === saved && !busy) return Promise.resolve(true);
  if (conflict) return Promise.resolve(false);
  if (!busy) busy = flush().finally(() => (busy = null));
  return busy;
}
async function flush() {
  status("Guardando…");
  try {
    while (wanted !== saved) {
      const snapshot = wanted;
      const result = await request("state", {
        revision,
        state: JSON.parse(snapshot),
      });
      revision = result.revision;
      saved = snapshot;
    }
    status("Guardado");
    return true;
  } catch (e) {
    conflict = e.status === 409;
    status(conflict ? "Conflicto · Revisar" : "Sin guardar · Reintentar", true);
    if (conflict) setTimeout(review, 0);
    return false;
  }
}
function review() {
  if (conflict) {
    if (
      confirm(
        "Otro dispositivo ha guardado cambios. ¿Recargar su versión y descartar los cambios locales pendientes?",
      )
    ) {
      wanted = saved;
      location.reload();
    }
  } else if (wanted !== saved) persist(JSON.parse(wanted));
  else sync();
}
async function sync() {
  if (
    document.hidden ||
    busy ||
    wanted !== saved ||
    document.querySelector("dialog").open
  )
    return;
  try {
    const response = await request("state");
    if (!busy && wanted === saved) {
      status("Guardado");
      if (
        response.revision > revision &&
        !document.querySelector("dialog").open
      )
        location.reload();
    }
  } catch {
    status("Sin conexión", true);
  }
}
async function start() {
  const session = await request("session");
  if (!session.user) return signIn(session.registration);
  user = session.user;
  const result = await request("state");
  revision = result.revision;
  initial = result.state;
  saved = wanted = JSON.stringify(initial);
  $("gate").remove();
  document.body.classList.remove("locked");
  $("sync").onclick = review;
  window.addEventListener("beforeunload", (event) => {
    if (wanted !== saved) {
      event.preventDefault();
      event.returnValue = true;
    }
  });
  window.addEventListener("online", () => {
    if (!conflict) review();
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
  document.addEventListener("visibilitychange", sync);
  setInterval(sync, 20000);
  await import("./app.js?v=pm191");
}
start().catch((e) => {
  console.error(e);
  document.body.className = "locked";
  document.body.innerHTML =
    '<div id="gate"><div id="auth">No se pudo abrir PriceMarket. <button id="retryLogin" class="primary">Reintentar</button></div></div>';
  $("retryLogin").onclick = () => location.reload();
});
