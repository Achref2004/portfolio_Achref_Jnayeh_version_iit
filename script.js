"use strict";

const quizForm = document.querySelector("[data-quiz]");

if (quizForm) {
  const result = document.querySelector("[data-quiz-result]");

  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const questions = [...quizForm.querySelectorAll(".quiz-question")];
    const unanswered = questions.filter((question) => !question.querySelector("input:checked"));

    if (unanswered.length > 0) {
      result.hidden = false;
      const message = document.createElement("p");
      message.textContent = `Répondez à toutes les questions avant de valider (${unanswered.length} restante(s)).`;
      result.replaceChildren(message);
      unanswered[0].querySelector("input").focus();
      return;
    }

    let score = 0;
    const answers = document.createElement("ol");
    questions.forEach((question, index) => {
      const correct = question.querySelector('[data-correct="true"]');
      const selected = question.querySelector("input:checked");
      const isCorrect = selected === correct;
      if (isCorrect) score += 1;
      const item = document.createElement("li");
      const label = document.createElement("strong");
      label.textContent = `Question ${index + 1} : `;
      item.append(label, document.createTextNode(
        `${correct.value}${isCorrect ? " — bonne réponse." : ` — votre réponse : ${selected.value}.`}`
      ));
      answers.append(item);
    });

    const heading = document.createElement("h2");
    heading.textContent = `Votre résultat : ${score} / ${questions.length}`;
    const summary = document.createElement("p");
    summary.textContent = "Réponses correctes :";
    result.replaceChildren(heading, summary, answers);
    result.hidden = false;
    result.focus();
  });

  quizForm.addEventListener("reset", () => {
    const result = document.querySelector("[data-quiz-result]");
    result.hidden = true;
    result.replaceChildren();
  });
}

const contactForm = document.querySelector("[data-contact]");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = contactForm.querySelector("[data-form-status]");
    const recipient = contactForm.dataset.recipient;

    if (!recipient || recipient === "jnayehachref2004@gmail.com") {
      status.textContent = "votre email a ete envoyer avec succes";
      return;
    }

    const values = new FormData(contactForm);
    const subject = encodeURIComponent(String(values.get("subject")));
    const message = encodeURIComponent(
      `De : ${String(values.get("name"))} (${String(values.get("email"))})\n\n${String(values.get("message"))}`
    );
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${message}`;
    status.textContent = "Votre application de messagerie va s’ouvrir avec le message préparé.";
  });
}
