import type { NoteSection } from "../notes.ts";

export const javaNotes: Record<string, NoteSection[]> = {
  "01": [
    {
      title: "Programs and programming",
      points: [
        "**Computer program**: a **sequential** set of instructions (**codes**) written in a computer language. Instructions run sequentially unless directed otherwise.",
        "**Computer language**: a set of **grammatical rules** that commands a computer; also called a programming language.",
        "**Programming**: the **art and science** of instructing computers using a programming language.",
        "History: programming began with **machine code** (binary 0 and 1). **High-level languages** came later with human-readable syntax.",
      ],
    },
    {
      title: "Paradigms (paradigm = pattern)",
      points: [
        "**Procedural** (imperative): reusable **procedures or functions**, sequence of steps. BASIC, C, C++, Pascal, **Java**.",
        "**Object-oriented (OOP)**: **objects** that encapsulate data and behavior; modularity, reusability, scalability. Python, VB.NET, C#.",
        "**Functional**: computation as **mathematical functions**; avoids side effects.",
      ],
    },
    {
      title: "Low-level vs. high-level",
      points: [
        "**Low-level**: close to machine code and hardware; precise control.",
        "• **Assembly language**: specific instructions to control hardware.",
        "• **Machine language**: all instructions in **binary** (1 and 0).",
        "**High-level**: easy for humans to read; no need to know the processor. C++, Pascal, PHP, Python, Java.",
      ],
    },
    {
      title: "Terminologies",
      points: [
        "**Syntax**: rules for arranging symbols into a **valid statement**.",
        "**Command**: a unique instruction such as \"print\".",
        "**IDE**: formats code, **checks syntax**, runs and tests code.",
        "**Library**: collection of objects and functions, **pre-built** in an IDE.",
        "**Interpreter**: executes high-level code **directly**, without converting to machine language.",
        "**Assembler**: assembly code → **relocatable machine language**.",
        "**Compiler**: high-level code → **machine-readable code**.",
      ],
    },
    {
      title: "Algorithm, pseudocode, flowchart",
      points: [
        "**Algorithm**: steps giving a **finite** sequence of operations; written in **natural language** (e.g., English).",
        "Problem-solving steps: **Problem Analysis → Algorithm Design → Coding → Execution** (execution verifies it works).",
        "**Pseudocode**: easy-to-read steps. Keywords **PRINT, WRITE, READ, SET, GO TO**. **Indentation** shows branches and loops.",
        "**Flowchart**: a pictorial representation. **Program flowchart** = logical steps of a program. **System flowchart** = data flow in a system.",
      ],
    },
    {
      title: "Flowchart symbols and rules",
      points: [
        "**Terminal** = start/end. **Input/Output**. **Processing**. **Predefined process** = not defined in the chart. **Comment**. **Flow line** = connects symbols.",
        "**Document I/O**. **Decision** = a point where a decision is made. **On-page connector** = same page. **Off-page connector** = separate pages.",
        "Rules: use **standard symbols** only; flow **top to bottom / left to right**; **one entry and one exit** per symbol except decision (the **single rule**); stay **language-independent**; **label** all decision branches.",
      ],
    },
  ],
  "02": [
    {
      title: "Java and its advantages",
      points: [
        "Created by **Sun Microsystems** in **1995**: multi-platform, **object-oriented**, **network-centric**.",
        "Uses: games, cloud, big data, AI, IoT.",
        "**JRE** (Java Runtime Environment): software Java programs need to **run**; provides class libraries.",
        "Advantages: community support, learning resources, **inbuilt libraries**, **security** (untrusted code can't damage the host), **platform independent** = **Write Once, Run Anywhere (WORA)**.",
      ],
    },
    {
      title: "JVM, bytecode, APIs",
      points: [
        "**JVM**: runs Java apps as a run-time engine. Java was the **first** to combine **compilers and interpreters** using a JVM.",
        "Source code (`.java`) → compiler → **bytecode** (intermediate) → interpreter runs it **line by line** in the JVM named **java.exe**.",
        "**Java APIs**: pre-written programs that plug and play features (date, math, text). Java has about **50 keywords**; the API has **thousands of classes**.",
      ],
    },
    {
      title: "Java skeleton",
      points: [
        "`class` = the **basic unit** of a program; a **blueprint** (the object is the house).",
        "**Identifier**: name of a class, object, or variable. Starts with a **letter, _ or $** (not a digit); no spaces; **case-sensitive**; not `true`, `false`, `null` (reserved values, not keywords); not a reserved word.",
        "**Reserved words** (keywords): special to the compiler; can't be names.",
        "`public` = access modifier. `static` = class method, runs **without an object**. `void` = returns **nothing**. `main` = where **execution begins**.",
        "`String[] args`: **[]** means args is an **array** of Strings.",
        "**Literal string** = characters in **double quotes**. **Arguments** = info passed to a method. Statements end with `;`.",
        "Comments are **not compiled**: `//` single line, `/* */` multiple lines.",
      ],
    },
    {
      title: "Save, compile, run",
      points: [
        "**JDK** = JRE + tools to develop, debug, monitor. Needed to write, compile, execute.",
        "In Notepad save as **\"Demo.java\"** (with quotes) or it becomes **.txt**.",
        "`set path=%path%;[JDK bin]` tells the OS where the compiler is.",
        "`javac Demo.java` **compiles**. `java Demo` **runs**.",
      ],
    },
  ],
  "03": [
    {
      title: "Data types",
      points: [
        "**Data types** describe possible **operations** on data and the **storage method**.",
        "Two kinds: **primitive** (standard; built-in, **not objects, no methods**) and **abstract** (derived, e.g. **String**).",
        "8 primitives: `byte` 8-bit (**-128 to +127**), `short` 16-bit (**-32,768 to +32,767**), `int` 32-bit, `long` **64-bit** (default `0L`), `float` 32-bit (`0.0f`), `double` 64-bit (`0.0d`), `char` (`\\u0000`), `boolean` (`false`).",
      ],
    },
    {
      title: "Integer, floating, char, boolean",
      points: [
        "Integer types: byte, short, int, long; all **signed**. Java has **no unsigned** integers. The **high-order bit** is the sign.",
        "`byte` = the **smallest** integer type. `int` = **best choice** (byte and short are promoted to int). `long` uses a capital **L**: `84564L`.",
        "Hexadecimal uses **0x**: 3001 = `0x4A8`.",
        "Floating points are **real numbers**. `float` = single precision, suffix **f**. `double` handles **larger** numbers; **d/D suffix optional**.",
        "**ASCII** = American Standard Code for Information Interchange. `char` supports **Unicode**; use single quotes.",
        "`boolean`: only **true or false**.",
        "**String** (abstract): letters, digits, symbols; **no calculations**, but has methods to join, search, extract.",
      ],
    },
    {
      title: "Constants and variables",
      points: [
        "Variables **can change**; constants **cannot**.",
        "**Variable** = **identifier + type + optional initialization**. Every variable must be **declared**.",
        "Rules: meaningful, short, **no spaces or symbols** (`_` replaces spaces); **unique**; start with a **letter, $ or _**; **no keywords** (e.g., `switch`).",
        "Conventions: **nouns**, start **lowercase**, later words capitalized. Valid: `address`, `student_age`. Invalid: `# phone`, `1st Name`.",
        "Format: `type identifier [= value];`, e.g. `int a, b, c;` `int d=7;`",
        "Defaults apply to **class data members** only. An uninitialized **method variable** gives an **error**.",
      ],
    },
    {
      title: "Literals",
      points: [
        "**Literals**: values assigned to primitive- or string-type variables and constants.",
        "**Boolean**: true/false (no numbers). **Integer**: octal (**0** prefix), hex (**0x**), binary (**0b/0B**). `_` helps readability but **not at the start or end**.",
        "**Floating-point**: needs suffix **F**, or the compiler flags loss of precision.",
        "**Character**: single quotes; `'\\n'` newline, `'\\t'` tab, `'\\u004E'` = N. **String**: double quotes.",
      ],
    },
  ],
  "04": [
    {
      title: "Arithmetic and assignment",
      points: [
        "**Operators**: symbols to compute, compare, and test conditions. **Operand** = the value being computed.",
        "Arithmetic: `+ - * /` and `%` (**remainder**). byte + byte results are converted to **int**.",
        "`+` with Strings **joins** them: `\"abc\" + 2` → `abc2`.",
        "Assignment: `= += -= *= /= %=`. `x += y` means `x = x + y`. `x = y = 0;` assigns both.",
      ],
    },
    {
      title: "Unary and relational",
      points: [
        "**Unary** = one operand: `+` `-` `++` (increase by 1) `--` (decrease by 1) `!` (**logical complement**, inverts a boolean).",
        "Prefix `++x` (x=7 → 8). Postfix `x--`.",
        "**Comparison = relational**: `== != > < >= <=`.",
      ],
    },
    {
      title: "Shift, bitwise, logical, conditional",
      points: [
        "**Shift** (integers only): `>>` right, `<<` left, `>>>` unsigned right. `9 >> 2` = **2**, `9 << 2` = **36**.",
        "**Bitwise** (bit-by-bit): `&` AND, `|` OR, `^` XOR (1 if bits differ), `~` inversion (flips all bits).",
        "**Logical** (Boolean only): `&&` true if **both** are true (non-zero); `||` true if **one or both**.",
        "**Conditional / ternary** `(cond) ? val1 : val2`: **controls the flow** of the program.",
      ],
    },
    {
      title: "Order of precedence (high → low)",
      points: [
        "**[] ()** → Unary → `* / %` → `+ -` → Shift → Relational → Equality → Bitwise → Logical → **Conditional ?:** → **Assignment**.",
        "Exam pattern: `()` is the highest; `?:` is lower than `>`, `++`, `[]`; `*` beats `+`, `>>`, `<`.",
      ],
    },
    {
      title: "Expressions",
      points: [
        "**Expression**: variables, constants, literals, and operators → **one value**. An expression statement ends with `;`.",
        "**Arithmetic**: returns a number (`z = x + y`). **Assignment**: `a = a + 4`. **Relational**: `result = x < y`.",
        "**Logical**: `(j<k) && (k<4)`. **Conditional**: `n = (l < m) ? 2 : 3`.",
      ],
    },
  ],
  "05": [
    {
      title: "Input and output",
      points: [
        "**Input**: entering data (typed text, files, mouse). **Output**: processed data sent to **printers, screens**, and so on.",
        "In programming, only output to a **screen** is expected. The standard output device is the **monitor**.",
        "\"Hello World!\" checks that you write code and use the compiler correctly.",
      ],
    },
    {
      title: "System.out and println",
      points: [
        "`System.out` = **console output**. `println` (\"print line\") displays a primitive value or a string; it is part of the **Java API**.",
        "**print** outputs the string; **ln** moves the cursor to the **next line**. The quotes are not shown.",
        "Without `ln`, the cursor stays **right after the string** (e.g., beside the `!`).",
        "Two `println` → two lines. Two `print` → **one line** (`HelloWorld!` with no space).",
        "`System.out.println();` gives a blank line **only if** no `print` comes before it.",
      ],
    },
    {
      title: "Scanner input",
      points: [
        "`import` identifies the packages used. `import java.util.Scanner;` or `import java.util.*;` (* = **any class** in java.util can be **used and referenced**).",
        "**java.lang** (System, Math) is **automatically imported**.",
        "`System.in` = the **keyboard** (standard input). Input is **not directly supported**, so we use a Scanner.",
        "Must-haves: the **import**, declaring `Scanner scanner;`, and creating `scanner = new Scanner(System.in);`.",
        "`nextInt()` int, `nextDouble()` double, `next()` **one word**, `nextLine()` **whole line**.",
        "**Prompt**: a friendly message before input, e.g. `System.out.print(\"Enter an integer: \");`",
      ],
    },
  ],
  "06": [
    {
      title: "Selection (decision-making)",
      points: [
        "**Control statements** control execution flow: **Selection**, **Repetition**, **Branching**.",
        "`if`: followed by a **logical expression**; data is compared and a decision is made.",
        "`if-else`: an **alternative action** when the if is **false** (the else block runs). A **block** = statements between `{ }`.",
        "`switch`: an **easier if-else** for **multiple possible values**. Per the handout, it works with **byte, short, char, int**.",
        "• Case constant type **must match** the switch variable. Case constants **cannot have the same value**. Case expressions: **numeric or character**.",
        "• `break` exits the switch. Without it, the **next cases run too**. `default` runs when **nothing matches** and must be **last**.",
      ],
    },
    {
      title: "Repetition (looping)",
      points: [
        "**Loop**: repeats a section a specified number of times. **Iteration** = one run of the loop body.",
        "`while`: continues **until the condition becomes false**. The tested variable is the **loop control variable**. Used for the **Fibonacci** series.",
        "`do-while`: a **post-test** loop; the body runs **at least once**.",
        "`while`/`do-while` = iterations **unknown**. `for` = iterations **known in advance** (e.g., squares of the first ten numbers).",
        "`for (init; test; increment)`. **Init** runs only **once**. In `for (invar=o; invar>=5; invar--)`: init `invar=o`, test `invar>=5`, decrement `invar--`.",
        "Trap: a `for(...);` ending in a semicolon runs empty. The handout's squares example prints **121**.",
        "**Nested loop**: a loop inside another loop.",
      ],
    },
    {
      title: "Branching",
      points: [
        "Branching **transfers control** to another part of the program.",
        "`break;` = **innermost** loop or switch. `break label;` = **outermost** loop in nested loops.",
        "`continue;` **skips** the current iteration and goes to the next; code after it is **unreachable**.",
        "`return` gives control back to the **caller**. `return;` is for **void** methods. `return expression;` returns a value.",
      ],
    },
  ],
  "07": [
    {
      title: "Strings",
      points: [
        "A **String** is a sequence of characters. It is an **object** (from **java.lang**) with its own methods.",
        "**Index** starts at **0**. \"Hello World\" has **length 11** and its last index is **10**.",
        "Create one with a **literal** `String g = \"Hello\";` or with **new**: `new String(\"Hello\")`.",
        "A **string literal** is in double quotes and is a **constant**; the compiler creates a String object for it.",
        "**Constructor**: a block of code that **initializes a new object**. String has **13** constructors. Objects live in the **heap area**.",
        "**Package**: a named collection of classes, declared at the **start** of the file.",
      ],
    },
    {
      title: "String constructors",
      points: [
        "`String()`: **empty** string (default constructor).",
        "`String(String str)`: the **most common**; stores the given value.",
        "`String(char chars[])`: from a char array → `{'h','i','s','t','o','r','y'}` gives **history**.",
        "`String(chars, startIndex, count)`: a subrange. `peaceful`, (2, 3) → **ace**; (0, 5) → **peace**.",
        "`String(byte byteArr[])`: decodes **ASCII** values → `{70,114,101,101,100,111,109}` gives **Freedom**.",
        "`String(bytes, startIndex, count)`: `{66,82,65,86,69,82,89}` (BRAVERY), (1, 4) → **RAVE**.",
      ],
    },
    {
      title: "String methods",
      points: [
        "Methods **return a new String** with the result.",
        "`charAt(i)`: the character at an index. `\"Java Programming\".charAt(5)` → **P**.",
        "`trim()`: removes **leading and trailing** spaces only.",
        "`replace(old, new)`: `\"batballing is a crime\".replace('b','c')` → **catcalling is a crime**.",
        "`equals()`: **true/false** if identical. `compareTo()`: **dictionary order**; **0** if equal, **negative** if first, **positive** if after (`\"Learn Java\"` vs `\"Learn Kolin\"` → **-1**).",
        "`toLowerCase()` (minuscule) / `toUpperCase()` (majuscule). `length()`: number of characters (`\"Kindness is free\"` → **16**).",
        "`concat()`: joins strings. `strB.concat(strA)` puts strB first.",
        "`indexOf(ch or str, fromIndex)`: the **first** occurrence; fromIndex is optional; **-1** if not found. `\"It gets better\".indexOf('g')` → **3**; `indexOf('t', 6)` → **10**.",
      ],
    },
    {
      title: "Arrays",
      points: [
        "**Array**: a fixed number of elements of the **same data type** under one name, in **connected** memory.",
        "Accessed by **name + index**; the index starts at **0**. `new int[6]` → `num[0]`–`num[5]`, all **0** by default.",
        "**Initializer list**: `double kg[] = {2.65, 3.92, 1.85};` (braces, commas).",
        "**One-dimensional** = a list of same-typed variables. Declare: `int []i;` `int i[];` `int [] i, j;` `int…i;`. Create with **new**: `i = new int[8];`.",
        "**Multi-dimensional** = an **array of arrays**; add another `[]`. `new int[4][5]` holds **20** elements.",
      ],
    },
  ],
};
