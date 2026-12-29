// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const determinant: Note = {
  slug: 'determinant',
  order: 13,
  stage: 3,
  title: 'Determinant',
  summary:
    'The determinant is an alternating multilinear function of the columns of a square matrix that measures signed volume scaling and detects invertibility. This note develops its definition, computation by cofactors and row operations, multiplicativity, the adjugate and Cramer\'s rule.',
  keywords: [
    'determinant',
    'multilinear function',
    'alternating function',
    'leibniz formula',
    'cofactor',
    'minor',
    'cofactor expansion',
    'laplace expansion',
    'adjugate',
    'classical adjoint',
    'cramer\'s rule',
    'elementary row operations',
    'triangular matrix',
    'invertibility',
    'volume scaling',
    'sarrus rule',
  ],
  prerequisites: ['coordinate-and-matrix-representation', 'matrices'],
  seeAlso: ['diagonalization-and-minimal-polynomial', 'linear-transformations', 'polynomials'],
  sections: [
    {
      id: 'motivation-area-and-invertibility',
      heading: 'Motivation: Area Scaling and Invertibility',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`For a $2 \times 2$ matrix $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, the number $ad-bc$ decides whether $A$ is invertible: when $ad-bc \ne 0$, the system $Ax=y$ has the unique solution
$$
x=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}y,
$$
while $ad-bc=0$ makes the columns of $A$ proportional, so the map collapses the plane. Geometrically, the columns $(a,c)$ and $(b,d)$ span a parallelogram whose signed area is $ad-bc$. Thus $ad-bc$ measures area scaling and detects loss of information. In $\mathbb{R}^3$ the analogue is the signed volume of the parallelepiped spanned by the three columns, and in $\mathbb{R}^n$ it is the signed $n$-dimensional volume scaling factor. The determinant extends these ideas to every field.`,
        },
        {
          kind: 'example',
          title: String.raw`A $2 \times 2$ determinant, area and a linear system`,
          body: [
            String.raw`Let $A=\begin{pmatrix}3&1\\2&4\end{pmatrix}$. Compute $\det(A)$, interpret its absolute value as an area, find $A^{-1}$, and solve $Ax=(1,0)^T$.`,
          ],
          solution: [
            String.raw`We have
$$
\det(A)=3\cdot 4-1\cdot 2=12-2=10.
$$
The columns $(3,2)$ and $(1,4)$ span a parallelogram, and the image of the unit square under $x \mapsto Ax$ is exactly that parallelogram, whose area is $|\det(A)|=10$. Since $\det(A) \ne 0$, the matrix is invertible:
$$
A^{-1}=\frac{1}{10}\begin{pmatrix}4&-1\\-2&3\end{pmatrix}.
$$
Therefore
$$
x=A^{-1}\begin{pmatrix}1\\0\end{pmatrix}=\frac{1}{10}\begin{pmatrix}4\\-2\end{pmatrix}=\begin{pmatrix}2/5\\-1/5\end{pmatrix}.
$$
Checking directly: $A x=(3\cdot 2/5+1\cdot(-1/5),\; 2\cdot 2/5+4\cdot(-1/5))=(6/5-1/5,\;4/5-4/5)=(1,0)$.`,
          ],
        },
      ],
    },
    {
      id: 'multilinear-and-alternating-functions',
      heading: 'Multilinear and Alternating Functions',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A determinant takes an ordered list of $n$ column vectors in $\mathbb{F}^n$ and returns a scalar. The two defining symmetries are linearity in each column separately and vanishing when two columns coincide.`,
        },
        {
          kind: 'definition',
          title: 'Multilinear function',
          body: [
            String.raw`Let $n \ge 1$ and let $\mathbb{F}$ be a field. A function $F: (\mathbb{F}^n)^n \to \mathbb{F}$, written $F(v_1,\dots,v_n)$, is multilinear if for each position $j$ and for all vectors $u,v \in \mathbb{F}^n$ and all $c \in \mathbb{F}$,
$$
F(\dots,cu+v,\dots)=c\,F(\dots,u,\dots)+F(\dots,v,\dots),
$$
where the fixed vectors are kept in the other positions. In other words, $F$ is additive and homogeneous in every column separately.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Alternating function',
          body: [
            String.raw`A function $F: (\mathbb{F}^n)^n \to \mathbb{F}$ is alternating if
$$
F(v_1,\dots,v_n)=0
$$
whenever $v_i=v_j$ for some indices $i \ne j$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Consequences of alternating multilinearity',
          body: [
            String.raw`Let $F: (\mathbb{F}^n)^n \to \mathbb{F}$ be alternating and multilinear. Then:
(a) $F(v_1,\dots,v_n)=0$ whenever the vectors $v_1,\dots,v_n$ are linearly dependent.
(b) If one argument is $\mathbf{0}$, then $F(v_1,\dots,v_n)=0$.
(c) Swapping two arguments multiplies the value by $-1$:
$$
F(\dots,v_i,\dots,v_j,\dots)=-F(\dots,v_j,\dots,v_i,\dots).
$$
(d) Adding a scalar multiple of one argument to another leaves the value unchanged:
$$
F(\dots,v_i+c v_j,\dots,v_j,\dots)=F(\dots,v_i,\dots,v_j,\dots).
$$`,
          ],
          proof: [
            String.raw`(a) If the vectors are linearly dependent, some vector is a linear combination of the others; after relabeling, $v_j=\sum_{i \ne j} c_i v_i$. Expanding position $j$ by multilinearity expresses $F$ as a sum of terms in each of which position $j$ repeats one of the other arguments. Each term vanishes by alternation, so $F=0$.`,
            String.raw`(b) Write $\mathbf{0}=0\cdot e_1$, where $e_1$ is any fixed nonzero vector. Homogeneity in that position gives $F(\dots,0\cdot e_1,\dots)=0\,F(\dots,e_1,\dots)=0$.`,
            String.raw`(c) Put $u$ in position $i$ and $v$ in position $j$, and consider the same expression with $u+v$ in both positions. Since the two positions are equal, alternation gives
$$
0=F(\dots,u+v,\dots,u+v,\dots).
$$
Expanding by multilinearity in both positions yields
$$
0=F(\dots,u,\dots,u,\dots)+F(\dots,u,\dots,v,\dots)+F(\dots,v,\dots,u,\dots)+F(\dots,v,\dots,v,\dots).
$$
The first and last terms vanish by alternation, so the two middle terms are negatives of each other, which is the swap rule.`,
            String.raw`(d) Expanding position $i$ by multilinearity gives
$$
F(\dots,v_i+cv_j,\dots,v_j,\dots)=F(\dots,v_i,\dots,v_j,\dots)+c\,F(\dots,v_j,\dots,v_j,\dots).
$$
The second term vanishes because two arguments are equal, proving the claim.`,
          ],
        },
      ],
    },
    {
      id: 'definition-and-leibniz-formula',
      heading: 'Definition and the Leibniz Formula',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Among all alternating multilinear functions there is a single one that takes the value $1$ on the identity matrix. That function is the determinant.`,
        },
        {
          kind: 'definition',
          title: 'Determinant',
          body: [
            String.raw`For $n \ge 1$, the determinant is the unique alternating multilinear function
$$
\det: (\mathbb{F}^n)^n \to \mathbb{F}
$$
such that $\det(I_n)=1$, where the columns of $I_n$ are the standard basis vectors $e_1,\dots,e_n$. For a matrix $A=(a_{ij})$ with columns $v_1,\dots,v_n$, we write $\det(A)=\det(v_1,\dots,v_n)$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Existence, uniqueness and the Leibniz formula',
          body: [
            String.raw`For every $n \ge 1$ the determinant exists and is unique. Explicitly, if $A=(a_{ij})$ and $S_n$ is the symmetric group on $n$ letters, then
$$
\det(A)=\sum_{\sigma \in S_n}\operatorname{sgn}(\sigma)\,a_{\sigma(1),1}a_{\sigma(2),2}\cdots a_{\sigma(n),n},
$$
where $\operatorname{sgn}(\sigma)$ is $+1$ for an even permutation and $-1$ for an odd permutation. Moreover, for any alternating multilinear function $F: (\mathbb{F}^n)^n \to \mathbb{F}$ and any matrix $A$,
$$
F(A)=F(I_n)\det(A).
$$`,
          ],
          proof: [
            String.raw`Let $F$ be alternating multilinear with columns $v_j=\sum_{i=1}^n a_{ij}e_i$. Expanding one column at a time by multilinearity gives
$$
F(v_1,\dots,v_n)=\sum_{i_1,\dots,i_n} a_{i_1,1}\cdots a_{i_n,n}\,F(e_{i_1},\dots,e_{i_n}).
$$
A term vanishes if two indices coincide, because then two arguments of $F$ are equal. The surviving tuples are exactly the permutations $(i_1,\dots,i_n)=(\sigma(1),\dots,\sigma(n))$. Since each transposition of arguments changes the sign and every permutation is a product of transpositions,
$$
F(e_{\sigma(1)},\dots,e_{\sigma(n)})=\operatorname{sgn}(\sigma)\,F(e_1,\dots,e_n).
$$
Hence $F(A)=F(I_n)D(A)$, where $D(A)=\sum_{\sigma \in S_n}\operatorname{sgn}(\sigma)\prod_{j=1}^n a_{\sigma(j),j}$.`,
            String.raw`It remains to check that $D$ itself is alternating, multilinear and satisfies $D(I_n)=1$. Each summand contains exactly one entry from every column, so $D$ is multilinear. If columns $p$ and $q$ of $A$ are equal, say with entries $b_i$, pair each permutation $\sigma$ with $\sigma'$ obtained by swapping the images of $p$ and $q$. Then $\operatorname{sgn}(\sigma')=-\operatorname{sgn}(\sigma)$, while the products for $\sigma$ and $\sigma'$ are both $\prod_{j \ne p,q} a_{\sigma(j),j}\,b_{\sigma(p)}b_{\sigma(q)}$, so the paired terms cancel and $D(A)=0$. Thus $D$ is alternating. For $A=I_n$, only $\sigma=\operatorname{id}$ contributes a nonzero product, so $D(I_n)=1$. Therefore $D$ is an alternating multilinear function with $D(I_n)=1$, and the identity $F(A)=F(I_n)D(A)$ shows that $F=D$ whenever $F(I_n)=1$. This proves existence and uniqueness.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For $n=2$, the two permutations give the familiar formula
$$
\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc.
$$
For $n=3$, the six permutations give
$$
\det\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}=aei+bfg+cdh-ceg-bdi-afh.
$$
The rule of Sarrus is a memory aid for this $3 \times 3$ formula: copy the first two columns to the right, add the products along the three down-right diagonals, and subtract the products along the three up-right diagonals. It does not generalize to larger matrices: for $4 \times 4$ matrices there are $24$ permutation terms rather than eight diagonal products.`,
        },
        {
          kind: 'example',
          title: String.raw`A $3 \times 3$ determinant by Sarrus and by row operations`,
          body: [
            String.raw`Compute the determinant of
$$
A=\begin{pmatrix}1&2&0\\-1&3&1\\2&0&1\end{pmatrix}
$$
using (a) the rule of Sarrus and (b) row operations.`,
          ],
          solution: [
            String.raw`(a) Here $a=1$, $b=2$, $c=0$, $d=-1$, $e=3$, $f=1$, $g=2$, $h=0$, $i=1$. Thus
$$
\det(A)=aei+bfg+cdh-ceg-bdi-afh=3+4+0-0-(-2)-0=9.
$$`,
            String.raw`(b) Add row $1$ to row $2$ and subtract twice row $1$ from row $3$. Adding a multiple of one row to another leaves the determinant unchanged, so
$$
\det(A)=\det\begin{pmatrix}1&2&0\\0&5&1\\0&-4&1\end{pmatrix}.
$$
The first column now has a single nonzero entry, so expanding along it gives
$$
\det(A)=1\cdot\det\begin{pmatrix}5&1\\-4&1\end{pmatrix}=5\cdot 1-1\cdot(-4)=9.
$$
Both methods agree.`,
          ],
        },
      ],
    },
    {
      id: 'multiplicativity-and-basis-independence',
      heading: 'Multiplicativity and Basis Independence',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`The determinant interacts cleanly with matrix multiplication, and because [[coordinate-and-matrix-representation|change of basis]] is conjugation by an invertible matrix, it is also independent of the basis chosen to represent a linear operator.`,
        },
        {
          kind: 'theorem',
          title: 'Multiplicativity of the determinant',
          body: [
            String.raw`For $A,B \in M_n(\mathbb{F})$,
$$
\det(AB)=\det(A)\det(B).
$$`,
          ],
          proof: [
            String.raw`Fix $A$ and define $F: (\mathbb{F}^n)^n \to \mathbb{F}$ by
$$
F(v_1,\dots,v_n)=\det(Av_1,\dots,Av_n).
$$
Each vector $Av_j$ depends linearly on $v_j$, so $F$ is multilinear. If $v_i=v_j$, then $Av_i=Av_j$, so $F(v_1,\dots,v_n)=0$ because $\det$ is alternating; hence $F$ is alternating. Applying the identity $F(B)=F(I_n)\det(B)$ to the matrix $B$ whose columns are $v_1,\dots,v_n$ gives
$$
\det(AB)=F(B)=F(I_n)\det(B)=\det(Ae_1,\dots,Ae_n)\det(B)=\det(A)\det(B).
$$`,
          ],
        },
        {
          kind: 'definition',
          title: 'Determinant of a linear operator',
          body: [
            String.raw`Let $V$ be a finite-dimensional vector space over $\mathbb{F}$ and let $T: V \to V$ be linear. For any ordered basis $\mathcal{B}$ of $V$, define $\det(T)=\det([T]_{\mathcal{B}})$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'The determinant of an operator is well defined and scales volume',
          body: [
            String.raw`The scalar $\det(T)$ does not depend on the choice of the ordered basis $\mathcal{B}$. Moreover, if $\mathcal{B}$ and $\mathcal{C}$ are [[basis|ordered bases]] of $V$ and $P=P_{\mathcal{C}\leftarrow\mathcal{B}}$, then
$$
\det(PAP^{-1})=\det(A)
$$
for every $A \in M_n(\mathbb{F})$.`,
          ],
          proof: [
            String.raw`Let $T: V \to V$ be linear and let $\mathcal{B},\mathcal{C}$ be ordered bases, with change-of-basis matrix $P=P_{\mathcal{C}\leftarrow\mathcal{B}}$. The change-of-basis formula gives $[T]_{\mathcal{C}}=P[T]_{\mathcal{B}}P^{-1}$. Using multiplicativity,
$$
\det([T]_{\mathcal{C}})=\det(P)\det([T]_{\mathcal{B}})\det(P^{-1}).
$$
Since $PP^{-1}=I_n$, multiplicativity gives $\det(P)\det(P^{-1})=1$, so both factors are nonzero and $\det(P^{-1})=1/\det(P)$. Hence $\det([T]_{\mathcal{C}})=\det([T]_{\mathcal{B}})$, proving well-definedness. The displayed similarity formula follows by the same computation applied to $A$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`In $\mathbb{R}^2$ and $\mathbb{R}^3$, the absolute value $|\det(A)|$ is the factor by which $A$ scales areas and volumes: the unit square or cube maps to the parallelogram or parallelepiped spanned by the columns. The sign records orientation, with $\det(A)<0$ reversing orientation, and $\det(A)=0$ exactly when the columns are [[linear-dependence-and-independence|linearly dependent]], so the image has smaller dimension.`,
        },
      ],
    },
    {
      id: 'cofactor-expansion',
      heading: 'Cofactor Expansion',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Cofactor expansion reduces an $n \times n$ determinant to determinants of smaller matrices. It is especially efficient when a row or column contains many zeros.`,
        },
        {
          kind: 'definition',
          title: 'Submatrices, minors and cofactors',
          body: [
            String.raw`Let $A=(a_{ij}) \in M_n(\mathbb{F})$ with $n \ge 2$. For $1 \le i,j \le n$, let $A_{ij}$ be the $(n-1) \times (n-1)$ matrix obtained from $A$ by deleting row $i$ and column $j$. The determinant $\det(A_{ij})$ is the $(i,j)$-minor of $A$, and
$$
C_{ij}=(-1)^{i+j}\det(A_{ij})
$$
is the $(i,j)$-cofactor of $A$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Cofactor (Laplace) expansion',
          body: [
            String.raw`For every fixed row $i$ and every fixed column $j$,
$$
\det(A)=\sum_{j=1}^n a_{ij}C_{ij}
\qquad \text{and} \qquad
\det(A)=\sum_{i=1}^n a_{ij}C_{ij}.
$$
That is, the determinant equals the sum of the entries of any row (or any column) multiplied by their cofactors.`,
          ],
          proof: [
            String.raw`Use the Leibniz formula in the column form $\det(A)=\sum_{\sigma \in S_n}\operatorname{sgn}(\sigma)\prod_{k=1}^n a_{\sigma(k),k}$. Fix a column $j$ and group the permutations according to the row $i=\sigma(j)$ selected from that column. Deleting $j$ from the domain and $i$ from the codomain leaves a permutation $\tau$ of the remaining $n-1$ indices, and the sign factors as $\operatorname{sgn}(\sigma)=(-1)^{i+j}\operatorname{sgn}(\tau)$: moving column $j$ to the last position and row $i$ to the last position requires $(n-j)+(n-i)$ transpositions, and $(n-j)+(n-i)$ has the same parity as $i+j$. The product factors as
$$
a_{ij}\prod_{k \ne j} a_{\sigma(k),k},
$$
and the remaining factor is precisely a Leibniz term for the minor $\det(A_{ij})$ indexed by $\tau$. Summing over $i$ gives
$$
\det(A)=\sum_{i=1}^n a_{ij}(-1)^{i+j}\sum_{\tau}\operatorname{sgn}(\tau)\prod_{k \ne j} a_{\sigma(k),k}=\sum_{i=1}^n a_{ij}C_{ij}.
$$
This proves expansion along any column. Row expansion follows from $\det(A^T)=\det(A)$, since transposing interchanges rows and columns and sends $C_{ij}(A^T)$ to $C_{ji}(A)$. To verify $\det(A^T)=\det(A)$ directly from the Leibniz formula, note that
$$
\det(A^T)=\sum_{\sigma \in S_n}\operatorname{sgn}(\sigma)\prod_{j=1}^n a_{j,\sigma(j)}.
$$
Setting $\tau=\sigma^{-1}$ and using $\operatorname{sgn}(\tau)=\operatorname{sgn}(\sigma)$ turns the right-hand side into $\sum_{\tau \in S_n}\operatorname{sgn}(\tau)\prod_{i=1}^n a_{\tau(i),i}=\det(A)$.`,
          ],
        },
        {
          kind: 'example',
          title: String.raw`Cofactor expansion of a $3 \times 3$ determinant`,
          body: [
            String.raw`Compute
$$
\det\begin{pmatrix}2&0&1\\-1&3&2\\1&1&0\end{pmatrix}
$$
by cofactor expansion along the first row.`,
          ],
          solution: [
            String.raw`The cofactors along the first row are
$$
C_{11}=(-1)^{2}\det\begin{pmatrix}3&2\\1&0\end{pmatrix}=3\cdot 0-2\cdot 1=-2,
$$
$$
C_{12}=(-1)^{3}\det\begin{pmatrix}-1&2\\1&0\end{pmatrix}=-\bigl((-1)\cdot 0-2\cdot 1\bigr)=2,
$$
$$
C_{13}=(-1)^{4}\det\begin{pmatrix}-1&3\\1&1\end{pmatrix}=(-1)\cdot 1-3\cdot 1=-4.
$$
Therefore
$$
\det(A)=2\cdot(-2)+0\cdot 2+1\cdot(-4)=-4-4=-8.
$$
As a check, expand along the third column. Its cofactors are $C_{13}=-4$ as above,
$$
C_{23}=-\det\begin{pmatrix}2&0\\1&1\end{pmatrix}=-(2\cdot 1-0\cdot 1)=-2, \qquad C_{33}=\det\begin{pmatrix}2&0\\-1&3\end{pmatrix}=6.
$$
Thus the determinant is also $1\cdot(-4)+2\cdot(-2)+0\cdot 6=-8$, and the Sarrus formula gives the same value $0+0-1-3-0-4=-8$.`,
          ],
        },
      ],
    },
    {
      id: 'row-operations-and-invertibility',
      heading: 'Row Operations and Invertibility',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Elementary row operations transform a matrix into triangular form while changing the determinant in a controlled way. This yields both a practical algorithm and the criterion for invertibility.`,
        },
        {
          kind: 'theorem',
          title: 'Effect of elementary row operations and triangular matrices',
          body: [
            String.raw`Let $A \in M_n(\mathbb{F})$. Then:
(a) swapping two rows (or two columns) multiplies $\det(A)$ by $-1$;
(b) multiplying a row (or a column) by $c \in \mathbb{F}$ multiplies $\det(A)$ by $c$;
(c) adding a scalar multiple of one row to another row (or of one column to another column) leaves $\det(A)$ unchanged.
Moreover, if $A$ is upper or lower triangular or diagonal, then
$$
\det(A)=a_{11}a_{22}\cdots a_{nn}.
$$`,
          ],
          proof: [
            String.raw`For columns, (a) is the swap rule for alternating functions, (b) is homogeneity in one column, and (c) is the column-addition property proved earlier. The identity $\det(A^T)=\det(A)$ transfers all three statements to rows. For an upper triangular matrix, in the Leibniz formula a product $\prod_{j=1}^n a_{\sigma(j),j}$ can be nonzero only if $\sigma(j) \le j$ for every $j$, because entries below the diagonal vanish. The only permutation of $\{1,\dots,n\}$ satisfying $\sigma(j) \le j$ for all $j$ is the identity, so $\det(A)=a_{11}\cdots a_{nn}$. The lower triangular case is analogous, using $\sigma(j) \ge j$, and diagonal matrices are both upper and lower triangular.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'The determinant detects invertibility',
          body: [
            String.raw`For $A \in M_n(\mathbb{F})$,
$$
\det(A) \ne 0 \iff A \text{ is invertible}.
$$`,
          ],
          proof: [
            String.raw`Reduce $A$ by elementary row operations to its reduced row echelon form $R$. Each row operation multiplies the determinant by a nonzero scalar: a swap contributes $-1$, scaling a row by $c \ne 0$ contributes $c$, and adding a multiple of a row to another contributes $1$. Hence $\det(A)=\lambda\det(R)$ for some nonzero $\lambda \in \mathbb{F}$. The matrix $R$ is upper triangular, with diagonal entries equal to $0$ or $1$. If $A$ is invertible, then $R=I_n$, so $\det(R)=1$ and $\det(A)=\lambda \ne 0$. If $A$ is not invertible, then $R$ has at least one zero row, so at least one diagonal entry is $0$ and $\det(R)=0$, whence $\det(A)=0$.`,
          ],
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`$\det(A^T)=\det(A)$ for every square matrix $A$.`,
            String.raw`$\det(cA)=c^n\det(A)$ for $A \in M_n(\mathbb{F})$ and $c \in \mathbb{F}$.`,
            String.raw`$\det(AB)=\det(A)\det(B)$ and $\det(I_n)=1$.`,
            String.raw`If $A$ is invertible, then $\det(A^{-1})=1/\det(A)$; if $A$ is singular, then $\det(A)=0$.`,
          ],
        },
        {
          kind: 'example',
          title: 'A parameter-dependent matrix and a rank-deficient case',
          body: [
            String.raw`For $a \in \mathbb{F}$, let
$$
A(a)=\begin{pmatrix}a&1&1\\1&a&1\\1&1&a\end{pmatrix}.
$$
Compute $\det(A(a))$ and determine for which $a$ the matrix is singular. Describe the rank of $A(a)$ at those values of $a$ over $\mathbb{R}$.`,
          ],
          solution: [
            String.raw`Expand along the first row:
$$
\det(A(a))=a\det\begin{pmatrix}a&1\\1&a\end{pmatrix}-1\det\begin{pmatrix}1&1\\1&a\end{pmatrix}+1\det\begin{pmatrix}1&a\\1&1\end{pmatrix}.
$$
Each $2 \times 2$ determinant is computed directly:
$$
\det(A(a))=a(a^2-1)-(a-1)+(1-a)=a^3-a-a+1+1-a=a^3-3a+2.
$$
Factoring,
$$
a^3-3a+2=(a-1)^2(a+2).
$$
Hence $A(a)$ is singular exactly for $a=1$ and $a=-2$ when $\mathbb{F}=\mathbb{R}$ (or in any field containing these scalars). At $a=1$, every entry equals $1$, all rows are equal, and the rank is $1$. At $a=-2$,
$$
A(-2)=\begin{pmatrix}-2&1&1\\1&-2&1\\1&1&-2\end{pmatrix},
$$
whose three rows sum to zero; the first two rows are not proportional, so the rank is $2$.`,
          ],
        },
      ],
    },
    {
      id: 'adjugate-and-cramer',
      heading: 'The Adjugate and Cramer\'s Rule',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Cofactors can be assembled into a matrix that produces the inverse and leads to an explicit formula for the solution of a square linear system.`,
        },
        {
          kind: 'definition',
          title: 'Adjugate (classical adjoint)',
          body: [
            String.raw`Let $A=(a_{ij}) \in M_n(\mathbb{F})$ with cofactors $C_{ij}$. The adjugate, or classical adjoint, of $A$ is the $n \times n$ matrix
$$
\operatorname{adj}(A)=\begin{pmatrix}
C_{11}&C_{21}&\cdots&C_{n1}\\
C_{12}&C_{22}&\cdots&C_{n2}\\
\vdots&\vdots&\ddots&\vdots\\
C_{1n}&C_{2n}&\cdots&C_{nn}
\end{pmatrix},
$$
the transpose of the cofactor matrix: its $(i,j)$-entry is $C_{ji}$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'The fundamental adjugate identity',
          body: [
            String.raw`For every $A \in M_n(\mathbb{F})$,
$$
A\,\operatorname{adj}(A)=\det(A)I_n=\operatorname{adj}(A)A.
$$`,
          ],
          proof: [
            String.raw`The $(i,j)$-entry of $A\operatorname{adj}(A)$ is
$$
\sum_{k=1}^n a_{ik}\operatorname{adj}(A)_{kj}=\sum_{k=1}^n a_{ik}C_{jk}.
$$
When $i=j$, this is the cofactor expansion of $\det(A)$ along row $i$. When $i \ne j$, the same sum is the cofactor expansion along row $j$ of the matrix obtained from $A$ by replacing row $j$ with row $i$. That matrix has two equal rows, so its determinant is $0$. Hence $A\operatorname{adj}(A)=\det(A)I_n$. Applying the same argument to columns, or taking transposes, gives $\operatorname{adj}(A)A=\det(A)I_n$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Inverse formula and Cramer\'s rule',
          body: [
            String.raw`If $A \in M_n(\mathbb{F})$ is invertible, then
$$
A^{-1}=\frac{1}{\det(A)}\operatorname{adj}(A).
$$
Moreover, for $b \in \mathbb{F}^n$, the unique solution $x$ of $Ax=b$ has components
$$
x_j=\frac{\det(A_j(b))}{\det(A)}, \qquad j=1,\dots,n,
$$
where $A_j(b)$ is obtained from $A$ by replacing the $j$-th column with $b$. This is Cramer's rule.`,
          ],
          proof: [
            String.raw`Multiplying $A\operatorname{adj}(A)=\det(A)I_n$ on the left by $A^{-1}$ gives $\operatorname{adj}(A)=\det(A)A^{-1}$, which rearranges to the inverse formula because $\det(A) \ne 0$ for an invertible matrix. For Cramer's rule, substitute the inverse formula:
$$
x=A^{-1}b=\frac{1}{\det(A)}\operatorname{adj}(A)b.
$$
The $j$-th component is
$$
x_j=\frac{1}{\det(A)}\sum_{k=1}^n \operatorname{adj}(A)_{jk}b_k=\frac{1}{\det(A)}\sum_{k=1}^n C_{kj}b_k.
$$
The sum $\sum_{k=1}^n b_kC_{kj}$ is exactly the cofactor expansion along column $j$ of the matrix $A_j(b)$, whose $j$-th column is $b$ and whose other columns agree with $A$. Hence $x_j=\det(A_j(b))/\det(A)$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Adjugate, inverse and Cramer\'s rule for a $3 \times 3$ system',
          body: [
            String.raw`Let
$$
A=\begin{pmatrix}2&1&0\\1&3&1\\0&1&2\end{pmatrix}, \qquad b=\begin{pmatrix}3\\6\\5\end{pmatrix}.
$$
(a) Compute $\operatorname{adj}(A)$ and verify $A\operatorname{adj}(A)=8I_3$. (b) Find $A^{-1}$ and solve $Ax=b$. (c) Use Cramer's rule to solve the same system and compare.`,
          ],
          solution: [
            String.raw`First,
$$
\det(A)=2\det\begin{pmatrix}3&1\\1&2\end{pmatrix}-1\det\begin{pmatrix}1&1\\0&2\end{pmatrix}=2(6-1)-1(2-0)=10-2=8.
$$
The cofactors are
$$
\begin{aligned}
C_{11}&=6-1=5, & C_{12}&=-(2-0)=-2, & C_{13}&=1-0=1,\\
C_{21}&=-(2-0)=-2, & C_{22}&=4-0=4, & C_{23}&=-(2-0)=-2,\\
C_{31}&=1-0=1, & C_{32}&=-(2-0)=-2, & C_{33}&=6-1=5.
\end{aligned}
$$
Hence the cofactor matrix is symmetric and
$$
\operatorname{adj}(A)=\begin{pmatrix}5&-2&1\\-2&4&-2\\1&-2&5\end{pmatrix}.
$$
A direct multiplication gives
$$
A\operatorname{adj}(A)=\begin{pmatrix}2&1&0\\1&3&1\\0&1&2\end{pmatrix}\begin{pmatrix}5&-2&1\\-2&4&-2\\1&-2&5\end{pmatrix}=\begin{pmatrix}8&0&0\\0&8&0\\0&0&8\end{pmatrix}=8I_3.
$$`,
            String.raw`(b) By the inverse formula,
$$
A^{-1}=\frac{1}{8}\begin{pmatrix}5&-2&1\\-2&4&-2\\1&-2&5\end{pmatrix}.
$$
Therefore
$$
x=A^{-1}b=\frac{1}{8}\begin{pmatrix}5&-2&1\\-2&4&-2\\1&-2&5\end{pmatrix}\begin{pmatrix}3\\6\\5\end{pmatrix}
=\frac{1}{8}\begin{pmatrix}15-12+5\\-6+24-10\\3-12+25\end{pmatrix}
=\frac{1}{8}\begin{pmatrix}8\\8\\16\end{pmatrix}
=\begin{pmatrix}1\\1\\2\end{pmatrix}.
$$
Checking: $A(1,1,2)^T=(2+1,\;1+3+2,\;1+4)^T=(3,6,5)^T=b$.`,
            String.raw`(c) For Cramer's rule, replace the columns of $A$ by $b$ one at a time:
$$
\det(A_1(b))=\det\begin{pmatrix}3&1&0\\6&3&1\\5&1&2\end{pmatrix}=3(6-1)-1(12-5)=15-7=8,
$$
$$
\det(A_2(b))=\det\begin{pmatrix}2&3&0\\1&6&1\\0&5&2\end{pmatrix}=2(12-5)-3(2-0)=14-6=8,
$$
$$
\det(A_3(b))=\det\begin{pmatrix}2&1&3\\1&3&6\\0&1&5\end{pmatrix}=2(15-6)-1(5-0)+3(1-0)=18-5+3=16.
$$
Dividing by $\det(A)=8$ gives $x_1=1$, $x_2=1$ and $x_3=2$, in agreement with part (b).`,
          ],
        },
      ],
    },
    {
      id: 'pitfalls-and-perspective',
      heading: 'Common Pitfalls and Perspective',
      blocks: [
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`The rule of Sarrus works only for $3 \times 3$ matrices; do not apply diagonal shortcuts to $4 \times 4$ or larger matrices.`,
            String.raw`The determinant is not additive in matrices: in general $\det(A+B) \ne \det(A)+\det(B)$.`,
            String.raw`For an $n \times n$ matrix, $\det(cA)=c^n\det(A)$, not $c\det(A)$.`,
            String.raw`When computing a determinant by row reduction, remember to track row swaps and row scalings; replacing a row by a nonzero multiple changes the determinant, while adding a multiple of another row does not.`,
            String.raw`Cofactor signs follow the checkerboard pattern $(-1)^{i+j}$, and the adjugate is the transpose of the cofactor matrix.`,
            String.raw`Cramer's rule applies only when $\det(A) \ne 0$; a zero determinant means the system has either no solution or more than one solution.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The determinant carries several equivalent ideas: the unique normalized alternating multilinear function, the signed volume scaling factor, and the obstruction to invertibility. It reappears in the [[diagonalization-and-minimal-polynomial#characteristic-polynomial-and-eigenvalue-criterion|characteristic polynomial]] $\det(\lambda I-A)$ and throughout linear algebra.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Compute the determinants: (a) $\det\begin{pmatrix}4&-2\\3&5\end{pmatrix}$; (b) $\det\begin{pmatrix}3&0&1\\2&-1&4\\0&2&-1\end{pmatrix}$.`,
      answer: String.raw`(a) For a $2 \times 2$ matrix,
$$
\det\begin{pmatrix}4&-2\\3&5\end{pmatrix}=4\cdot 5-(-2)\cdot 3=20+6=26.
$$
(b) Expand along the first row:
$$
\det\begin{pmatrix}3&0&1\\2&-1&4\\0&2&-1\end{pmatrix}
=3\det\begin{pmatrix}-1&4\\2&-1\end{pmatrix}+1\det\begin{pmatrix}2&-1\\0&2\end{pmatrix}.
$$
The cofactor signs are $+$ at $(1,1)$ and $+$ at $(1,3)$, since $(-1)^{1+1}=1$ and $(-1)^{1+3}=1$, while the middle entry is $0$. Now
$$
\det\begin{pmatrix}-1&4\\2&-1\end{pmatrix}=(-1)(-1)-4\cdot 2=1-8=-7,
$$
and
$$
\det\begin{pmatrix}2&-1\\0&2\end{pmatrix}=2\cdot 2-(-1)\cdot 0=4.
$$
Hence the determinant is $3\cdot(-7)+0\cdot(\cdots)+1\cdot 4=-21+4=-17$.`,
    },
    {
      prompt: String.raw`Compute $\det\begin{pmatrix}1&2&3\\0&-1&4\\2&1&1\end{pmatrix}$ using an elementary row operation followed by a cofactor expansion.`,
      hint: String.raw`Replace the third row by $R_3-2R_1$; this operation does not change the determinant.`,
      answer: String.raw`Perform $R_3 \leftarrow R_3-2R_1$. Adding a multiple of one row to another leaves the determinant unchanged, so
$$
\det\begin{pmatrix}1&2&3\\0&-1&4\\2&1&1\end{pmatrix}
=\det\begin{pmatrix}1&2&3\\0&-1&4\\0&-3&-5\end{pmatrix}.
$$
Expanding along the first column, whose only nonzero entry is $1$, gives
$$
\det=1\cdot\det\begin{pmatrix}-1&4\\-3&-5\end{pmatrix}=(-1)(-5)-4(-3)=5+12=17.
$$
As a check, expanding the original matrix along the first row gives $1\cdot(-5)+2\cdot 8+3\cdot 2=-5+16+6=17$.`,
    },
    {
      prompt: String.raw`Compute the $4 \times 4$ determinant
$$
\det\begin{pmatrix}2&1&0&1\\0&3&1&2\\0&0&1&1\\2&0&0&1\end{pmatrix}.
$$`,
      hint: String.raw`First replace the fourth row by $R_4-R_1$, then expand along that row.`,
      answer: String.raw`Replace $R_4$ by $R_4-R_1$, which does not change the determinant:
$$
\det\begin{pmatrix}2&1&0&1\\0&3&1&2\\0&0&1&1\\2&0&0&1\end{pmatrix}
=\det\begin{pmatrix}2&1&0&1\\0&3&1&2\\0&0&1&1\\0&-1&0&0\end{pmatrix}.
$$
Expand along the fourth row. Its only nonzero entry is $-1$ in position $(4,2)$, whose cofactor sign is $(-1)^{4+2}=+1$. Deleting row $4$ and column $2$ leaves
$$
\det=(-1)\cdot(+1)\cdot\det\begin{pmatrix}2&0&1\\0&1&2\\0&1&1\end{pmatrix}.
$$
Expanding the remaining $3 \times 3$ determinant along its first column gives
$$
\det\begin{pmatrix}2&0&1\\0&1&2\\0&1&1\end{pmatrix}=2\det\begin{pmatrix}1&2\\1&1\end{pmatrix}=2(1-2)=-2.
$$
Therefore the original determinant equals $(-1)(-2)=2$.`,
    },
    {
      prompt: String.raw`For $k \in \mathbb{R}$, let
$$
A(k)=\begin{pmatrix}k&2&0\\1&k&1\\0&2&k\end{pmatrix}.
$$
Find $\det(A(k))$ and all values of $k$ for which $A(k)$ is singular.`,
      answer: String.raw`Expanding along the first row,
$$
\det(A(k))=k\det\begin{pmatrix}k&1\\2&k\end{pmatrix}-2\det\begin{pmatrix}1&1\\0&k\end{pmatrix}+0
=k(k^2-2)-2(k)=k^3-2k-2k=k^3-4k.
$$
Factoring,
$$
\det(A(k))=k(k^2-4)=k(k-2)(k+2).
$$
By the invertibility criterion, $A(k)$ is singular exactly when $\det(A(k))=0$, that is, for $k \in \{-2, 0, 2\}$. For every other real $k$ the matrix is invertible.`,
    },
    {
      prompt: String.raw`Use Cramer's rule to solve the system
$$
\begin{cases}
2x+y-z=1,\\
x-y+2z=5,\\
3x+2y+z=10.
\end{cases}
$$
Verify your answer in all three equations.`,
      hint: String.raw`Write the system as $Ax=b$ with $A=\begin{pmatrix}2&1&-1\\1&-1&2\\3&2&1\end{pmatrix}$ and compute $\det(A)$ and the three replaced-column determinants.`,
      answer: String.raw`Here $A=\begin{pmatrix}2&1&-1\\1&-1&2\\3&2&1\end{pmatrix}$ and $b=(1,5,10)^T$. Expanding along the first row,
$$
\det(A)=2((-1)(1)-2\cdot 2)-1(1\cdot 1-2\cdot 3)+(-1)(1\cdot 2-(-1)\cdot 3)
=2(-5)-(-5)-5=-10.
$$
Replacing the first column by $b$:
$$
\det(A_1)=\det\begin{pmatrix}1&1&-1\\5&-1&2\\10&2&1\end{pmatrix}
=1(-1-4)-1(5-20)+(-1)(10+10)=-5+15-20=-10.
$$
Replacing the second column by $b$:
$$
\det(A_2)=\det\begin{pmatrix}2&1&-1\\1&5&2\\3&10&1\end{pmatrix}
=2(5-20)-1(1-6)+(-1)(10-15)=-30+5+5=-20.
$$
Replacing the third column by $b$:
$$
\det(A_3)=\det\begin{pmatrix}2&1&1\\1&-1&5\\3&2&10\end{pmatrix}
=2(-10-10)-1(10-15)+1(2-(-3))=-40+5+5=-30.
$$
Therefore
$$
x=\frac{\det(A_1)}{\det(A)}=\frac{-10}{-10}=1, \qquad
y=\frac{\det(A_2)}{\det(A)}=\frac{-20}{-10}=2, \qquad
z=\frac{\det(A_3)}{\det(A)}=\frac{-30}{-10}=3.
$$
Verification: $2(1)+2-3=1$, $1-2+2(3)=5$, and $3(1)+2(2)+3=10$.`,
    },
    {
      prompt: String.raw`Prove the following properties: (a) $\det(cA)=c^n\det(A)$ for $A \in M_n(\mathbb{F})$ and $c \in \mathbb{F}$; (b) if $A$ is invertible, then $\det(A^{-1})=1/\det(A)$; (c) $\det(A^T)=\det(A)$ from the Leibniz formula; (d) give explicit $2 \times 2$ matrices $A,B$ with $\det(A+B) \ne \det(A)+\det(B)$.`,
      answer: String.raw`(a) The matrix $cA$ has columns $cv_1,\dots,cv_n$ if $A$ has columns $v_1,\dots,v_n$. By multilinearity, extracting the scalar $c$ from each of the $n$ columns gives
$$
\det(cA)=\det(cv_1,\dots,cv_n)=c^n\det(v_1,\dots,v_n)=c^n\det(A).
$$
(b) If $A$ is invertible, multiplicativity gives
$$
\det(A)\det(A^{-1})=\det(AA^{-1})=\det(I_n)=1.
$$
Since an invertible matrix has $\det(A) \ne 0$, it follows that $\det(A^{-1})=1/\det(A)$.

(c) By the Leibniz formula and the definition of the transpose,
$$
\det(A^T)=\sum_{\sigma \in S_n}\operatorname{sgn}(\sigma)\prod_{j=1}^n (A^T)_{\sigma(j),j}
=\sum_{\sigma \in S_n}\operatorname{sgn}(\sigma)\prod_{j=1}^n a_{j,\sigma(j)}.
$$
Let $\tau=\sigma^{-1}$. Then $\prod_{j=1}^n a_{j,\sigma(j)}=\prod_{i=1}^n a_{\tau(i),i}$ (set $i=\sigma(j)$, so $j=\tau(i)$), and $\operatorname{sgn}(\tau)=\operatorname{sgn}(\sigma)$. Renaming the dummy permutation from $\sigma$ to $\tau$ yields
$$
\det(A^T)=\sum_{\tau \in S_n}\operatorname{sgn}(\tau)\prod_{i=1}^n a_{\tau(i),i}=\det(A).
$$
(d) Take $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ and $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$. Then $\det(A)=\det(B)=0$, while $A+B=I_2$ has $\det(A+B)=1\ne0=\det(A)+\det(B)$ over every field, including fields of characteristic $2$.`,
    },
  ],
  takeaways: [
    String.raw`The determinant is the unique alternating multilinear function on columns with $\det(I_n)=1$, given by the Leibniz formula and, for $n=3$, remembered by Sarrus's rule.`,
    String.raw`Swapping columns changes the sign, a repeated or zero column gives zero, and adding a multiple of one column to another leaves the determinant unchanged.`,
    String.raw`$\det(AB)=\det(A)\det(B)$, $\det(A^T)=\det(A)$, $\det(cA)=c^n\det(A)$ and $\det(A^{-1})=1/\det(A)$ for invertible $A$, so similar [[matrices|matrices]] have the same determinant.`,
    String.raw`Cofactor expansion computes determinants along rows or columns, and elementary row operations reduce a matrix to triangular form where the determinant is the product of diagonal entries.`,
    String.raw`A square matrix is invertible if and only if its determinant is nonzero; the adjugate gives $A^{-1}=\det(A)^{-1}\operatorname{adj}(A)$ and Cramer's rule gives $x_j=\det(A_j(b))/\det(A)$.`,
    String.raw`Geometrically, $|\det(A)|$ is the factor by which $A$ scales areas or volumes, and the sign records whether orientation is preserved or reversed.`,
  ],
};
