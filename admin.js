const $ = id => document.getElementById(id);
const say = text => ($("status").textContent = text);

async function show() {
  const { data } = await db.auth.getSession();
  $("login").hidden = !!data.session;
  $("panel").hidden = !data.session;
  if (data.session) list();
}
$("login").onsubmit = async event => {
  event.preventDefault();
  const { error } = await db.auth.signInWithPassword({ email: $("email").value, password: $("password").value });
  say(error ? error.message : "");
  show();
};

async function upload(file, kind, title, sound) {
  if (file.size > 50 * 1024 * 1024) throw new Error(`${file.name} is over 50 MB`);
  const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
  const sent = await db.storage.from("portfolio").upload(path, file);
  if (sent.error) throw sent.error;
  const saved = await db.from("items").insert({ kind, title, sound, path, name: file.name });
  if (saved.error) throw saved.error;
}
async function run(button, job) {
  button.disabled = true;
  say("Uploading… keep this page open.");
  try { await job(); say("Done. It is on your site."); }
  catch (error) { say(error.message); }
  button.disabled = false;
  list();
}
$("addVideo").onclick = event => {
  const file = $("video").files[0], title = $("title").value.trim();
  if (!file || !title) return say("Add a title and choose a video.");
  run(event.target, () => upload(file, "clip", title, $("withSound").checked));
};
$("addSlides").onclick = event => {
  const files = [...$("slides").files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  if (!files.length) return say("Choose the slides first.");
  run(event.target, async () => {
    for (const [i, file] of files.entries()) await upload(file, "slide", `Slide ${i + 1}`, false);
  });
};

async function list() {
  const { data } = await db.from("items").select("*").order("created_at");
  $("items").replaceChildren(...(data || []).map(item => {
    const row = document.createElement("div");
    row.className = "row";
    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "Delete";
    del.onclick = async () => {
      if (del.textContent === "Delete") return (del.textContent = "Tap again");
      await db.storage.from("portfolio").remove([item.path]);
      await db.from("items").delete().eq("id", item.id);
      list();
    };
    row.append(item.title, del);
    return row;
  }));
}
show();
