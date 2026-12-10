document.documentElement.classList.add("js-enabled");

const welcome = document.querySelector<HTMLElement>("#welcome");
const openSite = document.querySelector<HTMLAnchorElement>("#openSite");
const welcomeContent = document.querySelector<HTMLElement>(".welcome-content");
const moonScene = document.querySelector<HTMLElement>("#moonScene");
const moonLetter = document.querySelector<HTMLElement>("#moonLetter");
const typingText = document.querySelector<HTMLElement>("#typingText");
const letterStatus = document.querySelector<HTMLElement>("#letterStatus");
const moonSong = document.querySelector<HTMLAudioElement>("#moonSong");
const moonMusicButton = document.querySelector<HTMLButtonElement>("#moonMusicButton");
const moonMusicButtonText = document.querySelector<HTMLElement>("#moonMusicButtonText");
const exploreStory = document.querySelector<HTMLButtonElement>("#exploreStory");
const progress = document.querySelector<HTMLElement>("#scrollProgress");
const answerMessage = document.querySelector<HTMLElement>("#answerMessage");
const yesButton = document.querySelector<HTMLButtonElement>("#yesButton");
const notYetButton = document.querySelector<HTMLButtonElement>("#notYetButton");
const answerActions = document.querySelector<HTMLElement>("#answerActions");
const celebrationLayer = document.querySelector<HTMLElement>("#celebrationLayer");
const letterButton = document.querySelector<HTMLButtonElement>("#letterButton");
const letterButtonText = document.querySelector<HTMLElement>("#letterButtonText");
const letterNote = document.querySelector<HTMLElement>("#letterNote");
const giftDialog = document.querySelector<HTMLDialogElement>("#giftDialog");
const giftDialogImage = document.querySelector<HTMLImageElement>("#giftDialogImage");
const giftDialogTitle = document.querySelector<HTMLElement>("#giftDialogTitle");
const giftDialogMessage = document.querySelector<HTMLElement>("#giftDialogMessage");
const giftOpenButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-gift-open]"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-nav a"));
const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));

let hasStarted = false;
let hasFinishedOpening = false;
let musicIsPlaying = false;
let touchStartY = 0;
let noAttempts = 0;
const letterMessage = `My Dear ❤️,

எனது நிலாவிற்கு
என் நினைவாக
இந்த நிலாவை
பரிசளிக்கிறேன் ✨🌙💖`;
const noMessages = [
  "Wait, why? 🥺",
  "Don't say NO... my heart is doing a little wobble 💔",
  "Oii, I'm getting very sad now 😭",
  "Please don't do this to me... say yes? 🥹",
  "The NO button ran away! Now it's just us and a YES 💍😅",
];

const updateMusicControl = (isPlaying: boolean): void => {
  if (!moonMusicButton) return;
  musicIsPlaying = isPlaying;
  moonMusicButton.hidden = false;
  moonMusicButton.setAttribute("aria-pressed", String(isPlaying));
  moonMusicButton.setAttribute("aria-label", isPlaying ? "Pause the moon song" : "Play the moon song");
  if (moonMusicButtonText) moonMusicButtonText.textContent = isPlaying ? "Pause music" : "Play music";
};

const playMoonSong = (): void => {
  if (!moonSong) return;
  moonSong.volume = 0.7;
  if (moonSong.ended) moonSong.currentTime = 0;
  updateMusicControl(false);

  void moonSong.play().catch(() => {
    updateMusicControl(false);
    if (letterStatus) {
      letterStatus.textContent = moonSong.error
        ? "The moon song could not be loaded. Use the Play music control to try again."
        : "Music did not start automatically. Tap Play music to start it.";
    }
  });
};

const stopMoonSong = (): void => {
  if (!moonSong) return;
  moonSong.pause();
  moonSong.currentTime = 0;
  updateMusicControl(false);
  if (letterStatus) letterStatus.textContent = "Music stopped.";
};

