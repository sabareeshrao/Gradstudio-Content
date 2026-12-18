# JSON — Syllabus

**AST-style hierarchical knowledge tree | Independent curriculum | Beginner to advanced and production engineering**

**Status:** Complete — all three parts.

- Sections: 6
- Lessons: 30
- Sublessons: 150

| Part | Sections | Lessons |
|---|---|---:|
| 1 — JSON Foundations, Syntax and Data Structures | 01–02 | 10 |
| 2 — JSON Parsing, Serialization and JSON Schema | 03–04 | 10 |
| 3 — JSON Transformation, API Integration and Production Engineering | 05–06 | 10 |
| Total | 6 | 30 |

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent lesson group, in tree order.
- Do not skip, merge, split or renumber lesson IDs.
- Treat JSON as an independent curriculum.

## Part 1 — JSON Foundations, Syntax and Data Structures

```text
JSON
│
├── 01. JSON Foundations and Syntax
│   ├── Lesson 1.1 — Introduction to JSON
│   │   ├── 1.1.1 — What Is JSON?
│   │   ├── 1.1.2 — Structured Data Representation
│   │   ├── 1.1.3 — Human-Readable and Machine-Readable Data
│   │   ├── 1.1.4 — Language-Independent Data Exchange
│   │   └── 1.1.5 — Real-World Applications of JSON
│   ├── Lesson 1.2 — JSON Document Structure
│   │   ├── 1.2.1 — JSON Documents and Values
│   │   ├── 1.2.2 — Structural Characters and Delimiters
│   │   ├── 1.2.3 — Property Names and Value Separators
│   │   ├── 1.2.4 — Whitespace and Formatting
│   │   └── 1.2.5 — Valid and Invalid JSON Documents
│   ├── Lesson 1.3 — JSON Primitive Data Types
│   │   ├── 1.3.1 — String Values
│   │   ├── 1.3.2 — Numeric Values
│   │   ├── 1.3.3 — Boolean Values
│   │   ├── 1.3.4 — Null Values
│   │   └── 1.3.5 — JSON Type Identification
│   ├── Lesson 1.4 — Strings, Escaping and Unicode
│   │   ├── 1.4.1 — Quoted Strings and Character Representation
│   │   ├── 1.4.2 — Escaping Quotes and Backslashes
│   │   ├── 1.4.3 — Control Characters and Escape Sequences
│   │   ├── 1.4.4 — Unicode Escape Sequences and Surrogate Pairs
│   │   └── 1.4.5 — UTF-8 Encoding and Interoperability
│   └── Lesson 1.5 — Numeric Representation and JSON Limitations
│       ├── 1.5.1 — Integer and Fractional Number Syntax
│       ├── 1.5.2 — Exponential Number Representation
│       ├── 1.5.3 — Leading Zero and Numeric Syntax Restrictions
│       ├── 1.5.4 — Floating-Point Precision and Large Numbers
│       └── 1.5.5 — Unsupported Values and Data Types
│
└── 02. JSON Objects, Arrays and Data Modeling
    ├── Lesson 2.1 — JSON Objects
    │   ├── 2.1.1 — Object Structure and Key-Value Members
    │   ├── 2.1.2 — Property Names and Property Values
    │   ├── 2.1.3 — Empty and Multi-Property Objects
    │   ├── 2.1.4 — Duplicate Property Names and Interoperability
    │   └── 2.1.5 — Object Member Ordering Semantics
    ├── Lesson 2.2 — JSON Arrays
    │   ├── 2.2.1 — Ordered Collections of Values
    │   ├── 2.2.2 — Empty and Populated Arrays
    │   ├── 2.2.3 — Homogeneous and Heterogeneous Arrays
    │   ├── 2.2.4 — Array Indexing and Element Positions
    │   └── 2.2.5 — Representing Collections with Arrays
    ├── Lesson 2.3 — Nested JSON Structures
    │   ├── 2.3.1 — Objects Containing Objects
    │   ├── 2.3.2 — Objects Containing Arrays
    │   ├── 2.3.3 — Arrays Containing Objects
    │   ├── 2.3.4 — Multidimensional and Mixed Nested Structures
    │   └── 2.3.5 — Hierarchical JSON Tree Representation
    ├── Lesson 2.4 — JSON Data Modeling
    │   ├── 2.4.1 — Mapping Real-World Entities to JSON
    │   ├── 2.4.2 — Modeling One-to-One Relationships
    │   ├── 2.4.3 — Modeling One-to-Many Relationships
    │   ├── 2.4.4 — Embedded Objects and Identifier References
    │   └── 2.4.5 — Flat versus Nested Data Models
    └── Lesson 2.5 — JSON Representation Design
        ├── 2.5.1 — Property Naming Conventions
        ├── 2.5.2 — Missing Properties, Null and Empty Values
        ├── 2.5.3 — Representing Dates, Times and Durations
        ├── 2.5.4 — Representing Binary Data and Monetary Values
        └── 2.5.5 — Designing Consistent and Extensible Documents
```

