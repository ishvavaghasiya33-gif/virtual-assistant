let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text) {
  let text_speck = new SpeechSynthesisUtterance(text);
  text_speck.lang = "hi-GB";
  text_speck.pitch = 1;
  text_speck.rate = 1;
  text_speck.volume = 1;
  window.speechSynthesis.speak(text_speck);
}
function wishMe() {
  let day = new Date();
  let hr = day.getHours();
  if (hr >= 0 && hr < 12) {
    speak("Good Morning");
  } else if (hr > 12 && hr < 16) {
    speak("Good Afternoon");
  } else {
    speak("Good Evening");
  }
}

window.addEventListener("load", () => {
  wishMe();
  speak("I am Ishva. Your Virtual Assistant. How may I help you?");
});

let SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();
recognition.onresult = (event) => {
  let currentIndex = event.resultIndex;
  let transcript = event.results[currentIndex][0].transcript;
  content.innerText = transcript;
  tackCommand(transcript.toLowerCase());
};
btn.addEventListener("click", () => {
  recognition.start();
  btn.style.display = "none";
  voice.style.display = "block";
});
function takeCommand(message) {
  btn.style.display = "flex";
  voice.style.display = "none";

  if (
    message.includes("hello") ||
    message.includes("hi") ||
    message.includes("hey")
  ) {
    speak("Hello, How can I help you?");
  } else if (message.includes("how are you")) {
    speak("I am fine, Thank you");
  } else if (
    message.includes("what is your name") ||
    message.includes("tell me your name") ||
    message.includes("your name") ||
    message.includes("who are you")
  ) {
    speak("My name is Ishva, Your Virtual Assistant");
  } else if (message.includes("open google")) {
    speak("Opening Google");
    window.open("https://google.com", "_blank");
  } else if (message.includes("open youtube")) {
    speak("Opening YouTube");
    window.open("https://youtube.com", "_blank");
  } else if (message.includes("open github")) {
    speak("Opening GitHub");
    window.open("https://github.com", "_blank");
  } else if (message.includes("open stackoverflow")) {
    speak("Opening Stack Overflow");
    window.open("https://stackoverflow.com", "_blank");
  } else if (message.includes("open linkedin")) {
    speak("Opening LinkedIn");
    window.open("https://linkedin.com", "_blank");
  } else if (message.includes("open instagram")) {
    speak("Opening Instagram");
    window.open("https://instagram.com", "_blank");
  } else if (message.includes("open twitter")) {
    speak("Opening Twitter");
    window.open("https://twitter.com", "_blank");
  } else if (message.includes("open facebook")) {
    speak("Opening Facebook");
    window.open("https://facebook.com", "_blank");
  } else if (message.includes("open whatsapp")) {
    speak("Opening WhatsApp");
    window.open("https://web.whatsapp.com", "_blank");
  } else if (message.includes("open telegram")) {
    speak("Opening Telegram");
    window.open("https://web.telegram.org", "_blank");
  } else if (message.includes("time")) {
    let time = new Date().toLocaleTimeString();
    speak(`The current time is ${time}`);
  } else {
    let finalText =
      "this is what i found on internet rearding" +
        message.replace("ishva", "") ||
      message.replace("search", "") ||
      message.replace("for", "");
    speak(finalText);
    window.open(
      `https://www.google.com/search?q=${message.replace("ishva", "") || message.replace("search", "") || message.replace("for", "")}`,
      "_blank",
    );
  }
}
