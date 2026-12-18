</script>

function enterForgeOS() {
  const code = document.getElementById("uni-code").value;
  const error = document.getElementById("uni-error");
  const gate = document.getElementById("university-gate");

  if (code === "00223") {
    error.style.display = "none";
    gate.classList.add("gate-exit");
  } else {
    error.style.display = "block";
  }
}

document.getElementById("uni-code").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    enterForgeOS();
  }
});