## Part 2 — JSON Parsing, Serialization and JSON Schema

```text
JSON
│
├── 03. JSON Parsing and Serialization
│   ├── Lesson 3.1 — JSON Parsing Fundamentals
│   │   ├── 3.1.1 — JSON Text and In-Memory Data Structures
│   │   ├── 3.1.2 — Lexical Analysis and Tokenization
│   │   ├── 3.1.3 — Recognizing JSON Grammar
│   │   ├── 3.1.4 — Constructing Objects and Arrays during Parsing
│   │   └── 3.1.5 — JSON Parser Execution Flow
│   ├── Lesson 3.2 — Deserialization and Type Mapping
│   │   ├── 3.2.1 — Converting JSON into Native Data Structures
│   │   ├── 3.2.2 — Primitive Value Type Mapping
│   │   ├── 3.2.3 — Mapping Nested Objects and Collections
│   │   ├── 3.2.4 — Typed and Untyped Deserialization
│   │   └── 3.2.5 — Handling Unknown and Missing Properties
│   ├── Lesson 3.3 — JSON Serialization
│   │   ├── 3.3.1 — Converting Native Data Structures into JSON
│   │   ├── 3.3.2 — Serializing Objects and Collections
│   │   ├── 3.3.3 — Custom Serialization and Type Conversion
│   │   ├── 3.3.4 — Compact and Pretty-Printed JSON
│   │   └── 3.3.5 — Circular References and Serialization Failures
│   ├── Lesson 3.4 — JSON Parsing Errors and Debugging
│   │   ├── 3.4.1 — Missing and Extra Delimiters
│   │   ├── 3.4.2 — Trailing Commas and Unsupported Comments
│   │   ├── 3.4.3 — Invalid Strings, Escapes and Numeric Values
│   │   ├── 3.4.4 — Truncated and Malformed JSON Documents
│   │   └── 3.4.5 — Parser Diagnostics and Error Localization
│   └── Lesson 3.5 — Advanced JSON Processing Models
│       ├── 3.5.1 — Tree-Based JSON Parsing
│       ├── 3.5.2 — Event-Based and Streaming JSON Parsing
│       ├── 3.5.3 — Incremental Parsing and Input Buffers
│       ├── 3.5.4 — Round-Trip Serialization and Data Preservation
│       └── 3.5.5 — Memory and Performance Trade-offs
│
└── 04. JSON Schema and Data Validation
    ├── Lesson 4.1 — JSON Schema Foundations
    │   ├── 4.1.1 — JSON Syntax Validation versus Schema Validation
    │   ├── 4.1.2 — Schema and Instance Documents
    │   ├── 4.1.3 — JSON Schema Dialects and the $schema Keyword
    │   ├── 4.1.4 — Boolean and Object Schemas
    │   └── 4.1.5 — Schema Validation Execution Flow
    ├── Lesson 4.2 — Primitive Type Constraints
    │   ├── 4.2.1 — Type, Enum and Const Keywords
    │   ├── 4.2.2 — String Length and Pattern Constraints
    │   ├── 4.2.3 — Numeric Minimum and Maximum Constraints
    │   ├── 4.2.4 — Exclusive Boundaries and multipleOf
    │   └── 4.2.5 — Format Annotations and Format Validation
    ├── Lesson 4.3 — Object and Array Schema Validation
    │   ├── 4.3.1 — Properties and Required Properties
    │   ├── 4.3.2 — Additional and Pattern Properties
    │   ├── 4.3.3 — Property Count and Dependency Constraints
    │   ├── 4.3.4 — Items, Prefix Items and Array Length Constraints
    │   └── 4.3.5 — Unique Items, Contains and Nested Validation
    ├── Lesson 4.4 — Schema Composition and Conditional Validation
    │   ├── 4.4.1 — Combining Schemas with allOf
    │   ├── 4.4.2 — Alternative Schemas with anyOf
    │   ├── 4.4.3 — Exclusive Schema Selection with oneOf
    │   ├── 4.4.4 — Schema Negation with not
    │   └── 4.4.5 — Conditional Validation with if, then and else
    └── Lesson 4.5 — Reusable Schemas and Validation Engineering
        ├── 4.5.1 — Schema Identifiers and Base URIs with $id
        ├── 4.5.2 — Reusable Definitions with $defs
        ├── 4.5.3 — Schema References with $ref and Anchors
        ├── 4.5.4 — Recursive Schemas and Unevaluated Properties
        └── 4.5.5 — Validation Errors, Annotations and Schema Testing
```

