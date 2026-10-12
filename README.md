# Trigoilau

Trigoilau is an educational web application for school mathematics,
focused on trigonometry.

The project was developed as a CS50x 2026 Final Project.

## Main idea

In school mathematics, trigonometric expressions are often expected to be
written in exact form rather than as decimal approximations.

For example:

sin(π/4) = √2/2

instead of only:

0.707106...

Trigoilau provides a simple interface for working with these expressions.

## Features

The application contains three main modules.

### 1. Calculator

The calculator supports symbolic and numeric modes.

Symbolic mode can return exact values for standard trigonometric angles,
for example:

- sin(π/6) → 1/2
- sin(π/4) → √2/2
- cos(π/3) → 1/2
- tg(π/4) → 1
- ctg(π/3) → √3/3

The calculator also supports:

- sin
- cos
- tg
- ctg
- arcsin
- arccos
- arctg
- arcctg
- π
- π/2
- π/3
- π/4
- π/6
- degree notation
- square roots
- arithmetic operations
- parentheses

Numeric mode evaluates expressions and displays decimal
approximations.

Undefined tangent and cotangent values are reported as
"анықталмаған".

### 2. Есептер

The problem generator contains four difficulty levels:

- Оңай
- Орташа
- Қиын
- Өте қиын

Each generated problem contains a Kazakh-language mathematical problem.
The user can reveal the solution after attempting the problem.

The problems cover standard trigonometric values, equations,
identities and more advanced transformations.

### 3. Формулалар

The Formula Book contains nine sections:

1. Негізгі тригонометриялық теңдіктер
2. Бұрыштардың қосындысы мен айырымы
3. Қос бұрыш формулалары
4. Үш еселенген бұрыш формулалары
5. Жарты бұрыш формулалары
6. Көбейтіндіні қосындыға айналдыру
7. Қосындыны көбейтіндіге айналдыру
8. Кофункция формулалары
9. Периодтылық және жұп/тақтық

Each section can be expanded and collapsed.

## Technologies

The project uses:

- HTML5
- CSS3
- JavaScript

No external libraries or frameworks are required.

## Project structure

```text
trigoilau/
├── index.html
├── style.css
├── calculator.js
├── problems.js
├── formulas.js
├── script.js
└── README.md
