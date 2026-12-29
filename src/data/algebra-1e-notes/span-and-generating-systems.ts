// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const spanAndGeneratingSystems: Note = {
  slug: 'span-and-generating-systems',
  order: 6,
  stage: 2,
  title: 'Span and Generating Systems',
  summary: 'The span of a set collects every vector obtainable as a finite linear combination of its elements. This note proves that spans are subspaces and the smallest subspaces containing their sets, then develops membership tests, monotonicity, matrix column spaces, and the rank criterion for generating a space.',
  keywords: [
    'span',
    'linear combination',
    'generating system',
    'generating set',
    'spanning set',
    'smallest subspace',
    'column space',
    'column span',
    'membership test',
    'rank criterion',
    'monotonicity of span',
    'empty linear combination',
    'row reduction',
    'matrix equation',
    'span of a union',
  ],
  prerequisites: ['vector-spaces-and-subspaces'],
  seeAlso: ['linear-dependence-and-independence', 'basis', 'dimension'],
  sections: [
    {
      id: 'linear-combinations',
      heading: 'Linear Combinations',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Almost every question in linear algebra asks whether a certain vector can be built from given ones by adding and scaling. The construction that makes this precise is the linear combination. For example, in $\mathbb{R}^3$,
$$
2(1,2,-1)+(3,1,2)=(5,5,0),
$$
so $(5,5,0)$ is built from $(1,2,-1)$ and $(3,1,2)$ using the scalars $2$ and $1$.`,
        },
        {
          kind: 'definition',
          title: 'Linear combination',
          body: [
            String.raw`Let $V$ be a vector space over a field $\mathbb{F}$. A linear combination of vectors $\mathbf{v}_1,\dots,\mathbf{v}_k\in V$ is a vector of the form
$$
c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k
$$
with coefficients $c_1,\dots,c_k\in\mathbb{F}$. When working with a subset $S\subseteq V$, we permit any finite list of distinct vectors from $S$; the empty combination, with no vectors at all, is defined to be the zero vector $\mathbf{0}$.`,
            String.raw`Thus every linear combination involves only finitely many members of $S$, even when $S$ is infinite. A vector $\mathbf{w}$ is a linear combination of $S$ exactly when the equation $c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k=\mathbf{w}$ has a solution with $\mathbf{v}_i\in S$ and $c_i\in\mathbb{F}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Trivial combinations are allowed and useful: $1\mathbf{v}=\mathbf{v}$ shows that every member of $S$ is a linear combination of $S$, and $0\mathbf{v}=\mathbf{0}$ together with the empty combination shows that $\mathbf{0}$ is always available. Repetitions and ordering do not matter, so the span of a list of vectors depends only on the set of vectors appearing in it.`,
        },
      ],
    },
    {
      id: 'the-span-of-a-set',
      heading: 'The Span of a Set',
      blocks: [
        {
          kind: 'definition',
          title: 'Span',
          body: [
            String.raw`Let $S$ be a subset of a vector space $V$ over $\mathbb{F}$. The span of $S$, written $\operatorname{span}(S)$, is the set of all linear combinations of vectors from $S$:
$$
\operatorname{span}(S)=\{c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k : k\ge0,\ \mathbf{v}_i\in S,\ c_i\in\mathbb{F}\}.
$$
For $k=0$ the sum is $\mathbf{0}$, so $\mathbf{0}\in\operatorname{span}(S)$ for every $S$. In particular $\operatorname{span}(\varnothing)=\{\mathbf{0}\}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Since $k=1$ with coefficient $1$ is allowed, $S\subseteq\operatorname{span}(S)$ for every subset $S$. The span can be much larger than $S$. Even when $S$ is infinite, each individual element of $\operatorname{span}(S)$ uses only finitely many vectors of $S$; for example, the span of $\{1,x,x^2,\dots\}$ in $\mathbb{F}[x]$ is all of $\mathbb{F}[x]$, because every polynomial has finite degree and hence is a finite combination of monomials. Infinite sums are never part of the definition.`,
        },
      ],
    },
    {
      id: 'span-is-the-smallest-subspace',
      heading: 'The Span Is the Smallest Subspace Containing the Set',
      blocks: [
        {
          kind: 'theorem',
          title: 'The span is a subspace',
          body: [
            String.raw`Let $S$ be a subset of a vector space $V$ over $\mathbb{F}$. Then $\operatorname{span}(S)$ is a subspace of $V$ and $S\subseteq\operatorname{span}(S)$.`,
          ],
          proof: [
            String.raw`The empty combination shows $\mathbf{0}\in\operatorname{span}(S)$, so $\operatorname{span}(S)$ is nonempty, and $S\subseteq\operatorname{span}(S)$ because $1\mathbf{v}=\mathbf{v}$ for each $\mathbf{v}\in S$.

Let $\mathbf{x},\mathbf{y}\in\operatorname{span}(S)$ and let $a\in\mathbb{F}$. Write
$$
\mathbf{x}=c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k,\qquad \mathbf{y}=d_1\mathbf{w}_1+\cdots+d_\ell\mathbf{w}_\ell
$$
with $\mathbf{v}_i,\mathbf{w}_j\in S$. Then
$$
a\mathbf{x}+\mathbf{y}=(ac_1)\mathbf{v}_1+\cdots+(ac_k)\mathbf{v}_k+d_1\mathbf{w}_1+\cdots+d_\ell\mathbf{w}_\ell
$$
is a finite sum of scalar multiples of members of $S$; if some $\mathbf{v}_i$ equals some $\mathbf{w}_j$, combine the two terms into one coefficient. Hence $a\mathbf{x}+\mathbf{y}\in\operatorname{span}(S)$, and the subspace test shows that $\operatorname{span}(S)$ is a subspace.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Smallest subspace containing a set',
          body: [
            String.raw`Let $S$ be a subset of a vector space $V$ over $\mathbb{F}$. Then $\operatorname{span}(S)$ is contained in every subspace of $V$ that contains $S$, and
$$
\operatorname{span}(S)=\bigcap\{U : U\ \text{is a subspace of}\ V\ \text{and}\ S\subseteq U\}.
$$
In other words, $\operatorname{span}(S)$ is the smallest subspace of $V$ containing $S$ and equals the intersection of all subspaces containing $S$.`,
          ],
          proof: [
            String.raw`Let $U$ be any subspace of $V$ with $S\subseteq U$. Since $U$ is closed under scalar multiplication and addition, every finite linear combination of elements of $S$ lies in $U$; therefore $\operatorname{span}(S)\subseteq U$.

Let $I$ denote the intersection of all subspaces containing $S$. Because each such subspace contains $\operatorname{span}(S)$, we have $\operatorname{span}(S)\subseteq I$. On the other hand, $\operatorname{span}(S)$ is itself a subspace containing $S$ by the previous theorem, so it is one of the subspaces in the intersection; hence $I\subseteq\operatorname{span}(S)$. Therefore $I=\operatorname{span}(S)$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Generated subspaces',
          body: [
            String.raw`Because of this theorem, $\operatorname{span}(S)$ is also called the subspace generated by $S$. It gives a practical recipe for proving that a subspace $U$ equals $\operatorname{span}(S)$: show that $S\subseteq U$, and show that every element of $U$ is a linear combination of elements of $S$. Both inclusions then follow.`,
          ],
        },
      ],
    },
    {
      id: 'standard-examples-of-spans',
      heading: 'Standard Examples of Spans',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`In $\mathbb{F}^n$, let $\mathbf{e}_1,\dots,\mathbf{e}_n$ be the standard basis vectors, where $\mathbf{e}_i$ has a $1$ in position $i$ and zeros elsewhere. Then
$$
\operatorname{span}\{\mathbf{e}_1,\dots,\mathbf{e}_n\}=\mathbb{F}^n,
$$
because $(x_1,\dots,x_n)=x_1\mathbf{e}_1+\cdots+x_n\mathbf{e}_n$. The span of a single nonzero vector $\mathbf{v}$ is the line $\{t\mathbf{v}:t\in\mathbb{F}\}$ through the origin, and $\operatorname{span}(\varnothing)=\{\mathbf{0}\}$.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`In $\mathbb{R}^2$ the span of two vectors is a line through the origin when one is a scalar multiple of the other and at least one of them is nonzero; if both are zero, the span is $\{\mathbf{0}\}$; otherwise the span is all of $\mathbb{R}^2$. In $\mathbb{R}^3$ the span of two non-proportional vectors is a plane through the origin; adding a third vector either keeps that plane (if the third lies in it) or produces all of $\mathbb{R}^3$. These geometric pictures are refined later when [[dimension|dimension]] is available.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`In polynomial spaces, $\operatorname{span}\{1,x,\dots,x^n\}=\mathbb{F}_n[x]$, since every polynomial of degree at most $n$ has the form $a_0+a_1x+\cdots+a_nx^n$. Similarly, $\operatorname{span}\{1,x,x^2,\dots\}=\mathbb{F}[x]$. In $M_{m\times n}(\mathbb{F})$, let $E_{ij}$ be the matrix with $1$ in position $(i,j)$ and $0$ elsewhere. Every matrix $A=(a_{ij})$ satisfies
$$
A=\sum_{i=1}^m\sum_{j=1}^n a_{ij}E_{ij},
$$
so the $mn$ matrix units $E_{ij}$ span $M_{m\times n}(\mathbb{F})$. In the function space $\mathbb{R}^{\mathbb{R}}$, the span of $\{1,\cos^2 x,\sin^2 x\}$ equals $\operatorname{span}\{1,\cos^2 x\}$, because $\sin^2 x=1-\cos^2 x$.`,
        },
        {
          kind: 'example',
          title: String.raw`Describing a span in $\mathbb{R}^3$`,
          body: [
            String.raw`Let $\mathbf{v}_1=(1,2,0)$ and $\mathbf{v}_2=(0,1,1)$. Show that $\operatorname{span}\{\mathbf{v}_1,\mathbf{v}_2\}$ is the plane with equation $2x-y+z=0$, and express $(4,0,-8)$ as a linear combination of $\mathbf{v}_1$ and $\mathbf{v}_2$.`,
          ],
          solution: [
            String.raw`A general linear combination is
$$
a\mathbf{v}_1+b\mathbf{v}_2=a(1,2,0)+b(0,1,1)=(a,\,2a+b,\,b).
$$
For every such point, $2x-y+z=2a-(2a+b)+b=0$, so the span is contained in the plane $P$ given by $2x-y+z=0$.

Conversely, let $(x,y,z)\in P$, so $y=2x+z$. Taking $a=x$ and $b=z$ gives
$$
a\mathbf{v}_1+b\mathbf{v}_2=(x,\,2x+z,\,z)=(x,y,z).
$$
Hence every point of $P$ lies in the span, and $\operatorname{span}\{\mathbf{v}_1,\mathbf{v}_2\}=P$.

For $(4,0,-8)$, check $2\cdot4-0+(-8)=0$, so the point lies in $P$. Solving $a=4$ and $b=-8$ gives $2a+b=8-8=0$, which matches the $y$-coordinate. Therefore
$$
(4,0,-8)=4(1,2,0)-8(0,1,1).
$$`,
          ],
        },
        {
          kind: 'example',
          title: 'A polynomial in a span, over two fields',
          body: [
            String.raw`Over $\mathbb{R}$, express $p(x)=2+5x+x^2$ as a linear combination of $1+x$, $x+x^2$, and $1+x^2$. Do these three polynomials span all polynomials of degree at most $2$ over $\mathbb{R}$? What changes over $\mathbb{F}_2$?`,
          ],
          solution: [
            String.raw`Seek $a,b,c$ with
$$
a(1+x)+b(x+x^2)+c(1+x^2)=(a+c)+(a+b)x+(b+c)x^2=2+5x+x^2.
$$
Equating coefficients gives $a+c=2$, $a+b=5$, $b+c=1$. Adding the first two equations and subtracting the third gives $2a=6$, so $a=3$; then $c=-1$ and $b=2$. Indeed
$$
3(1+x)+2(x+x^2)-(1+x^2)=3+3x+2x+2x^2-1-x^2=2+5x+x^2.
$$
For arbitrary $p_0+p_1x+p_2x^2$ the same system gives
$$
a=\frac{p_0+p_1-p_2}{2},\qquad b=\frac{p_1+p_2-p_0}{2},\qquad c=\frac{p_0+p_2-p_1}{2},
$$
which is solvable over $\mathbb{R}$ because $2\ne0$. Hence the three polynomials span the space of degree-at-most-$2$ polynomials over $\mathbb{R}$.

Over $\mathbb{F}_2$, the three polynomials satisfy
$$
(1+x)+(x+x^2)+(1+x^2)=2+2x+2x^2=0,
$$
and the constant polynomial $1$ is not in their span: the equations $a+c=1$, $a+b=0$, $b+c=0$ over $\mathbb{F}_2$ force $b=c$ and $a=b$, so $a+c=a+a=0\ne1$. Thus they do not span over $\mathbb{F}_2$.`,
          ],
        },
      ],
    },
    {
      id: 'span-and-subsets',
      heading: 'Span, Subsets, Intersections, and Sums',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Two subspaces can be combined in two natural ways: by intersecting them, or by adding their elements. Intersections of subspaces are always subspaces: if $\mathbf{u}$ and $\mathbf{v}$ lie in every $U_i$ and $a\in\mathbb{F}$, then $a\mathbf{u}+\mathbf{v}$ lies in every $U_i$, so it lies in $\bigcap_i U_i$. The sum of two subspaces below is the other basic construction.`,
        },
        {
          kind: 'theorem',
          title: 'Monotonicity and idempotence of span',
          body: [
            String.raw`Let $S$ and $T$ be subsets of a vector space $V$ over $\mathbb{F}$. Then:

(a) if $S\subseteq T$, then $\operatorname{span}(S)\subseteq\operatorname{span}(T)$;

(b) $\operatorname{span}(\operatorname{span}(S))=\operatorname{span}(S)$;

(c) if $S\subseteq T\subseteq\operatorname{span}(S)$, then $\operatorname{span}(T)=\operatorname{span}(S)$.`,
          ],
          proof: [
            String.raw`(a) Every linear combination of elements of $S$ is also a linear combination of elements of $T$.

(b) Since $S\subseteq\operatorname{span}(S)$, part (a) gives $\operatorname{span}(S)\subseteq\operatorname{span}(\operatorname{span}(S))$. Conversely, an element of $\operatorname{span}(\operatorname{span}(S))$ has the form $\sum_{i=1}^k c_i\mathbf{u}_i$ with each $\mathbf{u}_i\in\operatorname{span}(S)$. Writing each $\mathbf{u}_i$ as a finite linear combination of elements of $S$ and expanding produces a finite linear combination of elements of $S$, so it lies in $\operatorname{span}(S)$. Hence $\operatorname{span}(\operatorname{span}(S))\subseteq\operatorname{span}(S)$.

(c) From $S\subseteq T$, part (a) gives $\operatorname{span}(S)\subseteq\operatorname{span}(T)$. From $T\subseteq\operatorname{span}(S)$, part (a) gives $\operatorname{span}(T)\subseteq\operatorname{span}(\operatorname{span}(S))=\operatorname{span}(S)$ by part (b). Therefore the spans are equal.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Part (c) says that adding to a set vectors that already lie in its span does not change the span. For instance, $\operatorname{span}\{\mathbf{e}_1,\mathbf{e}_2,\mathbf{e}_1+\mathbf{e}_2\}=\operatorname{span}\{\mathbf{e}_1,\mathbf{e}_2\}$ in $\mathbb{R}^3$. This is the first step toward extracting a minimal generating set from a redundant one.`,
        },
        {
          kind: 'definition',
          title: 'Sum of subspaces',
          body: [
            String.raw`Let $U$ and $W$ be subspaces of a vector space $V$ over $\mathbb{F}$. Their sum is
$$
U+W=\{\mathbf{u}+\mathbf{w}:\mathbf{u}\in U,\ \mathbf{w}\in W\}.
$$
More generally, for subspaces $U_1,\dots,U_k$ of $V$,
$$
U_1+\cdots+U_k=\{\mathbf{u}_1+\cdots+\mathbf{u}_k:\mathbf{u}_i\in U_i\}.
$$
The sum $U+W$ is a subspace of $V$: it contains $\mathbf{0}=\mathbf{0}+\mathbf{0}$, and $a(\mathbf{u}_1+\mathbf{w}_1)+(\mathbf{u}_2+\mathbf{w}_2)=(a\mathbf{u}_1+\mathbf{u}_2)+(a\mathbf{w}_1+\mathbf{w}_2)$ lies in $U+W$ whenever $\mathbf{u}_1,\mathbf{u}_2\in U$ and $\mathbf{w}_1,\mathbf{w}_2\in W$. It is the smallest subspace containing both $U$ and $W$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Span of a union',
          body: [
            String.raw`Let $S$ and $T$ be subsets of a vector space $V$ over $\mathbb{F}$. Then
$$
\operatorname{span}(S\cup T)=\operatorname{span}(S)+\operatorname{span}(T).
$$
More generally, $\operatorname{span}(S_1\cup\cdots\cup S_k)=\operatorname{span}(S_1)+\cdots+\operatorname{span}(S_k)$.`,
          ],
          proof: [
            String.raw`For the first identity, take $\mathbf{z}\in\operatorname{span}(S\cup T)$. In a linear combination of elements of $S\cup T$, partition its terms into two groups by assigning each term whose vector lies in $S\cap T$ to the first group; put terms with vectors in $S$ (including those assigned from $S\cap T$) in the first group and all remaining terms (vectors in $T\setminus S$) in the second. This writes $\mathbf{z}=\mathbf{u}+\mathbf{w}$ with $\mathbf{u}\in\operatorname{span}(S)$ and $\mathbf{w}\in\operatorname{span}(T)$ (if one group is empty, take the corresponding vector to be $\mathbf{0}$). Hence $\operatorname{span}(S\cup T)\subseteq\operatorname{span}(S)+\operatorname{span}(T)$.

Conversely, if $\mathbf{u}\in\operatorname{span}(S)$ and $\mathbf{w}\in\operatorname{span}(T)$, then $\mathbf{u}$ is a finite combination of elements of $S$ and $\mathbf{w}$ is a finite combination of elements of $T$. Together they form a finite combination of elements of $S\cup T$, so $\mathbf{u}+\mathbf{w}\in\operatorname{span}(S\cup T)$. Hence $\operatorname{span}(S)+\operatorname{span}(T)\subseteq\operatorname{span}(S\cup T)$ and equality holds. The general case follows by induction on $k$, or by the same splitting of terms among the $k$ sets.`,
          ],
        },
        {
          kind: 'example',
          title: 'Computing a sum and an intersection',
          body: [
            String.raw`In $\mathbb{R}^3$, let $U=\operatorname{span}\{(1,0,0),(0,1,0)\}$ and $W=\operatorname{span}\{(0,0,1),(0,1,2)\}$. Show that $U+W=\mathbb{R}^3$ and find $U\cap W$.`,
          ],
          solution: [
            String.raw`The first span is $U=\{(x,y,0):x,y\in\mathbb{R}\}$, the $xy$-plane. For $W$, a general combination is
$$
a(0,0,1)+b(0,1,2)=(0,\,b,\,a+2b).
$$
As $a$ and $b$ range over $\mathbb{R}$, the coordinates $b$ and $a+2b$ range independently over $\mathbb{R}$, so $W=\{(0,y,z):y,z\in\mathbb{R}\}$, the $yz$-plane.

Every $(x,y,z)\in\mathbb{R}^3$ can be written as $(x,y,0)+(0,0,z)$ with $(x,y,0)\in U$ and $(0,0,z)\in W$. Therefore $U+W=\mathbb{R}^3$. Alternatively, $\operatorname{span}\{(1,0,0),(0,1,0),(0,0,1),(0,1,2)\}$ contains $\mathbf{e}_1,\mathbf{e}_2,\mathbf{e}_3$ and hence equals $\mathbb{R}^3$.

For the intersection, $(x,y,z)\in U$ forces $z=0$, and $(x,y,z)\in W$ forces $x=0$. Thus
$$
U\cap W=\{(0,y,0):y\in\mathbb{R}\}=\operatorname{span}\{(0,1,0)\},
$$
the $y$-axis. Note that $(0,1,0)=(0,1,2)-2(0,0,1)$ does lie in $W$, as required.`,
          ],
        },
      ],
    },
    {
      id: 'span-via-matrices',
      heading: 'Span via Matrices and the Column Space',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Let $A$ be an $m\times n$ matrix over $\mathbb{F}$ with columns $\mathbf{a}_1,\dots,\mathbf{a}_n\in\mathbb{F}^m$. A linear combination of the columns is exactly a matrix-vector product:
$$
c_1\mathbf{a}_1+\cdots+c_n\mathbf{a}_n=A\mathbf{x},\qquad \mathbf{x}=\begin{pmatrix}c_1\\ \vdots\\ c_n\end{pmatrix}\in\mathbb{F}^n.
$$
Consequently,
$$
\operatorname{span}\{\mathbf{a}_1,\dots,\mathbf{a}_n\}=\{A\mathbf{x}:\mathbf{x}\in\mathbb{F}^n\}.
$$
Testing whether a vector $\mathbf{b}$ belongs to this span is the same as deciding whether the system $A\mathbf{x}=\mathbf{b}$ is consistent.`,
        },
        {
          kind: 'definition',
          title: 'Column space and rank',
          body: [
            String.raw`For an $m\times n$ matrix $A$ over $\mathbb{F}$, the column space of $A$ is the span of its columns:
$$
\operatorname{Col}(A)=\operatorname{span}\{\mathbf{a}_1,\dots,\mathbf{a}_n\}=\{A\mathbf{x}:\mathbf{x}\in\mathbb{F}^n\}\subseteq\mathbb{F}^m.
$$
It is a subspace of $\mathbb{F}^m$ because it is a span. The rank of $A$, written $\operatorname{rank}A$, is the number of pivots in any row echelon form of $A$, equivalently the number of nonzero rows in its reduced row echelon form; this equals the number of pivot columns.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Membership test. To decide whether $\mathbf{b}\in\operatorname{span}\{\mathbf{a}_1,\dots,\mathbf{a}_n\}$, form the augmented matrix $[A\mid\mathbf{b}]$, row reduce it, and inspect the last column. If a pivot appears in the last column, the system is inconsistent and $\mathbf{b}$ is not in the span. Otherwise the system is consistent, and any solution $(c_1,\dots,c_n)$ gives $\mathbf{b}=c_1\mathbf{a}_1+\cdots+c_n\mathbf{a}_n$. In the reduced row echelon form of $A$, every non-pivot column is a linear combination of the pivot columns, and the pivot columns will turn out to form a basis of the column space; for now the key point is that membership in the span is decided entirely by the augmented matrix.`,
        },
        {
          kind: 'example',
          title: 'Membership by row reduction',
          body: [
            String.raw`Let $\mathbf{a}_1=(1,1,1)$, $\mathbf{a}_2=(1,2,3)$, and $\mathbf{a}_3=(2,3,4)$ in $\mathbb{R}^3$. Decide whether $\mathbf{b}=(2,1,0)$ and $\mathbf{c}=(1,0,0)$ lie in $\operatorname{span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3\}$, and describe that span by an equation.`,
          ],
          solution: [
            String.raw`First note that $\mathbf{a}_3=\mathbf{a}_1+\mathbf{a}_2$, so the span equals $\operatorname{span}\{\mathbf{a}_1,\mathbf{a}_2\}$. For $\mathbf{b}$, row reduce the augmented matrix whose first three columns are $\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3$ and whose last column is $\mathbf{b}$:
$$
\left[\begin{array}{cccc}1&1&2&2\\1&2&3&1\\1&3&4&0\end{array}\right].
$$
Subtracting row 1 from rows 2 and 3 gives
$$
\left[\begin{array}{cccc}1&1&2&2\\0&1&1&-1\\0&2&2&-2\end{array}\right],
$$
and then row 3 minus twice row 2 becomes a zero row. The system is consistent. Setting $c_3=0$ gives $c_2=-1$ and $c_1=2-c_2=3$. Indeed
$$
3(1,1,1)-(1,2,3)=(2,1,0).
$$

For $\mathbf{c}$, the augmented matrix is
$$
\left[\begin{array}{cccc}1&1&2&1\\1&2&3&0\\1&3&4&0\end{array}\right].
$$
The same two row operations give
$$
\left[\begin{array}{cccc}1&1&2&1\\0&1&1&-1\\0&0&0&1\end{array}\right],
$$
whose last row represents $0=1$. The system is inconsistent, so $\mathbf{c}\notin\operatorname{span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3\}$.

Finally, a general combination of $\mathbf{a}_1$ and $\mathbf{a}_2$ is
$$
s(1,1,1)+t(1,2,3)=(s+t,\,s+2t,\,s+3t).
$$
Eliminating $s$ and $t$ gives $x-2y+z=0$: indeed $(s+t)-2(s+2t)+(s+3t)=0$. Conversely, for $(x,y,z)$ satisfying this equation, $s=2x-y$ and $t=y-x$ give the required combination, since $s+t=x$ and $s+3t=(-x+2y)=z$. So the span is the plane $x-2y+z=0$, which contains $(2,1,0)$ but not $(1,0,0)$.`,
          ],
        },
      ],
    },
    {
      id: 'generating-systems',
      heading: 'Generating Systems and the Rank Criterion',
      blocks: [
        {
          kind: 'definition',
          title: 'Generating system',
          body: [
            String.raw`Let $V$ be a vector space over $\mathbb{F}$. A subset $S\subseteq V$ is a generating system (or spanning set) for $V$ if $\operatorname{span}(S)=V$. One also says that $S$ generates $V$ or that $S$ spans $V$. By the smallest-subspace theorem, $S$ generates $V$ if and only if $V$ is the only subspace of $V$ containing $S$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The standard basis $\{\mathbf{e}_1,\dots,\mathbf{e}_n\}$ generates $\mathbb{F}^n$, and $\{1,x,\dots,x^n\}$ generates $\mathbb{F}_n[x]$. Because adding vectors can only enlarge a span, any superset of a generating system is again a generating system. A generating system may therefore contain redundant vectors: $\{1,x,x^2,\dots\}$ generates $\mathbb{F}[x]$, and so does $\{1,x,1+x,x^2,\dots\}$. On the other hand, a small-looking set need not generate: $\{(1,0,0),(0,1,0),(1,1,0)\}$ has three vectors but all of its combinations have third coordinate $0$, so it does not span $\mathbb{R}^3$.`,
        },
        {
          kind: 'theorem',
          title: 'Rank criterion for generating systems',
          body: [
            String.raw`Let $A$ be an $m\times n$ matrix over $\mathbb{F}$ with columns $\mathbf{a}_1,\dots,\mathbf{a}_n\in\mathbb{F}^m$. Then $\{\mathbf{a}_1,\dots,\mathbf{a}_n\}$ generates $\mathbb{F}^m$ if and only if
$$
\operatorname{rank}A=m.
$$
In particular, a generating system for $\mathbb{F}^m$ must contain at least $m$ vectors.`,
          ],
          proof: [
            String.raw`The columns generate $\mathbb{F}^m$ exactly when the system $A\mathbf{x}=\mathbf{b}$ is consistent for every $\mathbf{b}\in\mathbb{F}^m$. Reduce $A$ to its reduced row echelon form $R$; applying the same row operations to $[A\mid\mathbf{b}]$ produces $[R\mid\mathbf{c}]$ for some $\mathbf{c}$ depending on $\mathbf{b}$.

If $\operatorname{rank}A=m$, then every one of the $m$ rows of $R$ contains a pivot, so no row of $R$ is zero. A row of $[R\mid\mathbf{c}]$ whose pivot lies in the last column would have to be zero in all earlier columns, that is, it would come from a zero row of $R$; since there is no such row, the augmented matrix cannot have a pivot in the last column. Hence $A\mathbf{x}=\mathbf{b}$ is consistent for every $\mathbf{b}$, and the columns generate $\mathbb{F}^m$.

Conversely, suppose $\operatorname{rank}A<m$. Then $R$ has a zero row, say row $r$. The row operations used to pass from $A$ to $R$ form an invertible product $E$ of elementary matrices, so they send $[A\mid\mathbf{b}]$ to $[R\mid E\mathbf{b}]$. Taking $\mathbf{b}=E^{-1}\mathbf{e}_r$ makes $\mathbf{c}=E\mathbf{b}=\mathbf{e}_r$, which has a nonzero entry in row $r$. Then $[R\mid\mathbf{c}]$ has a row $(0,\dots,0\mid d)$ with $d\ne0$, so $A\mathbf{x}=\mathbf{b}$ is inconsistent and the columns do not generate $\mathbb{F}^m$. This proves the equivalence.

Finally, $\operatorname{rank}A\le n$ because an $m\times n$ matrix has only $n$ columns, and each pivot lies in a different column. Thus $\operatorname{rank}A=m$ forces $n\ge m$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Using the rank criterion',
          body: [
            String.raw`Do the vectors $\mathbf{v}_1=(1,0,1)$, $\mathbf{v}_2=(0,1,1)$, $\mathbf{v}_3=(1,1,0)$, and $\mathbf{v}_4=(1,1,1)$ generate $\mathbb{R}^3$?`,
          ],
          solution: [
            String.raw`Form the $3\times4$ matrix with these vectors as columns:
$$
A=\begin{pmatrix}1&0&1&1\\0&1&1&1\\1&1&0&1\end{pmatrix}.
$$
Row reduce. Subtract row 1 from row 3 to get $(0,1,-1,0)$ in row 3; then subtract row 2 from that new row to get $(0,0,-2,-1)$. The first three pivots are at positions $(1,1)$, $(2,2)$, and $(3,3)$, so $\operatorname{rank}A=3$. (Continuing gives
$$
\begin{pmatrix}1&0&0&1/2\\0&1&0&1/2\\0&0&1&1/2\end{pmatrix},
$$
which also shows $\mathbf{v}_4=\frac12(\mathbf{v}_1+\mathbf{v}_2+\mathbf{v}_3)$.) Since the rank equals the number of rows, $3$, the rank criterion says that the four columns generate $\mathbb{R}^3$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Rows versus columns',
          body: [
            String.raw`For an $m\times n$ matrix $A$, the condition $\operatorname{rank}A=m$ means that the RREF has a pivot in every row, which detects when the columns generate $\mathbb{F}^m$. The condition $\operatorname{rank}A=n$ means a pivot in every column, which will detect when the columns are [[linear-dependence-and-independence|linearly independent]]. When $m\ne n$ these are genuinely different conditions.`,
          ],
        },
      ],
    },
    {
      id: 'geometric-interpretation-and-pitfalls',
      heading: 'Geometric Interpretation and Common Pitfalls',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Geometrically, a span is the smallest flat piece of space through the origin that contains the given directions. In $\mathbb{R}^2$ the possibilities are the origin, a line through the origin, or all of $\mathbb{R}^2$. In $\mathbb{R}^3$ they are the origin, a line through the origin, a plane through the origin, or all of $\mathbb{R}^3$. The span of two nonzero, non-proportional vectors in $\mathbb{R}^3$ is the plane they determine; adding a vector outside that plane fills all of three-dimensional space.`,
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`Confusing a set with its span: $S\subseteq\operatorname{span}(S)$, but the span usually contains many vectors not in $S$.`,
            String.raw`Allowing infinite sums: even for an infinite set $S$, every element of $\operatorname{span}(S)$ is a finite linear combination, so each individual vector uses only finitely many members of $S$.`,
            String.raw`Forgetting the empty combination: $\operatorname{span}(\varnothing)=\{\mathbf{0}\}$, not the empty set.`,
            String.raw`Reducing only the coefficient matrix $A$ when testing membership: one must reduce the augmented matrix $[A\mid\mathbf{b}]$ and check whether a pivot appears in the last column.`,
            String.raw`Hoping that fewer than $m$ vectors can generate $\mathbb{F}^m$: the rank criterion forces at least $m$ columns.`,
            String.raw`Mixing up rows and columns in the rank criterion: generating $\mathbb{F}^m$ corresponds to $\operatorname{rank}A=m$ (a pivot in every row), while independence of columns will correspond to $\operatorname{rank}A=n$ (a pivot in every column).`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The span is the bridge between individual vectors and subspaces: every subspace is the span of some set (at worst, of itself), and every span is a subspace. The next step is to decide when a generating system has no redundant vectors, which leads to linear independence.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`In $\mathbb{R}^3$, express $\mathbf{w}=(5,5,0)$ as a linear combination of $\mathbf{v}_1=(1,2,-1)$ and $\mathbf{v}_2=(3,1,2)$, and determine whether $(1,0,0)$ lies in $\operatorname{span}\{\mathbf{v}_1,\mathbf{v}_2\}$.`,
      answer: String.raw`We have
$$
2\mathbf{v}_1+\mathbf{v}_2=2(1,2,-1)+(3,1,2)=(2,4,-2)+(3,1,2)=(5,5,0),
$$
so $\mathbf{w}=2\mathbf{v}_1+\mathbf{v}_2$.

Suppose $(1,0,0)=a\mathbf{v}_1+b\mathbf{v}_2$. Comparing coordinates gives
$$
a+3b=1,\qquad 2a+b=0,\qquad -a+2b=0.
$$
From $2a+b=0$ we get $b=-2a$. Substituting into $a+3b=1$ gives $a-6a=1$, so $a=-1/5$ and $b=2/5$. Then $-a+2b=1/5+4/5=1\ne0$, a contradiction. Therefore $(1,0,0)\notin\operatorname{span}\{\mathbf{v}_1,\mathbf{v}_2\}$.`,
    },
    {
      prompt: String.raw`Describe $\operatorname{span}\{(1,2,1),(2,1,-1)\}$ in $\mathbb{R}^3$ geometrically and give an equation for it.`,
      answer: String.raw`The two vectors are not scalar multiples of one another, so their span is a plane through the origin. A normal vector $(n_1,n_2,n_3)$ must be orthogonal to both vectors:
$$
n_1+2n_2+n_3=0,\qquad 2n_1+n_2-n_3=0.
$$
Adding the equations gives $3n_1+3n_2=0$, so $n_2=-n_1$; then $n_1-2n_1+n_3=0$, so $n_3=n_1$. Taking $n_1=1$ gives the normal $(1,-1,1)$, so a candidate equation is $x-y+z=0$. Both vectors satisfy it: $1-2+1=0$ and $2-1-1=0$.

Conversely, a general combination is
$$
a(1,2,1)+b(2,1,-1)=(a+2b,\,2a+b,\,a-b),
$$
which satisfies $x-y+z=(a+2b)-(2a+b)+(a-b)=0$. Every point on the plane has this form with $a=(x+2z)/3$ and $b=(x-z)/3$; indeed $a+2b=(x+2z+2x-2z)/3=x$, and $2a+b=(2x+4z+x-z)/3=x+z$, which equals $y$ because $x-y+z=0$. Hence the span is exactly the plane $x-y+z=0$.`,
    },
    {
      prompt: String.raw`For which real numbers $t$ do the vectors $(1,0,t)$, $(0,1,1)$, and $(t,0,1)$ generate $\mathbb{R}^3$?`,
      answer: String.raw`Form the matrix with these vectors as columns:
$$
A=\begin{pmatrix}1&0&t\\0&1&0\\t&1&1\end{pmatrix}.
$$
Subtract $t$ times row 1 from row 3:
$$
\begin{pmatrix}1&0&t\\0&1&0\\0&1&1-t^2\end{pmatrix}.
$$
The pivots lie in positions $(1,1)$ and $(2,2)$, and a third pivot appears in column 3 exactly when $1-t^2\ne0$. Thus $\operatorname{rank}A=3$ if and only if $t\ne1$ and $t\ne-1$, and by the rank criterion the three vectors generate $\mathbb{R}^3$ exactly for $t\in\mathbb{R}\setminus\{1,-1\}$. When $t=1$ the first and third vectors are equal; when $t=-1$ the third is minus the first, so in both cases the rank is $2$ and they do not generate.`,
    },
    {
      prompt: String.raw`Consider the polynomials $1+x$, $1-x$, and $x^2$ in the space of polynomials of degree at most $2$. (a) Show that they span this space over $\mathbb{R}$. (b) Do they span the analogous space over $\mathbb{F}_2$?`,
      answer: String.raw`(a) A linear combination has the form
$$
a(1+x)+b(1-x)+cx^2=(a+b)+(a-b)x+cx^2.
$$
Given $p+qx+rx^2$, choose $a=(p+q)/2$, $b=(p-q)/2$, and $c=r$. Then $a+b=p$, $a-b=q$, so the polynomial is obtained. Since $2\ne0$ in $\mathbb{R}$, this works for every $p,q,r$, and the three polynomials span the space over $\mathbb{R}$.

(b) Over $\mathbb{F}_2$ we have $1-x=1+x$ because $-1=1$. A combination $a(1+x)+b(1+x)+cx^2$ has the form $(a+b)+(a+b)x+cx^2$, whose constant and $x$-coefficients are equal. The polynomial $1$ has constant coefficient $1$ and $x$-coefficient $0$, so it is not in the span. Hence they do not span over $\mathbb{F}_2$.`,
    },
    {
      prompt: String.raw`In $M_2(\mathbb{R})$, let
$$
U=\operatorname{span}\left\{\begin{pmatrix}1&0\\0&0\end{pmatrix},\ \begin{pmatrix}0&1\\1&0\end{pmatrix},\ \begin{pmatrix}0&0\\0&1\end{pmatrix}\right\}.
$$
Describe $U$ and decide whether $\begin{pmatrix}1&2\\3&4\end{pmatrix}$ lies in $U$.`,
      answer: String.raw`A general element of $U$ is
$$
a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+d\begin{pmatrix}0&0\\0&1\end{pmatrix}=\begin{pmatrix}a&b\\b&d\end{pmatrix},
$$
so $U$ is exactly the set of symmetric $2\times2$ matrices. A matrix $\begin{pmatrix}x&y\\z&w\end{pmatrix}$ is symmetric precisely when $y=z$, and then it equals $xE_{11}+y(E_{12}+E_{21})+wE_{22}$. The matrix $\begin{pmatrix}1&2\\3&4\end{pmatrix}$ is not symmetric because $2\ne3$, so it does not lie in $U$.`,
    },
    {
      prompt: String.raw`Let $S$ be a subset of $\mathbb{F}^n$. Prove that $S$ generates $\mathbb{F}^n$ if and only if every standard basis vector $\mathbf{e}_1,\dots,\mathbf{e}_n$ lies in $\operatorname{span}(S)$.`,
      answer: String.raw`Suppose first that $S$ generates $\mathbb{F}^n$, so $\operatorname{span}(S)=\mathbb{F}^n$. Each [[basis|standard basis]] vector $\mathbf{e}_i$ belongs to $\mathbb{F}^n$, hence to $\operatorname{span}(S)$.

Conversely, suppose $\mathbf{e}_1,\dots,\mathbf{e}_n\in\operatorname{span}(S)$. Let $(x_1,\dots,x_n)\in\mathbb{F}^n$. Then
$$
(x_1,\dots,x_n)=x_1\mathbf{e}_1+\cdots+x_n\mathbf{e}_n.
$$
Since $\operatorname{span}(S)$ is a subspace (as proved in the note), it is closed under addition and scalar multiplication, so this combination of vectors in $\operatorname{span}(S)$ again lies in $\operatorname{span}(S)$. Hence $\mathbb{F}^n\subseteq\operatorname{span}(S)$. The reverse inclusion $\operatorname{span}(S)\subseteq\mathbb{F}^n$ holds automatically because $S\subseteq\mathbb{F}^n$ and $\mathbb{F}^n$ is a subspace. Therefore $\operatorname{span}(S)=\mathbb{F}^n$, so $S$ generates $\mathbb{F}^n$.`,
    },
  ],
  takeaways: [
    String.raw`A linear combination uses finitely many vectors and scalars, and the empty combination is the zero vector by convention.`,
    String.raw`The span $\operatorname{span}(S)$ is the set of all finite linear combinations of elements of $S$; it is the smallest subspace containing $S$ and equals the intersection of all subspaces containing $S$.`,
    String.raw`Span is monotone ($S\subseteq T$ implies $\operatorname{span}(S)\subseteq\operatorname{span}(T)$) and idempotent ($\operatorname{span}(\operatorname{span}(S))=\operatorname{span}(S)$); adjoining [[vectors|vectors]] already in a span does not change it.`,
    String.raw`For [[vector-spaces-and-subspaces|subspaces]], $\operatorname{span}(S\cup T)=\operatorname{span}(S)+\operatorname{span}(T)$, and for the columns of a matrix $A$, $\operatorname{span}\{\text{columns}\}=\{A\mathbf{x}\}$.`,
    String.raw`A vector $\mathbf{b}$ lies in the span of the columns of $A$ exactly when $A\mathbf{x}=\mathbf{b}$ is consistent, and the columns of an $m\times n$ [[matrices|matrix]] $A$ generate $\mathbb{F}^m$ exactly when $\operatorname{rank}A=m$.`,
  ],
};