const finishTyping = (): void => {
  typingText?.classList.remove("is-typing");
  if (letterStatus) letterStatus.textContent = "Your letter is ready.";

  const revealExploreButton = (): void => {
    if (exploreStory) exploreStory.hidden = false;
  };
  const revealPortrait = (): void => {
    moonScene?.classList.add("is-portrait");
    playMoonSong();
    window.setTimeout(revealExploreButton, reduceMotion ? 0 : 650);
  };

  window.setTimeout(revealPortrait, reduceMotion ? 0 : 700);
};

const typeLetter = (): void => {
  if (!typingText || !exploreStory) return;

  if (reduceMotion) {
    typingText.textContent = letterMessage;
    finishTyping();
    return;
  }

  const characters = Array.from(letterMessage);
  let index = 0;
  typingText.textContent = "";
  typingText.classList.add("is-typing");

  const typeNextCharacter = (): void => {
    if (index >= characters.length) {
      finishTyping();
      return;
    }

    const character = characters[index];
    typingText.textContent += character;
    index += 1;
    window.setTimeout(typeNextCharacter, character === "\n" ? 150 : 55);
  };

  typeNextCharacter();
};

const revealLetter = (): void => {
  welcome?.classList.add("is-letter-open");
  moonScene?.setAttribute("aria-hidden", "false");
  moonLetter?.setAttribute("aria-hidden", "false");
  moonLetter?.focus();
  window.setTimeout(typeLetter, reduceMotion ? 0 : 2050);
};

const showStory = (): void => {
  const story = document.querySelector<HTMLElement>("#story");
  if (!story) {
    window.location.href = "gifts.html";
    return;
  }

  document.body.classList.remove("is-locked");
  welcome?.setAttribute("aria-hidden", "true");
  welcome?.setAttribute("hidden", "");
  moonScene?.setAttribute("aria-hidden", "true");
  story.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
};

const finishOpening = (): void => {
  if (!hasStarted || hasFinishedOpening) return;
  hasFinishedOpening = true;
  stopMoonSong();
  if (reduceMotion) {
    showStory();
    return;
  }

  welcome?.classList.add("is-finishing");
  window.setTimeout(showStory, 420);
};

const openStory = (event: MouseEvent): void => {
  if (hasStarted) return;
  event.preventDefault();
  hasStarted = true;
  welcome?.classList.add("is-opening");
  welcomeContent?.setAttribute("aria-hidden", "true");
  moonScene?.setAttribute("aria-hidden", "false");
  window.setTimeout(revealLetter, reduceMotion ? 0 : 2750);
};

openSite?.addEventListener("click", openStory);
exploreStory?.addEventListener("click", finishOpening);
moonMusicButton?.addEventListener("click", () => {
  if (!moonSong) return;
  if (!musicIsPlaying) {
    playMoonSong();
    return;
  }

  moonSong.pause();
  updateMusicControl(false);
  if (letterStatus) letterStatus.textContent = "Music is paused.";
});
moonSong?.addEventListener("playing", () => {
  updateMusicControl(true);
  if (letterStatus) letterStatus.textContent = "Your letter is ready. Music is playing.";
});
moonSong?.addEventListener("pause", () => {
  if (!musicIsPlaying) return;
  updateMusicControl(false);
  if (letterStatus) letterStatus.textContent = "Music is paused.";
});
moonSong?.addEventListener("ended", () => {
  updateMusicControl(false);
  if (letterStatus) letterStatus.textContent = "The moon song has finished.";
});
moonSong?.addEventListener("error", () => {
  updateMusicControl(false);
  if (letterStatus) letterStatus.textContent = "The moon song could not be loaded.";
});
welcome?.addEventListener("pointerdown", (event: PointerEvent) => {
  if (event.pointerType === "touch") touchStartY = event.clientY;
});
welcome?.addEventListener("pointerup", (event: PointerEvent) => {
  if (event.pointerType === "touch" && touchStartY - event.clientY > 80) openSite?.click();
});

const updateProgress = (): void => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
  if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
};

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  document.querySelectorAll<HTMLElement>(".reveal").forEach((item) => revealObserver.observe(item));

  const sectionObserver = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = entry.target instanceof HTMLElement && link.hash === `#${entry.target.id}`;
        link.classList.toggle("is-current", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));
} else {
  document.querySelectorAll<HTMLElement>(".reveal").forEach((item) => item.classList.add("is-visible"));
}

