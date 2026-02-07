const env =
  window.ENVIRONMENT_NAME || "UNKNOWN";

document.getElementById("environment").innerText =
  `Environment: ${env}`;
