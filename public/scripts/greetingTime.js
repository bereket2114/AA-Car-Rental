(function () {
  var greeting = document.getElementById("greeting");
  if (!greeting) return;

  var username = greeting.dataset.username || "";
  var hour = new Date().getHours();
  var greetingText = "";

  if (hour < 12) {
    greetingText = "Good morning";
  } else if (hour < 17) {
    greetingText = "Good afternoon";
  } else if (hour < 21) {
    greetingText = "Good evening";
  } else {
    greetingText = "Good night";
  }

  greeting.textContent = username ? greetingText + ", " + username : greetingText;
})();