## Part 3 — JSON Transformation, API Integration and Production Engineering

```text
JSON
│
├── 05. JSON Querying, Transformation and Modification
│   ├── Lesson 5.1 — JSON Data Access and Traversal
│   │   ├── 5.1.1 — Accessing Object Properties
│   │   ├── 5.1.2 — Accessing Array Elements
│   │   ├── 5.1.3 — Traversing Nested JSON Structures
│   │   ├── 5.1.4 — Recursive Tree Traversal
│   │   └── 5.1.5 — Missing Paths and Safe Data Access
│   ├── Lesson 5.2 — JSON Pointer
│   │   ├── 5.2.1 — JSON Pointer and Document Locations
│   │   ├── 5.2.2 — Reference Token Syntax
│   │   ├── 5.2.3 — Object Property and Array Element References
│   │   ├── 5.2.4 — Escaping Tilde and Forward Slash Characters
│   │   └── 5.2.5 — Pointer Resolution and Invalid References
│   ├── Lesson 5.3 — JSONPath and Data Querying
│   │   ├── 5.3.1 — JSONPath Query Structure
│   │   ├── 5.3.2 — Root, Child and Descendant Selectors
│   │   ├── 5.3.3 — Wildcards, Array Indexes and Slices
│   │   ├── 5.3.4 — Filter Expressions and Query Evaluation
│   │   └── 5.3.5 — JSONPath Results and JSON Pointer Comparison
│   ├── Lesson 5.4 — JSON Data Transformation
│   │   ├── 5.4.1 — Mapping and Renaming Properties
│   │   ├── 5.4.2 — Filtering and Projecting JSON Data
│   │   ├── 5.4.3 — Sorting, Grouping and Aggregating Collections
│   │   ├── 5.4.4 — Flattening and Reconstructing Nested Structures
│   │   └── 5.4.5 — JSON Transformation Pipelines with jq
│   └── Lesson 5.5 — JSON Patch and JSON Merge Patch
│       ├── 5.5.1 — Partial Document Modification
│       ├── 5.5.2 — JSON Patch Add, Remove and Replace Operations
│       ├── 5.5.3 — JSON Patch Move, Copy and Test Operations
│       ├── 5.5.4 — Patch Execution Order and Operation Failures
│       └── 5.5.5 — JSON Merge Patch Semantics and Limitations
│
└── 06. JSON Integration and Production Engineering
    ├── Lesson 6.1 — JSON in Web APIs
    │   ├── 6.1.1 — JSON Request and Response Bodies
    │   ├── 6.1.2 — HTTP Content-Type and Accept Headers
    │   ├── 6.1.3 — API Payload and Error Response Design
    │   ├── 6.1.4 — Request and Response Schema Validation
    │   └── 6.1.5 — JSON API Contract Evolution and Compatibility
    ├── Lesson 6.2 — JSON Storage and Configuration
    │   ├── 6.2.1 — Reading and Writing JSON Files
    │   ├── 6.2.2 — JSON-Based Application Configuration
    │   ├── 6.2.3 — JSON Documents in NoSQL Databases
    │   ├── 6.2.4 — JSON Columns in Relational Databases
    │   └── 6.2.5 — JSON Persistence and Document Update Strategies
    ├── Lesson 6.3 — Large-Scale JSON and Alternative Formats
    │   ├── 6.3.1 — Large JSON Documents and Memory Consumption
    │   ├── 6.3.2 — JSON Lines and Newline-Delimited JSON
    │   ├── 6.3.3 — JSON Text Sequences and Record Framing
    │   ├── 6.3.4 — Streaming, Compression and Payload Optimization
    │   └── 6.3.5 — JSON versus XML, YAML, CSV and Binary Formats
    ├── Lesson 6.4 — JSON Security and Reliability
    │   ├── 6.4.1 — Untrusted JSON and Safe Parsing
    │   ├── 6.4.2 — Injection Risks and Unsafe Object Mapping
    │   ├── 6.4.3 — Excessive Nesting and Resource Exhaustion
    │   ├── 6.4.4 — Sensitive Data Exposure and Field Redaction
    │   └── 6.4.5 — JSON Canonicalization, Hashing and Digital Signatures
    └── Lesson 6.5 — JSON Testing and End-to-End Projects
        ├── 6.5.1 — JSON Fixture Design and Structural Comparison
        ├── 6.5.2 — Parser and Schema Validation Test Cases
        ├── 6.5.3 — Building a JSON Validation and Transformation Pipeline
        ├── 6.5.4 — Building a Schema-Driven JSON API Integration
        └── 6.5.5 — Building a Streaming JSON Data Processing System
```
