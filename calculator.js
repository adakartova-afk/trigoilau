const TrigCalc = (() => {

  const EPS = 1e-9;
  const UNDEFINED = "анықталмаған";

  function near(a, b) {
    return Math.abs(a - b) < EPS;
  }

  function normalizeAngle(x) {
    const twoPi = 2 * Math.PI;
    let r = x % twoPi;

    if (r < 0) {
      r += twoPi;
    }

    if (near(r, twoPi)) {
      r = 0;
    }

    return r;
  }

  function formatNumber(x) {
    if (!Number.isFinite(x)) {
      return UNDEFINED;
    }

    if (Math.abs(x) < 1e-10) {
      x = 0;
    }

    const rounded = Math.round(x * 1e10) / 1e10;

    return String(rounded);
  }

  const sinTable = [
    [0, "0"],
    [Math.PI / 6, "1/2"],
    [Math.PI / 4, "√2/2"],
    [Math.PI / 3, "√3/2"],
    [Math.PI / 2, "1"],
    [2 * Math.PI / 3, "√3/2"],
    [3 * Math.PI / 4, "√2/2"],
    [5 * Math.PI / 6, "1/2"],
    [Math.PI, "0"],
    [7 * Math.PI / 6, "-1/2"],
    [5 * Math.PI / 4, "-√2/2"],
    [4 * Math.PI / 3, "-√3/2"],
    [3 * Math.PI / 2, "-1"],
    [5 * Math.PI / 3, "-√3/2"],
    [7 * Math.PI / 4, "-√2/2"],
    [11 * Math.PI / 6, "-1/2"]
  ];

  const cosTable = [
    [0, "1"],
    [Math.PI / 6, "√3/2"],
    [Math.PI / 4, "√2/2"],
    [Math.PI / 3, "1/2"],
    [Math.PI / 2, "0"],
    [2 * Math.PI / 3, "-1/2"],
    [3 * Math.PI / 4, "-√2/2"],
    [5 * Math.PI / 6, "-√3/2"],
    [Math.PI, "-1"],
    [7 * Math.PI / 6, "-√3/2"],
    [5 * Math.PI / 4, "-√2/2"],
    [4 * Math.PI / 3, "-1/2"],
    [3 * Math.PI / 2, "0"],
    [5 * Math.PI / 3, "1/2"],
    [7 * Math.PI / 4, "√2/2"],
    [11 * Math.PI / 6, "√3/2"]
  ];

  const tanTable = [
    [0, "0"],
    [Math.PI / 6, "√3/3"],
    [Math.PI / 4, "1"],
    [Math.PI / 3, "√3"],
    [2 * Math.PI / 3, "-√3"],
    [3 * Math.PI / 4, "-1"],
    [5 * Math.PI / 6, "-√3/3"],
    [7 * Math.PI / 6, "√3/3"],
    [5 * Math.PI / 4, "1"],
    [4 * Math.PI / 3, "√3"],
    [5 * Math.PI / 3, "-√3"],
    [7 * Math.PI / 4, "-1"],
    [11 * Math.PI / 6, "-√3/3"]
  ];

  const cotTable = [
    [Math.PI / 6, "√3"],
    [Math.PI / 4, "1"],
    [Math.PI / 3, "√3/3"],
    [Math.PI / 2, "0"],
    [2 * Math.PI / 3, "-√3/3"],
    [3 * Math.PI / 4, "-1"],
    [5 * Math.PI / 6, "-√3"],
    [7 * Math.PI / 6, "√3"],
    [5 * Math.PI / 4, "1"],
    [4 * Math.PI / 3, "√3/3"],
    [3 * Math.PI / 2, "0"],
    [5 * Math.PI / 3, "-√3/3"],
    [7 * Math.PI / 4, "-1"],
    [11 * Math.PI / 6, "-√3"]
  ];

  const asinTable = [
    [-1, "-π/2"],
    [-Math.sqrt(3) / 2, "-π/3"],
    [-Math.sqrt(2) / 2, "-π/4"],
    [-0.5, "-π/6"],
    [0, "0"],
    [0.5, "π/6"],
    [Math.sqrt(2) / 2, "π/4"],
    [Math.sqrt(3) / 2, "π/3"],
    [1, "π/2"]
  ];

  const acosTable = [
    [-1, "π"],
    [-Math.sqrt(3) / 2, "5π/6"],
    [-Math.sqrt(2) / 2, "3π/4"],
    [-0.5, "2π/3"],
    [0, "π/2"],
    [0.5, "π/3"],
    [Math.sqrt(2) / 2, "π/4"],
    [Math.sqrt(3) / 2, "π/6"],
    [1, "0"]
  ];

  const atanTable = [
    [-Math.sqrt(3), "-π/3"],
    [-1, "-π/4"],
    [-Math.sqrt(3) / 3, "-π/6"],
    [0, "0"],
    [Math.sqrt(3) / 3, "π/6"],
    [1, "π/4"],
    [Math.sqrt(3), "π/3"]
  ];

  const acotTable = [
    [-Math.sqrt(3), "5π/6"],
    [-1, "3π/4"],
    [-Math.sqrt(3) / 3, "2π/3"],
    [0, "π/2"],
    [Math.sqrt(3) / 3, "π/3"],
    [1, "π/4"],
    [Math.sqrt(3), "π/6"]
  ];

  function tableLookup(table, value) {
    for (const [angle, result] of table) {
      if (near(angle, value)) {
        return result;
      }
    }

    return null;
  }

  function parsePiExpression(text) {
    let s = text
      .replace(/π/g, "pi")
      .replace(/\s+/g, "");

    if (s === "pi") {
      return Math.PI;
    }

    if (/^[+-]?\d*\.?\d*pi$/.test(s)) {
      const coefficient = s.replace("pi", "");

      if (coefficient === "" || coefficient === "+") {
        return Math.PI;
      }

      if (coefficient === "-") {
        return -Math.PI;
      }

      return Number(coefficient) * Math.PI;
    }

    const match = s.match(/^([+-]?\d*\.?\d*)pi\/(\d+(?:\.\d+)?)$/);

    if (match) {
      let coefficient = match[1];

      if (coefficient === "" || coefficient === "+") {
        coefficient = 1;
      } else if (coefficient === "-") {
        coefficient = -1;
      } else {
        coefficient = Number(coefficient);
      }

      return coefficient * Math.PI / Number(match[2]);
    }

    return null;
  }

  function replacePiTokens(text) {
    let s = text
      .replace(/π/g, "pi")
      .replace(/\s+/g, "");

    s = s.replace(
      /([+-]?\d*\.?\d*)pi\/(\d+(?:\.\d+)?)/g,
      (_, coefficient, denominator) => {
        let c = coefficient;

        if (c === "" || c === "+") c = "1";
        else if (c === "-") c = "-1";

        return String(Number(c) * Math.PI / Number(denominator));
      }
    );

    s = s.replace(
      /([+-]?\d*\.?\d*)pi/g,
      (_, coefficient) => {
        let c = coefficient;

        if (c === "" || c === "+") c = "1";
        else if (c === "-") c = "-1";

        return String(Number(c) * Math.PI);
      }
    );

    return s;
  }

  function evalArithmetic(expression) {
    let s = expression
      .replace(/√/g, "sqrt")
      .replace(/π/g, "pi")
      .replace(/\s+/g, "");

    s = s.replace(
      /(\d+(?:\.\d+)?)°/g,
      "($1*pi/180)"
    );

    s = replacePiTokens(s);

    s = s.replace(/sqrt\(/g, "Math.sqrt(");

    if (!/^[0-9+\-*/().\sMathsqrt]+$/.test(s)) {
      throw new Error("Invalid arithmetic expression");
    }

    if (s.includes("Math.sqrt")) {
      const open = (s.match(/\(/g) || []).length;
      const close = (s.match(/\)/g) || []).length;

      if (open !== close) {
        throw new Error("Unbalanced parentheses");
      }
    }

    const value = Function(`"use strict"; return (${s});`)();

    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error("Invalid result");
    }

    return value;
  }

  function evalAngle(expression) {
    const s = expression.trim();

    if (/°$/.test(s)) {
      const degrees = Number(s.slice(0, -1));

      if (!Number.isFinite(degrees)) {
        throw new Error("Invalid degree angle");
      }

      return degrees * Math.PI / 180;
    }

    const piValue = parsePiExpression(s);

    if (piValue !== null) {
      return piValue;
    }

    return evalArithmetic(s);
  }

  function safeTan(x) {
    if (Math.abs(Math.cos(x)) < EPS) {
      return NaN;
    }

    return Math.tan(x);
  }

  function safeCot(x) {
    if (Math.abs(Math.sin(x)) < EPS) {
      return NaN;
    }

    return Math.cos(x) / Math.sin(x);
  }

  function evalNumericFunction(name, argument) {
    const x = evalNumeric(argument);

    switch (name) {
      case "sin":
        return Math.sin(x);

      case "cos":
        return Math.cos(x);

      case "tg":
      case "tan":
        return safeTan(x);

      case "ctg":
      case "cot":
        return safeCot(x);

      case "arcsin":
        if (x < -1 || x > 1) return NaN;
        return Math.asin(x);

      case "arccos":
        if (x < -1 || x > 1) return NaN;
        return Math.acos(x);

      case "arctg":
      case "atan":
        return Math.atan(x);

      case "arcctg":
      case "acot":
        if (x > 0) return Math.atan(1 / x);
        if (x < 0) return Math.atan(1 / x) + Math.PI;
        return Math.PI / 2;

      default:
        throw new Error("Unknown function");
    }
  }

  function findOuterFunction(expression) {
    const match = expression.match(
      /^(sin|cos|tg|ctg|tan|cot|arcsin|arccos|arctg|arcctg|sqrt)\((.*)\)$/
    );

    if (!match) {
      return null;
    }

    const name = match[1];
    const inside = match[2];

    let depth = 0;

    for (let i = 0; i < inside.length; i++) {
      if (inside[i] === "(") depth++;
      if (inside[i] === ")") depth--;

      if (depth < 0) {
        return null;
      }
    }

    if (depth !== 0) {
      return null;
    }

    return {
      name,
      argument: inside
    };
  }

  function evalNumeric(expression) {
    let s = expression
      .replace(/\s+/g, "")
      .replace(/π/g, "pi");

    const outer = findOuterFunction(s);

    if (outer) {
      if (outer.name === "sqrt") {
        const value = evalNumeric(outer.argument);
        return value < 0 ? NaN : Math.sqrt(value);
      }

      return evalNumericFunction(outer.name, outer.argument);
    }

    return evalAngle(s);
  }

  function symbolicTrig(name, angle) {
    const normalized = normalizeAngle(angle);

    if (name === "sin") {
      return tableLookup(sinTable, normalized);
    }

    if (name === "cos") {
      return tableLookup(cosTable, normalized);
    }

    if (name === "tg") {
      if (Math.abs(Math.cos(angle)) < EPS) {
        return UNDEFINED;
      }

      return tableLookup(tanTable, normalized);
    }

    if (name === "ctg") {
      if (Math.abs(Math.sin(angle)) < EPS) {
        return UNDEFINED;
      }

      return tableLookup(cotTable, normalized);
    }

    return null;
  }

  function symbolicInverse(name, value) {
    if (name === "arcsin") {
      return tableLookup(asinTable, value);
    }

    if (name === "arccos") {
      return tableLookup(acosTable, value);
    }

    if (name === "arctg") {
      return tableLookup(atanTable, value);
    }

    if (name === "arcctg") {
      return tableLookup(acotTable, value);
    }

    return null;
  }

  function applyIdentities(expression) {
    let s = expression;

    // sin(a+b)
    s = s.replace(
      /sin\(([^()]+)\+([^()]+)\)/g,
      "sin($1)cos($2) + cos($1)sin($2)"
    );

    // sin(a-b)
    s = s.replace(
      /sin\(([^()]+)-([^()]+)\)/g,
      "sin($1)cos($2) - cos($1)sin($2)"
    );

    // cos(a+b)
    s = s.replace(
      /cos\(([^()]+)\+([^()]+)\)/g,
      "cos($1)cos($2) - sin($1)sin($2)"
    );

    // cos(a-b)
    s = s.replace(
      /cos\(([^()]+)-([^()]+)\)/g,
      "cos($1)cos($2) + sin($1)sin($2)"
    );

    // tg(a+b)
    s = s.replace(
      /(?<!c)tg\(([^()]+)\+([^()]+)\)/g,
      "(tg($1)+tg($2))/(1-tg($1)tg($2))"
    );

    // tg(a-b)
    s = s.replace(
      /(?<!c)tg\(([^()]+)-([^()]+)\)/g,
      "(tg($1)-tg($2))/(1+tg($1)tg($2))"
    );

    // ctg(a+b)
    s = s.replace(
      /ctg\(([^()]+)\+([^()]+)\)/g,
      "(ctg($1)ctg($2)-1)/(ctg($1)+ctg($2))"
    );

    // ctg(a-b)
    s = s.replace(
      /ctg\(([^()]+)-([^()]+)\)/g,
      "(ctg($1)ctg($2)+1)/(ctg($2)-ctg($1))"
    );

    // double angle
    s = s.replace(
      /sin\(([^()]+)\*?2\)/g,
      "2sin($1)cos($1)"
    );

    s = s.replace(
      /sin\(2([^()]+)\)/g,
      "2sin($1)cos($1)"
    );

    s = s.replace(
      /cos\(2([^()]+)\)/g,
      "cos($1)^2-sin($1)^2"
    );

    s = s.replace(
      /(?<!c)tg\(2([^()]+)\)/g,
      "(2tg($1))/(1-tg($1)^2)"
    );

    // cofunctions
    s = s.replace(
      /sin\(pi\/2-([^()]+)\)/g,
      "cos($1)"
    );

    s = s.replace(
      /cos\(pi\/2-([^()]+)\)/g,
      "sin($1)"
    );

    s = s.replace(
      /(?<!c)tg\(pi\/2-([^()]+)\)/g,
      "ctg($1)"
    );

    s = s.replace(
      /ctg\(pi\/2-([^()]+)\)/g,
      "tg($1)"
    );

    // Pythagorean identity
    s = s.replace(
      /sin\(([^()]+)\)\^2\s*\+\s*cos\(\1\)\^2/g,
      "1"
    );

    s = s.replace(
      /cos\(([^()]+)\)\^2\s*\+\s*sin\(\1\)\^2/g,
      "1"
    );

    return s;
  }

  function evalTrigSymbolic(expression) {
    const s = expression
      .replace(/\s+/g, "")
      .replace(/π/g, "pi");

    const outer = findOuterFunction(s);

    if (!outer) {
      const variables = /[αβγA-Za-z]/.test(s);

      if (variables) {
        return applyIdentities(expression);
      }

      try {
        const value = evalArithmetic(s);

        return formatNumber(value);
      } catch {
        return s;
      }
    }

    if (
      ["sin", "cos", "tg", "ctg"].includes(outer.name)
    ) {
      try {
        const angle = evalAngle(outer.argument);
        const result = symbolicTrig(outer.name, angle);

        if (result !== null) {
          return result;
        }

        const numeric = evalNumeric(s);

        return Number.isNaN(numeric)
          ? UNDEFINED
          : `≈ ${formatNumber(numeric)}`;
      } catch {
        return applyIdentities(expression);
      }
    }

    if (
      ["arcsin", "arccos", "arctg", "arcctg"].includes(outer.name)
    ) {
      try {
        const value = evalNumeric(outer.argument);
        const result = symbolicInverse(outer.name, value);

        if (result !== null) {
          return result;
        }

        const numeric = evalNumeric(s);

        return Number.isNaN(numeric)
          ? UNDEFINED
          : `≈ ${formatNumber(numeric)}`;
      } catch {
        return expression;
      }
    }

    if (outer.name === "sqrt") {
      try {
        const value = evalNumeric(outer.argument);
        return value < 0 ? UNDEFINED : formatNumber(Math.sqrt(value));
      } catch {
        return expression;
      }
    }

    return expression;
  }

  function evalTrigNumeric(expression) {
    try {
      const value = evalNumeric(expression);

      if (!Number.isFinite(value)) {
        return NaN;
      }

      return value;
    } catch {
      return NaN;
    }
  }

  return {
    EPS,
    UNDEFINED,
    evalTrigNumeric,
    evalTrigSymbolic,
    fmt: formatNumber
  };

})();
