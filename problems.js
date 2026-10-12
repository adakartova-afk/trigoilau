const TrigProblems = (() => {

  const easyProblems = [
    {
      problem: "Есеп 1. sin(π/6) мәнін табыңыз.",
      solution: "sin(π/6) = 1/2."
    },
    {
      problem: "Есеп 2. cos(π/3) мәнін табыңыз.",
      solution: "cos(π/3) = 1/2."
    },
    {
      problem: "Есеп 3. tg(π/4) мәнін табыңыз.",
      solution: "tg(π/4) = 1."
    },
    {
      problem: "Есеп 4. ctg(π/3) мәнін табыңыз.",
      solution: "ctg(π/3) = √3/3."
    },
    {
      problem: "Есеп 5. sin(π/4) мәнін табыңыз.",
      solution: "sin(π/4) = √2/2."
    },
    {
      problem: "Есеп 6. cos(π/6) мәнін табыңыз.",
      solution: "cos(π/6) = √3/2."
    }
  ];

  const mediumProblems = [
    {
      problem:
        "sin(2x) = √3/2 теңдеуін [0; 2π] аралығында шешіңіз.",
      solution:
        "sin(2x) = √3/2.\n" +
        "2x = π/3 + 2πk немесе 2x = 2π/3 + 2πk.\n" +
        "Сондықтан:\n" +
        "x = π/6 + πk немесе x = π/3 + πk.\n" +
        "[0;2π] аралығындағы сәйкес мәндерді таңдаймыз."
    },
    {
      problem:
        "cos(2x) = 1/2 теңдеуін шешіңіз.",
      solution:
        "cos(2x) = 1/2.\n" +
        "2x = ±π/3 + 2πk.\n" +
        "Сондықтан:\n" +
        "x = ±π/6 + πk."
    },
    {
      problem:
        "2sin(x)cos(x) = √3/2 теңдеуін шешіңіз.",
      solution:
        "2sin(x)cos(x) = sin(2x).\n" +
        "Сондықтан sin(2x) = √3/2.\n" +
        "2x = π/3 + 2πk немесе 2x = 2π/3 + 2πk.\n" +
        "x = π/6 + πk немесе x = π/3 + πk."
    }
  ];

  const hardProblems = [
    {
      problem:
        "2sin²x − 3sinx + 1 = 0 теңдеуін шешіңіз.",
      solution:
        "t = sinx деп аламыз.\n" +
        "2t² − 3t + 1 = 0.\n" +
        "(2t − 1)(t − 1) = 0.\n" +
        "t = 1/2 немесе t = 1.\n\n" +
        "1) sinx = 1/2 → x = π/6 + 2πk немесе x = 5π/6 + 2πk.\n" +
        "2) sinx = 1 → x = π/2 + 2πk."
    },
    {
      problem:
        "cos²x − sinx = 0 теңдеуін шешіңіз.",
      solution:
        "cos²x = 1 − sin²x.\n" +
        "1 − sin²x − sinx = 0.\n" +
        "sin²x + sinx − 1 = 0.\n\n" +
        "Бұл квадрат теңдеу:\n" +
        "sinx = (-1 ± √5)/2.\n\n" +
        "[-1;1] аралығында тек\n" +
        "sinx = (√5 − 1)/2\n" +
        "мәні жарамды.\n" +
        "Одан әрі сәйкес жалпы шешім тригонометриялық теңдеуді шешу арқылы табылады."
    },
    {
      problem:
        "sinx + cosx = √2/2 теңдеуін шешіңіз.",
      solution:
        "sinx + cosx = √2 sin(x + π/4).\n\n" +
        "Сондықтан:\n" +
        "√2 sin(x + π/4) = √2/2.\n" +
        "sin(x + π/4) = 1/2.\n\n" +
        "x + π/4 = π/6 + 2πk\n" +
        "немесе\n" +
        "x + π/4 = 5π/6 + 2πk.\n\n" +
        "Жауабы:\n" +
        "x = -π/12 + 2πk\n" +
        "немесе\n" +
        "x = 7π/12 + 2πk."
    }
  ];

  const olympiadProblems = [
    {
      problem:
        "sin(3x) = cos(2x) теңдеуін зерттеңіз.",
      solution:
        "cos(2x) = sin(π/2 − 2x).\n\n" +
        "Сондықтан:\n" +
        "sin(3x) = sin(π/2 − 2x).\n\n" +
        "Екі жағдай қарастырылады:\n" +
        "1) 3x = π/2 − 2x + 2πk;\n" +
        "2) 3x = π − (π/2 − 2x) + 2πk.\n\n" +
        "Әр жағдайдан x үшін жалпы шешім алынады."
    },
    {
      problem:
        "cosx(2sinx + √3) = 0 теңдеуін шешіңіз.",
      solution:
        "Көбейтінді нөлге тең болғандықтан:\n\n" +
        "1) cosx = 0 → x = π/2 + πk.\n\n" +
        "2) 2sinx + √3 = 0.\n" +
        "sinx = −√3/2.\n" +
        "x = 4π/3 + 2πk немесе x = 5π/3 + 2πk."
    },
    {
      problem:
        "sinx·cosx = (1/3)sin(2x) теңдеуін шешіңіз.",
      solution:
        "sin(2x) = 2sinx cosx.\n\n" +
        "Сондықтан:\n" +
        "sinx cosx = (2/3)sinx cosx.\n\n" +
        "(1/3)sinx cosx = 0.\n\n" +
        "sinx = 0 немесе cosx = 0.\n\n" +
        "Жауабы:\n" +
        "x = kπ немесе x = π/2 + kπ."
    },
    {
      problem:
        "arcsin(1/2) + arccos(1/2) мәнін табыңыз.",
      solution:
        "arcsin(1/2) = π/6.\n" +
        "arccos(1/2) = π/3.\n\n" +
        "π/6 + π/3 = π/2.\n\n" +
        "Жауабы: π/2."
    }
  ];

  function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  function generateProblem(level) {

    if (level === "easy") {
      return randomItem(easyProblems);
    }

    if (level === "medium") {
      return randomItem(mediumProblems);
    }

    if (level === "hard") {
      return randomItem(hardProblems);
    }

    if (level === "olymp") {
      return randomItem(olympiadProblems);
    }

    return easyProblems[0];
  }

  return {
    generateProblem
  };

})();
