document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     TABS
     ========================= */

  const tabButtons = document.querySelectorAll(".tab-btn");

  const panels = {
    calc: document.getElementById("tab-calc"),
    problems: document.getElementById("tab-problems"),
    book: document.getElementById("tab-book")
  };

  tabButtons.forEach(button => {

    button.addEventListener("click", () => {

      const target = button.dataset.tab;

      tabButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      Object.values(panels).forEach(panel => {
        panel.classList.remove("active");
      });

      panels[target].classList.add("active");

    });

  });


  /* =========================
     CALCULATOR
     ========================= */

  const inputEl = document.getElementById("calc-input");
  const outputEl = document.getElementById("calc-output");
  const errorEl = document.getElementById("calc-error");

  const modeToggle = document.getElementById("mode-toggle");

  let expression = "";

  function renderInput() {

    inputEl.textContent =
      expression.length > 0
        ? expression
        : " ";

  }

  function clearError() {

    errorEl.hidden = true;
    errorEl.textContent = "";

  }

  function showError(message) {

    errorEl.hidden = false;
    errorEl.textContent = message;

  }

  function insertToken(token) {

    clearError();

    expression += token;

    renderInput();

  }

  document
    .querySelectorAll("[data-insert]")
    .forEach(button => {

      button.addEventListener("click", () => {

        insertToken(button.dataset.insert);

      });

    });


  document
    .getElementById("btn-backspace")
    .addEventListener("click", () => {

      clearError();

      expression = expression.slice(0, -1);

      renderInput();

    });


  document
    .getElementById("btn-clear")
    .addEventListener("click", () => {

      expression = "";

      outputEl.textContent = " ";

      clearError();

      renderInput();

    });


  document
    .getElementById("btn-equals")
    .addEventListener("click", () => {

      clearError();

      if (!expression.trim()) {
        outputEl.textContent = " ";
        return;
      }

      try {

        if (modeToggle.checked) {

          const value =
            TrigCalc.evalTrigNumeric(expression);

          if (Number.isNaN(value)) {

            outputEl.textContent =
              `${expression} = ${TrigCalc.UNDEFINED}`;

          } else {

            outputEl.textContent =
              `${expression} = ${TrigCalc.fmt(value)}`;

          }

        } else {

          outputEl.textContent =
            TrigCalc.evalTrigSymbolic(expression);

        }

      } catch (error) {

        outputEl.textContent = " ";

        showError(
          "Өрнекті оқу мүмкін болмады. Жазылуын тексеріңіз."
        );

      }

    });


  renderInput();


  /* =========================
     PROBLEMS
     ========================= */

  const levelSelect =
    document.getElementById("level-select");

  const problemArea =
    document.getElementById("problem-area");

  const problemText =
    document.getElementById("problem-text");

  const solutionArea =
    document.getElementById("solution-area");

  const solutionText =
    document.getElementById("solution-text");

  const revealButton =
    document.getElementById("btn-reveal");


  document
    .getElementById("btn-generate")
    .addEventListener("click", () => {

      const problem =
        TrigProblems.generateProblem(
          levelSelect.value
        );

      problemText.textContent =
        problem.problem;

      solutionText.textContent =
        problem.solution;

      problemArea.hidden = false;
      solutionArea.hidden = true;
      revealButton.hidden = false;

    });


  revealButton.addEventListener("click", () => {

    solutionArea.hidden = false;
    revealButton.hidden = true;

  });


  /* =========================
     FORMULA BOOK
     ========================= */

  const bookList =
    document.getElementById("book-list");


  trigBookSections.forEach((section, index) => {

    const wrapper =
      document.createElement("div");

    wrapper.className = "book-section";

    if (index === 0) {
      wrapper.classList.add("open");
    }


    const header =
      document.createElement("button");

    header.className =
      "book-section-header";

    header.type = "button";


    const title =
      document.createElement("span");

    title.textContent =
      section.title;


    const arrow =
      document.createElement("span");

    arrow.className = "chevron";
    arrow.textContent = "▾";


    header.appendChild(title);
    header.appendChild(arrow);


    const body =
      document.createElement("div");

    body.className =
      "book-section-body";


    section.formulas.forEach(formula => {

      const formulaElement =
        document.createElement("div");

      formulaElement.className =
        "book-formula";

      formulaElement.textContent =
        formula;

      body.appendChild(formulaElement);

    });


    header.addEventListener("click", () => {

      wrapper.classList.toggle("open");

    });


    wrapper.appendChild(header);
    wrapper.appendChild(body);

    bookList.appendChild(wrapper);

  });

});
