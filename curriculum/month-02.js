/* Month 2: Python Fundamentals */
window.registerMonth({
  "month": 2,
  "title": "Python Fundamentals",
  "objective": "Learn programming from zero.",
  "weeks": [
    {
      "weekNumber": 5,
      "title": "Python Introduction and Syntax",
      "objective": "Write and run basic Python; understand syntax, comments, and printing.",
      "days": [
        {
          "day": 1,
          "title": "Running Python and Your First Program",
          "durationMinutes": 60,
          "why": "Confidence starts with a working run loop.",
          "objectives": [
            "Run Python interactively and via files",
            "Understand the REPL",
            "Print output"
          ],
          "explanation": "Python can run in two modes: the **REPL** (interactive, type-and-see) and **scripts** (`.py` files run start to finish). Start the REPL with `python` (or `python3`); exit with `exit()`. Scripts are for real programs. `print()` outputs text. The REPL is great for experimenting; scripts are for building.",
          "vocabulary": [
            "REPL",
            "Script",
            "`print()`",
            "Interpreter"
          ],
          "examples": [
            "REPL: `>>> 2+2` → 4.",
            "Script: `print(\"Hi\")` → Hi."
          ],
          "exercise": {
            "prompt": "In the REPL compute 7*6; then write a script that prints the same.",
            "hint": "Use print in the script.",
            "solution": "REPL shows 42; script prints 42."
          },
          "challenge": "Explain one advantage of the REPL and one of scripts.",
          "mistakes": [
            "Typing `python file.py` inside the REPL.",
            "Forgetting to save before running."
          ],
          "quiz": [
            {
              "q": "The REPL is…",
              "options": [
                "A file type",
                "Interactive Python",
                "A server",
                "A compiler"
              ],
              "answer": 1,
              "why": "REPL = interactive interpreter."
            },
            {
              "q": "`print()`…",
              "options": [
                "Reads input",
                "Outputs text",
                "Deletes",
                "Loops"
              ],
              "answer": 1,
              "why": "print outputs."
            }
          ],
          "summary": "Run Python interactively (REPL) or via scripts. print() outputs. Use each for its purpose."
        },
        {
          "day": 2,
          "title": "Syntax, Indentation, and Comments",
          "durationMinutes": 60,
          "why": "Python's indentation rules are strict; comments document intent.",
          "objectives": [
            "Use correct indentation",
            "Write comments",
            "Recognise syntax errors"
          ],
          "explanation": "Python uses **indentation** (spaces) to define blocks — not braces. Inconsistent indentation causes errors. **Comments** (`#`) explain code and are ignored by the interpreter. Docstrings (`\"\"\"...\"\"\"`) document functions/classes. Keep lines readable. If you see `IndentationError` or `SyntaxError`, check spacing and punctuation first.",
          "vocabulary": [
            "Indentation",
            "Comment",
            "Docstring",
            "Syntax error"
          ],
          "examples": [
            "`# this is a comment`",
            "`if True:` then indented block."
          ],
          "exercise": {
            "prompt": "Write a script with a comment and a print inside an `if True:` block.",
            "hint": "Indent the print by 4 spaces.",
            "solution": "Runs and prints the message."
          },
          "challenge": "Break indentation on purpose and read the error.",
          "mistakes": [
            "Mixing tabs and spaces.",
            "Forgetting the colon after `if`."
          ],
          "quiz": [
            {
              "q": "Blocks are defined by…",
              "options": [
                "Braces",
                "Indentation",
                "Quotes",
                "Semicolons"
              ],
              "answer": 1,
              "why": "Python uses indentation for blocks."
            },
            {
              "q": "Comments start with…",
              "options": [
                "//",
                "#",
                "--",
                "/*"
              ],
              "answer": 1,
              "why": "Python comments use #."
            }
          ],
          "summary": "Indentation defines blocks; comments explain code. Read syntax errors carefully."
        },
        {
          "day": 3,
          "title": "Variables and Assignment",
          "durationMinutes": 60,
          "why": "Variables store data you'll manipulate throughout every program.",
          "objectives": [
            "Create variables",
            "Reassign values",
            "Name variables well"
          ],
          "explanation": "A **variable** is a name bound to a value: `age = 25`. Assignment uses `=`. Names should be descriptive (`user_name`, not `x`). Python is dynamically typed — the type follows the value. Reassigning changes the value. Variables make programs flexible: you compute once and reuse.",
          "vocabulary": [
            "Variable",
            "Assignment",
            "Identifier",
            "Dynamic typing"
          ],
          "examples": [
            "`name = \"Ada\"`, `age = 36`.",
            "Reassign: `age = 37`."
          ],
          "exercise": {
            "prompt": "Create variables for your name and age, then print a sentence.",
            "hint": "Use f-strings: `f\"{name} is {age}\"`.",
            "solution": "Prints a sentence with both values."
          },
          "challenge": "Explain why descriptive names help future-you.",
          "mistakes": [
            "Using `=` for comparison (that's `==`).",
            "Reusing vague names like `data` everywhere."
          ],
          "quiz": [
            {
              "q": "`=` means…",
              "options": [
                "Compare",
                "Assign",
                "Add",
                "Print"
              ],
              "answer": 1,
              "why": "= assigns a value."
            },
            {
              "q": "Good variable names are…",
              "options": [
                "Short and vague",
                "Descriptive",
                "Always single letters",
                "Numbers"
              ],
              "answer": 1,
              "why": "Descriptive names aid readability."
            }
          ],
          "summary": "Variables bind names to values. Use `=` to assign and choose descriptive names."
        },
        {
          "day": 4,
          "title": "Data Types: Strings, Integers, Floats, Booleans",
          "durationMinutes": 60,
          "why": "Types determine what operations are valid and how data behaves.",
          "objectives": [
            "Identify core types",
            "Use type()",
            "Convert between types"
          ],
          "explanation": "Core types: **str** (text), **int** (whole numbers), **float** (decimals), **bool** (True/False). Use `type(x)` to inspect. Conversion: `int(\"5\")`, `str(5)`, `float(\"3.2\")`. Mixing types incorrectly causes `TypeError`. Understanding types prevents bugs and clarifies data flow in APIs later.",
          "vocabulary": [
            "Type",
            "str",
            "int",
            "float",
            "bool",
            "Type conversion"
          ],
          "examples": [
            "`type(3)` → int.",
            "`int(\"42\")` → 42."
          ],
          "exercise": {
            "prompt": "Create one value of each core type and print its type.",
            "hint": "Use type().",
            "solution": "Four lines showing str, int, float, bool."
          },
          "challenge": "Convert a numeric string to int and add 1.",
          "mistakes": [
            "Adding str and int without conversion.",
            "Assuming input is already a number."
          ],
          "quiz": [
            {
              "q": "`\"5\"` is a…",
              "options": [
                "int",
                "str",
                "float",
                "bool"
              ],
              "answer": 1,
              "why": "Quotes make it a string."
            },
            {
              "q": "`int(\"5\")`…",
              "options": [
                "Fails",
                "Returns 5",
                "Returns '5'",
                "Returns 5.0"
              ],
              "answer": 1,
              "why": "It converts to integer 5."
            }
          ],
          "summary": "Know str/int/float/bool, inspect with type(), and convert deliberately."
        },
        {
          "day": 5,
          "title": "Input, Output, and f-Strings",
          "durationMinutes": 60,
          "why": "Interactive programs need input and readable output formatting.",
          "objectives": [
            "Use input()",
            "Format with f-strings",
            "Handle basic input"
          ],
          "explanation": "`input(\"prompt\")` reads text from the user (always a string). Use `int(input(...))` for numbers. **f-strings** format output: `f\"Hi {name}\"`. They're the modern, readable choice. Combine input + conversion + f-strings to build tiny interactive programs. Validate input early to avoid crashes (`try/except` comes in Week 10).",
          "vocabulary": [
            "input()",
            "f-string",
            "Prompt",
            "Conversion"
          ],
          "examples": [
            "`name = input(\"Name? \")`",
            "`print(f\"Hello, {name}!\")`"
          ],
          "exercise": {
            "prompt": "Ask for a name and age, then print 'X is Y years old.'",
            "hint": "Convert age with int().",
            "solution": "Prints a formatted sentence."
          },
          "challenge": "Ask for two numbers and print their sum.",
          "mistakes": [
            "Forgetting input returns a string.",
            "Using `+` on str and int."
          ],
          "quiz": [
            {
              "q": "`input()` returns…",
              "options": [
                "int",
                "str",
                "float",
                "bool"
              ],
              "answer": 1,
              "why": "input always returns a string."
            },
            {
              "q": "f-strings use…",
              "options": [
                "Quotes only",
                "`f\"...\"`",
                "`#`",
                "`//`"
              ],
              "answer": 1,
              "why": "f-strings are prefixed with f."
            }
          ],
          "summary": "input() reads text; convert for numbers; f-strings format output cleanly."
        }
      ],
      "weeklyQuiz": [
        {
          "q": "The REPL is…",
          "options": [
            "A file",
            "Interactive Python",
            "A server",
            "A compiler"
          ],
          "answer": 1,
          "why": "It's interactive."
        },
        {
          "q": "Blocks use…",
          "options": [
            "Braces",
            "Indentation",
            "Quotes",
            "Semicolons"
          ],
          "answer": 1,
          "why": "Indentation defines blocks."
        },
        {
          "q": "`=` means…",
          "options": [
            "Compare",
            "Assign",
            "Add",
            "Print"
          ],
          "answer": 1,
          "why": "= assigns."
        },
        {
          "q": "`\"5\"` is a…",
          "options": [
            "int",
            "str",
            "float",
            "bool"
          ],
          "answer": 1,
          "why": "It's a string."
        },
        {
          "q": "`input()` returns…",
          "options": [
            "int",
            "str",
            "float",
            "bool"
          ],
          "answer": 1,
          "why": "Always a string."
        }
      ],
      "reflectionQuestions": [
        "What did you run successfully today?",
        "Which type confused you?",
        "What small program would you like to build?"
      ],
      "project": {
        "title": "Tiny Interactive Greeter",
        "description": "A script that asks for name and age and prints a formatted sentence.",
        "milestone": "Script runs and handles normal input."
      },
      "completionCriteria": "All lessons complete; quiz ≥70%."
    },
    {
      "weekNumber": 6,
      "title": "Variables, Data Types and Operators",
      "objective": "Manipulate data with operators and combine types safely.",
      "days": [
        {
          "day": 1,
          "title": "Arithmetic Operators",
          "durationMinutes": 60,
          "why": "All computation starts with arithmetic; know the operators and precedence.",
          "objectives": [
            "Use + - * / // % **",
            "Understand precedence",
            "Distinguish / and //"
          ],
          "explanation": "Operators: `+ - * /` (true division), `//` (floor division), `%` (modulo/remainder), `**` (power). Precedence follows maths (PEMDAS-like); use parentheses to be explicit. `10 / 3` → 3.333…; `10 // 3` → 3; `10 % 3` → 1. Modulo is useful for even/odd checks and cycles.",
          "vocabulary": [
            "Operator",
            "Floor division",
            "Modulo",
            "Precedence"
          ],
          "examples": [
            "`2**3` → 8.",
            "`7 % 2` → 1 (odd)."
          ],
          "exercise": {
            "prompt": "Compute the remainder of 17 divided by 5.",
            "hint": "Use %.",
            "solution": "17 % 5 = 2."
          },
          "challenge": "Use % to check whether a number is even.",
          "mistakes": [
            "Confusing / and //.",
            "Ignoring precedence."
          ],
          "quiz": [
            {
              "q": "`10 // 3` =",
              "options": [
                "3.33",
                "3",
                "4",
                "1"
              ],
              "answer": 1,
              "why": "Floor division returns 3."
            },
            {
              "q": "`%` gives…",
              "options": [
                "Percent",
                "Remainder",
                "Power",
                "Division"
              ],
              "answer": 1,
              "why": "% is modulo."
            }
          ],
          "summary": "Master arithmetic ops; // floors; % gives remainder; use parentheses for clarity."
        },
        {
          "day": 2,
          "title": "String Operations",
          "durationMinutes": 60,
          "why": "Text is everywhere: APIs, UI, logs. String skills are essential.",
          "objectives": [
            "Concatenate and repeat",
            "Use common methods",
            "Slice strings"
          ],
          "explanation": "Concatenate with `+`, repeat with `*`. Methods: `.upper()`, `.lower()`, `.strip()`, `.replace()`, `.split()`, `.join()`. Slicing: `s[0:3]`. Strings are **immutable** — methods return new strings. Indexing starts at 0. These tools are the backbone of text processing, including prompt construction for LLMs.",
          "vocabulary": [
            "Concatenation",
            "Method",
            "Immutable",
            "Slice",
            "Index"
          ],
          "examples": [
            "`\"a\"+\"b\"` → 'ab'.",
            "`\"hi\".upper()` → 'HI'."
          ],
          "exercise": {
            "prompt": "Take '  Hello World  ', strip it, lowercase it, and print.",
            "hint": "Chain methods.",
            "solution": "hello world"
          },
          "challenge": "Split a sentence into words and count them.",
          "mistakes": [
            "Expecting methods to change the original.",
            "Off-by-one in slices."
          ],
          "quiz": [
            {
              "q": "Strings are…",
              "options": [
                "Mutable",
                "Immutable",
                "Numbers",
                "Booleans"
              ],
              "answer": 1,
              "why": "String methods return new strings."
            },
            {
              "q": "`.split()`…",
              "options": [
                "Joins",
                "Splits into a list",
                "Uppercases",
                "Reverses"
              ],
              "answer": 1,
              "why": "split divides a string."
            }
          ],
          "summary": "Strings support concat, repeat, methods, and slicing; they're immutable."
        },
        {
          "day": 3,
          "title": "Type Conversion and Casting",
          "durationMinutes": 60,
          "why": "APIs and inputs often give strings; you must convert safely.",
          "objectives": [
            "Convert str↔int↔float",
            "Handle invalid conversions",
            "Recognise TypeErrors"
          ],
          "explanation": "Convert with `int()`, `float()`, `str()`, `bool()`. Invalid input raises `ValueError` (e.g., `int(\"abc\")`). Mixing types raises `TypeError` (e.g., `\"a\"+1`). Plan conversions: read input as str → convert → compute → format for output. This pattern appears in every data pipeline.",
          "vocabulary": [
            "Cast",
            "ValueError",
            "TypeError",
            "Conversion"
          ],
          "examples": [
            "`float(\"2.5\")` → 2.5.",
            "`int(\"x\")` raises ValueError."
          ],
          "exercise": {
            "prompt": "Convert '3.14' to float and print its type.",
            "hint": "Use float().",
            "solution": "float 3.14"
          },
          "challenge": "Explain why converting user input can crash a program.",
          "mistakes": [
            "Assuming input is numeric.",
            "Ignoring exceptions."
          ],
          "quiz": [
            {
              "q": "`int(\"abc\")`…",
              "options": [
                "Returns 0",
                "Raises ValueError",
                "Returns 'abc'",
                "Works"
              ],
              "answer": 1,
              "why": "Invalid int conversion raises ValueError."
            },
            {
              "q": "`\"a\"+1` raises…",
              "options": [
                "ValueError",
                "TypeError",
                "SyntaxError",
                "Nothing"
              ],
              "answer": 1,
              "why": "Mixing str and int raises TypeError."
            }
          ],
          "summary": "Convert deliberately; invalid conversions raise ValueError; mixed types raise TypeError."
        },
        {
          "day": 4,
          "title": "Comparison and Logical Operators",
          "durationMinutes": 60,
          "why": "Conditional logic powers decisions in every program and automation.",
          "objectives": [
            "Use == != < > <= >=",
            "Combine with and/or/not",
            "Understand truthiness"
          ],
          "explanation": "Comparisons return booleans: `==`, `!=`, `<`, `>`, `<=`, `>=`. Combine with `and`, `or`, `not`. Python has **truthiness**: empty strings/lists and `0` are falsy; most other values are truthy. This lets you write `if user_input:` to check non-empty input. Be explicit when clarity matters.",
          "vocabulary": [
            "Comparison",
            "Logical operators",
            "Truthiness",
            "Boolean"
          ],
          "examples": [
            "`3 > 2 and 2 > 1` → True.",
            "`not \"\"` → True."
          ],
          "exercise": {
            "prompt": "Write an expression that is True only if age ≥ 18 and age < 65.",
            "hint": "Combine two comparisons with and.",
            "solution": "18 <= age < 65"
          },
          "challenge": "Explain why `if items:` works for empty lists.",
          "mistakes": [
            "Using `=` instead of `==`.",
            "Relying on truthiness when explicit checks are clearer."
          ],
          "quiz": [
            {
              "q": "`==` means…",
              "options": [
                "Assign",
                "Compare equality",
                "Add",
                "Print"
              ],
              "answer": 1,
              "why": "== compares."
            },
            {
              "q": "`\"\"` is…",
              "options": [
                "Truthy",
                "Falsy",
                "An error",
                "None"
              ],
              "answer": 1,
              "why": "Empty string is falsy."
            }
          ],
          "summary": "Comparisons yield booleans; combine with and/or/not; understand truthiness."
        },
        {
          "day": 5,
          "title": "Putting It Together: A Small Calculator",
          "durationMinutes": 60,
          "why": "Combining input, conversion, and operators cements the week.",
          "objectives": [
            "Build a two-number calculator",
            "Handle operations",
            "Print formatted results"
          ],
          "explanation": "Plan: read two numbers (convert to float), read an operator, branch on the operator, compute, print. Use `if/elif/else` (next week's focus, but a preview is fine). Handle division by zero as a challenge. This mini-project exercises input, types, operators, and output formatting together — a realistic slice of programming.",
          "vocabulary": [
            "Composition",
            "Branch",
            "Division by zero"
          ],
          "examples": [
            "Input: 6, *, 7 → Output: 42.",
            "Input: 5, /, 0 → handle error."
          ],
          "exercise": {
            "prompt": "Build the calculator for + and -.",
            "hint": "Use if/elif on the operator.",
            "solution": "Correct sums and differences printed."
          },
          "challenge": "Add division with a zero check.",
          "mistakes": [
            "Forgetting to convert input.",
            "Dividing by zero without a check."
          ],
          "quiz": [
            {
              "q": "Calculator input arrives as…",
              "options": [
                "int",
                "str",
                "float",
                "bool"
              ],
              "answer": 1,
              "why": "input() returns strings."
            },
            {
              "q": "Division by zero…",
              "options": [
                "Works",
                "Raises an error",
                "Returns 0",
                "Returns None"
              ],
              "answer": 1,
              "why": "Dividing by zero raises ZeroDivisionError."
            }
          ],
          "summary": "Combine input, conversion, operators, and branching to build small tools."
        }
      ],
      "weeklyQuiz": [
        {
          "q": "`10 // 3` =",
          "options": [
            "3.33",
            "3",
            "4",
            "1"
          ],
          "answer": 1,
          "why": "Floor division = 3."
        },
        {
          "q": "`%` gives…",
          "options": [
            "Percent",
            "Remainder",
            "Power",
            "Division"
          ],
          "answer": 1,
          "why": "% is modulo."
        },
        {
          "q": "Strings are…",
          "options": [
            "Mutable",
            "Immutable",
            "Numbers",
            "Booleans"
          ],
          "answer": 1,
          "why": "Immutable."
        },
        {
          "q": "`int(\"abc\")`…",
          "options": [
            "Returns 0",
            "Raises ValueError",
            "Returns 'abc'",
            "Works"
          ],
          "answer": 1,
          "why": "Invalid conversion."
        },
        {
          "q": "`\"\"` is…",
          "options": [
            "Truthy",
            "Falsy",
            "Error",
            "None"
          ],
          "answer": 1,
          "why": "Empty string is falsy."
        }
      ],
      "reflectionQuestions": [
        "Which operator will you use most?",
        "What surprised you about strings?",
        "What bug did you fix?"
      ],
      "project": {
        "title": "Command-line Calculator (v1)",
        "description": "A calculator supporting + - * / with zero-division handling.",
        "milestone": "Handles four operations and division by zero gracefully."
      },
      "completionCriteria": "All lessons complete; quiz ≥70%."
    },
    {
      "weekNumber": 7,
      "title": "Conditions, Loops and Logic",
      "objective": "Control program flow with conditions and loops.",
      "days": [
        {
          "day": 1,
          "title": "if, elif, else",
          "durationMinutes": 60,
          "why": "Programs must make decisions; branching is fundamental.",
          "objectives": [
            "Write if/elif/else",
            "Order conditions correctly",
            "Avoid common pitfalls"
          ],
          "explanation": "`if condition:` runs a block when true. `elif` checks alternatives; `else` is the fallback. Conditions are evaluated top-down — the first true branch wins. Put the most specific conditions first. Use clear, explicit comparisons. Branching powers everything from form validation to AI agent decisions.",
          "vocabulary": [
            "Branch",
            "Condition",
            "elif",
            "else"
          ],
          "examples": [
            "`if score >= 90: grade='A' elif score >= 80: grade='B' else: grade='C'`"
          ],
          "exercise": {
            "prompt": "Write a program that prints 'child', 'teen', or 'adult' by age.",
            "hint": "Order matters: child < 13, teen < 20.",
            "solution": "Correct label printed."
          },
          "challenge": "Explain what happens if you put `age < 20` before `age < 13`.",
          "mistakes": [
            "Wrong condition order.",
            "Missing colon."
          ],
          "quiz": [
            {
              "q": "First true branch…",
              "options": [
                "Is skipped",
                "Runs",
                "Errors",
                "Repeats"
              ],
              "answer": 1,
              "why": "First true branch executes."
            },
            {
              "q": "`elif`…",
              "options": [
                "Is required",
                "Checks alternatives",
                "Loops",
                "Defines functions"
              ],
              "answer": 1,
              "why": "elif handles alternatives."
            }
          ],
          "summary": "if/elif/else branches top-down; order conditions from specific to general."
        },
        {
          "day": 2,
          "title": "while Loops",
          "durationMinutes": 60,
          "why": "Loops repeat work — essential for processing data and waiting for conditions.",
          "objectives": [
            "Write while loops",
            "Avoid infinite loops",
            "Use break/continue"
          ],
          "explanation": "`while condition:` repeats while true. Ensure something changes to end it, or it loops forever. `break` exits early; `continue` skips to the next iteration. Typical uses: waiting for valid input, processing until a sentinel value. Always ask: what makes this loop stop?",
          "vocabulary": [
            "while",
            "Infinite loop",
            "break",
            "continue",
            "Sentinel"
          ],
          "examples": [
            "`while password != 'secret': ...`",
            "`while True: ... break`"
          ],
          "exercise": {
            "prompt": "Ask for a password until the user types 'secret'.",
            "hint": "Use while + input.",
            "solution": "Loop ends only on correct input."
          },
          "challenge": "Add a maximum of 3 attempts.",
          "mistakes": [
            "Forgetting to update the condition variable.",
            "Using while when for is clearer."
          ],
          "quiz": [
            {
              "q": "`break`…",
              "options": [
                "Skips one iteration",
                "Exits the loop",
                "Restarts",
                "Errors"
              ],
              "answer": 1,
              "why": "break exits the loop."
            },
            {
              "q": "Infinite loops happen when…",
              "options": [
                "Loops are short",
                "The condition never becomes false",
                "You use break",
                "You use continue"
              ],
              "answer": 1,
              "why": "If the condition never changes, it never ends."
            }
          ],
          "summary": "while loops repeat until false; use break/continue carefully; ensure termination."
        },
        {
          "day": 3,
          "title": "for Loops and range()",
          "durationMinutes": 60,
          "why": "for loops iterate over sequences — the backbone of data processing.",
          "objectives": [
            "Iterate lists and ranges",
            "Use range()",
            "Choose for vs while"
          ],
          "explanation": "`for item in iterable:` visits each element. `range(n)` yields 0..n-1; `range(a,b)` yields a..b-1; `range(a,b,step)`. Use `for` when the number of iterations is known or you're processing a collection; use `while` when waiting on a condition. Iterating over strings yields characters. This pattern is everywhere in data and AI code.",
          "vocabulary": [
            "for",
            "iterable",
            "range()",
            "Iteration"
          ],
          "examples": [
            "`for i in range(3): print(i)` → 0,1,2.",
            "`for ch in 'abc': ...`"
          ],
          "exercise": {
            "prompt": "Print the numbers 1–5 using range().",
            "hint": "range(1,6).",
            "solution": "1 2 3 4 5"
          },
          "challenge": "Print only even numbers from 1 to 10.",
          "mistakes": [
            "Off-by-one with range.",
            "Modifying a list while iterating it."
          ],
          "quiz": [
            {
              "q": "`range(3)` yields…",
              "options": [
                "1,2,3",
                "0,1,2",
                "0,1,2,3",
                "3"
              ],
              "answer": 1,
              "why": "range(3) yields 0,1,2."
            },
            {
              "q": "Use `for` when…",
              "options": [
                "Waiting on input",
                "Iterating a collection",
                "Never",
                "Only with while"
              ],
              "answer": 1,
              "why": "for is for iteration."
            }
          ],
          "summary": "for iterates sequences and ranges; range is half-open; choose for vs while by intent."
        },
        {
          "day": 4,
          "title": "Nested Loops and Patterns",
          "durationMinutes": 60,
          "why": "Nested loops handle grids, tables, and multi-dimensional data.",
          "objectives": [
            "Write nested loops",
            "Understand iteration cost",
            "Print simple patterns"
          ],
          "explanation": "A loop inside a loop runs the inner loop fully for each outer iteration. Printing a triangle or iterating a grid uses this. Cost multiplies: n×m iterations. If performance matters, look for ways to avoid deep nesting. Nested loops are common in table rendering and matrix work.",
          "vocabulary": [
            "Nested loop",
            "Outer/inner",
            "Complexity"
          ],
          "examples": [
            "`for r in range(3): for c in range(3): ...`",
            "Triangle of stars."
          ],
          "exercise": {
            "prompt": "Print a 3×3 grid of asterisks.",
            "hint": "Two nested for loops.",
            "solution": "3 rows of 3 stars."
          },
          "challenge": "Print a right triangle of height 4.",
          "mistakes": [
            "Reusing the same loop variable name.",
            "Misunderstanding which loop is inner."
          ],
          "quiz": [
            {
              "q": "Nested loops…",
              "options": [
                "Run once",
                "Multiply iterations",
                "Are invalid",
                "Skip inner"
              ],
              "answer": 1,
              "why": "Iterations multiply."
            },
            {
              "q": "Inner loop runs…",
              "options": [
                "Once total",
                "For each outer iteration",
                "Never",
                "Only if break"
              ],
              "answer": 1,
              "why": "Inner loop runs fully per outer iteration."
            }
          ],
          "summary": "Nested loops iterate combinations; cost multiplies; use for grids and patterns."
        },
        {
          "day": 5,
          "title": "Logic Puzzles and Flow Control Practice",
          "durationMinutes": 60,
          "why": "Combining conditions and loops builds real problem-solving skill.",
          "objectives": [
            "Solve small logic problems",
            "Trace execution",
            "Debug flow"
          ],
          "explanation": "Trace code by hand: follow variables step by step. Classic puzzles: FizzBuzz, sum of evens, find max in a list (preview). These combine conditions and loops. If output is wrong, add `print()` statements to inspect state — the simplest debugging technique and one you'll use forever.",
          "vocabulary": [
            "Trace",
            "Debug",
            "State",
            "FizzBuzz"
          ],
          "examples": [
            "FizzBuzz: multiples of 3 → Fizz, 5 → Buzz, 15 → FizzBuzz.",
            "Sum 1..10 with a loop."
          ],
          "exercise": {
            "prompt": "Print Fizz for multiples of 3 up to 15.",
            "hint": "Use for + if + %.",
            "solution": "Correct Fizz pattern."
          },
          "challenge": "Extend to FizzBuzz up to 20.",
          "mistakes": [
            "Checking 3 before 15.",
            "Forgetting modulo."
          ],
          "quiz": [
            {
              "q": "Tracing means…",
              "options": [
                "Running fast",
                "Following execution by hand",
                "Compiling",
                "Deleting"
              ],
              "answer": 1,
              "why": "Trace = follow steps manually."
            },
            {
              "q": "FizzBuzz checks…",
              "options": [
                "Only 3",
                "Only 5",
                "3 and 5 combinations",
                "Neither"
              ],
              "answer": 2,
              "why": "Check divisibility by 3, 5, and both."
            }
          ],
          "summary": "Combine conditions and loops; trace by hand; debug with print statements."
        }
      ],
      "weeklyQuiz": [
        {
          "q": "First true branch…",
          "options": [
            "Skipped",
            "Runs",
            "Errors",
            "Repeats"
          ],
          "answer": 1,
          "why": "Runs first true branch."
        },
        {
          "q": "`break`…",
          "options": [
            "Skips",
            "Exits loop",
            "Restarts",
            "Errors"
          ],
          "answer": 1,
          "why": "break exits loop."
        },
        {
          "q": "`range(3)` yields…",
          "options": [
            "1,2,3",
            "0,1,2",
            "0,1,2,3",
            "3"
          ],
          "answer": 1,
          "why": "0,1,2."
        },
        {
          "q": "Nested loops…",
          "options": [
            "Run once",
            "Multiply iterations",
            "Invalid",
            "Skip inner"
          ],
          "answer": 1,
          "why": "Multiplies iterations."
        },
        {
          "q": "Tracing means…",
          "options": [
            "Fast run",
            "Manual step-through",
            "Compiling",
            "Deleting"
          ],
          "answer": 1,
          "why": "Manual step-through."
        }
      ],
      "reflectionQuestions": [
        "Which loop felt natural?",
        "What logic bug did you find?",
        "How will you debug next time?"
      ],
      "project": {
        "title": "FizzBuzz + Triangle",
        "description": "FizzBuzz to 20 plus a nested-loop triangle.",
        "milestone": "Both run correctly."
      },
      "completionCriteria": "All lessons complete; quiz ≥70%."
    },
    {
      "weekNumber": 8,
      "title": "Functions, Lists, Dictionaries and Problem Solving",
      "objective": "Organise code with functions and use core data structures.",
      "days": [
        {
          "day": 1,
          "title": "Defining and Calling Functions",
          "durationMinutes": 60,
          "why": "Functions reduce repetition and make programs readable and testable.",
          "objectives": [
            "Define functions",
            "Pass arguments",
            "Return values"
          ],
          "explanation": "`def name(params):` defines a function; `return` sends a value back. Functions encapsulate logic so you can reuse and test it. Name functions as verbs (`calculate_total`). Without return, a function returns `None`. Keep functions small and focused. This is the foundation for organised programs in Month 3.",
          "vocabulary": [
            "Function",
            "Parameter",
            "Argument",
            "Return",
            "None"
          ],
          "examples": [
            "`def add(a, b): return a + b`",
            "`add(2, 3)` → 5"
          ],
          "exercise": {
            "prompt": "Write a function that returns the square of a number.",
            "hint": "Use ** or *.",
            "solution": "square(4) → 16"
          },
          "challenge": "Write a function that returns the max of two numbers.",
          "mistakes": [
            "Forgetting return (get None).",
            "Confusing parameter vs argument."
          ],
          "quiz": [
            {
              "q": "Without return, a function returns…",
              "options": [
                "0",
                "None",
                "Error",
                "True"
              ],
              "answer": 1,
              "why": "It returns None."
            },
            {
              "q": "Parameters are…",
              "options": [
                "Call values",
                "Definition placeholders",
                "Returns",
                "Loops"
              ],
              "answer": 1,
              "why": "Parameters are in the definition."
            }
          ],
          "summary": "Functions encapsulate logic; return values; name them as verbs; keep them small."
        },
        {
          "day": 2,
          "title": "Lists",
          "durationMinutes": 60,
          "why": "Lists hold ordered collections — the most common data structure.",
          "objectives": [
            "Create and index lists",
            "Use common methods",
            "Iterate lists"
          ],
          "explanation": "Lists are ordered and mutable: `nums = [1, 2, 3]`. Index from 0; negative indices count from the end. Methods: `.append()`, `.insert()`, `.remove()`, `.pop()`, `.sort()`. Iterate with `for`. Lists underpin everything from quiz questions to API responses (JSON arrays).",
          "vocabulary": [
            "List",
            "Index",
            "Mutable",
            "append",
            "Slice"
          ],
          "examples": [
            "`nums[0]` → 1.",
            "`nums.append(4)`"
          ],
          "exercise": {
            "prompt": "Create a list of 3 fruits, append one, print all.",
            "hint": "Use a for loop.",
            "solution": "Four fruits printed."
          },
          "challenge": "Print the last element using a negative index.",
          "mistakes": [
            "Index out of range.",
            "Assuming lists are immutable."
          ],
          "quiz": [
            {
              "q": "Lists are…",
              "options": [
                "Immutable",
                "Mutable",
                "Fixed size",
                "Number-only"
              ],
              "answer": 1,
              "why": "Lists are mutable."
            },
            {
              "q": "`nums[-1]` gives…",
              "options": [
                "First",
                "Last",
                "Error",
                "None"
              ],
              "answer": 1,
              "why": "-1 is the last element."
            }
          ],
          "summary": "Lists are ordered and mutable; index from 0; use methods to modify; iterate with for."
        },
        {
          "day": 3,
          "title": "Dictionaries",
          "durationMinutes": 60,
          "why": "Key–value data models real-world objects and JSON APIs.",
          "objectives": [
            "Create dicts",
            "Access and update keys",
            "Iterate items"
          ],
          "explanation": "Dicts store key→value pairs: `user = {\"name\": \"Ada\", \"age\": 36}`. Access with `user[\"name\"]` or `.get(\"name\")` (safe). Update by assignment; add new keys the same way. Iterate with `.items()`, `.keys()`, `.values()`. JSON maps directly to dicts — critical for APIs in Month 5 and AI in Month 8.",
          "vocabulary": [
            "Dictionary",
            "Key",
            "Value",
            "get()",
            "items()"
          ],
          "examples": [
            "`user[\"age\"]` → 36.",
            "`user.get(\"email\", \"n/a\")`"
          ],
          "exercise": {
            "prompt": "Create a dict for a book (title, author, year) and print each field.",
            "hint": "Iterate .items().",
            "solution": "Three fields printed."
          },
          "challenge": "Update the year and add a 'read' boolean.",
          "mistakes": [
            "KeyError on missing keys.",
            "Using lists where dicts fit better."
          ],
          "quiz": [
            {
              "q": "Dicts store…",
              "options": [
                "Only numbers",
                "Key–value pairs",
                "Only strings",
                "Lists"
              ],
              "answer": 1,
              "why": "Dicts store key–value pairs."
            },
            {
              "q": "`.get()` helps avoid…",
              "options": [
                "Loops",
                "KeyError",
                "Functions",
                "Lists"
              ],
              "answer": 1,
              "why": "get returns a default instead of raising KeyError."
            }
          ],
          "summary": "Dicts map keys to values; use get() safely; .items() iterates pairs; they mirror JSON."
        },
        {
          "day": 4,
          "title": "Combining Structures and Functions",
          "durationMinutes": 60,
          "why": "Real programs combine functions with lists/dicts to model and transform data.",
          "objectives": [
            "Pass lists/dicts to functions",
            "Return structured data",
            "Process collections"
          ],
          "explanation": "Functions can take lists/dicts and return new structures. Example: `def total(prices): return sum(prices)`. Or `def summarise(users): return {...}`. This is the essence of data processing: input structure → transform → output structure. Keep functions pure where possible (no side effects) for predictability and testing.",
          "vocabulary": [
            "Pure function",
            "Side effect",
            "Transform",
            "Structure"
          ],
          "examples": [
            "`sum([1,2,3])` → 6.",
            "A function returning a dict summary."
          ],
          "exercise": {
            "prompt": "Write a function that takes a list of numbers and returns the average.",
            "hint": "sum/len.",
            "solution": "Correct average."
          },
          "challenge": "Write a function that takes a list of dicts and returns the names.",
          "mistakes": [
            "Mutating input unexpectedly.",
            "Not handling empty lists."
          ],
          "quiz": [
            {
              "q": "A pure function…",
              "options": [
                "Mutates input",
                "Returns same output for same input",
                "Uses globals",
                "Loops forever"
              ],
              "answer": 1,
              "why": "Pure functions are deterministic and side-effect free."
            },
            {
              "q": "Empty list average…",
              "options": [
                "0",
                "Raises ZeroDivisionError",
                "None",
                "1"
              ],
              "answer": 1,
              "why": "len 0 causes division by zero."
            }
          ],
          "summary": "Combine functions with lists/dicts for data transformation; prefer pure functions; guard edge cases."
        },
        {
          "day": 5,
          "title": "Problem-Solving Practice",
          "durationMinutes": 60,
          "why": "Structured problem-solving is the skill that transfers to every language and domain.",
          "objectives": [
            "Break problems into steps",
            "Write pseudocode",
            "Implement and test"
          ],
          "explanation": "Use a repeatable method: 1) restate the problem, 2) list inputs/outputs, 3) write pseudocode, 4) implement small pieces, 5) test edge cases. Example: 'count vowels in a string' → iterate chars, check membership, count. This method scales to AI automation design later: define inputs, transformations, outputs, and failure cases.",
          "vocabulary": [
            "Pseudocode",
            "Edge case",
            "Decomposition",
            "Test"
          ],
          "examples": [
            "Vowel counter pseudocode.",
            "Max-in-list step-by-step."
          ],
          "exercise": {
            "prompt": "Count vowels in a string.",
            "hint": "Loop chars; check `in 'aeiou'`.",
            "solution": "Correct count."
          },
          "challenge": "Handle uppercase and empty strings.",
          "mistakes": [
            "Skipping edge cases.",
            "Jumping to code without a plan."
          ],
          "quiz": [
            {
              "q": "Pseudocode is…",
              "options": [
                "Real code",
                "Plan in plain language",
                "A language",
                "A compiler"
              ],
              "answer": 1,
              "why": "Pseudocode is a plain-language plan."
            },
            {
              "q": "Edge cases are…",
              "options": [
                "Normal inputs",
                "Unusual inputs",
                "Outputs",
                "Loops"
              ],
              "answer": 1,
              "why": "Edge cases are boundary/unusual inputs."
            }
          ],
          "summary": "Use a repeatable method: restate, plan, implement small, test edges. It transfers everywhere."
        }
      ],
      "weeklyQuiz": [
        {
          "q": "Without return, functions return…",
          "options": [
            "0",
            "None",
            "Error",
            "True"
          ],
          "answer": 1,
          "why": "None."
        },
        {
          "q": "Lists are…",
          "options": [
            "Immutable",
            "Mutable",
            "Fixed",
            "Number-only"
          ],
          "answer": 1,
          "why": "Mutable."
        },
        {
          "q": "`nums[-1]`…",
          "options": [
            "First",
            "Last",
            "Error",
            "None"
          ],
          "answer": 1,
          "why": "Last element."
        },
        {
          "q": "Dicts store…",
          "options": [
            "Numbers",
            "Key–value pairs",
            "Strings",
            "Lists"
          ],
          "answer": 1,
          "why": "Key–value pairs."
        },
        {
          "q": "Pseudocode is…",
          "options": [
            "Real code",
            "Plain-language plan",
            "A language",
            "A compiler"
          ],
          "answer": 1,
          "why": "Plain-language plan."
        }
      ],
      "reflectionQuestions": [
        "Which structure (list/dict) fits your next project?",
        "What problem did you decompose well?",
        "What edge case did you miss?"
      ],
      "project": {
        "title": "Month 2 Project: Command-Line Productivity App",
        "description": "A CLI app to add, list, and complete tasks (in-memory).",
        "milestone": "Add/list/complete works via menu loop."
      },
      "completionCriteria": "All lessons complete; quiz ≥70%; CLI project runs."
    }
  ]
});
