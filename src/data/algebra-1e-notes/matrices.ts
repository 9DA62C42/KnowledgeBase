// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const matrices: Note = {
  slug: 'matrices',
  order: 4,
  stage: 1,
  title: 'Matrices',
  summary: String.raw`Define matrices and their special types, develop addition, scalar multiplication, multiplication, transpose, row reduction and inverses, and apply Gauss-Jordan elimination to linear systems. Compute rank, trace and matrix powers, and prove the main algebraic laws that make matrices the language of linear systems.`,
  keywords: [
    'matrix',
    'matrix multiplication',
    'transpose',
    'symmetric matrix',
    'skew-symmetric matrix',
    'invertible matrix',
    'matrix inverse',
    'elementary matrix',
    'elementary row operations',
    'gauss-jordan elimination',
    'reduced row echelon form',
    'rank',
    'trace',
    'matrix powers',
    'zero divisor',
    'block matrix',
  ],
  prerequisites: ['vectors'],
  seeAlso: ['linear-transformations', 'determinant', 'span-and-generating-systems'],
  sections: [
    {
      id: 'matrices-and-special-matrices',
      heading: 'Matrices and Special Matrices',
      blocks: [
        {
          kind: 'definition',
          title: 'Matrix',
          body: [
            String.raw`Let $\mathbb{F}$ be a field. An $m \times n$ matrix over $\mathbb{F}$ is a rectangular array of $mn$ elements of $\mathbb{F}$ arranged in $m$ rows and $n$ columns:
$$
A = \begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n}\\
a_{21} & a_{22} & \cdots & a_{2n}\\
\vdots & \vdots & \ddots & \vdots\\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix}, \qquad a_{ij} \in \mathbb{F}.
$$
The entry $a_{ij}$ sits in row $i$ and column $j$. The integers $m$ and $n$ are the dimensions of $A$; the set of all $m \times n$ matrices over $\mathbb{F}$ is denoted $M_{m \times n}(\mathbb{F})$, and $M_n(\mathbb{F})$ abbreviates $M_{n \times n}(\mathbb{F})$. The matrix is square when $m = n$. Two matrices are equal iff they have the same dimensions and equal corresponding entries.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The zero matrix $0$ (or $0_{m \times n}$) has every entry $0$, and the identity matrix $I_n$ has $1$ on the diagonal and $0$ elsewhere. A square matrix is diagonal if $a_{ij} = 0$ for $i \ne j$, scalar if it is a multiple $\lambda I_n$, upper triangular if $a_{ij} = 0$ for $i > j$, and lower triangular if $a_{ij} = 0$ for $i < j$. A $1 \times n$ matrix is a row vector and an $m \times 1$ matrix is a column vector.`,
        },
        {
          kind: 'definition',
          title: 'Transpose, symmetric and skew-symmetric',
          body: [
            String.raw`The transpose of an $m \times n$ matrix $A$ is the $n \times m$ matrix $A^T$ with $(A^T)_{ij} = a_{ji}$: rows become columns and columns become rows. A square matrix is symmetric if $A^T = A$, and skew-symmetric if $A^T = -A$. For a skew-symmetric matrix, $a_{ii} = -a_{ii}$ gives $2a_{ii} = 0$, so the diagonal vanishes when the characteristic is not $2$; in characteristic $2$, symmetry and skew-symmetry coincide.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`An elementary matrix is obtained from an identity matrix by a single elementary row operation, as used later to implement row reduction by matrix multiplication; for example, $\begin{pmatrix}0 & 1\\ 1 & 0\end{pmatrix}$ is elementary because it comes from swapping the rows of $I_2$.`,
        },
      ],
    },
    {
      id: 'addition-scalar-multiplication-transpose',
      heading: 'Addition, Scalar Multiplication and the Transpose',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Matrices of the same dimensions are added entrywise, and a matrix is multiplied by a scalar entrywise:
$$
(A+B)_{ij} = a_{ij} + b_{ij}, \qquad (cA)_{ij} = c\,a_{ij}.
$$
For example, if $A = \begin{pmatrix}2 & -1\\ 3 & 0\end{pmatrix}$ and $B = \begin{pmatrix}1 & 4\\ -2 & 5\end{pmatrix}$, then
$$
A+B = \begin{pmatrix}3 & 3\\ 1 & 5\end{pmatrix}, \qquad 2A - 3B = \begin{pmatrix}4 & -2\\ 6 & 0\end{pmatrix} - \begin{pmatrix}3 & 12\\ -6 & 15\end{pmatrix} = \begin{pmatrix}1 & -14\\ 12 & -15\end{pmatrix}.
$$
These operations satisfy the usual laws: addition is commutative and associative with identity $0$, $-A = (-1)A$, and $c(A+B) = cA+cB$, $(c+d)A = cA+dA$, $(cd)A = c(dA)$, $1A = A$. Each law is checked entry by entry from the field axioms.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`Transposition satisfies $(A^T)^T = A$, $(A+B)^T = A^T + B^T$ and $(cA)^T = cA^T$ directly from the definition. For products the order reverses, $(AB)^T = B^T A^T$, as proved after matrix multiplication is introduced.`,
        },
        {
          kind: 'example',
          title: 'Symmetric and skew-symmetric parts of a matrix',
          body: [
            String.raw`Write $A = \begin{pmatrix}2 & 5\\ -1 & 3\end{pmatrix}$ as the sum of a symmetric matrix and a skew-symmetric matrix.`,
          ],
          solution: [
            String.raw`Set $S = (A+A^T)/2$ and $K = (A-A^T)/2$. Since $A^T = \begin{pmatrix}2 & -1\\ 5 & 3\end{pmatrix}$,
$$
S = \frac{1}{2}\begin{pmatrix}4 & 4\\ 4 & 6\end{pmatrix} = \begin{pmatrix}2 & 2\\ 2 & 3\end{pmatrix}, \qquad K = \frac{1}{2}\begin{pmatrix}0 & 6\\ -6 & 0\end{pmatrix} = \begin{pmatrix}0 & 3\\ -3 & 0\end{pmatrix}.
$$
Then $S^T = S$, $K^T = -K$, and $S + K = A$. Over $\mathbb{R}$ (or any field with $2 \ne 0$) the decomposition is unique: if $A = S + K$ with $S^T = S$ and $K^T = -K$, transposing gives $A^T = S - K$, and adding or subtracting yields $S = (A+A^T)/2$ and $K = (A-A^T)/2$.`,
          ],
        },
      ],
    },
    {
      id: 'matrix-multiplication',
      heading: 'Matrix Multiplication',
      blocks: [
        {
          kind: 'definition',
          title: 'Matrix multiplication',
          body: [
            String.raw`Let $A$ be $m \times n$ and $B$ be $n \times p$. The product $AB$ is the $m \times p$ matrix with
$$
(AB)_{ij} = \sum_{k=1}^n a_{ik} b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj}.
$$
The product is defined only when the number of columns of $A$ equals the number of rows of $B$: $(m \times n)(n \times p) = m \times p$. The identity satisfies $I_m A = A = A I_n$ for every $m \times n$ matrix $A$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Algebraic properties of matrix multiplication',
          body: [
            String.raw`Whenever the products and sums below are defined,
$$
(AB)C = A(BC), \qquad A(B+C) = AB + AC, \qquad (A+B)C = AC + BC,
$$
and for every scalar $c$, $c(AB) = (cA)B = A(cB)$. Thus matrix multiplication is associative and distributes over addition on both sides, but in general it is not commutative.`,
          ],
          proof: [
            String.raw`Let $A$ be $m \times n$, $B$ be $n \times p$ and $C$ be $p \times q$. Using the definition twice,
$$
\bigl((AB)C\bigr)_{ij} = \sum_{k=1}^p (AB)_{ik} c_{kj} = \sum_{k=1}^p \left(\sum_{l=1}^n a_{il} b_{lk}\right) c_{kj} = \sum_{l=1}^n a_{il} \left(\sum_{k=1}^p b_{lk} c_{kj}\right) = \bigl(A(BC)\bigr)_{ij},
$$
by interchanging the finite sums and distributing. Hence $(AB)C = A(BC)$. For distributivity,
$$
\bigl(A(B+C)\bigr)_{ij} = \sum_{k=1}^n a_{ik}(b_{kj} + c_{kj}) = (AB)_{ij} + (AC)_{ij},
$$
and $(A+B)C = AC+BC$ is identical; the scalar rule follows by pulling $c$ out of each sum.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Transpose of a product',
          body: [
            String.raw`If $A$ is $m \times n$ and $B$ is $n \times p$, then $(AB)^T = B^T A^T$. Together with $(A^T)^T = A$, $(A+B)^T = A^T + B^T$ and $(cA)^T = cA^T$, this gives all the basic transpose laws.`,
          ],
          proof: [
            String.raw`Both sides are $p \times m$ matrices, and for all $i,j$,
$$
\bigl((AB)^T\bigr)_{ij} = (AB)_{ji} = \sum_{k=1}^n a_{jk} b_{ki} = \sum_{k=1}^n b_{ki} a_{jk} = \sum_{k=1}^n (B^T)_{ik}(A^T)_{kj} = (B^T A^T)_{ij},
$$
using commutativity in $\mathbb{F}$, so $(AB)^T = B^T A^T$. The other laws follow directly from $(A^T)_{ij} = a_{ji}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Order matters: the next example computes matrices $C,D$ with $CD \ne DC$. Moreover two nonzero matrices can multiply to zero, so matrices have zero divisors and cancellation fails: $AB = AC$ does not imply $B = C$ without invertibility of $A$.`,
        },
        {
          kind: 'example',
          title: 'Zero divisors and noncommutativity',
          body: [
            String.raw`Let $A = \begin{pmatrix}1 & 2\\ 2 & 4\end{pmatrix}$ and $B = \begin{pmatrix}2 & -6\\ -1 & 3\end{pmatrix}$. Compute $AB$ and $BA$. Also verify that $C$ and $D$ defined below do not commute.`,
          ],
          solution: [
            String.raw`Using the row-column rule,
$$
AB = \begin{pmatrix}1\cdot 2 + 2\cdot(-1) & 1\cdot(-6) + 2\cdot 3\\ 2\cdot 2 + 4\cdot(-1) & 2\cdot(-6) + 4\cdot 3\end{pmatrix} = \begin{pmatrix}0 & 0\\ 0 & 0\end{pmatrix},
$$
even though $A,B \ne 0$, while
$$
BA = \begin{pmatrix}2\cdot 1 + (-6)\cdot 2 & 2\cdot 2 + (-6)\cdot 4\\ (-1)\cdot 1 + 3\cdot 2 & (-1)\cdot 2 + 3\cdot 4\end{pmatrix} = \begin{pmatrix}-10 & -20\\ 5 & 10\end{pmatrix} \ne 0.
$$
Thus $AB = 0$ and $BA \ne 0$: $A$ and $B$ are noncommuting zero divisors, and $AB = A\cdot 0$ with $B \ne 0$ shows cancellation fails. For $C = \begin{pmatrix}1 & 1\\ 0 & 1\end{pmatrix}$ and $D = \begin{pmatrix}1 & 0\\ 1 & 1\end{pmatrix}$,
$$
CD = \begin{pmatrix}2 & 1\\ 1 & 1\end{pmatrix}, \qquad DC = \begin{pmatrix}1 & 1\\ 1 & 2\end{pmatrix},
$$
so $CD \ne DC$ and multiplication is not commutative.`,
          ],
        },
      ],
    },
    {
      id: 'linear-systems-and-gauss-jordan',
      heading: 'Linear Systems and Gauss-Jordan Elimination',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A system of $m$ linear equations in $n$ unknowns $x_1,\dots,x_n$ over $\mathbb{F}$,
$$
a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n = b_i \qquad (i = 1,\dots,m),
$$
is encoded by the coefficient matrix $A = (a_{ij})$, the column vector $\mathbf{x} = (x_1,\dots,x_n)^T$ and $\mathbf{b} = (b_1,\dots,b_m)^T$ as the single equation $A\mathbf{x} = \mathbf{b}$. The augmented matrix $(A \mid \mathbf{b})$ appends $\mathbf{b}$ as an extra column; the vertical bar only reminds us that the last column is the right-hand side.`,
        },
        {
          kind: 'definition',
          title: 'Elementary row operations, row echelon form and reduced row echelon form',
          body: [
            String.raw`An elementary row operation on a matrix is one of the following:
$$
\text{(1) swap rows } R_i \text{ and } R_j; \qquad \text{(2) replace } R_i \text{ by } cR_i \text{ with } c \ne 0; \qquad \text{(3) replace } R_i \text{ by } R_i + cR_j \text{ with } i \ne j.
$$
Two matrices are row equivalent if one is obtained from the other by a finite sequence of elementary row operations. Each operation is reversible, so row equivalence is an equivalence relation.`,
            String.raw`A matrix is in row echelon form (REF) if all zero rows lie at the bottom, the first nonzero entry (pivot) of each nonzero row lies strictly to the right of the pivot above it, and every entry below a pivot is zero. It is in reduced row echelon form (RREF) if in addition every pivot equals $1$ and is the only nonzero entry in its column. Every matrix is row equivalent to a unique RREF, so the number of pivots is an invariant called the rank. Uniqueness of RREF is justified as follows: row operations preserve every linear relation among the columns, so the pivot columns are exactly those columns that are not linear combinations of earlier columns; once the pivot columns are fixed, the entries of RREF are forced by the relations expressing all columns in terms of the pivot columns.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Gauss-Jordan elimination reduces a matrix to RREF: clear entries below each pivot to reach REF, then scale pivots to $1$ and clear entries above each pivot. Applying the same operations to an augmented matrix preserves the solution set and eliminates variables systematically.`,
        },
        {
          kind: 'example',
          title: 'Solving a 3 by 3 system',
          body: [
            String.raw`Use Gauss-Jordan elimination to solve
$$
\begin{aligned}
x + 2y + z &= 5,\\
2x + y - z &= 1,\\
x - y + 2z &= 4.
\end{aligned}
$$`,
          ],
          solution: [
            String.raw`Form the augmented matrix (the last column is the right-hand side):
$$
\left(\begin{array}{cccc}
1 & 2 & 1 & 5\\
2 & 1 & -1 & 1\\
1 & -1 & 2 & 4
\end{array}\right).
$$
Eliminate the entries below the pivot $1$ in the first column:
$$
R_2 \leftarrow R_2 - 2R_1: \quad
\left(\begin{array}{cccc}
1 & 2 & 1 & 5\\
0 & -3 & -3 & -9\\
1 & -1 & 2 & 4
\end{array}\right),
$$
$$
R_3 \leftarrow R_3 - R_1: \quad
\left(\begin{array}{cccc}
1 & 2 & 1 & 5\\
0 & -3 & -3 & -9\\
0 & -3 & 1 & -1
\end{array}\right).
$$
Scale the second row by $-1/3$ and clear the third row:
$$
R_2 \leftarrow -\frac{1}{3}R_2: \quad
\left(\begin{array}{cccc}
1 & 2 & 1 & 5\\
0 & 1 & 1 & 3\\
0 & -3 & 1 & -1
\end{array}\right),
\qquad
R_3 \leftarrow R_3 + 3R_2: \quad
\left(\begin{array}{cccc}
1 & 2 & 1 & 5\\
0 & 1 & 1 & 3\\
0 & 0 & 4 & 8
\end{array}\right).
$$
Now scale the third row and clear upward:
$$
R_3 \leftarrow \frac{1}{4}R_3: \quad
\left(\begin{array}{cccc}
1 & 2 & 1 & 5\\
0 & 1 & 1 & 3\\
0 & 0 & 1 & 2
\end{array}\right),
\qquad
R_2 \leftarrow R_2 - R_3: \quad
\left(\begin{array}{cccc}
1 & 2 & 1 & 5\\
0 & 1 & 0 & 1\\
0 & 0 & 1 & 2
\end{array}\right),
$$
and finally $R_1 \leftarrow R_1 - 2R_2 - R_3$ gives
$$
\left(\begin{array}{cccc}
1 & 0 & 0 & 1\\
0 & 1 & 0 & 1\\
0 & 0 & 1 & 2
\end{array}\right).
$$
The solution is $x = 1$, $y = 1$, $z = 2$. Check in the original equations: $1 + 2 + 2 = 5$, $2 + 1 - 2 = 1$, and $1 - 1 + 4 = 4$.`,
          ],
        },
      ],
    },
    {
      id: 'invertible-matrices-and-elementary-matrices',
      heading: 'Invertible Matrices and Elementary Matrices',
      blocks: [
        {
          kind: 'definition',
          title: 'Invertible matrix and inverse',
          body: [
            String.raw`A square $n \times n$ matrix $A$ is invertible (or nonsingular) if there is an $n \times n$ matrix $B$ such that $AB = BA = I_n$. Such a $B$ is unique: if $AB = BA = I_n$ and $AC = CA = I_n$, then $B = BI_n = B(AC) = (BA)C = I_n C = C$. We denote the unique inverse by $A^{-1}$. A square matrix with no inverse is called singular.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Properties of inverses',
          body: [
            String.raw`Let $A$ and $B$ be invertible $n \times n$ matrices and let $c \in \mathbb{F}$ with $c \ne 0$. Then:
$$
\begin{aligned}
&\text{(a)}\ A^{-1} \text{ is invertible and } (A^{-1})^{-1} = A,\\
&\text{(b)}\ AB \text{ is invertible and } (AB)^{-1} = B^{-1}A^{-1},\\
&\text{(c)}\ A^T \text{ is invertible and } (A^T)^{-1} = (A^{-1})^T,\\
&\text{(d)}\ cA \text{ is invertible and } (cA)^{-1} = c^{-1}A^{-1}.
\end{aligned}
$$`,
          ],
          proof: [
            String.raw`(a) Since $A A^{-1} = A^{-1} A = I_n$, the matrix $A$ is an inverse of $A^{-1}$, so $(A^{-1})^{-1} = A$ by uniqueness. (b) Compute
$$
(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = I_n, \qquad (B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = I_n,
$$
so $(AB)^{-1} = B^{-1}A^{-1}$. (c) By the transpose laws,
$$
(A^{-1})^T A^T = (AA^{-1})^T = I_n, \qquad A^T (A^{-1})^T = (A^{-1}A)^T = I_n,
$$
so $(A^T)^{-1} = (A^{-1})^T$. (d) Associativity and $cc^{-1} = 1$ give
$$
(cA)(c^{-1}A^{-1}) = (c^{-1}A^{-1})(cA) = (cc^{-1})AA^{-1} = I_n,
$$
hence $(cA)^{-1} = c^{-1}A^{-1}$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Inverse of a 2 by 2 matrix',
          body: [
            String.raw`Let $A = \begin{pmatrix}a & b\\ c & d\end{pmatrix}$ over a field $\mathbb{F}$. Then $A$ is invertible if and only if $ad - bc \ne 0$, in which case
$$
A^{-1} = \frac{1}{ad - bc}\begin{pmatrix}d & -b\\ -c & a\end{pmatrix}.
$$
The scalar $ad - bc$ is the [[determinant|determinant]] of $A$, developed fully in a later topic.`,
          ],
          proof: [
            String.raw`If $ad - bc \ne 0$, direct multiplication gives
$$
\begin{pmatrix}a & b\\ c & d\end{pmatrix}
\frac{1}{ad-bc}\begin{pmatrix}d & -b\\ -c & a\end{pmatrix}
= \frac{1}{ad-bc}\begin{pmatrix}ad-bc & 0\\ 0 & da-cb\end{pmatrix}
= \begin{pmatrix}1 & 0\\ 0 & 1\end{pmatrix},
$$
and the reverse product is identical. Conversely, suppose $ad - bc = 0$. If $(c,d) \ne (0,0)$, let $\mathbf{v} = (d,-c)^T \ne \mathbf{0}$; then $A\mathbf{v} = (ad-bc, cd-dc)^T = \mathbf{0}$. If $c = d = 0$ and $(a,b) \ne (0,0)$, take $\mathbf{v} = (b,-a)^T \ne \mathbf{0}$ and again $A\mathbf{v} = \mathbf{0}$. If $A = 0$ it is plainly not invertible. In every case $A$ sends a nonzero [[vectors|vector]] to $\mathbf{0}$, so $A$ cannot be invertible: $A^{-1}$ would give $\mathbf{v} = A^{-1}A\mathbf{v} = \mathbf{0}$.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Elementary matrix',
          body: [
            String.raw`An $n \times n$ elementary matrix is obtained from $I_n$ by one elementary row operation. Each elementary matrix is invertible: a swap is its own inverse, scaling a row by $c \ne 0$ inverts by scaling by $c^{-1}$, and adding $c$ times row $j$ to row $i$ inverts by subtracting it.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Elementary matrices, row reduction and inverses',
          body: [
            String.raw`Let $A$ be an $n \times n$ matrix. More generally, for any $m \times n$ matrix $B$:
$$
\begin{aligned}
&\text{(a)}\ \text{If } E \text{ is the } m \times m \text{ elementary matrix for a row operation, then } EB \text{ is the result of applying that operation to } B.\\
&\text{(b)}\ A \text{ is invertible if and only if its RREF is } I_n.\\
&\text{(c)}\ \text{If } A \text{ is invertible, then } A \text{ is a product of elementary matrices, and } [A \mid I_n] \text{ reduces to } [I_n \mid A^{-1}].
\end{aligned}
$$`,
          ],
          proof: [
            String.raw`(a) Row $i$ of $E$ records the operation: for instance, adding $c$ times row $j$ of $I_m$ to row $i$ puts $1$ in position $i$ and $c$ in position $j$, so row $i$ of $EB$ is $R_i + cR_j$, where $R_i,R_j$ are the rows of $B$, while all other rows stay unchanged. Swaps and scalings are immediate from the row-column rule.

(b) If $A$ is invertible and its RREF is $R = E_k\cdots E_1 A$, then $E = E_k\cdots E_1$ and $R = EA$ are invertible. An invertible matrix has no zero row, since a zero $i$-th row of $R$ would make row $i$ of $R R^{-1} = I_n$ zero. Hence the $n \times n$ RREF matrix $R$ has $n$ pivots, so $R = I_n$. Conversely, if $E_k\cdots E_1 A = I_n$, then $A = E_1^{-1}\cdots E_k^{-1}$ is a product of elementary matrices and is invertible.

(c) Left-multiplying $[A \mid I_n]$ by the elementary matrices gives $E_k\cdots E_1 [A \mid I_n] = [E_k\cdots E_1 A \mid E_k\cdots E_1]$. When the left block becomes $I_n$, the right block is $E_k\cdots E_1 = A^{-1}$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Finding an inverse by Gauss-Jordan elimination',
          body: [
            String.raw`Find the inverse of $B = \begin{pmatrix}1 & 1 & 0\\ 0 & 1 & 1\\ 1 & 0 & 1\end{pmatrix}$ by row reducing $[B \mid I_3]$, and verify the result.`,
          ],
          solution: [
            String.raw`Row reduce $[B \mid I_3]$:
$$
\left(\begin{array}{cccccc}
1 & 1 & 0 & 1 & 0 & 0\\
0 & 1 & 1 & 0 & 1 & 0\\
1 & 0 & 1 & 0 & 0 & 1
\end{array}\right).
$$
With $R_3 \leftarrow R_3 - R_1$ and then $R_3 \leftarrow R_3 + R_2$:
$$
\left(\begin{array}{cccccc}
1 & 1 & 0 & 1 & 0 & 0\\
0 & 1 & 1 & 0 & 1 & 0\\
0 & -1 & 1 & -1 & 0 & 1
\end{array}\right)
\to
\left(\begin{array}{cccccc}
1 & 1 & 0 & 1 & 0 & 0\\
0 & 1 & 1 & 0 & 1 & 0\\
0 & 0 & 2 & -1 & 1 & 1
\end{array}\right).
$$
Scale $R_3$ by $1/2$, then eliminate above the pivots:
$$
R_3 \leftarrow \frac{1}{2}R_3: \quad
\left(\begin{array}{cccccc}
1 & 1 & 0 & 1 & 0 & 0\\
0 & 1 & 1 & 0 & 1 & 0\\
0 & 0 & 1 & -1/2 & 1/2 & 1/2
\end{array}\right),
$$
$$
R_2 \leftarrow R_2 - R_3: \quad
\left(\begin{array}{cccccc}
1 & 1 & 0 & 1 & 0 & 0\\
0 & 1 & 0 & 1/2 & 1/2 & -1/2\\
0 & 0 & 1 & -1/2 & 1/2 & 1/2
\end{array}\right),
$$
$$
R_1 \leftarrow R_1 - R_2: \quad
\left(\begin{array}{cccccc}
1 & 0 & 0 & 1/2 & -1/2 & 1/2\\
0 & 1 & 0 & 1/2 & 1/2 & -1/2\\
0 & 0 & 1 & -1/2 & 1/2 & 1/2
\end{array}\right).
$$
Therefore
$$
B^{-1} = \frac{1}{2}\begin{pmatrix}1 & -1 & 1\\ 1 & 1 & -1\\ -1 & 1 & 1\end{pmatrix}.
$$
Check:
$$
BB^{-1} = \frac{1}{2}\begin{pmatrix}1 & 1 & 0\\ 0 & 1 & 1\\ 1 & 0 & 1\end{pmatrix}\begin{pmatrix}1 & -1 & 1\\ 1 & 1 & -1\\ -1 & 1 & 1\end{pmatrix} = \frac{1}{2}\begin{pmatrix}2 & 0 & 0\\ 0 & 2 & 0\\ 0 & 0 & 2\end{pmatrix} = I_3.
$$`,
          ],
        },
      ],
    },
    {
      id: 'rank-and-solvability',
      heading: 'Rank and the Solvability Criterion',
      blocks: [
        {
          kind: 'definition',
          title: 'Rank',
          body: [
            String.raw`The rank of a matrix $A$, written $\operatorname{rank} A$, is the number of pivots in any row echelon form of $A$, equivalently the number of nonzero rows in RREF. It is well defined because the RREF is unique (see the justification in the RREF definition), and $0 \le \operatorname{rank} A \le \min(m,n)$ for an $m \times n$ matrix.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Solutions of Ax = b',
          body: [
            String.raw`Let $A$ be an $m \times n$ matrix over a field $\mathbb{F}$ and $\mathbf{b} \in \mathbb{F}^m$.
$$
\begin{aligned}
&\text{(a)}\ \text{The system } A\mathbf{x} = \mathbf{b} \text{ is consistent} \iff \operatorname{rank} A = \operatorname{rank}(A \mid \mathbf{b}).\\
&\text{(b)}\ \text{If consistent and } \operatorname{rank} A = n, \text{ there is exactly one solution.}\\
&\text{(c)}\ \text{If consistent and } r = \operatorname{rank} A < n, \text{ there are } |\mathbb{F}|^{n-r} \text{ solutions; in particular, infinitely many when } \mathbb{F} \text{ is infinite.}
\end{aligned}
$$`,
          ],
          proof: [
            String.raw`Row reduce the augmented matrix to RREF. The pivot columns of $A$ and of $(A \mid \mathbf{b})$ are the same except possibly the last column. If the last column has a pivot, some row is $(0,\dots,0 \mid 1)$, giving $0 = 1$, so the system is inconsistent and $\operatorname{rank}(A \mid \mathbf{b}) = \operatorname{rank} A + 1$. Otherwise the ranks are equal and no contradiction occurs, so the system is consistent, proving (a).`,
            String.raw`Assume consistency and let $r = \operatorname{rank} A$. Each pivot column gives a basic variable determined by the remaining $n - r$ free variables, which correspond to non-pivot columns. If $r = n$ there are no free variables and the solution is unique. If $r < n$, each arbitrary choice of the $n - r$ free variables in $\mathbb{F}$ gives a distinct solution, and every solution arises this way, so there are $|\mathbb{F}|^{n-r}$ solutions: infinite over an infinite field.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`A homogeneous system $A\mathbf{x} = \mathbf{0}$ is always consistent, since $\mathbf{x} = \mathbf{0}$ solves it. It has only the zero solution iff $\operatorname{rank} A = n$, and a nonzero solution iff $\operatorname{rank} A < n$. In particular, if $m < n$, then $\operatorname{rank} A \le m < n$, so a homogeneous system with more unknowns than equations always has a nonzero solution.`,
        },
        {
          kind: 'example',
          title: 'Consistent with infinitely many solutions, and inconsistent',
          body: [
            String.raw`Analyse the systems
$$
\text{(a)}\quad
\begin{aligned}
x + y + z &= 2,\\
x + 2y + 3z &= 3,\\
2x + 3y + 4z &= 5,
\end{aligned}
\qquad
\text{(b)}\quad
\begin{aligned}
x + y + z &= 2,\\
x + 2y + 3z &= 3,\\
2x + 3y + 4z &= 6.
\end{aligned}
$$`,
          ],
          solution: [
            String.raw`For (a), row reduction gives
$$
\left(\begin{array}{cccc}
1 & 1 & 1 & 2\\
1 & 2 & 3 & 3\\
2 & 3 & 4 & 5
\end{array}\right)
\to
\left(\begin{array}{cccc}
1 & 1 & 1 & 2\\
0 & 1 & 2 & 1\\
0 & 0 & 0 & 0
\end{array}\right)
$$
using $R_2 - R_1$, $R_3 - 2R_1$ and $R_3 - R_2$. There are two pivots, so $\operatorname{rank} A = \operatorname{rank}(A \mid \mathbf{b}) = 2 < 3 = n$: the system is consistent with one free variable. Setting $z = t$ gives $y = 1 - 2t$ and $x = 1 + t$, so
$$
(x,y,z) = (1+t,\, 1-2t,\, t), \qquad t \in \mathbb{F}.
$$
For (b), the same operations end with row $(0,0,0 \mid 1)$, giving $0 = 1$; the system is inconsistent since $\operatorname{rank} A = 2$ but $\operatorname{rank}(A \mid \mathbf{b}) = 3$.`,
          ],
        },
      ],
    },
    {
      id: 'trace-and-cyclic-property',
      heading: 'The Trace and Its Cyclic Property',
      blocks: [
        {
          kind: 'definition',
          title: 'Trace',
          body: [
            String.raw`The trace of a square $n \times n$ matrix $A$ is the sum of its diagonal entries:
$$
\operatorname{tr}(A) = a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^n a_{ii} \in \mathbb{F}.
$$
The trace is linear: $\operatorname{tr}(A+B) = \operatorname{tr}(A) + \operatorname{tr}(B)$ and $\operatorname{tr}(cA) = c\operatorname{tr}(A)$. Also $\operatorname{tr}(I_n) = n \cdot 1$, which can be zero in characteristic $p$ when $p$ divides $n$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Trace of AB equals trace of BA',
          body: [
            String.raw`Let $A$ be an $m \times n$ matrix and $B$ an $n \times m$ matrix over a field $\mathbb{F}$. Then $AB$ is $m \times m$, $BA$ is $n \times n$, and
$$
\operatorname{tr}(AB) = \operatorname{tr}(BA).
$$
Consequently, for matrices $A,B,C$ of compatible sizes,
$$
\operatorname{tr}(ABC) = \operatorname{tr}(BCA) = \operatorname{tr}(CAB).
$$`,
          ],
          proof: [
            String.raw`By definition of matrix multiplication and trace,
$$
\operatorname{tr}(AB) = \sum_{i=1}^m (AB)_{ii} = \sum_{i=1}^m \sum_{k=1}^n a_{ik} b_{ki} = \sum_{k=1}^n \sum_{i=1}^m b_{ki} a_{ik} = \sum_{k=1}^n (BA)_{kk} = \operatorname{tr}(BA),
$$
reordering the finite double sum and using commutativity in $\mathbb{F}$. Applying the identity to $A$ and $BC$ gives $\operatorname{tr}(ABC) = \operatorname{tr}(A(BC)) = \operatorname{tr}((BC)A) = \operatorname{tr}(BCA)$, and applying it again gives $\operatorname{tr}(BCA) = \operatorname{tr}(CAB)$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Cyclic, not arbitrary, permutation',
          body: [
            String.raw`The trace is invariant under cyclic permutations, not arbitrary ones. For $A = \begin{pmatrix}0 & 1\\ 0 & 0\end{pmatrix}$, $B = \begin{pmatrix}0 & 0\\ 1 & 0\end{pmatrix}$ and $C = \begin{pmatrix}1 & 0\\ 0 & 0\end{pmatrix}$, $ABC = \begin{pmatrix}1 & 0\\ 0 & 0\end{pmatrix}$ has trace $1$, while $ACB = 0$ has trace $0$. Thus $\operatorname{tr}(ABC) \ne \operatorname{tr}(ACB)$ in general.`,
          ],
        },
        {
          kind: 'example',
          title: 'Checking tr(AB) = tr(BA) for rectangular matrices',
          body: [
            String.raw`Let $A = \begin{pmatrix}1 & 2 & 3\\ 4 & 5 & 6\end{pmatrix}$ and $B = \begin{pmatrix}7 & 8\\ 9 & 10\\ 11 & 12\end{pmatrix}$. Compute $AB$, $BA$ and verify that $\operatorname{tr}(AB) = \operatorname{tr}(BA)$.`,
          ],
          solution: [
            String.raw`First $AB$ is $2 \times 2$:
$$
AB = \begin{pmatrix}
1\cdot 7 + 2\cdot 9 + 3\cdot 11 & 1\cdot 8 + 2\cdot 10 + 3\cdot 12\\
4\cdot 7 + 5\cdot 9 + 6\cdot 11 & 4\cdot 8 + 5\cdot 10 + 6\cdot 12
\end{pmatrix}
= \begin{pmatrix}58 & 64\\ 139 & 154\end{pmatrix},
$$
so $\operatorname{tr}(AB) = 58 + 154 = 212$. Next $BA$ is $3 \times 3$:
$$
BA = \begin{pmatrix}
7\cdot 1 + 8\cdot 4 & 7\cdot 2 + 8\cdot 5 & 7\cdot 3 + 8\cdot 6\\
9\cdot 1 + 10\cdot 4 & 9\cdot 2 + 10\cdot 5 & 9\cdot 3 + 10\cdot 6\\
11\cdot 1 + 12\cdot 4 & 11\cdot 2 + 12\cdot 5 & 11\cdot 3 + 12\cdot 6
\end{pmatrix}
= \begin{pmatrix}
39 & 54 & 69\\
49 & 68 & 87\\
59 & 82 & 105
\end{pmatrix}.
$$
Its diagonal entries are $39, 68, 105$, whose sum is $39 + 68 + 105 = 212$. Hence $\operatorname{tr}(AB) = \operatorname{tr}(BA)$, as the theorem predicts, even though $AB$ and $BA$ have different dimensions.`,
          ],
        },
      ],
    },
    {
      id: 'matrix-powers-and-induction',
      heading: 'Matrix Powers and Induction',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`If $A$ is a square $n \times n$ matrix, its powers are defined recursively by
$$
A^0 = I_n, \qquad A^1 = A, \qquad A^{k+1} = A^k A \quad (k \ge 1).
$$
Associativity of multiplication ensures the definition is unambiguous, and powers of the same matrix commute: $A^r A^s = A^{r+s} = A^s A^r$ for all integers $r,s \ge 0$, by a short induction. For a diagonal matrix $D = \operatorname{diag}(d_1,\dots,d_n)$, induction gives $D^k = \operatorname{diag}(d_1^k,\dots,d_n^k)$ for every $k \ge 0$.`,
        },
        {
          kind: 'example',
          title: 'Powers of a 2 by 2 matrix by induction',
          body: [
            String.raw`Let $A = \begin{pmatrix}2 & 1\\ 0 & 1\end{pmatrix}$. Compute $A^2$ and $A^3$, guess a formula for $A^n$, and prove it by induction. Then evaluate $A^5$.`,
          ],
          solution: [
            String.raw`Direct computation gives
$$
A^2 = \begin{pmatrix}2 & 1\\ 0 & 1\end{pmatrix}\begin{pmatrix}2 & 1\\ 0 & 1\end{pmatrix} = \begin{pmatrix}4 & 3\\ 0 & 1\end{pmatrix}, \qquad
A^3 = A^2 A = \begin{pmatrix}4 & 3\\ 0 & 1\end{pmatrix}\begin{pmatrix}2 & 1\\ 0 & 1\end{pmatrix} = \begin{pmatrix}8 & 7\\ 0 & 1\end{pmatrix}.
$$
The pattern suggests
$$
A^n = \begin{pmatrix}2^n & 2^n - 1\\ 0 & 1\end{pmatrix} \qquad (n \ge 1).
$$
For $n = 1$ this reads $A = \begin{pmatrix}2 & 1\\ 0 & 1\end{pmatrix}$, which is true. Suppose the formula holds for some $n \ge 1$. Then
$$
A^{n+1} = A^n A = \begin{pmatrix}2^n & 2^n - 1\\ 0 & 1\end{pmatrix}\begin{pmatrix}2 & 1\\ 0 & 1\end{pmatrix}
= \begin{pmatrix}2^{n+1} & 2^n + (2^n - 1)\\ 0 & 1\end{pmatrix}
= \begin{pmatrix}2^{n+1} & 2^{n+1} - 1\\ 0 & 1\end{pmatrix}.
$$
This is the formula for $n+1$, so by induction it holds for every $n \ge 1$. In particular,
$$
A^5 = \begin{pmatrix}2^5 & 2^5 - 1\\ 0 & 1\end{pmatrix} = \begin{pmatrix}32 & 31\\ 0 & 1\end{pmatrix}.
$$`,
          ],
        },
      ],
    },
    {
      id: 'block-matrices-and-pitfalls',
      heading: 'Block Matrices and Common Pitfalls',
      blocks: [
        {
          kind: 'definition',
          title: 'Block (partitioned) matrix',
          body: [
            String.raw`A block (or partitioned) matrix has its rows and columns divided into consecutive groups, producing an array of smaller matrices, for example $M = \left(\begin{array}{cc} A & B \\ C & D\end{array}\right)$ with blocks of suitable sizes. Block multiplication works as usual when the column partition of the left factor matches the row partition of the right factor: the $(i,j)$-block of the product is $\sum_k L_{ik} R_{kj}$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Inverse of a block diagonal matrix',
          body: [
            String.raw`Let $M = \left(\begin{array}{cc} A & 0 \\ 0 & B\end{array}\right)$ be a block diagonal matrix with square blocks $A$ and $B$. Then $M$ is invertible if and only if both $A$ and $B$ are invertible, and in that case
$$
M^{-1} = \left(\begin{array}{cc} A^{-1} & 0 \\ 0 & B^{-1}\end{array}\right).
$$`,
          ],
          proof: [
            String.raw`Using block multiplication,
$$
\left(\begin{array}{cc} A & 0 \\ 0 & B\end{array}\right)
\left(\begin{array}{cc} A^{-1} & 0 \\ 0 & B^{-1}\end{array}\right)
= \left(\begin{array}{cc} I & 0 \\ 0 & I\end{array}\right) = I,
$$
and the reverse product is also $I$, so the displayed inverse works. Conversely, if $M^{-1} = \left(\begin{array}{cc} P & Q \\ R & S\end{array}\right)$ with compatible blocks, then $MM^{-1} = I$ gives $AP = I$ and $BS = I$, while $M^{-1}M = I$ gives $PA = I$ and $SB = I$; hence $A$ and $B$ are invertible.`,
          ],
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`Multiplication is not commutative: $(AB)^T = B^T A^T$ and $(AB)^{-1} = B^{-1}A^{-1}$ reverse the order.`,
            String.raw`Zero divisors exist: $AB = 0$ does not force $A = 0$ or $B = 0$, so cancellation without invertibility is invalid.`,
            String.raw`Only square matrices have inverses, and $A$ is invertible exactly when its RREF is $I_n$, equivalently when $\operatorname{rank} A = n$.`,
            String.raw`The trace is cyclic, not multiplicative: $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ but generally $\operatorname{tr}(AB) \ne \operatorname{tr}(A)\operatorname{tr}(B)$, and $\operatorname{tr}(I_n) = n \cdot 1$ can vanish in positive characteristic.`,
            String.raw`Row operations must be applied to the whole augmented matrix; consistency is $\operatorname{rank} A = \operatorname{rank}(A \mid \mathbf{b})$, and uniqueness requires $\operatorname{rank} A = n$.`,
          ],
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Let $A = \begin{pmatrix}2 & -1\\ 3 & 0\end{pmatrix}$ and $B = \begin{pmatrix}1 & 4\\ -2 & 5\end{pmatrix}$. Compute $A+B$, $2A-3B$, $AB$ and $BA$, and verify that $(AB)^T = B^T A^T$.`,
      answer: String.raw`Entrywise operations give
$$
A+B = \begin{pmatrix}3 & 3\\ 1 & 5\end{pmatrix}, \qquad 2A-3B = \begin{pmatrix}1 & -14\\ 12 & -15\end{pmatrix}.
$$
For the products,
$$
AB = \begin{pmatrix}2(1)+(-1)(-2) & 2(4)+(-1)5\\ 3(1)+0(-2) & 3(4)+0(5)\end{pmatrix} = \begin{pmatrix}4 & 3\\ 3 & 12\end{pmatrix},
$$
$$
BA = \begin{pmatrix}1(2)+4(3) & 1(-1)+4(0)\\ (-2)2+5(3) & (-2)(-1)+5(0)\end{pmatrix} = \begin{pmatrix}14 & -1\\ 11 & 2\end{pmatrix}.
$$
Thus $AB \ne BA$. Also $B^T = \begin{pmatrix}1 & -2\\ 4 & 5\end{pmatrix}$ and $A^T = \begin{pmatrix}2 & 3\\ -1 & 0\end{pmatrix}$, so
$$
B^T A^T = \begin{pmatrix}1(2)+(-2)(-1) & 1(3)+(-2)(0)\\ 4(2)+5(-1) & 4(3)+5(0)\end{pmatrix} = \begin{pmatrix}4 & 3\\ 3 & 12\end{pmatrix} = (AB)^T.$$`,
    },
    {
      prompt: String.raw`Solve the system by Gauss-Jordan elimination:
$$
\begin{aligned}
x + y + z &= 6,\\
2x - y + z &= 3,\\
x + 3y - 2z &= 1.
\end{aligned}
$$`,
      answer: String.raw`Form the augmented matrix and eliminate below the first pivot:
$$
\left(\begin{array}{cccc}
1 & 1 & 1 & 6\\
2 & -1 & 1 & 3\\
1 & 3 & -2 & 1
\end{array}\right)
\xrightarrow{R_2 - 2R_1,\; R_3 - R_1}
\left(\begin{array}{cccc}
1 & 1 & 1 & 6\\
0 & -3 & -1 & -9\\
0 & 2 & -3 & -5
\end{array}\right).
$$
Scale $R_2$ by $-1/3$, then replace $R_3$ by $R_3 - 2R_2$:
$$
\left(\begin{array}{cccc}
1 & 1 & 1 & 6\\
0 & 1 & 1/3 & 3\\
0 & 2 & -3 & -5
\end{array}\right)
\to
\left(\begin{array}{cccc}
1 & 1 & 1 & 6\\
0 & 1 & 1/3 & 3\\
0 & 0 & -11/3 & -11
\end{array}\right).
$$
Thus $-\frac{11}{3}z = -11$, so $z = 3$. Then $y + 1 = 3$ gives $y = 2$, and $x + 2 + 3 = 6$ gives $x = 1$. The solution is $(x,y,z) = (1,2,3)$; check: $1+2+3=6$, $2-2+3=3$, $1+6-6=1$.`,
    },
    {
      prompt: String.raw`Let $C = \begin{pmatrix}4 & 1\\ 7 & 2\end{pmatrix}$. Use the $2 \times 2$ inverse formula to find $C^{-1}$, verify $CC^{-1} = I_2$, and solve $C\mathbf{x} = (3,5)^T$.`,
      answer: String.raw`Here $ad - bc = 4\cdot 2 - 1\cdot 7 = 1 \ne 0$, so $C$ is invertible and
$$
C^{-1} = \frac{1}{1}\begin{pmatrix}2 & -1\\ -7 & 4\end{pmatrix} = \begin{pmatrix}2 & -1\\ -7 & 4\end{pmatrix}.
$$
Check:
$$
CC^{-1} = \begin{pmatrix}4 & 1\\ 7 & 2\end{pmatrix}\begin{pmatrix}2 & -1\\ -7 & 4\end{pmatrix} = \begin{pmatrix}8-7 & -4+4\\ 14-14 & -7+8\end{pmatrix} = \begin{pmatrix}1 & 0\\ 0 & 1\end{pmatrix}.
$$
Multiplying $C\mathbf{x} = (3,5)^T$ by $C^{-1}$ gives
$$
\mathbf{x} = C^{-1}\begin{pmatrix}3\\ 5\end{pmatrix} = \begin{pmatrix}2\cdot 3 - 1\cdot 5\\ -7\cdot 3 + 4\cdot 5\end{pmatrix} = \begin{pmatrix}1\\ -1\end{pmatrix}.
$$
Check: $4(1)+1(-1)=3$ and $7(1)+2(-1)=5$.`,
    },
    {
      prompt: String.raw`Prove that $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ for compatible rectangular matrices, and deduce $\operatorname{tr}(ABC) = \operatorname{tr}(BCA)$. Then compute $\operatorname{tr}(A^3)$ for $A = \begin{pmatrix}1 & 2\\ 3 & 4\end{pmatrix}$.`,
      answer: String.raw`Let $A$ be $m \times n$ and $B$ be $n \times m$. Then
$$
\operatorname{tr}(AB) = \sum_{i=1}^m (AB)_{ii} = \sum_{i=1}^m \sum_{k=1}^n a_{ik}b_{ki} = \sum_{k=1}^n \sum_{i=1}^m b_{ki}a_{ik} = \sum_{k=1}^n (BA)_{kk} = \operatorname{tr}(BA).
$$
For compatible $A,B,C$, applying this identity to $A$ and $BC$ gives
$$
\operatorname{tr}(ABC) = \operatorname{tr}\bigl(A(BC)\bigr) = \operatorname{tr}\bigl((BC)A\bigr) = \operatorname{tr}(BCA).
$$
Now for $A = \begin{pmatrix}1 & 2\\ 3 & 4\end{pmatrix}$,
$$
A^2 = \begin{pmatrix}1+6 & 2+8\\ 3+12 & 6+16\end{pmatrix} = \begin{pmatrix}7 & 10\\ 15 & 22\end{pmatrix},
$$
and
$$
A^3 = A^2 A = \begin{pmatrix}7(1)+10(3) & 7(2)+10(4)\\ 15(1)+22(3) & 15(2)+22(4)\end{pmatrix} = \begin{pmatrix}37 & 54\\ 81 & 118\end{pmatrix}.
$$
Hence $\operatorname{tr}(A^3) = 37 + 118 = 155$.`,
    },
    {
      prompt: String.raw`Over a field $\mathbb{F}$, for which values of $a\in\mathbb{F}$ does the system
$$
\begin{aligned}
x + y + z &= 1,\\
x + 2y + 3z &= 2,\\
2x + 3y + az &= 3
\end{aligned}
$$
have (i) a unique solution, (ii) infinitely many solutions, (iii) no solution? Give the solutions in parts (i) and (ii).`,
      answer: String.raw`Row reduce the augmented matrix:
$$
\left(\begin{array}{cccc}
1 & 1 & 1 & 1\\
1 & 2 & 3 & 2\\
2 & 3 & a & 3
\end{array}\right)
\to
\left(\begin{array}{cccc}
1 & 1 & 1 & 1\\
0 & 1 & 2 & 1\\
0 & 1 & a-2 & 1
\end{array}\right)
\to
\left(\begin{array}{cccc}
1 & 1 & 1 & 1\\
0 & 1 & 2 & 1\\
0 & 0 & a-4 & 0
\end{array}\right).
$$
(i) If $a \ne 4$, the third row gives $(a-4)z = 0$, so $z = 0$; then $y = 1$ and $x = 0$. The unique solution is $(0,1,0)$.

(ii) If $a = 4$, the third row vanishes, so $\operatorname{rank} A = \operatorname{rank}(A \mid \mathbf{b}) = 2 < 3$. Taking $z = t$ free gives $y = 1 - 2t$ and $x = 1 - y - z = t$, so
$$
(x,y,z) = (t,\, 1-2t,\, t), \qquad t \in \mathbb{F},
$$
giving infinitely many solutions when $\mathbb{F}$ is infinite (for example $\mathbb{R}$), and $|\mathbb{F}|$ solutions when $\mathbb{F}$ is a finite [[fields-and-finite-fields|field]].

(iii) No value of $a$ gives an inconsistent system: the last row is never $(0,0,0 \mid c)$ with $c \ne 0$.`,
    },
    {
      prompt: String.raw`Let $N = \begin{pmatrix}0 & 2 & 0\\ 0 & 0 & 2\\ 0 & 0 & 0\end{pmatrix}$. Compute $N^2$ and $N^3$, prove by induction that for $n \ge 2$
$$
(I+N)^n = I + nN + \binom{n}{2}N^2,
$$
and evaluate $(I+N)^5$.`,
      hint: String.raw`$I$ commutes with $N$, so the binomial expansion applies; note that $N^3 = 0$.`,
      answer: String.raw`Compute
$$
N^2 = \begin{pmatrix}0 & 0 & 4\\ 0 & 0 & 0\\ 0 & 0 & 0\end{pmatrix}, \qquad N^3 = N^2N = 0,
$$
so $N^k = 0$ for $k \ge 3$. Since $IN = NI = N$, the matrices $I$ and $N$ commute. For $n = 2$,
$$
(I+N)^2 = I + 2N + N^2 = \begin{pmatrix}1 & 4 & 4\\ 0 & 1 & 4\\ 0 & 0 & 1\end{pmatrix},
$$
which agrees with direct computation. Suppose the formula holds for some $n \ge 2$. Multiplying on the right by $I+N$ and using $N^3 = 0$,
$$
\begin{aligned}
(I+N)^{n+1} &= \left(I + nN + \binom{n}{2}N^2\right)(I+N)\\
&= I + (n+1)N + \left(\binom{n}{2} + n\right)N^2\\
&= I + (n+1)N + \binom{n+1}{2}N^2,
\end{aligned}
$$
since $\binom{n}{2} + n = \binom{n+1}{2}$. This completes the induction. For $n = 5$,
$$
(I+N)^5 = I + 5N + 10N^2 = \begin{pmatrix}1 & 10 & 40\\ 0 & 1 & 10\\ 0 & 0 & 1\end{pmatrix}.
$$`,
    },
  ],
  takeaways: [
    String.raw`Matrices of the same dimensions add and scale entrywise; multiplication uses the row-column rule, is associative and distributive, but is not commutative in general.`,
    String.raw`The transpose reverses products, $(AB)^T = B^T A^T$, while a square matrix is symmetric if $A^T = A$ and skew-symmetric if $A^T = -A$.`,
    String.raw`Gauss-Jordan elimination reduces augmented matrices to RREF without changing solutions, and row reducing $[A \mid I_n]$ to $[I_n \mid A^{-1}]$ computes an inverse.`,
    String.raw`A matrix $A$ is invertible iff its RREF is $I_n$; then $(AB)^{-1} = B^{-1}A^{-1}$, $(A^T)^{-1} = (A^{-1})^T$, and a $2 \times 2$ matrix is invertible exactly when $ad - bc \ne 0$.`,
    String.raw`For $A\mathbf{x} = \mathbf{b}$, consistency is equivalent to $\operatorname{rank} A = \operatorname{rank}(A \mid \mathbf{b})$; when consistent, the solution is unique iff $\operatorname{rank} A = n$ and otherwise has $|\mathbb{F}|^{n-\operatorname{rank} A}$ solutions.`,
    String.raw`The trace is linear and cyclic, and matrix powers are computed recursively, often by induction; powers of a block diagonal matrix are computed blockwise.`,
  ],
};
