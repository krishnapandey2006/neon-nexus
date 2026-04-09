// ==========================================
// DYNAMIC QUESTION GENERATOR
// ==========================================

const QuestionGenerator = {
    // Question templates by subject
    templates: {
        Mathematics: {
            easy: [
                { type: 'addition', generator: () => {
                    const a = Math.floor(Math.random() * 20) + 1;
                    const b = Math.floor(Math.random() * 20) + 1;
                    return {
                        question: `What is ${a} + ${b}?`,
                        answer: a + b,
                        generateOptions: (correct) => this.generateNumericOptions(correct)
                    };
                }},
                { type: 'subtraction', generator: () => {
                    const a = Math.floor(Math.random() * 30) + 10;
                    const b = Math.floor(Math.random() * 10) + 1;
                    return {
                        question: `What is ${a} - ${b}?`,
                        answer: a - b,
                        generateOptions: (correct) => this.generateNumericOptions(correct)
                    };
                }},
                { type: 'multiplication', generator: () => {
                    const a = Math.floor(Math.random() * 10) + 1;
                    const b = Math.floor(Math.random() * 10) + 1;
                    return {
                        question: `What is ${a} × ${b}?`,
                        answer: a * b,
                        generateOptions: (correct) => this.generateNumericOptions(correct)
                    };
                }}
            ],
            medium: [
                { type: 'percentage', generator: () => {
                    const number = Math.floor(Math.random() * 200) + 50;
                    const percent = [10, 15, 20, 25, 30, 50][Math.floor(Math.random() * 6)];
                    return {
                        question: `What is ${percent}% of ${number}?`,
                        answer: (number * percent) / 100,
                        generateOptions: (correct) => this.generateNumericOptions(correct)
                    };
                }},
                { type: 'algebra', generator: () => {
                    const x = Math.floor(Math.random() * 10) + 1;
                    const a = Math.floor(Math.random() * 5) + 2;
                    const result = a * x + Math.floor(Math.random() * 10);
                    return {
                        question: `If ${a}x + ${result - a * x} = ${result}, what is x?`,
                        answer: x,
                        generateOptions: (correct) => this.generateNumericOptions(correct)
                    };
                }},
                { type: 'squares', generator: () => {
                    const n = Math.floor(Math.random() * 15) + 5;
                    return {
                        question: `What is ${n}²?`,
                        answer: n * n,
                        generateOptions: (correct) => this.generateNumericOptions(correct)
                    };
                }}
            ],
            hard: [
                { type: 'quadratic', generator: () => {
                    const a = 1;
                    const b = Math.floor(Math.random() * 10) + 1;
                    const c = Math.floor(Math.random() * 20) + 1;
                    const discriminant = b * b - 4 * a * c;
                    return {
                        question: `What is the discriminant of x² + ${b}x + ${c} = 0?`,
                        answer: discriminant,
                        generateOptions: (correct) => this.generateNumericOptions(correct)
                    };
                }},
                { type: 'trigonometry', generator: () => {
                    const angles = [
                        { angle: '30', sin: '0.5', cos: '0.866', tan: '0.577' },
                        { angle: '45', sin: '0.707', cos: '0.707', tan: '1' },
                        { angle: '60', sin: '0.866', cos: '0.5', tan: '1.732' }
                    ];
                    const selected = angles[Math.floor(Math.random() * angles.length)];
                    const func = ['sin', 'cos', 'tan'][Math.floor(Math.random() * 3)];
                    return {
                        question: `What is ${func}(${selected.angle}°)?`,
                        answer: selected[func],
                        generateOptions: (correct) => this.generateStringOptions(correct, ['0.5', '0.707', '0.866', '1', '0.577', '1.732'])
                    };
                }}
            ]
        },
        
        Science: {
            easy: [
                { question: 'What is the chemical symbol for water?', options: ['H2O', 'CO2', 'NaCl', 'O2'], correct: 0 },
                { question: 'What planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correct: 1 },
                { question: 'What gas do plants absorb from the atmosphere?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], correct: 2 },
                { question: 'What is the speed of light approximately?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '100,000 km/s'], correct: 0 },
                { question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'], correct: 2 }
            ],
            medium: [
                { question: 'What is the atomic number of Carbon?', options: ['4', '6', '8', '12'], correct: 1 },
                { question: 'Which force keeps planets in orbit around the Sun?', options: ['Electromagnetic', 'Nuclear', 'Gravitational', 'Friction'], correct: 2 },
                { question: 'What is the pH of pure water?', options: ['5', '7', '9', '11'], correct: 1 },
                { question: 'What is the most abundant gas in Earth\'s atmosphere?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'], correct: 2 },
                { question: 'How many chromosomes do humans have?', options: ['23', '44', '46', '48'], correct: 2 }
            ],
            hard: [
                { question: 'What is the Heisenberg Uncertainty Principle related to?', options: ['Energy conservation', 'Position and momentum', 'Wave-particle duality', 'Thermodynamics'], correct: 1 },
                { question: 'What is the valency of Sulphur in H2SO4?', options: ['2', '4', '6', '8'], correct: 2 },
                { question: 'What type of bond is formed between Na and Cl?', options: ['Covalent', 'Ionic', 'Metallic', 'Hydrogen'], correct: 1 },
                { question: 'What is the SI unit of electric current?', options: ['Volt', 'Watt', 'Ampere', 'Ohm'], correct: 2 },
                { question: 'What is the process by which plants make food?', options: ['Respiration', 'Fermentation', 'Photosynthesis', 'Oxidation'], correct: 2 }
            ]
        },
        
        Programming: {
            categories: {
                Python: {
                    easy: [
                        { question: 'What is the correct file extension for Python files?', options: ['.py', '.python', '.pt', '.pn'], correct: 0 },
                        { question: 'Which keyword is used to define a function in Python?', options: ['func', 'def', 'function', 'define'], correct: 1 },
                        { question: 'What is the output of print(2 ** 3)?', options: ['6', '8', '9', 'Error'], correct: 1 },
                        { question: 'Which symbol is used for single-line comments in Python?', options: ['//', '#', '/*', '--'], correct: 1 },
                        { question: 'What data type is the result of: type(3.14)?', options: ['int', 'float', 'double', 'decimal'], correct: 1 }
                    ],
                    medium: [
                        { question: 'What is a list comprehension in Python?', options: ['A way to create lists', 'A loop structure', 'A function', 'An error'], correct: 0 },
                        { question: 'Which method adds an element to the end of a list?', options: ['add()', 'append()', 'insert()', 'extend()'], correct: 1 },
                        { question: 'What does the "self" keyword represent in Python classes?', options: ['The class itself', 'The instance', 'The parent class', 'Nothing'], correct: 1 },
                        { question: 'What is the purpose of __init__ method?', options: ['Destructor', 'Constructor', 'Modifier', 'Accessor'], correct: 1 },
                        { question: 'Which module is used for regular expressions?', options: ['regex', 're', 'regexp', 'pattern'], correct: 1 }
                    ],
                    hard: [
                        { question: 'What is a decorator in Python?', options: ['A design pattern', 'A function modifier', 'A class method', 'A variable'], correct: 1 },
                        { question: 'What is the Global Interpreter Lock (GIL)?', options: ['A threading mutex', 'A lock type', 'A memory lock', 'A file lock'], correct: 0 },
                        { question: 'What is the difference between deep copy and shallow copy?', options: ['No difference', 'Nested objects handling', 'Speed', 'Memory'], correct: 1 },
                        { question: 'What is metaclass in Python?', options: ['A class of class', 'A base class', 'An abstract class', 'A final class'], correct: 0 },
                        { question: 'What does *args and **kwargs mean?', options: ['Pointers', 'Variable arguments', 'Errors', 'Types'], correct: 1 }
                    ]
                },
                C: {
                    easy: [
                        { question: 'Who developed the C programming language?', options: ['James Gosling', 'Dennis Ritchie', 'Bjarne Stroustrup', 'Guido van Rossum'], correct: 1 },
                        { question: 'Which symbol is used for pointer declaration in C?', options: ['&', '*', '#', '@'], correct: 1 },
                        { question: 'What is the size of int in C (typically)?', options: ['2 bytes', '4 bytes', '8 bytes', 'Depends on system'], correct: 3 },
                        { question: 'Which function is used for input in C?', options: ['print()', 'scanf()', 'input()', 'read()'], correct: 1 },
                        { question: 'What is the correct format specifier for int?', options: ['%f', '%d', '%c', '%s'], correct: 1 }
                    ],
                    medium: [
                        { question: 'What is a pointer in C?', options: ['A variable storing address', 'A data type', 'A function', 'An array'], correct: 0 },
                        { question: 'What does malloc() do?', options: ['Allocates memory', 'Frees memory', 'Copies memory', 'Checks memory'], correct: 0 },
                        { question: 'What is the difference between = and ==?', options: ['No difference', 'Assignment vs Comparison', 'Both assignment', 'Both comparison'], correct: 1 },
                        { question: 'What is a structure in C?', options: ['User-defined data type', 'A function', 'A loop', 'A pointer'], correct: 0 },
                        { question: 'Which header file is needed for printf?', options: ['stdlib.h', 'stdio.h', 'string.h', 'math.h'], correct: 1 }
                    ],
                    hard: [
                        { question: 'What is a function pointer?', options: ['Pointer to function', 'Return type', 'Parameter', 'Variable'], correct: 0 },
                        { question: 'What is dynamic memory allocation?', options: ['Runtime allocation', 'Compile time', 'Static', 'Constant'], correct: 0 },
                        { question: 'What is a dangling pointer?', options: ['Points to freed memory', 'Null pointer', 'Wild pointer', 'Void pointer'], correct: 0 },
                        { question: 'What is the use of typedef?', options: ['Create alias', 'Define variable', 'Declare function', 'Include file'], correct: 0 },
                        { question: 'What is extern keyword used for?', options: ['External linkage', 'Internal variable', 'Static variable', 'Constant'], correct: 0 }
                    ]
                },
                'C++': {
                    easy: [
                        { question: 'Who developed C++?', options: ['Dennis Ritchie', 'Bjarne Stroustrup', 'James Gosling', 'Ken Thompson'], correct: 1 },
                        { question: 'What is the correct extension for C++ files?', options: ['.c', '.cpp', '.cc', '.cxx'], correct: 1 },
                        { question: 'Which operator is used for output in C++?', options: ['<<', '>>', '<', '>'], correct: 0 },
                        { question: 'What is a class in C++?', options: ['User-defined type', 'Function', 'Variable', 'Loop'], correct: 0 },
                        { question: 'Which keyword is used to create objects?', options: ['new', 'class', 'object', 'create'], correct: 0 }
                    ],
                    medium: [
                        { question: 'What is inheritance in C++?', options: ['Code reuse mechanism', 'A loop', 'A function', 'A variable'], correct: 0 },
                        { question: 'What is polymorphism?', options: ['Multiple forms', 'Single form', 'No form', 'Error'], correct: 0 },
                        { question: 'What is a constructor?', options: ['Initializes objects', 'Destroys objects', 'Modifies objects', 'Copies objects'], correct: 0 },
                        { question: 'What is the difference between struct and class?', options: ['Default access', 'No difference', 'Size', 'Speed'], correct: 0 },
                        { question: 'What is a virtual function?', options: ['Override in derived class', 'Static function', 'Private function', 'Constant'], correct: 0 }
                    ],
                    hard: [
                        { question: 'What is multiple inheritance?', options: ['Inherit from multiple classes', 'Single inherit', 'No inherit', 'Error'], correct: 0 },
                        { question: 'What is the diamond problem?', options: ['Ambiguity in multiple inheritance', 'A loop', 'A bug', 'Memory leak'], correct: 0 },
                        { question: 'What are templates in C++?', options: ['Generic programming', 'Specific types', 'Classes only', 'Functions only'], correct: 0 },
                        { question: 'What is RAII?', options: ['Resource management idiom', 'A class', 'A function', 'An error'], correct: 0 },
                        { question: 'What is move semantics?', options: ['Transfer resources', 'Copy resources', 'Delete resources', 'Allocate'], correct: 0 }
                    ]
                },
                Java: {
                    easy: [
                        { question: 'Who developed Java?', options: ['Microsoft', 'Sun Microsystems', 'Apple', 'IBM'], correct: 1 },
                        { question: 'What is the extension of Java source files?', options: ['.java', '.jav', '.j', '.js'], correct: 0 },
                        { question: 'Which keyword is used for inheritance in Java?', options: ['inherits', 'extends', 'implements', 'uses'], correct: 1 },
                        { question: 'What is JVM?', options: ['Java Virtual Machine', 'Java Variable Method', 'Java Version Manager', 'Java Visual Model'], correct: 0 },
                        { question: 'Is Java platform independent?', options: ['Yes', 'No', 'Sometimes', 'Only on Windows'], correct: 0 }
                    ],
                    medium: [
                        { question: 'What is an interface in Java?', options: ['Contract for classes', 'A class', 'A method', 'A variable'], correct: 0 },
                        { question: 'What is the difference between == and .equals()?', options: ['Reference vs Content', 'No difference', 'Both same', 'Speed'], correct: 0 },
                        { question: 'What is an abstract class?', options: ['Cannot be instantiated', 'Final class', 'Static class', 'Private class'], correct: 0 },
                        { question: 'What is exception handling?', options: ['Runtime error management', 'Compile error', 'Syntax error', 'Logic error'], correct: 0 },
                        { question: 'What is the purpose of final keyword?', options: ['Cannot be changed', 'Can be changed', 'Variable type', 'Access modifier'], correct: 0 }
                    ],
                    hard: [
                        { question: 'What is garbage collection in Java?', options: ['Automatic memory management', 'Manual deletion', 'File cleanup', 'Cache clear'], correct: 0 },
                        { question: 'What are generics in Java?', options: ['Type parameters', 'Specific types', 'Variables', 'Methods'], correct: 0 },
                        { question: 'What is multithreading?', options: ['Concurrent execution', 'Single execution', 'Sequential', 'Parallel arrays'], correct: 0 },
                        { question: 'What is serialization?', options: ['Object to byte stream', 'String conversion', 'Array sorting', 'File reading'], correct: 0 },
                        { question: 'What is the volatile keyword?', options: ['Thread visibility', 'Constant value', 'Private variable', 'Static method'], correct: 0 }
                    ]
                },
                OS: {
                    easy: [
                        { question: 'What does OS stand for?', options: ['Operating System', 'Open Source', 'Operating Software', 'Open System'], correct: 0 },
                        { question: 'Which is an example of an OS?', options: ['Linux', 'Python', 'Chrome', 'Word'], correct: 0 },
                        { question: 'What is the kernel?', options: ['Core of OS', 'User interface', 'Application', 'Driver'], correct: 0 },
                        { question: 'What is a process?', options: ['Program in execution', 'A file', 'A variable', 'A function'], correct: 0 },
                        { question: 'What is multiprogramming?', options: ['Multiple programs in memory', 'Single program', 'No program', 'Error'], correct: 0 }
                    ],
                    medium: [
                        { question: 'What is deadlock?', options: ['Processes waiting indefinitely', 'Fast execution', 'Memory full', 'CPU overload'], correct: 0 },
                        { question: 'What is virtual memory?', options: ['Extension of RAM', 'ROM', 'Cache', 'Register'], correct: 0 },
                        { question: 'What is scheduling?', options: ['Process execution order', 'File management', 'Memory allocation', 'I/O handling'], correct: 0 },
                        { question: 'What is a semaphore?', options: ['Synchronization tool', 'Memory type', 'Process type', 'File type'], correct: 0 },
                        { question: 'What is thrashing?', options: ['Excessive paging', 'Fast execution', 'Memory full', 'CPU idle'], correct: 0 }
                    ],
                    hard: [
                        { question: 'What is the Banker\'s algorithm used for?', options: ['Deadlock avoidance', 'Memory allocation', 'CPU scheduling', 'File management'], correct: 0 },
                        { question: 'What is Belady\'s anomaly?', options: ['More frames, more faults', 'Less frames, more faults', 'Cache hit', 'Memory leak'], correct: 0 },
                        { question: 'What is a race condition?', options: ['Concurrent access issue', 'Fast execution', 'Slow process', 'Memory error'], correct: 0 },
                        { question: 'What is context switching?', options: ['Save/restore process state', 'File switching', 'Memory swap', 'CPU upgrade'], correct: 0 },
                        { question: 'What is a critical section?', options: ['Shared resource access code', 'Important function', 'Main method', 'Loop'], correct: 0 }
                    ]
                },
                DSA: {
                    easy: [
                        { question: 'What does DSA stand for?', options: ['Data Structures & Algorithms', 'Digital System Architecture', 'Dynamic System Analysis', 'Data System Access'], correct: 0 },
                        { question: 'Which data structure uses FIFO?', options: ['Queue', 'Stack', 'Array', 'Tree'], correct: 0 },
                        { question: 'Which data structure uses LIFO?', options: ['Stack', 'Queue', 'Linked List', 'Graph'], correct: 0 },
                        { question: 'What is an array?', options: ['Contiguous memory', 'Non-contiguous', 'Linked', 'Tree'], correct: 0 },
                        { question: 'What is the time complexity of binary search?', options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], correct: 0 }
                    ],
                    medium: [
                        { question: 'What is a linked list?', options: ['Nodes with pointers', 'Array', 'Tree', 'Graph'], correct: 0 },
                        { question: 'What is a binary tree?', options: ['Max 2 children per node', 'Unlimited children', 'No children', 'One child'], correct: 0 },
                        { question: 'What is hashing?', options: ['Key to value mapping', 'Sorting', 'Searching', 'Traversing'], correct: 0 },
                        { question: 'Which sorting algorithm is fastest on average?', options: ['Quick Sort', 'Bubble Sort', 'Selection Sort', 'Insertion Sort'], correct: 0 },
                        { question: 'What is a stack overflow?', options: ['Stack memory full', 'Fast execution', 'Memory leak', 'CPU error'], correct: 0 }
                    ],
                    hard: [
                        { question: 'What is dynamic programming?', options: ['Optimal substructure + overlap', 'Random solving', 'Brute force', 'Greedy'], correct: 0 },
                        { question: 'What is the space complexity of recursive Fibonacci?', options: ['O(n)', 'O(1)', 'O(2^n)', 'O(log n)'], correct: 2 },
                        { question: 'What is an AVL tree?', options: ['Self-balancing BST', 'Unbalanced tree', 'Binary tree', 'Graph'], correct: 0 },
                        { question: 'What is Dijkstra\'s algorithm used for?', options: ['Shortest path', 'Sorting', 'Searching', 'Hashing'], correct: 0 },
                        { question: 'What is the time complexity of merge sort?', options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], correct: 0 }
                    ]
                }
            }
        },
        
        Physics: {
            easy: [
                { question: 'What is the unit of force?', options: ['Watt', 'Newton', 'Joule', 'Pascal'], correct: 1 },
                { question: 'What is the acceleration due to gravity on Earth?', options: ['8.9 m/s²', '9.8 m/s²', '10.8 m/s²', '7.8 m/s²'], correct: 1 },
                { question: 'What is Newton\'s first law also known as?', options: ['Law of acceleration', 'Law of inertia', 'Law of reaction', 'Law of gravity'], correct: 1 },
                { question: 'What is the unit of energy?', options: ['Newton', 'Watt', 'Joule', 'Ampere'], correct: 2 },
                { question: 'Light travels fastest in?', options: ['Water', 'Glass', 'Vacuum', 'Air'], correct: 2 }
            ],
            medium: [
                { question: 'What is the formula for kinetic energy?', options: ['mv', '½mv²', 'mgh', 'F×d'], correct: 1 },
                { question: 'What is the unit of electric resistance?', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], correct: 2 },
                { question: 'What does E=mc² represent?', options: ['Kinetic energy', 'Mass-energy equivalence', 'Potential energy', 'Thermal energy'], correct: 1 },
                { question: 'What is the SI unit of power?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], correct: 2 },
                { question: 'What type of wave is sound?', options: ['Transverse', 'Longitudinal', 'Electromagnetic', 'Stationary'], correct: 1 }
            ],
            hard: [
                { question: 'What is the Heisenberg Uncertainty Principle?', options: ['Energy conservation', 'Position-momentum limit', 'Wave-particle duality', 'Entropy increase'], correct: 1 },
                { question: 'What is the photoelectric effect?', options: ['Light absorption', 'Electron emission by light', 'Light reflection', 'Light refraction'], correct: 1 },
                { question: 'What is the unit of magnetic flux?', options: ['Tesla', 'Weber', 'Henry', 'Gauss'], correct: 1 },
                { question: 'What is the first law of thermodynamics?', options: ['Entropy always increases', 'Energy conservation', 'Absolute zero unreachable', 'Heat flows hot to cold'], correct: 1 },
                { question: 'What is the de Broglie wavelength formula?', options: ['λ=h/mv', 'λ=mc²', 'λ=F/q', 'λ=vt'], correct: 0 }
            ]
        },
        
        English: {
            easy: [
                { question: 'What is the past tense of "run"?', options: ['Runned', 'Ran', 'Running', 'Runs'], correct: 1 },
                { question: 'Which is a noun?', options: ['Quickly', 'Beautiful', 'Happiness', 'Run'], correct: 2 },
                { question: 'What is the plural of "child"?', options: ['Childs', 'Children', 'Childrens', 'Childes'], correct: 1 },
                { question: 'Which word is an adjective?', options: ['Quickly', 'Happy', 'Jump', 'Table'], correct: 1 },
                { question: 'What is the opposite of "ancient"?', options: ['Old', 'Modern', 'Classic', 'Traditional'], correct: 1 }
            ],
            medium: [
                { question: 'What is a synonym for "ubiquitous"?', options: ['Rare', 'Omnipresent', 'Unique', 'Specific'], correct: 1 },
                { question: 'What figure of speech is "time is money"?', options: ['Simile', 'Metaphor', 'Personification', 'Hyperbole'], correct: 1 },
                { question: 'Which sentence is in passive voice?', options: ['The cat chased the mouse', 'The mouse was chased', 'The cat is chasing', 'The mouse ran'], correct: 1 },
                { question: 'What is the superlative form of "good"?', options: ['Gooder', 'Goodest', 'Better', 'Best'], correct: 3 },
                { question: 'What is an antonym for "benevolent"?', options: ['Kind', 'Malevolent', 'Generous', 'Compassionate'], correct: 1 }
            ],
            hard: [
                { question: 'What is the literary device in "the wind whispered"?', options: ['Metaphor', 'Simile', 'Personification', 'Alliteration'], correct: 2 },
                { question: 'What is an oxymoron?', options: ['Exaggeration', 'Contradictory terms', 'Comparison', 'Repetition'], correct: 1 },
                { question: 'Which is an example of alliteration?', options: ['Dark as night', 'Peter Piper picked', 'Time flies', 'LOUD noise'], correct: 1 },
                { question: 'What is the etymology of a word?', options: ['Its meaning', 'Its origin', 'Its pronunciation', 'Its spelling'], correct: 1 },
                { question: 'What is a portmanteau?', options: ['A type of poem', 'Blended word', 'Foreign word', 'Old word'], correct: 1 }
            ]
        },
        
        Chemistry: {
            easy: [
                { question: 'What is the chemical symbol for Gold?', options: ['Go', 'Gd', 'Au', 'Ag'], correct: 2 },
                { question: 'What is the atomic number of Hydrogen?', options: ['1', '2', '3', '4'], correct: 0 },
                { question: 'What type of bond shares electrons?', options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'], correct: 1 },
                { question: 'What is the most reactive metal?', options: ['Iron', 'Gold', 'Francium', 'Copper'], correct: 2 },
                { question: 'What is table salt chemically?', options: ['NaCl', 'KCl', 'CaCl', 'NaF'], correct: 0 }
            ],
            medium: [
                { question: 'What is the valency of Oxygen?', options: ['1', '2', '3', '4'], correct: 1 },
                { question: 'What is an acid with pH less than 7?', options: ['Base', 'Neutral', 'Acid', 'Salt'], correct: 2 },
                { question: 'What gas is released in photosynthesis?', options: ['CO2', 'N2', 'O2', 'H2'], correct: 2 },
                { question: 'What is the molecular formula of methane?', options: ['CH4', 'C2H6', 'C3H8', 'CO2'], correct: 0 },
                { question: 'What type of reaction is combustion?', options: ['Endothermic', 'Exothermic', 'Neutral', 'Decomposition'], correct: 1 }
            ],
            hard: [
                { question: 'What is Avogadro\'s number?', options: ['6.022 × 10²³', '3.14 × 10²³', '9.8 × 10²³', '1.6 × 10²³'], correct: 0 },
                { question: 'What is the electron configuration of Carbon?', options: ['2,4', '2,6', '2,8', '2,2'], correct: 0 },
                { question: 'What is Le Chatelier\'s principle about?', options: ['Reaction rates', 'Equilibrium shift', 'Bond energy', 'Electron transfer'], correct: 1 },
                { question: 'What is an isotope?', options: ['Same protons, different neutrons', 'Same neutrons, different protons', 'Same electrons', 'Same mass'], correct: 0 },
                { question: 'What is the shape of methane molecule?', options: ['Linear', 'Trigonal', 'Tetrahedral', 'Octahedral'], correct: 2 }
            ]
        },
        
        Biology: {
            easy: [
                { question: 'What is the basic unit of life?', options: ['Atom', 'Molecule', 'Cell', 'Organ'], correct: 2 },
                { question: 'What organelle contains DNA?', options: ['Ribosome', 'Nucleus', 'Mitochondria', 'Golgi'], correct: 1 },
                { question: 'What is photosynthesis?', options: ['Food breakdown', 'Food production using light', 'Cell division', 'Protein synthesis'], correct: 1 },
                { question: 'How many chambers does the human heart have?', options: ['2', '3', '4', '5'], correct: 2 },
                { question: 'What is the largest organ in the human body?', options: ['Liver', 'Brain', 'Skin', 'Heart'], correct: 2 }
            ],
            medium: [
                { question: 'What is DNA replication?', options: ['Protein synthesis', 'DNA copying', 'Cell division', 'RNA production'], correct: 1 },
                { question: 'What is the function of ribosomes?', options: ['Energy production', 'Protein synthesis', 'DNA storage', 'Waste removal'], correct: 1 },
                { question: 'What is natural selection?', options: ['Random mutation', 'Survival of fittest', 'Genetic drift', 'Gene flow'], correct: 1 },
                { question: 'What is the role of enzymes?', options: ['Energy storage', 'Speed up reactions', 'DNA repair', 'Cell structure'], correct: 1 },
                { question: 'What is osmosis?', options: ['Active transport', 'Water movement', 'Protein synthesis', 'Cell division'], correct: 1 }
            ],
            hard: [
                { question: 'What is the Krebs cycle?', options: ['DNA replication', 'Cellular respiration', 'Protein synthesis', 'Photosynthesis'], correct: 1 },
                { question: 'What is a codon?', options: ['Amino acid', '3-base sequence', 'Protein', 'Enzyme'], correct: 1 },
                { question: 'What is the function of tRNA?', options: ['Store genetic info', 'Transport amino acids', 'Catalyze reactions', 'Cell signaling'], correct: 1 },
                { question: 'What is genetic drift?', options: ['Natural selection', 'Random allele frequency change', 'Mutation', 'Gene flow'], correct: 1 },
                { question: 'What is the Hardy-Weinberg principle about?', options: ['Evolution', 'Population genetics equilibrium', 'Mutation rates', 'Natural selection'], correct: 1 }
            ]
        }
    },
    
    // Map academic levels to subjects
    subjectMap: {
        school: ['Mathematics', 'Science', 'English'],
        highSchool: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
        college: ['Programming', 'Physics', 'Mathematics', 'Chemistry']
    },
    
    // Generate questions for a subject and difficulty
    generate(subject, category = null, difficulty = 'medium', count = 5) {
        const subjectQuestions = this.templates[subject];
        if (!subjectQuestions) {
            console.error(`Subject "${subject}" not found`);
            return [];
        }
        
        // If subject has categories (e.g., Programming)
        if (subjectQuestions.categories) {
            if (!category) {
                // Use first available category if none specified
                category = Object.keys(subjectQuestions.categories)[0];
            }
            
            const categoryData = subjectQuestions.categories[category];
            if (!categoryData) {
                console.error(`Category "${category}" not found for ${subject}`);
                return [];
            }
            
            const questions = categoryData[difficulty];
            return this.shuffleAndSelect(questions, count);
        }
        
        // Legacy support for non-categorized subjects
        const difficultyQuestions = subjectQuestions[difficulty];
        if (!difficultyQuestions) {
            console.error(`Difficulty "${difficulty}" not found for ${subject}`);
            return [];
        }
        
        return this.shuffleAndSelect(difficultyQuestions, count);
    },
    
    // Shuffle and select questions
    shuffleAndSelect(questions, count) {
        if (!questions || questions.length === 0) return [];
        
        const shuffled = [...questions].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, Math.min(count, shuffled.length));
        
        return selected.map(q => {
            if (q.generator) {
                const generated = q.generator();
                const options = generated.generateOptions(generated.answer);
                const correctIndex = options.indexOf(generated.answer);
                
                return {
                    question: generated.question,
                    options: options.map(String),
                    correctIndex: correctIndex,
                    xpReward: q.xpReward || 20
                };
            } else {
                return {
                    question: q.question,
                    options: q.options,
                    correctIndex: q.correct,
                    xpReward: q.xpReward || 20
                };
            }
        });
    },
    
    // Generate numeric options (for math questions)
    generateNumericOptions(correct, count = 4) {
        const options = [correct];
        const range = Math.max(10, Math.abs(correct) * 0.5);
        
        while (options.length < count) {
            const offset = Math.floor(Math.random() * range) - range / 2;
            const wrong = correct + offset;
            if (!options.includes(wrong) && wrong !== correct) {
                options.push(wrong);
            }
        }
        
        // Shuffle options
        return options.sort(() => Math.random() - 0.5);
    },
    
    // Generate string options
    generateStringOptions(correct, distractors, count = 4) {
        const options = [correct];
        const shuffled = [...distractors].sort(() => Math.random() - 0.5);
        
        for (let i = 0; i < shuffled.length && options.length < count; i++) {
            if (!options.includes(shuffled[i])) {
                options.push(shuffled[i]);
            }
        }
        
        return options.sort(() => Math.random() - 0.5);
    },
    
    // Get difficulty based on user level
    getDifficultyForLevel(level) {
        if (level <= 2) return 'easy';
        if (level <= 5) return 'medium';
        return 'hard';
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuestionGenerator;
}
