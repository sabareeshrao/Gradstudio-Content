# Cryptography — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Security & Decentralized Systems
- **Sections:** 17
- **Lessons:** 85
- **Sublessons:** 510
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Cryptography as an independent curriculum covering mathematical foundations, classical and modern cryptographic primitives, protocols, applied and advanced cryptography, post-quantum cryptography, engineering and practical projects. Distinguish toy demonstrations from production cryptographic implementations and use vetted libraries for practical systems.

## Complete syllabus tree

```text
Cryptography
│
├── 01. Cryptography Foundations and Classical Ciphers
│   │
│   ├── Lesson 1.1 — Introduction to Cryptography
│   │   ├── 1.1.1 — What Is Cryptography?
│   │   ├── 1.1.2 — Plaintext and Ciphertext
│   │   ├── 1.1.3 — Encryption and Decryption
│   │   ├── 1.1.4 — Cryptographic Keys
│   │   ├── 1.1.5 — Confidentiality, Integrity and Authenticity
│   │   └── 1.1.6 — Cryptography Versus Encoding and Obfuscation
│   │
│   ├── Lesson 1.2 — Cryptographic Systems and Terminology
│   │   ├── 1.2.1 — Sender, Receiver and Communication Channel
│   │   ├── 1.2.2 — Cryptographic Algorithms and Protocols
│   │   ├── 1.2.3 — Symmetric and Asymmetric Systems
│   │   ├── 1.2.4 — Key Space and Message Space
│   │   ├── 1.2.5 — Public Algorithms and Secret Keys
│   │   └── 1.2.6 — Cryptographic Trust Assumptions
│   │
│   ├── Lesson 1.3 — Classical Substitution Ciphers
│   │   ├── 1.3.1 — Caesar Cipher
│   │   ├── 1.3.2 — Shift Cipher and Modular Arithmetic
│   │   ├── 1.3.3 — Monoalphabetic Substitution
│   │   ├── 1.3.4 — Frequency Analysis Concepts
│   │   ├── 1.3.5 — Vigenere Cipher
│   │   └── 1.3.6 — Limitations of Classical Substitution
│   │
│   ├── Lesson 1.4 — Classical Transposition and Historical Cryptography
│   │   ├── 1.4.1 — Transposition Cipher Principles
│   │   ├── 1.4.2 — Rail Fence Cipher
│   │   ├── 1.4.3 — Columnar Transposition
│   │   ├── 1.4.4 — Product Cipher Concepts
│   │   ├── 1.4.5 — Mechanical Cipher Machines
│   │   └── 1.4.6 — Transition to Modern Cryptography
│   │
│   └── Lesson 1.5 — One-Time Pads and Perfect Secrecy
│       ├── 1.5.1 — XOR and Binary Messages
│       ├── 1.5.2 — One-Time Pad Encryption
│       ├── 1.5.3 — One-Time Pad Decryption
│       ├── 1.5.4 — Uniform Random Keys
│       ├── 1.5.5 — Perfect Secrecy Concept
│       └── 1.5.6 — Key Reuse and Distribution Limitations
│
├── 02. Mathematical Foundations of Cryptography
│   │
│   ├── Lesson 2.1 — Number Systems and Binary Operations
│   │   ├── 2.1.1 — Decimal, Binary and Hexadecimal
│   │   ├── 2.1.2 — Bits, Bytes and Bit Strings
│   │   ├── 2.1.3 — Boolean Operators
│   │   ├── 2.1.4 — Exclusive OR (XOR)
│   │   ├── 2.1.5 — Bit Shifts and Rotations
│   │   └── 2.1.6 — Representing Cryptographic Data
│   │
│   ├── Lesson 2.2 — Modular Arithmetic
│   │   ├── 2.2.1 — Integers and Remainders
│   │   ├── 2.2.2 — Congruence Relations
│   │   ├── 2.2.3 — Modular Addition and Multiplication
│   │   ├── 2.2.4 — Modular Exponentiation
│   │   ├── 2.2.5 — Modular Inverses
│   │   └── 2.2.6 — Applications to Cipher Calculations
│   │
│   ├── Lesson 2.3 — Number Theory
│   │   ├── 2.3.1 — Prime and Composite Numbers
│   │   ├── 2.3.2 — Greatest Common Divisor
│   │   ├── 2.3.3 — Euclidean and Extended Euclidean Algorithms
│   │   ├── 2.3.4 — Euler's Totient Function
│   │   ├── 2.3.5 — Fermat's Little Theorem
│   │   └── 2.3.6 — Chinese Remainder Theorem
│   │
│   ├── Lesson 2.4 — Algebraic Structures and Finite Fields
│   │   ├── 2.4.1 — Sets and Mathematical Operations
│   │   ├── 2.4.2 — Groups and Cyclic Groups
│   │   ├── 2.4.3 — Rings and Fields
│   │   ├── 2.4.4 — Finite Fields
│   │   ├── 2.4.5 — Polynomial Arithmetic
│   │   └── 2.4.6 — Finite Fields in Modern Ciphers
│   │
│   └── Lesson 2.5 — Probability and Computational Complexity
│       ├── 2.5.1 — Probability and Conditional Probability
│       ├── 2.5.2 — Random Variables and Distributions
│       ├── 2.5.3 — Combinatorics and Key Search Space
│       ├── 2.5.4 — Birthday Paradox
│       ├── 2.5.5 — Polynomial and Exponential Complexity
│       └── 2.5.6 — Hardness Assumptions
│
├── 03. Cryptographic Security Models and Randomness
│   │
│   ├── Lesson 3.1 — Cryptographic Security Principles
│   │   ├── 3.1.1 — Kerckhoffs's Principle
│   │   ├── 3.1.2 — Security Goals and Adversary Models
│   │   ├── 3.1.3 — Computational Versus Information-Theoretic Security
│   │   ├── 3.1.4 — Security Parameters
│   │   ├── 3.1.5 — Security Reductions
│   │   └── 3.1.6 — Limits of Cryptographic Guarantees
│   │
│   ├── Lesson 3.2 — Security Definitions and Threat Models
│   │   ├── 3.2.1 — Ciphertext-Only and Known-Plaintext Models
│   │   ├── 3.2.2 — Chosen-Plaintext Security
│   │   ├── 3.2.3 — Chosen-Ciphertext Security
│   │   ├── 3.2.4 — Indistinguishability
│   │   ├── 3.2.5 — Unforgeability
│   │   └── 3.2.6 — Authenticity and Replay Resistance
│   │
│   ├── Lesson 3.3 — Information Theory and Entropy
│   │   ├── 3.3.1 — Information Content
│   │   ├── 3.3.2 — Shannon Entropy
│   │   ├── 3.3.3 — Min-Entropy
│   │   ├── 3.3.4 — Entropy Sources and Bias
│   │   ├── 3.3.5 — Mutual Information Concepts
│   │   └── 3.3.6 — Entropy and Key Uncertainty
│   │
│   ├── Lesson 3.4 — Random Number Generation
│   │   ├── 3.4.1 — True Randomness and Pseudorandomness
│   │   ├── 3.4.2 — Random Number Generators
│   │   ├── 3.4.3 — Cryptographically Secure PRNGs
│   │   ├── 3.4.4 — Seeds, Nonces and Initialization Vectors
│   │   ├── 3.4.5 — Randomness Extraction and Reseeding
│   │   └── 3.4.6 — Testing and Limitations of Randomness
│   │
│   └── Lesson 3.5 — Cryptographic Strength and Security Evaluation
│       ├── 3.5.1 — Key Length and Security Bits
│       ├── 3.5.2 — Exhaustive Search Complexity
│       ├── 3.5.3 — Collision and Preimage Complexity
│       ├── 3.5.4 — Time, Memory and Data Tradeoffs
│       ├── 3.5.5 — Cryptographic Algorithm Evaluation
│       └── 3.5.6 — Security Margins and Algorithm Retirement
│
├── 04. Symmetric-Key Cryptography
│   │
│   ├── Lesson 4.1 — Symmetric Encryption Fundamentals
│   │   ├── 4.1.1 — Shared Secret Keys
│   │   ├── 4.1.2 — Encryption and Decryption Flow
│   │   ├── 4.1.3 — Block and Stream Ciphers
│   │   ├── 4.1.4 — Key and Block Sizes
│   │   ├── 4.1.5 — Confusion and Diffusion
│   │   └── 4.1.6 — Symmetric Key Distribution Challenges
│   │
│   ├── Lesson 4.2 — Block Cipher Design
│   │   ├── 4.2.1 — Fixed-Size Data Blocks
│   │   ├── 4.2.2 — Substitution-Permutation Networks
│   │   ├── 4.2.3 — Feistel Networks
│   │   ├── 4.2.4 — Round Functions
│   │   ├── 4.2.5 — Round Keys and Key Schedules
│   │   └── 4.2.6 — Avalanche Effect
│   │
│   ├── Lesson 4.3 — Advanced Encryption Standard (AES)
│   │   ├── 4.3.1 — AES State Matrix
│   │   ├── 4.3.2 — SubBytes Transformation
│   │   ├── 4.3.3 — ShiftRows Transformation
│   │   ├── 4.3.4 — MixColumns Transformation
│   │   ├── 4.3.5 — AddRoundKey and Key Expansion
│   │   └── 4.3.6 — AES Encryption and Decryption Rounds
│   │
│   ├── Lesson 4.4 — Historical and Alternative Block Ciphers
│   │   ├── 4.4.1 — Data Encryption Standard (DES)
│   │   ├── 4.4.2 — Triple DES and Its Limitations
│   │   ├── 4.4.3 — Blowfish and Twofish Concepts
│   │   ├── 4.4.4 — Camellia and Other Block Ciphers
│   │   ├── 4.4.5 — Cipher Design Comparisons
│   │   └── 4.4.6 — Legacy Cipher Migration
│   │
│   └── Lesson 4.5 — Stream Ciphers and ChaCha20
│       ├── 4.5.1 — Keystream Generation
│       ├── 4.5.2 — XOR-Based Stream Encryption
│       ├── 4.5.3 — Keys, Nonces and Counters
│       ├── 4.5.4 — ChaCha20 State and Quarter Rounds
│       ├── 4.5.5 — Keystream Reuse Risks
│       └── 4.5.6 — Stream Cipher Security Considerations
│
├── 05. Block Cipher Modes and Authenticated Encryption
│   │
│   ├── Lesson 5.1 — Block Cipher Modes of Operation
│   │   ├── 5.1.1 — Why Cipher Modes Are Needed
│   │   ├── 5.1.2 — Electronic Codebook Mode (ECB)
│   │   ├── 5.1.3 — Cipher Block Chaining Mode (CBC)
│   │   ├── 5.1.4 — Cipher Feedback Mode (CFB)
│   │   ├── 5.1.5 — Output Feedback Mode (OFB)
│   │   └── 5.1.6 — Counter Mode (CTR)
│   │
│   ├── Lesson 5.2 — Padding, Nonces and Cipher Mode Security
│   │   ├── 5.2.1 — Block Alignment and Padding
│   │   ├── 5.2.2 — PKCS Padding Concepts
│   │   ├── 5.2.3 — Initialization Vector Requirements
│   │   ├── 5.2.4 — Counter and Nonce Management
│   │   ├── 5.2.5 — Ciphertext Malleability
│   │   └── 5.2.6 — Mode Selection and Limitations
│   │
│   ├── Lesson 5.3 — Authenticated Encryption Fundamentals
│   │   ├── 5.3.1 — Confidentiality Versus Authentication
│   │   ├── 5.3.2 — Authentication Tags
│   │   ├── 5.3.3 — Associated Data
│   │   ├── 5.3.4 — Encrypt-then-MAC Composition
│   │   ├── 5.3.5 — Authenticated Encryption with Associated Data (AEAD)
│   │   └── 5.3.6 — Authentication Failure Handling
│   │
│   ├── Lesson 5.4 — AES-GCM and AES-CCM
│   │   ├── 5.4.1 — Galois/Counter Mode Structure
│   │   ├── 5.4.2 — Counter-Mode Encryption
│   │   ├── 5.4.3 — GHASH and Authentication Tags
│   │   ├── 5.4.4 — GCM Nonce Requirements
│   │   ├── 5.4.5 — Counter with CBC-MAC Mode (CCM)
│   │   └── 5.4.6 — GCM and CCM Use Cases
│   │
│   └── Lesson 5.5 — Modern AEAD Constructions
│       ├── 5.5.1 — ChaCha20-Poly1305
│       ├── 5.5.2 — Poly1305 Authentication
│       ├── 5.5.3 — Synthetic IV Concepts
│       ├── 5.5.4 — AES-GCM-SIV
│       ├── 5.5.5 — Nonce Misuse Resistance
│       └── 5.5.6 — AEAD Interface and Message Formatting
│
├── 06. Cryptographic Hash Functions
│   │
│   ├── Lesson 6.1 — Hash Function Fundamentals
│   │   ├── 6.1.1 — Arbitrary-Length Inputs and Fixed-Length Digests
│   │   ├── 6.1.2 — Deterministic Hashing
│   │   ├── 6.1.3 — Preimage Resistance
│   │   ├── 6.1.4 — Second-Preimage Resistance
│   │   ├── 6.1.5 — Collision Resistance
│   │   └── 6.1.6 — Avalanche Effect and Hash Distribution
│   │
│   ├── Lesson 6.2 — Hash Function Construction
│   │   ├── 6.2.1 — Message Padding
│   │   ├── 6.2.2 — Compression Functions
│   │   ├── 6.2.3 — Merkle-Damgard Construction
│   │   ├── 6.2.4 — Sponge Construction
│   │   ├── 6.2.5 — Absorb and Squeeze Phases
│   │   └── 6.2.6 — Domain Separation Concepts
│   │
│   ├── Lesson 6.3 — SHA Family and Modern Hash Functions
│   │   ├── 6.3.1 — SHA-1 and its Historical Limitations
│   │   ├── 6.3.2 — SHA-256 Message Schedule and Compression
│   │   ├── 6.3.3 — SHA-512 Concepts
│   │   ├── 6.3.4 — SHA-3 and Keccak Permutation
│   │   ├── 6.3.5 — SHAKE Extendable-Output Functions
│   │   └── 6.3.6 — BLAKE2 and BLAKE3 Concepts
│   │
│   ├── Lesson 6.4 — Hash-Based Data Integrity
│   │   ├── 6.4.1 — File Checksums and Cryptographic Digests
│   │   ├── 6.4.2 — Content Addressing
│   │   ├── 6.4.3 — Hash Chains
│   │   ├── 6.4.4 — Merkle Trees
│   │   ├── 6.4.5 — Merkle Proofs
│   │   └── 6.4.6 — Tamper-Evident Data Structures
│   │
│   └── Lesson 6.5 — Hash Security and Algorithm Selection
│       ├── 6.5.1 — Birthday Bound and Collision Probability
│       ├── 6.5.2 — Length Extension Risk
│       ├── 6.5.3 — Digest Truncation
│       ├── 6.5.4 — Hash Function Security Levels
│       ├── 6.5.5 — Legacy Hash Migration
│       └── 6.5.6 — Hashing Versus Encryption and Authentication
│
├── 07. Message Authentication, Key Derivation and Password Security
│   │
│   ├── Lesson 7.1 — Message Authentication Codes
│   │   ├── 7.1.1 — Shared-Key Message Authentication
│   │   ├── 7.1.2 — Tag Generation and Verification
│   │   ├── 7.1.3 — MAC Security Properties
│   │   ├── 7.1.4 — Message Tampering Detection
│   │   ├── 7.1.5 — Replay Protection Requirements
│   │   └── 7.1.6 — MAC Versus Hash and Digital Signature
│   │
│   ├── Lesson 7.2 — MAC Algorithms and Constructions
│   │   ├── 7.2.1 — HMAC Inner and Outer Hashing
│   │   ├── 7.2.2 — CBC-MAC and Fixed-Length Restrictions
│   │   ├── 7.2.3 — CMAC Construction
│   │   ├── 7.2.4 — Poly1305 Principles
│   │   ├── 7.2.5 — KMAC and Sponge-Based Authentication
│   │   └── 7.2.6 — MAC Algorithm Selection
│   │
│   ├── Lesson 7.3 — Key Derivation Functions
│   │   ├── 7.3.1 — Why Keys Are Derived
│   │   ├── 7.3.2 — Extract and Expand Operations
│   │   ├── 7.3.3 — HKDF Structure
│   │   ├── 7.3.4 — Salt, Context and Info Parameters
│   │   ├── 7.3.5 — Key Separation and Domain Separation
│   │   └── 7.3.6 — Deriving Multiple Session Keys
│   │
│   ├── Lesson 7.4 — Password Hashing and Verification
│   │   ├── 7.4.1 — Password Entropy and Guessing Risk
│   │   ├── 7.4.2 — Salt Generation
│   │   ├── 7.4.3 — Work Factors and Iteration Counts
│   │   ├── 7.4.4 — PBKDF2 and bcrypt
│   │   ├── 7.4.5 — scrypt and Argon2id
│   │   └── 7.4.6 — Password Hash Storage and Verification
│   │
│   └── Lesson 7.5 — Password-Based and Key-Based Protection
│       ├── 7.5.1 — Passwords Versus Random Encryption Keys
│       ├── 7.5.2 — Memory-Hard Key Derivation
│       ├── 7.5.3 — Password-Based Encryption
│       ├── 7.5.4 — Pepper and Secret Storage
│       ├── 7.5.5 — Password Hash Migration
│       └── 7.5.6 — Password Authentication Protocol Concepts
│
├── 08. Public-Key Cryptography and RSA
│   │
│   ├── Lesson 8.1 — Asymmetric Cryptography Foundations
│   │   ├── 8.1.1 — Public and Private Key Pairs
│   │   ├── 8.1.2 — One-Way Functions
│   │   ├── 8.1.3 — Trapdoor Functions
│   │   ├── 8.1.4 — Public-Key Encryption
│   │   ├── 8.1.5 — Digital Signatures and Key Agreement
│   │   └── 8.1.6 — Trust and Public Key Authentication
│   │
│   ├── Lesson 8.2 — RSA Mathematical Foundations
│   │   ├── 8.2.1 — Prime Numbers and Moduli
│   │   ├── 8.2.2 — Integer Factorization Problem
│   │   ├── 8.2.3 — Euler and Carmichael Functions
│   │   ├── 8.2.4 — Public and Private Exponents
│   │   ├── 8.2.5 — Modular Inverse Calculation
│   │   └── 8.2.6 — RSA Key Generation with Toy Values
│   │
│   ├── Lesson 8.3 — RSA Encryption and Decryption
│   │   ├── 8.3.1 — Integer Representation of Messages
│   │   ├── 8.3.2 — RSA Encryption Transformation
│   │   ├── 8.3.3 — RSA Decryption Transformation
│   │   ├── 8.3.4 — RSA Correctness with Modular Arithmetic
│   │   ├── 8.3.5 — Chinese Remainder Optimization
│   │   └── 8.3.6 — RSA Message Size Constraints
│   │
│   ├── Lesson 8.4 — RSA Padding and Security
│   │   ├── 8.4.1 — Textbook RSA Limitations
│   │   ├── 8.4.2 — Randomized Encryption
│   │   ├── 8.4.3 — Optimal Asymmetric Encryption Padding (OAEP)
│   │   ├── 8.4.4 — RSA Ciphertext Validation
│   │   ├── 8.4.5 — Padding Oracle Risk and Safe Errors
│   │   └── 8.4.6 — Key Size and Security Considerations
│   │
│   └── Lesson 8.5 — Hybrid Encryption and Key Encapsulation
│       ├── 8.5.1 — Bulk Data Encryption Challenges
│       ├── 8.5.2 — Data Encryption Keys
│       ├── 8.5.3 — RSA-Based Key Transport
│       ├── 8.5.4 — Key Encapsulation and Decapsulation
│       ├── 8.5.5 — KEM-DEM Architecture
│       └── 8.5.6 — Hybrid Message Encryption Workflow
│
├── 09. Discrete Logarithms and Elliptic Curve Cryptography
│   │
│   ├── Lesson 9.1 — Discrete Logarithm Foundations
│   │   ├── 9.1.1 — Cyclic Groups and Generators
│   │   ├── 9.1.2 — Modular Powers and Discrete Logarithms
│   │   ├── 9.1.3 — Discrete Logarithm Problem
│   │   ├── 9.1.4 — Group Order and Subgroups
│   │   ├── 9.1.5 — Computational Diffie-Hellman Assumption
│   │   └── 9.1.6 — Parameter Selection and Validation
│   │
│   ├── Lesson 9.2 — Diffie-Hellman and ElGamal
│   │   ├── 9.2.1 — Diffie-Hellman Key Agreement
│   │   ├── 9.2.2 — Public Values and Shared Secret Calculation
│   │   ├── 9.2.3 — Unauthenticated Key Exchange Risks
│   │   ├── 9.2.4 — Authenticated Key Agreement
│   │   ├── 9.2.5 — ElGamal Encryption Concepts
│   │   └── 9.2.6 — Ephemeral Keys and Forward Secrecy
│   │
│   ├── Lesson 9.3 — Elliptic Curve Mathematics
│   │   ├── 9.3.1 — Elliptic Curve Equations
│   │   ├── 9.3.2 — Points over Finite Fields
│   │   ├── 9.3.3 — Point at Infinity
│   │   ├── 9.3.4 — Point Addition
│   │   ├── 9.3.5 — Point Doubling
│   │   └── 9.3.6 — Scalar Multiplication
│   │
│   ├── Lesson 9.4 — Elliptic Curve Key Agreement
│   │   ├── 9.4.1 — Elliptic Curve Discrete Logarithm Problem
│   │   ├── 9.4.2 — ECC Private Scalars and Public Points
│   │   ├── 9.4.3 — ECDH Shared Secret Calculation
│   │   ├── 9.4.4 — X25519 and Montgomery Curves
│   │   ├── 9.4.5 — Public Key Validation
│   │   └── 9.4.6 — Deriving Session Keys from ECDH
│   │
│   └── Lesson 9.5 — Elliptic Curve Encryption and Security
│       ├── 9.5.1 — Weierstrass, Montgomery and Edwards Curves
│       ├── 9.5.2 — Standard Curve Parameters
│       ├── 9.5.3 — Point Encoding and Compression
│       ├── 9.5.4 — ECIES and Hybrid Encryption Concepts
│       ├── 9.5.5 — ECC Versus RSA Security and Efficiency
│       └── 9.5.6 — Curve Selection and Implementation Risks
│
├── 10. Digital Signatures and Cryptographic Authentication
│   │
│   ├── Lesson 10.1 — Digital Signature Fundamentals
│   │   ├── 10.1.1 — Signing and Verification Keys
│   │   ├── 10.1.2 — Message Digest and Signature Generation
│   │   ├── 10.1.3 — Signature Verification
│   │   ├── 10.1.4 — Authenticity and Integrity Guarantees
│   │   ├── 10.1.5 — Non-Repudiation and Its Limitations
│   │   └── 10.1.6 — Digital Signatures Versus MACs
│   │
│   ├── Lesson 10.2 — RSA Digital Signatures
│   │   ├── 10.2.1 — Hash-and-Sign Principle
│   │   ├── 10.2.2 — RSA Signature Transformation
│   │   ├── 10.2.3 — Signature Verification Transformation
│   │   ├── 10.2.4 — PKCS#1 v1.5 Signature Encoding
│   │   ├── 10.2.5 — RSA-PSS and Randomized Padding
│   │   └── 10.2.6 — RSA Signature Validation
│   │
│   ├── Lesson 10.3 — DSA and Elliptic Curve Signatures
│   │   ├── 10.3.1 — Digital Signature Algorithm Concepts
│   │   ├── 10.3.2 — ECDSA Signing Components
│   │   ├── 10.3.3 — ECDSA Verification Concepts
│   │   ├── 10.3.4 — Signature Nonce Requirements
│   │   ├── 10.3.5 — Deterministic Nonce Generation
│   │   └── 10.3.6 — ECDSA Signature Encoding and Validation
│   │
│   ├── Lesson 10.4 — Modern Digital Signature Schemes
│   │   ├── 10.4.1 — Schnorr Signature Concepts
│   │   ├── 10.4.2 — Edwards-Curve Digital Signature Algorithm
│   │   ├── 10.4.3 — Ed25519 Signing and Verification
│   │   ├── 10.4.4 — BLS Signature Concepts
│   │   ├── 10.4.5 — Signature Aggregation and Its Assumptions
│   │   └── 10.4.6 — Comparing Signature Algorithms
│   │
│   └── Lesson 10.5 — Digital Signature Applications
│       ├── 10.5.1 — Document Signing
│       ├── 10.5.2 — Code Signing and Software Updates
│       ├── 10.5.3 — Signed Messages and API Requests
│       ├── 10.5.4 — Trusted Timestamps
│       ├── 10.5.5 — Signature Verification Chains
│       └── 10.5.6 — Signature Lifecycle and Key Compromise
│
├── 11. Cryptographic Key Management and Public Key Infrastructure
│   │
│   ├── Lesson 11.1 — Cryptographic Key Lifecycle
│   │   ├── 11.1.1 — Key Generation
│   │   ├── 11.1.2 — Key Distribution and Provisioning
│   │   ├── 11.1.3 — Key Storage
│   │   ├── 11.1.4 — Key Usage and Access Control
│   │   ├── 11.1.5 — Rotation, Expiration and Revocation
│   │   └── 11.1.6 — Key Archival and Destruction
│   │
│   ├── Lesson 11.2 — Key Storage and Protection
│   │   ├── 11.2.1 — Software Key Stores
│   │   ├── 11.2.2 — Hardware Security Modules
│   │   ├── 11.2.3 — Trusted Platform Modules and Secure Elements
│   │   ├── 11.2.4 — Cloud Key Management Services
│   │   ├── 11.2.5 — Key Wrapping and Unwrapping
│   │   └── 11.2.6 — Key Backup and Recovery
│   │
│   ├── Lesson 11.3 — Digital Certificates and X.509
│   │   ├── 11.3.1 — Certificate Structure
│   │   ├── 11.3.2 — Subject and Subject Alternative Name
│   │   ├── 11.3.3 — Issuer and Serial Number
│   │   ├── 11.3.4 — Public Key and Signature Fields
│   │   ├── 11.3.5 — Validity Period and Key Usage
│   │   └── 11.3.6 — Certificate Signing Requests
│   │
│   ├── Lesson 11.4 — Certificate Authorities and Trust Chains
│   │   ├── 11.4.1 — Root Certificate Authorities
│   │   ├── 11.4.2 — Intermediate Certificate Authorities
│   │   ├── 11.4.3 — End-Entity Certificates
│   │   ├── 11.4.4 — Certificate Chain Construction
│   │   ├── 11.4.5 — Trust Stores and Trust Anchors
│   │   └── 11.4.6 — Private and Public PKI
│   │
│   └── Lesson 11.5 — Certificate Validation and Lifecycle
│       ├── 11.5.1 — Chain and Signature Verification
│       ├── 11.5.2 — Hostname and Identity Validation
│       ├── 11.5.3 — Certificate Revocation Lists
│       ├── 11.5.4 — Online Certificate Status Protocol
│       ├── 11.5.5 — Certificate Transparency and Automated Renewal
│       └── 11.5.6 — Certificate Expiration and Compromise Response
│
├── 12. Cryptographic Protocols and Secure Communication
│   │
│   ├── Lesson 12.1 — Secure Protocol Design Foundations
│   │   ├── 12.1.1 — Protocol Participants and Messages
│   │   ├── 12.1.2 — Protocol State and Message Ordering
│   │   ├── 12.1.3 — Freshness and Challenge-Response
│   │   ├── 12.1.4 — Binding Identities to Key Exchange
│   │   ├── 12.1.5 — Transcript Authentication
│   │   └── 12.1.6 — Protocol Composition and Downgrade Prevention
│   │
│   ├── Lesson 12.2 — Transport Layer Security (TLS)
│   │   ├── 12.2.1 — TLS Client and Server Roles
│   │   ├── 12.2.2 — ClientHello and ServerHello
│   │   ├── 12.2.3 — Key Exchange and Certificate Authentication
│   │   ├── 12.2.4 — TLS Key Schedule
│   │   ├── 12.2.5 — Finished Messages and Record Protection
│   │   └── 12.2.6 — Session Resumption and Early Data Risks
│   │
│   ├── Lesson 12.3 — Secure Shell and VPN Cryptography
│   │   ├── 12.3.1 — SSH Host Authentication and Key Exchange
│   │   ├── 12.3.2 — SSH User Authentication
│   │   ├── 12.3.3 — SSH Transport Protection
│   │   ├── 12.3.4 — IPsec Security Associations
│   │   ├── 12.3.5 — IKE Key Negotiation
│   │   └── 12.3.6 — WireGuard and Noise Protocol Concepts
│   │
│   ├── Lesson 12.4 — End-to-End Encrypted Messaging
│   │   ├── 12.4.1 — End-to-End Encryption Trust Model
│   │   ├── 12.4.2 — Identity Keys and Prekeys
│   │   ├── 12.4.3 — Asynchronous Key Agreement
│   │   ├── 12.4.4 — Double Ratchet Concepts
│   │   ├── 12.4.5 — Forward Secrecy and Post-Compromise Security
│   │   └── 12.4.6 — Group Messaging and MLS Concepts
│   │
│   └── Lesson 12.5 — Cryptographic Authentication Protocols
│       ├── 12.5.1 — Challenge-Response Authentication
│       ├── 12.5.2 — Time-Based One-Time Passwords
│       ├── 12.5.3 — Password-Authenticated Key Exchange
│       ├── 12.5.4 — FIDO2 and WebAuthn
│       ├── 12.5.5 — Signed Authentication Assertions
│       └── 12.5.6 — Replay and Channel-Binding Protection
│
├── 13. Applied Cryptography in Real Systems
│   │
│   ├── Lesson 13.1 — Data-at-Rest Encryption
│   │   ├── 13.1.1 — Full-Disk Encryption
│   │   ├── 13.1.2 — File-Level Encryption
│   │   ├── 13.1.3 — XTS Mode and Storage Constraints
│   │   ├── 13.1.4 — Database and Application-Level Encryption
│   │   ├── 13.1.5 — Envelope Encryption
│   │   └── 13.1.6 — Encrypted Backup and Recovery
│   │
│   ├── Lesson 13.2 — Cryptography in Web and API Systems
│   │   ├── 13.2.1 — HTTPS Trust and Transport Protection
│   │   ├── 13.2.2 — Signed Tokens and JSON Web Signatures
│   │   ├── 13.2.3 — JSON Web Encryption
│   │   ├── 13.2.4 — API Request Signing
│   │   ├── 13.2.5 — Token Key Rotation and Validation
│   │   └── 13.2.6 — Secure Session and Credential Storage
│   │
│   ├── Lesson 13.3 — Cloud and Distributed System Cryptography
│   │   ├── 13.3.1 — Managed Key Hierarchies
│   │   ├── 13.3.2 — Data and Key Encryption Keys
│   │   ├── 13.3.3 — KMS and Envelope Encryption Workflows
│   │   ├── 13.3.4 — Mutual TLS Between Services
│   │   ├── 13.3.5 — Workload Identity and Short-Lived Certificates
│   │   └── 13.3.6 — Multi-Tenant Cryptographic Isolation
│   │
│   ├── Lesson 13.4 — Cryptography in Embedded and Hardware Systems
│   │   ├── 13.4.1 — Secure Boot and Firmware Signatures
│   │   ├── 13.4.2 — Device Identity and Attestation
│   │   ├── 13.4.3 — Lightweight Cryptography Concepts
│   │   ├── 13.4.4 — Hardware Random Number Generation
│   │   ├── 13.4.5 — Secure Firmware Update Verification
│   │   └── 13.4.6 — Constrained Device Key Management
│   │
│   └── Lesson 13.5 — Cryptography in Payments and Distributed Ledgers
│       ├── 13.5.1 — Payment Message Authentication
│       ├── 13.5.2 — Tokenization and Encryption Differences
│       ├── 13.5.3 — Transaction Digital Signatures
│       ├── 13.5.4 — Public-Key Addresses and Wallet Concepts
│       ├── 13.5.5 — Hash-Linked Blocks and Merkle Roots
│       └── 13.5.6 — Cryptographic Trust Limitations in Ledgers
│
├── 14. Advanced Cryptography and Privacy-Preserving Computation
│   │
│   ├── Lesson 14.1 — Secret Sharing and Threshold Cryptography
│   │   ├── 14.1.1 — Splitting Secrets Across Participants
│   │   ├── 14.1.2 — Shamir's Secret Sharing
│   │   ├── 14.1.3 — Polynomial Interpolation
│   │   ├── 14.1.4 — Threshold Reconstruction
│   │   ├── 14.1.5 — Threshold Signatures
│   │   └── 14.1.6 — Distributed Key Generation Concepts
│   │
│   ├── Lesson 14.2 — Commitment Schemes and Zero-Knowledge Proofs
│   │   ├── 14.2.1 — Commitment and Reveal Phases
│   │   ├── 14.2.2 — Hiding and Binding Properties
│   │   ├── 14.2.3 — Hash and Pedersen Commitments
│   │   ├── 14.2.4 — Completeness, Soundness and Zero Knowledge
│   │   ├── 14.2.5 — Interactive Proof Concepts
│   │   └── 14.2.6 — Non-Interactive Proof Concepts
│   │
│   ├── Lesson 14.3 — Advanced Zero-Knowledge Systems
│   │   ├── 14.3.1 — Arithmetic Circuits and Constraints
│   │   ├── 14.3.2 — Witnesses and Public Statements
│   │   ├── 14.3.3 — zk-SNARK Concepts
│   │   ├── 14.3.4 — zk-STARK Concepts
│   │   ├── 14.3.5 — Trusted Setup and Transparent Proof Systems
│   │   └── 14.3.6 — Proof Verification and Privacy Limitations
│   │
│   ├── Lesson 14.4 — Homomorphic Encryption
│   │   ├── 14.4.1 — Computing on Encrypted Data
│   │   ├── 14.4.2 — Partially Homomorphic Encryption
│   │   ├── 14.4.3 — Additive and Multiplicative Homomorphism
│   │   ├── 14.4.4 — Somewhat and Fully Homomorphic Encryption
│   │   ├── 14.4.5 — Noise Growth and Bootstrapping
│   │   └── 14.4.6 — Encrypted Computation Use Cases
│   │
│   └── Lesson 14.5 — Secure Multiparty Computation and Advanced Primitives
│       ├── 14.5.1 — Secure Multiparty Computation Fundamentals
│       ├── 14.5.2 — Secret-Sharing-Based Computation
│       ├── 14.5.3 — Garbled Circuit Concepts
│       ├── 14.5.4 — Oblivious Transfer Concepts
│       ├── 14.5.5 — Private Set Intersection
│       └── 14.5.6 — Verifiable Random Functions and Blind Signatures
│
├── 15. Post-Quantum Cryptography
│   │
│   ├── Lesson 15.1 — Quantum Computing and Cryptographic Security
│   │   ├── 15.1.1 — Classical Bits and Qubits
│   │   ├── 15.1.2 — Superposition and Quantum Measurement
│   │   ├── 15.1.3 — Quantum Computational Models
│   │   ├── 15.1.4 — Shor's Algorithm and Public-Key Cryptography
│   │   ├── 15.1.5 — Grover's Algorithm and Search Complexity
│   │   └── 15.1.6 — Quantum Threat Models and Data Lifetime
│   │
│   ├── Lesson 15.2 — Lattice-Based Cryptography
│   │   ├── 15.2.1 — Lattice Geometry
│   │   ├── 15.2.2 — Short and Closest Vector Problems
│   │   ├── 15.2.3 — Learning With Errors (LWE)
│   │   ├── 15.2.4 — Module-LWE and Module-SIS
│   │   ├── 15.2.5 — Lattice-Based Key Encapsulation
│   │   └── 15.2.6 — Lattice-Based Digital Signatures
│   │
│   ├── Lesson 15.3 — Post-Quantum Key Encapsulation
│   │   ├── 15.3.1 — KEM Interfaces and Security Models
│   │   ├── 15.3.2 — ML-KEM Structure
│   │   ├── 15.3.3 — Polynomial Arithmetic and Noise
│   │   ├── 15.3.4 — Key Generation, Encapsulation and Decapsulation
│   │   ├── 15.3.5 — Ciphertext and Shared Secret Validation Concepts
│   │   └── 15.3.6 — Hybrid Classical and Post-Quantum Key Establishment
│   │
│   ├── Lesson 15.4 — Post-Quantum Digital Signatures
│   │   ├── 15.4.1 — ML-DSA Concepts
│   │   ├── 15.4.2 — Hash-Based Signatures
│   │   ├── 15.4.3 — SLH-DSA Structure
│   │   ├── 15.4.4 — One-Time and Few-Time Signatures
│   │   ├── 15.4.5 — Other Post-Quantum Algorithm Families
│   │   └── 15.4.6 — Signature Size and Performance Tradeoffs
│   │
│   └── Lesson 15.5 — Post-Quantum Migration and Crypto Agility
│       ├── 15.5.1 — Cryptographic Inventory
│       ├── 15.5.2 — Long-Term Data Exposure
│       ├── 15.5.3 — Algorithm and Protocol Dependencies
│       ├── 15.5.4 — Hybrid Migration Strategies
│       ├── 15.5.5 — Interoperability and Performance Testing
│       └── 15.5.6 — Post-Quantum Migration Planning
│
├── 16. Cryptographic Engineering and Security Assurance
│   │
│   ├── Lesson 16.1 — Cryptographic Libraries and APIs
│   │   ├── 16.1.1 — High-Level Cryptographic Interfaces
│   │   ├── 16.1.2 — OpenSSL and Libsodium Concepts
│   │   ├── 16.1.3 — Language Cryptographic Libraries
│   │   ├── 16.1.4 — Algorithm and Parameter Selection
│   │   ├── 16.1.5 — Byte Encoding and Key Serialization
│   │   └── 16.1.6 — Safe API Error Handling
│   │
│   ├── Lesson 16.2 — Cryptanalysis and Defensive Evaluation
│   │   ├── 16.2.1 — Linear and Differential Cryptanalysis Concepts
│   │   ├── 16.2.2 — Algebraic Cryptanalysis Concepts
│   │   ├── 16.2.3 — Side-Channel Leakage
│   │   ├── 16.2.4 — Timing, Power and Cache Risks
│   │   ├── 16.2.5 — Fault Injection Risks
│   │   └── 16.2.6 — Constant-Time Design and Defensive Countermeasures
│   │
│   ├── Lesson 16.3 — Cryptographic Testing and Validation
│   │   ├── 16.3.1 — Known-Answer Test Vectors
│   │   ├── 16.3.2 — Encryption and Decryption Round-Trip Tests
│   │   ├── 16.3.3 — Negative and Tampering Tests
│   │   ├── 16.3.4 — Nonce and Key Management Tests
│   │   ├── 16.3.5 — Interoperability and Property-Based Testing
│   │   └── 16.3.6 — Statistical Tests and Their Limitations
│   │
│   ├── Lesson 16.4 — Cryptographic Performance Engineering
│   │   ├── 16.4.1 — Algorithm Throughput and Latency
│   │   ├── 16.4.2 — Key Size and Memory Cost
│   │   ├── 16.4.3 — Hardware AES Acceleration
│   │   ├── 16.4.4 — Parallelism and Batch Processing
│   │   ├── 16.4.5 — Benchmark Design
│   │   └── 16.4.6 — Performance and Security Tradeoffs
│   │
│   └── Lesson 16.5 — Cryptographic Standards and Production Governance
│       ├── 16.5.1 — Standards, Specifications and Security Profiles
│       ├── 16.5.2 — FIPS Module Validation Concepts
│       ├── 16.5.3 — Cryptographic Configuration Review
│       ├── 16.5.4 — Key and Certificate Auditing
│       ├── 16.5.5 — Algorithm Deprecation and Crypto Agility
│       └── 16.5.6 — Incident Response for Cryptographic Failures
│
└── 17. Practical Cryptography Engineering Projects
    │
    ├── Lesson 17.1 — Build an Educational Cipher and Hash Visualizer
    │   ├── 17.1.1 — Toy Caesar and XOR Transformations
    │   ├── 17.1.2 — Modular Arithmetic Demonstrations
    │   ├── 17.1.3 — AES Round Visualization
    │   ├── 17.1.4 — Hash Avalanche Demonstration
    │   ├── 17.1.5 — Merkle Tree and Proof Visualization
    │   └── 17.1.6 — Distinguishing Toy Cryptography from Production Algorithms
    │
    ├── Lesson 17.2 — Build an Authenticated File Encryption Tool
    │   ├── 17.2.1 — Selecting a Vetted AEAD Library
    │   ├── 17.2.2 — Secure Key Generation and Derivation
    │   ├── 17.2.3 — Nonce and File Format Design
    │   ├── 17.2.4 — Encryption and Authenticated Decryption
    │   ├── 17.2.5 — Tampering and Wrong-Key Tests
    │   └── 17.2.6 — Key Storage and Recovery Design
    │
    ├── Lesson 17.3 — Build a Digital Signing and Verification Service
    │   ├── 17.3.1 — Signing Key Generation
    │   ├── 17.3.2 — File Digest and Signature Creation
    │   ├── 17.3.3 — Public Key Distribution
    │   ├── 17.3.4 — Signature Verification
    │   ├── 17.3.5 — Key Rotation and Revocation Model
    │   └── 17.3.6 — Verification Test Cases and Audit Logs
    │
    ├── Lesson 17.4 — Build a Local PKI and Mutual TLS Lab
    │   ├── 17.4.1 — Root and Intermediate CA Setup
    │   ├── 17.4.2 — Certificate Signing Requests and Issuance
    │   ├── 17.4.3 — Client and Server Trust Configuration
    │   ├── 17.4.4 — Mutual TLS Connection Validation
    │   ├── 17.4.5 — Expiration and Renewal Testing
    │   └── 17.4.6 — Documenting Certificate Trust and Lifecycle
    │
    └── Lesson 17.5 — End-to-End Cryptographic System Capstone
        ├── 17.5.1 — Define Threat Model and Security Requirements
        ├── 17.5.2 — Design Key Hierarchies and Data Protection
        ├── 17.5.3 — Integrate Authentication and Secure Transport
        ├── 17.5.4 — Review Cryptographic API Usage
        ├── 17.5.5 — Test Failure Cases and Interoperability
        └── 17.5.6 — Document Migration and Security Assurance
```