letterButton?.addEventListener("click", () => {
  const kept = letterButton.getAttribute("aria-pressed") !== "true";
  letterButton.setAttribute("aria-pressed", String(kept));
  letterButton.classList.toggle("is-kept", kept);
  if (letterButtonText) letterButtonText.textContent = kept ? "A promise, kept close" : "Keep this close";
  if (letterNote) letterNote.textContent = kept ? "Whenever you need it, come back to this. ♡" : "";
});

giftOpenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const { giftImage, giftTitle, giftMessage } = button.dataset;
    if (!giftImage || !giftTitle || !giftMessage) {
      console.error("Gift card is missing its preview content.", button);
      return;
    }
    if (!giftDialog || !giftDialogImage || !giftDialogTitle || !giftDialogMessage) {
      console.error("Gift preview dialog is missing required elements.");
      return;
    }

    giftDialogImage.src = giftImage;
    giftDialogImage.alt = giftTitle;
    giftDialogTitle.textContent = giftTitle;
    giftDialogMessage.textContent = giftMessage;
    giftDialog.showModal();
  });
});

giftDialog?.addEventListener("click", (event: MouseEvent) => {
  if (giftDialog && event.target === giftDialog) giftDialog.close();
});

document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key !== "Escape" || !giftDialog || !giftDialog.open) return;
  event.preventDefault();
  giftDialog.close();
});

const sendHearts = (): void => {
  if (!celebrationLayer) return;
  const heartCount = window.matchMedia("(max-width: 650px)").matches ? 24 : 38;
  for (let index = 0; index < heartCount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "celebration-heart";
    heart.textContent = index % 4 === 0 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 24}px`;
    heart.style.setProperty("--duration", `${3.2 + Math.random() * 2.4}s`);
    heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 190}px`);
    heart.style.animationDelay = `${Math.random() * 0.9}s`;
    celebrationLayer.append(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }
};

yesButton?.addEventListener("click", () => {
  if (answerMessage) {
    answerMessage.textContent = "You just made my whole world brighter. I love you! ♥";
  }
  if (yesButton) {
    yesButton.innerHTML = "YES! I LOVE YOU! <span aria-hidden=\"true\">♥</span>";
    yesButton.disabled = true;
    yesButton.style.setProperty("--button-scale", "1.05");
  }
  if (notYetButton) notYetButton.hidden = true;
  if (answerActions) answerActions.style.gridTemplateColumns = "minmax(0, 1fr)";
  sendHearts();
});

notYetButton?.addEventListener("click", () => {
  if (noAttempts >= noMessages.length) return;
  noAttempts += 1;
  if (answerMessage) {
    answerMessage.textContent = noMessages[noAttempts - 1];
  }

  if (noAttempts === noMessages.length) {
    if (notYetButton) notYetButton.hidden = true;
    if (answerActions) answerActions.style.gridTemplateColumns = "minmax(0, 1fr)";
    yesButton?.style.setProperty("--button-scale", "1.05");
    return;
  }

  if (answerActions) {
    answerActions.style.gridTemplateColumns = `${1 + noAttempts * 0.18}fr ${1 - noAttempts * 0.08}fr`;
  }
  yesButton?.style.setProperty("--button-scale", String(1 + noAttempts * 0.06));
  notYetButton?.style.setProperty("--button-scale", String(1 - noAttempts * 0.1));
});

document.addEventListener("pointermove", (event: PointerEvent) => {
  if (reduceMotion || window.matchMedia("(max-width: 900px)").matches) return;
  const x = (event.clientX / window.innerWidth - 0.5) * 12;
  const y = (event.clientY / window.innerHeight - 0.5) * 12;
  document.documentElement.style.setProperty("--pointer-x", `${x}px`);
  document.documentElement.style.setProperty("--pointer-y", `${y}px`);
}, { passive: true });

document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key !== "Escape") return;
  if (!hasStarted) openSite?.click();
  else finishOpening();
});
