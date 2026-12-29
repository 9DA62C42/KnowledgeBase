// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const fieldsAndFiniteFields: Note = {
  slug: 'fields-and-finite-fields',
  order: 2,
  stage: 1,
  title: 'Fields and Finite Fields',
  summary: String.raw`Introduce binary operations, abelian groups, rings and integral domains, then isolate the field axioms and their consequences. Prove that $\mathbb{Z}/p\mathbb{Z}$ is a field exactly when $p$ is prime, and construct finite fields such as $\mathbb{F}_4$ with characteristic two.`,
  keywords: [
    'field axioms',
    'binary operation',
    'abelian group',
    'ring',
    'zero divisor',
    'integral domain',
    'modular arithmetic',
    'congruence classes',
    'z/nz',
    'prime field',
    'finite field',
    'characteristic',
    'prime subfield',
    'f4 finite field',
    'frobenius',
  ],
  prerequisites: ['real-and-complex-numbers'],
  seeAlso: ['vector-spaces-and-subspaces', 'polynomials', 'linear-dependence-and-independence'],
  sections: [
    {
      id: 'binary-operations-and-abelian-groups',
      heading: 'Binary Operations and Abelian Groups',
      blocks: [
        {
          kind: 'definition',
          title: 'Binary operation',
          body: [
            String.raw`A binary operation on a set $S$ is a rule assigning to each ordered pair $(a,b) \in S \times S$ a single element $a * b \in S$. Addition and multiplication are binary operations on $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$ and $\mathbb{C}$. Subtraction is not a binary operation on $\mathbb{N}$, because $2 - 5 \notin \mathbb{N}$, and division is not a binary operation on $\mathbb{Q}$ because division by $0$ is undefined.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Abelian group',
          body: [
            String.raw`An abelian group is a pair $(G, *)$ consisting of a nonempty set $G$ and a binary operation $*$ on $G$ such that:
$$
\begin{aligned}
&(G1)\ (a*b)*c = a*(b*c) && \text{for all } a,b,c \in G && \text{(associativity)},\\
&(G2)\ \text{there is } e \in G \text{ with } e*a = a*e = a && \text{for all } a \in G && \text{(identity)},\\
&(G3)\ \text{for each } a \in G \text{ there is } a' \in G \text{ with } a*a' = a'*a = e && \text{(inverses)},\\
&(G4)\ a*b = b*a && \text{for all } a,b \in G && \text{(commutativity)}.
\end{aligned}
$$
The identity and the inverse of each element are unique: if $e$ and $e'$ are identities then $e = e*e' = e'$, and if $b$ and $b'$ are inverses of $a$ then $b = b*e = b*(a*b') = (b*a)*b' = e*b' = b'$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For example $(\mathbb{Z}, +)$, $(\mathbb{Q}, +)$, $(\mathbb{Q}\setminus\{0\}, \cdot)$ and $(\mathbb{R}, +)$ are abelian groups. The pair $(\mathbb{Z}, \cdot)$ is not a group because $2x = 1$ has no integer solution, and $(\mathbb{Z}, -)$ is not a group because subtraction is not associative: $(1-2)-3 = -4$ while $1-(2-3) = 2$.`,
        },
      ],
    },
    {
      id: 'rings-and-integral-domains',
      heading: 'Rings, Zero Divisors and Integral Domains',
      blocks: [
        {
          kind: 'definition',
          title: 'Ring',
          body: [
            String.raw`A ring is a set $R$ with two binary operations $+$ and $\cdot$ such that $(R,+)$ is an abelian group, multiplication is associative, and
$$
a(b+c) = ab + ac, \qquad (a+b)c = ac + bc
$$
for all $a,b,c \in R$. The ring is commutative if $ab = ba$ for all $a,b$, and it has unity if there is $1 \in R$ with $1a = a1 = a$ for all $a$. We write $0$ for the additive identity; a ring with unity is nontrivial if $1 \ne 0$.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Zero divisor and integral domain',
          body: [
            String.raw`An element $a$ of a ring $R$ is a zero divisor if $a \ne 0$ and there is some $b \ne 0$ in $R$ with $ab = 0$ or $ba = 0$ (in a commutative ring these coincide). An integral domain is a commutative ring with unity such that $1 \ne 0$ and there are no zero divisors.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The integers $\mathbb{Z}$ form an integral domain, while $\mathbb{Q}$, $\mathbb{R}$ and $\mathbb{C}$ are fields. The ring $\mathbb{Z}/6\mathbb{Z}$ is not an integral domain because $2 \cdot 3 = 6 \equiv 0 \pmod 6$ with $2,3 \ne 0$. The ring of $2 \times 2$ real matrices has unity, is not commutative, and has zero divisors:
$$
\begin{pmatrix}1 & 0\\ 0 & 0\end{pmatrix}\begin{pmatrix}0 & 0\\ 0 & 1\end{pmatrix} = \begin{pmatrix}0 & 0\\ 0 & 0\end{pmatrix}.
$$
Thus a ring with unity need not be commutative or an integral domain.`,
        },
        {
          kind: 'example',
          title: String.raw`The ring $\mathbb{Z}[\sqrt{2}]$`,
          body: [
            String.raw`Show that $\mathbb{Z}[\sqrt{2}] = \{m + n\sqrt{2} : m,n \in \mathbb{Z}\}$ is an integral domain but not a field.`,
          ],
          solution: [
            String.raw`Let $S = \mathbb{Z}[\sqrt{2}]$. It contains $0$ and $1$, and is closed under subtraction and multiplication:
$$
(m+n\sqrt{2}) - (r+s\sqrt{2}) = (m-r) + (n-s)\sqrt{2}, \qquad (m+n\sqrt{2})(r+s\sqrt{2}) = (mr+2ns) + (ms+nr)\sqrt{2}.
$$
Commutativity, associativity and distributivity are inherited from $\mathbb{R}$, and $1 \ne 0$, so $S$ is a commutative ring with unity. It has no zero divisors: $m+n\sqrt{2} = 0$ with integers $m,n$ forces $m = n = 0$ because $\sqrt{2}$ is irrational, so a product of two nonzero elements of $S$ is nonzero in $\mathbb{R}$. Thus $S$ is an integral domain.

It is not a field because $2$ has no inverse in $S$. If $2(m+n\sqrt{2}) = 1$, then $2m + 2n\sqrt{2} = 1$. If $n \ne 0$ this gives $\sqrt{2} = (1-2m)/(2n) \in \mathbb{Q}$, impossible; if $n = 0$ then $2m = 1$, which has no integer solution.`,
          ],
        },
      ],
    },
    {
      id: 'fields-and-basic-consequences',
      heading: 'Fields and Basic Consequences',
      blocks: [
        {
          kind: 'definition',
          title: 'Field',
          body: [
            String.raw`A field is a commutative ring $F$ with unity such that $1 \ne 0$ and every nonzero element has a multiplicative inverse: for each $a \ne 0$ there is $a^{-1} \in F$ with $aa^{-1} = a^{-1}a = 1$. Equivalently, $(F,+)$ is an abelian group and $(F \setminus \{0\}, \cdot)$ is an abelian group, with multiplication distributing over addition.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The sets $\mathbb{Q}$, $\mathbb{R}$ and $\mathbb{C}$ are fields, while $\mathbb{Z}$ is not because $2$ has no integer inverse. Every field is an integral domain: if $ab = 0$ and $a \ne 0$, then $b = a^{-1}(ab) = 0$. The two-element set $\mathbb{F}_2 = \{0, 1\}$ with $1 + 1 = 0$ is a field, the smallest possible one; the axiom $1 \ne 0$ excludes the zero ring.`,
        },
        {
          kind: 'theorem',
          title: 'Basic consequences of the field axioms',
          body: [
            String.raw`Let $F$ be a field and $a,b,c \in F$. Then:
$$
\begin{aligned}
&\text{(i)}\ a \cdot 0 = 0, \qquad &&\text{(ii)}\ (-1)a = -a,\\
&\text{(iii)}\ ab = 0 \implies a = 0 \text{ or } b = 0, \qquad &&\text{(iv)}\ a \ne 0 \text{ and } ab = ac \implies b = c,\\
&\text{(v)}\ \text{additive inverses and multiplicative inverses are unique.}
\end{aligned}
$$`,
          ],
          proof: [
            String.raw`(i) $a \cdot 0 + a \cdot 0 = a(0+0) = a \cdot 0$; adding the additive inverse of $a \cdot 0$ to both sides gives $a \cdot 0 = 0$. (ii) $a + (-1)a = 1 \cdot a + (-1)a = (1-1)a = 0 \cdot a = 0$ by (i), so $(-1)a$ is the additive inverse of $a$, namely $-a$.

(iii) If $ab = 0$ and $a \ne 0$, then
$$
b = 1 \cdot b = (a^{-1}a)b = a^{-1}(ab) = a^{-1} \cdot 0 = 0
$$
by (i). (iv) If $a \ne 0$ and $ab = ac$, multiply by $a^{-1}$:
$$
b = (a^{-1}a)b = a^{-1}(ab) = a^{-1}(ac) = (a^{-1}a)c = c.
$$
(v) Additive inverses are unique in any group. If $ab = 1$ and $ab' = 1$ with $a \ne 0$, then $ab = ab'$, so (iv) gives $b = b'$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Cancellation',
          body: [
            String.raw`Part (iv) is the cancellation law, equivalent to the absence of zero divisors in (iii). It fails in $\mathbb{Z}/6\mathbb{Z}$, where $2 \cdot 1 = 2 \cdot 4$ while $1 \ne 4$, and in $\mathbb{Z}/6\mathbb{Z}$ the product $2 \cdot 3$ is zero with both factors nonzero.`,
          ],
        },
      ],
    },
    {
      id: 'modular-arithmetic-and-congruence-classes',
      heading: 'Modular Arithmetic and Congruence Classes',
      blocks: [
        {
          kind: 'definition',
          title: 'Congruence classes and Z/nZ',
          body: [
            String.raw`Fix an integer $n \ge 2$. Two integers $a,b$ are congruent modulo $n$, written $a \equiv b \pmod{n}$, if $n$ divides $a - b$. The congruence class of $a$ is
$$
[a] = a + n\mathbb{Z} = \{a + kn : k \in \mathbb{Z}\},
$$
and there are exactly $n$ distinct classes $[0], [1], \dots, [n-1]$. The set of classes is denoted $\mathbb{Z}/n\mathbb{Z}$, with operations
$$
[a] + [b] = [a+b], \qquad [a][b] = [ab].
$$
These are well defined: if $a \equiv a'$ and $b \equiv b' \pmod n$, then $a+b \equiv a'+b'$ and $ab \equiv a'b' \pmod n$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Thus $\mathbb{Z}/n\mathbb{Z}$ is a commutative ring with identity $[1]$ and $[0] \ne [1]$. Computation means choosing representatives, operating in $\mathbb{Z}$, and reducing modulo $n$; for example in $\mathbb{Z}/5\mathbb{Z}$, $[3]+[4] = [2]$ and $[3][4] = [2]$. For $n = 5$ the tables are:
$$
\begin{array}{cccccc}
+ & 0 & 1 & 2 & 3 & 4 \\
0 & 0 & 1 & 2 & 3 & 4 \\
1 & 1 & 2 & 3 & 4 & 0 \\
2 & 2 & 3 & 4 & 0 & 1 \\
3 & 3 & 4 & 0 & 1 & 2 \\
4 & 4 & 0 & 1 & 2 & 3
\end{array}
\qquad
\begin{array}{cccccc}
\cdot & 0 & 1 & 2 & 3 & 4 \\
0 & 0 & 0 & 0 & 0 & 0 \\
1 & 0 & 1 & 2 & 3 & 4 \\
2 & 0 & 2 & 4 & 1 & 3 \\
3 & 0 & 3 & 1 & 4 & 2 \\
4 & 0 & 4 & 3 & 2 & 1
\end{array}
$$
Both tables are symmetric about the main diagonal, so the operations are commutative. In the multiplication table every nonzero row contains $1$ exactly once: $2 \cdot 3 = 1$, $3 \cdot 2 = 1$, $4 \cdot 4 = 1$ and $1 \cdot 1 = 1$. Hence every nonzero element has an inverse, and $\mathbb{Z}/5\mathbb{Z}$ is a field.`,
        },
        {
          kind: 'example',
          title: 'Arithmetic in F_5',
          body: [
            String.raw`Working in $\mathbb{F}_5 = \mathbb{Z}/5\mathbb{Z}$, compute $2^{-1}$, $4^{-1}$ and $3/2$, solve $4x + 3 = 1$, and show that $x^2 = 2$ has no solution.`,
          ],
          solution: [
            String.raw`From the table $2 \cdot 3 = 6 \equiv 1$ and $4 \cdot 4 = 16 \equiv 1$, so $2^{-1} = 3$ and $4^{-1} = 4$. Hence
$$
\frac{3}{2} = 3 \cdot 2^{-1} = 3 \cdot 3 = 9 \equiv 4 \pmod 5.
$$
The equation $4x + 3 = 1$ gives $4x = -2 \equiv 3$, so $x = 4 \cdot 3 = 12 \equiv 2 \pmod 5$. Check: $4 \cdot 2 + 3 = 11 \equiv 1$.

For the squares, $x^2$ for $x = 0,1,2,3,4$ gives $0, 1, 4, 4, 1$, none of which is $2$. Thus $x^2 = 2$ has no solution in $\mathbb{F}_5$; not every polynomial over a field has a root in that field.`,
          ],
        },
      ],
    },
    {
      id: 'prime-fields',
      heading: 'Prime Fields',
      blocks: [
        {
          kind: 'theorem',
          title: 'Z/nZ is a field if and only if n is prime',
          body: [
            String.raw`Let $n \ge 2$. Then $\mathbb{Z}/n\mathbb{Z}$ is a field if and only if $n$ is prime. For prime $p$ this field is denoted $\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$.`,
          ],
          proof: [
            String.raw`Suppose $p$ is prime. Then $\mathbb{Z}/p\mathbb{Z}$ is a commutative ring with $[0] \ne [1]$. Let $[a] \ne [0]$, so $p$ does not divide $a$ and $\gcd(a,p) = 1$ because $p$ is prime. By Bézout's identity there are integers $u,v$ with $ua + vp = 1$. Reducing modulo $p$ gives $[u][a] + [v][p] = [1]$, and since $[p] = [0]$ we obtain $[u][a] = [1]$. Thus every nonzero class is invertible and $\mathbb{Z}/p\mathbb{Z}$ is a field.

Conversely, let $n$ be composite, say $n = ab$ with $1 < a,b < n$. Then $[a]$ and $[b]$ are nonzero, but $[a][b] = [ab] = [n] = [0]$. A field has no zero divisors, so $\mathbb{Z}/n\mathbb{Z}$ is not a field. Equivalently, if $[a][c] = [1]$ then multiplying by $[b]$ gives $[b] = [c][ab] = [c][0] = [0]$, contradicting $b < n$. For $n = 1$ we have $[0] = [1]$, so that ring is not a field either. Hence $\mathbb{Z}/n\mathbb{Z}$ is a field exactly when $n$ is prime.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Thus $\mathbb{F}_2$, $\mathbb{F}_3$, $\mathbb{F}_5$ and $\mathbb{F}_7$ are fields, while $\mathbb{Z}/4\mathbb{Z}$ is not: $[2]^2 = [0]$ and $[2]$ has no inverse because $[2][x]$ is always $[0]$ or $[2]$. Each $\mathbb{F}_p$ is a prime field, having no proper subfields, and $\mathbb{Q}$ is another prime field.`,
        },
        {
          kind: 'example',
          title: 'Inverses and a linear equation in F_7',
          body: [
            String.raw`In $\mathbb{F}_7$, find $3^{-1}$, list the inverses of all nonzero elements, and solve $3x + 4 = 1$.`,
          ],
          solution: [
            String.raw`Since $7 - 2 \cdot 3 = 1$, Bézout gives $(-2)\cdot 3 + 1 \cdot 7 = 1$, so modulo $7$ we have $3^{-1} = -2 \equiv 5$. Reading products modulo $7$:
$$
2 \cdot 4 = 8 \equiv 1, \qquad 3 \cdot 5 = 15 \equiv 1, \qquad 6 \cdot 6 = 36 \equiv 1,
$$
so the inverses are $1^{-1}=1$, $2^{-1}=4$, $3^{-1}=5$, $4^{-1}=2$, $5^{-1}=3$, $6^{-1}=6$.

The equation $3x + 4 = 1$ gives $3x = -3 \equiv 4 \pmod 7$, so $x = 3^{-1} \cdot 4 = 5 \cdot 4 = 20 \equiv 6 \pmod 7$. Check: $3 \cdot 6 + 4 = 22 \equiv 1 \pmod 7$.`,
          ],
        },
      ],
    },
    {
      id: 'characteristic-and-prime-subfield',
      heading: 'Characteristic and the Prime Subfield',
      blocks: [
        {
          kind: 'definition',
          title: 'Characteristic',
          body: [
            String.raw`For a positive integer $n$ let $n \cdot 1 = 1 + 1 + \cdots + 1$ with $n$ summands, and set $0 \cdot 1 = 0$. The characteristic of a field $F$, written $\operatorname{char} F$, is the smallest positive integer $n$ with $n \cdot 1 = 0$; if no such $n$ exists, $\operatorname{char} F = 0$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'The characteristic of a field is zero or prime',
          body: [
            String.raw`If $F$ is a field, then $\operatorname{char} F$ is either $0$ or a prime number.`,
          ],
          proof: [
            String.raw`Suppose $\operatorname{char} F = n > 0$. Since $1 \ne 0$, we have $n \ne 1$, so $n \ge 2$. If $n$ were composite, say $n = ab$ with $1 < a,b < n$, then
$$
(a \cdot 1)(b \cdot 1) = (ab) \cdot 1 = n \cdot 1 = 0.
$$
By the basic consequences, one factor must be zero: $a \cdot 1 = 0$ or $b \cdot 1 = 0$. This contradicts the minimality of $n$, since $0 < a,b < n$. Therefore $n$ is prime. If no positive multiple of $1$ vanishes, the characteristic is $0$ by definition.`,
          ],
        },
        {
          kind: 'remark',
          title: 'The prime subfield',
          body: [
            String.raw`If $\operatorname{char} F = p$ is prime, the elements $0, 1, 2\cdot 1, \dots, (p-1)\cdot 1$ form a subfield isomorphic to $\mathbb{F}_p$: the map $[k] \mapsto k \cdot 1$ respects the operations and is injective because $a \cdot 1 = b \cdot 1$ with $0 \le a < b < p$ would give $(b-a)\cdot 1 = 0$. If $\operatorname{char} F = 0$, the fractions $(m \cdot 1)(n \cdot 1)^{-1}$ with $m \in \mathbb{Z}$ and $n \ge 1$ form a copy of $\mathbb{Q}$ inside $F$. This smallest subfield is the prime subfield of $F$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`In characteristic $2$ we have $1+1 = 0$, so $x+x = 0$ and $x = -x$ for every $x$. Examples include the finite fields $\mathbb{F}_2$, $\mathbb{F}_4$, $\mathbb{F}_8$, and the infinite field $\mathbb{F}_2(t)$ of rational functions in an indeterminate $t$ over $\mathbb{F}_2$.`,
        },
        {
          kind: 'example',
          title: 'Squaring in characteristic two',
          body: [
            String.raw`Let $\operatorname{char} F = 2$. Show that $(a+b)^2 = a^2 + b^2$ and $(a+b)^4 = a^4 + b^4$, and deduce that $a^2+b^2 = 0$ implies $a = b$.`,
          ],
          solution: [
            String.raw`Since $1+1 = 0$, for every $c \in F$ we have $2c = c(1+1) = 0$. Expanding,
$$
(a+b)^2 = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2 = a^2 + b^2,
$$
and squaring again gives $(a+b)^4 = (a^2+b^2)^2 = a^4+b^4$. If $a^2+b^2 = 0$, then $(a+b)^2 = 0$; a field has no zero divisors, so $a+b = 0$ and $a = -b = b$. The map $x \mapsto x^2$ is therefore additive and is called the Frobenius map.`,
          ],
        },
      ],
    },
    {
      id: 'finite-fields-and-cardinality',
      heading: 'Finite Fields and Their Cardinality',
      blocks: [
        {
          kind: 'definition',
          title: 'Finite field',
          body: [
            String.raw`A finite field is a field with finitely many elements; its cardinality is called its order.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Cardinality of a finite field',
          body: [
            String.raw`Let $F$ be a finite field. Then $\operatorname{char} F = p$ is prime and $|F| = p^n$ for some integer $n \ge 1$. Conversely, for every prime $p$ and integer $n \ge 1$ there exists a finite field of order $p^n$, denoted $\mathbb{F}_{p^n}$.`,
          ],
          proof: [
            String.raw`We cannot have $\operatorname{char} F = 0$, because then the elements $m \cdot 1$ for $m = 0,1,2,\dots$ are all distinct: $m \cdot 1 = k \cdot 1$ with $m > k$ would give $(m-k)\cdot 1 = 0$. Since $F$ is finite, $\operatorname{char} F = p$ is prime.

Let $P = \{0, 1, 2\cdot 1, \dots, (p-1)\cdot 1\}$ be the prime subfield, isomorphic to $\mathbb{F}_p$. With addition from $F$ and scalar multiplication by elements of $P$ given by field multiplication, $F$ becomes a [[vector-spaces-and-subspaces|vector space]] over $P$. Call a list $b_1,\dots,b_n$ of elements of $F$ **$P$-independent** (the notion of [[linear-dependence-and-independence|linear independence]] for coefficients in $P$) if the only scalars $c_i \in P$ with $c_1 b_1 + \cdots + c_n b_n = 0$ are $c_1 = \cdots = c_n = 0$; equivalently, no $b_i$ is a $P$-linear combination $c_1 b_1 + \cdots + c_{i-1}b_{i-1}$ of the earlier terms (divide a relation with some nonzero coefficient by its last nonzero coefficient). Choose a $P$-independent list $b_1,\dots,b_n$ of maximal length. Every element of $F$ is a $P$-linear combination of $b_1,\dots,b_n$: otherwise an element $x$ outside that set of combinations could be appended to obtain a longer $P$-independent list, since a relation $c x + c_1 b_1 + \cdots + c_n b_n = 0$ with $c \ne 0$ would express $x$ as a $P$-linear combination of the $b_i$, while $c = 0$ would contradict $P$-independence. Moreover the expression $x = c_1 b_1 + \cdots + c_n b_n$ is unique, because subtracting two expressions and using $P$-independence forces all coefficients to agree. Each of the $n$ coefficients has $p$ choices, so $|F| = p^n$.

The converse existence statement is a standard theorem of field theory: for every prime $p$ and $n \ge 1$ one constructs a finite field $\mathbb{F}_{p^n}$ as a quotient of the polynomial ring $\mathbb{F}_p[x]$ by an irreducible polynomial of degree $n$. Proving that such an irreducible polynomial always exists uses polynomial divisibility and a counting argument beyond this note, so we quote that existence theorem rather than proving it here; the case $p = 2$, $n = 2$ is constructed explicitly below.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Thus $\mathbb{F}_2$ has order $2$, $\mathbb{F}_5$ has order $5$, and no field has $6$ or $12$ elements since neither is a prime power. A field of order $4$ or $8$ has characteristic $2$, while a field of order $9$ has characteristic $3$.`,
        },
      ],
    },
    {
      id: 'constructing-f4-and-pitfalls',
      heading: 'Constructing F4 and Common Pitfalls',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`To construct a field with four elements, start with $\mathbb{F}_2 = \{0,1\}$ and adjoin a symbol $\alpha$ satisfying $\alpha^2 + \alpha + 1 = 0$. The quotient notation $\mathbb{F}_2[\alpha]/(\alpha^2+\alpha+1)$ means polynomial expressions $a + b\alpha$ with $a,b \in \mathbb{F}_2$, where every occurrence of $\alpha^2$ is replaced by $\alpha + 1$. Since $-1 = 1$ in characteristic $2$, the relation becomes $\alpha^2 = \alpha + 1$. Every expression reduces to $a + b\alpha$ with $a,b \in \mathbb{F}_2$, so
$$
\mathbb{F}_4 = \mathbb{F}_2[\alpha]/(\alpha^2+\alpha+1) = \{0, 1, \alpha, \alpha+1\}
$$
has at most four elements. The four are distinct: $x^2+x+1$ has no root in $\mathbb{F}_2$, since its values at $0$ and $1$ are $1$ and $1+1+1 = 1$, so $\alpha \notin \mathbb{F}_2$. The multiplication table is
$$
\begin{array}{ccccc}
\cdot & 0 & 1 & \alpha & \alpha+1 \\
0 & 0 & 0 & 0 & 0 \\
1 & 0 & 1 & \alpha & \alpha+1 \\
\alpha & 0 & \alpha & \alpha+1 & 1 \\
\alpha+1 & 0 & \alpha+1 & 1 & \alpha
\end{array}
$$
with $\alpha^2 = \alpha+1$ and $\alpha(\alpha+1) = \alpha^2+\alpha = (\alpha+1)+\alpha = 1$. Addition is componentwise modulo $2$, so every element is its own additive inverse. The table is symmetric, and every nonzero row contains $1$ exactly once, giving
$$
1^{-1} = 1, \qquad \alpha^{-1} = \alpha+1, \qquad (\alpha+1)^{-1} = \alpha.
$$
Associativity and distributivity are inherited from the commutative ring $\mathbb{F}_2[\alpha]$ reduced modulo the relation $\alpha^2 = \alpha+1$, and all nonzero elements are invertible, so $\mathbb{F}_4$ is a field of characteristic $2$. Its nonzero elements satisfy $\alpha^3 = \alpha(\alpha+1) = 1$, so $\{1,\alpha,\alpha+1\} = \{\alpha^0,\alpha^1,\alpha^2\}$ is a cyclic group of order $3$.`,
        },
        {
          kind: 'remark',
          title: 'Warning about Z/4Z',
          body: [
            String.raw`The ring $\mathbb{Z}/4\mathbb{Z}$ also has four elements, but $[2] \ne 0$ and $[2]^2 = [0]$, so it is not a field. Every element of $\mathbb{F}_4$ satisfies $x+x = 0$, whereas in $\mathbb{Z}/4\mathbb{Z}$ we have $[1]+[1] = [2] \ne [0]$; hence $\mathbb{F}_4$ and $\mathbb{Z}/4\mathbb{Z}$ are not isomorphic rings. Likewise $\mathbb{F}_4$ is not isomorphic to $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$, which has zero divisors $(1,0)(0,1) = (0,0)$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Arithmetic in F4',
          body: [
            String.raw`In $\mathbb{F}_4 = \mathbb{F}_2[\alpha]/(\alpha^2+\alpha+1)$, compute $(\alpha+1)^2$, $\alpha^3$, the nonzero inverses, and solve $(\alpha+1)x = \alpha$.`,
          ],
          solution: [
            String.raw`Using $\alpha^2 = \alpha+1$ and $1+1 = 0$,
$$
(\alpha+1)^2 = \alpha^2 + 2\alpha + 1 = \alpha^2 + 1 = (\alpha+1)+1 = \alpha, \qquad \alpha^3 = \alpha(\alpha+1) = \alpha^2+\alpha = 1.
$$
Since $\alpha(\alpha+1) = \alpha^2+\alpha = 1$, we have $\alpha^{-1} = \alpha+1$ and $(\alpha+1)^{-1} = \alpha$. For the equation, multiply by $(\alpha+1)^{-1} = \alpha$:
$$
x = \alpha \cdot \alpha = \alpha^2 = \alpha+1.
$$
Check: $(\alpha+1)(\alpha+1) = \alpha$, as computed above.`,
          ],
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`Do not use $\mathbb{Z}/4\mathbb{Z}$ as a field: it has zero divisors and characteristic $4$.`,
            String.raw`In characteristic $p$, integer multiples of $1$ wrap around; in characteristic $2$, $x+x = 0$ and $x = -x$.`,
            String.raw`A composite modulus $n$ never gives a field $\mathbb{Z}/n\mathbb{Z}$, since $[a][b] = [0]$ for a nontrivial factorization $n = ab$.`,
            String.raw`The order of a finite field is always a prime power $p^n$ with $p = \operatorname{char} F$, never a product of two distinct primes.`,
          ],
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Decide whether each is a field, giving a reason: (a) $\mathbb{Z}$; (b) $\mathbb{Q}(\sqrt{2}) = \{a + b\sqrt{2} : a,b \in \mathbb{Q}\}$; (c) $\mathbb{Z}/9\mathbb{Z}$; (d) $\mathbb{Z}/13\mathbb{Z}$.`,
      answer: String.raw`(a) No: $2 \ne 0$ has no inverse in $\mathbb{Z}$.

(b) Yes. It is a subring of $\mathbb{R}$, and for $a+b\sqrt{2} \ne 0$ we have $a^2 - 2b^2 \ne 0$ (otherwise $a^2 = 2b^2$ would force $\sqrt{2} = |a/b| \in \mathbb{Q}$, or $a = b = 0$). Hence
$$
(a+b\sqrt{2})^{-1} = \frac{a - b\sqrt{2}}{a^2 - 2b^2} \in \mathbb{Q}(\sqrt{2}),
$$
because $(a+b\sqrt{2})(a-b\sqrt{2}) = a^2 - 2b^2$. Thus every nonzero element is invertible and $\mathbb{Q}(\sqrt{2})$ is a field.

(c) No: $3 \ne 0$ but $3 \cdot 3 = 9 \equiv 0 \pmod 9$, so there are zero divisors; also $3x \equiv 1 \pmod 9$ has no solution since $\gcd(3,9) = 3$.

(d) Yes: $13$ is prime, so $\mathbb{Z}/13\mathbb{Z}$ is a field; for instance $2^{-1} = 7$ because $2 \cdot 7 = 14 \equiv 1 \pmod{13}$.`,
    },
    {
      prompt: String.raw`In $\mathbb{F}_7$, list the inverses of $1,2,3,4,5,6$, evaluate $3 \cdot 5^{-1} + 2 \cdot 3^{-1}$, and solve $5x + 2 = 1$.`,
      answer: String.raw`Modulo $7$, $2 \cdot 4 = 8 \equiv 1$, $3 \cdot 5 = 15 \equiv 1$ and $6 \cdot 6 = 36 \equiv 1$, so
$$
1^{-1}=1,\quad 2^{-1}=4,\quad 3^{-1}=5,\quad 4^{-1}=2,\quad 5^{-1}=3,\quad 6^{-1}=6.
$$
Hence
$$
3 \cdot 5^{-1} + 2 \cdot 3^{-1} = 3 \cdot 3 + 2 \cdot 5 = 9 + 10 = 19 \equiv 5 \pmod 7.
$$
Also $5x + 2 = 1$ gives $5x = -1 \equiv 6$, so $x = 5^{-1} \cdot 6 = 3 \cdot 6 = 18 \equiv 4 \pmod 7$. Check: $5 \cdot 4 + 2 = 22 \equiv 1 \pmod 7$.`,
    },
    {
      prompt: String.raw`Show that $\mathbb{Z}/10\mathbb{Z}$ is not a field. Find all elements of $\mathbb{Z}/10\mathbb{Z}$ with a multiplicative inverse, and list all nonzero zero divisors.`,
      answer: String.raw`Since $10 = 2 \cdot 5$ is composite, $\mathbb{Z}/10\mathbb{Z}$ is not a field; concretely $[2]$ and $[5]$ are nonzero but $[2][5] = [10] = [0]$.

The class $[a]$ is invertible modulo $10$ exactly when $\gcd(a,10) = 1$, so the invertible elements (units) are
$$
\{1, 3, 7, 9\},
$$
with $1^{-1}=1$, $3^{-1}=7$, $7^{-1}=3$ and $9^{-1}=9$, since $3 \cdot 7 = 21 \equiv 1$ and $9 \cdot 9 = 81 \equiv 1 \pmod{10}$. The nonzero non-units are
$$
\{2, 4, 5, 6, 8\},
$$
and each is a zero divisor: $2\cdot 5$, $4\cdot 5$, $6\cdot 5$, $8\cdot 5$ and $5\cdot 2$ are all multiples of $10$, hence $[0]$ modulo $10$.`,
    },
    {
      prompt: String.raw`In $\mathbb{F}_4 = \mathbb{F}_2[\alpha]/(\alpha^2+\alpha+1)$, compute $\alpha^2$, $\alpha^3$, $\alpha^5$, the inverses of $\alpha$ and $\alpha+1$, and solve $\alpha x + (\alpha+1) = 0$.`,
      answer: String.raw`Since $1+1 = 0$, the relation becomes $\alpha^2 = \alpha+1$. Then
$$
\alpha^3 = \alpha(\alpha+1) = \alpha^2+\alpha = (\alpha+1)+\alpha = 1, \qquad \alpha^5 = \alpha^3 \cdot \alpha^2 = \alpha+1.
$$
Since $\alpha(\alpha+1) = 1$, we get $\alpha^{-1} = \alpha+1$ and $(\alpha+1)^{-1} = \alpha$.

The equation becomes $\alpha x = -(\alpha+1) = \alpha+1$ in characteristic $2$. Multiply by $\alpha^{-1} = \alpha+1$ and use $(\alpha+1)^2 = \alpha^2+1 = (\alpha+1)+1 = \alpha$:
$$
x = (\alpha+1)(\alpha+1) = \alpha.
$$
Check: $\alpha x = \alpha^2 = \alpha+1$, so $\alpha x + (\alpha+1) = (\alpha+1)+(\alpha+1) = 0$.`,
    },
    {
      prompt: String.raw`Prove from the field axioms that for all $a,b$ in a field $F$: (i) $-(a+b) = (-a)+(-b)$; (ii) if $a \ne 0$, then $(a^{-1})^{-1} = a$ and $(-a)^{-1} = -a^{-1}$; (iii) if $a,b \ne 0$, then $(ab)^{-1} = a^{-1}b^{-1}$.`,
      answer: String.raw`(i) Using associativity and commutativity of addition,
$$
(a+b) + \bigl((-a)+(-b)\bigr) = \bigl(a+(-a)\bigr) + \bigl(b+(-b)\bigr) = 0 + 0 = 0.
$$
Thus $(-a)+(-b)$ is an additive inverse of $a+b$, and uniqueness gives $-(a+b) = (-a)+(-b)$.

(ii) From $a \cdot a^{-1} = 1$, the element $a$ is an inverse of $a^{-1}$, so $(a^{-1})^{-1} = a$ by uniqueness. Also $(-1)(-1) = -(-1) = 1$, hence
$$
(-a)(-a^{-1}) = \bigl((-1)a\bigr)\bigl((-1)a^{-1}\bigr) = (-1)(-1)\,aa^{-1} = 1.
$$
So $-a^{-1}$ is an inverse of $-a$, and uniqueness gives $(-a)^{-1} = -a^{-1}$.

(iii) By commutativity and associativity, $(ab)(a^{-1}b^{-1}) = (aa^{-1})(bb^{-1}) = 1 \cdot 1 = 1$, so uniqueness of inverses gives $(ab)^{-1} = a^{-1}b^{-1}$.`,
    },
    {
      prompt: String.raw`Let $\mathbb{F}_8 = \mathbb{F}_2[\beta]/(\beta^3+\beta+1)$. (a) Show that $x^3+x+1$ is irreducible over $\mathbb{F}_2$. (b) Using $\beta^3 = \beta+1$, compute $\beta^4,\beta^5,\beta^6,\beta^7$ and show every nonzero element of $\mathbb{F}_8$ is a power of $\beta$, hence invertible. Find $\beta^{-1}$ as a polynomial in $\beta$.`,
      hint: String.raw`In characteristic $2$, subtraction equals addition. A reducible cubic over a field has a linear factor, hence a root.`,
      answer: String.raw`(a) For $p(x) = x^3+x+1$ over $\mathbb{F}_2$: $p(0) = 1$ and $p(1) = 1+1+1 = 1 \ne 0$. A reducible cubic would have a linear factor and therefore a root, so $p$ is irreducible.

(b) Using $\beta^3 = \beta+1$ and $1+1 = 0$:
$$
\begin{aligned}
\beta^4 &= \beta(\beta+1) = \beta^2+\beta,\\
\beta^5 &= \beta(\beta^2+\beta) = \beta^3+\beta^2 = (\beta+1)+\beta^2 = \beta^2+\beta+1,\\
\beta^6 &= \beta(\beta^2+\beta+1) = \beta^3+\beta^2+\beta = (\beta+1)+\beta^2+\beta = \beta^2+1,\\
\beta^7 &= \beta(\beta^2+1) = \beta^3+\beta = (\beta+1)+\beta = 1.
\end{aligned}
$$
The field has $2^3 = 8$ elements $a + b\beta + c\beta^2$ with $a,b,c \in \mathbb{F}_2$, and its seven nonzero elements are
$$
1,\ \beta,\ \beta^2,\ \beta+1,\ \beta^2+\beta,\ \beta^2+\beta+1,\ \beta^2+1,
$$
which are exactly $\beta^0,\beta^1,\dots,\beta^6$. Thus every nonzero element is $\beta^k$ for a unique $k \in \{0,\dots,6\}$, with inverse $\beta^{7-k}$ because $\beta^7 = 1$ (taking $\beta^7 = 1$ for $k = 0$). Since all nonzero elements are invertible, the quotient of the commutative ring $\mathbb{F}_2[\beta]$ by the irreducible [[polynomials|polynomial]] $\beta^3+\beta+1$ is a field of order $8$. In particular
$$
\beta^{-1} = \beta^6 = \beta^2+1,
$$
and indeed $\beta(\beta^2+1) = \beta^3+\beta = (\beta+1)+\beta = 1$.`,
    },
  ],
  takeaways: [
    String.raw`A field is a commutative ring with $1 \ne 0$ in which every nonzero element has an inverse; consequently $a \cdot 0 = 0$, $(-1)a = -a$, there are no zero divisors, and nonzero factors may be cancelled.`,
    String.raw`$\mathbb{Z}$ is an integral domain but not a field, while $\mathbb{Q}$, $\mathbb{R}$ and $\mathbb{C}$ are fields of characteristic $0$.`,
    String.raw`$\mathbb{Z}/n\mathbb{Z}$ with arithmetic modulo $n$ is a field exactly when $n$ is prime: Bézout's identity gives inverses for prime $p$, and a factorization $n = ab$ gives zero divisors for composite $n$.`,
    String.raw`The characteristic of a field is $0$ or a prime $p$; every finite field has order $p^n$ and contains a prime subfield isomorphic to $\mathbb{F}_p$.`,
    String.raw`$\mathbb{F}_4 = \mathbb{F}_2[\alpha]/(\alpha^2+\alpha+1)$ is a field of four elements with $\alpha^2 = \alpha+1$ and $\alpha^3 = 1$, and it is not isomorphic to $\mathbb{Z}/4\mathbb{Z}$.`,
  ],
};
