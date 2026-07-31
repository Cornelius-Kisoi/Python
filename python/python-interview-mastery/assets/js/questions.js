/* ==========================================
   DEEP PYTHON INTERVIEW QUESTION BANK
   Hand-crafted questions testing real understanding
   ========================================== */

const DeepQuestions = {
    _all: [
        // --- FUNDAMENTALS & GOTCHAS ---
        {
            id: 'q1', type: 'multiple-choice', difficulty: 'medium', topic: 'gotchas',
            question: 'What does this code print?\n\n```python\nfuncs = []\nfor i in range(3):\n    funcs.append(lambda: i)\nprint([f() for f in funcs])\n```',
            options: ['[0, 1, 2]', '[2, 2, 2]', '[0, 0, 0]', 'Error: i is not defined'],
            correct: 1,
            explanation: 'Python closures capture variables by reference, not by value. By the time the lambdas execute, the loop has finished and `i` is 2. All three lambdas return 2.'
        },
        {
            id: 'q2', type: 'multiple-choice', difficulty: 'medium', topic: 'gotchas',
            question: 'What is the result of `[] is []` in Python?',
            options: ['True', 'False', 'None', 'Depends on implementation'],
            correct: 1,
            explanation: '`is` checks identity (memory address), not equality. Two separate list literals create two distinct objects in memory, so `[] is []` is False. `[] == []` would be True.'
        },
        {
            id: 'q3', type: 'multiple-choice', difficulty: 'hard', topic: 'gotchas',
            question: 'What does `0.1 + 0.2 == 0.3` evaluate to?',
            options: ['True', 'False', 'TypeError', '0.30000000000000004'],
            correct: 1,
            explanation: 'Floating-point representation error. 0.1 and 0.2 cannot be represented exactly in binary IEEE 754. The sum is 0.30000000000000004, which is not equal to 0.3. Use `round(0.1 + 0.2, 1) == 0.3` or `math.isclose()` for comparisons.'
        },
        {
            id: 'q4', type: 'multiple-choice', difficulty: 'medium', topic: 'gotchas',
            question: 'What is the output?\n\n```python\ndef func(x, items=[]):\n    items.append(x)\n    return items\n\nprint(func(1))\nprint(func(2))\nprint(func(3))\n```',
            options: ['[1] [2] [3]', '[1] [1, 2] [1, 2, 3]', 'Error: default arg is mutable', '[None] [None, 1] [None, 1, 2]'],
            correct: 1,
            explanation: 'Default arguments are evaluated once at function definition time, not each call. The same list object is shared across all calls, accumulating all values.'
        },
        {
            id: 'q5', type: 'multiple-choice', difficulty: 'hard', topic: 'gotchas',
            question: 'What does `type(True) is int` return?',
            options: ['False', 'True', 'TypeError', 'None'],
            correct: 1,
            explanation: 'In Python, `bool` is a subclass of `int`. True == 1 and False == 0. `isinstance(True, int)` is True, and `type(True) is int` is True because `bool` inherits from `int`.'
        },

        // --- DECORATORS & FUNCTIONS ---
        {
            id: 'q6', type: 'multiple-choice', difficulty: 'medium', topic: 'decorators',
            question: 'What does `functools.wraps` do when writing a decorator?',
            options: [
                'Wraps the decorated function in a try/except block',
                'Copies __name__, __doc__, and other metadata from the original function',
                'Creates a wrapper that validates arguments at runtime',
                'Prevents the decorated function from being called directly'
            ],
            correct: 1,
            explanation: '`functools.wraps` is a decorator that updates the wrapper function\'s metadata (__name__, __doc__, __module__, __dict__) to match the original function. Without it, introspection tools see the wrapper instead of the original.'
        },
        {
            id: 'q7', type: 'code-output', difficulty: 'hard', topic: 'decorators',
            question: 'What does this print?\n\n```python\ndef dec(func):\n    print("A", end="")\n    return func\n\n@dec\n@dec\ndef f():\n    print("B", end="")\n\nf()\n```',
            options: ['AB', 'AAB', 'AAB', 'BAA'],
            correct: 1,
            explanation: 'Decorators apply bottom-up (closest to function first) for decoration, but top-down for execution. `@dec` on `@dec def f()` means: first `f` is decorated with inner `@dec` (prints A), then result is decorated with outer `@dec` (prints A). When `f()` is called, only the original function body executes (prints B). So: AAB.'
        },
        {
            id: 'q8', type: 'multiple-choice', difficulty: 'medium', topic: 'functions',
            question: 'What is the difference between `args` and `kwargs` in function definitions?',
            options: [
                'args packs extra positional args into a tuple; kwargs packs extra keyword args into a dict',
                'args passes arguments by value; kwargs passes them by reference',
                'args is for required parameters; kwargs is for optional parameters',
                'args is for integers; kwargs is for string keys'
            ],
            correct: 0,
            explanation: '`*args` collects additional positional arguments into a tuple, while `**kwargs` collects additional keyword arguments into a dictionary. They allow functions to accept variable numbers of arguments.'
        },
        {
            id: 'q9', type: 'multiple-choice', difficulty: 'medium', topic: 'functions',
            question: 'What is a closure in Python?',
            options: [
                'A function that has access to variables from its enclosing scope even after the outer function has returned',
                'A function that closes all file handles automatically',
                'A special syntax for ending function definitions',
                'A built-in function that closes database connections'
            ],
            correct: 0,
            explanation: 'A closure is a nested function that remembers and accesses variables from the outer function\'s scope even after the outer function has finished execution. This is how decorators, factory functions, and callbacks work.'
        },
        {
            id: 'q10', type: 'multiple-choice', difficulty: 'hard', topic: 'functions',
            question: 'What is the LEGB rule in Python?',
            options: [
                'A debugging framework for Python applications',
                'The scope resolution order: Local, Enclosing, Global, Built-in',
                'A Python linting tool that checks code style',
                'A rule for formatting list comprehensions'
            ],
            correct: 1,
            explanation: 'LEGB stands for Local, Enclosing, Global, Built-in. This is the order in which Python looks up variable names. It first checks the local scope, then any enclosing function scopes, then the global module scope, and finally the built-in scope.'
        },

        // --- GENERATORS & ITERATORS ---
        {
            id: 'q11', type: 'multiple-choice', difficulty: 'medium', topic: 'generators',
            question: 'What is the key difference between `return` and `yield` in a Python function?',
            options: [
                'return exits the function permanently; yield pauses and can be resumed',
                'return can only return one value; yield can return multiple values at once',
                'return works in all functions; yield only works in recursive functions',
                'There is no difference; they are interchangeable'
            ],
            correct: 0,
            explanation: '`return` terminates the function and sends a value back to the caller. `yield` produces a value and suspends the function\'s state (local variables, instruction pointer) so it can be resumed later. Functions with `yield` are generator functions and return a generator iterator.'
        },
        {
            id: 'q12', type: 'code-output', difficulty: 'medium', topic: 'generators',
            question: 'What does this print?\n\n```python\ndef gen():\n    yield 1\n    yield 2\n    yield 3\n\nprint(list(gen())[:2])\n```',
            options: ['[1, 2]', '[1, 2, 3]', '[(1, 2)]', 'Error: generators are not subscriptable'],
            correct: 0,
            explanation: '`list(gen())` exhausts the generator, collecting all values into a list: [1, 2, 3]. Then `[:2]` slices the first two elements: [1, 2].'
        },
        {
            id: 'q13', type: 'multiple-choice', difficulty: 'hard', topic: 'generators',
            question: 'What is `yield from` used for in Python?',
            options: [
                'To yield multiple values at once from a single yield statement',
                'To delegate part of a generator\'s operations to another generator or iterable',
                'To create an infinite generator',
                'To convert a regular function into a generator'
            ],
            correct: 1,
            explanation: '`yield from <iterable>` delegates the yielding to another iterable or generator. It yields all values from the sub-iterable one by one, and also handles communication (send/throw) between the caller and the sub-generator.'
        },
        {
            id: 'q14', type: 'multiple-choice', difficulty: 'medium', topic: 'iterators',
            question: 'What protocol must an object implement to be used in a `for` loop?',
            options: [
                'The __iter__ and __next__ methods (iterator protocol)',
                'The __loop__ method',
                'The __getitem__ method only',
                'The __contains__ method'
            ],
            correct: 0,
            explanation: 'To be iterable, an object must implement `__iter__()` (returning an iterator). An iterator must implement `__next__()` (returning the next element or raising StopIteration). Alternatively, an object can implement `__getitem__` with integer indices for fallback iteration.'
        },

        // --- OOP & CLASSES ---
        {
            id: 'q15', type: 'multiple-choice', difficulty: 'hard', topic: 'oop',
            question: 'What is the MRO (Method Resolution Order) and how is it determined?',
            options: [
                'The order in which methods are written in a class body',
                'The order Python searches for methods in inheritance; uses C3 linearization',
                'A runtime optimizer that reorders method calls for performance',
                'A special method that resolves naming conflicts between modules'
            ],
            correct: 1,
            explanation: 'MRO determines the order Python searches for methods in a class hierarchy. Python uses C3 linearization (cooperative multiple inheritance). You can view it via `ClassName.__mro__` or `ClassName.mro()`. MRO ensures each class appears before its parents and maintains monotonicity.'
        },
        {
            id: 'q16', type: 'multiple-choice', difficulty: 'medium', topic: 'oop',
            question: 'What is the `super()` function used for?',
            options: [
                'To call the parent class\'s constructor or methods in the MRO order',
                'To create a super-user who can access all methods',
                'To mark a method as overridden',
                'To access private methods from outside the class'
            ],
            correct: 0,
            explanation: '`super()` returns a proxy object that delegates method calls to the next class in the MRO. It\'s commonly used in `__init__` to call parent class constructors, but works for any method. In multiple inheritance, `super()` follows the C3 linearization order.'
        },
        {
            id: 'q17', type: 'multiple-choice', difficulty: 'hard', topic: 'oop',
            question: 'What are descriptors in Python?',
            options: [
                'Objects that define metadata about a class using docstrings',
                'Objects that override attribute access via __get__, __set__, or __delete__',
                'A special type of decorator for class methods',
                'Functions that describe the purpose of a variable'
            ],
            correct: 1,
            explanation: 'Descriptors are objects that implement `__get__()`, `__set__()`, and/or `__delete__()` methods. When a descriptor is assigned as a class attribute, it controls attribute access. Examples: `property`, `classmethod`, `staticmethod`, and `__slots__`.'
        },
        {
            id: 'q18', type: 'multiple-choice', difficulty: 'hard', topic: 'oop',
            question: 'What is `__slots__` and why use it?',
            options: [
                'A special dunder that defines a class\'s available attributes, saving memory by eliminating the instance __dict__',
                'A way to reserve memory for future attributes in a class',
                'A list of methods that can be called with the @ syntax',
                'A decorator that creates getter/setter methods for class attributes'
            ],
            correct: 0,
            explanation: '`__slots__` declares a fixed set of attributes for instances. Python reserves space for these in a compact array rather than a per-instance `__dict__`, drastically reducing memory usage (especially for millions of instances). You cannot add new attributes not listed in `__slots__`.'
        },
        {
            id: 'q19', type: 'multiple-choice', difficulty: 'hard', topic: 'oop',
            question: 'What is a metaclass in Python?',
            options: [
                'A class that creates other classes, where type is the default metaclass',
                'A subclass of a class that inherits all its methods',
                'A built-in class for managing memory allocation',
                'A class that can only have one instance'
            ],
            correct: 0,
            explanation: 'A metaclass is the "class of a class" — it creates class objects. By default, `type` is the metaclass. You can create custom metaclasses by inheriting from `type` and overriding `__new__` or `__init__`. Metaclasses control class creation, registration, and validation (e.g., ORMs, abstract base classes).'
        },

        // --- DATA STRUCTURES ---
        {
            id: 'q20', type: 'multiple-choice', difficulty: 'hard', topic: 'datastructures',
            question: 'How does the `dict` type handle hash collisions?',
            options: [
                'It uses open addressing with quadratic probing in CPython',
                'It overwrites the previous key-value pair silently',
                'It raises a HashCollisionError exception',
                'It stores colliding keys in a separate overflow table'
            ],
            correct: 0,
            explanation: 'CPython\'s dict uses open addressing with pseudo-random probing (a form of quadratic probing). When a hash collision occurs, it probes alternative slots using a perturb-based scheme. This is different from the older "chaining with linked lists" approach.'
        },
        {
            id: 'q21', type: 'multiple-choice', difficulty: 'medium', topic: 'datastructures',
            question: 'What is the time complexity of `x in list` vs `x in set`?',
            options: [
                'O(n) for list, O(1) average for set',
                'O(1) for both',
                'O(n) for both',
                'O(log n) for list, O(1) for set'
            ],
            correct: 0,
            explanation: '`x in list` performs a linear scan, O(n). `x in set` uses hash-based lookup, O(1) average case and O(n) worst case (rare with good hashing). Always use sets for membership testing when order doesn\'t matter.'
        },
        {
            id: 'q22', type: 'code-output', difficulty: 'medium', topic: 'datastructures',
            question: 'What does this print?\n\n```python\nd = {1: "a", 2: "b", 3: "c"}\nprint(d | {3: "x", 4: "y"})\n```',
            options: [
                '{1: "a", 2: "b", 3: "x", 4: "y"}',
                '{1: "a", 2: "b", 3: "c", 4: "y"}',
                'Error: unsupported operand type(s) for |',
                '{1: "a", 2: "b", 3: "a", 4: "y"}'
            ],
            correct: 0,
            explanation: 'The `|` operator (Python 3.9+) merges two dicts. For duplicate keys, the right-hand dict wins. `d | {3: "x", 4: "y"}` creates a new dict where key 3 takes value "x" from the right operand.'
        },
        {
            id: 'q23', type: 'multiple-choice', difficulty: 'medium', topic: 'datastructures',
            question: 'What is the difference between `remove`, `pop`, and `del` on a list?',
            options: [
                'remove deletes by value (first match), pop deletes by index and returns it, del deletes by index without returning',
                'remove deletes by index, pop deletes by value, del deletes everything',
                'remove is O(1), pop is O(n), del cannot be used on lists',
                'They are all synonyms with identical behavior'
            ],
            correct: 0,
            explanation: '`list.remove(x)` removes the first item equal to x (raises ValueError if not found). `list.pop(i)` removes and returns the item at index i (defaults to last). `del list[i]` removes the item at index i without returning it.'
        },

        // --- ADVANCED PYTHON ---
        {
            id: 'q24', type: 'multiple-choice', difficulty: 'hard', topic: 'advanced',
            question: 'What is the GIL (Global Interpreter Lock)?',
            options: [
                'A mutex in CPython that prevents multiple threads from executing Python bytecode simultaneously',
                'A garbage collection algorithm used for cyclic reference detection',
                'A license agreement for using Python in commercial projects',
                'A global variable that stores all imported module references'
            ],
            correct: 0,
            explanation: 'The GIL is a mutex in CPython that protects access to Python objects, preventing multiple native threads from executing Python bytecode at once. This simplifies memory management but limits CPU-bound threading. I/O-bound threads release the GIL during blocking operations.'
        },
        {
            id: 'q25', type: 'multiple-choice', difficulty: 'hard', topic: 'advanced',
            question: 'How does Python\'s garbage collector handle circular references?',
            options: [
                'It cannot handle them; circular references cause memory leaks',
                'It uses a generational cyclic garbage collector that runs periodically',
                'It uses mark-and-sweep on every object allocation',
                'It detects cycles at compile time and prevents them'
            ],
            correct: 1,
            explanation: 'CPython uses reference counting as primary memory management. For circular references (where refcount never reaches 0), the generational cyclic garbage collector periodically detects and collects unreachable object cycles. The `gc` module provides control over this collector.'
        },
        {
            id: 'q26', type: 'multiple-choice', difficulty: 'hard', topic: 'advanced',
            question: 'What does the `@contextmanager` decorator from contextlib do?',
            options: [
                'It converts a generator function into a context manager class',
                'It measures the execution time of a code block',
                'It creates a thread-safe context for shared variables',
                'It manages the memory context for C extensions'
            ],
            correct: 0,
            explanation: '`@contextmanager` from `contextlib` decorates a generator function that yields exactly once. The code before `yield` runs on `__enter__`, the yielded value is the `as` target, and the code after `yield` runs on `__exit__` (even if an exception occurs).'
        },
        {
            id: 'q27', type: 'multiple-choice', difficulty: 'hard', topic: 'advanced',
            question: 'What is the difference between `__str__` and `__repr__`?',
            options: [
                '__repr__ is for developers (unambiguous), __str__ is for users (readable). __repr__ falls back to __str__ if missing',
                '__str__ is for developers, __repr__ is for users. __str__ falls back to __repr__ if missing',
                '__str__ is called by print(), __repr__ is called by repr(). They are independent of each other',
                'Both are identical in Python; they\'re aliases'
            ],
            correct: 0,
            explanation: '`__repr__` should return an unambiguous representation of the object, ideally a string that can recreate the object. `__str__` should return a readable, user-friendly string. If `__str__` is not defined, Python falls back to `__repr__`. `print(x)` calls `str(x)`, which calls `__str__`.'
        },
        {
            id: 'q28', type: 'code-output', difficulty: 'medium', topic: 'advanced',
            question: 'What does this print?\n\n```python\nprint(all([]))\nprint(any([]))\n```',
            options: ['True False', 'False True', 'True True', 'False False'],
            correct: 0,
            explanation: '`all([])` returns True because there are no falsey elements (vacuous truth). `any([])` returns False because there are no truthy elements. For empty iterables: all = True, any = False.'
        },
        {
            id: 'q29', type: 'multiple-choice', difficulty: 'hard', topic: 'advanced',
            question: 'What is the walrus operator `:=` and where can it be used?',
            options: [
                'It assigns a value to a variable as part of an expression, useful in while-loops and comprehensions (Python 3.8+)',
                'It compares two values for identity, similar to the `is` keyword',
                'It creates a walrus emoji in string literals',
                'It performs bitwise XOR assignment'
            ],
            correct: 0,
            explanation: 'The walrus operator (assignment expression) `:=` assigns values to variables within larger expressions. Common uses: `while (line := f.readline()):`, `[y for x in data if (y := clean(x))]`, and `if (match := pattern.search(text)):`.'
        },

        // --- MODERN PYTHON ---
        {
            id: 'q30', type: 'multiple-choice', difficulty: 'medium', topic: 'modern',
            question: 'What does Python\'s `match` statement (3.10+) do?',
            options: [
                'Structural pattern matching that can match against patterns, sequences, mappings, and class instances',
                'A faster version of the `switch` statement from C',
                'A regex matching function built into the language',
                'A tool for matching function signatures at runtime'
            ],
            correct: 0,
            explanation: 'Python 3.10\'s `match` statement performs structural pattern matching. It can match against literals, capture variables, match sequences (`case [a, b]:`), mappings (`case {"key": val}:`), class instances, and supports guards with `if`.'
        },
        {
            id: 'q31', type: 'multiple-choice', difficulty: 'medium', topic: 'modern',
            question: 'What is a dataclass in Python?',
            options: [
                'A class automatically generating __init__, __repr__, __eq__, and other dunders from type-annotated fields',
                'A class that can only store primitive data types',
                'A built-in database ORM class',
                'A class that measures data transfer speeds'
            ],
            correct: 0,
            explanation: '`@dataclass` (PEP 557, Python 3.7+) automatically generates `__init__`, `__repr__`, `__eq__`, and optionally `__hash__`, `__lt__`, etc. based on class-annotated fields. Options include `order=True`, `frozen=True`, and `slots=True` (Python 3.10+).'
        },
        {
            id: 'q32', type: 'multiple-choice', difficulty: 'medium', topic: 'modern',
            question: 'What is `typing.Optional[str]` equivalent to?',
            options: [
                '`Union[str, None]`',
                '`str | None` (Python 3.10+)',
                'A string that can be omitted from function calls',
                'Both A and B are correct'
            ],
            correct: 3,
            explanation: '`Optional[str]` is equivalent to `Union[str, None]` (before 3.10) and `str | None` (Python 3.10+). It indicates a value that is either a string or None. The `Optional` name is somewhat misleading — it means "the value is optional (might be None)", not "the parameter is optional".'
        },

        // --- PERFORMANCE & MEMORY ---
        {
            id: 'q33', type: 'multiple-choice', difficulty: 'hard', topic: 'performance',
            question: 'Why is `__slots__` faster for attribute access?',
            options: [
                'It eliminates the per-instance __dict__, so attribute access uses fixed array offsets instead of dict lookups',
                'It caches attribute values in a global hash table',
                'It compiles attribute access into C function calls',
                'It pre-computes all attribute values at class definition time'
            ],
            correct: 0,
            explanation: 'Without `__slots__`, each instance has a `__dict__` for attribute storage, requiring a hash table lookup per access. With `__slots__`, attributes are stored in a compact array with descriptor-based access using fixed offsets — eliminating dict overhead and reducing memory.'
        },
        {
            id: 'q34', type: 'multiple-choice', difficulty: 'medium', topic: 'performance',
            question: 'What is the purpose of `__name__ == "__main__"`?',
            options: [
                'It checks if a script is being run directly vs being imported as a module',
                'It checks if the current file is the entry point of the program',
                'It verifies the __name__ attribute exists on the current module',
                'Both A and B'
            ],
            correct: 3,
            explanation: 'When a Python file is run directly, Python sets `__name__ = "__main__"`. When imported, `__name__` is the module name. This idiom allows a file to be both a reusable module and a standalone script.'
        },
        {
            id: 'q35', type: 'code-output', difficulty: 'hard', topic: 'performance',
            question: 'What does this print?\n\n```python\nimport sys\na = "hello"\nb = "hello"\nprint(a is b)\nc = "hello world!"\nd = "hello world!"\nprint(c is d)\n```',
            options: ['True True', 'True False', 'False True', 'False False'],
            correct: 1,
            explanation: 'CPython\'s interning (string caching) applies to short strings that look like identifiers (no spaces). "hello" gets interned, so a and b refer to the same object. "hello world!" contains a space and is not interned, so c and d are separate objects.'
        },

        // --- ASYNC & CONCURRENCY ---
        {
            id: 'q36', type: 'multiple-choice', difficulty: 'hard', topic: 'concurrency',
            question: 'What is the difference between `asyncio.gather` and `asyncio.create_task`?',
            options: [
                'gather runs multiple awaitables concurrently and returns results; create_task schedules a single coroutine as a Task',
                'gather runs tasks sequentially; create_task runs them in parallel in separate threads',
                'gather is for coroutines only; create_task works with any callable',
                'There is no difference; they are the same function with different names'
            ],
            correct: 0,
            explanation: '`asyncio.create_task(coro)` wraps a coroutine into a Task and schedules it on the event loop immediately. `asyncio.gather(*coros)` concurrently runs multiple awaitables, returning a list of results in order. gather can include both coroutines and tasks.'
        },
        {
            id: 'q37', type: 'multiple-choice', difficulty: 'medium', topic: 'concurrency',
            question: 'What is `asyncio.run()` used for?',
            options: [
                'The main entry point to run an async program; it creates the event loop, runs the coroutine, and shuts down the loop',
                'A decorator that converts a sync function to async',
                'A method to manually execute each awaitable in sequence',
                'A debug utility that traces async execution'
            ],
            correct: 0,
            explanation: '`asyncio.run(coro)` (Python 3.7+) is the standard way to run async code. It creates a new event loop, runs the coroutine until completion, then closes the loop (including canceling remaining tasks). It should be called only once per program.'
        },

        // --- EXCEPTIONS & ERROR HANDLING ---
        {
            id: 'q38', type: 'multiple-choice', difficulty: 'medium', topic: 'exceptions',
            question: 'What is the correct order of clauses in a try/except/else/finally block?',
            options: [
                'try → except → else → finally. else runs if no exception, finally always runs',
                'try → finally → except → else. finally runs first on any exception',
                'try → else → except → finally. else runs before exception handling',
                'try → except → finally → else. finally runs after exception handling'
            ],
            correct: 0,
            explanation: 'The order is `try`, then any number of `except` blocks, then optional `else` (runs if no exception was raised), then optional `finally` (always runs, for cleanup). The else clause is useful for code that must not be protected by try but should only run on success.'
        },
        {
            id: 'q39', type: 'multiple-choice', difficulty: 'medium', topic: 'exceptions',
            question: 'When would you use `raise ... from ...` in Python?',
            options: [
                'To chain exceptions, preserving the original traceback when raising a new exception from an except block',
                'To create a custom exception class that inherits from multiple base exceptions',
                'To re-raise the same exception with additional context',
                'To convert a warning into an exception'
            ],
            correct: 0,
            explanation: '`raise NewException("msg") from original_exception` chains exceptions, setting `__cause__`. This preserves the original traceback for debugging while presenting a higher-level error. Use `raise ... from None` to suppress the original exception context.'
        },

        // --- BUILT-INS & STANDARD LIBRARY ---
        {
            id: 'q40', type: 'code-output', difficulty: 'medium', topic: 'builtins',
            question: 'What does this print?\n\n```python\nprint(*range(5))\n```',
            options: ['0 1 2 3 4', '[0, 1, 2, 3, 4]', '01234', 'Error: cannot unpack range'],
            correct: 0,
            explanation: 'The `*` operator (splat/unpacking) unpacks the range iterator into separate arguments to print. `print(0, 1, 2, 3, 4)` prints with space separator by default.'
        },
        {
            id: 'q41', type: 'code-output', difficulty: 'hard', topic: 'builtins',
            question: 'What does this print?\n\n```python\nprint(sorted({3, 1, 2}) == [1, 2, 3])\nprint(sorted({3: "c", 1: "a", 2: "b"}))\n```',
            options: [
                'True\\n[1, 2, 3]',
                'False\\n[1, 2, 3]',
                'True\\n["a", "b", "c"]',
                'False\\n[3, 2, 1]'
            ],
            correct: 0,
            explanation: '`sorted()` always returns a sorted list. For sets, it sorts the elements. For dicts (Python 3.8+), it sorts by keys by default. So the first line is True (the sorted list equals [1,2,3]), and the second line sorts dict keys: [1, 2, 3].'
        },
        {
            id: 'q42', type: 'multiple-choice', difficulty: 'medium', topic: 'builtins',
            question: 'What does `zip(*[iter(s)]*n)` do?',
            options: [
                'Groups elements of s into chunks of size n using the same iterator',
                'Creates a zipped list of n copies of s',
                'Unpacks s into n separate iterables',
                'Creates n empty iterators and zips them'
            ],
            correct: 0,
            explanation: '`[iter(s)]*n` creates n references to the same iterator. `zip(*...)` calls `zip(iter, iter, ..., iter)` with n arguments, each consuming from the same iterator, effectively grouping elements into chunks: `[(s[0], s[1]), (s[2], s[3]), ...]`.'
        },
        {
            id: 'q43', type: 'code-output', difficulty: 'medium', topic: 'builtins',
            question: 'What does this print?\n\n```python\ndef f(x, y, z):\n    return x + y + z\n\nargs = [1, 2, 3]\nkwargs = {"z": 4, "y": 5}\nprint(f(*args[:2], **kwargs))\n```',
            options: ['10', '6', 'Error: multiple values for argument', '15'],
            correct: 0,
            explanation: '`*args[:2]` unpacks [1, 2] as positional arguments: x=1, y=2. Then `**kwargs` unpacks {z: 4, y: 5}. But y is already assigned as 2 from positional args, so this raises "TypeError: got multiple values for argument \'y\'".'
        },
        {
            id: 'q44', type: 'multiple-choice', difficulty: 'medium', topic: 'builtins',
            question: 'What is `functools.lru_cache` used for?',
            options: [
                'A decorator that caches function return values using a least-recently-used cache',
                'A function that clears the Python bytecode cache',
                'A storage system for large data structures in memory',
                'A tool for optimizing regular expression patterns'
            ],
            correct: 0,
            explanation: '`@functools.lru_cache(maxsize=128)` memoizes a function by caching its return values based on arguments. It\'s ideal for expensive, deterministic, pure functions. Use `@functools.cache` (Python 3.9+) for unbounded cache.'
        },

        // --- FILE I/O & CONTEXT MANAGERS ---
        {
            id: 'q45', type: 'multiple-choice', difficulty: 'medium', topic: 'io',
            question: 'What does the `with` statement guarantee?',
            options: [
                'That the context manager\'s __exit__ method is called even if an exception occurs',
                'That the file will be opened in binary mode',
                'That the code inside the block runs in a separate thread',
                'That all variables declared inside are automatically garbage collected'
            ],
            correct: 0,
            explanation: 'The `with` statement ensures the context manager\'s `__exit__` method is called when the block exits — whether normally, via exception, or via return/break/continue. This guarantees resource cleanup (file handles, locks, connections).'
        },
        {
            id: 'q46', type: 'multiple-choice', difficulty: 'hard', topic: 'io',
            question: 'What is a `pathlib.Path` object and why prefer it over `os.path`?',
            options: [
                'An object-oriented path representation with methods like .read_text(), .glob(), and / operator — more readable and cross-platform',
                'A low-level C extension for faster file operations',
                'A string subclass that validates file paths at creation time',
                'A deprecated interface kept for backward compatibility'
            ],
            correct: 0,
            explanation: '`pathlib.Path` (Python 3.4+) provides an OOP approach to filesystem paths. It supports `/` for joining (`Path("dir") / "file.txt"`), methods like `.read_text()`, `.write_text()`, `.glob()`, `.mkdir()`, and is fully cross-platform.'
        },

        // --- TESTING & DEBUGGING ---
        {
            id: 'q47', type: 'multiple-choice', difficulty: 'medium', topic: 'testing',
            question: 'What is the difference between `pytest.fixture` and `unittest.setUp`?',
            options: [
                'pytest fixtures are modular, shareable, and injected via function parameters; setUp is class-based and inherited',
                'pytest fixtures must be classes; unittest.setUp can be any function',
                'pytest fixtures only work with async code; unittest.setUp works with sync code',
                'There is no difference; they are the same thing with different names'
            ],
            correct: 0,
            explanation: 'pytest fixtures use dependency injection — you declare needed fixtures as parameters. They support scopes (function, class, module, session), autouse, parametrization, and conftest.py sharing. unittest\'s setUp is a method that runs before each test in a TestCase class.'
        },
        {
            id: 'q48', type: 'multiple-choice', difficulty: 'medium', topic: 'testing',
            question: 'What does `mock.patch` do in Python testing?',
            options: [
                'It temporarily replaces an object with a mock during a test scope',
                'It creates a backup copy of a function before modifying it',
                'It generates unittest assertions automatically',
                'It patches security vulnerabilities in the codebase'
            ],
            correct: 0,
            explanation: '`unittest.mock.patch(target)` temporarily replaces the object at `target` (a string path like "module.ClassName.method") with a MagicMock. The original is restored after the test. It\'s used to mock external dependencies during testing.'
        },

        // --- MODULES & PACKAGES ---
        {
            id: 'q49', type: 'multiple-choice', difficulty: 'medium', topic: 'modules',
            question: 'What is the purpose of `__init__.py` in a Python package?',
            options: [
                'It marks a directory as a Python package and can execute package initialization code on import',
                'It lists all files that should be excluded from the package',
                'It defines the entry point for the package when run as __main__',
                'It is optional in Python 3.3+ thanks to namespace packages, but still used for initialization'
            ],
            correct: 3,
            explanation: 'In Python 3.3+, `__init__.py` is not strictly required (namespace packages). However, it\'s commonly used to: mark directories as regular packages, import submodules on package import (`from . import submod`), and execute initialization code.'
        },
        {
            id: 'q50', type: 'multiple-choice', difficulty: 'hard', topic: 'modules',
            question: 'How does Python\'s import system find modules?',
            options: [
                'It searches sys.path (built-in modules, PYTHONPATH, CWD, site-packages) using finders and loaders',
                'It recursively searches the entire filesystem from root',
                'It downloads missing modules from PyPI automatically',
                'It uses an index file that must be regenerated after each installation'
            ],
            correct: 0,
            explanation: 'Python\'s import system uses `sys.path` which includes: built-in module locations, directories from PYTHONPATH, current working directory, and site-packages. The import machinery uses finders (locate the module) and loaders (load the module), as per PEP 302.'
        },

        // --- TYPE HINTS ---
        {
            id: 'q51', type: 'multiple-choice', difficulty: 'medium', topic: 'typing',
            question: 'What is `TypeVar` used for in Python typing?',
            options: [
                'To define a generic type variable that can represent multiple types while maintaining type relationships',
                'To create a variable that stores type objects at runtime',
                'To convert a runtime type into a string representation',
                'To declare a variable that can be reassigned to different types freely'
            ],
            correct: 0,
            explanation: '`TypeVar(\'T\')` defines a placeholder type used in generic functions and classes. It preserves type relationships: if you declare `def first[T](items: list[T]) -> T`, the return type matches the list element type. Used with `Generic[T]` for generic classes.'
        },
        {
            id: 'q52', type: 'multiple-choice', difficulty: 'medium', topic: 'typing',
            question: 'What is `Protocol` in Python typing (PEP 544)?',
            options: [
                'A way to define structural subtyping (duck typing at the type level) — a class matches if it has the required attributes',
                'A decorator that enforces type checking at runtime',
                'A base class for HTTP communication protocols',
                'A tool for defining abstract base classes with @abstractmethod'
            ],
            correct: 0,
            explanation: '`Protocol` (Python 3.8+, `typing.Protocol`) defines structural subtyping (static duck typing). If a class has all the methods/attributes defined in a Protocol, it\'s considered a subtype — no explicit inheritance needed. This enables "duck typing" in type hints.'
        },

        // --- ADVANCED INTERNALS ---
        {
            id: 'q53', type: 'multiple-choice', difficulty: 'hard', topic: 'internals',
            question: 'What happens when you enter a Python expression like `a[b] = c` at the bytecode level?',
            options: [
                'Python compiles to STORE_SUBSCR opcode, which calls object.__setitem__ for the target object',
                'Python calls the C assignment operator directly on memory addresses',
                'Python creates a new variable named a[b] and assigns c to it',
                'Python silently ignores the expression if it cannot be evaluated'
            ],
            correct: 0,
            explanation: 'Python\'s assignment to subscript compiles to the `STORE_SUBSCR` bytecode instruction. At runtime, this calls `type(a).__setitem__(a, b, c)`. For lists, it\'s `list.__setitem__`; for dicts, `dict.__setitem__`; for custom objects, it calls `__setitem__` defined in the class.'
        },
        {
            id: 'q54', type: 'multiple-choice', difficulty: 'hard', topic: 'internals',
            question: 'What is Python\'s `__missing__` method used for?',
            options: [
                'A hook called by dict.__getitem__ when a key is not found, used by defaultdict and custom dict subclasses',
                'A method that triggers when a module import fails',
                'A callback for missing function arguments',
                'An error handler for missing files in file operations'
            ],
            correct: 0,
            explanation: '`__missing__(self, key)` is called by `dict.__getitem__()` when the key is not in the dictionary. `collections.defaultdict` uses this to provide default values. You can create custom auto-vivifying dicts by overriding `__missing__`.'
        },
        {
            id: 'q55', type: 'code-output', difficulty: 'hard', topic: 'internals',
            question: 'What does this print?\n\n```python\nclass A:\n    x = 1\n\nclass B(A):\n    pass\n\nclass C(A):\n    x = 2\n\nclass D(B, C):\n    pass\n\nprint(D.x)\n```',
            options: ['1', '2', 'Error: ambiguous MRO', '3'],
            correct: 1,
            explanation: 'MRO for D is: D → B → C → A. Python follows this order. D doesn\'t have x, B doesn\'t have x, C has x=2, so D.x == 2. The C3 linearization ensures consistent resolution in diamond inheritance.'
        },

        // --- COLLECTIONS MODULE ---
        {
            id: 'q56', type: 'multiple-choice', difficulty: 'medium', topic: 'collections',
            question: 'What is `collections.Counter` and its most_common method?',
            options: [
                'A dict subclass for counting hashable objects; most_common(n) returns the n most common elements and their counts',
                'A list subclass that automatically sorts elements by frequency',
                'A set subclass that counts how many times each element was added',
                'A function that tallies votes in an election'
            ],
            correct: 0,
            explanation: '`Counter` is a dict subclass where elements are stored as keys and their counts as values. `most_common(n)` returns a list of the n most common (element, count) pairs sorted by count descending. Without n, returns all elements sorted by frequency.'
        },
        {
            id: 'q57', type: 'multiple-choice', difficulty: 'medium', topic: 'collections',
            question: 'What is `collections.deque` optimized for?',
            options: [
                'Fast O(1) appends and pops from both ends, unlike list which is O(n) for left-side operations',
                'Fast random access by index, faster than list',
                'Memory-efficient storage of large numeric arrays',
                'Automatic deduplication of elements on insertion'
            ],
            correct: 0,
            explanation: '`deque` (double-ended queue) provides O(1) append/pop at both ends. `list` has O(1) append/pop at the right end but O(n) for left-end operations (all elements must shift). Deques are ideal for queues, sliding windows, and breadth-first search.'
        },

        // --- REGULAR EXPRESSIONS ---
        {
            id: 'q58', type: 'multiple-choice', difficulty: 'medium', topic: 'regex',
            question: 'What is the difference between `re.match` and `re.search`?',
            options: [
                'match checks only at the start of the string; search looks anywhere in the string for a match',
                'match uses the pattern as a prefix; search uses it as a suffix',
                'match is case-sensitive; search is case-insensitive',
                'match returns a Match object; search returns a list of strings'
            ],
            correct: 0,
            explanation: '`re.match(pattern, string)` checks if the pattern matches at the BEGINNING of the string. `re.search(pattern, string)` scans through the string looking for any location where the pattern matches. Use `re.fullmatch` to match the entire string.'
        },
        {
            id: 'q59', type: 'multiple-choice', difficulty: 'hard', topic: 'regex',
            question: 'What does `re.compile` do and why use it?',
            options: [
                'Pre-compiles a regex pattern into an internal representation for faster repeated matching',
                'Compiles the regex into machine code for maximum performance',
                'Merges multiple regex patterns into a single combined pattern',
                'Compresses the regex string to save memory'
            ],
            correct: 0,
            explanation: '`re.compile(pattern)` returns a `re.Pattern` object with the pattern pre-compiled. When you use the same pattern many times, reusing a compiled pattern is faster than passing the string each time (the string version compiles internally anyway, but caching helps).'
        },

        // --- NETWORKING ---
        {
            id: 'q60', type: 'multiple-choice', difficulty: 'medium', topic: 'networking',
            question: 'What is the difference between `requests.get` and `urllib.request.urlopen`?',
            options: [
                'requests provides a high-level, human-readable API with JSON handling, sessions, and auth built in; urllib is lower-level and more verbose',
                'requests only works with HTTP; urllib supports all protocols',
                'requests is built into Python; urllib requires pip install',
                'requests is slower but more secure than urllib'
            ],
            correct: 0,
            explanation: 'The `requests` library (third-party, pip install) provides a clean API: `requests.get(url, params=..., headers=..., timeout=...)`, automatic JSON decoding with `.json()`, session objects for cookie persistence, and auth handling. `urllib.request` is built-in but more verbose.'
        },
    ],

    getByTopic(topic) {
        if (!topic) return this._all;
        return this._all.filter(q => q.topic === topic);
    },

    getByDifficulty(diff) {
        if (!diff) return this._all;
        return this._all.filter(q => q.difficulty === diff);
    },

    getRandom(count = 10) {
        const shuffled = [...this._all].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    },

    getTopics() {
        return [...new Set(this._all.map(q => q.topic))];
    },

    getByTopics(topics, count = 10) {
        const filtered = this._all.filter(q => topics.includes(q.topic));
        const shuffled = [...filtered].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, Math.min(count, filtered.length));
    },

    getAll() { return this._all; }
};
