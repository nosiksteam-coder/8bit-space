function send() {
  const msg = document.getElementById("msg").value;
  if (!msg) return;

  const chat = document.getElementById("chat");
  chat.innerHTML += "<div>👾 " + msg + "</div>";
  document.getElementById("msg").value = "";
}
