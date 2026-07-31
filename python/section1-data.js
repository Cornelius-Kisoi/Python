const section1Data = [
{
    id: "lesson-1",
    number: 1,
    title: "What is Python?",
    category: "fundamentals",
    definition: "Python is a high-level, interpreted programming language created by Guido van Rossum and first released in 1991. It emphasizes code readability and simplicity, using significant whitespace indentation to structure code blocks rather than curly braces or keywords. Python's design philosophy, captured in the Zen of Python, prioritizes readability, simplicity, and explicitness, making it an excellent choice for beginners and experts alike. Python is dynamically typed and garbage-collected, supporting multiple programming paradigms including procedural, object-oriented, and functional programming styles.",
    whyInterviewersAsk: "Interviewers ask about Python's nature to assess your foundational understanding of the language. They want to confirm you comprehend what makes Python distinct from other languages, including its interpreted execution model, dynamic typing system, and design philosophy. This question often serves as an icebreaker that reveals how deeply you understand the tools you use daily.",
    keyPoints: [
      "Python is a high-level, interpreted programming language created by Guido van Rossum in 1991",
      "Emphasizes code readability through significant whitespace and clean syntax",
      "Dynamically typed with automatic garbage collection for memory management",
      "Supports multiple programming paradigms: procedural, object-oriented, and functional",
      "Cross-platform compatibility across Windows, macOS, Linux, and more",
      "Extensive standard library often called 'batteries included' philosophy",
      "Open-source with a large, active community driving continuous improvement"
    ],
    deepExplanation: "Python operates as an interpreted language, meaning source code is executed line-by-line by the Python interpreter without a separate compilation step. When you run a Python program, the interpreter first compiles the source code into bytecode, a low-level platform-independent representation stored in .pyc files. This bytecode is then executed by the Python Virtual Machine (PVM), which is the runtime engine that actually runs the program. This two-step process combines the portability of compiled languages with the flexibility of interpreted ones. The CPython implementation, written in C, is the reference implementation and most widely used. Other implementations like PyPy (with JIT compilation), Jython (Java integration), and IronPython (.NET integration) offer different tradeoffs. Python's dynamic nature means type checking occurs at runtime rather than compile time, offering flexibility but requiring careful testing to catch type-related errors. Memory management is handled through reference counting and a cyclic garbage collector that detects and collects circular references, freeing developers from manual memory management concerns.",
    syntax: "print(\"Hello, World!\")",
    practicalExamples: [
      {
        title: "Basic Hello World",
        explanation: "The simplest Python program demonstrating the print function and Python's straightforward syntax.",
        code: "print(\"Hello, World!\")\nprint(\"Welcome to Python!\")"
      },
      {
        title: "Interactive Input and Output",
        explanation: "A simple interactive program that takes user input and displays a personalized greeting.",
        code: "name = input(\"Enter your name: \")\nprint(f\"Hello, {name}! Python is great!\")"
      },
      {
        title: "Demonstrating Python's Versatility",
        explanation: "Showcases multiple Python features: list comprehensions, functions, and built-in functions working together.",
        code: "def analyze_numbers(numbers):\n    return {\n        \"sum\": sum(numbers),\n        \"average\": sum(numbers) / len(numbers),\n        \"max\": max(numbers),\n        \"min\": min(numbers),\n        \"squared\": [x**2 for x in numbers]\n    }\n\nresult = analyze_numbers([1, 2, 3, 4, 5])\nfor key, value in result.items():\n    print(f\"{key}: {value}\")"
      }
    ],
    output: "Hello, World!\nWelcome to Python!",
    visualDiagram: [
      "Source Code (.py file)",
      "  |",
      "  v",
      "Python Interpreter (CPython)",
      "  |",
      "  v",
      "Bytecode Compilation (.pyc)",
      "  |",
      "  v",
      "Python Virtual Machine (PVM)",
      "  |",
      "  v",
      "Output / Execution Result"
    ],
    realProjectExample: "Python powers Instagram's backend, handling billions of daily requests. The entire Instagram server-side codebase runs on Django, a Python web framework. Python's simplicity allows Instagram's engineering team to rapidly develop and deploy features while maintaining readability across a massive codebase. The language's extensive library ecosystem enables integration with databases, caching systems, and message queues essential for social media platforms.",
    interviewAnswer: {
      short: "Python is a high-level, interpreted, dynamically-typed programming language known for its readability, simplicity, and extensive standard library, created by Guido van Rossum in 1991.",
      detailed: "Python is a high-level, interpreted programming language that prioritizes code readability through significant whitespace indentation and clean syntax. It is dynamically typed, meaning variable types are determined at runtime, and features automatic garbage collection for memory management. Python supports multiple programming paradigms including procedural, object-oriented, and functional programming, making it versatile for various applications from web development to data science."
    },
    commonMistakes: [
      "Confusing Python's interpreted nature — thinking .pyc files are source code rather than compiled bytecode",
      "Believing Python is 'slow' without understanding that CPython prioritizes developer productivity over raw execution speed",
      "Assuming all Python implementations (CPython, PyPy, Jython) behave identically in performance characteristics",
      "Not understanding that Python's dynamic typing means type errors only appear at runtime"
    ],
    bestPractices: [
      "Follow PEP 8 style guide for consistent, readable code across projects",
      "Use virtual environments to isolate project dependencies",
      "Leverage Python's standard library before reaching for third-party packages",
      "Write explicit, readable code over clever or terse solutions"
    ],
    performanceTips: [
      "Use PyPy for CPU-bound long-running applications to benefit from JIT compilation",
      "Leverage built-in functions and standard library implementations which are optimized in C",
      "Profile before optimizing — use timeit or cProfile to identify actual bottlenecks"
    ],
    versionCompatibility: "Python 2 was officially sunset on January 1, 2020. All modern development should use Python 3.x (currently 3.12+). Key differences include print as a function, integer division behavior, and Unicode string handling.",
    relatedLessons: ["lesson-2", "lesson-5"],
    practiceQuestions: [
      {
        question: "What does it mean that Python is an interpreted language?",
        answer: "Python source code is executed line-by-line by the Python interpreter without a separate compilation step. The interpreter compiles source to bytecode internally, then the Python Virtual Machine executes that bytecode at runtime."
      },
      {
        question: "Who created Python and when?",
        answer: "Guido van Rossum created Python and first released it in 1991. He served as Python's Benevolent Dictator For Life (BDFL) until stepping down in 2018."
      },
      {
        question: "What is CPython and how does it differ from other Python implementations?",
        answer: "CPython is the reference implementation of Python, written in C. It compiles Python source code to bytecode and executes it via the Python Virtual Machine. Other implementations include PyPy (with JIT compilation), Jython (Java integration), and IronPython (.NET integration)."
      },
      {
        question: "What does 'batteries included' mean in the context of Python?",
        answer: "It refers to Python's philosophy of having a comprehensive standard library that provides modules and packages for common tasks like file I/O, networking, data serialization, and web services, reducing the need for external dependencies."
      },
      {
        question: "What programming paradigms does Python support?",
        answer: "Python supports multiple paradigms including procedural (sequential statements and function calls), object-oriented (classes, inheritance, polymorphism), and functional (lambda functions, map, filter, reduce, list comprehensions) programming styles."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Print Your Bio",
        description: "Write a Python program that prints your name, age, and favorite programming language using three separate print statements.",
        solution: "print(\"Name: John Doe\")\nprint(\"Age: 25\")\nprint(\"Favorite Language: Python\")"
      },
      {
        difficulty: "easy",
        title: "Simple Calculator",
        description: "Write a Python program that takes two numbers as input and prints their sum, difference, product, and quotient.",
        solution: "a = float(input(\"Enter first number: \"))\nb = float(input(\"Enter second number: \"))\nprint(f\"Sum: {a + b}\")\nprint(f\"Difference: {a - b}\")\nprint(f\"Product: {a * b}\")\nprint(f\"Quotient: {a / b}\")"
      },
      {
        difficulty: "medium",
        title: "Even Number Filter",
        description: "Write a Python function that takes a list of numbers and returns a new list containing only the even numbers, using a list comprehension.",
        solution: "def filter_even(numbers):\n    return [n for n in numbers if n % 2 == 0]\n\nresult = filter_even([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])\nprint(result)"
      }
    ],
    summary: "Python is a high-level, interpreted programming language emphasizing readability and simplicity. Created in 1991 by Guido van Rossum, it supports multiple programming paradigms and features automatic memory management, dynamic typing, and an extensive standard library.",
    keyTakeaways: [
      "Python is interpreted, dynamically typed, and garbage-collected",
      "Emphasizes code readability with significant whitespace indentation",
      "Supports procedural, object-oriented, and functional programming",
      "Cross-platform with 'batteries included' standard library",
      "CPython is the reference implementation, others offer different tradeoffs",
      "Python 2 is deprecated; always use Python 3 for new projects"
    ],
    playgroundCode: "# Python Playground - Explore the Basics\nprint(\"Welcome to Python!\")\n\n# Try these experiments:\nname = input(\"What is your name? \")\nprint(f\"Hello, {name}!\")\n\n# Check Python version\nimport sys\nprint(f\"Python version: {sys.version}\")\n\n# List all Python keywords\nimport keyword\nprint(\"Python keywords:\", keyword.kwlist)"
  },
  {
    id: "lesson-2",
    number: 2,
    title: "Features of Python",
    category: "fundamentals",
    definition: "Python offers a rich collection of features that make it one of the most popular programming languages globally. Its simple, easy-to-learn syntax emphasizes readability and reduces the cost of program maintenance. Python is dynamically typed, meaning you don't need to declare variable types explicitly, and it includes automatic memory management through garbage collection. The language is extensible, allowing integration with C/C++ code for performance-critical operations, and it boasts an extensive standard library that handles everything from file I/O to web services. Python's interpreted nature enables rapid prototyping and interactive development through REPL environments.",
    whyInterviewersAsk: "This question tests your awareness of Python's strengths and appropriate use cases. Interviewers want to see that you understand why Python is chosen over alternatives like Java, C++, or JavaScript for specific scenarios. Your answer reveals whether you truly understand the language's value proposition or just use it as a tool without deeper appreciation.",
    keyPoints: [
      "Simple, readable syntax with significant whitespace reducing visual clutter and enforcing consistency",
      "Dynamically typed with duck typing philosophy",
      "Automatic memory management through reference counting and cyclic garbage collection",
      "Extensive standard library with modules for file handling, networking, data processing, and more",
      "Cross-platform compatibility allowing code to run unchanged on major operating systems",
      "Extensible architecture enabling C/C++ integration for performance-critical code sections",
      "Large ecosystem of third-party packages via PyPI with over 400,000 packages"
    ],
    deepExplanation: "Python's feature set is deeply rooted in its design philosophy outlined in PEP 20, the Zen of Python. The language's simplicity stems from its use of indentation for block structure, eliminating the need for braces or begin/end keywords while enforcing consistent formatting across codebases. Dynamic typing in Python works through name binding — variables are references to objects, not typed containers. When you assign a value to a variable, Python creates an object and binds the name to it. The type belongs to the object, not the variable, allowing names to reference objects of different types at different times. Python's memory management employs a hybrid approach: reference counting tracks object references and immediately deallocates objects when count reaches zero, while a generational garbage collector handles circular references that reference counting cannot resolve. The interpreter divides memory into generations (0, 1, 2) and collects younger generations more frequently for efficiency. The GIL (Global Interpreter Lock) is another fundamental feature — it ensures only one thread executes Python bytecode at a time, simplifying memory management for CPython but limiting CPU-bound multi-threading performance. Python's extensibility via C extensions (using the Python/C API or tools like Cython) allows developers to write performance-critical code in C while maintaining Python's simplicity for higher-level logic.",
    syntax: "# Python's clean, readable syntax\ndef greet(name):\n    return f\"Hello, {name}!\"\n\nprint(greet(\"Python\"))",
    practicalExamples: [
      {
        title: "Dynamic Typing in Action",
        explanation: "Demonstrates how variables can hold different types without explicit declarations, showcasing Python's dynamic nature.",
        code: "value = 42\nprint(f\"Type: {type(value).__name__}, Value: {value}\")\n\nvalue = \"forty-two\"\nprint(f\"Type: {type(value).__name__}, Value: {value}\")\n\nvalue = [42, \"forty-two\"]\nprint(f\"Type: {type(value).__name__}, Value: {value}\")"
      },
      {
        title: "Leveraging the Standard Library",
        explanation: "Shows how Python's built-in modules handle common tasks without external dependencies.",
        code: "import datetime\nimport json\nimport os\n\nnow = datetime.datetime.now()\nprint(f\"Current time: {now}\")\n\ndata = {\"name\": \"Python\", \"year\": 1991}\njson_str = json.dumps(data, indent=2)\nprint(f\"JSON output:\\n{json_str}\")\n\nprint(f\"Current directory: {os.getcwd()}\")"
      },
      {
        title: "C Extensibility and Duck Typing",
        explanation: "Demonstrates duck typing with a custom class and shows how Python's features enable flexible, polymorphic code.",
        code: "class Duck:\n    def speak(self):\n        return \"Quack!\"\n\nclass Dog:\n    def speak(self):\n        return \"Woof!\"\n\ndef make_it_speak(animal):\n    return animal.speak()\n\nprint(make_it_speak(Duck()))\nprint(make_it_speak(Dog()))\n\nsquares = [x**2 for x in range(10)]\nprint(f\"Squares: {squares}\")"
      }
    ],
    output: "Type: int, Value: 42\nType: str, Value: forty-two\nType: list, Value: [42, 'forty-two']",
    visualDiagram: [
      "Python Source Code",
      "  |",
      "  v",
      "Dynamic Typing: Variables bind to objects at runtime",
      "  |",
      "  v",
      "Memory Management: Reference counting + GC",
      "  |",
      "  v",
      "GIL (Global Interpreter Lock): Thread safety",
      "  |",
      "  v",
      "Standard Library: Batteries included",
      "  |",
      "  v",
      "C Extensions: Performance when needed"
    ],
    realProjectExample: "Dropbox uses Python extensively across its desktop client and backend services. Python's cross-platform compatibility allows Dropbox to maintain a single codebase for Windows, macOS, and Linux clients. The company leverages Python's extensibility by using C extensions for file synchronization algorithms that require maximum performance, while Python handles higher-level application logic, user interface components, and API integrations.",
    interviewAnswer: {
      short: "Python features include dynamic typing, automatic memory management, an extensive standard library, cross-platform compatibility, C extensibility, and clean syntax with significant whitespace.",
      detailed: "Python's key features include its simple, readable syntax with indentation-based block structure, dynamic typing and duck typing that enable flexible code, and automatic memory management through reference counting and garbage collection. The extensive standard library provides modules for virtually all common programming tasks. Python is cross-platform, extensible with C/C++, and features a Global Interpreter Lock that simplifies thread safety while limiting CPU-bound multi-threading."
    },
    commonMistakes: [
      "Confusing dynamic typing with weak typing — Python is strongly typed (no implicit type coercion between incompatible types)",
      "Assuming Python's GIL makes it unsuitable for all concurrent programming (I/O-bound tasks benefit from threading)",
      "Thinking Python's simplicity means it can't handle complex or performance-critical applications",
      "Believing Python's duck typing is the same as dynamic typing — duck typing is behavioral, dynamic typing is about type resolution timing"
    ],
    bestPractices: [
      "Use type hints (Python 3.5+) to get benefits of static typing without losing dynamic flexibility",
      "Leverage list comprehensions and generator expressions for concise, readable data processing",
      "Use context managers (with statements) for proper resource management",
      "Write modular code using functions and classes that leverage Python's duck typing for flexibility"
    ],
    performanceTips: [
      "Use built-in functions and library modules which are implemented in C and highly optimized",
      "Consider PyPy's JIT compiler for long-running CPU-bound applications",
      "Profile with cProfile before optimizing — Python's readability makes optimization tempting but often unnecessary"
    ],
    versionCompatibility: "F-strings (formatting) were introduced in Python 3.6. Type hints improved significantly in Python 3.5 with PEP 484 and continue evolving. The walrus operator (:=) was added in Python 3.8. Match statements (pattern matching) arrived in Python 3.10.",
    relatedLessons: ["lesson-1", "lesson-7"],
    practiceQuestions: [
      {
        question: "What is the Global Interpreter Lock (GIL) in Python?",
        answer: "The GIL is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecode simultaneously. It simplifies CPython's memory management but limits CPU-bound multi-threading performance."
      },
      {
        question: "What is duck typing in Python?",
        answer: "Duck typing is a programming concept where an object's suitability is determined by the presence of certain methods and properties, rather than its actual type. The name comes from 'if it walks like a duck and quacks like a duck, it's a duck'."
      },
      {
        question: "How does Python's memory management work?",
        answer: "Python uses reference counting (immediate deallocation when count reaches zero) and a generational garbage collector that detects and collects circular references. Objects are allocated from the heap with pooled memory for small objects."
      },
      {
        question: "What is the difference between dynamically typed and statically typed languages?",
        answer: "In dynamically typed languages like Python, type checking occurs at runtime and variables can hold any type. In statically typed languages like Java, type checking occurs at compile time and variables must be declared with a specific type."
      },
      {
        question: "What does 'Python is extensible' mean?",
        answer: "Python can be extended with code written in C or C++ for performance-critical operations. The Python/C API allows developers to create extension modules that run at native speed while being callable from Python code."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Type Logger",
        description: "Write a function that takes any value and returns a string describing its type and value.",
        solution: "def describe(value):\n    return f\"Type: {type(value).__name__}, Value: {value}\"\n\nprint(describe(42))\nprint(describe(\"hello\"))\nprint(describe([1, 2, 3]))"
      },
      {
        difficulty: "easy",
        title: "Standard Library Explorer",
        description: "Use Python's standard library to print current date, a random number between 1 and 100, and the square root of 144.",
        solution: "import datetime\nimport random\nimport math\n\nprint(f\"Date: {datetime.datetime.now()}\")\nprint(f\"Random: {random.randint(1, 100)}\")\nprint(f\"Square root: {math.sqrt(144)}\")"
      },
      {
        difficulty: "medium",
        title: "Duck Typing Animal Sounds",
        description: "Create an animal_sound function that accepts any object with a 'sound' method (duck typing). Create three different classes with a sound method.",
        solution: "def animal_sound(animal):\n    return animal.sound()\n\nclass Cat:\n    def sound(self):\n        return \"Meow\"\n\nclass Cow:\n    def sound(self):\n        return \"Moo\"\n\nclass Car:\n    def sound(self):\n        return \"Vroom\"\n\nfor animal in [Cat(), Cow(), Car()]:\n    print(animal_sound(animal))"
      }
    ],
    summary: "Python's feature set combines simplicity, dynamic typing, automatic memory management, and extensive standard libraries. Its extensibility with C and cross-platform support make it versatile for applications from scripting to large-scale systems.",
    keyTakeaways: [
      "Python is dynamically typed but strongly typed — no implicit coercion between incompatible types",
      "The GIL limits CPU-bound threading but I/O-bound tasks benefit from threading",
      "Reference counting plus generational GC handles memory automatically",
      "Duck typing enables flexible, polymorphic code without inheritance hierarchies",
      "C extensions allow performance-critical code while maintaining Python simplicity",
      "The standard library covers file I/O, networking, data formats, web services, and more"
    ],
    playgroundCode: "# Python Features Playground\nimport math\nimport random\nimport datetime\n\nx = 10\nprint(f\"x is {type(x).__name__}: {x}\")\nx = \"now a string\"\nprint(f\"x is {type(x).__name__}: {x}\")\n\nprint(f\"Pi: {math.pi}\")\nprint(f\"Random 1-10: {random.randint(1, 10)}\")\nprint(f\"Now: {datetime.datetime.now()}\")\n\ndef process(item):\n    return item.duck_method()\n\nclass Thing1:\n    def duck_method(self):\n        return \"Thing1\"\n\nclass Thing2:\n    def duck_method(self):\n        return \"Thing2\"\n\nprint(process(Thing1()))\nprint(process(Thing2()))"
  },
  {
    id: "lesson-3",
    number: 3,
    title: "Python Applications",
    category: "fundamentals",
    definition: "Python's versatility has made it one of the most widely-used programming languages across virtually every domain of software development. In web development, frameworks like Django, Flask, and FastAPI power everything from content management systems to high-performance APIs. Data science and machine learning represent Python's most explosive growth area, with libraries like NumPy, pandas, scikit-learn, TensorFlow, and PyTorch forming the backbone of modern AI and analytics workflows. Python dominates scientific computing, quantitative finance, and academic research due to its readability and the powerful SciPy ecosystem. Automation and scripting remain Python's original strengths, with system administrators and DevOps engineers using it for configuration management, infrastructure automation, and task scheduling.",
    whyInterviewersAsk: "Interviewers ask about Python applications to gauge your awareness of the language's ecosystem and whether you understand context-appropriate tool selection. Your answer reveals your breadth of experience and ability to match technologies to problems. It also indicates whether you stay current with industry trends and can articulate why Python is chosen for specific domains over alternatives.",
    keyPoints: [
      "Web development through Django, Flask, and FastAPI frameworks serving millions of users",
      "Data science and machine learning with pandas, NumPy, scikit-learn, TensorFlow, PyTorch",
      "Automation and scripting for system administration, DevOps, and CI/CD pipelines",
      "Scientific computing and academic research using SciPy ecosystem and Jupyter notebooks",
      "Desktop GUI applications via Tkinter, PyQt, and Kivy frameworks",
      "Game development with Pygame and Panda3D for 2D and 3D games",
      "Embedded systems and IoT using MicroPython and CircuitPython on microcontrollers"
    ],
    deepExplanation: "Python's dominance across multiple domains stems from a combination of technical and ecosystem factors. In data science, Python succeeded where R and MATLAB dominated because of its general-purpose nature — data scientists can build models and deploy them as production services using the same language. NumPy provides multidimensional array objects and linear algebra operations implemented in C, achieving near-C performance. pandas builds on NumPy to provide DataFrame objects enabling intuitive data manipulation with SQL-like operations. The machine learning ecosystem is anchored by scikit-learn for classical algorithms, TensorFlow and PyTorch for deep learning, each leveraging Python's C extension capabilities for GPU-accelerated computation. In web development, Python frameworks follow different philosophies: Django provides a batteries-included approach with ORM, admin panel, and authentication built-in, while Flask offers minimalism and flexibility. FastAPI combines modern Python features like type hints and async/await for high-performance APIs with automatic OpenAPI documentation. Python's automation capabilities are enhanced by its rich standard library modules (os, shutil, subprocess, sys) and third-party tools like Fabric, Ansible, and Invoke for remote task execution and configuration management. The language's readability makes scripts self-documenting, and its cross-platform nature ensures automation works across diverse environments. Python's dominance in education also creates a virtuous cycle: students learn Python in school and continue using it professionally.",
    syntax: "# Common Python application patterns\nimport numpy as np\nimport pandas as pd\nfrom flask import Flask\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return {\"message\": \"Python web application\"}",
    practicalExamples: [
      {
        title: "Web API with Flask",
        explanation: "A minimal Flask web application demonstrating how Python powers backend services.",
        code: "from flask import Flask, jsonify\n\napp = Flask(__name__)\n\n@app.route(\"/api/greet/<name>\")\ndef greet(name):\n    return jsonify({\"message\": f\"Hello, {name}!\"})\n\nif __name__ == \"__main__\":\n    app.run(debug=True)"
      },
      {
        title: "Data Analysis with pandas",
        explanation: "Shows Python's data science capabilities by analyzing a simple dataset.",
        code: "import pandas as pd\n\ndata = {\n    \"name\": [\"Alice\", \"Bob\", \"Charlie\"],\n    \"score\": [85, 92, 78],\n    \"passed\": [True, True, False]\n}\ndf = pd.DataFrame(data)\nprint(df)\nprint(f\"\\nAverage score: {df['score'].mean()}\")\nprint(f\"Pass rate: {df['passed'].mean() * 100:.0f}%\")"
      },
      {
        title: "Automation Script",
        explanation: "A practical automation script for organizing files by extension.",
        code: "import os\nimport shutil\nfrom pathlib import Path\n\ndef organize_directory(directory):\n    path = Path(directory)\n    for item in path.iterdir():\n        if item.is_file():\n            ext = item.suffix[1:] or \"no_extension\"\n            target_dir = path / ext\n            target_dir.mkdir(exist_ok=True)\n            shutil.move(str(item), str(target_dir / item.name))\n            print(f\"Moved {item.name} to {ext}/\")\n\norganize_directory(\"./downloads\")"
      }
    ],
    output: "   name  score  passed\n0    Alice     85    True\n1      Bob     92    True\n2  Charlie     78   False\n\nAverage score: 85.0\nPass rate: 67%",
    visualDiagram: [
      "Python Applications Ecosystem",
      "  |",
      "  +-- Web Development: Django, Flask, FastAPI",
      "  +-- Data Science: NumPy, pandas, SciPy",
      "  +-- Machine Learning: TensorFlow, PyTorch, sklearn",
      "  +-- Automation: Fabric, Ansible, Custom Scripts",
      "  +-- Desktop Apps: Tkinter, PyQt, Kivy",
      "  +-- Game Dev: Pygame, Panda3D",
      "  +-- Embedded: MicroPython, CircuitPython"
    ],
    realProjectExample: "Spotify uses Python extensively for backend services and data analysis. Their music recommendation system relies on Python-based machine learning pipelines processing billions of data points daily. Spotify's backend uses Python's asyncio for handling millions of concurrent connections, while data scientists use pandas and scikit-learn to build and test recommendation algorithms before production deployment, all within a unified Python ecosystem.",
    interviewAnswer: {
      short: "Python is used in web development, data science, machine learning, automation, scientific computing, desktop applications, game development, and embedded systems.",
      detailed: "Python dominates web development through Django, Flask, and FastAPI; data science and machine learning through NumPy, pandas, TensorFlow, and PyTorch; and automation through its excellent standard library and tools like Ansible. It's also widely used in scientific computing, quantitative finance, cybersecurity, desktop applications, game development, and embedded systems via MicroPython."
    },
    commonMistakes: [
      "Using Python for CPU-bound mobile apps where native development would perform better",
      "Choosing Python for real-time systems with strict latency requirements (milliseconds)",
      "Assuming Python's ML libraries are equally performant — TensorFlow and PyTorch handle different use cases optimally",
      "Using Python for system-level programming where memory control is critical (use C or Rust)"
    ],
    bestPractices: [
      "Match the framework to the project — Django for large apps, Flask for microservices, FastAPI for high-performance APIs",
      "Use virtual environments to separate dependencies across different application types",
      "Follow domain-specific best practices (PEP 8 for general code, specific patterns for web, data science, etc.)",
      "Consider deployment requirements early — Python apps need compatible runtime environments"
    ],
    performanceTips: [
      "Use caching (Redis, Memcached) extensively in Python web applications to reduce computation",
      "Batch database queries using ORM select_related/prefetch_related in Django to reduce N+1 queries",
      "Consider async frameworks (FastAPI, aiohttp) for I/O-bound applications to maximize throughput"
    ],
    versionCompatibility: "Async/await syntax was introduced in Python 3.5 and is essential for modern web applications. FastAPI requires Python 3.6+. Many data science libraries now require Python 3.8+. Always check library compatibility when setting up projects.",
    relatedLessons: ["lesson-1", "lesson-2"],
    practiceQuestions: [
      {
        question: "What are the main web development frameworks in Python?",
        answer: "The three main frameworks are Django (full-featured, batteries-included), Flask (minimalist and flexible), and FastAPI (modern, async, high-performance with automatic OpenAPI docs)."
      },
      {
        question: "Why is Python popular for data science?",
        answer: "Python offers a rich ecosystem of libraries (NumPy, pandas, scikit-learn, Matplotlib) built with C/C++ performance under a readable Python interface. Jupyter notebooks provide interactive exploration, and Python's general-purpose nature allows seamless transition from research to production."
      },
      {
        question: "What is MicroPython?",
        answer: "MicroPython is a lean implementation of Python 3 designed for microcontrollers and embedded systems. It runs on resource-constrained devices with as little as 256KB of storage and 16KB of RAM, bringing Python to IoT and hardware projects."
      },
      {
        question: "How does Python compare to R for data analysis?",
        answer: "Python offers better general-purpose programming capabilities and easier production deployment. While R has superior built-in statistical analysis, Python's pandas and ecosystem provide comparable functionality with the advantage of being a complete programming language."
      },
      {
        question: "What is the role of Python in DevOps?",
        answer: "Python is extensively used in DevOps for infrastructure automation (Ansible), CI/CD pipeline scripting, configuration management, log analysis, monitoring tools, and cloud automation (boto3 for AWS, Azure SDK for Python). Its readability makes scripts maintainable by teams."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "File Size Reporter",
        description: "Write a Python script that lists all files in the current directory with their sizes in KB, sorted by size descending.",
        solution: "import os\n\nfiles = [(f, os.path.getsize(f)) for f in os.listdir('.') if os.path.isfile(f)]\nfiles.sort(key=lambda x: x[1], reverse=True)\nfor name, size in files:\n    print(f\"{name}: {size / 1024:.2f} KB\")"
      },
      {
        difficulty: "medium",
        title: "Simple Data Analyzer",
        description: "Write a function that accepts a list of numbers and returns mean, median, and standard deviation without using statistics or numpy.",
        solution: "def analyze(numbers):\n    n = len(numbers)\n    mean = sum(numbers) / n\n    sorted_nums = sorted(numbers)\n    median = sorted_nums[n//2] if n % 2 else (sorted_nums[n//2-1] + sorted_nums[n//2]) / 2\n    variance = sum((x - mean)**2 for x in numbers) / n\n    return {\"mean\": mean, \"median\": median, \"std\": variance**0.5}\n\nprint(analyze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))"
      },
      {
        difficulty: "hard",
        title: "Web Scraper with Rate Limiting",
        description: "Write a Python script that fetches multiple URLs with a rate limiter (max 2 requests per second), measures response times, and reports failures.",
        solution: "import time\nimport urllib.request\n\ndef rate_limited_fetch(urls, max_per_second=2):\n    results = []\n    delay = 1.0 / max_per_second\n    for url in urls:\n        start = time.time()\n        try:\n            with urllib.request.urlopen(url, timeout=5) as resp:\n                results.append({\"url\": url, \"status\": resp.status, \"time\": time.time() - start})\n        except Exception as e:\n            results.append({\"url\": url, \"status\": \"FAILED\", \"time\": time.time() - start})\n        elapsed = time.time() - start\n        if elapsed < delay:\n            time.sleep(delay - elapsed)\n    return results\n\nprint(rate_limited_fetch([\"https://example.com\", \"https://python.org\"]))"
      }
    ],
    summary: "Python's versatility extends across web development, data science, machine learning, automation, scientific computing, and embedded systems. Its extensive ecosystem and readability make it the preferred choice for diverse applications from startups to enterprise systems.",
    keyTakeaways: [
      "Python is the dominant language for data science and machine learning",
      "Web frameworks (Django, Flask, FastAPI) serve different project scales and needs",
      "Automation and scripting remain Python's most accessible and widely-used applications",
      "Python's ecosystem enables end-to-end solutions from research to production",
      "MicroPython extends Python to IoT and embedded systems",
      "Python's general-purpose nature allows cross-domain expertise with a single language"
    ],
    playgroundCode: "# Python Applications Playground\nimport os\nimport sys\n\nprint(f\"Python version: {sys.version}\")\nprint(f\"Current directory: {os.getcwd()}\")\nprint(f\"Files: {len(os.listdir('.'))}\")\n\nscores = [88, 92, 79, 93, 85]\nprint(f\"Scores: {scores}\")\nprint(f\"Average: {sum(scores)/len(scores):.1f}\")\nprint(f\"Highest: {max(scores)}\")\nprint(f\"Lowest: {min(scores)}\")\n\nwith open(\"sample.txt\", \"w\") as f:\n    f.write(\"Python application demo!\")\nprint(\"Created sample.txt\")\nos.remove(\"sample.txt\")\nprint(\"Removed sample.txt\")"
  },
  {
    id: "lesson-4",
    number: 4,
    title: "Installing Python",
    category: "fundamentals",
    definition: "Installing Python involves downloading the appropriate distribution for your operating system and setting up a development environment. The official Python distribution from python.org provides installers for Windows, macOS, and Linux. For Windows, the installer includes pip (package installer), IDLE (integrated development environment), and automatic path configuration options. macOS typically includes a system Python version, but developers should install the latest Python 3 from python.org or via Homebrew. Linux distributions usually include Python but may have older versions; package managers like apt, yum, or dnf provide access to current releases. Beyond the base installation, the Python ecosystem relies on virtual environments to isolate project dependencies, and tools like pyenv allow managing multiple Python versions on a single system.",
    whyInterviewersAsk: "While installation seems trivial, interviewers ask to assess your understanding of environment management, a critical skill for professional development. Proper Python environment setup prevents version conflicts, dependency hell, and deployment issues. Your answer reveals whether you understand professional development workflows or only work in isolated environments without considering reproducibility and team collaboration.",
    keyPoints: [
      "Official Python downloads available at python.org for all major operating systems",
      "pip package manager is included by default with Python 3.4+ installations",
      "Virtual environments (venv) isolate project dependencies to prevent version conflicts",
      "pyenv enables managing multiple Python versions on a single machine",
      "conda provides an alternative distribution popular in data science with built-in package management",
      "PATH configuration ensures Python is accessible from the command line",
      "IDLE and other IDEs provide interactive development environments for writing Python code"
    ],
    deepExplanation: "When Python is installed, the process creates several critical components. The Python interpreter executable (python.exe on Windows, python3 on Unix-like systems) is placed in the installation directory along with the standard library modules (.py files and compiled .pyc files). The installation includes the pip package manager, which connects to the Python Package Index (PyPI) to download and install third-party packages. Python's import system searches for modules in a specific order defined by sys.path: the current directory, PYTHONPATH environment variable, standard library directories, and site-packages for third-party installations. Virtual environments work by creating a self-contained directory with its own Python interpreter, standard library, and site-packages. When activated, the virtual environment modifies PATH and sys.path so that pip installs packages into the isolated environment rather than the global site-packages. This isolation is crucial for professional development because different projects may require conflicting package versions. The venv module (built-in since Python 3.3) creates these environments without requiring external tools, though virtualenv (the predecessor) offers additional features. On Windows, the Python installer offers the option to add Python to PATH and disable the MAX_PATH limitation, which prevents issues with deeply nested package directories. The Microsoft Store also offers Python installations that integrate with the Windows ecosystem but may have different path configurations.",
    syntax: "# Managing Python installations\npython --version\npip --version\npython -m venv myenv\nsource myenv/bin/activate  # Linux/macOS\nmyenv\\Scripts\\activate  # Windows",
    practicalExamples: [
      {
        title: "Creating and Using a Virtual Environment",
        explanation: "Demonstrates the standard workflow for creating an isolated Python environment for a project.",
        code: "# Create a virtual environment\npython -m venv project_env\n\n# Activate (Windows)\n# project_env\\Scripts\\activate\n\n# Activate (macOS/Linux)\n# source project_env/bin/activate\n\n# Install packages\npip install requests pandas\n\n# Freeze dependencies\npip freeze > requirements.txt\n\ndeactivate"
      },
      {
        title: "Managing Multiple Python Versions with pyenv",
        explanation: "Shows how to install and switch between different Python versions using pyenv.",
        code: "# Install pyenv (macOS)\n# brew install pyenv\n\n# Install Python versions\npyenv install 3.10.12\npyenv install 3.12.1\n\n# Set global default\npyenv global 3.12.1\n\n# Set local version for a project\ncd myproject\npyenv local 3.10.12\n\npython --version"
      },
      {
        title: "pip Package Management Workflow",
        explanation: "A complete workflow for managing dependencies in a professional Python project.",
        code: "# Check installed packages\npip list\n\n# Install specific version\npip install numpy==1.24.0\n\n# Install from requirements file\npip install -r requirements.txt\n\n# Upgrade a package\npip install --upgrade pandas\n\n# Uninstall a package\npip uninstall requests\n\n# Show package info\npip show flask"
      }
    ],
    output: "Python 3.12.1\npip 23.3.1 from ...",
    visualDiagram: [
      "Python Installation Structure",
      "  |",
      "  +-- Python Interpreter (python.exe / python3)",
      "  +-- Standard Library (os, sys, json, etc.)",
      "  +-- pip Package Manager",
      "  +-- Virtual Environment (venv)",
      "       |",
      "       +-- Include / Lib / Scripts",
      "       +-- site-packages (third-party packages)",
      "       +-- pyvenv.cfg (configuration)"
    ],
    realProjectExample: "A data science team at a financial institution standardized on Python 3.10 with conda environments for reproducibility. Each project's environment specification is version-controlled in an environment.yml file, ensuring that model training scripts produce identical results across team members' machines and production servers. This approach eliminated 'it works on my machine' issues that previously plagued their model deployment pipeline.",
    interviewAnswer: {
      short: "Python is installed from python.org or via package managers, with pip for packages and virtual environments for dependency isolation.",
      detailed: "Python can be installed from python.org, through package managers (apt, brew, chocolatey), or via distributions like Anaconda. The venv module creates isolated environments to prevent dependency conflicts. pyenv manages multiple Python versions. pip handles package installation from PyPI, and requirements.txt or pyproject.toml files document project dependencies for reproducibility."
    },
    commonMistakes: [
      "Installing packages globally instead of using virtual environments, leading to dependency conflicts",
      "Not adding Python to PATH during Windows installation, causing 'python not recognized' errors",
      "Using the system Python on macOS/Linux for development instead of an isolated installation",
      "Committing virtual environment directories to version control instead of using requirements.txt"
    ],
    bestPractices: [
      "Always create a virtual environment for each project to isolate dependencies",
      "Use pyproject.toml (PEP 621) or requirements.txt to document reproducible dependencies",
      "Add .gitignore entries for virtual environment directories (venv/, .venv/, env/)",
      "Use Python 3.8+ for new projects as Python 2 and older 3.x versions are deprecated"
    ],
    performanceTips: [
      "Use pip's --no-cache-dir option in CI/CD to reduce disk usage and avoid cache-related issues",
      "Consider using uv or pipenv for faster dependency resolution in large projects",
      "Use --user flag for user-level package installation when virtual environments aren't practical"
    ],
    versionCompatibility: "venv is included in Python 3.3+. pip is included by default since Python 3.4. Python 2.7's last release was in 2020. Always check package Python version requirements before installing.",
    relatedLessons: ["lesson-5", "lesson-7"],
    practiceQuestions: [
      {
        question: "What is the difference between venv and virtualenv?",
        answer: "venv is a built-in module (Python 3.3+) for creating lightweight virtual environments. virtualenv is a third-party package that offers additional features like creating environments for different Python versions and is the predecessor that venv was based on."
      },
      {
        question: "What is the purpose of requirements.txt?",
        answer: "requirements.txt lists all Python package dependencies for a project, typically with version specifications. It enables reproducible installations via 'pip install -r requirements.txt' across different environments and team members."
      },
      {
        question: "How do you fix 'pip is not recognized' on Windows?",
        answer: "This occurs when Python's Scripts directory is not in the PATH environment variable. The fix is to add the directory (e.g., C:\\Users\\Name\\AppData\\Local\\Programs\\Python\\Python312\\Scripts) to PATH during installation or manually."
      },
      {
        question: "What is the difference between pip and conda?",
        answer: "pip installs packages from PyPI and manages Python packages only. conda is a cross-language package manager that handles Python, R, C/C++ libraries, and system dependencies. conda is typically used with the Anaconda distribution."
      },
      {
        question: "What is pyenv and why would you use it?",
        answer: "pyenv is a tool for managing multiple Python versions on a single machine. It allows you to install, switch between, and set per-project Python versions without system conflicts, essential when maintaining projects requiring different Python versions."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Verify Your Installation",
        description: "Write a Python script that prints the Python version, the path to the interpreter, and the sys.path module search paths.",
        solution: "import sys\nimport os\n\nprint(f\"Python version: {sys.version}\")\nprint(f\"Interpreter path: {sys.executable}\")\nprint(f\"Platform: {sys.platform}\")\n\nfor path in sys.path:\n    print(f\"  {path}\")"
      },
      {
        difficulty: "medium",
        title: "Dependency Inspector",
        description: "Write a script that reads requirements.txt and reports which packages are installed, missing, or have version mismatches.",
        solution: "import pkg_resources\nimport re\n\ndef check_dependencies(req_file=\"requirements.txt\"):\n    with open(req_file) as f:\n        requirements = f.read().strip().splitlines()\n    for req in requirements:\n        if not req or req.startswith(\"#\"):\n            continue\n        match = re.match(r\"([\\w-]+)([><=!]+.+)?\", req.strip())\n        if match:\n            name = match.group(1)\n            try:\n                pkg = pkg_resources.get_distribution(name)\n                status = f\"OK ({pkg.version})\"\n            except pkg_resources.DistributionNotFound:\n                status = \"MISSING\"\n            print(f\"{name}: {status}\")\n\ncheck_dependencies()"
      },
      {
        difficulty: "hard",
        title: "Virtual Env Manager",
        description: "Write a Python script that scans the current directory and subdirectories for Python virtual environments, reporting their Python version, installed package count, and size.",
        solution: "import os\nimport sys\nimport subprocess\n\ndef find_venvs(root='.'):\n    venvs = []\n    for dirpath, dirnames, _ in os.walk(root):\n        if 'pyvenv.cfg' in dirnames:\n            venv_path = os.path.join(dirpath, 'pyvenv.cfg')\n            venvs.append(os.path.dirname(venv_path))\n            dirnames.clear()\n    return venvs\n\ndef analyze_venv(path):\n    cfg = os.path.join(path, 'pyvenv.cfg')\n    with open(cfg) as f:\n        content = f.read()\n    version = 'unknown'\n    for line in content.splitlines():\n        if 'version' in line.lower():\n            version = line.split('=')[1].strip()\n            break\n    pip_path = os.path.join(path, 'bin', 'pip')\n    if sys.platform == 'win32':\n        pip_path = os.path.join(path, 'Scripts', 'pip.exe')\n    pkg_count = 0\n    if os.path.exists(pip_path):\n        result = subprocess.run([pip_path, 'list', '--format=columns'], capture_output=True, text=True)\n        pkg_count = len(result.stdout.splitlines()) - 2\n    total_size = sum(os.path.getsize(os.path.join(dirpath, f)) for dirpath, _, files in os.walk(path) for f in files)\n    return {'path': path, 'version': version, 'packages': pkg_count, 'size_mb': total_size / (1024*1024)}\n\nfor venv in find_venvs():\n    info = analyze_venv(venv)\n    print(f\"{info['path']} | Python {info['version']} | {info['packages']} packages | {info['size_mb']:.1f} MB\")"
      }
    ],
    summary: "Python installation involves downloading the interpreter, configuring PATH, and setting up package management with pip. Professional development requires virtual environments and dependency management for project isolation and reproducibility.",
    keyTakeaways: [
      "Always install the latest Python 3.x from python.org or a trusted package manager",
      "Use virtual environments (venv) for every project to avoid dependency conflicts",
      "pip freeze outputs current packages; save to requirements.txt for reproducibility",
      "Never commit virtual environment directories — use requirements.txt or pyproject.toml instead",
      "Verify your installation with python --version and pip --version"
    ],
    playgroundCode: "# Python Installation Playground\nimport sys\nimport os\nimport site\n\nprint(f\"Python {sys.version}\")\nprint(f\"Executable: {sys.executable}\")\nprint(f\"Platform: {sys.platform}\")\nprint(f\"User site packages: {site.getusersitepackages()}\")\nprint(f\"System site packages: {site.getsitepackages()}\")\n\nin_venv = sys.prefix != sys.base_prefix\nprint(f\"In virtual environment: {in_venv}\")\nif in_venv:\n    print(f\"Venv location: {sys.prefix}\")\n\nimport pkgutil\nmodules = [m.name for m in pkgutil.iter_modules()]\nprint(f\"Available modules: {len(modules)}\")\nprint(f\"Sample: {modules[:10]}\")"
  },
  {
    id: "lesson-5",
    number: 5,
    title: "Python Interpreter",
    category: "fundamentals",
    definition: "The Python interpreter is the program that reads and executes Python source code. It operates in two primary modes: interactive mode (REPL — Read-Eval-Print Loop) and script mode (executing .py files). In interactive mode, the interpreter presents a prompt (>>>) where you type Python statements and see immediate results, making it ideal for experimentation and learning. In script mode, the interpreter reads an entire .py file and executes it sequentially. The Python interpreter can be invoked from the command line with python or python3, and it accepts various command-line flags and arguments that control its behavior, from optimizing bytecode (-O) to printing detailed tracebacks during debugging.",
    whyInterviewersAsk: "Understanding the interpreter is fundamental to understanding Python itself. Interviewers ask this to assess your knowledge of Python's execution model, which affects debugging, performance optimization, and tooling choices. Your answer reveals whether you truly understand how Python works under the hood or just write code without considering the runtime environment.",
    keyPoints: [
      "The interpreter translates Python source code to bytecode (.pyc) and executes it via the Python Virtual Machine",
      "Interactive REPL mode (python without arguments) enables immediate feedback and experimentation",
      "Script mode executes .py files sequentially from top to bottom",
      "Command-line flags like -O (optimize), -v (verbose), and -B (no .pyc) modify interpreter behavior",
      "The -m flag runs standard library modules as scripts (e.g., python -m http.server)",
      "Multiple Python implementations exist: CPython (reference), PyPy (JIT), Jython (Java), IronPython (.NET)",
      "The interpreter sets up the runtime environment including sys.path, modules, and garbage collection"
    ],
    deepExplanation: "When the Python interpreter starts, it performs a sequence of initialization steps. First, it sets up the built-in and frozen modules, initializes the type system (int, str, list, etc.), and configures the import system. The interpreter then processes the PYTHONPATH environment variable and constructs sys.path — the module search path. In script mode, the interpreter reads the entire source file and compiles it to a code object (a form of bytecode), then executes the code object within the global namespace. In interactive mode, the REPL reads each statement, compiles it, executes it, prints any result (except None), and loops. The compilation step produces bytecode — a low-level, platform-independent intermediate representation stored in memory or cached to .pyc files in the __pycache__ directory. This bytecode is then executed by the Python evaluation loop, which is a stack-based virtual machine. The interpreter's frame stack tracks function calls, with each frame containing its own local namespace, bytecode counter, and value stack. The Global Interpreter Lock (GIL) ensures that only one thread executes bytecode at a time, protecting the interpreter's internal state from concurrent modification. Command-line flags modify this execution: -O removes assert statements and __debug__ code, -OO also strips docstrings, -v prints import statements as they execute, and -B prevents .pyc file creation. The -m flag tells the interpreter to import and run a module as the main program, which is how Python's built-in HTTP server (python -m http.server) and venv module (python -m venv) function.",
    syntax: "# Python interpreter modes and flags\npython                 # Interactive REPL\npython script.py       # Script mode\npython -m module_name  # Run module as script\npython -c \"code\"      # Execute inline code\npython -O script.py    # Optimized bytecode\npython -v script.py    # Verbose imports",
    practicalExamples: [
      {
        title: "Interactive REPL Exploration",
        explanation: "Demonstrates using the Python interpreter interactively to experiment with code.",
        code: "# In terminal, run: python\n# Then type:\n>>> print(\"Hello from REPL!\")\n>>> 2 + 2\n>>> import this\n>>> len([1, 2, 3])\n>>> [x**2 for x in range(5)]\n>>> exit()"
      },
      {
        title: "Using -m Flag for Built-in Modules",
        explanation: "Shows how the -m flag enables running standard library modules from the command line.",
        code: "# python -m http.server 8000\n# python -m venv myenv\n# python -m unittest discover\n# python -m json.tool data.json\n# python -m py_compile script.py"
      },
      {
        title: "Understanding Bytecode Compilation",
        explanation: "Demonstrates how Python compiles source code to bytecode and shows internal code objects.",
        code: "import dis\n\ndef example_function(x):\n    y = x + 10\n    return y * 2\n\nprint(\"Bytecode disassembly:\")\ndis.dis(example_function)\n\nimport os\npyc_files = [f for f in os.listdir(\"__pycache__\")] if os.path.exists(\"__pycache__\") else []\nprint(f\"Cached bytecode files: {pyc_files}\")"
      }
    ],
    output: "Bytecode disassembly:\n  6           0 LOAD_FAST                0 (x)\n              2 LOAD_CONST               1 (10)\n              4 BINARY_OP                0 (+)\n              6 STORE_FAST               1 (y)\n  7           8 LOAD_FAST                1 (y)\n             10 LOAD_CONST               2 (2)\n             12 BINARY_OP                5 (*)\n             14 RETURN_VALUE",
    visualDiagram: [
      "Python Interpreter Execution Flow",
      "  |",
      "  +-- Source Code (.py)",
      "  |     |",
      "  |     v",
      "  +-- Parser (Tokens -> AST)",
      "  |     |",
      "  |     v",
      "  +-- Compiler (AST -> Bytecode)",
      "  |     |",
      "  |     v",
      "  +-- Python Virtual Machine (Executes Bytecode)",
      "  |     |",
      "  |     v",
      "  +-- Output / Result"
    ],
    realProjectExample: "The Python interpreter is embedded in many applications for extensibility. Blender, the 3D modeling software, embeds CPython to allow users to write Python scripts for automation and plugin development. The interpreter runs within Blender's process, giving scripts access to Blender's C API through Python bindings. This architecture has enabled a vast ecosystem of community-created tools while keeping the core application performant in C.",
    interviewAnswer: {
      short: "The Python interpreter reads source code, compiles it to bytecode, and executes it via the Python Virtual Machine, supporting interactive REPL and script modes.",
      detailed: "The Python interpreter compiles source code to platform-independent bytecode, which is then executed by the stack-based Python Virtual Machine. It operates in interactive REPL mode for experimentation or script mode for file execution. The interpreter handles memory management, module importing, and sys.path configuration, with command-line flags modifying optimization, debugging, and execution behavior."
    },
    commonMistakes: [
      "Confusing compilation with interpretation — Python does compile to bytecode but does so automatically at runtime",
      "Running python script.py when the script imports modules from the current directory without proper PYTHONPATH",
      "Forgetting that python and python3 may refer to different versions on the same system",
      "Not understanding that the interactive REPL imports modules once and maintains state across commands"
    ],
    bestPractices: [
      "Use python -m pip instead of pip.exe to ensure pip matches the current Python interpreter",
      "Leverage the REPL for quick experimentation, type exploration, and debugging",
      "Use python -B in production environments to prevent .pyc file creation and reduce clutter",
      "Specify python3 explicitly in shebangs (#!/usr/bin/env python3) for cross-platform scripts"
    ],
    performanceTips: [
      "Use python -O to strip assert statements in production for slight performance gains",
      "Pre-compile bytecode with compileall module to improve startup time for large applications",
      "Avoid importing modules in the REPL that you don't need — each import adds to memory usage"
    ],
    versionCompatibility: "Python 3.8+ changed how __pycache__ directories are organized by using the Python version in the directory name. Python 3.12 removed the imp module in favor of importlib. The -m flag behavior has been consistent since Python 2.4.",
    relatedLessons: ["lesson-1", "lesson-4"],
    practiceQuestions: [
      {
        question: "What is the difference between interactive mode and script mode in Python?",
        answer: "Interactive mode (REPL) reads and executes statements one at a time, showing immediate results. Script mode reads an entire .py file and executes it sequentially. Interactive mode maintains state between commands, while script mode runs in isolation."
      },
      {
        question: "What is bytecode in Python?",
        answer: "Bytecode is a low-level, platform-independent intermediate representation of Python source code. The compiler produces bytecode from the abstract syntax tree (AST), and the Python Virtual Machine executes it. Bytecode is cached in .pyc files for faster startup."
      },
      {
        question: "What does the -m flag do in Python?",
        answer: "The -m flag imports a module and runs it as the main program. For example, 'python -m http.server' runs the HTTP server module. This pattern is used for tools like venv, pip, and unittest that are distributed as importable modules."
      },
      {
        question: "What is the Python Virtual Machine (PVM)?",
        answer: "The PVM is the runtime engine that executes Python bytecode. It is a stack-based virtual machine that processes bytecode instructions sequentially, managing a call stack of frames, each with its own local namespace and execution state."
      },
      {
        question: "How does the interpreter find modules when importing?",
        answer: "The interpreter searches for modules in the order defined by sys.path: the directory containing the input script, PYTHONPATH environment variable directories, standard library directories, and site-packages for third-party installations."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "REPL Calculator",
        description: "Write a Python expression that, when typed in the REPL, evaluates to 42 using at least three different arithmetic operations.",
        solution: "(10 + 20) * 2 - 18"
      },
      {
        difficulty: "medium",
        title: "Custom REPL",
        description: "Write a Python script that implements a minimal REPL that reads expressions, evaluates them, and prints results until the user types 'exit'.",
        solution: "def mini_repl():\n    print(\"Mini Python REPL (type 'exit' to quit)\")\n    while True:\n        try:\n            expr = input(\">>> \")\n            if expr.lower() == 'exit':\n                break\n            result = eval(expr)\n            if result is not None:\n                print(repr(result))\n        except Exception as e:\n            print(f\"Error: {e}\")\n\nif __name__ == \"__main__\":\n    mini_repl()"
      },
      {
        difficulty: "hard",
        title: "Bytecode Disassembler Viewer",
        description: "Write a function that takes a function object and returns formatted bytecode disassembly with line numbers and instruction count.",
        solution: "import dis\nimport io\n\ndef analyze_bytecode(func):\n    output = io.StringIO()\n    dis.dis(func, file=output)\n    disassembly = output.getvalue()\n    instruction_count = len(list(dis.get_instructions(func)))\n    code = func.__code__\n    return {\n        \"name\": func.__name__,\n        \"instructions\": instruction_count,\n        \"arg_count\": code.co_argcount,\n        \"local_vars\": code.co_nlocals,\n        \"stack_size\": code.co_stacksize,\n        \"disassembly\": disassembly\n    }\n\ndef sample(a, b):\n    c = a + b\n    return c * 2\n\nresult = analyze_bytecode(sample)\nprint(f\"Function: {result['name']}\")\nprint(f\"Instructions: {result['instructions']}\")\nprint(f\"\\nDisassembly:\\n{result['disassembly']}\")"
      }
    ],
    summary: "The Python interpreter compiles source code to bytecode and executes it via the Python Virtual Machine. Understanding its modes, command-line flags, and initialization process is crucial for effective Python development and debugging.",
    keyTakeaways: [
      "The interpreter compiles source to bytecode, then executes via PVM",
      "Interactive REPL mode is ideal for learning, experimentation, and debugging",
      "Script mode executes .py files with full program semantics",
      "The -m flag runs modules as scripts, enabling powerful tooling",
      "CPython is the reference implementation; PyPy, Jython, IronPython are alternatives",
      "Command-line flags control optimization, debugging, and bytecode caching behavior"
    ],
    playgroundCode: "# Python Interpreter Playground\nimport sys\nimport dis\n\nprint(f\"Interpreter: {sys.implementation.name}\")\nprint(f\"Version: {sys.version}\")\nprint(f\"Executable: {sys.executable}\")\nprint(f\"Module search paths:\")\nfor p in sys.path:\n    print(f\"  {p}\")\n\ndef add(a, b):\n    return a + b\n\nprint(\"Bytecode for add function:\")\ndis.dis(add)\n\nprint(f\"Is interactive: {sys.flags.interactive}\")\nprint(f\"Optimization level: {sys.flags.optimize}\")"
  },
  {
    id: "lesson-6",
    number: 6,
    title: "Variables",
    category: "fundamentals",
    definition: "Variables in Python are names that reference objects in memory. Unlike statically-typed languages where variables are typed containers, Python variables are best understood as labels or tags attached to objects. When you assign a value to a variable, Python creates the object in memory and binds the variable name to it. This distinction is crucial: the object has a type and identity (memory address), while the variable is simply a name in a namespace that points to the object. Python variable names must start with a letter or underscore, followed by letters, digits, or underscores, and are case-sensitive. By convention, Python uses snake_case for variable names. Variables can be reassigned to different types at any time because the type belongs to the object, not the variable name.",
    whyInterviewersAsk: "Variable behavior reveals deep understanding of Python's memory model and name binding. Interviewers ask about variables to assess whether you understand reference semantics, mutability, and the difference between assignment and modification. These concepts are foundational for debugging reference bugs, understanding function argument passing, and writing correct code.",
    keyPoints: [
      "Python variables are references (labels) to objects, not typed containers like in C++ or Java",
      "Assignment creates an object and binds a name to it; rebinding changes which object the name points to",
      "Variable names follow identifier rules: letters, digits, underscores; must start with letter or underscore",
      "Python uses snake_case naming convention (PEP 8) for variables and functions",
      "Dynamic typing means variables can reference objects of any type, and can change types freely",
      "Multiple variables can reference the same object (aliasing), which matters for mutable objects",
      "The is operator compares identity (same object), while == compares equality (same value)"
    ],
    deepExplanation: "Python's variable semantics are fundamentally different from languages like C or Java. In CPython, every object is a C struct (PyObject) stored on the heap, containing a reference count, type pointer, and value. A variable name is an entry in a namespace dictionary (locals(), globals()) that maps the name string to a pointer (PyObject*). When you write x = 42, CPython calls PyObject* obj = PyLong_FromLong(42) to create an int object on the heap, then stores the pointer in the namespace under the key 'x'. The object's reference count becomes 1. When you write y = x, Python copies the pointer — now both x and y reference the same object, and its reference count becomes 2. This aliasing is why modifying a mutable object through one variable affects all references to that object. Assignment (x = something_else) never modifies the object; it simply binds the name to a different object and decrements the old object's reference count. The garbage collector automatically reclaims objects whose reference count reaches zero. Python's scoping rules determine which namespace a variable belongs to. Variables assigned at the module level are in the global namespace. Variables assigned inside functions are local by default, unless declared global or nonlocal. The LEGB rule (Local, Enclosing, Global, Built-in) defines the order in which Python searches for variable names. Understanding this scope resolution is critical for avoiding UnboundLocalError and understanding closure behavior. Python's augmented assignment operators (+=, -=, etc.) behave differently for immutable vs mutable objects: for integers (immutable), x += 1 creates a new object and rebinds x; for lists (mutable), x += [4] calls __iadd__ which modifies the list in-place.",
    syntax: "# Python variable assignment and semantics\nname = \"Python\"\nversion = 3.12\nis_fun = True\n\na = b = c = 0\nx, y = 10, 20\nx, y = y, x",
    practicalExamples: [
      {
        title: "Variables as References",
        explanation: "Demonstrates that variables are labels pointing to objects, showing how multiple names can reference the same object.",
        code: "x = [1, 2, 3]\ny = x\nprint(f\"x: {x}, y: {y}\")\nprint(f\"x is y: {x is y}\")\n\ny.append(4)\nprint(f\"After y.append(4):\")\nprint(f\"x: {x}, y: {y}\")\n\nx = [5, 6, 7]\nprint(f\"After x = [5, 6, 7]:\")\nprint(f\"x: {x}, y: {y}\")"
      },
      {
        title: "Variable Scope and LEGB Rule",
        explanation: "Shows how Python resolves variable names using Local, Enclosing, Global, and Built-in scopes.",
        code: "x = \"global x\"\n\ndef outer():\n    x = \"outer x\"\n\n    def inner():\n        x = \"inner x\"\n        print(f\"Inner: {x}\")\n\n    inner()\n    print(f\"Outer: {x}\")\n\nouter()\nprint(f\"Global: {x}\")\n\ndef counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment\n\nc = counter()\nprint(f\"Count: {c()}, {c()}, {c()}\")"
      },
      {
        title: "Variable Naming Conventions",
        explanation: "Demonstrates Python naming conventions and common patterns for variable usage.",
        code: "user_name = \"Alice\"\ntotal_score = 100\n\nMAX_RETRIES = 3\nDEFAULT_TIMEOUT = 30\n\n_internal_cache = {}\n\ncount: int = 0\nname: str = \"Python\"\n\nfirst, *middle, last = [1, 2, 3, 4, 5]\nprint(f\"first={first}, middle={middle}, last={last}\")"
      }
    ],
    output: "x: [1, 2, 3], y: [1, 2, 3]\nx is y: True\nAfter y.append(4):\nx: [1, 2, 3, 4], y: [1, 2, 3, 4]\nAfter x = [5, 6, 7]:\nx: [5, 6, 7], y: [1, 2, 3, 4]",
    visualDiagram: [
      "Python Variable Reference Model",
      "  |",
      "  +-- Variable Name (e.g., 'x')",
      "  |     |",
      "  |     +-- Namespace Dictionary: {'x': <pointer>}",
      "  |           |",
      "  |           v",
      "  +-- Object on Heap (PyObject struct)",
      "        |",
      "        +-- ob_refcnt (reference count)",
      "        +-- ob_type (type pointer)",
      "        +-- ob_value (actual data)"
    ],
    realProjectExample: "In a large Django web application, understanding variable references prevented a critical bug. A developer assigned a default empty list to a function parameter (def process(data=[])), not realizing the list object was created once at function definition time and shared across all calls. This caused data from previous calls to persist in the default list. The fix using None as default and creating a fresh list inside the function demonstrated deep understanding of Python's variable semantics.",
    interviewAnswer: {
      short: "Python variables are references (labels) to objects, not typed containers. Assignment binds a name to an object, and the type belongs to the object, not the variable.",
      detailed: "Python variables are names in a namespace that reference objects in memory. Unlike C or Java, Python variables have no type — the type belongs to the object they reference. Assignment creates or rebinds a name to an object. Multiple variables can reference the same object (aliasing), which is crucial for understanding mutable object behavior. Variable scope follows the LEGB rule: Local, Enclosing, Global, Built-in."
    },
    commonMistakes: [
      "Using mutable objects as default function arguments — the default is created once at definition time",
      "Confusing == (value equality) with is (identity/object equality)",
      "Shadowing built-in function names (list, str, dict) as variables, breaking expected functionality",
      "Expecting reassignment of one variable to affect other variables that previously referenced the same object"
    ],
    bestPractices: [
      "Use snake_case for variable names and UPPER_CASE for constants per PEP 8",
      "Use None as default for mutable function arguments, then create a fresh mutable inside the function",
      "Use descriptive, meaningful variable names that convey purpose",
      "Add type hints (Python 3.5+) for better code documentation and IDE support"
    ],
    performanceTips: [
      "Local variable access is faster than global — use local references for frequently accessed globals in loops",
      "Rebinding variables is cheap (just pointer assignment); creating new objects is the expensive part",
      "Use augmented assignment (x += 1) — it's identical in performance but more readable than x = x + 1"
    ],
    versionCompatibility: "Type hints for variables were introduced in Python 3.6 (PEP 526). The walrus operator (:=) for assignment expressions was added in Python 3.8. Nonlocal keyword has been available since Python 3.0.",
    relatedLessons: ["lesson-7", "lesson-12"],
    practiceQuestions: [
      {
        question: "What is the difference between a variable and an object in Python?",
        answer: "A variable is a name in a namespace that references an object. The object has a type, identity (memory address), and value. Multiple variables can reference the same object. The variable itself has no type."
      },
      {
        question: "What does 'variables are references' mean in Python?",
        answer: "It means variables store pointers to objects, not the objects themselves. When you assign a variable, you change which object the name points to. When you pass a variable to a function, you're passing a reference, not a copy."
      },
      {
        question: "What is the LEGB rule in Python variable scope?",
        answer: "LEGB stands for Local, Enclosing, Global, Built-in. Python searches for variable names in this order: the local function scope, enclosing function scopes, the global module scope, and the built-in scope."
      },
      {
        question: "How does augmented assignment differ for mutable vs immutable objects?",
        answer: "For immutable objects (int, str, tuple), x += 1 creates a new object and rebinds the name. For mutable objects (list, set), it calls __iadd__ which modifies the object in-place without rebinding."
      },
      {
        question: "What happens when you use a mutable default argument in a function?",
        answer: "The default value is evaluated once at function definition time, not each call. All calls share the same mutable object, so modifications persist across calls. Use None as default for mutable parameters."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Variable Swap",
        description: "Write a Python one-liner that swaps the values of two variables without using a temporary variable.",
        solution: "a, b = 5, 10\na, b = b, a\nprint(f\"a={a}, b={b}\")"
      },
      {
        difficulty: "medium",
        title: "Mutable Default Bug Finder",
        description: "Write a function that demonstrates the mutable default argument problem by appending to a list default, then calling it three times.",
        solution: "def buggy_append(item, target=[]):\n    target.append(item)\n    return target\n\nprint(f\"First: {buggy_append(1)}\")\nprint(f\"Second: {buggy_append(2)}\")\nprint(f\"Third: {buggy_append(3)}\")"
      },
      {
        difficulty: "hard",
        title: "Reference Graph Visualizer",
        description: "Write a function that takes any object and finds all global variable names referencing the same object by identity.",
        solution: "import gc\n\ndef find_references(obj):\n    referrers = gc.get_referrers(obj)\n    result = []\n    for referrer in referrers:\n        if isinstance(referrer, dict):\n            for name, value in referrer.items():\n                if value is obj:\n                    result.append(name)\n    return result\n\nshared_list = [1, 2, 3]\nalias1 = shared_list\nalias2 = shared_list\n\nrefs = find_references(shared_list)\nprint(f\"References to shared_list: {refs}\")"
      }
    ],
    summary: "Python variables are names that reference objects in memory, with type belonging to objects rather than variable names. Understanding reference semantics, scoping rules, and naming conventions is essential for writing correct Python code.",
    keyTakeaways: [
      "Variables are labels on objects, not typed storage containers",
      "Multiple variables can alias the same object — mutation through one affects all",
      "Assignment rebinds the name; it never modifies the object itself",
      "Variable scope follows the LEGB rule (Local, Enclosing, Global, Built-in)",
      "Use None default for mutable function arguments, not mutable literals",
      "Follow PEP 8 naming: snake_case for variables, UPPER_CASE for constants"
    ],
    playgroundCode: "# Variables Playground\nimport sys\n\nprint(\"=== Variable Reference Model ===\")\nx = [1, 2, 3]\ny = x\nprint(f\"x: {x}\")\nprint(f\"y: {y}\")\nprint(f\"x is y: {x is y}\")\n\nprint(\"=== Scope Demonstration ===\")\nz = \"global\"\ndef demo():\n    z = \"local\"\n    print(f\"Inside function: {z}\")\n\ndemo()\nprint(f\"Outside function: {z}\")\n\nprint(\"=== Variable Identity ===\")\na = 256\nb = 256\nprint(f\"a is b for 256: {a is b}\")\nc = 257\nd = 257\nprint(f\"c is d for 257: {c is d}\")\n\nprint(\"=== Type Belongs to Object ===\")\nvar = 42\nprint(f\"var = {var}, type = {type(var).__name__}\")\nvar = \"now a string\"\nprint(f\"var = {var}, type = {type(var).__name__}\")"
  },
  {
    id: "lesson-7",
    number: 7,
    title: "Data Types",
    category: "fundamentals",
    definition: "Python provides a rich set of built-in data types that handle virtually all programming needs without requiring external libraries. These types are categorized into several groups: numeric types (int, float, complex), sequence types (str, list, tuple, range), mapping types (dict), set types (set, frozenset), boolean type (bool), binary types (bytes, bytearray, memoryview), and the None type (NoneType). Python's dynamic typing means variables can hold any type, and the type system is strongly typed — Python won't implicitly coerce types in ways that lose information. Each data type supports specific operations and methods, and understanding when to use each type is fundamental to writing efficient, correct Python code. Mutable types (list, dict, set) can be modified in-place, while immutable types (int, float, str, tuple, frozenset) create new objects when modified.",
    whyInterviewersAsk: "Data types are the building blocks of all Python programs. Interviewers ask about them to verify you understand type characteristics, mutability, and performance implications. Correct type selection affects memory usage, execution speed, and code correctness. Your answer reveals whether you understand the tradeoffs between similar types (list vs tuple, set vs list, dict vs list of pairs).",
    keyPoints: [
      "Numeric types: int (unbounded), float (double-precision IEEE 754), complex (real + imaginary)",
      "Sequence types: str (immutable chars), list (mutable ordered), tuple (immutable ordered), range (immutable numeric sequence)",
      "Mapping type: dict (key-value pairs with hash-based lookup)",
      "Set types: set (mutable unordered unique), frozenset (immutable unordered unique)",
      "Boolean type: bool with values True and False (subclass of int)",
      "NoneType: None represents absence of value, singleton object",
      "Binary types: bytes (immutable), bytearray (mutable), memoryview (buffer protocol access)"
    ],
    deepExplanation: "Python's type system is implemented through a hierarchy of C structs in CPython. Every object begins with a PyObject header containing ob_refcnt (reference count) and ob_type (pointer to the type object). The type object (PyTypeObject) defines the object's behavior through function pointers for operations like __add__, __len__, __iter__, etc. When you call len(x), Python looks up x.__len__ through the type's tp_as_sequence or tp_as_mapping structure. Numeric types have special considerations: int objects in CPython are variable-length for arbitrary precision (PyLongObject stores digits in base 2^30). Small integers (-5 to 257) are pre-allocated and cached for performance. Float objects are double-precision IEEE 754 values, subject to floating-point arithmetic limitations (0.1 + 0.2 != 0.3). Sequence types share common operations (indexing, slicing, iteration, len) but differ fundamentally in mutability and implementation. Lists are dynamic arrays with O(1) amortized append but O(n) insert at beginning. Tuples are fixed-size arrays stored compactly, making them more memory-efficient. Strings are immutable sequences of Unicode code points stored internally as flexible representations (one, two, or four bytes per character depending on content) for memory efficiency. Dicts use hash tables with open addressing and offer O(1) average-case lookup, insertion, and deletion. Sets use the same hash table mechanism but store only keys without values. Python's duck typing and protocol-based architecture (through dunder methods) allow custom classes to behave like built-in types by implementing the appropriate methods.",
    syntax: "# Python's core data types\nx = 42           # int\npi = 3.14159     # float\nc = 3 + 4j       # complex\n\nname = \"Python\"  # str\nitems = [1, 2, 3] # list\ncoords = (10, 20) # tuple\n\nperson = {\"name\": \"Alice\", \"age\": 30}  # dict\nunique = {1, 2, 3}  # set\nflag = True    # bool\nnothing = None  # NoneType",
    practicalExamples: [
      {
        title: "Mutable vs Immutable Types",
        explanation: "Demonstrates the fundamental difference between mutable objects and immutable objects.",
        code: "numbers = [1, 2, 3]\nnumbers.append(4)\nprint(f\"List after append: {numbers}\")\n\ncoords = (10, 20)\nnew_coords = coords + (30,)\nprint(f\"Original tuple: {coords}\")\nprint(f\"New tuple: {new_coords}\")\n\ntext = \"hello\"\nmodified = text.upper()\nprint(f\"Original: {text}\")\nprint(f\"Modified: {modified}\")"
      },
      {
        title: "Type Characteristics and Operations",
        explanation: "Explores unique characteristics of each core data type.",
        code: "print(f\"Large int: {2**1000}\")\nprint(f\"Float precision: {0.1 + 0.2}\")\n\ntext = \"Python programming\"\nprint(f\"Slicing: {text[0:6]}\")\nprint(f\"Reversed: {text[::-1]}\")\n\nvalid_dict = {1: \"int\", \"key\": \"str\", (1, 2): \"tuple\"}\n\na = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(f\"Union: {a | b}\")\nprint(f\"Intersection: {a & b}\")"
      },
      {
        title: "Type Selection for Performance",
        explanation: "Compares different data types for common operations to demonstrate when each type excels.",
        code: "import timeit\n\nprint(f\"List creation: {timeit.timeit('[1,2,3,4,5]', number=1000000):.4f}s\")\nprint(f\"Tuple creation: {timeit.timeit('(1,2,3,4,5)', number=1000000):.4f}s\")\n\nsetup = \"numbers_list = list(range(100000)); numbers_set = set(range(100000))\"\nlist_test = timeit.timeit('99999 in numbers_list', setup=setup, number=1000)\nset_test = timeit.timeit('99999 in numbers_set', setup=setup, number=1000)\nprint(f\"List membership: {list_test:.4f}s\")\nprint(f\"Set membership: {set_test:.4f}s\")"
      }
    ],
    output: "List after append: [1, 2, 3, 4]\nOriginal tuple: (10, 20)\nNew tuple: (10, 20, 30)\nOriginal: hello\nModified: HELLO",
    visualDiagram: [
      "Python Data Type Hierarchy",
      "  |",
      "  +-- Numeric: int | float | complex",
      "  +-- Sequence: str | list | tuple | range",
      "  +-- Mapping: dict",
      "  +-- Set: set | frozenset",
      "  +-- Boolean: bool (True | False)",
      "  +-- Binary: bytes | bytearray | memoryview",
      "  +-- None: NoneType (None)",
      "  |",
      "  +-- Mutable: list, dict, set, bytearray",
      "  +-- Immutable: int, float, str, tuple, frozenset, bytes"
    ],
    realProjectExample: "A real-time analytics platform processes millions of events per second. The team chose frozenset for immutable configuration data needing fast membership testing across threads, avoiding synchronization overhead. Lists with O(n) membership were replaced with sets for O(1) lookups in hot paths. Tuples were used for fixed coordinate data, reducing memory usage by 40% compared to lists. This type-level optimization was essential for meeting latency requirements.",
    interviewAnswer: {
      short: "Python's core data types include int, float, complex, str, list, tuple, dict, set, frozenset, bool, NoneType, and binary types.",
      detailed: "Python provides numeric types (int with arbitrary precision, float as IEEE 754 double, complex), sequence types (immutable str and tuple, mutable list), mapping type (dict with hash-table lookup), set types (mutable set, immutable frozenset), bool (subclass of int), NoneType (singleton), and binary types. Mutable types can be modified in-place; immutable types require new object creation for changes."
    },
    commonMistakes: [
      "Using a list when a set would provide O(1) membership testing",
      "Using a list when data should be immutable (use tuple instead)",
      "Expecting dict keys to maintain insertion order before Python 3.7",
      "Modifying a set or dict while iterating over it, causing RuntimeError"
    ],
    bestPractices: [
      "Use tuple for fixed collections, list for homogeneous variable-length data",
      "Use set for unique-item collections with frequent membership testing",
      "Use dict for key-value associations; leverage collections.defaultdict for missing keys",
      "Prefer immutable types (tuple, frozenset) when data should not change"
    ],
    performanceTips: [
      "Set and dict membership tests are O(1) average; list and tuple are O(n)",
      "Tuple creation is slightly faster than list creation due to simpler memory allocation",
      "Use __slots__ in classes to save memory when creating many instances"
    ],
    versionCompatibility: "Dicts maintain insertion order as of Python 3.7 (implementation detail in 3.6). f-strings in Python 3.6+. The matrix multiplication operator @ was added in Python 3.5. dict views are available since Python 3.0.",
    relatedLessons: ["lesson-8", "lesson-19"],
    practiceQuestions: [
      {
        question: "What is the difference between a list and a tuple?",
        answer: "Lists are mutable with dynamic sizing, while tuples are immutable with fixed size. Tuples are more memory-efficient and can be used as dictionary keys. Lists use square brackets, tuples use parentheses."
      },
      {
        question: "Why can't lists be used as dictionary keys?",
        answer: "Dictionary keys must be hashable. Lists are mutable, so their hash could change if modified. Immutable types like strings, tuples (of hashable items), and frozensets are hashable."
      },
      {
        question: "What is the difference between a set and a frozenset?",
        answer: "set is mutable — elements can be added or removed. frozenset is immutable — once created, its contents cannot change. frozenset is hashable and can be used as a dictionary key."
      },
      {
        question: "How does Python handle arbitrary precision integers?",
        answer: "Python's int type uses variable-length representation storing digits in base 2^30. There is no overflow — integers grow until memory is exhausted. This contrasts with C ints which overflow at a fixed size."
      },
      {
        question: "What are the numeric type conversion rules in Python?",
        answer: "Python follows int -> float -> complex coercion. When mixing types, the narrower type is converted to the wider type. Explicit conversion uses int(), float(), complex()."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Type Detective",
        description: "Write a function that accepts any value and returns its type category (numeric, sequence, mapping, set, boolean, none, or other).",
        solution: "def categorize(value):\n    if isinstance(value, bool):\n        return \"boolean\"\n    if isinstance(value, (int, float, complex)):\n        return \"numeric\"\n    if isinstance(value, (str, list, tuple, range)):\n        return \"sequence\"\n    if isinstance(value, dict):\n        return \"mapping\"\n    if isinstance(value, (set, frozenset)):\n        return \"set\"\n    if value is None:\n        return \"none\"\n    if isinstance(value, (bytes, bytearray)):\n        return \"binary\"\n    return \"other\"\n\nprint(categorize(42))\nprint(categorize(\"hello\"))\nprint(categorize(None))"
      },
      {
        difficulty: "medium",
        title: "Memory Usage Reporter",
        description: "Write a function that takes a list of objects and returns memory usage of each type using sys.getsizeof.",
        solution: "import sys\n\ndef memory_report():\n    data = [\n        (\"list of 1000 ints\", list(range(1000))),\n        (\"tuple of 1000 ints\", tuple(range(1000))),\n        (\"set of 1000 ints\", set(range(1000))),\n        (\"frozenset of 1000 ints\", frozenset(range(1000))),\n        (\"dict 1000 pairs\", {i: i for i in range(1000)})\n    ]\n    for name, obj in data:\n        size = sys.getsizeof(obj)\n        print(f\"{name:30s}: base={size:>6} bytes\")\n\nmemory_report()"
      },
      {
        difficulty: "hard",
        title: "Custom Type Validator",
        description: "Write a function that validates a complex nested data structure against a schema of expected types.",
        solution: "def validate(data, schema, path=\"\"):\n    if isinstance(schema, type):\n        if not isinstance(data, schema):\n            return [f\"{path}: expected {schema.__name__}, got {type(data).__name__}\"]\n        return []\n    if isinstance(schema, dict):\n        errors = []\n        for key, sub_schema in schema.items():\n            if key not in data:\n                errors.append(f\"{path}.{key}: missing\")\n            else:\n                errors.extend(validate(data[key], sub_schema, f\"{path}.{key}\"))\n        return errors\n    if isinstance(schema, list) and len(schema) == 1:\n        errors = []\n        if not isinstance(data, list):\n            return [f\"{path}: expected list\"]\n        for i, item in enumerate(data):\n            errors.extend(validate(item, schema[0], f\"{path}[{i}]\"))\n        return errors\n    return []\n\nschema = {\"name\": str, \"age\": int, \"scores\": [int]}\ndata = {\"name\": \"Alice\", \"age\": \"thirty\", \"scores\": [85, \"A\"]}\nfor error in validate(data, schema):\n    print(error)"
      }
    ],
    summary: "Python's built-in data types cover numeric, sequence, mapping, set, boolean, binary, and none categories. Understanding mutability, performance characteristics, and appropriate use cases for each type is fundamental to writing efficient Python code.",
    keyTakeaways: [
      "int has arbitrary precision; float is IEEE 754 double with precision limitations",
      "list is mutable with O(1) append; tuple is immutable and memory-efficient",
      "dict and set use hash tables for O(1) average-case operations",
      "Mutable types cannot be dictionary keys; immutable equivalents can",
      "Choose types based on mutability needs, membership testing frequency, and memory constraints",
      "Type selection directly impacts performance — use the right type for the right operation"
    ],
    playgroundCode: "# Data Types Playground\nimport sys\n\nprint(\"=== Numeric Types ===\")\nprint(f\"int: {type(42)}\")\nprint(f\"float: {type(3.14)}\")\nprint(f\"complex: {type(3+4j)}\")\nprint(f\"Large int: {2**100}\")\n\nprint(\"=== Sequence Types ===\")\nprint(f\"str: {type('hello')}\")\nprint(f\"list: {type([1, 2, 3])}\")\nprint(f\"tuple: {type((1, 2, 3))}\")\nprint(f\"range: {type(range(5))}\")\n\nprint(\"=== Mapping & Set ===\")\nprint(f\"dict: {type({'a': 1})}\")\nprint(f\"set: {type({1, 2, 3})}\")\nprint(f\"frozenset: {type(frozenset([1, 2]))}\")\n\nprint(\"=== Special Types ===\")\nprint(f\"bool: {type(True)}\")\nprint(f\"NoneType: {type(None)}\")\nprint(f\"bytes: {type(b'hello')}\")\n\nprint(\"=== Mutability Test ===\")\nitems = [1, 2, 3]\nitems.append(4)\nprint(f\"Mutable list: {items}\")\n\nitems = (1, 2, 3)\nprint(f\"Immutable tuple: {items}\")"
  },
{
    id: "lesson-8",
    number: 8,
    title: "Type Conversion",
    category: "fundamentals",
    definition: "Type conversion, also called type casting, is the process of converting a value from one data type to another. Python supports two categories of type conversion: implicit and explicit. Implicit conversion, also known as coercion, happens automatically when Python converts one type to another without programmer intervention — for example, when adding an int and a float, Python automatically converts the int to a float. Explicit conversion requires calling built-in functions like int(), float(), str(), list(), tuple(), set(), and dict() to deliberately convert between types. Python's type conversion is closely tied to its strong typing system — the language will not implicitly perform conversions that could lose data or produce unexpected results.",
    whyInterviewersAsk: "Type conversion questions test your understanding of Python's type system and data handling. Interviewers want to see that you know when Python handles conversions automatically, when explicit conversion is needed, and what errors to expect. This is particularly important for data processing, input validation, and writing robust code that handles diverse data sources correctly.",
    keyPoints: [
      "Implicit conversion (coercion) happens automatically for safe type promotions like int to float",
      "Explicit conversion uses constructor functions: int(), float(), str(), bool(), list(), tuple(), set(), dict()",
      "Python is strongly typed — it won't implicitly convert incompatible types (e.g., string to int)",
      "Lossy conversions (float to int) truncate toward zero, never round",
      "String-to-number conversion raises ValueError for invalid input",
      "Container type conversions (list to set, tuple to list) create new collections with copied elements",
      "Custom objects can define __int__, __float__, __str__, __bool__ for conversion support"
    ],
    deepExplanation: "Type conversion in Python operates through a well-defined protocol involving special methods (dunder methods) on objects. When you call int(x), Python first checks if x has an __int__() method and calls it; if not, it tries __index__(); if neither exists, it falls back to __trunc__() for float-like objects. Similarly, float(x) looks for __float__(), str(x) calls __str__(), and bool(x) uses __bool__() (falling back to __len__() if __bool__ is not defined). Implicit conversion primarily occurs in arithmetic operations through Python's numeric coercion rules. When types differ, Python converts the narrower type to the wider type following the hierarchy: int -> float -> complex. For example, in 3 + 4.5, the int 3 is converted to 3.0 before addition. This coercion is built into the numeric type objects and ensures mathematical operations behave as expected. The bool type is a subclass of int, with True == 1 and False == 0, allowing implicit conversion of booleans in arithmetic contexts — but this can be a source of subtle bugs. Container type conversions involve creating new container objects and populating them by iterating over the source. list((1, 2, 3)) creates a new list from the tuple elements. set([1, 2, 2, 3]) removes duplicates during conversion. dict() accepts an iterable of key-value pairs, keyword arguments, or another mapping. The str() conversion calls __repr__() if __str__() is not defined, making it the most general conversion. Type conversion has performance implications: repeated conversions in loops can be expensive, and converting large containers creates entirely new data structures with O(n) time and memory complexity.",
    syntax: "# Explicit type conversion functions\nint_value = int(\"42\")\nfloat_value = float(\"3.14\")\nstring_val = str(123)\nlist_from_tuple = list((1, 2, 3))\ntuple_from_list = tuple([1, 2, 3])\nset_from_list = set([1, 2, 2, 3])\nbool_val = bool(1)",
    practicalExamples: [
      {
        title: "Implicit vs Explicit Conversion",
        explanation: "Demonstrates when Python automatically converts types and when explicit conversion is required.",
        code: "result = 3 + 4.5\nprint(f\"int + float = {result} (type: {type(result).__name__})\")\n\nresult = True + 2\nprint(f\"bool + int = {result} (type: {type(result).__name__})\")\n\nresult = int(\"42\") + 8\nprint(f\"Converted string + int = {result}\")"
      },
      {
        title: "Safe Input Parsing with Error Handling",
        explanation: "Shows robust patterns for converting user input with proper error handling.",
        code: "def safe_int(value):\n    try:\n        return int(value)\n    except (ValueError, TypeError):\n        return None\n\ndef safe_float(value):\n    try:\n        return float(value)\n    except (ValueError, TypeError):\n        return None\n\ntests = [\"42\", \"3.14\", \"abc\", None, \"1,000\"]\nfor test in tests:\n    result = safe_int(test)\n    print(f\"safe_int({test!r}) = {result}\")\n\ndef parse_number(text):\n    cleaned = text.replace(\",\", \"\").replace(\"$\", \"\")\n    if \".\" in cleaned:\n        return safe_float(cleaned)\n    return safe_int(cleaned)\n\nprint(f\"parse_number('$1,234.56') = {parse_number('$1,234.56')}\")"
      },
      {
        title: "Container Type Conversions",
        explanation: "Demonstrates converting between container types and implications for data uniqueness and ordering.",
        code: "numbers = [1, 2, 2, 3, 3, 3, 4]\nunique = set(numbers)\nprint(f\"Original list: {numbers}\")\nprint(f\"Set (unique, unordered): {unique}\")\n\nordered = list(sorted(unique))\nprint(f\"Sorted list: {ordered}\")\n\nword = \"Python\"\nchars = list(word)\nprint(f\"String '{word}' to list: {chars}\")\n\npairs = [[\"name\", \"Alice\"], [\"age\", 30], [\"city\", \"NYC\"]]\ndictionary = dict(pairs)\nprint(f\"List of pairs to dict: {dictionary}\")\n\nitems = list(dictionary.items())\nprint(f\"Dict to list of tuples: {items}\")"
      }
    ],
    output: "int + float = 7.5 (type: float)\nbool + int = 3 (type: int)\nConverted string + int = 50",
    visualDiagram: [
      "Type Conversion Flow",
      "  |",
      "  +-- Implicit (Coercion): Automatic, safe only",
      "  |     int -> float -> complex",
      "  |     bool -> int (True=1, False=0)",
      "  |",
      "  +-- Explicit (Casting): Manual, may lose data",
      "  |     int(\"42\")     str -> int",
      "  |     float(\"3.14\") str -> float",
      "  |     str(123)      int -> str",
      "  |     list((1,2,3)) tuple -> list",
      "  |     bool(1)       int -> bool",
      "  |",
      "  +-- Conversion Errors",
      "        int(\"abc\")   -> ValueError",
      "        int(None)    -> TypeError"
    ],
    realProjectExample: "An ETL pipeline processing CSV files from various sources needs robust type conversion. Source data arrives as strings, and each column has a defined target type (int, float, datetime). The pipeline uses a schema-driven approach with registered conversion functions and error handlers, converting millions of values per batch. A custom convert() function with fallback strategies handles malformed data gracefully, ensuring pipeline resilience without manual data cleaning between runs.",
    interviewAnswer: {
      short: "Python supports implicit type conversion (coercion) for safe numeric promotions and explicit conversion via constructor functions like int(), float(), str(), list(), and dict().",
      detailed: "Implicit conversion automatically promotes narrower types to wider types (int to float, float to complex, bool to int) during operations. Explicit conversion uses type constructor functions and is required when converting between incompatible types like string to number. Python's strong typing prevents dangerous implicit conversions, raising TypeError instead. Conversions can raise ValueError for invalid input and require proper error handling."
    },
    commonMistakes: [
      "Relying on implicit conversion of strings in operations expecting numbers (e.g., '5' * 3 produces '555' not 15)",
      "Not handling ValueError when converting user input to numbers",
      "Assuming float to int conversion rounds — it truncates toward zero (int(3.9) == 3)",
      "Forgetting that bool is a subclass of int, so True + True == 2, which can cause subtle logic errors"
    ],
    bestPractices: [
      "Always validate and handle exceptions when converting user input or external data",
      "Use try/except blocks for conversion that may fail, with appropriate fallback values",
      "Prefer explicit conversion over relying on implicit coercion for clarity",
      "Use isinstance() checks before conversion when dealing with heterogeneous data"
    ],
    performanceTips: [
      "Avoid repeated type conversions in loops — convert once and reuse the converted value",
      "int() and float() are fast C operations; string parsing is the bottleneck",
      "Container conversions (list to set, etc.) create new objects with O(n) cost"
    ],
    versionCompatibility: "The int() constructor accepts arbitrary bases with the base parameter. Python 3.10 added int() support for integer strings with underscores (int('1_000')). Python 3.11 improved error messages for type conversion failures.",
    relatedLessons: ["lesson-7", "lesson-9"],
    practiceQuestions: [
      {
        question: "What is the difference between implicit and explicit type conversion?",
        answer: "Implicit conversion (coercion) happens automatically for safe type promotions like int to float. Explicit conversion requires calling functions like int() or float() for potentially incompatible conversions such as parsing a number from a string."
      },
      {
        question: "What happens when you convert a float to an int?",
        answer: "The float is truncated toward zero — the decimal part is discarded. int(3.9) returns 3, not 4. Use round() first if rounding is desired."
      },
      {
        question: "Why does int('42') work but int('42.5') raise ValueError?",
        answer: "The int() constructor for strings expects a valid integer literal. '42.5' is a float literal. Use float('42.5') first, then convert to int if needed."
      },
      {
        question: "How does Python handle Boolean conversion in arithmetic?",
        answer: "bool is a subclass of int, with True == 1 and False == 0. Booleans are implicitly converted to integers in arithmetic. True + True evaluates to 2."
      },
      {
        question: "What is the conversion behavior of bool() for different types?",
        answer: "bool() returns False for zero numeric values, empty collections, None, and False. All other values return True, including non-empty strings and non-zero numbers."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Temperature Converter",
        description: "Write a function that converts a temperature string like '32F' or '100C' to the other scale.",
        solution: "def convert_temperature(temp_str):\n    value = float(temp_str[:-1])\n    scale = temp_str[-1].upper()\n    if scale == 'C':\n        result = value * 9/5 + 32\n        return f\"{result:.1f}F\"\n    elif scale == 'F':\n        result = (value - 32) * 5/9\n        return f\"{result:.1f}C\"\n    return \"Invalid input\"\n\nprint(convert_temperature(\"100C\"))\nprint(convert_temperature(\"212F\"))"
      },
      {
        difficulty: "medium",
        title: "Safe Number Parser",
        description: "Write a function that parses a string into int or float, handling commas, currency symbols, and whitespace.",
        solution: "def parse_number(text):\n    if not isinstance(text, str):\n        return None\n    cleaned = text.strip().replace(\",\", \"\").replace(\"$\", \"\").replace(\" \", \"\")\n    if not cleaned:\n        return None\n    try:\n        if \".\" in cleaned:\n            return float(cleaned)\n        return int(cleaned)\n    except ValueError:\n        return None\n\nprint(parse_number(\"$1,234.56\"))\nprint(parse_number(\"42\"))\nprint(parse_number(\"  3.14  \"))\nprint(parse_number(\"abc\"))"
      },
      {
        difficulty: "hard",
        title: "Schema-based Type Coercion",
        description: "Write a function that takes raw string values and a schema list of target types, returning converted values with error reporting.",
        solution: "def coerce_types(values, schema):\n    results = []\n    for i, (value, target_type) in enumerate(zip(values, schema)):\n        try:\n            if target_type == int:\n                results.append(int(value))\n            elif target_type == float:\n                results.append(float(value))\n            elif target_type == bool:\n                results.append(value.lower() in ('true', '1', 'yes'))\n            elif target_type == str:\n                results.append(str(value))\n            else:\n                results.append(target_type(value))\n        except (ValueError, TypeError) as e:\n            results.append({\"error\": str(e), \"index\": i, \"value\": value})\n    return results\n\nraw = [\"42\", \"3.14\", \"true\", \"hello\", \"invalid_int\"]\nschema = [int, float, bool, str, int]\nprint(coerce_types(raw, schema))"
      }
    ],
    summary: "Type conversion in Python includes implicit coercion for safe numeric promotions and explicit conversion via type constructor functions. Understanding conversion behavior, error handling, and performance implications is essential for robust data processing.",
    keyTakeaways: [
      "Implicit conversion only promotes types safely (int -> float -> complex, bool -> int)",
      "Explicit conversion functions (int(), float(), str(), etc.) handle cross-type conversions",
      "Float-to-int truncates toward zero; use round() for rounding",
      "String-to-number conversion raises ValueError for invalid input",
      "Container conversions create new objects with copied elements",
      "bool conversion: zero, None, empty are False; everything else is True"
    ],
    playgroundCode: "# Type Conversion Playground\n\nprint(\"=== Implicit Conversion ===\")\nprint(f\"int + float: {3 + 4.5}\")\nprint(f\"int + complex: {3 + (4+5j)}\")\nprint(f\"bool + int: {True + 2}\")\n\nprint(\"=== Explicit Conversion ===\")\nprint(f\"int('42'): {int('42')}\")\nprint(f\"float('3.14'): {float('3.14')}\")\nprint(f\"str(123): {str(123)}\")\nprint(f\"bool(1): {bool(1)}\")\nprint(f\"bool(0): {bool(0)}\")\nprint(f\"bool(''): {bool('')}\")\nprint(f\"bool('hello'): {bool('hello')}\")\n\nprint(\"=== Container Conversion ===\")\nprint(f\"list((1,2,3)): {list((1, 2, 3))}\")\nprint(f\"tuple([1,2,3]): {tuple([1, 2, 3])}\")\nprint(f\"set([1,2,2,3]): {set([1, 2, 2, 3])}\")\n\nprint(\"=== Conversion Traps ===\")\nprint(f\"int(3.9): {int(3.9)}\")\nprint(f\"round(3.9): {round(3.9)}\")"
  },
  {
    id: "lesson-9",
    number: 9,
    title: "Input and Output",
    category: "fundamentals",
    definition: "Input and output (I/O) operations are how Python programs interact with users, files, and external systems. The built-in input() function reads a line of text from the user via the console, always returning a string. The print() function outputs data to the console, automatically converting objects to strings and adding a newline. Beyond basic console I/O, Python provides comprehensive file handling through the open() function, which returns file objects supporting reading (r), writing (w), appending (a), and binary modes. Python's I/O system is built on streams and file-like objects that implement the buffer protocol, enabling consistent handling of console, file, network, and in-memory data sources.",
    whyInterviewersAsk: "I/O operations are fundamental to virtually every program. Interviewers ask this to assess your understanding of stream handling, encoding, buffering, and resource management. Proper I/O handling demonstrates production-ready coding practices including context managers, error handling, and encoding awareness.",
    keyPoints: [
      "input() reads a line from stdin as a string; prompt string is optional",
      "print() outputs to stdout with customizable separator (sep), end character, and file destination",
      "open() returns file objects with modes: 'r', 'w', 'a', 'b', '+' for different access patterns",
      "Context managers (with statement) ensure proper resource cleanup for file operations",
      "File encoding matters — specify encoding parameter when opening text files (UTF-8 recommended)",
      "StringIO and BytesIO provide in-memory file-like objects for testing and data processing",
      "sys.stdin, sys.stdout, sys.stderr provide direct access to standard streams"
    ],
    deepExplanation: "Python's I/O architecture is layered for flexibility and performance. At the highest level, the built-in input() and print() functions operate on the standard streams (stdin, stdout, stderr). input() calls sys.stdin.readline() internally, stripping the trailing newline. print() writes to sys.stdout, calling write() on each argument and adding the separator and end character. Both functions handle text encoding through the stream's encoding attribute. File I/O through open() returns a file object with multiple layers. The top layer is a TextIOWrapper (for text mode) or BufferedWriter/BufferedReader (for binary mode). These sit on top of a buffered layer that manages internal buffers to reduce system calls, which sits on top of the raw FileIO layer that makes operating system calls. This layered architecture allows efficient I/O: data is buffered in user-space memory and written to disk in optimally-sized chunks. The default buffer size is 8192 bytes. The 'b' mode disables text encoding/decoding, providing raw bytes essential for binary files like images. When the with statement exits, it calls the file object's __exit__ method, which flushes buffers and closes the underlying file descriptor, preventing resource leaks. Python uses universal newline mode by default: when reading, \\r\\n, \\r, and \\n are all translated to \\n; when writing, \\n is translated to the OS-specific newline (\\r\\n on Windows). The io module's StringIO and BytesIO classes create in-memory buffers that support the same interface as file objects, enabling testing without actual file system access and building strings efficiently. For large I/O operations, reading and writing in chunks or using memory-mapped files (mmap module) can significantly improve performance.",
    syntax: "# Basic input and output\nname = input(\"Enter your name: \")\nprint(f\"Hello, {name}!\")\n\nwith open(\"data.txt\", \"r\", encoding=\"utf-8\") as f:\n    content = f.read()\n\nwith open(\"output.txt\", \"w\") as f:\n    f.write(\"Hello, World!\")",
    practicalExamples: [
      {
        title: "User Input with Validation",
        explanation: "Demonstrates robust input handling with validation loops and error recovery.",
        code: "def get_number(prompt):\n    while True:\n        try:\n            return float(input(prompt))\n        except ValueError:\n            print(\"Invalid input. Please enter a number.\")\n\nage = get_number(\"Enter your age: \")\nprint(f\"You are {age} years old.\")\n\nimport getpass\npassword = getpass.getpass(\"Enter password: \")\nprint(f\"Password length: {len(password)} characters\")"
      },
      {
        title: "File Reading Techniques",
        explanation: "Shows different approaches to reading file contents for various scenarios.",
        code: "with open(\"sample.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Line 1: Python is great\\n\")\n    f.write(\"Line 2: File I/O is powerful\\n\")\n    f.write(\"Line 3: Context managers rock\\n\")\n\nwith open(\"sample.txt\", \"r\", encoding=\"utf-8\") as f:\n    content = f.read()\nprint(f\"Full content:\\n{content}\")\n\nprint(\"Line by line:\")\nwith open(\"sample.txt\", \"r\", encoding=\"utf-8\") as f:\n    for line_num, line in enumerate(f, 1):\n        print(f\"{line_num}: {line.strip()}\")\n\nwith open(\"sample.txt\", \"r\") as f:\n    lines = f.readlines()\nprint(f\"Lines as list: {lines}\")"
      },
      {
        title: "Customizing print() Behavior",
        explanation: "Demonstrates the full power of print() with separators, end characters, and custom output streams.",
        code: "from io import StringIO\nimport sys\n\nprint(\"apple\", \"banana\", \"cherry\", sep=\", \", end=\"!\\n\")\n\nbuffer = StringIO()\nprint(\"Hello, World!\", file=buffer)\nprint(\"Second line\", file=buffer)\ncontent = buffer.getvalue()\nprint(f\"Buffer content: {content!r}\")\n\nprint(\"Before redirect\")\nwith StringIO() as buf:\n    old_stdout = sys.stdout\n    sys.stdout = buf\n    print(\"This goes to the buffer\")\n    print(\"So does this\")\n    sys.stdout = old_stdout\n    print(f\"Captured: {buf.getvalue()!r}\")\nprint(\"After redirect\")"
      }
    ],
    output: "Full content:\nLine 1: Python is great\nLine 2: File I/O is powerful\nLine 3: Context managers rock\n\nLine by line:\n1: Line 1: Python is great\n2: Line 2: File I/O is powerful\n3: Line 3: Context managers rock",
    visualDiagram: [
      "Python I/O Stream Architecture",
      "  |",
      "  +-- Python Code (input() / print() / file operations)",
      "  |     |",
      "  |     v",
      "  +-- Text Layer (encoding: UTF-8, ASCII, etc.)",
      "  |     |",
      "  |     v",
      "  +-- Buffered Layer (8192 bytes default buffer)",
      "  |     |",
      "  |     v",
      "  +-- Raw Layer (FileIO / OS system calls)",
      "  |     |",
      "  |     v",
      "  +-- Operating System / Hardware"
    ],
    realProjectExample: "A high-volume log processing system reads gigabytes of log files daily using buffered incremental reads. The system iterates over file objects line by line (for line in file), which reads in buffered chunks internally while yielding individual lines, achieving both memory efficiency and processing speed. Each line is parsed and written to multiple output files using separate file handles with configurable buffer sizes, enabling real-time log analysis without loading entire files into memory.",
    interviewAnswer: {
      short: "Python uses input() for console input, print() for output, and open() with context managers for file operations.",
      detailed: "input() reads from stdin as a string. print() outputs to stdout with customizable sep, end, and file parameters. The open() function with with statement manages file resources safely, supporting read/write/append modes and text/binary encoding. Python's I/O uses buffered streams with universal newline support, and the io module provides StringIO for in-memory I/O."
    },
    commonMistakes: [
      "Forgetting to specify encoding='utf-8' when opening files, causing UnicodeDecodeError",
      "Calling read() on extremely large files, loading entire file into memory",
      "Opening files without the with statement, leaving file descriptors open on exceptions",
      "Not stripping newlines from lines read from files (line.strip() is needed)"
    ],
    bestPractices: [
      "Always use with statement (context manager) when opening files for automatic resource cleanup",
      "Specify encoding='utf-8' explicitly when opening text files for cross-platform compatibility",
      "Use line-by-line iteration (for line in file) for large files instead of read() or readlines()",
      "Close files explicitly if not using context managers, especially in long-running applications"
    ],
    performanceTips: [
      "Read files in chunks (file.read(chunk_size)) for binary files instead of line-by-line",
      "Use buffered I/O (default) — Python's buffer size of 8192 is well-tuned for most use cases",
      "Use mmap (memory-mapped files) for random access to large files without loading entirely into memory"
    ],
    versionCompatibility: "Python 3's print() is a function (not a statement like in Python 2). The encoding parameter for open() accepts any standard encoding. Python 3.10 added the 'rb' flag for detecting encoding from BOM.",
    relatedLessons: ["lesson-6", "lesson-14"],
    practiceQuestions: [
      {
        question: "What does the input() function return?",
        answer: "input() always returns a string. If you need numeric input, you must explicitly convert using int() or float() with proper error handling."
      },
      {
        question: "What is the purpose of the with statement in file I/O?",
        answer: "The with statement creates a context manager that ensures the file is properly closed when the block exits, even if an exception occurs. This prevents resource leaks."
      },
      {
        question: "What's the difference between read(), readline(), and readlines()?",
        answer: "read() reads the entire file as a single string. readline() reads one line including newline. readlines() reads all lines into a list. For large files, iterate directly over the file object."
      },
      {
        question: "What are the different file open modes in Python?",
        answer: "'r' (read, default), 'w' (write, truncates), 'a' (append), 'x' (exclusive creation), 'b' (binary), 't' (text, default), '+' (read/write)."
      },
      {
        question: "How does Python handle newlines across different operating systems?",
        answer: "Python uses universal newline mode: \\r\\n, \\r, and \\n are translated to \\n when reading. When writing, \\n is translated to the OS-specific newline."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Greeting Generator",
        description: "Write a program that asks for name and age, then prints when they will turn 100.",
        solution: "from datetime import datetime\n\nname = input(\"What is your name? \")\nage = int(input(\"How old are you? \"))\nyear = datetime.now().year + (100 - age)\nprint(f\"Hello, {name}! You will turn 100 in the year {year}.\")"
      },
      {
        difficulty: "medium",
        title: "File Word Counter",
        description: "Write a function that reads a text file and returns word counts, handling punctuation case-insensitively.",
        solution: "import string\n\ndef word_count(filename):\n    counts = {}\n    with open(filename, 'r', encoding='utf-8') as f:\n        for line in f:\n            words = line.lower().translate(str.maketrans('', '', string.punctuation)).split()\n            for word in words:\n                counts[word] = counts.get(word, 0) + 1\n    return counts\n\nwith open('test.txt', 'w') as f:\n    f.write('Hello world! Hello Python. Python is great.')\nprint(word_count('test.txt'))"
      },
      {
        difficulty: "hard",
        title: "CSV to JSON Converter",
        description: "Write a program that reads a CSV file (with headers) and writes it as a JSON array of objects.",
        solution: "import json\nimport csv\n\ndef csv_to_json(csv_path, json_path):\n    rows = []\n    with open(csv_path, 'r', encoding='utf-8', newline='') as f:\n        reader = csv.DictReader(f)\n        for row in reader:\n            rows.append(row)\n    with open(json_path, 'w', encoding='utf-8') as f:\n        json.dump(rows, f, indent=2)\n    print(f\"Converted {len(rows)} rows\")\n\ncsv_content = \"name,age,city\\nAlice,30,New York\\nBob,25,Los Angeles\\nCharlie,35,Chicago\"\nwith open('test.csv', 'w') as f:\n    f.write(csv_content)\ncsv_to_json('test.csv', 'test.json')\nwith open('test.json') as f:\n    print(f.read())"
      }
    ],
    summary: "Python's I/O system includes console input/output, file operations, and stream handling. The input()/print() functions handle console I/O, while open() with context managers provides safe file operations. Understanding buffering, encoding, and stream layers is essential for robust data processing.",
    keyTakeaways: [
      "input() returns strings — convert explicitly for numeric types",
      "print() accepts sep, end, and file parameters for flexible output formatting",
      "Always use with for file operations to ensure resource cleanup",
      "Specify encoding='utf-8' for cross-platform text file compatibility",
      "Iterate over file objects directly for memory-efficient large file processing",
      "StringIO and BytesIO provide in-memory file-like objects for testing"
    ],
    playgroundCode: "# Input and Output Playground\nimport sys\nfrom io import StringIO\n\nprint(\"=== Console I/O ===\")\nprint(\"Hello, World!\", end=\"\\n\\n\")\nprint(\"Multiple\", \"arguments\", \"with\", \"sep\", sep=\" | \", end=\"\\n\\n\")\n\nprint(\"=== File I/O ===\")\nwith open(\"playground.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"This is a test file.\\n\")\n    f.write(\"Python I/O is flexible.\\n\")\n\nwith open(\"playground.txt\", \"r\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(f\"Read: {line.strip()}\")\n\nprint(\"\\n=== StringIO (in-memory) ===\")\nbuffer = StringIO()\nprint(\"In-memory line 1\", file=buffer)\nprint(\"In-memory line 2\", file=buffer)\nprint(\"Buffer contents:\")\nprint(buffer.getvalue())\n\nprint(\"=== sys.stdout.write() ===\")\nsys.stdout.write(\"Direct write to stdout\\n\")\n\nimport os\nos.remove(\"playground.txt\")"
  },
  {
    id: "lesson-10",
    number: 10,
    title: "Operators",
    category: "fundamentals",
    definition: "Operators in Python are special symbols or keywords that perform operations on operands (values). Python categorizes operators into several groups: arithmetic operators (+, -, *, /, //, %, **) perform mathematical calculations; comparison operators (==, !=, <, >, <=, >=) compare values and return Booleans; logical operators (and, or, not) combine conditional statements; assignment operators (=, +=, -=, etc.) assign values to variables; bitwise operators (&, |, ^, ~, <<, >>) operate on binary representations; membership operators (in, not in) test for sequence membership; and identity operators (is, is not) test object identity. Python also supports operator overloading, allowing custom classes to define their own behavior for operators through special methods.",
    whyInterviewersAsk: "Operators are fundamental to all programming logic. Interviewers ask about operators to assess your understanding of expression evaluation, short-circuit behavior, precedence rules, and subtle differences between similar operators (== vs is, and vs &). Correct operator usage directly affects code correctness, readability, and performance.",
    keyPoints: [
      "Arithmetic: +, -, *, / (float division), // (floor division), % (modulo), ** (exponentiation)",
      "Comparison: ==, !=, <, >, <=, >= — always return bool, chainable (a < b < c)",
      "Logical: and, or, not — short-circuit evaluation, return operand value (not necessarily bool)",
      "Assignment: =, +=, -=, *=, /=, //=, %=, **=, &=, |=, ^=, <<=, >>=",
      "Membership: in, not in — test if value exists in a sequence or collection",
      "Identity: is, is not — test if two references point to the same object",
      "Bitwise: & (AND), | (OR), ^ (XOR), ~ (NOT), << (left shift), >> (right shift)"
    ],
    deepExplanation: "Python's operator system is implemented through a protocol of special methods (dunder methods) on objects. When Python encounters x + y, it calls type(x).__add__(x, y). If that returns NotImplemented, Python then tries type(y).__radd__(y, x). This two-step dispatch enables operator overloading and determines how types interact. The / operator always returns a float (true division), while // performs floor division (rounding down toward negative infinity). This is a common source of confusion: -3 // 2 equals -2 (floor), not -1 (truncation toward zero). The modulo operator % returns the remainder with the same sign as the divisor, consistent with floor division: a = (a // b) * b + (a % b). Comparison operators can be chained arbitrarily: a < b < c is equivalent to a < b and b < c (with b evaluated only once). This chaining is a unique Python feature that makes range checks more readable. Logical operators (and, or) are short-circuiting and return the last evaluated operand, not necessarily a boolean. For example, 0 and 10 returns 0, while 1 or 10 returns 1. This enables idioms like default = user_input or 'default_value'. Bitwise operators work on the binary representation of integers, performing operations bit by bit. The left shift (<<) multiplies by 2 for each shift, while right shift (>>) performs floor division by 2. The in operator calls __contains__() on the container, falling back to __iter__() or __getitem__() iteration if __contains__ is not defined. The is operator compares object identity (memory address via id()), while == compares value equality via __eq__(). Understanding precedence is critical: without parentheses, 2 + 3 * 4 equals 14 (not 20), and 'Value is ' + str(42) requires explicit conversion because + has higher precedence than type conversion.",
    syntax: "# Python operators in action\nx = 10\ny = 3\n\nprint(x + y)   # 13 (addition)\nprint(x / y)   # 3.333... (true division)\nprint(x // y)  # 3 (floor division)\nprint(x ** y)  # 1000 (exponentiation)\nprint(x % y)   # 1 (modulo)\n\n# Comparison chaining\nprint(1 < x < 20)  # True\n\n# Logical short-circuit\nprint(0 and 10)  # 0\nprint(1 or 10)   # 1",
    practicalExamples: [
      {
        title: "Arithmetic and Division Behavior",
        explanation: "Demonstrates Python's division operators and the critical difference between true division and floor division.",
        code: "print(f\"10 / 3  = {10 / 3} (type: {type(10/3).__name__})\")\nprint(f\"10 // 3 = {10 // 3} (floor division)\")\nprint(f\"-10 // 3 = {-10 // 3} (floor!)\")\nprint(f\"10 % 3  = {10 % 3} (modulo)\")\nprint(f\"-10 % 3 = {-10 % 3} (consistent with floor)\")\nprint(f\"10 ** 3 = {10 ** 3} (exponentiation)\")\n\n# Division by zero\n# print(10 / 0)  # ZeroDivisionError"
      },
      {
        title: "Short-Circuit Evaluation",
        explanation: "Shows how logical operators short-circuit and return the last evaluated operand.",
        code: "def check(value, name):\n    print(f\"  Evaluating {name} = {value}\")\n    return value\n\nprint(\"and short-circuit:\")\nresult = check(False, \"A\") and check(True, \"B\")\nprint(f\"  Result: {result}\\n\")\n\nprint(\"or short-circuit:\")\nresult = check(True, \"A\") or check(True, \"B\")\nprint(f\"  Result: {result}\\n\")\n\n# Practical idioms\ndefault_name = \"\" or \"Guest\"\nprint(f\"Default name: {default_name}\")\n\nuser_input = \"\"\nsafe_value = user_input or \"fallback\"\nprint(f\"Safe value: {safe_value}\")"
      },
      {
        title: "Identity vs Equality and Membership",
        explanation: "Demonstrates the critical difference between == (value equality) and is (object identity), plus membership testing.",
        code: "a = [1, 2, 3]\nb = [1, 2, 3]\nc = a\n\nprint(f\"a == b: {a == b}\")  # True (same value)\nprint(f\"a is b: {a is b}\")  # False (different objects)\nprint(f\"a is c: {a is c}\")  # True (same object)\n\n# Integer caching quirk\nprint(f\"\\n256 is 256: {256 is 256}\")    # True (cached)\nprint(f\"257 is 257: {257 is 257}\")    # False! (not cached)\n\n# Membership\nfruits = [\"apple\", \"banana\", \"cherry\"]\nprint(f\"\\n'apple' in fruits: {'apple' in fruits}\")\nprint(f\"'grape' not in fruits: {'grape' not in fruits}\")\n\n# String membership\nprint(f\"'th' in 'Python': {'th' in 'Python'}\")"
      }
    ],
    output: "10 / 3  = 3.3333333333333335 (type: float)\n10 // 3 = 3 (floor division)\n-10 // 3 = -4 (floor!)\n10 % 3  = 1 (modulo)\n-10 % 3 = 2 (consistent with floor)\n10 ** 3 = 1000 (exponentiation)",
    visualDiagram: [
      "Python Operator Precedence (high to low)",
      "  |",
      "  1. **  (exponentiation)",
      "  2. ~ + - (bitwise NOT, unary plus/minus)",
      "  3. * / // % (multiplication, division, floor, modulo)",
      "  4. + - (addition, subtraction)",
      "  5. << >> (bitwise shifts)",
      "  6. & (bitwise AND)",
      "  7. ^ (bitwise XOR)",
      "  8. | (bitwise OR)",
      "  9. == != < > <= >= (comparisons)",
      " 10. not (logical NOT)",
      " 11. and (logical AND)",
      " 12. or (logical OR)"
    ],
    realProjectExample: "A data validation pipeline uses chained comparisons (if min <= value <= max) and short-circuit evaluation extensively. The expression if value and value > threshold and value in valid_set uses short-circuiting to safely check existence before comparison and membership. This pattern prevents AttributeError when value is None and avoids unnecessary processing, improving both safety and performance in the validation logic.",
    interviewAnswer: {
      short: "Python operators include arithmetic, comparison, logical, assignment, bitwise, membership, and identity operators, with operator overloading via dunder methods.",
      detailed: "Python provides arithmetic (+, -, *, /, //, %, **), comparison (==, !=, <, >, <=, >= with chaining), logical (and, or, not with short-circuit), assignment (= with augmented forms), bitwise (&, |, ^, ~, <<, >>), membership (in, not in), and identity (is, is not) operators. The / operator always returns float, // performs floor division, and logical operators return the last evaluated operand, not necessarily a boolean."
    },
    commonMistakes: [
      "Using is instead of == for value comparison (is checks identity, not equality)",
      "Forgetting that / always returns float, even when dividing integers that divide evenly",
      "Expecting -3 // 2 to equal -1 (it's -2 because floor division rounds toward negative infinity)",
      "Not understanding that logical operators return operand values, not bool: 0 and 10 returns 0"
    ],
    bestPractices: [
      "Use parentheses to make operator precedence explicit, especially in complex expressions",
      "Use == for value comparison and is only for singleton comparison (None, True, False)",
      "Leverage chained comparisons (a < b < c) for cleaner range checks",
      "Use short-circuit evaluation for safe access patterns: if obj and obj.attr"
    ],
    performanceTips: [
      "Short-circuit evaluation can avoid expensive computations: if costly() and cheap():",
      "Membership testing with sets is O(1) vs O(n) for lists — use set for large membership checks",
      "Augmented assignment (x += 1) is slightly more efficient than x = x + 1"
    ],
    versionCompatibility: "The @ operator for matrix multiplication was added in Python 3.5. The walrus operator (:=) for assignment expressions was added in Python 3.8. PEP 461 added % formatting for bytes in Python 3.5.",
    relatedLessons: ["lesson-6", "lesson-7"],
    practiceQuestions: [
      {
        question: "What is the difference between / and // in Python?",
        answer: "/ performs true division and always returns a float (e.g., 5/2 = 2.5). // performs floor division that rounds down to the nearest integer (e.g., 5//2 = 2, -5//2 = -3)."
      },
      {
        question: "What is short-circuit evaluation in logical operators?",
        answer: "Short-circuit evaluation means Python stops evaluating logical expressions as soon as the result is determined. For 'and', if the left operand is False, the right operand is not evaluated. For 'or', if the left operand is True, the right operand is not evaluated."
      },
      {
        question: "What is the difference between == and is?",
        answer: "== checks value equality by calling __eq__() on the objects. 'is' checks object identity by comparing memory addresses (id()). Use == for value comparison and 'is' for checking singletons like None."
      },
      {
        question: "What does the modulo operator return with negative numbers?",
        answer: "Python's % returns a remainder with the same sign as the divisor. This is consistent with floor division: a = (a // b) * b + (a % b). For example, -7 % 3 = 2, not -1."
      },
      {
        question: "What is operator overloading in Python?",
        answer: "Operator overloading allows custom classes to define behavior for built-in operators by implementing dunder methods like __add__, __sub__, __eq__, __lt__, etc. This enables user-defined objects to support arithmetic, comparison, and other operations."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Even or Odd",
        description: "Write a function using the modulo operator to determine if a number is even or odd.",
        solution: "def even_or_odd(n):\n    return \"even\" if n % 2 == 0 else \"odd\"\n\nprint(even_or_odd(42))\nprint(even_or_odd(17))"
      },
      {
        difficulty: "medium",
        title: "Chained Comparison Validator",
        description: "Write a function that validates a score is between 0 and 100 using chained comparison, and also checks if it's a 'pass' (>= 50) or 'fail'.",
        solution: "def validate_score(score):\n    if not (0 <= score <= 100):\n        return \"Invalid score\"\n    return \"Pass\" if score >= 50 else \"Fail\"\n\nprint(validate_score(75))\nprint(validate_score(30))\nprint(validate_score(150))"
      },
      {
        difficulty: "hard",
        title: "Short-Circuit Expression Evaluator",
        description: "Write a function that safely evaluates a chain of attribute accesses using short-circuit and/or operators without try/except.",
        solution: "class Person:\n    def __init__(self, name, job=None):\n        self.name = name\n        self.job = job\n\nclass Job:\n    def __init__(self, title, salary):\n        self.title = title\n        self.salary = salary\n\ndef get_salary(person):\n    return person and person.job and person.job.salary or None\n\np1 = Person(\"Alice\", Job(\"Engineer\", 100000))\np2 = Person(\"Bob\")\np3 = None\n\nprint(get_salary(p1))\nprint(get_salary(p2))\nprint(get_salary(p3))"
      }
    ],
    summary: "Python provides a comprehensive set of operators spanning arithmetic, comparison, logical, bitwise, membership, and identity operations. Understanding operator behavior, precedence, and short-circuit evaluation is essential for writing correct and efficient Python code.",
    keyTakeaways: [
      "/ always returns float; // is floor division (rounds toward negative infinity)",
      "Logical operators (and, or) short-circuit and return the last evaluated operand",
      "== checks value equality; is checks object identity",
      "Comparison operators can be chained naturally (a < b < c)",
      "Operator overloading enables custom types to support built-in operators",
      "The modulo result has the same sign as the divisor in Python"
    ],
    playgroundCode: "# Operators Playground\n\nprint(\"=== Arithmetic ===\")\nprint(f\"10 + 3 = {10 + 3}\")\nprint(f\"10 - 3 = {10 - 3}\")\nprint(f\"10 * 3 = {10 * 3}\")\nprint(f\"10 / 3 = {10 / 3}\")\nprint(f\"10 // 3 = {10 // 3}\")\nprint(f\"10 % 3 = {10 % 3}\")\nprint(f\"10 ** 3 = {10 ** 3}\")\n\nprint(\"\\n=== Comparison ===\")\nprint(f\"5 == 5: {5 == 5}\")\nprint(f\"5 != 5: {5 != 5}\")\nprint(f\"1 < 5 < 10: {1 < 5 < 10}\")\n\nprint(\"\\n=== Logical ===\")\nprint(f\"True and False: {True and False}\")\nprint(f\"True or False: {True or False}\")\nprint(f\"not True: {not True}\")\nprint(f\"0 and 10: {0 and 10}\")\nprint(f\"1 or 10: {1 or 10}\")\n\nprint(\"\\n=== Membership & Identity ===\")\nprint(f\"3 in [1,2,3]: {3 in [1,2,3]}\")\nprint(f\"None is None: {None is None}\")\n\nprint(\"\\n=== Bitwise ===\")\nprint(f\"5 & 3 = {5 & 3}\")\nprint(f\"5 | 3 = {5 | 3}\")\nprint(f\"5 ^ 3 = {5 ^ 3}\")\nprint(f\"~5 = {~5}\")\nprint(f\"5 << 1 = {5 << 1}\")\nprint(f\"5 >> 1 = {5 >> 1}\")"
  },
{
    id: "lesson-11",
    number: 11,
    title: "Comments",
    category: "fundamentals",
    definition: "Comments in Python are annotations in source code that are ignored by the interpreter but serve as documentation for humans. Python supports single-line comments starting with the # symbol, which extends to the end of the line. Multi-line comments can be created using triple-quoted strings (\"\"\" \"\"\" or ''' '''), though technically these are string literals that are not assigned to any variable and thus are ignored at runtime. Python also supports docstrings, which are triple-quoted strings placed immediately after a function, class, or module definition, serving as official documentation accessible via the __doc__ attribute and the help() function. Comments are essential for explaining why code exists (not what it does — the code itself should show that), documenting complex algorithms, marking TODOs, and temporarily disabling code during debugging.",
    whyInterviewersAsk: "Comments reveal your approach to code documentation and maintainability. Interviewers ask about commenting practices to assess whether you understand the difference between good and bad comments. Excessive or poor comments can indicate insecurity about code clarity, while no comments can indicate disregard for team collaboration. Good commenting practices are a hallmark of professional, team-oriented developers.",
    keyPoints: [
      "Single-line comments start with # and extend to the end of the line",
      "Multi-line comments use triple-quoted strings (\"\"\" \"\"\") that are not assigned to any variable",
      "Docstrings are triple-quoted strings immediately after module/function/class definitions",
      "Docstrings are accessible via obj.__doc__ and the built-in help() function",
      "Comments should explain WHY, not WHAT (code should be self-documenting for what)",
      "Comments should be kept up-to-date alongside code changes",
      "PEP 257 provides conventions for docstring formatting and usage"
    ],
    deepExplanation: "The Python interpreter completely ignores comments (lines starting with #) during lexing — they are stripped at the tokenization stage and never reach the parser or compiler. When Python encounters a #, it ignores that character and everything after it on the same line. Triple-quoted strings used as multi-line comments are fundamentally different: they are string literals that are parsed and evaluated normally, but since they are not assigned to any variable, they are immediately garbage collected. The interpreter still allocates memory for these strings and processes them through the compiler, adding minimal overhead. This is why proper multi-line comments using # on each line are preferred for actual comment blocks. Docstrings, however, are preserved because Python's compiler stores them as the __doc__ attribute of the function, class, or module object. This is far more than a comment — docstrings become first-class metadata accessible at runtime. The most common docstring formats are Google style, NumPy/SciPy style, and Sphinx/reStructuredText style. By convention (PEP 257), docstrings use triple double quotes (\"\"\") and follow specific formatting rules. One-line docstrings fit on one line with closing quotes on the same line. Multi-line docstrings start with a summary line, a blank line, and a detailed description. The `__doc__` attribute can be modified at runtime (unlike comments), enabling tools like Sphinx to generate documentation automatically. IDEs like PyCharm and VS Code parse docstrings to provide type information and documentation popups. The doctest module can even extract examples from docstrings and execute them as tests, making docstrings executable specifications.",
    syntax: "# This is a single-line comment\n\n\"\"\"\nThis is a multi-line comment (string literal)\nIt's not assigned, so it's effectively ignored\n\"\"\"\n\ndef greet(name):\n    \"\"\"Return a personalized greeting string.\"\"\"\n    return f\"Hello, {name}!\"\n\n# TODO: Add input validation",
    practicalExamples: [
      {
        title: "Single-line Comments and Inline Comments",
        explanation: "Demonstrates proper use of single-line comments for explaining non-obvious code.",
        code: "# Calculate the factorial using iterative approach\n# This avoids recursion depth issues for large inputs\ndef factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i  # Accumulate product\n    return result\n\n# BAD comment (states the obvious):\n# result = result * i  # Multiply result by i\n\nprint(factorial(5))  # Should be 120"
      },
      {
        title: "Docstrings and the help() Function",
        explanation: "Shows how docstrings make your code self-documenting and accessible via Python's built-in help system.",
        code: "def calculate_bmi(weight_kg, height_m):\n    \"\"\"\n    Calculate Body Mass Index (BMI).\n\n    Args:\n        weight_kg: Weight in kilograms (float)\n        height_m: Height in meters (float)\n\n    Returns:\n        BMI value as a float, rounded to 1 decimal place\n\n    Example:\n        >>> calculate_bmi(70, 1.75)\n        22.9\n    \"\"\"\n    return round(weight_kg / (height_m ** 2), 1)\n\n# Access docstring\nprint(calculate_bmi.__doc__)\n\n# Use help() in interactive mode\n# help(calculate_bmi)"
      },
      {
        title: "Docstring Formats and Class Documentation",
        explanation: "Compares different docstring styles and documents a class with proper usage examples.",
        code: "class Temperature:\n    \"\"\"Represents a temperature value with conversion methods.\n\n    Supports conversion between Celsius, Fahrenheit, and Kelvin.\n\n    Attributes:\n        celsius: Temperature in degrees Celsius\n\n    Example:\n        >>> t = Temperature(25)\n        >>> t.fahrenheit\n        77.0\n    \"\"\"\n\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    def to_fahrenheit(self):\n        \"\"\"Convert Celsius to Fahrenheit.\"\"\"\n        return self.celsius * 9/5 + 32\n\n    def to_kelvin(self):\n        \"\"\"Convert Celsius to Kelvin.\"\"\"\n        return self.celsius + 273.15\n\n# Access class docstring\nprint(Temperature.__doc__)\nprint(Temperature.to_fahrenheit.__doc__)"
      }
    ],
    output: "Calculate Body Mass Index (BMI).\n\n    Args:\n        weight_kg: Weight in kilograms (float)\n        height_m: Height in meters (float)\n\n    Returns:\n        BMI value as a float, rounded to 1 decimal place\n\n    Example:\n        >>> calculate_bmi(70, 1.75)\n        22.9",
    visualDiagram: [
      "Python Documentation Types",
      "  |",
      "  +-- # Comments (single-line)",
      "  |     - Ignored by interpreter",
      "  |     - Explain WHY, not WHAT",
      "  |     - Use for TODOs, caveats, complex logic",
      "  |",
      "  +-- String Literals (multi-line 'comments')",
      "  |     - Allocated but not assigned",
      "  |     - Technically compiled, then discarded",
      "  |",
      "  +-- Docstrings (\"\"\" \"\"\")",
      "  |     - Stored as __doc__ attribute",
      "  |     - Accessible via help()",
      "  |     - Used by Sphinx, pydoc, doctest"
    ],
    realProjectExample: "A large Python codebase with 500+ modules uses comprehensive docstrings following Google style. The documentation team runs Sphinx to generate API docs automatically from the codebase. Each function includes Args, Returns, and Raises sections. The CI pipeline enforces docstring presence for all public functions using pydocstyle linting. This automated documentation approach ensures the 200+ page API reference stays synchronized with the actual code across every release cycle.",
    interviewAnswer: {
      short: "Python uses # for single-line comments and docstrings (\"\"\" \"\"\") for official, accessible documentation of modules, functions, and classes.",
      detailed: "Single-line comments start with # and explain why code exists. Docstrings are triple-quoted strings placed immediately after function/class/module definitions and are stored as the __doc__ attribute, accessible via help(). Docstrings follow conventions in PEP 257 and can use formats like Google, NumPy, or Sphinx styles for structured documentation."
    },
    commonMistakes: [
      "Writing comments that state the obvious (x += 1  # increment x by 1)",
      "Letting comments become outdated as code changes — old comments mislead more than no comments",
      "Using triple-quoted strings for actual multi-line comments when # on each line is more appropriate",
      "Not writing docstrings for public APIs, forcing other developers to read implementation details"
    ],
    bestPractices: [
      "Write comments to explain WHY, not WHAT — code should be self-documenting for what it does",
      "Always write docstrings for public modules, functions, classes, and methods",
      "Keep comments and docstrings up to date when code changes",
      "Use TODO comments with your name/initials: # TODO(john): Refactor this loop"
    ],
    performanceTips: [
      "Comments have zero runtime cost — they are stripped during tokenization",
      "Docstrings do have a tiny memory cost (stored as string attributes), but it's negligible",
      "Use python -OO to strip docstrings in production for maximum memory savings"
    ],
    versionCompatibility: "Docstring conventions are defined in PEP 257 (2001). Python 3.8+ supports the -OO flag for stripping docstrings. The pydocstyle tool is the standard linter for docstring conventions. Python 3.10+ improved error messages referencing documented code.",
    relatedLessons: ["lesson-12", "lesson-13"],
    practiceQuestions: [
      {
        question: "What is the difference between a comment and a docstring?",
        answer: "Comments (starting with #) are completely ignored by the interpreter and are for developer notes. Docstrings (triple-quoted strings after definitions) are stored as the __doc__ attribute, accessible at runtime via help(), and used by documentation generation tools."
      },
      {
        question: "How do you write multi-line comments in Python?",
        answer: "Technically, Python only has single-line comments (#). Multi-line comments are created by using # on each line, or by using triple-quoted strings (\"\"\" \"\"\") that are not assigned — though these are string literals, not true comments."
      },
      {
        question: "What is PEP 257?",
        answer: "PEP 257 is the Python Enhancement Proposal that defines conventions for docstrings, including formatting rules, one-line vs multi-line docstrings, and guidelines for documenting modules, classes, and functions."
      },
      {
        question: "How do you access a function's docstring programmatically?",
        answer: "Use function.__doc__ to get the raw docstring string, or call help(function) in interactive mode for formatted output including the docstring, signature, and other metadata."
      },
      {
        question: "What are the common docstring formats?",
        answer: "The three most common formats are Google style (sections with indentation), NumPy/SciPy style (section headers with dashes), and Sphinx/reStructuredText style (using :param:, :returns:, :raises: directives)."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Docstring Formatter",
        description: "Write a function that prints a formatted version of any function's docstring, including its name and signature.",
        solution: "import inspect\n\ndef print_doc(func):\n    sig = inspect.signature(func)\n    print(f\"{func.__name__}{sig}\")\n    print(\"-\" * 40)\n    print(func.__doc__ or \"No docstring\")\n\ndef example(a: int, b: str) -> bool:\n    \"\"\"Check if string contains the integer as text.\"\"\"\n    return str(a) in b\n\nprint_doc(example)"
      },
      {
        difficulty: "medium",
        title: "Docstring Validator",
        description: "Write a function that checks if all public functions in a module have docstrings, reporting any that don't.",
        solution: "import inspect\nimport types\n\ndef check_docstrings(module):\n    missing = []\n    for name, obj in inspect.getmembers(module):\n        if isinstance(obj, types.FunctionType) and not name.startswith('_'):\n            if not obj.__doc__ or obj.__doc__.strip() == '':\n                missing.append(name)\n    return missing\n\n# Example usage with inspect module itself\n# import inspect as mod\n# missing = check_docstrings(mod)\n# print(f\"Missing docstrings: {missing}\")"
      },
      {
        difficulty: "hard",
        title: "Docstring to JSON Converter",
        description: "Write a function that parses Google-style docstrings and converts them to a structured JSON dictionary.",
        solution: "import re\n\ndef parse_google_docstring(func):\n    doc = func.__doc__\n    if not doc:\n        return {}\n    lines = doc.strip().split('\\n')\n    result = {\"summary\": lines[0].strip(), \"description\": \"\", \"args\": [], \"returns\": None}\n    mode = None\n    arg_pattern = re.compile(r'^(\\w+)(?:\\((.+?)\\))?: (.+)$')\n    for line in lines[1:]:\n        stripped = line.strip()\n        if stripped == \"Args:\":\n            mode = \"args\"\n            continue\n        elif stripped.startswith(\"Returns:\"):\n            mode = \"returns\"\n            result[\"returns\"] = stripped.replace(\"Returns:\", \"\").strip()\n            continue\n        elif stripped in (\"Raises:\", \"Example:\", \"Examples:\"):\n            mode = stripped.rstrip(\":\").lower()\n            continue\n        elif not stripped:\n            if mode == \"description\":\n                result[\"description\"] += \"\\n\"\n            continue\n        if mode == \"args\":\n            match = arg_pattern.match(stripped)\n            if match:\n                result[\"args\"].append({\"name\": match.group(1), \"type\": match.group(2) or \"any\", \"desc\": match.group(3)})\n        elif mode == \"description\":\n            result[\"description\"] += stripped + \" \"\n    return result\n\ndef example_func(param1: int, param2: str) -> bool:\n    \"\"\"Check if param1 is in param2.\n\n    Args:\n        param1 (int): The integer to find\n        param2 (str): The string to search\n\n    Returns:\n        True if param1 as string is in param2\n    \"\"\"\n    return str(param1) in param2\n\nimport json\nprint(json.dumps(parse_google_docstring(example_func), indent=2))"
      }
    ],
    summary: "Comments (#) explain code rationale and are ignored by the interpreter. Docstrings (\"\"\") are official documentation stored as __doc__ attributes, accessible at runtime and used by tools like Sphinx for API documentation generation.",
    keyTakeaways: [
      "Use # for short explanations and TODOs; keep them focused on WHY",
      "Docstrings are official documentation stored as __doc__ attributes",
      "Access docstrings via help() or obj.__doc__ at runtime",
      "Follow PEP 257 for docstring conventions and formatting",
      "Tools like Sphinx and pydoc use docstrings to generate API documentation",
      "Use python -OO to strip docstrings in memory-constrained production"
    ],
    playgroundCode: "# Comments Playground\n\n# Single-line comment\nprint(\"Comments are ignored by Python\")  # Inline comment\n\n\"\"\"\nMulti-line string used as a comment.\nThis is parsed but not assigned or displayed.\n\"\"\"\n\ndef documented_function():\n    \"\"\"\n    This is a docstring.\n\n    It is stored as __doc__ and accessible at runtime.\n    \"\"\"\n    pass\n\nprint(\"Function name:\", documented_function.__name__)\nprint(\"Docstring:\", documented_function.__doc__)\n\n# Access built-in docstring\nprint(\"\\nprint() docstring:\")\nprint(print.__doc__[:100] + \"...\")\n\n# Check if docstring exists\ndef undocumented():\n    pass\n\nprint(f\"\\nundocumented has docstring: {bool(undocumented.__doc__)}\")"
  },
  {
    id: "lesson-12",
    number: 12,
    title: "Keywords",
    category: "fundamentals",
    definition: "Keywords in Python are reserved words that have special meaning to the interpreter and cannot be used as identifiers (variable names, function names, class names, etc.). Python has a specific set of keywords that form the vocabulary of the language, including control flow keywords (if, else, elif, for, while, break, continue), logical operators (and, or, not), assignment (import, from, as, global, nonlocal, del), exception handling (try, except, finally, raise, assert), function and class definition (def, class, return, yield, lambda), boolean and None values (True, False, None), and scoping keywords (with, as, pass, in, is). The list of keywords evolves with Python versions — new keywords are occasionally added while old ones are never removed.",
    whyInterviewersAsk: "Keywords define the structure and flow of Python programs. Interviewers ask about keywords to verify you understand the language's reserved vocabulary and its implications. Knowing which words are reserved helps avoid syntax errors and demonstrates foundational knowledge. Questions about specific keywords like yield, nonlocal, or with reveal deeper understanding of Python's advanced features.",
    keyPoints: [
      "Keywords are reserved words that cannot be used as identifiers (variable names, function names, etc.)",
      "Python currently has 35 keywords in version 3.10+, including False, None, True, and, or, not, if, else, elif",
      "Keywords are case-sensitive — True is a keyword, true and TRUE are not",
      "New keywords are rarely added; async and await were added in Python 3.5",
      "The keyword module provides kwlist for listing all current keywords and iskeyword() for checking",
      "Soft keywords like match, case, and _ in Python 3.10 are context-dependent — they are keywords only in specific positions",
      "Using a keyword as an identifier raises SyntaxError"
    ],
    deepExplanation: "Python's keywords are implemented as part of the language grammar, defined in the Grammar/Grammar file in the CPython source. During parsing, the tokenizer recognizes keywords and generates specific tokens (e.g., IF, WHILE, FOR) that the parser uses to build the Abstract Syntax Tree (AST). The compiler then generates bytecode from this AST. Keywords cannot be overridden or used as identifiers because the parser would interpret them as syntax constructs, not variable names. The keyword module provides programmatic access to the keyword list via keyword.kwlist (a list of strings) and keyword.iskeyword(s) for checking. Python's keywords are case-sensitive, which means True is a keyword but true and TRUE are valid identifiers. This is a common source of confusion for beginners from languages where True/true are case-insensitive. Python 3.5 added async and await as keywords, and Python 3.10 added match, case, and _ as soft keywords. Soft keywords are reserved only in certain grammatical contexts — for example, match is a soft keyword because it can still be used as a variable name outside of match statements. This was a deliberate design choice to maintain backward compatibility. The distinction between hard and soft keywords matters for library authors who may have used these names in their APIs before they became keywords. The pass keyword is unique to Python and represents a null operation — it's syntactically required where a statement is needed but no action is desired, such as in empty function or class definitions. The nonlocal keyword enables assignment to variables in enclosing (non-global) scopes, which is essential for closures and nested function state.",
    syntax: "# Python keywords cannot be used as identifiers\nimport keyword\n\nprint(keyword.kwlist)\nprint(keyword.iskeyword(\"if\"))   # True\nprint(keyword.iskeyword(\"True\"))  # True\nprint(keyword.iskeyword(\"true\"))  # False (case-sensitive)\n\n# Soft keywords (Python 3.10+)\n# match is a keyword ONLY in match statements\nmatch = \"variable_name\"  # Allowed! (soft keyword)",
    practicalExamples: [
      {
        title: "Keyword List and Checking",
        explanation: "Demonstrates how to list all Python keywords and check if a word is reserved.",
        code: "import keyword\n\nprint(f\"Total keywords: {len(keyword.kwlist)}\")\nprint(\"Keywords:\")\nfor i, kw in enumerate(keyword.kwlist, 1):\n    print(f\"{i:2d}. {kw}\")\n\n# Test words\nwords_to_test = [\"if\", \"True\", \"true\", \"class\", \"function\", \"yield\", \"my_var\", \"finally\"]\nfor word in words_to_test:\n    status = \"keyword\" if keyword.iskeyword(word) else \"not a keyword\"\n    print(f\"'{word}': {status}\")"
      },
      {
        title: "Using pass, del, and nonlocal Keywords",
        explanation: "Demonstrates practical usage of less common keywords in real code.",
        code: "# pass - placeholder for empty blocks\nclass CustomException(Exception):\n    pass  # Empty class needs pass\n\ndef future_function():\n    pass  # TODO: implement later\n\n# del - delete references\nitems = [1, 2, 3, 4, 5]\ndel items[2]  # Delete by index\nprint(f\"After del items[2]: {items}\")\ndel items     # Delete entire variable\n\n# nonlocal - modify enclosing scope variables\ndef make_counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment\n\ncounter = make_counter()\nprint(f\"Counter: {counter()}, {counter()}, {counter()}\")"
      },
      {
        title: "Keywords in Action - Control Flow",
        explanation: "Shows how keywords form the building blocks of program logic.",
        code: "# if, elif, else, and, or, not\ndef check_number(n):\n    if n > 0 and n < 100:\n        return \"Valid range\"\n    elif n <= 0 or n >= 100:\n        return \"Out of range\"\n    else:\n        return \"Unexpected\"\n\n# for, in, break, continue, else\nfor i in range(5):\n    if i == 3:\n        break  # Exit loop early\n    if i == 1:\n        continue  # Skip iteration\n    print(f\"Processing {i}\")\nelse:\n    print(\"Loop completed without break\")\n\n# try, except, finally, raise, as\ntry:\n    result = int(input(\"Enter a number: \"))\nexcept ValueError as e:\n    print(f\"Error: {e}\")\n    raise  # Re-raise the exception\nfinally:\n    print(\"Cleanup always runs\")"
      }
    ],
    output: "Total keywords: 35\nKeywords:\n 1. False\n 2. None\n 3. True\n ...\n35. yield",
    visualDiagram: [
      "Python Keywords Categories",
      "  |",
      "  +-- Values: False, None, True",
      "  +-- Operators: and, or, not, in, is",
      "  +-- Control Flow: if, elif, else, for, while, break, continue",
      "  +-- Functions: def, return, yield, lambda",
      "  +-- Classes: class, pass",
      "  +-- Exception: try, except, finally, raise, assert",
      "  +-- Scoping: global, nonlocal, with, as, del",
      "  +-- Imports: import, from, as",
      "  +-- Async: async, await (Python 3.5+)",
      "  +-- Pattern Matching: match, case, _ (Python 3.10+, soft)"
    ],
    realProjectExample: "A code analysis tool uses the keyword module to implement a Python code validator. It checks that user-defined identifiers don't shadow keywords, suggests type hints, and warns when soft keywords like 'match' and 'case' are used as variable names in codebases targeting Python 3.10+ where they have special meaning. The validator runs as a pre-commit hook, catching accidental keyword usage before code reaches code review.",
    interviewAnswer: {
      short: "Python keywords are reserved words with special syntax meaning that cannot be used as identifiers. Python 3.10+ has 35 keywords including soft keywords like match and case.",
      detailed: "Python has 35 reserved keywords that form the language's grammar, including control flow (if, for, while), exception handling (try, except), function/class definition (def, class), logical operators (and, or, not), and special values (True, False, None). Keywords cannot be used as identifiers; doing so raises SyntaxError. Python 3.5 added async/await, and Python 3.10 added match, case, and _ as soft keywords that are context-dependent."
    },
    commonMistakes: [
      "Using True, False, or None as variable names (they are keywords!)",
      "Using 'class' or 'def' as variable names (these define classes and functions)",
      "Forgetting that keywords are case-sensitive ('true' is not a keyword, but 'True' is)",
      "Using 'async' or 'await' as identifiers in Python 3.5+ code (they became keywords)"
    ],
    bestPractices: [
      "Use the keyword module (keyword.iskeyword()) to check if a string is reserved before dynamic code generation",
      "Avoid using soft keyword names (match, case, _) for readability, even where technically allowed",
      "Use IDE features that highlight keywords to avoid accidental misuse",
      "When upgrading Python versions, check for new keywords that might conflict with existing identifiers"
    ],
    performanceTips: [
      "The keyword module uses a frozenset internally for O(1) lookup in iskeyword()",
      "Keyword checking has no runtime performance impact — the parser handles keywords at compile time",
      "Soft keywords add minimal parsing overhead only in contexts where they have special meaning"
    ],
    versionCompatibility: "Python 3.5 added async and await as keywords. Python 3.10 added match, case, and _ as soft keywords. Python 3.12 added type parameter syntax with 'type' statement. Use keyword.kwlist to get the complete list for your Python version.",
    relatedLessons: ["lesson-6", "lesson-13"],
    practiceQuestions: [
      {
        question: "How many keywords does Python have?",
        answer: "Python 3.10+ has 35 keywords (including soft keywords). The exact count varies by version — use len(keyword.kwlist) to get the current count."
      },
      {
        question: "What is the difference between a hard keyword and a soft keyword?",
        answer: "Hard keywords (like if, while, def) are always reserved and cannot be used as identifiers. Soft keywords (like match, case, _) are only reserved in specific contexts and can still be used as variable names outside those contexts."
      },
      {
        question: "Can you use 'True' as a variable name?",
        answer: "No, 'True' is a keyword representing the boolean true value. However, 'true' (lowercase) is NOT a keyword and can be used as a variable name, though this is strongly discouraged for readability."
      },
      {
        question: "What is the purpose of the pass keyword?",
        answer: "pass is a null operation — it does nothing. It is used as a placeholder syntactically where a statement is required but no action is desired, such as in empty function bodies, class definitions, or conditional branches."
      },
      {
        question: "How do you check if a string is a Python keyword?",
        answer: "Use keyword.iskeyword('my_string') which returns True if the given string is a Python keyword, or check against keyword.kwlist (the list of all keywords)."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Keyword Checker",
        description: "Write a function that takes a list of potential variable names and returns those that are Python keywords (and thus invalid as identifiers).",
        solution: "import keyword\n\ndef find_invalid_names(names):\n    return [name for name in names if keyword.iskeyword(name)]\n\nnames = [\"if\", \"my_var\", \"True\", \"class\", \"value\", \"for\", \"data\", \"while\"]\ninvalid = find_invalid_names(names)\nprint(f\"Invalid names (keywords): {invalid}\")"
      },
      {
        difficulty: "medium",
        title: "Keyword Frequency Analyzer",
        description: "Write a function that analyzes a Python source file and counts how many times each keyword appears.",
        solution: "import keyword\nimport re\n\ndef count_keywords(filename):\n    with open(filename, 'r') as f:\n        code = f.read()\n    tokens = re.findall(r'\\w+', code)  # Simple tokenization\n    counts = {}\n    for token in tokens:\n        if keyword.iskeyword(token):\n            counts[token] = counts.get(token, 0) + 1\n    return counts\n\n# Create sample file\nwith open('sample.py', 'w') as f:\n    f.write(\"\"\"\ndef add(a, b):\n    if a > 0 and b > 0:\n        return a + b\n    elif a == 0:\n        return b\n    else:\n        return 0\n\"\"\")\n\nprint(count_keywords('sample.py'))\nimport os\nos.remove('sample.py')"
      },
      {
        difficulty: "hard",
        title: "Keyword-Aware Identifier Generator",
        description: "Write a function that generates safe variable names from a description string, appending an underscore suffix if the generated name is a keyword.",
        solution: "import keyword\nimport re\n\ndef safe_identifier(description):\n    name = re.sub(r'[^\\w]', '_', description.lower())\n    name = re.sub(r'_+', '_', name).strip('_')\n    if not name or name[0].isdigit():\n        name = 'var_' + name\n    if keyword.iskeyword(name):\n        name += '_'\n    return name\n\n# Add underscore to avoid shadowing builtins\nbuiltins_to_avoid = {'list', 'dict', 'str', 'int', 'float', 'set', 'tuple', 'type', 'id', 'input', 'print', 'len', 'range', 'map', 'filter', 'object', 'file', 'open'}\n\ndef safe_identifier_v2(description):\n    name = safe_identifier(description)\n    while name in builtins_to_avoid:\n        name += '_'\n    return name\n\ntests = [\"if\", \"class\", \"my variable\", \"123abc\", \"True\", \"list\"]\nfor t in tests:\n    print(f\"'{t}' -> '{safe_identifier_v2(t)}'\")"
      }
    ],
    summary: "Python keywords are reserved words with special syntactic meaning that cannot be used as identifiers. The keyword module provides tools to list and check keywords. Understanding the difference between hard and soft keywords is essential for modern Python development.",
    keyTakeaways: [
      "35 keywords in Python 3.10+, all case-sensitive",
      "Keywords cannot be used as variable, function, or class names",
      "Soft keywords (match, case, _) are context-dependent since Python 3.10",
      "Use keyword.iskeyword() to check if a name is reserved",
      "async and await were added as keywords in Python 3.5",
      "pass is a null operation placeholder for empty blocks"
    ],
    playgroundCode: "# Keywords Playground\nimport keyword\n\nprint(f\"Python version keywords: {len(keyword.kwlist)}\")\nprint(f\"All keywords: {keyword.kwlist}\")\n\n# Interactive checker\nwords = [\"if\", \"True\", \"none\", \"None\", \"lambda\", \"yield\", \"async\", \"await\", \"match\", \"case\"]\nfor w in words:\n    is_kw = keyword.iskeyword(w)\n    print(f\"'{w}': {'KEYWORD' if is_kw else 'available'}\")\n\n# Soft keyword check (Python 3.10+)\nimport sys\nif sys.version_info >= (3, 10):\n    import keyword\n    print(f\"\\nSoft keywords: {keyword.softkwlist}\")\n\n# Demonstrate error\n# if = 5  # SyntaxError!\n\n# Demonstrate case sensitivity\nTrue_is_keyword = \"True is a keyword\"\ntrue_is_not_keyword = \"true is not\"\nprint(f\"\\n{True_is_keyword}\")\nprint(f\"{true_is_not_keyword}\")"
  },
  {
    id: "lesson-13",
    number: 13,
    title: "Indentation",
    category: "fundamentals",
    definition: "Indentation in Python is not just a formatting preference — it is syntactically significant and determines block structure. Unlike languages like C, Java, or JavaScript that use curly braces {} to delimit blocks of code, Python uses indentation whitespace (spaces or tabs) to indicate which statements belong together. Consistent indentation is mandatory; mixing tabs and spaces, or using inconsistent indentation levels, causes IndentationError or TabError. The Python community standard (PEP 8) recommends using 4 spaces per indentation level. All statements at the same indentation level are in the same block. Indentation increases after compound statements ending with a colon (if, while, for, def, class, with, try, etc.) and returns to the previous level when the block ends.",
    whyInterviewersAsk: "Indentation is one of Python's most distinctive features and a common source of errors for beginners. Interviewers ask about indentation to assess your understanding of Python's strict block structure and whether you appreciate the rationale behind the design. They also want to confirm you can troubleshoot indentation-related errors that commonly appear in Python code.",
    keyPoints: [
      "Indentation determines block structure in Python — there are no braces or begin/end keywords",
      "Four spaces per indentation level is the PEP 8 standard",
      "All statements in the same block must have the same indentation level",
      "Mixing tabs and spaces causes TabError (Python 3 disallows mixing)",
      "Indentation increases after colon-ending statements (if, def, class, for, while, etc.)",
      "Dedenting (reducing indentation) signals the end of a block",
      "PEP 8 recommends spaces over tabs and 4 spaces per indentation level"
    ],
    deepExplanation: "Python's use of indentation for block structure is one of its most controversial and defining features. The design was a deliberate choice by Guido van Rossum, who believed that using indentation for block structure enforces readable, consistent code. In CPython's implementation, the tokenizer is responsible for indentation handling. It tracks indentation levels using a stack. When it encounters a line with more indentation than the current level, it emits an INDENT token. When it encounters a line with less indentation, it emits one or more DEDENT tokens until the indentation matches a previous level. These INDENT/DEDENT tokens are then used by the parser to build the AST with proper block nesting. The tokenizer assumes one tab equals 8 spaces for indentation calculations, but PEP 8 strongly recommends spaces only. Python 3 explicitly forbids mixing tabs and spaces in the same file, raising TabError. The number of spaces per indentation level is not fixed by the language — any consistent amount works, as long as it's the same within each block. However, 4 spaces is the convention. A blank line (containing only whitespace or nothing) is ignored for indentation tracking — it doesn't affect the INDENT/DEDENT stack. Backslash continuation (\\), parentheses (), brackets [], and braces {} can cause logical lines to span multiple physical lines, and the indentation of continuation lines can differ from the block structure. The tokenizer combines physical lines into logical lines before processing indentation. This is why expression parentheses can be indented differently from the surrounding code without affecting block structure.",
    syntax: "# Python indentation determines block structure\ndef is_positive(n):\n    if n > 0:\n        print(f\"{n} is positive\")\n        return True\n    else:\n        print(f\"{n} is not positive\")\n        return False\n\n# IndentationError example:\n# def bad():\n# print(\"wrong\")  # IndentationError: expected an indented block",
    practicalExamples: [
      {
        title: "Correct vs Incorrect Indentation",
        explanation: "Demonstrates proper indentation and common indentation errors.",
        code: "# Correct indentation (4 spaces per level)\ndef check_score(score):\n    if score >= 90:\n        grade = \"A\"\n        print(\"Excellent!\")\n    elif score >= 80:\n        grade = \"B\"\n        print(\"Good job!\")\n    else:\n        grade = \"C\"\n        print(\"Keep trying!\")\n    return grade\n\nprint(check_score(85))\n\n# These would cause errors:\n# def missing_body():  # IndentationError\n#     pass\n\n# if True:\n# print(\"no indent\")  # IndentationError"
      },
      {
        title: "Nested Indentation Levels",
        explanation: "Shows how multiple levels of indentation create nested blocks.",
        code: "def complex_logic(data):\n    result = []\n    for item in data:          # Level 1\n        if item > 0:            # Level 2\n            squared = item ** 2  # Level 3\n            if squared > 100:    # Level 4\n                print(f\"Large: {item}\")  # Level 5\n                result.append(squared)\n        else:                    # Back to Level 2\n            print(f\"Skipping {item}\")\n    return result                # Back to Level 1\n\nprint(complex_logic([5, 15, -3, 20]))"
      },
      {
        title: "Indentation with Multi-line Statements",
        explanation: "Demonstrates proper indentation for line continuations and multi-line constructs.",
        code: "# Hanging indentation for long lines\ndef long_function_name(\n        param_one, param_two,\n        param_three, param_four):\n    print(f\"Params: {param_one}, {param_two}\")\n    return param_one + param_two\n\n# Multi-line expression with implicit continuation\ncalculation = (\n    100 + 200 +\n    300 + 400 +\n    500 + 600\n)\nprint(f\"Calculation: {calculation}\")\n\n# Multi-line list/dict with indentation\nmatrix = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9]\n]\n\n# Dict with proper indentation\nconfig = {\n    \"debug\": True,\n    \"port\": 8080,\n    \"host\": \"localhost\"\n}"
      }
    ],
    output: "Good job!\nB\nLarge: 15\nLarge: 20\n[25, 225, 400]",
    visualDiagram: [
      "Python Indentation Structure",
      "  |",
      "  +-- def function():      # Level 0 (no indent)",
      "  |     +-- if condition:  # Level 1 (4 spaces)",
      "  |     |     +-- do_something()  # Level 2 (8 spaces)",
      "  |     |     +-- return value    # Still Level 2",
      "  |     +-- else:          # Back to Level 1",
      "  |           +-- handle_else()   # Level 2",
      "  +-- next_code()         # Back to Level 0"
    ],
    realProjectExample: "A team migrating a multi-language codebase to Python found that inconsistent indentation was the source of countless IndentationErrors. They enforced a project-wide.editorconfig file specifying 4-space indentation and tab-to-spaces conversion on save. CI pipeline tools like flake8 and pylint were configured to reject any code with indentation violations. Within two months, indentation-related errors dropped to zero, and code review discussions shifted from formatting to actual logic.",
    interviewAnswer: {
      short: "Python uses indentation (4 spaces per level) to denote code blocks instead of curly braces. Consistent indentation is mandatory — inconsistencies raise IndentationError.",
      detailed: "Python's indentation is syntactically significant — it replaces the curly braces {} used in other languages for block delimiting. The PEP 8 standard is 4 spaces per indentation level. Mixing tabs and spaces raises TabError in Python 3. After any statement ending with a colon, the next line must be indented. Dedenting back to a previous level closes the block. The tokenizer tracks indentation levels using INDENT and DEDENT tokens."
    },
    commonMistakes: [
      "Mixing tabs and spaces in the same file (causes TabError in Python 3)",
      "Using inconsistent indentation amounts (e.g., 3 spaces on one line, 4 on the next in the same block)",
      "Forgetting to indent after a colon (def, if, for, etc.), causing IndentationError: expected an indented block",
      "Over-indenting (having too many indentation levels) making code hard to read"
    ],
    bestPractices: [
      "Use 4 spaces per indentation level consistently (PEP 8 standard)",
      "Configure your editor to convert tabs to spaces automatically",
      "Use a linter (flake8, pylint) to catch indentation errors early",
      "Use an .editorconfig file in your project to enforce consistent indentation settings across team members"
    ],
    performanceTips: [
      "Indentation has no runtime performance impact — INDENT/DEDENT tokens are resolved at compile time",
      "Deeply nested blocks (many indentation levels) may indicate code that needs refactoring",
      "Use early returns and guard clauses to reduce nesting depth"
    ],
    versionCompatibility: "Python 3 disallows mixing tabs and spaces (TabError). Python 2 allowed mixing but only if consistent. Always use Python 3 which has stricter, clearer rules. PEP 8 recommendations have been consistent since Python 2.",
    relatedLessons: ["lesson-11", "lesson-12"],
    practiceQuestions: [
      {
        question: "Why does Python use indentation instead of braces?",
        answer: "Python uses indentation to enforce consistent, readable code formatting. Guido van Rossum believed that making indentation syntactically significant would improve code readability and reduce debates about formatting. It also reduces visual clutter by eliminating braces."
      },
      {
        question: "What happens if you mix tabs and spaces in Python 3?",
        answer: "Python 3 raises a TabError when tabs and spaces are used inconsistently for indentation in the same file. The interpreter cannot determine which indentation level is intended when tabs and spaces are mixed."
      },
      {
        question: "How does the Python interpreter handle indentation?",
        answer: "The tokenizer tracks indentation levels using a stack. When a line has more indentation than the current level, an INDENT token is emitted. When it has less, DEDENT tokens are emitted. The parser uses these tokens to determine block structure."
      },
      {
        question: "Can you use any number of spaces for indentation?",
        answer: "Yes, any consistent number works (1 space, 2 spaces, 8 spaces, etc.). However, PEP 8 recommends 4 spaces, and mixing different amounts within the same block causes IndentationError."
      },
      {
        question: "What is a bare indentation error?",
        answer: "A 'bare indentation error' typically refers to IndentationError: expected an indented block, which occurs when a compound statement (def, if, for, etc.) ends with : but the next line is not indented."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Indentation Fixer",
        description: "Given a Python code string with inconsistent indentation, write a function that normalizes it to 4-space indentation.",
        solution: "def normalize_indentation(code):\n    lines = code.split('\\n')\n    result = []\n    for line in lines:\n        stripped = line.lstrip(' ')\n        if stripped:\n            indent_level = (len(line) - len(stripped)) // 2  # Assuming 2-space original\n            result.append('    ' * indent_level + stripped)\n        else:\n            result.append('')\n    return '\\n'.join(result)\n\ncode = \"\"\"def hello():\n  print(\"world\")\n    if True:\n      print(\"nested\")\n\"\"\"\nprint(normalize_indentation(code))"
      },
      {
        difficulty: "medium",
        title: "Indentation Level Analyzer",
        description: "Write a function that analyzes a Python file and reports the indentation style (spaces vs tabs, consistent levels, max depth).",
        solution: "import re\n\ndef analyze_indentation(filename):\n    with open(filename, 'r') as f:\n        lines = f.readlines()\n    \n    has_tabs = False\n    has_spaces = False\n    indent_sizes = set()\n    max_depth = 0\n    errors = []\n    \n    for i, line in enumerate(lines[1:], 2):\n        stripped = line.rstrip('\\n')\n        if not stripped:\n            continue\n        leading = stripped[:len(stripped) - len(stripped.lstrip())]\n        if '\\t' in leading:\n            has_tabs = True\n        if ' ' in leading:\n            has_spaces = True\n        depth = len(leading.replace('\\t', '    '))\n        indent_sizes.add(depth)\n        max_depth = max(max_depth, depth)\n    \n    if has_tabs and has_spaces:\n        errors.append(\"Mixed tabs and spaces!\")\n    \n    indent_levels = sorted([x for x in indent_sizes if x > 0])\n    differences = [indent_levels[i] - indent_levels[i-1] for i in range(1, len(indent_levels))]\n    common_step = min(differences) if differences else 4\n    \n    return {\n        \"uses_tabs\": has_tabs,\n        \"uses_spaces\": has_spaces,\n        \"max_depth_spaces\": max_depth,\n        \"estimated_step\": common_step,\n        \"errors\": errors\n    }\n\n# Test with current file\nprint(analyze_indentation(__file__))"
      },
      {
        difficulty: "hard",
        title: "Python Indentation Validator",
        description: "Write a function that validates Python indentation rules without executing the code. Check for consistent indentation levels, proper dedenting, and no mixed tabs/spaces.",
        solution: "import re\n\ndef validate_indentation(code):\n    lines = code.split('\\n')\n    indent_stack = [0]\n    errors = []\n    \n    for i, line in enumerate(lines, 1):\n        stripped = line.strip()\n        if not stripped or stripped.startswith('#'):\n            continue\n        \n        leading = line[:len(line) - len(line.lstrip())]\n        \n        if '\\t' in leading and ' ' in leading:\n            errors.append(f\"Line {i}: Mixed tabs and spaces\")\n            continue\n        \n        indent = len(leading.replace('\\t', '    '))\n        \n        if indent > indent_stack[-1]:\n            indent_stack.append(indent)\n        elif indent < indent_stack[-1]:\n            while indent_stack and indent < indent_stack[-1]:\n                indent_stack.pop()\n            if indent_stack and indent != indent_stack[-1]:\n                errors.append(f\"Line {i}: Unexpected indentation (expected one of {indent_stack}, got {indent})\")\n        \n        if not indent_stack:\n            indent_stack = [0]\n    \n    return errors if errors else [\"Valid indentation\"]\n\n# Test\nvalid_code = \"\"\"def hello():\n    print(\"valid\")\n    if True:\n        print(\"nested\")\n\"\"\"\ninvalid_code = \"\"\"def hello():\n  print(\"space\")\n    print(\"inconsistent\")\n\"\"\"\nprint(validate_indentation(valid_code))\nprint(validate_indentation(invalid_code))"
      }
    ],
    summary: "Python indentation is syntactically significant — it determines block structure instead of braces. Consistent 4-space indentation is the PEP 8 standard, and mixing tabs/spaces causes TabError. Understanding indentation rules is fundamental to writing valid Python code.",
    keyTakeaways: [
      "Indentation replaces braces for block structure — it's mandatory, not optional",
      "Use 4 spaces per indentation level (PEP 8 standard)",
      "Never mix tabs and spaces in Python 3 — it raises TabError",
      "Every colon (:). Starts a new indented block on the next line",
      "Dedenting back to a previous level closes the current block",
      "Configure your editor to convert tabs to spaces automatically"
    ],
    playgroundCode: "# Indentation Playground\n\nprint(\"=== Proper Indentation ===\")\ndef function_a():\n    \"\"\"Demonstrates correct indentation.\"\"\"\n    if True:\n        print(\"Level 2 indent\")\n        for i in range(2):\n            print(f\"  Level 3 indent: {i}\")\n    return \"Done\"\n\nprint(function_a())\n\nprint(\"\\n=== Indentation Depth ===\")\n# Too much nesting is bad practice\ndef nested_example(data):\n    result = []\n    for item in data:\n        if item > 0:\n            processed = item * 2\n            if processed > 10:\n                print(f\"Large: {processed}\")\n            result.append(processed)\n    return result\n\nprint(nested_example([5, 3, -1, 8]))\n\nprint(\"\\n=== Continuation Lines ===\")\nlong_sum = (\n    1000 +\n    2000 +\n    3000\n)\nprint(f\"Sum: {long_sum}\")"
  },
  {
    id: "lesson-14",
    number: 14,
    title: "Strings",
    category: "fundamentals",
    definition: "Strings in Python are immutable sequences of Unicode code points, used to represent text data. They can be created using single quotes ('hello'), double quotes (\"hello\"), triple single quotes ('''hello'''), or triple double quotes (\"\"\"hello\"\"\"). Triple-quoted strings can span multiple lines and are also used for docstrings. Strings support indexing (starting from 0), slicing (substring extraction), and concatenation. Python strings are immutable — any operation that modifies a string creates a new string object. Python 3 strings are Unicode by default, meaning they can represent characters from virtually all writing systems. The str type in Python 3 replaces the confusing Python 2 distinction between str (bytes) and unicode.",
    whyInterviewersAsk: "Strings are the most commonly used data type in Python, appearing in virtually every program. Interviewers ask about strings to assess your understanding of immutability, Unicode handling, encoding, and performance characteristics of string operations. Questions about string internment, slicing behavior, and encoding issues are common in technical interviews.",
    keyPoints: [
      "Strings are immutable sequences of Unicode code points (Python 3)",
      "Created with ', \", ''' (single-line) or \"\"\" (multi-line) delimiters",
      "Support indexing (str[0]), negative indexing (str[-1]), and slicing (str[1:4])",
      "Immutable — all operations return a new string (no in-place modification)",
      "Strings support + (concatenation), * (repetition), in (membership)",
      "Escape sequences: \\n (newline), \\t (tab), \\\\ (backslash), \\' (single quote), \\\" (double quote)",
      "Raw strings (r\"text\") disable escape sequence processing, useful for regex and file paths"
    ],
    deepExplanation: "Python strings are implemented as a flexible C structure in CPython. The PyUnicodeObject can store characters internally as 1-byte (Latin-1), 2-byte (UCS-2), or 4-byte (UCS-4/UTF-32) arrays depending on the largest Unicode code point in the string. This compact representation saves memory while supporting the full Unicode range. The interpreter automatically selects the best representation when the string is created. String slicing creates new string objects that copy the underlying character data (slicing is O(n) for memory, not O(1) like list slicing). However, CPython has an optimization for empty and single-character slices. String interning is another optimization — small strings that look like identifiers are stored in a global dictionary, and repeated references to the same string literal reuse the same object. The sys.intern() function allows manual interning of strings for faster identity comparison (is vs ==) and memory savings. The str type's immutability means hash values can be computed once and cached, enabling strings to be used as dictionary keys and set elements. When you concatenate strings with +, Python creates a new string each time, which is O(n) and can be expensive in loops. The recommended approach for building strings from many parts is to use a list and ''.join(), which pre-calculates the total size and allocates exactly once. Python's Unicode support means that len() returns the number of Unicode code points, not bytes. This matters because some characters (like emoji) may use multiple code points (surrogate pairs), and some composed characters may use multiple code points (e.g., é as e + combining accent). The unicodedata module provides access to the Unicode database for character properties.",
    syntax: "# String creation and basic operations\nsingle = 'Hello'\ndouble = \"World\"\nmulti = \"\"\"\nMulti-line\nstring\n\"\"\"\n\n# Indexing and slicing\ntext = \"Python\"\nprint(text[0])    # 'P'\nprint(text[-1])   # 'n'\nprint(text[1:4])  # 'yth'\n\n# Concatenation and repetition\ngreeting = \"Hello\" + \" \" + \"World\"\nprint(greeting * 2)  # \"Hello WorldHello World\"",
    practicalExamples: [
      {
        title: "String Indexing and Slicing",
        explanation: "Demonstrates the full range of string indexing and slicing operations.",
        code: "text = \"Python Programming\"\n\nprint(f\"Original: {text}\")\nprint(f\"First char: {text[0]}\")\nprint(f\"Last char: {text[-1]}\")\nprint(f\"First 6 chars: {text[:6]}\")\nprint(f\"From index 7: {text[7:]}\")\nprint(f\"Middle 4 chars: {text[2:6]}\")\nprint(f\"Every other char: {text[::2]}\")\nprint(f\"Reversed: {text[::-1]}\")\nprint(f\"Last 4 chars: {text[-4:]}\")\n\n# Negative slicing\nprint(f\"Without first 3: {text[3:]}\")\nprint(f\"Without last 3: {text[:-3]}\")"
      },
      {
        title: "String Immutability and Concatenation",
        explanation: "Demonstrates immutability and shows different concatenation techniques with performance implications.",
        code: "# Immutability demonstration\ntext = \"Hello\"\n# text[0] = \"J\"  # TypeError! Strings are immutable\n\ntext = \"J\" + text[1:]  # Creates new string\nprint(f\"Modified: {text}\")\n\n# String concatenation methods\nwords = [\"Python\", \"is\", \"awesome\"]\n\n# Bad: + in a loop (creates new string each iteration)\nresult = \"\"\nfor word in words:\n    result += word + \" \"\nprint(f\"Loop concat: '{result}'\")\n\n# Good: join() (pre-allocates, single pass)\nresult = \" \".join(words)\nprint(f\"Join: '{result}'\")\n\n# String formatting\nname = \"Python\"\nversion = 3.12\nprint(f\"{name} version {version}\")"
      },
      {
        title: "Unicode and Encoding",
        explanation: "Shows Python's Unicode support and encoding/decoding operations.",
        code: "# Unicode strings (Python 3 default)\nhello_world = \"Hello, 世界!\"\nprint(f\"Original: {hello_world}\")\nprint(f\"Characters: {list(hello_world)}\")\nprint(f\"Length: {len(hello_world)}\")\n\n# Encoding to bytes\nutf8_bytes = hello_world.encode(\"utf-8\")\nprint(f\"UTF-8 bytes: {utf8_bytes}\")\nprint(f\"UTF-8 length: {len(utf8_bytes)}\")\n\n# Decoding from bytes\ndecoded = utf8_bytes.decode(\"utf-8\")\nprint(f\"Decoded: {decoded}\")\n\n# Different encodings\noriginal = \"café\"\nprint(f\"\\nOriginal: {original}\")\nprint(f\"UTF-8: {original.encode('utf-8')}\")\nprint(f\"Latin-1: {original.encode('latin-1')}\")\nprint(f\"UTF-16: {original.encode('utf-16')}\")\n\n# Raw strings (useful for regex, paths)\nraw = r\"C:\\Users\\Name\\File.txt\"\nprint(f\"Raw string: {raw}\")"
      }
    ],
    output: "Original: Python Programming\nFirst char: P\nLast char: g\nFirst 6 chars: Python\nFrom index 7: Programming\nReversed: gnimmargorP nohtyP",
    visualDiagram: [
      "String Indexing and Slicing",
      "  |",
      "  +-- String:  P  y  t  h  o  n",
      "  +-- Index:   0  1  2  3  4  5",
      "  +-- NegIdx: -6 -5 -4 -3 -2 -1",
      "  |",
      "  +-- Slicing: text[start:stop:step]",
      "  |     text[1:4] -> 'yth' (indices 1,2,3)",
      "  |     text[:3] -> 'Pyt' (start at 0)",
      "  |     text[3:] -> 'hon' (to end)",
      "  |     text[::-1] -> 'nohtyP' (reversed)"
    ],
    realProjectExample: "A natural language processing pipeline processes millions of text documents daily. The team uses byte-level operations for performance when splitting and joining strings. For building large text outputs, they always use ''.join(list_of_parts) instead of += in loops, reducing processing time from hours to minutes. Unicode normalization (unicodedata.normalize) ensures consistent handling of accented characters across different input sources, eliminating subtle bugs in text comparison and search functionality.",
    interviewAnswer: {
      short: "Python strings are immutable sequences of Unicode code points supporting indexing, slicing, and various methods. They are created with quotes and support escape sequences and raw literals.",
      detailed: "Python strings are immutable sequences of Unicode code points. They support indexing (positive and negative), slicing (start:stop:step), concatenation (+), repetition (*), and membership testing (in). Strings are Unicode by default in Python 3, with internal representation optimized as 1-byte, 2-byte, or 4-byte arrays depending on content. Raw strings (r'') disable escape sequences. String immutability means all operations return new strings."
    },
    commonMistakes: [
      "Assuming strings are mutable (they aren't — all modifications create new strings)",
      "Using + for string concatenation in loops (O(n) per iteration, use ''.join() instead)",
      "Confusing str (Unicode text) with bytes (binary data) in Python 3",
      "Assuming len() returns byte count instead of character count for non-ASCII text"
    ],
    bestPractices: [
      "Use ''.join() for concatenating multiple strings, not + in loops",
      "Use f-strings (Python 3.6+) for readable string formatting",
      "Use raw strings (r'') for regular expressions and Windows file paths",
      "Always specify encoding explicitly when reading/writing text files (encoding='utf-8')"
    ],
    performanceTips: [
      "''.join() is significantly faster than += for building strings from multiple parts",
      "String interning (sys.intern()) can speed up dictionary key lookups for repeated strings",
      "Slicing creates new strings (O(n)) — for large strings, consider using memoryview or string views"
    ],
    versionCompatibility: "Python 3 strings are Unicode by default (vs Python 2's ascii bytes). f-strings added in Python 3.6. The str.isascii() method was added in Python 3.7. Python 3.12 improved string performance by optimizing the internal representation selection.",
    relatedLessons: ["lesson-7", "lesson-15"],
    practiceQuestions: [
      {
        question: "Are Python strings mutable or immutable?",
        answer: "Strings are immutable. Any operation that modifies a string (like concatenation, replacement, or case conversion) creates a new string object. The original string remains unchanged."
      },
      {
        question: "How does Python handle Unicode internally?",
        answer: "Python's str type uses a flexible internal representation that automatically selects 1-byte (Latin-1), 2-byte (UCS-2), or 4-byte (UTF-32) arrays depending on the largest Unicode code point in the string."
      },
      {
        question: "What is the difference between str and bytes in Python 3?",
        answer: "str represents Unicode text (characters) and is the default string type. bytes represents binary data (bytes 0-255). They are distinct types in Python 3 — use .encode() to convert str to bytes and .decode() for the reverse."
      },
      {
        question: "How does string slicing work?",
        answer: "String slicing uses the syntax string[start:stop:step]. start is inclusive, stop is exclusive, step determines the stride. Negative indices count from the end. Omitting start defaults to 0, omitting stop defaults to the end."
      },
      {
        question: "What is a raw string and when would you use it?",
        answer: "A raw string (r'text') treats backslashes as literal characters instead of escape sequences. It's commonly used for regular expressions (to avoid escaping backslashes) and Windows file paths."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "String Reverser",
        description: "Write a function that reverses a string without using [::-1] or reversed().",
        solution: "def reverse_string(s):\n    result = \"\"\n    for char in s:\n        result = char + result\n    return result\n\nprint(reverse_string(\"Python\"))\nprint(reverse_string(\"racecar\"))"
      },
      {
        difficulty: "medium",
        title: "Palindrome Checker",
        description: "Write a function that checks if a string is a palindrome, ignoring case, spaces, and punctuation.",
        solution: "import string\n\ndef is_palindrome(text):\n    cleaned = ''.join(c.lower() for c in text if c.isalnum())\n    return cleaned == cleaned[::-1]\n\nprint(is_palindrome(\"A man, a plan, a canal: Panama\"))\nprint(is_palindrome(\"race a car\"))\nprint(is_palindrome(\"Was it a car or a cat I saw?\"))"
      },
      {
        difficulty: "hard",
        title: "String Compression",
        description: "Implement basic string compression using counts of repeated characters. If compressed string is not shorter, return original.",
        solution: "def compress_string(s):\n    if not s:\n        return s\n    compressed = []\n    count = 1\n    for i in range(1, len(s)):\n        if s[i] == s[i-1]:\n            count += 1\n        else:\n            compressed.append(s[i-1] + str(count))\n            count = 1\n    compressed.append(s[-1] + str(count))\n    result = ''.join(compressed)\n    return result if len(result) < len(s) else s\n\nprint(compress_string(\"aabcccccaaa\"))\nprint(compress_string(\"abcdef\"))\nprint(compress_string(\"aabb\"))"
      }
    ],
    summary: "Python strings are immutable Unicode sequences supporting indexing, slicing, concatenation, and a rich set of methods. Understanding immutability, Unicode handling, and efficient concatenation techniques is essential for effective string manipulation.",
    keyTakeaways: [
      "Strings are immutable — all operations create new string objects",
      "Python 3 strings are Unicode by default with flexible internal representation",
      "Use ''.join() for efficient string concatenation from multiple parts",
      "Support positive/negative indexing and start:stop:step slicing",
      "Raw strings (r'') disable escape sequence processing",
      "Use .encode() and .decode() to convert between str and bytes"
    ],
    playgroundCode: "# Strings Playground\n\nprint(\"=== String Creation ===\")\ns1 = 'single quotes'\ns2 = \"double quotes\"\ns3 = '''triple single'''\ns4 = \"\"\"triple double\"\"\"\ns5 = r\"raw\\nstring\"\n\nprint(f\"s1: {s1}\")\nprint(f\"s5 (raw): {s5}\")\n\nprint(\"\\n=== Indexing & Slicing ===\")\ntext = \"Python Programming\"\nprint(f\"text[0]: {text[0]}\")\nprint(f\"text[-1]: {text[-1]}\")\nprint(f\"text[0:6]: {text[0:6]}\")\nprint(f\"text[::-1]: {text[::-1]}\")\n\nprint(\"\\n=== Operations ===\")\nprint(f\"'Py' in text: {'Py' in text}\")\nprint(f\"text + '!': {text + '!'}\")\nprint(f\"'Ha' * 3: {'Ha' * 3}\")\n\nprint(\"\\n=== Unicode ===\")\nunicode_str = \"Python 世界\"\nprint(f\"Unicode: {unicode_str}\")\nprint(f\"Length: {len(unicode_str)}\")\nprint(f\"UTF-8 bytes: {unicode_str.encode('utf-8')}\")\n\nprint(\"\\n=== Immutability ===\")\ntext = \"Hello\"\n# text[0] = 'J'  # Error!\ntext = \"J\" + text[1:]  # New string\nprint(f\"New string: {text}\")"
  },
{
    id: "lesson-15",
    number: 15,
    title: "String Methods",
    category: "fundamentals",
    definition: "Python strings come with a rich set of built-in methods that perform common operations like case conversion, searching, splitting, joining, stripping, and testing character properties. These methods are all non-mutating — since strings are immutable, each method returns a new string with the modification applied. String methods can be categorized into case methods (upper(), lower(), title(), capitalize(), swapcase()), search methods (find(), index(), startswith(), endswith(), count()), classification methods (isalpha(), isdigit(), isalnum(), isspace(), islower(), isupper()), formatting methods (strip(), lstrip(), rstrip(), center(), ljust(), rjust(), zfill()), and split/join methods (split(), rsplit(), splitlines(), partition(), rpartition(), join()).",
    whyInterviewersAsk: "String methods appear in nearly every coding interview and real-world problem. Interviewers ask about string methods to assess your familiarity with Python's standard library and your ability to choose the right method for common tasks. Efficient use of string methods often distinguishes experienced Python developers from beginners who write manual loops.",
    keyPoints: [
      "Case methods: upper(), lower(), title(), capitalize(), swapcase() for text transformation",
      "Search methods: find(), index(), startswith(), endswith(), count() for locating substrings",
      "Classification methods: isalpha(), isdigit(), isalnum(), isspace(), islower(), isupper() for character testing",
      "Stripping methods: strip(), lstrip(), rstrip() remove whitespace or specified characters",
      "Splitting/joining: split(), rsplit(), splitlines(), join() for separating and combining strings",
      "Padding methods: center(), ljust(), rjust(), zfill() for formatted text alignment",
      "Replacement: replace(), translate(), expandtabs() for character and substring replacement"
    ],
    deepExplanation: "Python's string methods are implemented in C for performance (in CPython), which makes them significantly faster than equivalent Python-level loops. The str class defines over 40 methods, each with optimized C implementations. The classification methods (isalpha(), isdigit(), etc.) rely on Unicode character properties from the Unicode database. For example, isalpha() returns True for characters with the Unicode property 'Letter', which includes alphabets from all writing systems, not just ASCII. This means 'é'.isalpha() returns True, as does '字'.isalpha(). The isdigit() method distinguishes between decimal digits (isdigit()), numeric characters (isnumeric()), and all digit-like characters including superscripts (isdecimal()). Understanding these subtle differences matters for internationalized applications. The split() method without arguments splits on any whitespace and removes empty strings — this differs from split(' ') which splits on single spaces and can return empty strings. The partition() method is a unique and efficient way to split a string into three parts: head, separator, tail. It's often faster than split() when you only need to split on the first occurrence. The translate() method combined with str.maketrans() provides efficient character-by-character translation and deletion, useful for cleaning text. The maketrans() method creates a translation table that maps character ordinals to replacements. String formatting methods like center(), ljust(), rjust(), and zfill() are optimized for creating fixed-width text layouts. The zfill() method pads with zeros on the left, which is commonly used for number formatting but also works on any string.",
    syntax: "# Common string methods\ntext = \"  hello, Python World!  \"\n\nprint(text.strip())         # \"hello, Python World!\"\nprint(text.upper())         # \"  HELLO, PYTHON WORLD!  \"\nprint(text.split())         # ['hello,', 'Python', 'World!']\nprint(text.replace(\"World\", \"Universe\"))  # \"  hello, Python Universe!  \"\nprint(\" \".join([\"a\", \"b\", \"c\"]))  # \"a b c\"\nprint(\"hello\".startswith(\"he\"))  # True",
    practicalExamples: [
      {
        title: "Text Cleaning and Normalization",
        explanation: "Demonstrates common text preprocessing operations using string methods.",
        code: "def clean_text(text):\n    \"\"\"Clean and normalize text for processing.\"\"\"\n    text = text.strip()\n    text = text.lower()\n    text = ' '.join(text.split())\n    return text\n\ndef extract_email_parts(email):\n    \"\"\"Extract username and domain from email.\"\"\"\n    if '@' not in email:\n        return None\n    username, domain = email.strip().split('@')\n    return {\"username\": username, \"domain\": domain}\n\nsample = \"  Hello,   World!   \"\nprint(f\"Cleaned: '{clean_text(sample)}'\")\nprint(f\"Email: {extract_email_parts('user@example.com')}\")\nprint(f\"Starts with 'He': {sample.strip().startswith('He')}\")\nprint(f\"Contains 'World': {'World' in sample}\")\nprint(f\"'World' count: {sample.count('World')}\")"
      },
      {
        title: "String Validation and Classification",
        explanation: "Shows how to validate string content using classification methods.",
        code: "def validate_password(password):\n    \"\"\"Validate password requirements.\"\"\"\n    if len(password) < 8:\n        return False, \"Too short\"\n    if not any(c.isupper() for c in password):\n        return False, \"Need uppercase\"\n    if not any(c.islower() for c in password):\n        return False, \"Need lowercase\"\n    if not any(c.isdigit() for c in password):\n        return False, \"Need digit\"\n    if not any(not c.isalnum() for c in password):\n        return False, \"Need special char\"\n    return True, \"Valid\"\n\n# Classification examples\nprint(f\"'Hello'.isalpha(): {'Hello'.isalpha()}\")\nprint(f\"'123'.isdigit(): {'123'.isdigit()}\")\nprint(f\"'abc123'.isalnum(): {'abc123'.isalnum()}\")\nprint(f\"'   '.isspace(): {'   '.isspace()}\")\nprint(f\"'Hello'.isupper(): {'Hello'.isupper()}\")\nprint(f\"'HELLO'.isupper(): {'HELLO'.isupper()}\")\n\nprint(f\"\\nPassword 'Pass123!': {validate_password('Pass123!')}\")"
      },
      {
        title: "Advanced String Manipulation",
        explanation: "Demonstrates advanced methods including translate, partition, and format operations.",
        code: "# Using translate() for character removal\nimport string\ntext = \"Hello, World! 123\"\n# Remove punctuation\ncleaner = str.maketrans('', '', string.punctuation)\ncleaned = text.translate(cleaner)\nprint(f\"Original: {text}\")\nprint(f\"No punctuation: {cleaned}\")\n\n# Using partition() for efficient splitting\ndata = \"name:John:engineer:NYC\"\nhead, sep, tail = data.partition(\":\")\nprint(f\"\\npartition():\")\nprint(f\"  head: '{head}'\")\nprint(f\"  sep: '{sep}'\")\nprint(f\"  tail: '{tail}'\")\n\n# Using zfill() for number formatting\nfor num in [7, 42, 255]:\n    binary = bin(num)[2:]\n    print(f\"{num} -> {binary.zfill(8)}\")\n\n# Using expandtabs()\ntabbed = \"a\\tb\\tc\"\nprint(f\"\\nTab expanded: '{tabbed.expandtabs(4)}'\")"
      }
    ],
    output: "Cleaned: 'hello, world!'\nEmail: {'username': 'user', 'domain': 'example.com'}\nStarts with 'He': True\nContains 'World': True\n'World' count: 1",
    visualDiagram: [
      "String Methods Categories",
      "  |",
      "  +-- Case: upper(), lower(), title(), capitalize(), swapcase()",
      "  +-- Search: find(), index(), rfind(), rindex(), count()",
      "  +-- Check: startswith(), endswith(), isalpha(), isdigit(), isspace()",
      "  +-- Strip: strip(), lstrip(), rstrip()",
      "  +-- Split/Join: split(), rsplit(), splitlines(), join()",
      "  +-- Replace: replace(), translate(), expandtabs()",
      "  +-- Padding: center(), ljust(), rjust(), zfill()",
      "  +-- Partition: partition(), rpartition()"
    ],
    realProjectExample: "An ETL pipeline processes thousands of CSV files daily, cleaning and normalizing text fields before loading into a database. The pipeline uses strip() for whitespace removal, translate() for stripping unwanted characters, and case methods for standardizing name fields. Validation methods like isdigit() and isalpha() catch data quality issues early. Using built-in string methods instead of custom regex patterns improved processing speed by 30x and reduced code complexity significantly.",
    interviewAnswer: {
      short: "Python strings provide over 40 built-in methods for case conversion, searching, splitting, joining, stripping, classification, and replacement, all returning new strings due to immutability.",
      detailed: "Python string methods cover case conversion (upper, lower, title), searching (find, index, count), classification (isalpha, isdigit, isspace), stripping (strip, lstrip, rstrip), splitting/joining (split, join), and replacement (replace, translate). All methods return new strings since strings are immutable. These methods are implemented in C for performance and handle Unicode correctly."
    },
    commonMistakes: [
      "Using split() with arguments when split() without args (splitting on any whitespace) is needed",
      "Forgetting that string methods return new strings and don't modify in-place (since strings are immutable)",
      "Using find() instead of in for simple membership testing (in is more Pythonic)",
      "Using replace() in a loop instead of translate() for multiple character replacements"
    ],
    bestPractices: [
      "Use in for membership testing instead of find() != -1 or index()",
      "Use startswith() and endswith() with tuples for multiple prefixes/suffixes: text.startswith(('Mr.', 'Mrs.', 'Dr.'))",
      "Use translate() with maketrans() for efficient multiple character replacements",
      "Use partition() instead of split() when you only need the first split (more efficient)"
    ],
    performanceTips: [
      "translate() is faster than multiple replace() calls for character-level substitutions",
      "partition() is faster than split() when splitting on the first occurrence only",
      "split() without arguments is optimized and faster than split(' ') for whitespace splitting"
    ],
    versionCompatibility: "All string methods in this lesson are available in Python 3.0+. The str.maketrans() static method was introduced in Python 3. Python 3.6+ f-strings provide superior formatting over % formatting and str.format().",
    relatedLessons: ["lesson-14", "lesson-20"],
    practiceQuestions: [
      {
        question: "What is the difference between find() and index()?",
        answer: "Both find the first occurrence of a substring. find() returns -1 if not found, while index() raises ValueError. Use find() when the substring may not be present, index() when you expect it must be there."
      },
      {
        question: "How do split() and split(' ') differ?",
        answer: "split() without arguments splits on any whitespace and removes empty strings. split(' ') splits on single space characters and can return empty strings for consecutive spaces. split() is usually what you want."
      },
      {
        question: "What does the translate() method do?",
        answer: "translate() replaces characters in a string based on a translation table created by str.maketrans(). It can replace multiple characters at once and optionally delete characters, making it more efficient than chained replace() calls."
      },
      {
        question: "How do you check if a string contains only digits?",
        answer: "Use the isdigit() method: '123'.isdigit() returns True. For more specific checks, use isdecimal() (decimal digits only) or isnumeric() (includes fractions, Roman numerals, etc.)."
      },
      {
        question: "What is the join() method and why is it preferred over + for concatenation?",
        answer: "join() is called on a separator string and takes an iterable of strings: ', '.join(['a', 'b', 'c']). It pre-calculates the total length and allocates exactly once, making it much faster than + in loops."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Title Case Fixer",
        description: "Write a function that capitalizes the first letter of each word in a string (proper title case) using string methods.",
        solution: "def to_title_case(text):\n    return text.title()\n\nprint(to_title_case(\"hello world\"))\nprint(to_title_case(\"python is great\"))\nprint(to_title_case(\"the HITCHHIKER'S GUIDE\"))"
      },
      {
        difficulty: "medium",
        title: "Acronym Generator",
        description: "Write a function that takes a phrase and returns its acronym using string methods (split, upper, join).",
        solution: "def make_acronym(phrase):\n    words = phrase.split()\n    acronym = ''.join(word[0].upper() for word in words if word[0].isalpha())\n    return acronym\n\nprint(make_acronym(\"Python Object Oriented Programming\"))\nprint(make_acronym(\"As Soon As Possible\"))\nprint(make_acronym(\"World Health Organization\"))"
      },
      {
        difficulty: "hard",
        title: "String Template Engine",
        description: "Write a simple template engine that replaces {{variable}} placeholders with values from a dictionary using string methods.",
        solution: "def render_template(template, context):\n    result = template\n    for key, value in context.items():\n        placeholder = '{{' + key + '}}'\n        result = result.replace(placeholder, str(value))\n    return result\n\ntemplate = \"Hello {{name}}, you are {{age}} years old from {{city}}.\"\ncontext = {\n    \"name\": \"Alice\",\n    \"age\": 30,\n    \"city\": \"New York\"\n}\nprint(render_template(template, context))\n\n# Advanced: handle missing keys gracefully\ndef render_template_safe(template, context):\n    result = template\n    for key, value in context.items():\n        result = result.replace('{{' + key + '}}', str(value))\n    # Keep unresolved placeholders\n    return result\n\nprint(render_template_safe(\"Hi {{name}}, {{greeting}}!\", {\"name\": \"Bob\"}))"
      }
    ],
    summary: "Python provides over 40 built-in string methods for case conversion, searching, classification, stripping, splitting, joining, and replacement. These methods are implemented in C for performance and handle Unicode correctly. Using the right method leads to cleaner, faster code.",
    keyTakeaways: [
      "All string methods return new strings (strings are immutable, no in-place modification)",
      "Use translate() with maketrans() for efficient multi-character replacement",
      "Use partition() for splitting on first occurrence — faster than split()",
      "Use ''.join() not += for building strings from multiple parts",
      "Classification methods (isalpha, isdigit) handle Unicode correctly",
      "split() without args splits on any whitespace and removes empties"
    ],
    playgroundCode: "# String Methods Playground\n\ntext = \"  Hello, Python World!  \"\n\nprint(\"=== Case Methods ===\")\nprint(f\"upper(): '{text.upper()}'\")\nprint(f\"lower(): '{text.lower()}'\")\nprint(f\"title(): '{text.title()}'\")\nprint(f\"capitalize(): '{text.capitalize()}'\")\nprint(f\"swapcase(): '{text.swapcase()}'\")\n\nprint(\"\\n=== Strip Methods ===\")\nprint(f\"strip(): '{text.strip()}'\")\nprint(f\"lstrip(): '{text.lstrip()}'\")\nprint(f\"rstrip(): '{text.rstrip()}'\")\n\nprint(\"\\n=== Split/Join ===\")\nprint(f\"split(): {text.split()}\")\nprint(f\"rsplit(maxsplit=1): {text.rsplit(maxsplit=1)}\")\nprint(f\"join: {'|'.join(['a', 'b', 'c'])}\")\n\nprint(\"\\n=== Search ===\")\nprint(f\"find('Python'): {text.find('Python')}\")\nprint(f\"startswith('  '): {text.startswith('  ')}\")\nprint(f\"endswith('  '): {text.endswith('  ')}\")\nprint(f\"count('o'): {text.count('o')}\")\n\nprint(\"\\n=== Replace ===\")\nprint(f\"replace: '{text.replace('World', 'Universe')}'\")\n\nprint(\"\\n=== Classification ===\")\nprint(f\"'Hello123'.isalnum(): {'Hello123'.isalnum()}\")\nprint(f\"'123'.isdigit(): {'123'.isdigit()}\")\nprint(f\"'abc'.isalpha(): {'abc'.isalpha()}\")"
  },
  {
    id: "lesson-16",
    number: 16,
    title: "Numbers",
    category: "fundamentals",
    definition: "Python provides three primary numeric types: int (integer with arbitrary precision), float (floating-point numbers, double-precision IEEE 754), and complex (numbers with real and imaginary parts). Integers in Python are unbounded — they can be arbitrarily large, limited only by available memory. Floats follow the IEEE 754 double-precision standard and have about 15-17 decimal digits of precision. Complex numbers are written as a + bj, where a and b are floats and j represents the imaginary unit. Python also provides the decimal.Decimal module for exact decimal arithmetic (useful for financial calculations) and the fractions.Fraction module for rational number arithmetic. All numeric types support the standard arithmetic operators and comparison operations.",
    whyInterviewersAsk: "Numeric types and their behavior are fundamental to almost all programming. Interviewers ask about numbers to assess your understanding of type behavior, precision issues, and numeric edge cases. Common interview topics include integer overflow (lack thereof in Python), floating-point precision problems, the difference between division operators, and numeric type hierarchy.",
    keyPoints: [
      "int: Arbitrary precision integers, no overflow (grows until memory exhausted)",
      "float: IEEE 754 double-precision, 53 bits of precision (~15-17 decimal digits)",
      "complex: Real and imaginary parts as floats, created as 3+4j",
      "All numeric types support +, -, *, /, //, %, ** operators",
      "Integers support bitwise operations: &, |, ^, ~, <<, >>",
      "decimal.Decimal provides exact decimal arithmetic for financial calculations",
      "fractions.Fraction provides rational number arithmetic with exact representation"
    ],
    deepExplanation: "Python's int type is implemented as a variable-length C struct (PyLongObject in CPython) that stores digits in base 2^30 (or 2^15 on 32-bit builds). This representation allows arbitrary precision — integers grow dynamically as needed, with memory proportional to the number of digits. Arithmetic operations are O(n) where n is the number of digits. This design eliminates integer overflow entirely, a common source of bugs in languages like C and Java. However, it also means integers are heap-allocated and slightly slower than machine-native integers for small values. CPython pre-allocates small integers from -5 to 257 in an array and reuses them, improving performance and memory for the most common integer values. The float type is backed by C's double, mapping directly to hardware floating-point units for fast operations. This means floats inherited the IEEE 754 standard's quirks: Some decimal numbers cannot be represented exactly in binary (0.1 + 0.2 != 0.3), NaN (Not a Number) propagates through calculations, and Inf represents overflow. The math module provides access to special functions (trigonometry, logarithms, exponentiation) and constants (pi, e, tau). The decimal module offers arbitrary-precision decimal arithmetic with configurable precision and rounding modes, making it essential for financial applications where float's binary approximations are unacceptable. The fractions module represents numbers as numerator/denominator pairs, enabling exact rational arithmetic. Python's numeric hierarchy follows a coercion pattern: when mixing types in operations, the narrower type is promoted to the wider type following int -> float -> complex. The decimal and fraction types do not automatically coerce with float or int and require explicit conversion.",
    syntax: "# Python numeric types\nn = 42           # int\npi = 3.14159     # float\nc = 3 + 4j       # complex\n\n# Integer with underscores for readability\ntotal = 1_000_000\n\n# Binary, octal, hex literals\nbinary = 0b1010  # 10\noctal = 0o77     # 63\nhex_val = 0xFF   # 255\n\n# Big integers (arbitrary precision)\nhuge = 10**100\nprint(huge)  # 10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
    practicalExamples: [
      {
        title: "Integer Operations and Bitwise Manipulation",
        explanation: "Demonstrates integer arithmetic, bitwise operations, and number base representations.",
        code: "# Integer operations\nprint(f\"10 + 3 = {10 + 3}\")\nprint(f\"10 - 3 = {10 - 3}\")\nprint(f\"10 * 3 = {10 * 3}\")\nprint(f\"10 ** 3 = {10 ** 3}\")\nprint(f\"10 / 3 = {10 / 3}\")\nprint(f\"10 // 3 = {10 // 3}\")\nprint(f\"10 % 3 = {10 % 3}\")\n\n# Bitwise operations\nx = 5  # 0101 in binary\ny = 3  # 0011 in binary\nprint(f\"\\nBitwise:\")\nprint(f\"5 & 3 = {5 & 3} (AND)\")\nprint(f\"5 | 3 = {5 | 3} (OR)\")\nprint(f\"5 ^ 3 = {5 ^ 3} (XOR)\")\nprint(f\"~5 = {~5} (NOT)\")\nprint(f\"5 << 1 = {5 << 1} (left shift)\")\nprint(f\"5 >> 1 = {5 >> 1} (right shift)\")"
      },
      {
        title: "Floating-Point Precision and the Decimal Type",
        explanation: "Demonstrates floating-point precision issues and how to handle them with Decimal.",
        code: "# Float precision issues\nprint(\"Float precision problems:\")\nprint(f\"0.1 + 0.2 = {0.1 + 0.2}\")\nprint(f\"0.1 + 0.2 == 0.3: {0.1 + 0.2 == 0.3}\")\n\n# Using round() for display\nprint(f\"\\nRounded: {round(0.1 + 0.2, 1)}\")\n\n# Decimal for exact arithmetic\nfrom decimal import Decimal, getcontext\n\ngetcontext().prec = 28\nd1 = Decimal('0.1')\nd2 = Decimal('0.2')\nprint(f\"\\nDecimal: {d1 + d2} == 0.3: {d1 + d2 == Decimal('0.3')}\")\n\n# Fraction for exact rational arithmetic\nfrom fractions import Fraction\nf1 = Fraction(1, 10)\nf2 = Fraction(1, 5)\nprint(f\"Fraction: {f1 + f2} == 3/10: {f1 + f2 == Fraction(3, 10)}\")"
      },
      {
        title: "Complex Numbers and Math Module",
        explanation: "Demonstrates complex number operations and the math module for scientific computing.",
        code: "import math\nimport cmath\n\n# Complex numbers\nc = 3 + 4j\nprint(f\"Complex: {c}\")\nprint(f\"Real part: {c.real}\")\nprint(f\"Imag part: {c.imag}\")\nprint(f\"Conjugate: {c.conjugate()}\")\nprint(f\"Magnitude: {abs(c)}\")\n\n# Complex arithmetic\nc2 = 1 + 2j\nprint(f\"\\n{complex} + {c2} = {c + c2}\")\nprint(f\"{c} * {c2} = {c * c2}\")\n\n# Math module functions\nprint(f\"\\nMath module:\")\nprint(f\"math.pi = {math.pi}\")\nprint(f\"math.e = {math.e}\")\nprint(f\"sqrt(144) = {math.sqrt(144)}\")\nprint(f\"sin(pi/2) = {math.sin(math.pi/2)}\")\nprint(f\"log(100, 10) = {math.log(100, 10)}\")\n\n# Number classification\nprint(f\"\\nClassification:\")\nprint(f\"math.isfinite(float('inf')): {math.isfinite(float('inf'))}\")\nprint(f\"math.isnan(float('nan')): {math.isnan(float('nan'))}\")"
      }
    ],
    output: "10 + 3 = 13\n10 - 3 = 7\n10 * 3 = 30\n10 ** 3 = 1000\n10 / 3 = 3.3333333333333335\n10 // 3 = 3\n10 % 3 = 1",
    visualDiagram: [
      "Python Numeric Type Hierarchy",
      "  |",
      "  +-- int (arbitrary precision)",
      "  |     - Base 2^30 digits in C array",
      "  |     - No overflow (grows dynamically)",
      "  |     - Pre-allocated cache: -5 to 257",
      "  |",
      "  +-- float (IEEE 754 double-precision)",
      "  |     - 64 bits: 1 sign, 11 exponent, 52 mantissa",
      "  |     - Rounding errors are inherent",
      "  |     - Special values: inf, -inf, nan",
      "  |",
      "  +-- complex (real + imag * j)",
      "  |",
      "  +-- decimal.Decimal (exact decimal)",
      "  +-- fractions.Fraction (exact rational)"
    ],
    realProjectExample: "A financial trading system uses decimal.Decimal exclusively for all monetary calculations to ensure exact representation of currency values. Using float for money would cause cumulative rounding errors that could result in significant discrepancies over millions of transactions. The system also uses the fractions.Fraction for calculating prorated allocations, ensuring exact distribution without floating-point drift. Integers handle order IDs and timestamps, leveraging arbitrary precision for future-proofing.",
    interviewAnswer: {
      short: "Python provides int (arbitrary precision), float (IEEE 754 double), and complex numbers. The decimal and fraction modules offer exact arithmetic for specialized needs.",
      detailed: "Python's int type has arbitrary precision with no overflow, implemented as variable-length digit arrays. Float follows IEEE 754 double-precision, subject to binary representation errors (0.1 + 0.2 != 0.3). Complex numbers have real and imaginary float parts. The decimal module provides exact decimal arithmetic for financial calculations, and fractions provides exact rational arithmetic."
    },
    commonMistakes: [
      "Comparing floats directly with == (use math.isclose() or a tolerance instead)",
      "Using float for monetary values (use decimal.Decimal)",
      "Assuming integer division always rounds toward zero (// floors toward negative infinity)",
      "Forgetting that complex numbers can't be compared with < or > (use abs() for magnitude)"
    ],
    bestPractices: [
      "Use decimal.Decimal for financial calculations, never float",
      "Use math.isclose() for float comparison: math.isclose(0.1 + 0.2, 0.3)",
      "Use integer arithmetic where possible to avoid floating-point precision issues",
      "Use underscores in large numeric literals for readability: 1_000_000_000"
    ],
    performanceTips: [
      "Small integers (-5 to 257) are pre-allocated and reused — no allocation overhead",
      "Integer operations are O(n) where n is number of digits; large integers are slower",
      "Float operations use hardware FPU — much faster than Decimal for non-financial math"
    ],
    versionCompatibility: "Underscores in numeric literals (1_000_000) added in Python 3.6. The int type gained the bit_length() method in Python 3.1. decimal module has been available since Python 2.4. The math.comb() and math.perm() functions were added in Python 3.8.",
    relatedLessons: ["lesson-7", "lesson-17"],
    practiceQuestions: [
      {
        question: "What is the difference between Python int and int in C?",
        answer: "Python int has arbitrary precision and never overflows — it grows dynamically using variable-length arrays. C int is typically 32 or 64 bits fixed-size and overflows when exceeding its range. Python int is heap-allocated while C int is usually a register value."
      },
      {
        question: "Why does 0.1 + 0.2 != 0.3 in Python?",
        answer: "This is a floating-point representation issue. 0.1 and 0.2 cannot be represented exactly in binary floating-point (IEEE 754). The computed result is 0.30000000000000004 instead of exactly 0.3. Use decimal.Decimal for exact decimal arithmetic or math.isclose() for comparison."
      },
      {
        question: "How do you check if a float is an integer value?",
        answer: "Use float.is_integer(): (3.0).is_integer() returns True. Or check if x == int(x). For approximate checks, use math.isclose(x, round(x))."
      },
      {
        question: "What are the special float values in Python?",
        answer: "Python supports float('inf') for infinity, float('-inf') for negative infinity, and float('nan') for Not-a-Number. These follow IEEE 754 semantics: inf * 0 = nan, nan != nan, etc."
      },
      {
        question: "How do you perform division in Python and what types are returned?",
        answer: "The / operator always returns a float (true division). The // operator returns an int for int operands (floor division). The % operator returns the modulo remainder. For example, 7 / 2 = 3.5, 7 // 2 = 3, 7 % 2 = 1."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Number Analyzer",
        description: "Write a function that takes a number and returns whether it's an integer, float, or complex, and if integer, whether it's even or odd.",
        solution: "import numbers\n\ndef analyze_number(n):\n    if isinstance(n, complex):\n        return \"complex\"\n    elif isinstance(n, bool):\n        return \"boolean\"\n    elif isinstance(n, int):\n        return \"even integer\" if n % 2 == 0 else \"odd integer\"\n    elif isinstance(n, float):\n        return f\"float (whole: {n.is_integer()})\"\n    return str(type(n).__name__)\n\nprint(analyze_number(42))\nprint(analyze_number(17))\nprint(analyze_number(3.14))\nprint(analyze_number(3+4j))"
      },
      {
        difficulty: "medium",
        title: "Fibonacci with Big Integers",
        description: "Write a function that returns the nth Fibonacci number, demonstrating Python's big integer capability by calculating the 1000th Fibonacci number.",
        solution: "def fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n\n# Small\nprint(f\"fib(10) = {fibonacci(10)}\")\n# Medium\nprint(f\"fib(100) = {fibonacci(100)}\")\n# Large (demonstrates big ints)\nprint(f\"fib(1000) = {fibonacci(1000)}\")\n# Count digits\nprint(f\"Digits in fib(10000): {len(str(fibonacci(10000)))}\")"
      },
      {
        difficulty: "hard",
        title: "Decimal Number Parser with Precision",
        description: "Write a function that parses a string into a Decimal with proper precision handling, supporting scientific notation and rounding specifications.",
        solution: "from decimal import Decimal, getcontext, ROUND_HALF_UP\n\ndef parse_decimal(value, precision=28):\n    getcontext().prec = precision\n    getcontext().rounding = ROUND_HALF_UP\n    try:\n        return Decimal(value)\n    except:\n        return None\n\ndef calculate_compound_interest(principal, rate, years):\n    \"\"\"Calculate compound interest with exact decimal arithmetic.\"\"\"\n    p = Decimal(str(principal))\n    r = Decimal(str(rate))\n    y = Decimal(str(years))\n    amount = p * (1 + r / 100) ** y\n    return round(amount, 2)\n\nprint(f\"$1000 at 5% for 10 years: ${calculate_compound_interest(1000, 5, 10)}\")\nprint(f\"$5000 at 3.5% for 20 years: ${calculate_compound_interest(5000, 3.5, 20)}\")\n\n# Demonstrate precision\nprint(f\"\\nFloat: {0.1 + 0.2}\")\nprint(f\"Decimal: {Decimal('0.1') + Decimal('0.2')}\")"
      }
    ],
    summary: "Python's numeric types include arbitrary-precision int, IEEE 754 float, and complex numbers. The decimal and fraction modules provide exact arithmetic for financial and mathematical applications. Understanding numeric precision and type behavior is crucial for writing correct numerical code.",
    keyTakeaways: [
      "Python int has arbitrary precision — no overflow, ever",
      "float is IEEE 754 double-precision with inherent binary rounding errors",
      "Use decimal.Decimal for exact monetary calculations",
      "The / operator always returns float; use // for integer floor division",
      "Use math.isclose() for float comparisons, never ==",
      "Booleans are a subclass of int (True=1, False=0)"
    ],
    playgroundCode: "# Numbers Playground\nimport math\nfrom decimal import Decimal\nfrom fractions import Fraction\n\nprint(\"=== Integers ===\")\nprint(f\"Small: {42}\")\nprint(f\"Binary: {0b1010}\")\nprint(f\"Hex: {0xFF}\")\nprint(f\"Big: {2**100}\")\nprint(f\"Underscores: {1_000_000}\")\n\nprint(\"\\n=== Floats ===\")\nprint(f\"Pi: {math.pi}\")\nprint(f\"inf: {float('inf')}\")\nprint(f\"nan: {float('nan')}\")\nprint(f\"Precision issue: {0.1 + 0.2}\")\n\nprint(\"\\n=== Complex ===\")\nc = 3 + 4j\nprint(f\"Complex: {c}\")\nprint(f\"Real: {c.real}, Imag: {c.imag}\")\nprint(f\"Magnitude: {abs(c)}\")\n\nprint(\"\\n=== Operations ===\")\nprint(f\"10 / 3 = {10 / 3}\")\nprint(f\"10 // 3 = {10 // 3}\")\nprint(f\"10 % 3 = {10 % 3}\")\nprint(f\"10 ** 3 = {10 ** 3}\")\n\nprint(\"\\n=== Special Types ===\")\nprint(f\"Decimal('0.1') + 0.2: {Decimal('0.1') + Decimal('0.2')}\")\nprint(f\"Fraction(1,3) * 3: {Fraction(1,3) * 3}\")\n\nprint(\"\\n=== Number Classification ===\")\nprint(f\"(3.0).is_integer(): {(3.0).is_integer()}\")\nprint(f\"math.isclose: {math.isclose(0.1 + 0.2, 0.3)}\")"
  },
  {
    id: "lesson-17",
    number: 17,
    title: "Booleans",
    category: "fundamentals",
    definition: "The Boolean type in Python, represented by the bool class, has exactly two values: True and False. Booleans are used extensively for conditional logic, control flow, and as results of comparison and logical operations. A unique aspect of Python is that bool is a subclass of int — True is equivalent to 1 and False is equivalent to 0. This means booleans participate in arithmetic operations: True + True equals 2. Every Python object has an inherent truth value, determined by its __bool__() method (or __len__() if __bool__ is not defined). This allows objects to be used directly in conditional statements without explicit comparison. The bool() constructor converts any Python value to its boolean representation following the truthiness rules.",
    whyInterviewersAsk: "Booleans are fundamental to all programming logic. Interviewers ask about booleans to assess your understanding of truthiness, short-circuit evaluation, and the bool subclass-of-int relationship. Questions about truthy/falsy values, the difference between == and is for boolean comparison, and the behavior of logical operators are common in Python interviews.",
    keyPoints: [
      "bool has two values: True and False (capital T and F, lowercase is not a keyword)",
      "bool is a subclass of int: True == 1, False == 0",
      "Every Python object has a truth value determined by __bool__() or __len__()",
      "Falsy values: False, None, 0, 0.0, 0j, '' (empty string), [] (empty list), {} (empty dict), set()",
      "Truthy values: True, non-zero numbers, non-empty strings, non-empty containers, custom objects (default True)",
      "Logical operators (and, or, not) short-circuit and return operand values, not necessarily bool",
      "Comparison operators (==, !=, <, >, <=, >=) always return bool"
    ],
    deepExplanation: "The bool class is a subclass of int in CPython, implemented as a singleton pattern. True and False are single objects (singletons) — there is only one instance of True and one of False in any Python session. This is why you can safely use is to compare with True/False, though == is more common and equally reliable. The bool type represents values 1 (True) and 0 (False), and its __str__ method returns 'True' or 'False' instead of '1' or '0'. The truthiness of objects is determined by their __bool__ method. If a class defines __bool__(), Python calls it to determine truthiness. If __bool__ is not defined, Python falls back to __len__() — an object is truthy if len() returns non-zero. If neither method is defined, the object is always considered truthy. This protocol enables container classes to define emptiness as falsy and custom classes to define their own truthiness logic. The interpreter uses this truthiness protocol in if statements, while loops, and logical operations. When you write if x:, Python calls bool(x), which invokes x.__bool__() or x.__len__(). This means if my_list: and if len(my_list) > 0: are equivalent, but the former is more Pythonic. The and and or operators are not guaranteed to return bool — they return the last evaluated operand. For 0 and 10, Python evaluates 0 (falsy) and short-circuits, returning 0. For 3 or 10, Python evaluates 3 (truthy) and short-circuits, returning 3. This enables idioms like default = user_input or 'default_value'. The not operator always returns a bool (True or False), regardless of the input's truthiness. Understanding this distinction between logical operators (and, or) which return operand values and not which always returns bool is crucial for writing correct Python code.",
    syntax: "# Boolean values and truthiness\nt = True\nf = False\n\nprint(t and f)    # False\nprint(t or f)     # True\nprint(not t)      # False\nprint(t + 1)      # 2 (True is 1)\n\n# Truthiness of objects\nprint(bool(0))     # False\nprint(bool(42))    # True\nprint(bool([]))    # False\nprint(bool([1]))   # True\nprint(bool(\"\"))    # False\nprint(bool(\"Hi\"))  # True",
    practicalExamples: [
      {
        title: "Truthiness of Different Types",
        explanation: "Demonstrates which values are truthy and falsy across different Python types.",
        code: "# Falsy values (all evaluate to False)\nfalsy_values = [False, None, 0, 0.0, 0j, \"\", [], (), {}, set(), range(0)]\nfor val in falsy_values:\n    print(f\"bool({val!r:10s}) = {bool(val)}\")\n\nprint()\n\n# Truthy values (all evaluate to True)\ntruthy_values = [True, 1, -1, 3.14, \"hello\", [0], (None,), {\"key\": 0}, {0}, range(1)]\nfor val in truthy_values:\n    print(f\"bool({val!r:10s}) = {bool(val)}\")"
      },
      {
        title: "Short-Circuit Logic and Truthiness Idioms",
        explanation: "Shows practical patterns using short-circuit evaluation and truthiness.",
        code: "# Default value pattern\nuser_name = \"\"\ndisplay_name = user_name or \"Guest\"\nprint(f\"Display name: {display_name}\")  # Guest\n\nuser_name = \"Alice\"\ndisplay_name = user_name or \"Guest\"\nprint(f\"Display name: {display_name}\")  # Alice\n\n# Safe attribute access\nclass User:\n    def __init__(self, name, email=None):\n        self.name = name\n        self.email = email\n\ndef get_contact(user):\n    return user and user.email or \"No email\"\n\nu1 = User(\"Alice\")\nu2 = User(\"Bob\", \"bob@example.com\")\nprint(f\"Alice: {get_contact(u1)}\")\nprint(f\"Bob: {get_contact(u2)}\")\n\n# Chained comparison with truthiness\nscore = 75\nif score and score >= 50:\n    print(\"Passing score\")"
      },
      {
        title: "Boolean Subclass of Int Gotchas",
        explanation: "Demonstrates the surprising behavior of booleans as int subclass.",
        code: "# bool is subclass of int\nprint(f\"issubclass(bool, int): {issubclass(bool, int)}\")\nprint(f\"True + True = {True + True}\")\nprint(f\"True * 5 = {True * 5}\")\nprint(f\"True / False\")  # ZeroDivisionError!\n\n# Common gotchas\nitems = [1, 2, 3]\ncount = len(items)\nif count == True:  # Bug! count == 1, not count > 0\n    print(\"Only one item\")\nelse:\n    print(f\"Has {count} items\")  # This runs (count is 3)\n\n# Correct pattern\nif count:\n    print(f\"Has {count} items\")\n\n# Boolean in sum()\nresults = [True, False, True, True, False]\nprint(f\"Number of True values: {sum(results)}\")\n\n# isinstance quirk\nprint(f\"isinstance(True, int): {isinstance(True, int)}\")  # True!"
      }
    ],
    output: "bool(False    ) = False\nbool(None     ) = False\nbool(0        ) = False\nbool(0.0      ) = False\nbool(0j       ) = False\nbool(''       ) = False\nbool([]       ) = False\nbool(())      ) = False\nbool({}       ) = False\nbool(set()    ) = False\nbool(range(0,0)) = False",
    visualDiagram: [
      "Python Truthiness Evaluation",
      "  |",
      "  +-- Object (any type)",
      "  |     |",
      "  |     +-- Has __bool__() ?",
      "  |     |     +-- Returns True/False directly",
      "  |     |",
      "  |     +-- Has __len__() ?",
      "  |     |     +-- __len__() != 0 -> True",
      "  |     |     +-- __len__() == 0 -> False",
      "  |     |",
      "  |     +-- Neither defined?",
      "  |           +-- Always True",
      "  |",
      "  +-- Falsy: None, False, 0, 0.0, 0j, '', [], (), {}, set()",
      "  +-- Truthy: Everything else"
    ],
    realProjectExample: "A configuration validation system uses truthiness extensively. Optional configuration values use the pattern: self.timeout = kwargs.get('timeout') or 30. This falls back to 30 if timeout is not provided or explicitly set to 0 (though this can be a bug if 0 is a valid timeout). The validation functions use if config_key: shorthand to check if required keys have truthy values, and list comprehensions with boolean conditions filter invalid entries. The team learned to distinguish between 'missing' and 'falsy but valid' values over time.",
    interviewAnswer: {
      short: "Python's bool type has values True and False, is a subclass of int (True=1, False=0), and every object has a truthiness determined by __bool__() or __len__().",
      detailed: "bool is a subclass of int with singleton values True (1) and False (0). Every Python object has a truth value: falsy values include None, False, zero numeric values, empty containers, and empty strings; all other values are truthy. The and/or operators short-circuit and return operand values, while not always returns a bool. Use if x: instead of if x == True: for Pythonic truthiness checking."
    },
    commonMistakes: [
      "Using if x == True: instead of if x: (the latter is more Pythonic and handles truthiness)",
      "Not realizing that bool is a subclass of int — isinstance(True, int) returns True",
      "Using bool in arithmetic contexts unintentionally (True + True == 2)",
      "Assuming or always returns a boolean (it returns the last evaluated operand)"
    ],
    bestPractices: [
      "Use if x: for truthiness checking instead of if x == True: or if len(x) > 0:",
      "Use is when comparing to True, False, or None (though == works too for bool)",
      "Be careful with or for default values when 0, empty string, or False are valid values",
      "Use all() and any() for evaluating iterables of boolean conditions"
    ],
    performanceTips: [
      "Truthiness testing (if x:) is fast — it's just a single C function call to __bool__ or __len__",
      "Short-circuit evaluation in and/or can skip expensive computations",
      "Use any() and all() with generator expressions for efficient boolean aggregation: any(expensive(x) for x in large_iterable)"
    ],
    versionCompatibility: "The bool type has been available since Python 2.3. The __bool__ method replaced __nonzero__ in Python 3.0. The True, False, None keywords are singletons consistent across all Python 3 versions.",
    relatedLessons: ["lesson-10", "lesson-18"],
    practiceQuestions: [
      {
        question: "What values are considered falsy in Python?",
        answer: "The falsy values are: False, None, 0 (all numeric types: 0, 0.0, 0j), empty strings (''), empty containers ([], (), {}, set()), and range(0). All other values are truthy."
      },
      {
        question: "Why is bool a subclass of int?",
        answer: "For historical and pragmatic reasons. Boolean values were added to Python later, and making bool a subclass of int allowed backward compatibility with existing code that used 1 and 0 for true/false. True == 1 and False == 0."
      },
      {
        question: "What is the difference between and/or and not in terms of return type?",
        answer: "and and or return the last evaluated operand value (not necessarily bool). not always returns True or False. For example, 0 and 10 returns 0, while not 0 returns True."
      },
      {
        question: "How do you determine the truthiness of custom objects?",
        answer: "Define __bool__(self) to return True or False. If __bool__ is not defined, Python falls back to __len__() — an object is falsy if __len__() returns 0. If neither is defined, the object is always truthy."
      },
      {
        question: "When should you use is vs == for boolean comparison?",
        answer: "Both work because True and False are singletons. is checks identity (same object), == checks equality (same value). Since True is a singleton, True is True is True. For readability, use is for None (x is None) and == for boolean comparisons."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Truthiness Classifier",
        description: "Write a function that takes any value and returns 'truthy' or 'falsy' based on its boolean evaluation.",
        solution: "def classify_truthiness(value):\n    return \"truthy\" if value else \"falsy\"\n\ntest_values = [0, 1, \"\", \"hello\", [], [1, 2], None, False, True, {}, {\"a\": 1}]\nfor v in test_values:\n    print(f\"{str(v):>10s} -> {classify_truthiness(v)}\")"
      },
      {
        difficulty: "medium",
        title: "Custom Truthiness",
        description: "Create a class where an object is truthy only if its value is between 0 and 100 inclusive.",
        solution: "class RangeValue:\n    def __init__(self, value):\n        self.value = value\n\n    def __bool__(self):\n        return 0 <= self.value <= 100\n\n    def __repr__(self):\n        return f\"RangeValue({self.value})\"\n\nprint(bool(RangeValue(50)))   # True\nprint(bool(RangeValue(-1)))   # False\nprint(bool(RangeValue(101)))  # False\nprint(bool(RangeValue(0)))    # True\nprint(bool(RangeValue(100)))  # True\n\n# Using in conditions\nvalues = [-5, 0, 50, 100, 150]\nfor v in values:\n    rv = RangeValue(v)\n    if rv:\n        print(f\"{v}: Pass\")"
      },
      {
        difficulty: "hard",
        title: "Boolean Expression Evaluator",
        description: "Implement a function that evaluates a simple boolean expression string with variables, supporting and, or, not, and parentheses.",
        solution: "import re\n\ndef evaluate_boolean(expression, variables):\n    \"\"\"Evaluate boolean expression with variable substitution.\n    \n    Args:\n        expression: String like \"A and not B or (C and D)\"\n        variables: Dict mapping variable names to boolean values\n    \"\"\"\n    local_vars = {k: bool(v) for k, v in variables.items()}\n    local_vars.update({\"True\": True, \"False\": False})\n    try:\n        result = eval(expression, {\"__builtins__\": {}}, local_vars)\n        return bool(result)\n    except Exception as e:\n        return f\"Error: {e}\"\n\n# Test cases\nprint(evaluate_boolean(\"A and B\", {\"A\": True, \"B\": True}))\nprint(evaluate_boolean(\"A and B\", {\"A\": True, \"B\": False}))\nprint(evaluate_boolean(\"A or B\", {\"A\": False, \"B\": False}))\nprint(evaluate_boolean(\"not A\", {\"A\": True}))\nprint(evaluate_boolean(\"(A or B) and C\", {\"A\": False, \"B\": True, \"C\": True}))\nprint(evaluate_boolean(\"A and not B\", {\"A\": True, \"B\": True}))\n\n# Validation function using boolean logic\ndef validate_user(user):\n    rules = [\n        (\"has_name\", bool(user.get(\"name\"))),\n        (\"valid_age\", isinstance(user.get(\"age\"), (int, float)) and user[\"age\"] >= 0),\n        (\"has_email\", bool(user.get(\"email\"))),\n        (\"email_valid\", \"@\" in user.get(\"email\", \"\")),\n    ]\n    passed = all(condition for _, condition in rules)\n    details = {name: \"PASS\" if cond else \"FAIL\" for name, cond in rules}\n    return passed, details\n\nuser = {\"name\": \"Alice\", \"age\": 30, \"email\": \"alice@example.com\"}\npassed, details = validate_user(user)\nprint(f\"\\nUser valid: {passed}\")\nfor check, status in details.items():\n    print(f\"  {check}: {status}\")"
      }
    ],
    summary: "Python's bool type with values True and False is a subclass of int. Every Python object has a truthiness value determined by __bool__() or __len__(), enabling Pythonic conditional expressions like if x: instead of if x == True:.",
    keyTakeaways: [
      "bool is a subclass of int — True == 1, False == 0",
      "Falsy: None, False, 0, 0.0, 0j, '', [], (), {}, set()",
      "Use if x: for truthiness checking, not if x == True:",
      "and/or return operand values; not always returns bool",
      "Custom objects define truthiness via __bool__() or __len__()",
      "True and False are singletons — safe to compare with is"
    ],
    playgroundCode: "# Booleans Playground\n\nprint(\"=== Boolean Values ===\")\nprint(f\"True: {True}\")\nprint(f\"False: {False}\")\nprint(f\"type(True): {type(True)}\")\nprint(f\"True == 1: {True == 1}\")\nprint(f\"False == 0: {False == 0}\")\n\nprint(\"\\n=== Falsy Values ===\")\nfalsy = [None, False, 0, 0.0, '', [], (), {}, set()]\nfor v in falsy:\n    print(f\"  bool({v!r:>8s}) = {bool(v)}\")\n\nprint(\"\\n=== Logical Operations ===\")\nprint(f\"True and False: {True and False}\")\nprint(f\"True or False: {True or False}\")\nprint(f\"not True: {not True}\")\nprint(f\"0 and 10: {0 and 10}\")\nprint(f\"'hello' or 'default': {'hello' or 'default'}\")\nprint(f\"'' or 'default': {'' or 'default'}\")\n\nprint(\"\\n=== bool subclass of int ===\")\nprint(f\"True + True: {True + True}\")\nprint(f\"True * 10: {True * 10}\")\nprint(f\"sum([True, False, True]): {sum([True, False, True])}\")\nprint(f\"isinstance(True, int): {isinstance(True, int)}\")\n\nprint(\"\\n=== Pythonic Patterns ===\")\nitems = [1, 2, 3]\nif items:\n    print(f\"List has {len(items)} items\")\nresult = None\noutput = result or \"default\"\nprint(f\"Output: {output}\")"
  },
  {
    id: "lesson-18",
    number: 18,
    title: "None",
    category: "fundamentals",
    definition: "None is Python's null value, representing the absence of a value or a null reference. It is a singleton object of the NoneType class — there is exactly one instance of None in any Python session. None is used to indicate that a variable has no value, that a function returned nothing meaningful, or that a default argument should indicate 'no value provided'. In conditional contexts, None is falsy: bool(None) returns False. Functions that don't explicitly return a value return None implicitly. None is commonly used as a sentinel value in optional parameters, default values, and to indicate missing or uninitialized data.",
    whyInterviewersAsk: "None is a fundamental concept that appears in virtually every Python codebase. Interviewers ask about None to assess your understanding of singleton patterns, sentinel values, function returns, and the difference between None and other falsy values. Questions about None checking, mutable default arguments with None, and None vs 'null' in other languages are common in Python interviews.",
    keyPoints: [
      "None is a singleton object of the NoneType class — only one instance exists per Python session",
      "Use is None to compare with None, not == None (more Pythonic and faster)",
      "Functions return None by default if no return statement is provided",
      "None is falsy: bool(None) returns False",
      "None is often used as a sentinel for optional parameters (with default=None)",
      "None represents 'no value' while 0, '', [] represent 'empty value'",
      "None is a keyword (since Python 3.0) — not a reserved word in Python 2"
    ],
    deepExplanation: "None is implemented as a singleton in CPython — it's a global PyObject (the _Py_NoneStruct) that is initialized at interpreter startup and lives for the entire program lifetime. When Python code references None, it always points to the same object. The NoneType class cannot be instantiated directly — calling NoneType() raises TypeError. This singleton property means that using is None is both semantically correct and slightly faster than == None, since is compares memory addresses directly while == calls __eq__() which involves a method lookup. Under the hood, is None compares the pointer directly to the global None object, making it a single machine instruction. Functions without explicit return statements automatically return None. This is implemented in the compiler — when a function body ends without a return statement, or when a bare return (without a value) is executed, the bytecode generator emits LOAD_CONST None followed by RETURN_VALUE. The same applies to generators when StopIteration is raised. Common uses of None include: default values for mutable function parameters (avoiding the mutable default argument pitfall), representing missing data in databases and APIs, indicating optional features or configurations, and as a sentinel in algorithms (e.g., tree node children). The difference between None and other falsy values is semantically important: None means 'not provided' or 'unknown', while 0, '', and [] mean 'provided and empty'. Many bugs arise from treating all falsy values the same — for example, a function that returns None vs 0 may need different handling. Python 3.12 introduced the type NoneType in the types module for type hinting NoneType explicitly.",
    syntax: "# None usage patterns\nresult = None  # Explicitly no value\n\n# Checking for None\nif result is None:\n    print(\"No result available\")\n\n# Function returning None implicitly\ndef do_nothing():\n    pass\n\nprint(do_nothing())  # None\n\n# None as default argument\ndef process(data=None):\n    if data is None:\n        data = []\n    data.append(\"processed\")\n    return data",
    practicalExamples: [
      {
        title: "None as Sentinel Value",
        explanation: "Demonstrates using None as a sentinel for optional parameters and missing data.",
        code: "# None as sentinel for optional parameters\ndef find_user(database, user_id):\n    for user in database:\n        if user[\"id\"] == user_id:\n            return user\n    return None  # Not found\n\ndb = [\n    {\"id\": 1, \"name\": \"Alice\"},\n    {\"id\": 2, \"name\": \"Bob\"}\n]\n\nuser = find_user(db, 1)\nif user is not None:\n    print(f\"Found: {user['name']}\")\n\nuser = find_user(db, 999)\nif user is None:\n    print(\"User not found\")\n\n# None for uninitialized state\nclass Configuration:\n    def __init__(self):\n        self._cache = None\n\n    @property\n    def cache(self):\n        if self._cache is None:\n            self._cache = self._load_cache()\n        return self._cache\n\n    def _load_cache(self):\n        return {\"initialized\": True}"
      },
      {
        title: "None vs Other Falsy Values",
        explanation: "Demonstrates the important semantic difference between None and other falsy values.",
        code: "# None means 'no value' vs empty values\ndef get_score(username, scores):\n    return scores.get(username)  # Returns None if missing\n\nscores = {\"Alice\": 100, \"Bob\": 0, \"Charlie\": None}\n\nfor name in [\"Alice\", \"Bob\", \"Charlie\", \"David\"]:\n    score = get_score(name, scores)\n    if score is None:\n        print(f\"{name}: No score recorded (None)\")\n    elif score == 0:\n        print(f\"{name}: Scored 0\")\n    else:\n        print(f\"{name}: Scored {score}\")\n\n# The danger of using if score: instead of if score is None:\nprint(\"\\nUsing 'if score:' would treat Bob's 0 as missing!\")\n\nfor name in [\"Alice\", \"Bob\", \"Charlie\", \"David\"]:\n    score = get_score(name, scores)\n    if not score:  # Wrong! Treats 0 as falsy\n        print(f\"{name}: No score (incorrectly identifies Bob)\")"
      },
      {
        title: "None in Object-Oriented Design",
        explanation: "Shows the Null Object pattern and proper None handling in classes.",
        code: "class TreeNode:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\n\ndef tree_max(node):\n    \"\"\"Find maximum value in binary tree.\"\"\"\n    if node is None:\n        return float('-inf')\n    left_max = tree_max(node.left)\n    right_max = tree_max(node.right)\n    return max(node.value, left_max, right_max)\n\n# Build a tree\nroot = TreeNode(10)\nroot.left = TreeNode(5)\nroot.right = TreeNode(20)\nroot.right.left = TreeNode(15)\n\nprint(f\"Tree max: {tree_max(root)}\")\nprint(f\"Empty tree max: {tree_max(None)}\")"
      }
    ],
    output: "Found: Alice\nUser not found\nAlice: Scored 100\nBob: Scored 0\nCharlie: No score recorded (None)\nDavid: No score recorded (None)",
    visualDiagram: [
      "None in Python",
      "  |",
      "  +-- Singleton: Only one None exists per session",
      "  |     - None is None -> True (always same object)",
      "  |     - id(None) is constant",
      "  |",
      "  +-- NoneType class cannot be instantiated",
      "  |",
      "  +-- Uses:",
      "  |     - Function return (no return -> None)",
      "  |     - Optional/missing values",
      "  |     - Mutable default args (data=None)",
      "  |     - Sentinel for 'not found'",
      "  |     - Uninitialized state",
      "  |",
      "  +-- Check: if x is None (not if x == None)"
    ],
    realProjectExample: "A REST API framework uses None extensively to represent optional request parameters. When a query parameter is not provided, it arrives as None rather than an empty string, allowing the framework to distinguish between 'parameter not provided' and 'parameter provided as empty'. This distinction is critical for partial updates in PATCH endpoints. The framework also uses None as a sentinel in caching: cache.get(key) returns None for cache misses, which is different from a cached value that happens to be 0, False, or an empty string.",
    interviewAnswer: {
      short: "None is Python's null value, a singleton of the NoneType class, representing the absence of a value. Use is None for comparison, not == None.",
      detailed: "None is a singleton object that represents the absence of a value. Functions return None implicitly if no return statement is provided. Use if x is None: and if x is not None: for comparison — is is faster and more idiomatic than ==. None is falsy but semantically different from other falsy values (0, '', []): None means 'no value' while the others mean 'empty value'."
    },
    commonMistakes: [
      "Using == None instead of is None (is is faster and more Pythonic)",
      "Using if not x: when x could be 0 or False (valid values that are falsy but not None)",
      "Not returning from a function and accidentally getting None instead of expected value",
      "Using None as a default for mutable arguments without creating a fresh mutable inside the function"
    ],
    bestPractices: [
      "Always use is None and is not None for comparison (never == None or != None)",
      "Use None as default for mutable function parameters, then create fresh mutable inside",
      "Distinguish between None (no value) and other falsy values (empty value) in your logic",
      "Document when a function can return None in its docstring"
    ],
    performanceTips: [
      "is None is faster than == None (is compares pointers directly, == calls __eq__)",
      "None is a singleton — checking identity is a single C pointer comparison",
      "Using None as a sentinel is memory-efficient (only one object exists)"
    ],
    versionCompatibility: "None has been a keyword since Python 3.0 (in Python 2, None was not a keyword but a built-in constant that could be reassigned). Python 3.12 added NoneType to the types module. The is operator behavior with None has been consistent across all Python 3 versions.",
    relatedLessons: ["lesson-17", "lesson-12"],
    practiceQuestions: [
      {
        question: "What is None in Python?",
        answer: "None is a singleton object of the NoneType class representing the absence of a value. It is Python's null value, used similarly to null in other languages. There is exactly one instance of None in any Python session."
      },
      {
        question: "How do you check if a variable is None?",
        answer: "Use if x is None: or if x is not None:. This is more Pythonic and slightly faster than using == because is compares memory addresses directly while == calls the __eq__ method."
      },
      {
        question: "What is the difference between None and False?",
        answer: "None represents the absence of a value (null/missing). False is a concrete boolean value. Both are falsy (bool(None) is False), but they are semantically different and should be checked with is None vs == False."
      },
      {
        question: "What does a Python function return if there's no return statement?",
        answer: "A function without a return statement, or with a bare 'return' without a value, returns None. This is implemented by the compiler inserting LOAD_CONST None / RETURN_VALUE at the end of the function body."
      },
      {
        question: "Why use None as a default for mutable arguments?",
        answer: "Using None as default for mutable arguments avoids the mutable default argument pitfall. The default is evaluated once at function definition time; if it's a mutable object, all calls share the same object. Using None and creating a new mutable inside the function ensures a fresh object per call."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Safe Division",
        description: "Write a function that divides two numbers and returns None if division would raise ZeroDivisionError.",
        solution: "def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))\nprint(safe_divide(7, 3))"
      },
      {
        difficulty: "medium",
        title: "None-Aware Deep Get",
        description: "Write a function that safely accesses nested dictionary keys, returning None if any key in the chain is missing.",
        solution: "def deep_get(d, *keys):\n    current = d\n    for key in keys:\n        if isinstance(current, dict) and key in current:\n            current = current[key]\n        else:\n            return None\n    return current\n\ndata = {\n    \"user\": {\n        \"profile\": {\n            \"name\": \"Alice\",\n            \"address\": {\n                \"city\": \"NYC\"\n            }\n        }\n    }\n}\n\nprint(deep_get(data, \"user\", \"profile\", \"name\"))\nprint(deep_get(data, \"user\", \"profile\", \"address\", \"city\"))\nprint(deep_get(data, \"user\", \"settings\"))\nprint(deep_get(data, \"missing\", \"key\"))"
      },
      {
        difficulty: "hard",
        title: "None-Propagation Calculator",
        description: "Implement a calculator where any operation involving None returns None, without using if statements or conditional logic.",
        solution: "class Maybe:\n    def __init__(self, value):\n        self._value = value\n\n    def __add__(self, other):\n        if self._value is None or (isinstance(other, Maybe) and other._value is None):\n            return Maybe(None)\n        if isinstance(other, Maybe):\n            return Maybe(self._value + other._value)\n        return Maybe(self._value + other)\n\n    def __sub__(self, other):\n        if self._value is None or (isinstance(other, Maybe) and other._value is None):\n            return Maybe(None)\n        if isinstance(other, Maybe):\n            return Maybe(self._value - other._value)\n        return Maybe(self._value - other)\n\n    def __mul__(self, other):\n        if self._value is None or (isinstance(other, Maybe) and other._value is None):\n            return Maybe(None)\n        if isinstance(other, Maybe):\n            return Maybe(self._value * other._value)\n        return Maybe(self._value * other)\n\n    def __repr__(self):\n        return f\"Maybe({self._value})\"\n\n# Test\nx = Maybe(10)\ny = Maybe(5)\nn = Maybe(None)\n\nprint(f\"x + y = {x + y}\")\nprint(f\"x + n = {x + n}\")\nprint(f\"n + y = {n + y}\")\nprint(f\"n + n = {n + n}\")\nprint(f\"x * y = {x * y}\")"
      }
    ],
    summary: "None is Python's singleton null value representing the absence of a value. It is falsy but semantically distinct from other falsy values. Use is None for comparison, None as default for mutable arguments, and None as a sentinel for missing or uninitialized data.",
    keyTakeaways: [
      "None is a singleton — only one instance exists per Python session",
      "Always use is None / is not None for comparison (not == None)",
      "Functions without return statements return None implicitly",
      "Use None as default for mutable function arguments to avoid shared mutable state",
      "None means 'no value' — semantically different from 0, '', [] (empty values)",
      "None is a keyword in Python 3 (unlike Python 2 where it could be reassigned)"
    ],
    playgroundCode: "# None Playground\n\nprint(\"=== None Basics ===\")\nprint(f\"None: {None}\")\nprint(f\"type(None): {type(None)}\")\nprint(f\"bool(None): {bool(None)}\")\nprint(f\"None is None: {None is None}\")\n\nprint(\"\\n=== None vs Other Values ===\")\nprint(f\"None == 0: {None == 0}\")\nprint(f\"None == '': {None == ''}\")\nprint(f\"None == False: {None == False}\")\nprint(f\"None is False: {None is False}\")\n\nprint(\"\\n=== Functions Return None ===\")\ndef no_return():\n    pass\n\ndef bare_return():\n    return\n\nprint(f\"no_return(): {no_return()}\")\nprint(f\"bare_return(): {bare_return()}\")\n\nprint(\"\\n=== Checking for None ===\")\nvalue = None\n\nif value is None:\n    print(\"value is None\")\n\nif not value:\n    print(\"value is falsy\")\n\nprint(\"\\n=== None in Practice ===\")\ndef get_config(key, config=None):\n    if config is None:\n        config = {}\n    return config.get(key)\n\nprint(f\"With config: {get_config('debug', {'debug': True})}\")\nprint(f\"Without config: {get_config('missing')}\")"
  },
  {
    id: "lesson-19",
    number: 19,
    title: "Type Checking",
    category: "fundamentals",
    definition: "Type checking in Python refers to determining the type of an object at runtime (dynamic type checking) or verifying type correctness before execution (static type checking). Python is dynamically typed, meaning type checking occurs at runtime. The built-in type() function returns the exact type of an object, while isinstance() checks if an object is an instance of a specified class or tuple of classes. Python 3.5+ introduced type hints (PEP 484) that enable optional static type checking, allowing developers to annotate function signatures and variables with expected types. Tools like mypy, pyright, and pytype perform static analysis to catch type errors before runtime.",
    whyInterviewersAsk: "Type checking reveals your understanding of Python's dynamic type system and type safety. Interviewers ask about type checking to assess whether you understand when to use type() vs isinstance(), how duck typing relates to type checking, and your familiarity with type hints for production code. Proper type checking prevents subtle bugs and improves code maintainability.",
    keyPoints: [
      "type() returns the exact type of an object as a type object (e.g., type(42) is <class 'int'>)",
      "isinstance() checks if an object is an instance of a class or tuple of classes (supports inheritance)",
      "issubclass() checks if a class is a subclass of another class",
      "Type hints (Python 3.5+) annotate expected types: def greet(name: str) -> str:",
      "Static type checkers (mypy, pyright) catch type errors without running the code",
      "Duck typing focuses on what an object can DO, not what it IS",
      "The typing module provides List, Dict, Optional, Union, Any, and other type constructs"
    ],
    deepExplanation: "The difference between type() and isinstance() is fundamental. type() returns the exact class of an object — it does not consider inheritance. isinstance() checks against the entire class hierarchy, making it the correct choice for most type checking. For example, isinstance(True, int) returns True because bool is a subclass of int, but type(True) is int returns False (it's bool). isinstance() also accepts a tuple of types: isinstance(x, (int, float)) checks if x is int or float. This is both more readable and more efficient than multiple type() calls. Python's type system also features abstract base classes (ABCs) in the collections.abc module, which enable isinstance() checks against abstract types: isinstance([], Iterable) returns True. Type hints are the modern approach to type checking in Python. They are defined in PEP 484 and are optional — the interpreter ignores them at runtime. However, they enable static type checkers to verify code before execution. The typing module provides generic types for containers (List[int], Dict[str, int]), Optional (Optional[str] is Union[str, None]), Union (Union[int, float]), and Any (untyped). Type variables (TypeVar) enable generic programming. At runtime, these type hints are stored in the __annotations__ attribute of functions and classes. The typing module's get_type_hints() function resolves forward references and string annotations. Duck typing is the Pythonic alternative to type checking — instead of checking if an object is a Duck, check if it has a quack() method. This is implemented through EAFP (Easier to Ask Forgiveness than Permission): try to call the method, catch AttributeError if it fails. The isinstance() approach (LBYL — Look Before You Leap) is sometimes preferred when you need to ensure an object supports multiple operations before proceeding.",
    syntax: "# Type checking with type() and isinstance()\nprint(type(42))         # <class 'int'>\nprint(isinstance(42, int))  # True\nprint(isinstance(42, (int, float)))  # True\n\n# Type hints (Python 3.5+)\ndef process(items: list[int]) -> dict[str, int]:\n    result: dict[str, int] = {}\n    for item in items:\n        result[str(item)] = item\n    return result",
    practicalExamples: [
      {
        title: "type() vs isinstance()",
        explanation: "Demonstrates the critical difference between type() and isinstance() with inheritance.",
        code: "# isinstance() supports inheritance\ndef check_type(obj):\n    print(f\"type({obj!r}) = {type(obj).__name__}\")\n    print(f\"isinstance int: {isinstance(obj, int)}\")\n    print(f\"isinstance float: {isinstance(obj, float)}\")\n    print(f\"isinstance number: {isinstance(obj, (int, float))}\")\n    print(f\"type is int: {type(obj) is int}\")\n    print()\n\ncheck_type(42)\ncheck_type(3.14)\ncheck_type(True)  # bool is subclass of int\n\n# isinstance with tuples\nprint(f\"isinstance('hello', (str, bytes)): {isinstance('hello', (str, bytes))}\")\nprint(f\"isinstance(b'hello', (str, bytes)): {isinstance(b'hello', (str, bytes))}\")"
      },
      {
        title: "Type Hints and Static Checking",
        explanation: "Shows how to use type hints and demonstrates what mypy would catch.",
        code: "from typing import List, Dict, Optional, Union, Any\n\n# Function with type hints\ndef process_user_data(\n    user_id: int,\n    name: str,\n    scores: Optional[List[int]] = None,\n    metadata: Dict[str, Any] = None\n) -> Dict[str, Any]:\n    \"\"\"Process user data with type hints.\"\"\"\n    if metadata is None:\n        metadata = {}\n    if scores is None:\n        scores = []\n\n    result: Dict[str, Any] = {\n        \"user_id\": user_id,\n        \"name\": name.upper(),\n        \"avg_score\": sum(scores) / len(scores) if scores else 0.0,\n        \"metadata_keys\": list(metadata.keys())\n    }\n    return result\n\n# Correct usage\nprint(process_user_data(1, \"Alice\", [85, 92, 78]))\n\n# Type checker would catch:\n# process_user_data(\"one\", \"Bob\")  # mypy error: wrong type for user_id\n\n# Variable type hints\ncount: int = 0\nnames: List[str] = []\nflag: Optional[bool] = None",
      },
      {
        title: "Duck Typing and Protocol Checking",
        explanation: "Demonstrates Pythonic duck typing vs isinstance checking.",
        code: "# Duck typing approach (Pythonic)\ndef make_sound(animal):\n    try:\n        return animal.quack()\n    except AttributeError:\n        return f\"{type(animal).__name__} can't quack!\"\n\nclass Duck:\n    def quack(self):\n        return \"Quack!\"\n\nclass Dog:\n    def bark(self):\n        return \"Woof!\"\n\nprint(make_sound(Duck()))\nprint(make_sound(Dog()))\n\n# Using isinstance (sometimes necessary)\nimport numbers\n\ndef double_all(items):\n    if isinstance(items, str):\n        return items * 2\n    if isinstance(items, numbers.Number):\n        return items * 2\n    if isinstance(items, (list, tuple)):\n        return [x * 2 for x in items]\n    return \"Unsupported type\"\n\nprint(double_all(5))\nprint(double_all(\"Hi\"))\nprint(double_all([1, 2, 3]))"
      }
    ],
    output: "type(42) = int\nisinstance int: True\nisinstance float: False\nisinstance number: True\ntype is int: True\n\ntype(3.14) = float\nisinstance int: False\nisinstance float: True\nisinstance number: True\ntype is float: True\n\ntype(True) = bool\nisinstance int: True\nisinstance float: False\nisinstance number: True",
    visualDiagram: [
      "Type Checking Approaches in Python",
      "  |",
      "  +-- Runtime Type Checking",
      "  |     +-- type(obj) -> exact class (no inheritance)",
      "  |     +-- isinstance(obj, cls) -> checks hierarchy",
      "  |     +-- issubclass(cls1, cls2) -> class relationship",
      "  |",
      "  +-- Static Type Checking",
      "  |     +-- Type hints (function annotations)",
      "  |     +-- mypy / pyright / pytype tools",
      "  |     +-- typing module (List, Dict, Optional)",
      "  |",
      "  +-- Duck Typing (Pythonic)",
      "  |     +-- 'If it walks like a duck...'",
      "  |     +-- Check behavior, not type",
      "  |     +-- EAFP: try/except instead of type check"
    ],
    realProjectExample: "A large microservices platform uses mypy with strict configuration to enforce type safety across 500+ Python services. The CI pipeline runs mypy on every pull request, catching type mismatches before they reach production. Type hints are mandatory for all public function signatures, and the team uses Protocol classes to define duck-typed interfaces explicitly. This caught an average of 15 type-related bugs per week that would have been discovered only at runtime in production.",
    interviewAnswer: {
      short: "Python uses type() for exact type, isinstance() for inherited type checking, and type hints (Python 3.5+) with mypy for static type validation.",
      detailed: "type(obj) returns the exact class. isinstance(obj, cls) checks against the class hierarchy and is preferred. Python 3.5+ supports optional type hints using the typing module (List, Dict, Optional, Union). Static type checkers like mypy verify type correctness before runtime. Duck typing remains Pythonic — check object behavior rather than type when appropriate."
    },
    commonMistakes: [
      "Using type(obj) is SomeClass instead of isinstance(obj, SomeClass) (fails with inheritance)",
      "Overusing type checking when duck typing would be more Pythonic",
      "Not using type hints for public function signatures in production code",
      "Using type() == instead of isinstance() for numeric types (misses bool subclass)"
    ],
    bestPractices: [
      "Prefer isinstance() over type() for type checks that should work with inheritance",
      "Use type hints for all public function signatures — they serve as documentation and enable static checking",
      "Consider duck typing (EAFP) over isinstance in many cases for more flexible code",
      "Configure mypy in your CI pipeline to catch type errors automatically"
    ],
    performanceTips: [
      "isinstance() is fast (C-level lookup in the MRO cache)",
      "type() is slightly faster than isinstance() for exact type checks",
      "Type hints have zero runtime performance impact (they're stripped before execution)"
    ],
    versionCompatibility: "Type hints introduced in Python 3.5 (PEP 484). Python 3.6 added variable annotations (PEP 526). Python 3.9 allows built-in generic types (list[int] instead of typing.List[int]). Python 3.10 added Union[X, Y] | syntax. Python 3.11 added Self type.",
    relatedLessons: ["lesson-7", "lesson-8"],
    practiceQuestions: [
      {
        question: "What is the difference between type() and isinstance()?",
        answer: "type() returns the exact class of an object without considering inheritance. isinstance() checks if an object is an instance of a class or any of its subclasses. isinstance() is usually preferred because it works correctly with inheritance."
      },
      {
        question: "What are type hints and how do they work?",
        answer: "Type hints (PEP 484) are optional annotations for function parameters and return values. They are ignored by the interpreter at runtime but can be used by static type checkers like mypy to catch type errors before execution. They also serve as inline documentation."
      },
      {
        question: "What is duck typing?",
        answer: "Duck typing means 'if it walks like a duck and quacks like a duck, it's a duck.' Instead of checking the type of an object, you check whether it has the methods and attributes you need. This is often implemented via EAFP (try/except) rather than isinstance checks."
      },
      {
        question: "When should you use type() vs isinstance()?",
        answer: "Use isinstance() when you want to accept subclasses (most cases). Use type() only when you need exact type matching and inheritance should not be considered, such as when serializing objects or implementing strict singletons."
      },
      {
        question: "How do you type hint a function that can return None?",
        answer: "Use Optional[Type] (e.g., Optional[str]) or the union syntax Type | None (Python 3.10+): def find() -> Optional[str]: or def find() -> str | None:."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Type Reporter",
        description: "Write a function that takes any value and returns a detailed report of its type using both type() and isinstance().",
        solution: "def type_report(value):\n    return {\n        \"exact_type\": type(value).__name__,\n        \"is_int\": isinstance(value, int),\n        \"is_float\": isinstance(value, float),\n        \"is_str\": isinstance(value, str),\n        \"is_bool\": isinstance(value, bool),\n        \"is_list\": isinstance(value, list),\n        \"is_dict\": isinstance(value, dict),\n        \"is_tuple\": isinstance(value, tuple),\n        \"is_none\": value is None\n    }\n\nprint(type_report(42))\nprint(type_report(\"Hello\"))\nprint(type_report(True))"
      },
      {
        difficulty: "medium",
        title: "Type-Safe Calculator",
        description: "Write a type-safe calculator using isinstance checks that handles int, float, and complex types appropriately.",
        solution: "import numbers\n\ndef type_safe_add(a, b):\n    if isinstance(a, (int, float, complex)) and isinstance(b, (int, float, complex)):\n        return a + b\n    if isinstance(a, str) and isinstance(b, str):\n        return a + b\n    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):\n        return type(a)(list(a) + list(b))\n    raise TypeError(f\"Cannot add {type(a).__name__} and {type(b).__name__}\")\n\nprint(type_safe_add(1, 2))\nprint(type_safe_add(1.5, 2.5))\nprint(type_safe_add(\"Hello, \", \"World!\"))\nprint(type_safe_add([1, 2], [3, 4]))\nprint(type_safe_add((1,), (2,)))"
      },
      {
        difficulty: "hard",
        title: "Generic Type Validator",
        description: "Write a function using typing.get_type_hints() that validates function arguments against their type hints at runtime.",
        solution: "import inspect\nfrom typing import get_type_hints\n\ndef validate_types(func):\n    hints = get_type_hints(func)\n    sig = inspect.signature(func)\n\n    def wrapper(*args, **kwargs):\n        bound = sig.bind(*args, **kwargs)\n        bound.apply_defaults()\n\n        for name, value in bound.arguments.items():\n            if name in hints:\n                expected = hints[name]\n                if not isinstance(value, expected):\n                    raise TypeError(\n                        f\"Argument '{name}' expected {expected.__name__}, \"\n                        f\"got {type(value).__name__}\"\n                    )\n        result = func(*args, **kwargs)\n\n        if 'return' in hints:\n            expected = hints['return']\n            if not isinstance(result, expected):\n                raise TypeError(\n                    f\"Return value expected {expected.__name__}, \"\n                    f\"got {type(result).__name__}\"\n                )\n        return result\n    return wrapper\n\n@validate_types\ndef greet(name: str, age: int) -> str:\n    return f\"{name} is {age} years old\"\n\nprint(greet(\"Alice\", 30))\n# print(greet(123, 30))  # TypeError: name expected str, got int\n# print(greet(\"Alice\", \"30\"))  # TypeError: age expected int, got str"
      }
    ],
    summary: "Python offers runtime type checking (type(), isinstance()), static type checking (type hints with mypy), and duck typing approaches. isinstance() is preferred over type() for most cases, and type hints enable early error detection. Understanding when to use each approach is essential for writing robust, maintainable code.",
    keyTakeaways: [
      "Use isinstance() over type() when inheritance should be considered",
      "Type hints are optional but enable static type checking with mypy/pyright",
      "Duck typing (EAFP) is often more Pythonic than explicit type checks",
      "The typing module provides List, Dict, Optional, Union, Any, and more",
      "type() returns exact class; isinstance() checks the full hierarchy",
      "Type hints have zero runtime cost but significant development benefits"
    ],
    playgroundCode: "# Type Checking Playground\n\nprint(\"=== type() vs isinstance() ===\")\nprint(f\"type(42): {type(42)}\")\nprint(f\"type(True): {type(True)}\")\nprint(f\"isinstance(True, int): {isinstance(True, int)}\")\nprint(f\"type(True) is int: {type(True) is int}\")\n\nprint(\"\\n=== isinstance with Tuples ===\")\ndef check_number(x):\n    if isinstance(x, (int, float, complex)):\n        return f\"{x} is a number\"\n    return f\"{x} is not a number\"\n\nprint(check_number(42))\nprint(check_number(3.14))\nprint(check_number(\"hello\"))\n\nprint(\"\\n=== Type Hints ===\")\ndef add(x: int, y: int) -> int:\n    return x + y\n\nprint(f\"add(2, 3): {add(2, 3)}\")\nprint(f\"add.__annotations__: {add.__annotations__}\")\n\nprint(\"\\n=== Duck Typing ===\")\nclass Duck:\n    def quack(self):\n        return \"Quack!\"\n\nclass Person:\n    def quack(self):\n        return \"I'm quacking like a duck!\"\n\ndef make_quack(obj):\n    return obj.quack()\n\nprint(make_quack(Duck()))\nprint(make_quack(Person()))"
  },
  {
    id: "lesson-20",
    number: 20,
    title: "f-Strings",
    category: "fundamentals",
    definition: "f-Strings (formatted string literals), introduced in Python 3.6, provide a concise and readable way to embed expressions inside string literals. An f-string is created by prefixing a string with 'f' or 'F' and using curly braces {} to include expressions that are evaluated at runtime and formatted using Python's string formatting mini-language. f-Strings combine the expressiveness of str.format() with the readability of simple string interpolation. They support arbitrary Python expressions inside the braces, including function calls, arithmetic, attribute access, and slicing. f-Strings also support format specifiers for controlling alignment, padding, precision, number formatting, and datetime formatting.",
    whyInterviewersAsk: "f-Strings are the modern, recommended way to format strings in Python. Interviewers ask about f-strings to assess whether you're up-to-date with modern Python features and understand string formatting best practices. Questions about f-string limitations, format specifiers, and comparisons to older formatting methods (% formatting, .format()) are common in Python interviews.",
    keyPoints: [
      "f-Strings are string literals prefixed with 'f' or 'F' containing expressions in {}",
      "Expressions inside {} are evaluated at runtime and converted to strings",
      "Support format specifiers: :.2f (2 decimal places), :>10 (right align width 10), :% (percentage)",
      "Can include any Python expression: function calls, arithmetic, attribute access, slicing",
      "Support nested f-strings for complex formatting (f-string inside f-string)",
      "f-Strings are faster than both % formatting and str.format()",
      "Braces can be escaped by doubling them: {{ and }} produce literal { and }"
    ],
    deepExplanation: "f-Strings are implemented at the language level — the parser recognizes the f prefix and compiles the string literal into code that creates a formatted string at runtime. When Python encounters f\"Hello {name}\", it's compiled into bytecode equivalent to: format('Hello ', name.__format__('')) + '' (conceptually). The expressions inside braces are compiled as regular Python expressions and evaluated in the current scope. This means they have access to all local and global variables, just like any other code. The f-string implementation uses the object's __format__ method, which is the same mechanism used by str.format(). The format specifier after the colon (:) is passed as an argument to __format__(). For strings, this controls alignment, padding, and width. For numbers, it controls precision, sign representation, and formatting type (decimal, hex, scientific). For datetimes, it accepts strftime-style format codes. An optimization in CPython's bytecode compiler handles simple f-strings (those containing only variable names) more efficiently, avoiding the overhead of building a format tree. f-Strings are limited in that they cannot contain backslashes inside the expression parts (though they can in the literal parts), and empty braces are not allowed. The expression cannot contain the # symbol used in format specs (like for alternative form). In Python 3.12, f-strings became more flexible — they can contain backslashes and be nested with the same quote type. The f-string syntax is: f\"text {expression:format_spec} text\". The format_spec follows the Format Specification Mini-Language (PEP 3101) which defines fill, alignment, sign, width, grouping, precision, and type. Nested f-strings allow dynamic format specifications: f\"{value:{width}.{precision}f}\" where width and precision are themselves variables.",
    syntax: "# f-string basics\nname = \"Alice\"\nage = 30\nprint(f\"{name} is {age} years old\")\n\n# Expressions\nprint(f\"{name.upper()} is {age + 5} in 5 years\")\n\n# Format specifiers\nprice = 49.99\nprint(f\"Price: ${price:.2f}\")\nprint(f\"Value: {price:>10.2f}\")\n\n# Nested f-strings\nwidth = 8\nprecision = 3\nvalue = 3.14159\nprint(f\"{value:{width}.{precision}f}\")",
    practicalExamples: [
      {
        title: "Basic f-String Usage and Expressions",
        explanation: "Demonstrates embedding various Python expressions inside f-strings.",
        code: "name = \"Alice\"\nage = 30\nscores = [85, 92, 78]\n\n# Basic variable substitution\nprint(f\"Name: {name}\")\nprint(f\"Age: {age}\")\n\n# Arithmetic expressions\nprint(f\"Next year: {age + 1}\")\nprint(f\"Average score: {sum(scores) / len(scores):.1f}\")\n\n# Method calls\nprint(f\"Uppercase: {name.upper()}\")\nprint(f\"Name length: {len(name)}\")\n\n# Conditional expressions\nstatus = \"adult\" if age >= 18 else \"minor\"\nprint(f\"Status: {status}\")\nprint(f\"Status (inline): {'adult' if age >= 18 else 'minor'}\")"
      },
      {
        title: "Format Specifiers and Alignment",
        explanation: "Demonstrates the full range of format specifiers for numbers, strings, and alignment.",
        code: "# Number formatting\npi = 3.1415926535\nprint(f\"Default: {pi}\")\nprint(f\"2 decimals: {pi:.2f}\")\nprint(f\"3 decimals: {pi:.3f}\")\nprint(f\"Scientific: {pi:e}\")\nprint(f\"Percentage: {0.856:.1%}\")\n\n# Integer formatting\nn = 255\nprint(f\"Decimal: {n}\")\nprint(f\"Hex: {n:#x}\")\nprint(f\"Binary: {n:b}\")\nprint(f\"Octal: {n:o}\")\n\n# Alignment and padding\nprint(f\"|{'left':<10}|\")\nprint(f\"|{'right':>10}|\")\nprint(f\"|{'center':^10}|\")\n\n# Number alignment\nvalue = 1234.5678\nprint(f\"|{value:<15.2f}|\")\nprint(f\"|{value:>15.2f}|\")\nprint(f\"|{value:^15.2f}|\")\n\n# Thousand separators\nlarge = 1234567\nprint(f\"{large:,}\")\nprint(f\"{large:_}\")"
      },
      {
        title: "Advanced f-String Techniques",
        explanation: "Shows nested f-strings, datetime formatting, debugging with = specifier, and multi-line f-strings.",
        code: "from datetime import datetime\n\n# Nested f-strings (dynamic format specs)\nwidth = 12\nprecision = 4\nvalue = 3.1415926535\nprint(f\"Dynamic: {value:{width}.{precision}f}\")\n\n# Datetime formatting\nnow = datetime.now()\nprint(f\"Date: {now:%Y-%m-%d}\")\nprint(f\"Time: {now:%H:%M:%S}\")\nprint(f\"Full: {now:%B %d, %Y at %I:%M %p}\")\n\n# Debugging with = (Python 3.8+)\nx = 42\ny = 7\nprint(f\"{x=}\")\nprint(f\"{x=}, {y=}\")\nprint(f\"{x + y = }\")  # Includes spaces\n\n# Multi-line f-strings\nname = \"Alice\"\nage = 30\noccupation = \"Engineer\"\nprofile = (\n    f\"Name: {name}\\n\"\n    f\"Age: {age}\\n\"\n    f\"Occupation: {occupation}\"\n)\nprint(f\"\\nProfile:\\n{profile}\")"
      }
    ],
    output: "Name: Alice\nAge: 30\nNext year: 31\nAverage score: 85.0\nUppercase: ALICE\nName length: 5\nStatus: adult",
    visualDiagram: [
      "f-String Syntax Structure",
      "  |",
      "  +-- f\"text {expression:format_spec} text\"",
      "  |     |         |            |",
      "  |     |         |            +-- Optional: format specification",
      "  |     |         |                (.2f, >10, ^20, %)",
      "  |     |         |",
      "  |     |         +-- Python expression (evaluated at runtime)",
      "  |     |              variable, arithmetic, function call, slicing",
      "  |     |",
      "  |     +-- Optional text outside braces"
    ],
    realProjectExample: "A financial reporting system uses f-strings extensively for generating formatted reports. Currency values use f\"${amount:>10,.2f}\" for right-aligned, comma-separated dollar amounts with 2 decimal places. Date fields use f\"{date:%Y-%m-%d}\" for ISO format dates. Debug logs use Python 3.8's {variable=} syntax to include variable names automatically. The team standardized on f-strings over .format() and % formatting, resulting in more readable code and a 15% reduction in string-related bugs.",
    interviewAnswer: {
      short: "f-Strings (Python 3.6+) embed expressions inside string literals using {} braces, supporting format specifiers, arbitrary expressions, and fast execution.",
      detailed: "f-Strings are string literals prefixed with 'f' that evaluate expressions in {} at runtime. They support format specifiers for alignment, precision, and type formatting. f-Strings are faster than % formatting and str.format(), support arbitrary Python expressions, and Python 3.8+ added the {variable=} debugging syntax. They are the recommended string formatting approach for modern Python code."
    },
    commonMistakes: [
      "Trying to use backslashes inside f-string expressions (use variables instead or Python 3.12+)",
      "Forgetting that f-strings require 'f' prefix on the string literal",
      "Using f-strings with user input that contains { or } without proper escaping (use {{ }})",
      "Overcomplicating f-strings with overly long expressions instead of using intermediate variables"
    ],
    bestPractices: [
      "Use f-strings for all string formatting in Python 3.6+ code",
      "Keep f-string expressions simple — move complex logic to variables before the f-string",
      "Use {{ and }} to include literal curly braces in f-strings",
      "Use the {variable=} debugging syntax (Python 3.8+) in development and debugging code"
    ],
    performanceTips: [
      "f-Strings are faster than % formatting and str.format() because they're compiled at parse time",
      "Simple f-strings (with direct variable references) have optimized bytecode in CPython",
      "Avoid deeply nested f-strings for readability rather than performance — they compile correctly"
    ],
    versionCompatibility: "f-Strings introduced in Python 3.6 (PEP 498). Python 3.8 added self-documenting expressions with {variable=} syntax. Python 3.12 made f-strings more flexible — allowing backslashes in expressions and nested f-strings with the same quote type.",
    relatedLessons: ["lesson-14", "lesson-9"],
    practiceQuestions: [
      {
        question: "What Python version introduced f-strings?",
        answer: "f-Strings were introduced in Python 3.6 via PEP 498. They are not available in Python 3.5 or earlier."
      },
      {
        question: "What types of expressions can be placed inside f-string braces?",
        answer: "Any valid Python expression including variables, arithmetic operations, function calls, method calls, attribute access, slicing, list comprehensions, conditional expressions, and lambda functions."
      },
      {
        question: "How do you include a literal curly brace in an f-string?",
        answer: "Use double curly braces: {{ renders as { and }} renders as }. For example, f\"{{hello}}\" produces \"{hello}\"."
      },
      {
        question: "What does the = specifier do in f-strings?",
        answer: "Added in Python 3.8, {variable=} prints both the variable name and its value, like 'variable=value'. It can include spaces: {x + y = } produces 'x + y = 15'."
      },
      {
        question: "How do f-strings compare in performance to % formatting and str.format()?",
        answer: "f-Strings are the fastest string formatting method in Python. They are compiled at parse time rather than being interpreted at runtime, and simple f-strings have optimized bytecode in CPython."
      }
    ],
    codingChallenges: [
      {
        difficulty: "easy",
        title: "Table Formatter",
        description: "Write a function that prints a list of (name, score) pairs as a formatted table using f-strings with alignment.",
        solution: "def print_scores(scores):\n    print(f\"{'Name':<10} {'Score':>5}\")\n    print(\"-\" * 15)\n    for name, score in scores:\n        print(f\"{name:<10} {score:>5}\")\n\nscores = [(\"Alice\", 95), (\"Bob\", 87), (\"Charlie\", 92)]\nprint_scores(scores)"
      },
      {
        difficulty: "medium",
        title: "Currency Formatter",
        description: "Write a function that formats a number as currency with f-strings: commas, 2 decimal places, leading dollar sign, and right-aligned in a 10-character field.",
        solution: "def format_currency(amount):\n    return f\"${amount:>10,.2f}\"\n\nvalues = [1234.5, 7.0, 1234567.89, -50.0]\nfor v in values:\n    print(f\"{v:>10.2f} -> {format_currency(v)}\")"
      },
      {
        difficulty: "hard",
        title: "Dynamic Table Generator",
        description: "Write a function that generates a formatted table from a list of dictionaries, auto-detecting column widths and using f-strings with dynamic format specs.",
        solution: "def format_table(rows):\n    if not rows:\n        return \"\"\n    headers = list(rows[0].keys())\n    col_widths = {h: len(h) for h in headers}\n    for row in rows:\n        for h in headers:\n            col_widths[h] = max(col_widths[h], len(str(row[h])))\n\n    header_line = \" | \".join(f\"{h:{col_widths[h]}}\" for h in headers)\n    separator = \"-+-{\".join(\"-\" * w for w in col_widths.values())\n\n    lines = [header_line, separator]\n    for row in rows:\n        line = \" | \".join(\n            f\"{str(row[h]):{col_widths[h]}}\" for h in headers\n        )\n        lines.append(line)\n\n    return '\\n'.join(lines)\n\ndata = [\n    {\"Name\": \"Alice\", \"Age\": 30, \"City\": \"New York\"},\n    {\"Name\": \"Bob\", \"Age\": 25, \"City\": \"Los Angeles\"},\n    {\"Name\": \"Charlie\", \"Age\": 35, \"City\": \"Chicago\"}\n]\nprint(format_table(data))"
      }
    ],
    summary: "f-Strings (Python 3.6+) are the modern, fastest, and most readable way to format strings in Python. They embed expressions in {} within string literals, support format specifiers, arbitrary expressions, and Python 3.8+ debugging syntax. f-Strings are the recommended formatting approach for all new Python code.",
    keyTakeaways: [
      "f-Strings are prefixed with 'f' and embed expressions in {}",
      "Support format specifiers: :.2f (precision), :>10 (alignment), :% (percentage)",
      "Faster than % formatting and str.format() — compiled at parse time",
      "Support arbitrary Python expressions, not just variables",
      "Python 3.8+ supports {variable=} for debugging",
      "Use {{ and }} for literal curly braces in f-strings"
    ],
    playgroundCode: "# f-Strings Playground\n\nname = \"Python\"\nversion = 3.12\n\nprint(\"=== Basic f-Strings ===\")\nprint(f\"{name} version {version}\")\nprint(f\"{name.upper()} version {version:.1f}\")\n\nprint(\"\\n=== Format Specifiers ===\")\npi = 3.1415926535\nprint(f\"pi = {pi:.4f}\")\nprint(f\"pi = {pi:.2f}\")\nprint(f\"pi = {pi:10.3f}\")\nprint(f\"pi = {pi:^10.3f}\")\n\nprint(\"\\n=== Number Formatting ===\")\nn = 1234567\nprint(f\"{n:,}\")\nprint(f\"Hex: {n:#x}\")\nprint(f\"Binary: {n:b}\")\n\nprint(\"\\n=== Debugging (Python 3.8+) ===\")\nx = 10\ny = 20\nprint(f\"{x=}\")\nprint(f\"{x + y = }\")\n\nprint(\"\\n=== Conditional Expressions ===\")\nage = 20\nprint(f\"{'Adult' if age >= 18 else 'Minor'}\")\n\nprint(\"\\n=== Escaping Braces ===\")\nprint(f\"{{Hello}} in braces\")\n\nprint(\"\\n=== Datetime ===\")\nfrom datetime import datetime\nnow = datetime.now()\nprint(f\"{now:%Y-%m-%d %H:%M:%S}\")"
  }
];
