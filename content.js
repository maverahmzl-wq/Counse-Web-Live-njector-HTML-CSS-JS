const btn = document.createElement("div");
btn.id = "obbens-btn";
btn.innerText = "O";
document.body.appendChild(btn);

const editor = document.createElement("div");
editor.id = "obbens-editor";
editor.innerHTML = `
  <textarea id="html"></textarea>
  <textarea id="css"></textarea>
  <textarea id="js"></textarea>
  <button id="apply">🔗</button>
`;
document.body.appendChild(editor);

btn.onclick = () => {
  editor.style.display =
    editor.style.display === "flex" ? "none" : "flex";
  editor.style.display = "flex";
};

document.getElementById("apply").onclick = () => {
  const html = document.getElementById("html").value;
  const css = document.getElementById("css").value;
  const js = document.getElementById("js").value;

  if (html) document.body.insertAdjacentHTML("beforeend", html);
  if (css) {
    const style = document.createElement("style");
    style.innerHTML = css;
    document.head.appendChild(style);
  }
  if (js) {
    try {
      eval(js);
      btn.style.background = "green";
    } catch {
      btn.style.background = "red";
    }
  }
};
