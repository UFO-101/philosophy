// Content for every diagram. Edit text here; edit looks in style.css; edit geometry in render.js.
// All diagrams share one decision tree (QUESTIONS + VIEWS) and differ only in what the leaves say.
(function (root) {
  // The four yes/no questions, top to bottom. "No" leads to a view, "Yes" to the next question.
  const QUESTIONS = [
    { title: "Does the physical world exist?", lines: ["Independent of my experience", "Boltzmann brains count as yes"] },
    { title: "Is experience fundamental?", lines: ["Not just physical processes"] },
    { title: "Is experience separate?", lines: ["A second kind of thing"] },
    { title: "Does it affect physics?", lines: ["Causes physical events"] },
  ];

  // The five views, in tree order: the "No" answer to questions 1-4, then the "Yes" answer to question 4.
  const VIEWS = [
    { id: "idealism", title: "Idealism" },
    { id: "physicalism", title: "Physicalism (materialism)" },
    { id: "monism", title: "Russellian monism" },
    { id: "epiphenomenal", title: "Epiphenomenal consciousness" },
    { id: "interactionism", title: "Interactionism" },
  ];

  // A leaf line is either a plain string or { label, text, tone }.
  // tone is optional: "argument" or "objection" (colours are set in style.css).
  const arg = (text, label = "Argument:") => ({ label, text, tone: "argument" });
  const obj = (text, label = "Objection:") => ({ label, text, tone: "objection" });
  const L = (label, text) => ({ label, text });

  const DIAGRAMS = [
    {
      slug: "1-five-views",
      title: "Five views of consciousness",
      leaves: {
        idealism: ["Reality is mental", "e.g. solipsism"],
        physicalism: ["Experience is physical", "e.g. illusionism, identity theory"],
        monism: ["Experience is matter's inner nature", "e.g. panpsychism"],
        epiphenomenal: ["No effect on physics", "Experience is a by-product"],
        interactionism: ["Mind acts on physics", "e.g. Descartes, souls, quantum collapse"],
      },
    },
    {
      slug: "2-what-is-consciousness",
      title: "What is consciousness?",
      leaves: {
        idealism: ["The substrate of reality"],
        physicalism: ["A word for the belief that", "physics leaves something out"],
        monism: ["The intrinsic nature of matter", "What matter is, not what it does"],
        epiphenomenal: ["A second part of reality", "with no effect on physics"],
        interactionism: ["A second part of reality", "that acts on physics"],
      },
    },
    {
      slug: "3-why-say-i-am-conscious",
      title: "Why do people say “I am conscious”?",
      leaves: {
        idealism: [L("Cause:", "experience"), L("True:", "yes")],
        physicalism: [L("Cause:", "brain mechanisms"), L("True:", "illusionism no, identity theory yes")],
        monism: [L("Cause:", "brain mechanisms"), L("True:", "yes, the cause is experience")],
        epiphenomenal: [L("Cause:", "brain mechanisms"), L("True:", "yes, by coincidence")],
        interactionism: [L("Cause:", "experience acting on the brain"), L("True:", "yes")],
      },
    },
    {
      slug: "4-saying-true-things",
      title: "How does each view explain our ability to say true things about consciousness?",
      leaves: {
        idealism: [arg("simple, explains experience"), obj("reasoning left ungrounded")],
        physicalism: [
          arg("physics explains all we observe"),
          { text: "Occam's razor: add nothing else", tone: "argument" },
          obj("denies experience"),
        ],
        monism: [
          arg("only way to fit physics and experience"),
          obj("untestable, predicts nothing new"),
          obj("may only rename matter as experience"),
        ],
        epiphenomenal: [
          arg("keeps physics closed"),
          obj("right only by coincidence,"),
          { text: "as experience can't be its evidence", tone: "objection" },
        ],
        interactionism: [arg("my choices move my body"), obj("needs a gap in physics, none found")],
      },
    },
    {
      slug: "5-can-ai-be-conscious",
      title: "Can AI be conscious, and how would we know?",
      leaves: {
        idealism: [L("Conscious:", "unclear"), L("Test:", "none, AI is in my experience")],
        physicalism: [
          L("Conscious:", "yes to the extent that humans are"),
          "'conscious', if it runs similar algorithms",
          L("Test:", "look for the same mechanisms"),
        ],
        monism: [L("Conscious:", "yes, probably"), L("Test:", "analogous physical processes")],
        epiphenomenal: [L("Conscious:", "maybe"), L("Test:", "none, it has no effects")],
        interactionism: [L("Conscious:", "unclear"), L("Test:", "behaviour physics can't predict")],
      },
    },
    {
      slug: "6-when-is-a-mind-me",
      title: "When is a mind me, and is brain uploading death?",
      leaves: {
        idealism: [L("Me:", "this stream of experience"), L("Upload:", "unclear, I was never a brain")],
        physicalism: [L("Me:", "a pattern, or this particular brain"), L("Upload:", "survival if pattern, death if brain")],
        monism: [L("Me:", "the inner nature of this brain"), L("Upload:", "death unless hardware is brain-like")],
        epiphenomenal: [L("Me:", "the experience this brain produces"), L("Upload:", "untestable, copy acts the same")],
        interactionism: [L("Me:", "a non-physical mind or soul"), L("Upload:", "death, unless the mind moves too")],
      },
    },
  ];

  const api = { QUESTIONS, VIEWS, DIAGRAMS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PhilosophyData = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
