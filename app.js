import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

window.sendMessage = async function () {
  const textarea = document.getElementById("message");
  const statusEl = document.getElementById("status");
  const messageText = textarea.value.trim();

  if (!messageText) {
    statusEl.textContent = "Please write a message first.";
    return;
  }

  statusEl.textContent = "Sending...";

  try {
    await addDoc(collection(db, "messages"), {
      message: messageText,
      createdAt: serverTimestamp()
    });

    textarea.value = "";
    statusEl.textContent = "Message sent anonymously!";
  } catch (error) {
    console.error("Error sending message:", error);
    statusEl.textContent = "Failed to send message. Please try again.";
  }
};
