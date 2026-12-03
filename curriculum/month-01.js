/* Month 1: Computer Science Foundations */
window.registerMonth({
  "month": 1,
  "title": "Computer Science Foundations",
  "objective": "Understand how computers and the internet work.",
  "weeks": [
    {
      "weekNumber": 1,
      "title": "Introduction to Computer Science",
      "objective": "Understand what computer science is, how hardware and software differ, and how a computer processes information.",
      "days": [
        {
          "day": 1,
          "title": "What Computer Science Actually Means",
          "durationMinutes": 60,
          "why": "Before writing code, you need a mental model of the field. Computer science is about solving problems with computation — not just typing programs.",
          "objectives": [
            "Define computer science in your own words",
            "Distinguish computer science from programming",
            "Identify the three core ideas: computation, abstraction, and algorithms"
          ],
          "explanation": "Computer science (CS) is the study of how to solve problems using computation — step-by-step processes that transform information. Programming is the act of writing instructions a computer can follow. CS is the thinking; programming is the writing. Three ideas run through everything: **computation** (turning input into output), **abstraction** (hiding complexity behind simple ideas — like a button that 'just works'), and **algorithms** (a precise recipe for solving a problem). When you build an AI automation later, you'll be combining all three: defining the problem, designing the steps, and encoding them in code.",
          "vocabulary": [
            "Computer science",
            "Computation",
            "Abstraction",
            "Algorithm",
            "Program"
          ],
          "examples": [
            "A calculator app: input (numbers + operator) → computation → output (result).",
            "A weather app: input (location) → computation (fetch + format data) → output (forecast).",
            "An AI automation: input (email) → computation (classify + summarise) → output (label + summary)."
          ],
          "exercise": {
            "prompt": "Write down three apps you use daily. For each, list the input, the computation, and the output.",
            "hint": "Think: what does it receive, what does it do, what does it give back?",
            "solution": "Example: Maps — input: destination; computation: route calculation; output: directions."
          },
          "challenge": "Pick one app and describe one 'abstraction' it hides from you (e.g., you tap 'Send' and never see the network packets).",
          "mistakes": [
            "Thinking CS = coding (it's broader).",
            "Skipping the 'problem' step and jumping to code.",
            "Confusing abstraction with 'dumbing down' — it's about managing complexity."
          ],
          "quiz": [
            {
              "q": "Which best describes computer science?",
              "options": [
                "Typing code fast",
                "Solving problems with computation",
                "Fixing broken laptops",
                "Designing logos"
              ],
              "answer": 1,
              "why": "CS is about problem-solving via computation; coding is one tool."
            },
            {
              "q": "An 'algorithm' is best described as…",
              "options": [
                "A programming language",
                "A precise step-by-step procedure",
                "A type of computer",
                "A website"
              ],
              "answer": 1,
              "why": "An algorithm is a defined sequence of steps to solve a problem."
            }
          ],
          "summary": "CS = problem-solving with computation. Abstraction hides complexity. Algorithms are precise recipes. Programming is how we express them."
        },
        {
          "day": 2,
          "title": "Hardware vs. Software",
          "durationMinutes": 60,
          "why": "Knowing the boundary between physical parts and instructions helps you debug and reason about what can go wrong.",
          "objectives": [
            "Define hardware and software",
            "Give examples of each",
            "Explain how they depend on each other"
          ],
          "explanation": "**Hardware** is the physical machine: CPU, memory, screen, keyboard, battery. **Software** is the instructions that run on it: the operating system, apps, websites. Hardware without software is inert; software without hardware can't run. The relationship is layered: hardware runs the operating system, which runs apps, which run your code. When your program misbehaves, the cause could be in any layer — a code bug (software) or a failing drive (hardware).",
          "vocabulary": [
            "Hardware",
            "Software",
            "Firmware",
            "Operating system",
            "Layer"
          ],
          "examples": [
            "Hardware: CPU, RAM, SSD. Software: Windows, Chrome, your Python script.",
            "Firmware: software baked into hardware (e.g., a router's boot code)."
          ],
          "exercise": {
            "prompt": "List 5 items on your desk/phone and label each as hardware, software, or firmware.",
            "hint": "Firmware is software embedded in a device.",
            "solution": "Phone (hardware), Chrome app (software), router boot code (firmware)."
          },
          "challenge": "Explain to a non-technical friend why a phone can 'slow down' even though its hardware hasn't changed.",
          "mistakes": [
            "Calling an app 'hardware' because it's on a device.",
            "Forgetting the OS sits between hardware and apps."
          ],
          "quiz": [
            {
              "q": "Which is software?",
              "options": [
                "CPU",
                "RAM",
                "Chrome browser",
                "SSD"
              ],
              "answer": 2,
              "why": "The browser is instructions, not a physical part."
            },
            {
              "q": "Firmware is…",
              "options": [
                "A type of hardware",
                "Software embedded in hardware",
                "A programming language",
                "A network cable"
              ],
              "answer": 1,
              "why": "Firmware is software stored on hardware devices."
            }
          ],
          "summary": "Hardware is physical; software is instructions. They form layers: hardware → OS → apps → your code."
        },
        {
          "day": 3,
          "title": "How Computers Process Information",
          "durationMinutes": 60,
          "why": "Understanding input → process → output is the foundation of every program and automation you'll build.",
          "objectives": [
            "Describe the input–process–output model",
            "Trace a simple operation through the model",
            "Relate it to code you will write"
          ],
          "explanation": "Every computer action follows **input → process → output**. A keyboard press is input; the CPU processes it; the screen shows a letter (output). Storage keeps data between steps. This model scales from a calculator to a huge AI system. When you design an automation later, you'll define: what comes in, what transformation happens, what goes out. If any stage is unclear, the program is unclear.",
          "vocabulary": [
            "Input",
            "Process",
            "Output",
            "Storage",
            "Data flow"
          ],
          "examples": [
            "Search: query in → index lookup → results out.",
            "AI email classifier: email in → model classifies → label out."
          ],
          "exercise": {
            "prompt": "Draw the input/process/output for a 'save a note' feature in 3 boxes.",
            "hint": "Input = text typed; process = store it; output = confirmation.",
            "solution": "Input: note text → Process: save to storage → Output: 'Saved' message."
          },
          "challenge": "Add a 'storage' box to your diagram and explain why it matters between sessions.",
          "mistakes": [
            "Ignoring storage (data disappears).",
            "Treating output as only visual — it can be a file, request, or signal."
          ],
          "quiz": [
            {
              "q": "In input→process→output, 'process' is…",
              "options": [
                "The user",
                "The transformation of data",
                "The screen",
                "The battery"
              ],
              "answer": 1,
              "why": "Processing transforms input into output."
            },
            {
              "q": "Why does storage matter?",
              "options": [
                "It looks nice",
                "It preserves data between runs",
                "It speeds up typing",
                "It replaces the CPU"
              ],
              "answer": 1,
              "why": "Storage keeps data when the program isn't running."
            }
          ],
          "summary": "All computation fits input → process → output, with storage preserving state."
        },
        {
          "day": 4,
          "title": "Operating Systems",
          "durationMinutes": 60,
          "why": "The OS mediates everything your code does — files, memory, network. Knowing it helps you debug and deploy.",
          "objectives": [
            "Explain what an OS does",
            "Name core OS responsibilities",
            "Identify your OS and its basics"
          ],
          "explanation": "An **operating system (OS)** manages hardware and provides services to apps: file management, memory allocation, process scheduling, networking, and security. Examples: Windows, macOS, Linux, Android, iOS. Your Python program doesn't talk to the disk directly — it asks the OS. This is why paths differ across systems (`C:\\` vs `/`) and why permissions exist. Later, when you deploy an app, you'll often deploy to a Linux server, so basic Linux familiarity pays off.",
          "vocabulary": [
            "Operating system",
            "Process",
            "File system",
            "Permissions",
            "Kernel"
          ],
          "examples": [
            "Windows/macOS/Linux on desktops; Android/iOS on phones.",
            "The OS schedules which app gets CPU time."
          ],
          "exercise": {
            "prompt": "Identify your OS and find where your files live (e.g., Home folder / This PC).",
            "hint": "Use the file manager.",
            "solution": "e.g., macOS → Finder → Home; Windows → File Explorer → This PC."
          },
          "challenge": "Name three services your OS provides that your code relies on.",
          "mistakes": [
            "Assuming paths are the same everywhere.",
            "Ignoring permissions when scripts fail to write files."
          ],
          "quiz": [
            {
              "q": "The OS is responsible for…",
              "options": [
                "Writing your code for you",
                "Managing hardware and providing services",
                "Replacing the CPU",
                "Designing websites"
              ],
              "answer": 1,
              "why": "The OS coordinates hardware and offers services to apps."
            },
            {
              "q": "Which is an OS?",
              "options": [
                "Python",
                "Linux",
                "HTML",
                "Chrome"
              ],
              "answer": 1,
              "why": "Linux is an operating system."
            }
          ],
          "summary": "The OS manages hardware and gives apps services like files, memory, and networking."
        },
        {
          "day": 5,
          "title": "Files, Folders, and Applications",
          "durationMinutes": 60,
          "why": "Every project you build lives in files and folders. Organised structure prevents chaos.",
          "objectives": [
            "Understand files and directories",
            "Use extensions correctly",
            "Organise a small project folder"
          ],
          "explanation": "A **file** stores data (text, image, code). A **folder (directory)** groups files. **Extensions** (`.py`, `.html`, `.json`) hint at content and tooling. Applications are programs made of files. A clean structure early (e.g., `project/`, `assets/`, `notes/`) saves hours later. When you push to GitHub in Month 3, folder structure matters for clarity.",
          "vocabulary": [
            "File",
            "Folder/Directory",
            "Extension",
            "Path",
            "Project structure"
          ],
          "examples": [
            "`notes.txt`, `app.py`, `index.html`.",
            "`project/src/`, `project/assets/`, `project/README.md`."
          ],
          "exercise": {
            "prompt": "Create a folder called `ai-tracker-notes` with three text files: `week1.txt`, `ideas.txt`, `questions.txt`.",
            "hint": "Use your file manager or terminal.",
            "solution": "Any folder with those three files satisfies the exercise."
          },
          "challenge": "Propose a folder layout for a future Python project with code, data, and docs.",
          "mistakes": [
            "Saving everything on the Desktop.",
            "Changing extensions to 'convert' files (it doesn't)."
          ],
          "quiz": [
            {
              "q": "A folder is used to…",
              "options": [
                "Run programs",
                "Group files",
                "Replace the OS",
                "Compile code"
              ],
              "answer": 1,
              "why": "Folders group and organise files."
            },
            {
              "q": "`.py` indicates…",
              "options": [
                "An image",
                "A Python file",
                "A website",
                "A database"
              ],
              "answer": 1,
              "why": "`.py` is the Python file extension."
            }
          ],
          "summary": "Files hold data; folders organise them; extensions signal type. Good structure early prevents pain later."
        }
      ],
      "weeklyQuiz": [
        {
          "q": "Computer science is mainly about…",
          "options": [
            "Typing",
            "Problem-solving with computation",
            "Hardware repair",
            "Graphic design"
          ],
          "answer": 1,
          "why": "CS centres on computational problem-solving."
        },
        {
          "q": "Which is hardware?",
          "options": [
            "Chrome",
            "RAM",
            "Python",
            "A website"
          ],
          "answer": 1,
          "why": "RAM is a physical component."
        },
        {
          "q": "Input → process → output describes…",
          "options": [
            "A file type",
            "A universal computation model",
            "A programming language",
            "An OS"
          ],
          "answer": 1,
          "why": "It models how computation works generally."
        },
        {
          "q": "The OS provides…",
          "options": [
            "Only games",
            "Services like files and memory management",
            "Only internet",
            "Only a screen"
          ],
          "answer": 1,
          "why": "The OS manages resources and services."
        },
        {
          "q": "A folder is for…",
          "options": [
            "Running code",
            "Grouping files",
            "Charging a battery",
            "Compiling"
          ],
          "answer": 1,
          "why": "Folders group files."
        }
      ],
      "reflectionQuestions": [
        "What is one thing about computers that finally makes sense?",
        "What still feels unclear?",
        "Which concept would you explain to a friend first?"
      ],
      "project": {
        "title": "Personal Technical Glossary (start)",
        "description": "Begin a glossary file with the terms from this week.",
        "milestone": "Glossary has ≥8 terms defined in your own words."
      },
      "completionCriteria": "All 5 lessons marked complete and weekly quiz ≥70%."
    },
    {
      "weekNumber": 2,
      "title": "How Computers Work",
      "objective": "Understand CPU, RAM, storage, binary, bits/bytes, and how programs execute.",
      "days": [
        {
          "day": 1,
          "title": "The CPU and Processing",
          "durationMinutes": 60,
          "why": "The CPU executes every instruction; understanding it explains performance and bottlenecks.",
          "objectives": [
            "Describe what a CPU does",
            "Explain clock speed at a high level",
            "Relate CPU to program speed"
          ],
          "explanation": "The **CPU (Central Processing Unit)** executes instructions: arithmetic, logic, and control flow. It fetches an instruction, decodes it, executes it, and writes a result — the **fetch–decode–execute** cycle. **Clock speed** (GHz) roughly indicates cycles per second, but real speed depends on cores, caches, and the work being done. Not all tasks are CPU-bound: some wait on disk or network (I/O-bound). Knowing which helps you optimise correctly.",
          "vocabulary": [
            "CPU",
            "Core",
            "Clock speed",
            "Cache",
            "Fetch–decode–execute"
          ],
          "examples": [
            "A 4-core CPU can work on multiple threads.",
            "A video export is CPU-heavy; a web request is often I/O-bound."
          ],
          "exercise": {
            "prompt": "List two CPU-heavy tasks and two I/O-bound tasks you do.",
            "hint": "CPU-heavy = computing; I/O-bound = waiting on data.",
            "solution": "CPU: image export, compiling. I/O: downloading files, loading a page."
          },
          "challenge": "Explain why adding more CPU cores doesn't always make a program faster.",
          "mistakes": [
            "Assuming GHz is the only speed metric.",
            "Optimising CPU when the real bottleneck is network."
          ],
          "quiz": [
            {
              "q": "CPU executes…",
              "options": [
                "Only graphics",
                "Instructions",
                "Only storage",
                "Only network"
              ],
              "answer": 1,
              "why": "The CPU runs instructions."
            },
            {
              "q": "An I/O-bound task mostly…",
              "options": [
                "Computes heavily",
                "Waits on input/output",
                "Uses only RAM",
                "Runs on GPU"
              ],
              "answer": 1,
              "why": "I/O-bound tasks spend time waiting on data transfer."
            }
          ],
          "summary": "CPU runs instructions via fetch–decode–execute; speed depends on more than clock rate; identify CPU- vs I/O-bound work."
        },
        {
          "day": 2,
          "title": "RAM and Storage",
          "durationMinutes": 60,
          "why": "Memory vs storage explains data loss, slowness, and how programs hold state.",
          "objectives": [
            "Distinguish RAM from storage",
            "Explain volatility",
            "Relate to program behaviour"
          ],
          "explanation": "**RAM** is fast, temporary working memory; it loses data when power is off (**volatile**). **Storage** (SSD/HDD) is slower, persistent (**non-volatile**). Programs load from storage into RAM to run. When RAM fills, systems slow or swap to disk. Saving a file writes from RAM to storage. This is why unsaved work disappears on a crash — it was only in RAM.",
          "vocabulary": [
            "RAM",
            "Storage",
            "Volatile",
            "Persistent",
            "Swap"
          ],
          "examples": [
            "Unsaved text lives in RAM; saving writes to disk.",
            "Too many browser tabs exhaust RAM."
          ],
          "exercise": {
            "prompt": "Explain why unsaved changes vanish after a power cut.",
            "hint": "Where were those changes stored?",
            "solution": "They were only in volatile RAM, not yet written to persistent storage."
          },
          "challenge": "Give an example where more RAM improves experience but more storage does not.",
          "mistakes": [
            "Confusing RAM with disk space.",
            "Thinking 'save' is automatic."
          ],
          "quiz": [
            {
              "q": "Which is volatile?",
              "options": [
                "SSD",
                "RAM",
                "HDD",
                "USB drive"
              ],
              "answer": 1,
              "why": "RAM loses data without power."
            },
            {
              "q": "Saving a file moves data…",
              "options": [
                "Storage → RAM",
                "RAM → storage",
                "CPU → GPU",
                "Nowhere"
              ],
              "answer": 1,
              "why": "Saving writes from working memory to persistent storage."
            }
          ],
          "summary": "RAM is fast and volatile; storage is persistent. Saving moves data from RAM to storage."
        },
        {
          "day": 3,
          "title": "Binary Numbers",
          "durationMinutes": 60,
          "why": "Computers use binary; understanding it demystifies data, bitwise ops, and encoding.",
          "objectives": [
            "Read small binary numbers",
            "Convert binary↔decimal",
            "Explain why binary is used"
          ],
          "explanation": "Computers use **binary** (base-2): only 0 and 1, because circuits have two reliable states (on/off). Each position is a power of 2. `1011` = 8+0+2+1 = 11. Counting works like decimal but with two digits. Everything — text, images, code — is ultimately binary at the hardware level.",
          "vocabulary": [
            "Binary",
            "Base-2",
            "Bit",
            "Powers of two"
          ],
          "examples": [
            "1010 = 10.",
            "11111111 = 255."
          ],
          "exercise": {
            "prompt": "Convert 1101 and 10010 to decimal.",
            "hint": "Use powers of 2 from the right.",
            "solution": "1101=13; 10010=18."
          },
          "challenge": "Write 20 in binary, then add 1 in binary.",
          "mistakes": [
            "Reading binary left-to-right as decimal.",
            "Forgetting positions are powers of 2."
          ],
          "quiz": [
            {
              "q": "Binary uses digits…",
              "options": [
                "0–9",
                "0 and 1",
                "0–7",
                "1–9"
              ],
              "answer": 1,
              "why": "Binary is base-2."
            },
            {
              "q": "1010 in decimal is…",
              "options": [
                "8",
                "10",
                "12",
                "16"
              ],
              "answer": 1,
              "why": "8+2=10."
            }
          ],
          "summary": "Binary is base-2 (0/1). Positions are powers of 2. Convert by summing set positions."
        },
        {
          "day": 4,
          "title": "Bits and Bytes",
          "durationMinutes": 60,
          "why": "Data size units and encoding explain storage, bandwidth, and text representation.",
          "objectives": [
            "Define bit and byte",
            "Order size units",
            "Explain character encoding basics"
          ],
          "explanation": "A **bit** is one binary digit; a **byte** is 8 bits. Units scale: KB, MB, GB, TB (commonly ×1000 or ×1024 depending on context). Text uses **encoding**: ASCII maps letters to numbers; UTF-8 handles most world scripts. An emoji can take multiple bytes. This matters when estimating data size and when debugging weird characters.",
          "vocabulary": [
            "Bit",
            "Byte",
            "KB/MB/GB",
            "ASCII",
            "UTF-8"
          ],
          "examples": [
            "'A' = 65 in ASCII, one byte.",
            "An emoji may be 4 bytes in UTF-8."
          ],
          "exercise": {
            "prompt": "Estimate bytes for 'Hello' in ASCII.",
            "hint": "5 letters, 1 byte each in ASCII.",
            "solution": "5 bytes (assuming ASCII)."
          },
          "challenge": "Explain why a file of emojis is larger than the same count of plain letters.",
          "mistakes": [
            "Mixing bits (b) and bytes (B).",
            "Assuming 1 character = 1 byte always."
          ],
          "quiz": [
            {
              "q": "1 byte =",
              "options": [
                "4 bits",
                "8 bits",
                "16 bits",
                "1 bit"
              ],
              "answer": 1,
              "why": "A byte is 8 bits."
            },
            {
              "q": "UTF-8 is…",
              "options": [
                "A file type",
                "A character encoding",
                "A CPU",
                "A network"
              ],
              "answer": 1,
              "why": "UTF-8 encodes characters as bytes."
            }
          ],
          "summary": "Bit = 0/1; byte = 8 bits. Encoding maps characters to bytes; UTF-8 covers most languages."
        },
        {
          "day": 5,
          "title": "How Programs Execute",
          "durationMinutes": 60,
          "why": "Knowing the run cycle helps you understand errors, performance, and deployment.",
          "objectives": [
            "Describe source → execution",
            "Distinguish interpreted vs compiled at a high level",
            "Trace a program's lifecycle"
          ],
          "explanation": "You write **source code**. Interpreted languages (like Python) are executed by an interpreter line by line; compiled languages (like C) are translated to machine code first. Many systems mix both (e.g., Python compiles to bytecode, then runs). At runtime, the OS loads the program, allocates memory, and the CPU executes instructions. Errors can occur at different stages: syntax (before running), runtime (during), and logic (wrong results).",
          "vocabulary": [
            "Source code",
            "Interpreter",
            "Compiler",
            "Runtime",
            "Syntax error"
          ],
          "examples": [
            "Python: `python app.py` → interpreter runs it.",
            "C: compiled to a binary, then run."
          ],
          "exercise": {
            "prompt": "Classify errors: (a) missing colon in Python, (b) dividing by zero at runtime, (c) wrong formula giving a bad result.",
            "hint": "Syntax vs runtime vs logic.",
            "solution": "(a) syntax, (b) runtime, (c) logic."
          },
          "challenge": "Explain why a syntax error stops a program before it starts.",
          "mistakes": [
            "Thinking all errors are the same.",
            "Confusing compile-time and runtime."
          ],
          "quiz": [
            {
              "q": "Python is typically…",
              "options": [
                "Compiled to native code first",
                "Run by an interpreter",
                "Not executable",
                "A database"
              ],
              "answer": 1,
              "why": "Python is generally executed by an interpreter."
            },
            {
              "q": "A logic error…",
              "options": [
                "Prevents running",
                "Crashes at runtime",
                "Produces wrong results",
                "Is a typo"
              ],
              "answer": 2,
              "why": "Logic errors run fine but give incorrect results."
            }
          ],
          "summary": "Source → interpreter/compiler → execution. Errors are syntax, runtime, or logic. Know which stage you're debugging."
        }
      ],
      "weeklyQuiz": [
        {
          "q": "CPU stands for…",
          "options": [
            "Central Print Unit",
            "Central Processing Unit",
            "Computer Personal Unit",
            "Control Program Utility"
          ],
          "answer": 1,
          "why": "CPU = Central Processing Unit."
        },
        {
          "q": "RAM is…",
          "options": [
            "Persistent",
            "Volatile working memory",
            "A file type",
            "A network"
          ],
          "answer": 1,
          "why": "RAM is volatile working memory."
        },
        {
          "q": "101 in binary equals…",
          "options": [
            "3",
            "5",
            "7",
            "9"
          ],
          "answer": 1,
          "why": "4+1=5."
        },
        {
          "q": "1 byte =",
          "options": [
            "4 bits",
            "8 bits",
            "2 bits",
            "16 bits"
          ],
          "answer": 1,
          "why": "8 bits per byte."
        },
        {
          "q": "A syntax error occurs…",
          "options": [
            "At runtime",
            "Before the program runs",
            "Only in Python",
            "Never"
          ],
          "answer": 1,
          "why": "Syntax errors are caught before execution."
        }
      ],
      "reflectionQuestions": [
        "Which hardware concept clicked for you?",
        "Where do you still mix up RAM and storage?",
        "What will you do differently when saving work?"
      ],
      "project": {
        "title": "How a Program Runs (diagram)",
        "description": "Create a simple diagram: source code → interpreter/compiler → CPU/memory → output.",
        "milestone": "Diagram exists and you can explain each arrow."
      },
      "completionCriteria": "All 5 lessons complete and weekly quiz ≥70%."
    },
    {
      "weekNumber": 3,
      "title": "Internet and Networking",
      "objective": "Understand what the internet is, IP addresses, DNS, HTTP/HTTPS, servers and clients.",
      "days": [
        {
          "day": 1,
          "title": "What the Internet Is",
          "durationMinutes": 60,
          "why": "Every app and AI automation talks over networks; you need the mental model.",
          "objectives": [
            "Define the internet",
            "Explain packets at a high level",
            "Distinguish internet vs web"
          ],
          "explanation": "The **internet** is a global network of networks that exchange data using shared protocols (chiefly TCP/IP). Data is split into **packets**, routed independently, and reassembled. The **web** is one service on top of the internet (pages via HTTP). Email, video calls, and APIs are other services. Understanding this separation prevents confusion: 'the internet is down' vs 'a website is down' are different problems.",
          "vocabulary": [
            "Internet",
            "Protocol",
            "Packet",
            "TCP/IP",
            "World Wide Web"
          ],
          "examples": [
            "Video call and web browsing both use the internet but different protocols.",
            "A site can be down while your connection is fine."
          ],
          "exercise": {
            "prompt": "List three services that use the internet but are not 'the web'.",
            "hint": "Think beyond browsers.",
            "solution": "Email, video calls, online games."
          },
          "challenge": "Explain to someone why 'the internet' and 'the web' aren't the same.",
          "mistakes": [
            "Treating web and internet as identical.",
            "Assuming a slow site means a slow connection."
          ],
          "quiz": [
            {
              "q": "The web is…",
              "options": [
                "The whole internet",
                "One service on the internet",
                "A protocol",
                "A router"
              ],
              "answer": 1,
              "why": "The web is one service among many."
            },
            {
              "q": "Data travels as…",
              "options": [
                "One big file",
                "Packets",
                "Only text",
                "Only images"
              ],
              "answer": 1,
              "why": "Data is split into packets."
            }
          ],
          "summary": "The internet is a network of networks; the web is one service. Data travels in packets via shared protocols."
        },
        {
          "day": 2,
          "title": "IP Addresses",
          "durationMinutes": 60,
          "why": "IPs identify devices; needed to reason about connections and APIs.",
          "objectives": [
            "Define an IP address",
            "Distinguish IPv4 and IPv6",
            "Explain public vs private IPs"
          ],
          "explanation": "An **IP address** identifies a device on a network. **IPv4** looks like `192.168.1.10`; **IPv6** is longer (hex). **Private** IPs (like `192.168.x.x`) are used inside local networks; **public** IPs are globally routable. Routers translate between them (NAT). When you call an API, your request goes from your public IP to the server's IP.",
          "vocabulary": [
            "IP address",
            "IPv4",
            "IPv6",
            "Private IP",
            "Public IP",
            "NAT"
          ],
          "examples": [
            "`127.0.0.1` is localhost.",
            "Home devices get private IPs from the router."
          ],
          "exercise": {
            "prompt": "Find your device's private IP (via system network settings).",
            "hint": "Look for an address like 192.168.x.x or 10.x.x.x.",
            "solution": "Any private-range address is correct."
          },
          "challenge": "Explain why two devices on different home networks can share the same private IP.",
          "mistakes": [
            "Confusing IP with domain names.",
            "Assuming private IPs are globally unique."
          ],
          "quiz": [
            {
              "q": "Which is a private IP?",
              "options": [
                "8.8.8.8",
                "192.168.1.5",
                "1.1.1.1",
                "172.217.0.1 (public-range)"
              ],
              "answer": 1,
              "why": "192.168.x.x is a private range."
            },
            {
              "q": "NAT helps…",
              "options": [
                "Encrypt traffic",
                "Translate private to public IPs",
                "Compile code",
                "Store files"
              ],
              "answer": 1,
              "why": "NAT maps private addresses to a public one."
            }
          ],
          "summary": "IPs identify devices. IPv4/IPv6 exist. Private IPs live in local networks; NAT bridges to public IPs."
        },
        {
          "day": 3,
          "title": "DNS (Domain Name System)",
          "durationMinutes": 60,
          "why": "DNS is how names become addresses — a common source of confusion and outages.",
          "objectives": [
            "Explain DNS's role",
            "Trace a lookup at a high level",
            "Recognise DNS issues"
          ],
          "explanation": "**DNS** translates human names (`example.com`) into IP addresses. A lookup goes through resolvers and caches. If DNS fails, sites become unreachable even if the server is fine. DNS records include A (IPv4), AAAA (IPv6), CNAME (alias), and MX (mail). When you deploy a site, configuring DNS is a required step.",
          "vocabulary": [
            "DNS",
            "Resolver",
            "A record",
            "CNAME",
            "Caching"
          ],
          "examples": [
            "Typing a domain triggers a DNS lookup before any page loads.",
            "DNS caching speeds repeat visits."
          ],
          "exercise": {
            "prompt": "Explain what happens if DNS returns the wrong IP.",
            "hint": "Where would your request go?",
            "solution": "Your request goes to the wrong server, so the site fails or shows wrong content."
          },
          "challenge": "Name one reason DNS caching can cause 'it works for me but not you'.",
          "mistakes": [
            "Blaming the server when DNS is broken.",
            "Forgetting DNS changes propagate slowly."
          ],
          "quiz": [
            {
              "q": "DNS converts…",
              "options": [
                "IPs to packets",
                "Names to IP addresses",
                "HTTP to HTTPS",
                "Files to bytes"
              ],
              "answer": 1,
              "why": "DNS resolves names to IPs."
            },
            {
              "q": "An A record maps to…",
              "options": [
                "IPv4 address",
                "Email server",
                "Alias",
                "Text"
              ],
              "answer": 0,
              "why": "A records map names to IPv4 addresses."
            }
          ],
          "summary": "DNS turns names into IPs via resolvers and caches. Misconfigured DNS looks like a dead server."
        },
        {
          "day": 4,
          "title": "HTTP and HTTPS",
          "durationMinutes": 60,
          "why": "APIs and web apps use HTTP; HTTPS is non-negotiable for security.",
          "objectives": [
            "Explain request/response",
            "List common methods",
            "Explain why HTTPS matters"
          ],
          "explanation": "**HTTP** is the protocol for web requests: a client sends a request (method + URL + headers + optional body) and a server returns a response (status + headers + body). Common methods: GET (read), POST (create), PUT/PATCH (update), DELETE. **HTTPS** is HTTP over TLS — encrypted, authenticated. Without HTTPS, traffic can be read or altered. Status codes: 2xx success, 3xx redirect, 4xx client error, 5xx server error.",
          "vocabulary": [
            "HTTP",
            "HTTPS",
            "Method",
            "Status code",
            "Headers",
            "TLS"
          ],
          "examples": [
            "GET /users → 200 OK with JSON.",
            "POST /login with credentials over HTTPS."
          ],
          "exercise": {
            "prompt": "Match: 200, 404, 500 to success / not found / server error.",
            "hint": "2xx success, 4xx client, 5xx server.",
            "solution": "200 success, 404 not found, 500 server error."
          },
          "challenge": "Explain why sending a password over HTTP is dangerous.",
          "mistakes": [
            "Using GET for sensitive data.",
            "Ignoring status codes and assuming success."
          ],
          "quiz": [
            {
              "q": "HTTPS adds…",
              "options": [
                "Speed only",
                "Encryption via TLS",
                "A database",
                "A language"
              ],
              "answer": 1,
              "why": "HTTPS = HTTP + TLS encryption."
            },
            {
              "q": "404 means…",
              "options": [
                "Success",
                "Not found",
                "Server error",
                "Redirect"
              ],
              "answer": 1,
              "why": "404 = resource not found."
            }
          ],
          "summary": "HTTP is request/response with methods and status codes. HTTPS encrypts via TLS. Always check status codes."
        },
        {
          "day": 5,
          "title": "Servers and Clients",
          "durationMinutes": 60,
          "why": "Client/server is the architecture behind every web app and AI API call.",
          "objectives": [
            "Define client and server",
            "Describe the request lifecycle",
            "Relate to building apps"
          ],
          "explanation": "A **client** requests; a **server** responds. Your browser is a client; a web server hosts files or logic. The lifecycle: client resolves DNS → opens connection → sends request → server processes → returns response → client renders. AI APIs follow this exactly: your app (client) sends a prompt; the provider's server returns a completion. Understanding this model is essential before Month 8.",
          "vocabulary": [
            "Client",
            "Server",
            "Request lifecycle",
            "API",
            "Endpoint"
          ],
          "examples": [
            "Browser ↔ website server.",
            "Your app ↔ OpenAI API server."
          ],
          "exercise": {
            "prompt": "List client and server roles in an AI chatbot.",
            "hint": "Who sends the prompt? Who runs the model?",
            "solution": "Client: user app sends prompt; server: provider runs model and returns reply."
          },
          "challenge": "Explain why the server must keep API keys secret.",
          "mistakes": [
            "Putting secrets in the client.",
            "Assuming client and server are always different machines (they can be the same)."
          ],
          "quiz": [
            {
              "q": "A server…",
              "options": [
                "Only renders UI",
                "Responds to requests",
                "Is always a phone",
                "Has no network"
              ],
              "answer": 1,
              "why": "Servers respond to client requests."
            },
            {
              "q": "API keys belong…",
              "options": [
                "In the client",
                "On the server",
                "In HTML",
                "In URLs"
              ],
              "answer": 1,
              "why": "Secrets stay server-side to avoid exposure."
            }
          ],
          "summary": "Clients request, servers respond. AI APIs use the same model. Keep secrets server-side."
        }
      ],
      "weeklyQuiz": [
        {
          "q": "The web is…",
          "options": [
            "The internet",
            "A service on the internet",
            "A protocol",
            "A server"
          ],
          "answer": 1,
          "why": "The web is one internet service."
        },
        {
          "q": "DNS converts…",
          "options": [
            "IPs to packets",
            "Names to IPs",
            "HTTP to TLS",
            "Files to bytes"
          ],
          "answer": 1,
          "why": "DNS resolves names to IPs."
        },
        {
          "q": "HTTPS provides…",
          "options": [
            "Speed",
            "Encryption via TLS",
            "Storage",
            "DNS"
          ],
          "answer": 1,
          "why": "HTTPS adds TLS encryption."
        },
        {
          "q": "404 means…",
          "options": [
            "OK",
            "Not found",
            "Server error",
            "Redirect"
          ],
          "answer": 1,
          "why": "404 = not found."
        },
        {
          "q": "API keys should live…",
          "options": [
            "Client",
            "Server",
            "HTML",
            "URL"
          ],
          "answer": 1,
          "why": "Keep secrets server-side."
        }
      ],
      "reflectionQuestions": [
        "Which networking idea was newest to you?",
        "How would you explain DNS to a friend?",
        "What security habit will you adopt?"
      ],
      "project": {
        "title": "How a Web Request Works (diagram)",
        "description": "Diagram: browser → DNS → server → response → render.",
        "milestone": "Diagram shows DNS, request, response, and rendering."
      },
      "completionCriteria": "All lessons complete; quiz ≥70%."
    },
    {
      "weekNumber": 4,
      "title": "Developer Environment",
      "objective": "Set up and understand a code editor, terminal, navigation, and first environment.",
      "days": [
        {
          "day": 1,
          "title": "Install and Understand a Code Editor",
          "durationMinutes": 60,
          "why": "Your editor is your main tool; understanding it boosts speed and reduces errors.",
          "objectives": [
            "Install VS Code (or similar)",
            "Understand editor vs terminal",
            "Customise basics"
          ],
          "explanation": "A **code editor** (e.g., VS Code) helps you write and navigate code with syntax highlighting, file trees, and extensions. It's not the same as a terminal (command line) — the editor edits files; the terminal runs commands. Install VS Code, open a folder, and explore the sidebar. Extensions (e.g., Python) add language support. Settings sync is optional; keep it simple first.",
          "vocabulary": [
            "Code editor",
            "Extension",
            "Syntax highlighting",
            "Workspace",
            "Terminal"
          ],
          "examples": [
            "VS Code, Sublime Text, Neovim.",
            "Python extension adds linting and run support."
          ],
          "exercise": {
            "prompt": "Install an editor, open a folder, and create `hello.txt`.",
            "hint": "Use File → Open Folder.",
            "solution": "A folder is open and hello.txt exists."
          },
          "challenge": "Install one relevant extension and note what it adds.",
          "mistakes": [
            "Confusing editor with terminal.",
            "Installing dozens of extensions at once."
          ],
          "quiz": [
            {
              "q": "A code editor is for…",
              "options": [
                "Running servers",
                "Editing code files",
                "Browsing the web",
                "Compiling C"
              ],
              "answer": 1,
              "why": "Editors edit code."
            },
            {
              "q": "Extensions…",
              "options": [
                "Replace the OS",
                "Add features to the editor",
                "Are hardware",
                "Are websites"
              ],
              "answer": 1,
              "why": "Extensions extend editor functionality."
            }
          ],
          "summary": "The editor edits; the terminal runs. Keep your setup minimal and purposeful."
        },
        {
          "day": 2,
          "title": "Terminal Basics",
          "durationMinutes": 60,
          "why": "The terminal is faster and scriptable; essential for Git, Python, and deployment.",
          "objectives": [
            "Open a terminal",
            "Run basic commands",
            "Understand the prompt"
          ],
          "explanation": "The **terminal** lets you run commands by typing. The **shell** interprets them (bash, zsh, PowerShell). The **prompt** shows your current directory and user. Basic commands: `pwd` (print directory), `ls`/`dir` (list), `cd` (change directory). Start slow: open the terminal, run `pwd`, then list files. The terminal is where you'll run Python, Git, and deploy apps.",
          "vocabulary": [
            "Terminal",
            "Shell",
            "Prompt",
            "Command",
            "Working directory"
          ],
          "examples": [
            "`pwd` shows where you are.",
            "`ls` lists files (macOS/Linux) or `dir` (Windows)."
          ],
          "exercise": {
            "prompt": "Open a terminal and run `pwd`, then list files.",
            "hint": "On Windows use `cd` and `dir`.",
            "solution": "You see a path and a file list."
          },
          "challenge": "Explain the difference between the editor and the terminal in one sentence.",
          "mistakes": [
            "Typing editor shortcuts into the terminal.",
            "Not knowing your current directory."
          ],
          "quiz": [
            {
              "q": "`pwd` shows…",
              "options": [
                "Files",
                "Current directory",
                "Network",
                "CPU"
              ],
              "answer": 1,
              "why": "pwd = print working directory."
            },
            {
              "q": "The shell…",
              "options": [
                "Edits images",
                "Interprets commands",
                "Is hardware",
                "Runs DNS"
              ],
              "answer": 1,
              "why": "The shell interprets terminal commands."
            }
          ],
          "summary": "The terminal runs commands via a shell. `pwd`, `ls`/`dir`, `cd` are the first tools."
        },
        {
          "day": 3,
          "title": "Command Line Navigation",
          "durationMinutes": 60,
          "why": "Navigating confidently prevents path errors that block everything else.",
          "objectives": [
            "Use `cd` with relative/absolute paths",
            "Go home and up directories",
            "Handle spaces in names"
          ],
          "explanation": "Paths can be **absolute** (from root, e.g., `/Users/me/project`) or **relative** (from current location, e.g., `../notes`). `cd folder` enters a folder; `cd ..` goes up; `cd ~` (or `cd`) goes home. Spaces need quotes: `cd \"My Folder\"`. Tab completion saves time. Practise moving between folders until it's automatic.",
          "vocabulary": [
            "Absolute path",
            "Relative path",
            "`..`",
            "`~`",
            "Tab completion"
          ],
          "examples": [
            "`cd ../assets` goes up then into assets.",
            "`cd ~/projects` goes home then into projects."
          ],
          "exercise": {
            "prompt": "Create a folder `demo` with a subfolder `sub`, then navigate into `sub` and back out.",
            "hint": "Use `mkdir`, `cd`, `cd ..`.",
            "solution": "You can move in and out without errors."
          },
          "challenge": "Navigate to a path containing a space using quotes.",
          "mistakes": [
            "Forgetting quotes around spaced names.",
            "Mixing absolute and relative paths."
          ],
          "quiz": [
            {
              "q": "`cd ..` moves…",
              "options": [
                "Into a folder",
                "Up one level",
                "Home",
                "To root"
              ],
              "answer": 1,
              "why": "`..` is the parent directory."
            },
            {
              "q": "Spaces in paths require…",
              "options": [
                "Nothing",
                "Quotes",
                "A slash",
                "A colon"
              ],
              "answer": 1,
              "why": "Quote paths with spaces."
            }
          ],
          "summary": "Absolute vs relative paths, `cd`, `..`, `~`, and quoting spaces are core navigation skills."
        },
        {
          "day": 4,
          "title": "Files and Directories (CLI)",
          "durationMinutes": 60,
          "why": "Creating and managing files via CLI is faster and scriptable.",
          "objectives": [
            "Create/remove files and folders",
            "Move and copy",
            "Be careful with deletion"
          ],
          "explanation": "Useful commands: `mkdir` (make folder), `touch` (create file, macOS/Linux), `rm` (remove file), `mv` (move/rename), `cp` (copy). On Windows PowerShell: `New-Item`, `Remove-Item`, `Move-Item`, `Copy-Item`. Deletion is permanent in the terminal — no recycle bin. Always check with `ls`/`dir` before deleting. Mastering these reduces dependence on the GUI.",
          "vocabulary": [
            "mkdir",
            "rm",
            "mv",
            "cp",
            "Permanent deletion"
          ],
          "examples": [
            "`mkdir notes && touch notes/a.txt`.",
            "`mv a.txt b.txt` renames."
          ],
          "exercise": {
            "prompt": "Create `notes/`, add two files, rename one, then delete it.",
            "hint": "Use mkdir, touch, mv, rm.",
            "solution": "Files created, renamed, and one removed."
          },
          "challenge": "Explain why `rm` deserves caution.",
          "mistakes": [
            "Running `rm` without checking the path.",
            "Assuming deleted files go to trash."
          ],
          "quiz": [
            {
              "q": "`mkdir`…",
              "options": [
                "Deletes",
                "Creates a folder",
                "Moves",
                "Copies"
              ],
              "answer": 1,
              "why": "mkdir makes directories."
            },
            {
              "q": "Terminal deletion is…",
              "options": [
                "Recoverable",
                "Permanent",
                "Slow",
                "Impossible"
              ],
              "answer": 1,
              "why": "CLI deletion is permanent."
            }
          ],
          "summary": "CLI file ops are powerful and permanent. Check paths; deletion doesn't use the trash."
        },
        {
          "day": 5,
          "title": "Your First Programming Environment",
          "durationMinutes": 60,
          "why": "A working environment lets you run code and see results — the foundation of learning.",
          "objectives": [
            "Install Python",
            "Verify the install",
            "Run a first script"
          ],
          "explanation": "Install **Python** from python.org (or use a package manager). Verify with `python --version` (or `python3 --version`). Create `hello.py` containing `print(\"Hello, world!\")` and run `python hello.py`. If it prints, your environment works. This loop — write, run, read output — is how you'll learn for the next year.",
          "vocabulary": [
            "Python",
            "Interpreter",
            "Script",
            "`print()`",
            "Run loop"
          ],
          "examples": [
            "`python3 hello.py` → Hello, world!",
            "Version output like `Python 3.12.x`."
          ],
          "exercise": {
            "prompt": "Install Python, verify the version, and run a hello script.",
            "hint": "Use the official installer.",
            "solution": "Version prints and hello script runs."
          },
          "challenge": "Change the message and re-run; confirm the output updates.",
          "mistakes": [
            "Installing but not adding to PATH.",
            "Running `python` when only `python3` exists."
          ],
          "quiz": [
            {
              "q": "To run a script…",
              "options": [
                "Open it in a browser",
                "Use the Python interpreter",
                "Print it",
                "Email it"
              ],
              "answer": 1,
              "why": "The interpreter runs Python scripts."
            },
            {
              "q": "`print()`…",
              "options": [
                "Reads files",
                "Outputs text",
                "Deletes files",
                "Starts a server"
              ],
              "answer": 1,
              "why": "print outputs to the console."
            }
          ],
          "summary": "Install Python, verify version, run hello.py. The write→run→read loop is your core learning cycle."
        }
      ],
      "weeklyQuiz": [
        {
          "q": "An editor is for…",
          "options": [
            "Running servers",
            "Editing code",
            "Browsing",
            "Compiling"
          ],
          "answer": 1,
          "why": "Editors edit code."
        },
        {
          "q": "`pwd` shows…",
          "options": [
            "Files",
            "Current directory",
            "Network",
            "CPU"
          ],
          "answer": 1,
          "why": "pwd = print working directory."
        },
        {
          "q": "`cd ..`…",
          "options": [
            "Enters a folder",
            "Goes up one level",
            "Deletes",
            "Copies"
          ],
          "answer": 1,
          "why": ".. is parent."
        },
        {
          "q": "`rm` is…",
          "options": [
            "Reversible",
            "Permanent deletion",
            "Copy",
            "Move"
          ],
          "answer": 1,
          "why": "CLI rm is permanent."
        },
        {
          "q": "`python --version`…",
          "options": [
            "Installs Python",
            "Shows version",
            "Runs a script",
            "Deletes Python"
          ],
          "answer": 1,
          "why": "It prints the installed version."
        }
      ],
      "reflectionQuestions": [
        "Which terminal command felt most useful?",
        "What did you install and why?",
        "What will you practise tomorrow?"
      ],
      "project": {
        "title": "Month 1 Project: Glossary + Web Request Diagram",
        "description": "Finish your technical glossary (≥15 terms) and a diagram of how a web request works.",
        "milestone": "Glossary complete; diagram shows DNS, request, response."
      },
      "completionCriteria": "All lessons complete; quiz ≥70%; project artefacts exist."
    }
  ]
});
