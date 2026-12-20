const $ = (id) => document.getElementById(id);
const form = $("bioForm");
const clean = (value) => value.trim().replace(/\s+/g, " ");
const list = (value) => clean(value).split(",").map(s => s.trim()).filter(Boolean);
function buildBio(data) {
  const name = data.name || "I";
  const role = data.role || "an aspiring professional";
  const field = data.industry ? ` in ${data.industry}` : "";
  const skills = data.skills;
  const tone = data.tone;
  const skillText = skills.length ? (skills.length === 1 ? skills[0] : `${skills.slice(0, -1).join(", ")} and ${skills.at(-1)}`) : "continuous learning, collaboration and problem-solving";
  const opener = {
    professional: `I am ${name}, ${role}${field}, focused on building practical skills and delivering thoughtful work.`,
    confident: `I’m ${name} — ${role}${field}, motivated by turning ideas into meaningful outcomes.`,
    friendly: `Hi, I’m ${name}! I’m ${role}${field} and I enjoy learning, building and connecting with people.`,
    student: `I’m ${name}, a ${role}${field}, currently building my foundation through learning, projects and hands-on exploration.`
  }[tone];
  const parts = [opener, `My strengths include ${skillText}.`];
  if (data.experience) parts.push(data.experience);
  if (data.achievement) parts.push(`One highlight I’m proud of: ${data.achievement}.`);
  if (data.goal) parts.push(data.goal);
  const closer = tone === "friendly" ? "Always happy to learn from others, exchange ideas and explore opportunities to grow." : tone === "confident" ? "I’m keen to take on challenges, contribute with purpose and keep raising the bar." : tone === "student" ? "I’m open to learning opportunities, collaborations and experiences that help me grow." : "I value curiosity, clear communication and continuous improvement, and welcome opportunities to contribute and grow.";
  parts.push(closer);
  return parts.join("\n\n");
}
function updatePreview(data) {
  $("previewInitials").textContent = (data.name || "Y").split(/\s+/).slice(0,2).map(x => x[0]).join("").toUpperCase();
  $("previewName").textContent = data.name || "Your name";
  $("previewRole").textContent = [data.role, data.industry].filter(Boolean).join(" · ") || "Your role or title · Your field";
}
function readForm() {
  return {name:clean($("name").value),role:clean($("role").value),industry:clean($("industry").value),skills:list($("skills").value),experience:clean($("experience").value),goal:clean($("goal").value),achievement:clean($("achievement").value),tone:document.querySelector('input[name="tone"]:checked').value};
}
function headline(data) {
  const skills = data.skills.slice(0,2);
  return [data.role || "Aspiring Professional", ...skills, data.goal ? "Open to opportunities" : data.industry].filter(Boolean).join(" | ");
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = readForm();
  if (!data.name && !data.role && !data.skills.length && !data.experience && !data.goal) {$("toast").textContent = "Add at least a name, role, skill or experience detail to get started.";return;}
  updatePreview(data);$("bioOutput").textContent = buildBio(data);$("headlineOutput").textContent = headline(data);$("toast").textContent = "Your draft is ready — review it and make it your own.";
});
["name","role","industry"].forEach(id => $(id).addEventListener("input", () => updatePreview(readForm())));
async function copyText(value, label) {
  if (!value || value.startsWith("Your LinkedIn bio") || value.startsWith("Your role")) {$("toast").textContent = "Generate your bio first.";return;}
  try {await navigator.clipboard.writeText(value);$("toast").textContent = `${label} copied to clipboard.`;} catch {$("toast").textContent = "Clipboard access was blocked. Select the text and copy it manually.";}
}
$("copyBio").addEventListener("click", () => copyText($("bioOutput").textContent, "Bio"));
$("copyHeadline").addEventListener("click", () => copyText($("headlineOutput").textContent, "Headline"));