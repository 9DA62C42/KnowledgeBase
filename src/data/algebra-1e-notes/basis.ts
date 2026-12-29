// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const basis: Note = {
  slug: 'basis',
  order: 8,
  stage: 2,
  title: 'Basis',
  summary: String.raw`A basis is a linearly independent subset that spans a vector space, so every vector is a unique combination of basis elements. This note characterises bases through unique coordinates, develops standard and row-reduction examples, and shows how to extract or extend bases.`,
  keywords: [
    'basis',
    'ordered basis',
    'coordinate vector',
    'unique representation',
    'standard basis',
    'matrix units',
    'column space',
    'row space',
    'pivot columns',
    'rank criterion',
    'minimal generating set',
    'maximal independent set',
    'extracting a basis',
    'extending a basis',
    'zero vector space',
  ],
  prerequisites: ['linear-dependence-and-independence'],
  seeAlso: ['dimension', 'coordinate-and-matrix-representation', 'vector-spaces-and-subspaces'],
  sections: [
    {
      id: 'from-spanning-sets-to-bases',
      heading: 'From Spanning Sets to Bases',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A generating set for a vector space can contain redundant vectors. If one vector of a spanning set is a linear combination of the others, discarding it leaves the span unchanged, and repeating this removal eliminates all redundancy. What remains spans the space and has no internal redundancy, and it is called a basis.`,
        },
        {
          kind: 'definition',
          title: 'Basis',
          body: [
            String.raw`Let $V$ be a vector space over a field $\mathbb{F}$. A subset $\mathcal{B}$ of $V$ is a basis of $V$ if $\mathcal{B}$ is linearly independent and $\operatorname{span}(\mathcal{B}) = V$. Equivalently, a basis is a linearly independent generating set for $V$.`,
            String.raw`If a basis is written as an ordered list $(b_1,b_2,\dots,b_n)$, it is called an ordered basis. The unordered set is what makes it a basis; the ordering is a convention that becomes important when coordinates are recorded.`,
            String.raw`The empty set is a basis of the zero space $\{\mathbf{0}\}$: its span is $\{\mathbf{0}\}$ because the empty combination equals $\mathbf{0}$, and it is vacuously linearly independent.`,
          ],
        },
        {
          kind: 'remark',
          title: 'No zero and no repetitions',
          body: [
            String.raw`A basis never contains the zero vector, and its elements are distinct. A set containing $\mathbf{0}$ is linearly dependent, and repeating a vector gives a nontrivial relation $v-v=\mathbf{0}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Thus a basis is simultaneously minimal as a generating set and complete as a description of the space.`,
        },
      ],
    },
    {
      id: 'unique-coordinates',
      heading: 'Unique Representation in a Basis',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`The practical power of a basis comes from the fact that the spanning expression is not merely possible but unique. This converts questions about vectors into questions about scalar tuples and makes computations systematic.`,
        },
        {
          kind: 'theorem',
          title: 'Unique representation theorem',
          body: [
            String.raw`Let $V$ be a vector space over a field $\mathbb{F}$, and let $\mathcal{B}=\{b_1,\dots,b_n\}$ be a finite basis of $V$. Then every vector $v\in V$ can be written in exactly one way as
$$
v = c_1b_1+c_2b_2+\dots+c_nb_n,
$$
with coefficients $c_1,\dots,c_n\in\mathbb{F}$. Conversely, if a finite set $\mathcal{B}=\{b_1,\dots,b_n\}$ of vectors in $V$ has the property that every $v\in V$ can be written uniquely as a linear combination of the elements of $\mathcal{B}$, then $\mathcal{B}$ is a basis of $V$.`,
          ],
          proof: [
            String.raw`Assume first that $\mathcal{B}$ is a basis. Since $\mathcal{B}$ spans $V$, every $v\in V$ has at least one expression $v=\sum_{i=1}^n c_ib_i$. If also $v=\sum_{i=1}^n d_ib_i$, then subtracting gives
$$
\sum_{i=1}^n (c_i-d_i)b_i = \mathbf{0}.
$$
Linear independence forces every scalar $c_i-d_i$ to be zero, so $c_i=d_i$ for each $i$. Thus the expression is unique.`,
            String.raw`Conversely, suppose every vector of $V$ has a unique expression as a linear combination of elements of $\mathcal{B}$. The existence of an expression for every vector says precisely that $\operatorname{span}(\mathcal{B})=V$. To prove independence, suppose $\sum_{i=1}^n c_ib_i=\mathbf{0}$. Comparing this with the obvious expression $\mathbf{0}=\sum_{i=1}^n 0b_i$ and using uniqueness gives $c_i=0$ for every $i$. Hence $\mathcal{B}$ is linearly independent and spans $V$, so it is a basis.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Coordinate vector',
          body: [
            String.raw`Let $\mathcal{B}=(b_1,\dots,b_n)$ be an ordered basis of $V$. For $v\in V$, the unique scalars $c_1,\dots,c_n$ with $v=\sum_{i=1}^n c_ib_i$ are the coordinates of $v$ relative to $\mathcal{B}$, and the column
$$
[v]_{\mathcal{B}} = \begin{pmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{pmatrix}
$$
is the coordinate vector of $v$ relative to $\mathcal{B}$. The map $v\mapsto [v]_{\mathcal{B}}$ is a bijection onto $\mathbb{F}^n$, since every tuple gives the vector $\sum c_ib_i$ and uniqueness gives injectivity. It preserves linear combinations:
$$
[v+w]_{\mathcal{B}}=[v]_{\mathcal{B}}+[w]_{\mathcal{B}}, \qquad [cv]_{\mathcal{B}}=c[v]_{\mathcal{B}}.
$$
Thus an ordered basis identifies $V$ with $\mathbb{F}^n$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Coordinates in a nonstandard basis of R^2',
          body: [
            String.raw`Show that $\mathcal{B}=\{(1,2),(3,1)\}$ is a basis of $\mathbb{R}^2$ and find the coordinates of $(4,5)$ relative to $\mathcal{B}$.`,
          ],
          solution: [
            String.raw`Suppose $a(1,2)+b(3,1)=(x,y)$, so $a+3b=x$ and $2a+b=y$. Eliminating $a$ gives
$$
b=\frac{2x-y}{5}, \qquad a=\frac{-x+3y}{5}.
$$
Hence every $(x,y)\in\mathbb{R}^2$ has a solution, so $\mathcal{B}$ spans $\mathbb{R}^2$, and the solution is unique for each $(x,y)$. In particular $(0,0)$ forces $a=b=0$, so $\mathcal{B}$ is linearly independent. Thus $\mathcal{B}$ is a basis.`,
            String.raw`For $(x,y)=(4,5)$ we obtain $a=(-4+15)/5=11/5$ and $b=(8-5)/5=3/5$. Checking, $\frac{11}{5}(1,2)+\frac{3}{5}(3,1)=\left(\frac{20}{5},\frac{25}{5}\right)=(4,5)$, so
$$
[(4,5)]_{\mathcal{B}}=\begin{pmatrix} 11/5 \\ 3/5 \end{pmatrix}.
$$`,
          ],
        },
      ],
    },
    {
      id: 'standard-examples-of-bases',
      heading: 'Standard Examples of Bases',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Several familiar spaces come with a natural basis that is used constantly. In each case the standard basis is easy to describe but not the only possible basis.`,
        },
        {
          kind: 'list',
          items: [
            String.raw`$\mathbb{F}^n$: the standard basis is $\{e_1,\dots,e_n\}$, where $e_i$ has entry $1$ in position $i$ and $0$ elsewhere. Every $(x_1,\dots,x_n)=\sum_{i=1}^n x_ie_i$ has a unique expression because the coefficients are simply the entries.`,
            String.raw`$\mathbb{F}_n[x]$, polynomials of degree at most $n$: the monomials $\{1,x,x^2,\dots,x^n\}$ form a basis. A polynomial $\sum_{k=0}^n c_kx^k$ is zero exactly when all $c_k=0$, and every polynomial of degree at most $n$ is such a combination. This basis has $n+1$ elements.`,
            String.raw`$M_{m\times n}(\mathbb{F})$, matrices with $m$ rows and $n$ columns: the matrix units $E_{ij}$ have $1$ in position $(i,j)$ and $0$ elsewhere. They are independent because the coefficient of $E_{ij}$ is read off at entry $(i,j)$, and every $A$ equals $\sum_{i,j} a_{ij}E_{ij}$. This basis has $mn$ elements.`,
            String.raw`The zero space $\{\mathbf{0}\}$: the empty set is a basis, as noted above, and no subset containing $\mathbf{0}$ can be a basis.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Other familiar spaces have adapted bases. For instance, $\{1,i\}$ is a basis of $\mathbb{C}$ over $\mathbb{R}$ because every complex number is uniquely $a+bi$ with $a,b\in\mathbb{R}$, whereas over $\mathbb{C}$ the single vector $1$ is a basis. The next example gives a basis for a plane through the origin that is not a coordinate plane.`,
        },
        {
          kind: 'example',
          title: 'A basis of the plane x+y+z=0',
          body: [
            String.raw`Let $W=\{(x,y,z)\in\mathbb{R}^3:x+y+z=0\}$. Show that $\mathcal{B}=\{(1,0,-1),(0,1,-1)\}$ is a basis of $W$.`,
          ],
          solution: [
            String.raw`Both vectors satisfy the equation, since $1+0-1=0$ and $0+1-1=0$, so $\operatorname{span}(\mathcal{B})\subseteq W$ because $W$ is a subspace. Conversely, if $(x,y,z)\in W$, then $z=-x-y$, so
$$
(x,y,z)=(x,y,-x-y)=x(1,0,-1)+y(0,1,-1).
$$
Thus every vector of $W$ lies in $\operatorname{span}(\mathcal{B})$, and consequently $\operatorname{span}(\mathcal{B})=W$.`,
            String.raw`For independence, suppose
$$
c_1(1,0,-1)+c_2(0,1,-1)=(c_1,c_2,-c_1-c_2)=(0,0,0).
$$
The first two coordinates give $c_1=0$ and $c_2=0$ immediately. Therefore $\mathcal{B}$ is linearly independent, and hence it is a basis of $W$.`,
          ],
        },
      ],
    },
    {
      id: 'bases-from-row-reduction',
      heading: 'Bases from Row Reduction',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`For a matrix $A$, the column space $\operatorname{col}(A)$ is the span of its columns, and the row space $\operatorname{row}(A)$ is the span of its rows viewed as vectors of $\mathbb{F}^n$. Row reduction gives bases for both spaces, but the two recipes take vectors from different places.`,
        },
        {
          kind: 'theorem',
          title: 'Pivot columns and nonzero rows',
          body: [
            String.raw`Let $A$ be an $m\times n$ matrix over a field $\mathbb{F}$, and let $R$ be its reduced row echelon form. Suppose $R$ has $r$ nonzero rows and pivot columns $j_1,\dots,j_r$. Then the pivot columns of the original matrix $A$, namely columns $j_1,\dots,j_r$, form a basis of the column space of $A$, and the nonzero rows of $R$ form a basis of the row space of $A$.`,
          ],
          proof: [
            String.raw`Each elementary row operation is reversible, so row reduction preserves the row space: $\operatorname{row}(A)=\operatorname{row}(R)$. Hence the nonzero rows of $R$ span $\operatorname{row}(A)$. They are independent because row $i$ of $R$ has a $1$ in its pivot column while every other nonzero row has a $0$ there, so in a zero linear combination the coefficient of row $i$ vanishes. Thus the nonzero rows of $R$ form a basis of $\operatorname{row}(A)$.`,
            String.raw`Row operations also preserve the solution set of $Ax=\mathbf{0}$, so columns of $A$ satisfy exactly the same linear relations as the corresponding columns of $R$. In $R$ the pivot columns are the standard vectors $e_1,\dots,e_r$ (with zeros in the remaining $m-r$ rows), so the pivot columns of $R$ are independent and span $\operatorname{col}(R)$. Translating the same relations back to $A$, the pivot columns of $A$ are independent and every column of $A$ is a combination of them. Hence the pivot columns of $A$ form a basis of $\operatorname{col}(A)$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Bases of a column space and a row space',
          body: [
            String.raw`Find a basis of the column space and a basis of the row space of
$$
A=\begin{pmatrix} 1&2&1&0 \\ 2&4&3&1 \\ 1&2&2&2 \end{pmatrix}.
$$`,
          ],
          solution: [
            String.raw`Perform row reduction. Subtract twice the first row from the second and the first row from the third:
$$
\begin{pmatrix} 1&2&1&0 \\ 0&0&1&1 \\ 0&0&1&2 \end{pmatrix}.
$$
Subtract the second row from the third:
$$
\begin{pmatrix} 1&2&1&0 \\ 0&0&1&1 \\ 0&0&0&1 \end{pmatrix}.
$$
Now subtract the second row from the first, subtract the third row from the second, and add the third row to the first to finish clearing the pivot columns:
$$
R=\begin{pmatrix} 1&2&0&0 \\ 0&0&1&0 \\ 0&0&0&1 \end{pmatrix}.
$$
The pivot columns of $R$ are columns $1,3,4$, so the pivot positions are in those columns.`,
            String.raw`A basis of the column space is given by columns $1,3,4$ of the original matrix $A$:
$$
\begin{pmatrix} 1\\2\\1 \end{pmatrix},\qquad \begin{pmatrix} 1\\3\\2 \end{pmatrix},\qquad \begin{pmatrix} 0\\1\\2 \end{pmatrix}.
$$
They are independent: the determinant of the matrix with these columns is $1(6-2)-1(4-1)=1\ne0$. Column $2$ of $A$ is twice column $1$, consistent with the relations visible in $R$.`,
            String.raw`A basis of the row space is given by the nonzero rows of $R$: $(1,2,0,0)$, $(0,0,1,0)$, $(0,0,0,1)$. The rank is $3$, the number of pivots.`,
          ],
        },
      ],
    },
    {
      id: 'basis-criterion-via-rank',
      heading: 'Basis Criterion via Rank',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`The rank of a matrix is the number of pivots in any row echelon form. For vectors $v_1,\dots,v_n$ in $\mathbb{F}^m$, place them as the columns of the $m\times n$ matrix $A=(v_1\mid\cdots\mid v_n)$. The rank then encodes whether these vectors are independent, whether they span $\mathbb{F}^m$, or both.`,
        },
        {
          kind: 'theorem',
          title: 'Rank criterion for columns',
          body: [
            String.raw`Let $A$ be an $m\times n$ matrix over a field $\mathbb{F}$ with columns $v_1,\dots,v_n\in\mathbb{F}^m$. Then $v_1,\dots,v_n$ are linearly independent if and only if $\operatorname{rank}(A)=n$, and they span $\mathbb{F}^m$ if and only if $\operatorname{rank}(A)=m$. Consequently, they form a basis of $\mathbb{F}^m$ if and only if $m=n=\operatorname{rank}(A)$.`,
          ],
          proof: [
            String.raw`The vectors are linearly independent exactly when $Ax=\mathbf{0}$ has only the zero solution $x=\mathbf{0}$. The homogeneous system has only the zero solution exactly when every column of the reduced row echelon form is a pivot column, that is, when there are $n$ pivots and $\operatorname{rank}(A)=n$.`,
            String.raw`The columns span $\mathbb{F}^m$ exactly when every equation $Ax=b$ is solvable. This happens precisely when the coefficient matrix has a pivot in every row, that is, when $\operatorname{rank}(A)=m$. Since $\operatorname{rank}(A)\le\min(m,n)$, the columns are both independent and spanning exactly when $m=n=\operatorname{rank}(A)$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`In particular, a basis of $\mathbb{F}^n$ has exactly $n$ vectors: fewer than $n$ cannot span, and more than $n$ are linearly dependent.`,
        },
      ],
    },
    {
      id: 'minimal-generating-and-maximal-independent',
      heading: 'Minimal Generating and Maximal Independent Sets',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A basis can also be described by an optimality property: it is a generating set with no unnecessary vectors, and at the same time an independent set that cannot be enlarged without losing independence. The following theorem makes both statements precise for finitely spanned spaces.`,
        },
        {
          kind: 'theorem',
          title: 'Characterisation of bases by minimality and maximality',
          body: [
            String.raw`Let $V$ be a finitely spanned vector space over a field $\mathbb{F}$ and let $\mathcal{B}\subseteq V$. The following three conditions are equivalent: (a) $\mathcal{B}$ is a basis of $V$; (b) $\mathcal{B}$ is a minimal generating set, meaning that $\operatorname{span}(\mathcal{B})=V$ but no proper subset of $\mathcal{B}$ spans $V$; (c) $\mathcal{B}$ is a maximal linearly independent subset of $V$, meaning that $\mathcal{B}$ is linearly independent but $\mathcal{B}\cup\{v\}$ is linearly dependent for every $v\in V\setminus\mathcal{B}$.`,
          ],
          proof: [
            String.raw`Suppose first that $\mathcal{B}$ is a basis. If a proper subset $\mathcal{B}'\subset\mathcal{B}$ spanned $V$, choose $b\in\mathcal{B}\setminus\mathcal{B}'$. Then $b$ is a combination of elements of $\mathcal{B}'$, producing a nontrivial relation among the elements of $\mathcal{B}$, contradicting independence. Hence $\mathcal{B}$ is a minimal generating set. Also, if $v\in V\setminus\mathcal{B}$, then $v$ is a combination of elements of $\mathcal{B}$ because $\mathcal{B}$ spans $V$, so $\mathcal{B}\cup\{v\}$ is dependent. Thus $\mathcal{B}$ is maximal independent.`,
            String.raw`Conversely, assume that $\mathcal{B}$ is a minimal generating set. It spans $V$. If it were linearly dependent, then some $b\in\mathcal{B}$ would be a combination of the remaining elements of $\mathcal{B}$. Replacing any occurrence of $b$ in a linear combination by that expression shows that $\operatorname{span}(\mathcal{B}\setminus\{b\})=\operatorname{span}(\mathcal{B})=V$, contradicting minimality. Hence $\mathcal{B}$ is linearly independent and therefore a basis.`,
            String.raw`Finally, assume that $\mathcal{B}$ is a maximal linearly independent subset. If $\operatorname{span}(\mathcal{B})$ were not all of $V$, choose $v\in V\setminus\operatorname{span}(\mathcal{B})$. Then $\mathcal{B}\cup\{v\}$ is linearly independent: in any relation $cv+\sum c_bb=\mathbf{0}$, if $c\ne0$ then $v\in\operatorname{span}(\mathcal{B})$, while if $c=0$ independence of $\mathcal{B}$ forces all coefficients to vanish. This contradicts maximality, so $\mathcal{B}$ spans $V$ and is a basis.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Minimal versus minimum',
          body: [
            String.raw`Minimal means that no proper subset works; it does not by itself compare sizes of different generating sets. The next topic shows that all bases of a finite-dimensional space have the same size, so minimal and minimum coincide there.`,
          ],
        },
      ],
    },
    {
      id: 'extracting-and-extending-bases',
      heading: 'Extracting and Extending Bases',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Two constructive procedures follow from the theory: one shrinks a spanning set to a basis, and the other enlarges an independent set to a basis. They are dual to each other and both terminate because the starting sets are finite.`,
        },
        {
          kind: 'theorem',
          title: 'Extraction from a finite spanning set',
          body: [
            String.raw`Let $V$ be a vector space over a field $\mathbb{F}$ and let $S$ be a finite subset of $V$ with $\operatorname{span}(S)=V$. Then $S$ contains a basis of $V$.`,
          ],
          proof: [
            String.raw`If $S$ is linearly independent, it is already a basis. Otherwise a dependent set has a vector $s\in S$ that is a linear combination of the other elements, so $\operatorname{span}(S\setminus\{s\})=\operatorname{span}(S)=V$. Remove $s$ and repeat. Each step decreases the size and preserves the span, so the process stops with a set in which no vector is a combination of the others. That remaining set is linearly independent and still spans $V$, hence is a basis contained in $S$. If $S$ is empty, then $V=\{\mathbf{0}\}$ and the empty set is already a basis.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Extension of a linearly independent set',
          body: [
            String.raw`Let $V$ be a finitely spanned vector space over a field $\mathbb{F}$ and let $I=\{u_1,\dots,u_k\}$ be a linearly independent subset of $V$. Then $I$ is contained in some basis of $V$.`,
          ],
          proof: [
            String.raw`Choose a finite spanning set $S=\{w_1,\dots,w_s\}$ of $V$. Set $A_0=I$. For $j=1,\dots,s$, if $w_j\notin\operatorname{span}(A_{j-1})$, define $A_j=A_{j-1}\cup\{w_j\}$; otherwise define $A_j=A_{j-1}$. Each $A_j$ is linearly independent: adding a vector outside the span of an independent set preserves independence, because in $cw_j+\sum c_aa=\mathbf{0}$ a nonzero $c$ would put $w_j$ in the span, while $c=0$ forces all other coefficients to vanish.`,
            String.raw`At the end, every $w_j$ belongs to $\operatorname{span}(A_s)$: either $w_j$ was added, or it lay in the span of an earlier set $A_{j-1}\subseteq A_s$. Hence $\operatorname{span}(S)\subseteq\operatorname{span}(A_s)$, so $\operatorname{span}(A_s)=V$. Thus $A_s$ is a basis of $V$ containing $I$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For columns of a matrix, extraction is the pivot-column procedure above: keep the pivot columns of the original matrix after row reduction. The extension procedure underlies completing a basis of a subspace to a basis of the whole space, a step used repeatedly in dimension theory.`,
        },
        {
          kind: 'example',
          title: 'Extending an independent set in R^3',
          body: [
            String.raw`Extend the linearly independent set $\{(1,2,1),(0,1,-1)\}$ to a basis of $\mathbb{R}^3$.`,
          ],
          solution: [
            String.raw`Use the standard spanning set $\{e_1,e_2,e_3\}$. First test whether $e_1$ lies in the span of $u_1=(1,2,1)$ and $u_2=(0,1,-1)$. If $a(1,2,1)+b(0,1,-1)=(1,0,0)$, then $a=1$, the second coordinate gives $2+b=0$ so $b=-2$, and the third coordinate would be $1-b=3\ne0$. Hence $e_1\notin\operatorname{span}(u_1,u_2)$, and we add $e_1$.`,
            String.raw`Now solve
$$
c_1(1,2,1)+c_2(0,1,-1)+c_3(1,0,0)=(x,y,z).
$$
The equations are $c_1+c_3=x$, $2c_1+c_2=y$, and $c_1-c_2=z$. From the third, $c_2=c_1-z$; substituting into the second gives $3c_1-z=y$, so
$$
c_1=\frac{y+z}{3}, \qquad c_2=\frac{y-2z}{3}, \qquad c_3=x-\frac{y+z}{3}.
$$
Thus every $(x,y,z)\in\mathbb{R}^3$ is a combination of $u_1,u_2,e_1$, and setting $(x,y,z)=(0,0,0)$ gives $c_1=c_2=c_3=0$. Hence $\{(1,2,1),(0,1,-1),e_1\}$ is a basis of $\mathbb{R}^3$. The remaining standard vectors would be skipped: for example $e_2=\frac13u_1+\frac13u_2-\frac13e_1$.`,
          ],
        },
      ],
    },
    {
      id: 'pitfalls-and-summary',
      heading: 'Common Pitfalls and Summary',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Several mistakes recur when working with bases. Keeping them in mind prevents most errors in computation and in proofs.`,
        },
        {
          kind: 'list',
          items: [
            String.raw`Independent is not enough: $\{(1,0),(0,1)\}$ in $\mathbb{R}^3$ is independent but does not span $\mathbb{R}^3$.`,
            String.raw`Spanning is not enough: $\{(1,0),(0,1),(1,1)\}$ spans $\mathbb{R}^2$ but is linearly dependent.`,
            String.raw`A basis cannot contain $\mathbf{0}$, and a collection containing $\mathbf{0}$ is automatically dependent.`,
            String.raw`In $\mathbb{F}^n$ every basis has exactly $n$ vectors; more than $n$ vectors are dependent and fewer than $n$ cannot [[span-and-generating-systems|span]].`,
            String.raw`For the column space, take the pivot columns of the original matrix $A$, not the pivot columns of the reduced row echelon form $R$; the latter are just standard vectors $e_1,\dots,e_r$. For the row space, use the nonzero rows of $R$, not those of $A$.`,
            String.raw`Changing the order of a basis does not change whether it is a basis, but it permutes the entries of every coordinate vector.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`In summary, a basis is a linearly independent spanning set, and it gives every vector a unique coordinate vector. Standard bases describe $\mathbb{F}^n$, $\mathbb{F}_n[x]$ and $M_{m\times n}(\mathbb{F})$, row reduction extracts bases of column and row spaces, finite spanning sets contain bases, and independent sets extend to bases. The next question is whether different bases of the same space can have different sizes; the answer is no in finite [[dimension|dimensions]], and that common size is the dimension.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Show that $\mathcal{B}=\{(2,1),(-1,3)\}$ is a basis of $\mathbb{R}^2$ and find the coordinates of $(5,5)$ relative to $\mathcal{B}$.`,
      answer: String.raw`Suppose $a(2,1)+b(-1,3)=(x,y)$. Then $2a-b=x$ and $a+3b=y$. From the first equation $b=2a-x$; substituting into the second gives $a+6a-3x=y$, so $a=(3x+y)/7$ and $b=(2y-x)/7$. Thus every $(x,y)$ has a unique expression, proving both spanning and independence; equivalently the determinant $2\cdot3-(-1)\cdot1=7$ is nonzero. For $(5,5)$,
$$
a=\frac{15+5}{7}=\frac{20}{7}, \qquad b=\frac{10-5}{7}=\frac{5}{7}.
$$
Check: $\frac{20}{7}(2,1)+\frac{5}{7}(-1,3)=\left(\frac{40-5}{7},\frac{20+15}{7}\right)=(5,5)$.`,
    },
    {
      prompt: String.raw`Find a basis of the plane $W=\{(x,y,z)\in\mathbb{R}^3:2x-y+z=0\}$ and state the coordinates of $(3,7,1)$ in your basis.`,
      answer: String.raw`The equation gives $y=2x+z$, so every vector of $W$ has the form
$$
(x,2x+z,z)=x(1,2,0)+z(0,1,1).
$$
Thus $\{(1,2,0),(0,1,1)\}$ spans $W$. If $c_1(1,2,0)+c_2(0,1,1)=(c_1,2c_1+c_2,c_2)=(0,0,0)$, then $c_1=0$ from the first coordinate and $c_2=0$ from the third, so the two vectors are independent. Hence they form a basis of $W$. For $(3,7,1)$ we have $2\cdot3-7+1=0$, so it lies in $W$, and the parametrization with $x=3$ and $z=1$ gives $y=7$. Its coordinates in the basis are therefore $(3,1)$.`,
    },
    {
      prompt: String.raw`For
$$
A=\begin{pmatrix} 1&1&0&2 \\ 2&1&1&3 \\ 1&0&1&1 \end{pmatrix},
$$
compute the reduced row echelon form, then give a basis of the column space and a basis of the row space. What is the rank?`,
      answer: String.raw`Row reduction:
$$
\begin{pmatrix} 1&1&0&2 \\ 2&1&1&3 \\ 1&0&1&1 \end{pmatrix}
\to
\begin{pmatrix} 1&1&0&2 \\ 0&-1&1&-1 \\ 0&-1&1&-1 \end{pmatrix}
\to
\begin{pmatrix} 1&1&0&2 \\ 0&1&-1&1 \\ 0&0&0&0 \end{pmatrix}
\to
\begin{pmatrix} 1&0&1&1 \\ 0&1&-1&1 \\ 0&0&0&0 \end{pmatrix}.
$$
The pivot columns are $1$ and $2$. A basis of the column space consists of columns $1$ and $2$ of the original matrix:
$$
\begin{pmatrix} 1\\2\\1 \end{pmatrix},\qquad \begin{pmatrix} 1\\1\\0 \end{pmatrix}.
$$
A basis of the row space consists of the nonzero rows of the reduced matrix:
$$
(1,0,1,1),\qquad (0,1,-1,1).
$$
The rank is $2$. As a check, column $3$ of $A$ is $(0,1,1)^T$ and equals $(1,2,1)^T-(1,1,0)^T$; column $4$ is $(2,3,1)^T$ and equals $(1,2,1)^T+(1,1,0)^T$.`,
    },
    {
      prompt: String.raw`Over $\mathbb{R}$, find all values of $t$ for which
$$
\mathcal{B}_t=\{(1,0,t),(0,1,1),(t,0,1)\}
$$
is a basis of $\mathbb{R}^3$.`,
      answer: String.raw`Place the vectors as columns of the matrix
$$
A_t=\begin{pmatrix} 1&0&t \\ 0&1&0 \\ t&1&1 \end{pmatrix}.
$$
Expanding the determinant along the second row gives
$$
\det(A_t)=1\cdot\det\begin{pmatrix} 1&t \\ t&1 \end{pmatrix}=1-t^2.
$$
Three vectors in $\mathbb{R}^3$ form a basis exactly when this determinant is nonzero, which happens precisely when $t\ne 1$ and $t\ne -1$. At $t=1$ or $t=-1$ the determinant is zero, so the columns are linearly dependent and do not form a basis. Hence $\mathcal{B}_t$ is a basis exactly for $t\in\mathbb{R}\setminus\{1,-1\}$.`,
    },
    {
      prompt: String.raw`Extract a basis of $\mathbb{R}^3$ from the spanning set
$$
S=\{(1,0,0),(2,1,0),(0,1,0),(1,1,1),(0,0,2)\}.
$$`,
      answer: String.raw`Form the matrix whose columns are the five vectors:
$$
A=\begin{pmatrix} 1&2&0&1&0 \\ 0&1&1&1&0 \\ 0&0&0&1&2 \end{pmatrix}.
$$
Use column $4$ as the third pivot. Subtracting row $3$ from rows $1$ and $2$ gives
$$
\begin{pmatrix} 1&2&0&0&-2 \\ 0&1&1&0&-2 \\ 0&0&0&1&2 \end{pmatrix},
$$
and subtracting twice row $2$ from row $1$ gives the reduced row echelon form
$$
\begin{pmatrix} 1&0&-2&0&2 \\ 0&1&1&0&-2 \\ 0&0&0&1&2 \end{pmatrix}.
$$
The pivot columns are $1,2,4$, so the corresponding original columns
$$
(1,0,0),\qquad (2,1,0),\qquad (1,1,1)
$$
form a basis of $\mathbb{R}^3$. Directly, these three vectors are independent because their coordinate matrix is upper triangular with diagonal entries $1,1,1$; the remaining vectors are $v_3=-2v_1+v_2$ and $v_5=2v_1-2v_2+2v_4$, confirming that they are redundant.`,
    },
    {
      prompt: String.raw`Let $\mathcal{B}=\{b_1,b_2,b_3\}$ be a basis of a [[vector-spaces-and-subspaces|vector space]] $V$. Prove that
$$
\mathcal{C}=\{b_1,\ b_1+b_2,\ b_1+b_2+b_3\}
$$
is also a basis of $V$.`,
      answer: String.raw`Write $c_1=b_1$, $c_2=b_1+b_2$, $c_3=b_1+b_2+b_3$. Each $c_i$ is a linear combination of the basis vectors, so $\operatorname{span}(\mathcal{C})\subseteq\operatorname{span}(\mathcal{B})=V$. Conversely,
$$
b_1=c_1,\qquad b_2=c_2-c_1,\qquad b_3=c_3-c_2,
$$
so every $b_i$ lies in $\operatorname{span}(\mathcal{C})$, giving $V\subseteq\operatorname{span}(\mathcal{C})$. Hence $\mathcal{C}$ spans $V$.
For independence, suppose $a_1c_1+a_2c_2+a_3c_3=\mathbf{0}$. Substituting the definitions and collecting coefficients of $b_1,b_2,b_3$ gives
$$
(a_1+a_2+a_3)b_1+(a_2+a_3)b_2+a_3b_3=\mathbf{0}.
$$
Since $\mathcal{B}$ is independent, $a_3=0$, then $a_2+a_3=0$ gives $a_2=0$, and then $a_1+a_2+a_3=0$ gives $a_1=0$. Thus $\mathcal{C}$ is linearly independent. Being linearly independent and spanning, $\mathcal{C}$ is a basis of $V$.`,
    },
  ],
  takeaways: [
    String.raw`A basis is a linearly independent spanning set, and it is both a minimal generating set and a maximal linearly independent set.`,
    String.raw`Relative to an ordered basis, every vector has a unique [[coordinate-and-matrix-representation#ordered-bases-and-coordinate-vectors|coordinate vector]], and the coordinate map preserves addition and scalar multiplication.`,
    String.raw`Standard bases include $\{e_1,\dots,e_n\}$ for $\mathbb{F}^n$, $\{1,x,\dots,x^n\}$ for $\mathbb{F}_n[x]$, and the [[matrices|matrix units]] $E_{ij}$ for $M_{m\times n}(\mathbb{F})$.`,
    String.raw`The pivot columns of $A$ form a basis of its column space, while the nonzero rows of the reduced row echelon form form a basis of its row space.`,
    String.raw`A finite spanning set contains a basis by deleting redundant vectors, and every [[linear-dependence-and-independence|linearly independent]] set in a finitely spanned space extends to a basis.`,
  ],
};
