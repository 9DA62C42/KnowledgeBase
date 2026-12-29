// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const linearDependenceAndIndependence: Note = {
  slug: 'linear-dependence-and-independence',
  order: 7,
  stage: 2,
  title: 'Linear Dependence and Independence',
  summary: 'Linear independence is the condition that no vector in a set is a redundant combination of the others. This note defines dependence and independence, proves their main characterizations, and develops row-reduction tests and geometric criteria in the plane and in space.',
  keywords: [
    'linear independence',
    'linear dependence',
    'linear relation',
    'linearly independent',
    'linearly dependent',
    'proportional vectors',
    'coplanar vectors',
    'determinant criterion',
    'row reduction',
    'homogeneous system',
    'rank criterion',
    'sequential criterion',
    'function space',
    'polynomial independence',
    'dependence relations',
  ],
  prerequisites: ['span-and-generating-systems'],
  seeAlso: ['basis', 'dimension', 'linear-transformations'],
  sections: [
    {
      id: 'linear-relations-and-definitions',
      heading: 'Linear Relations, Dependence, and Independence',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A generating system may contain vectors that are already built from the others. If a vector $\mathbf{v}_j$ lies in the span of the remaining vectors, then removing $\mathbf{v}_j$ does not shrink the span: every combination that used $\mathbf{v}_j$ can be rewritten using the others. A set with no such redundancy is called linearly independent, and the precise notion that detects redundancy is the linear relation.`,
        },
        {
          kind: 'definition',
          title: 'Linear relation',
          body: [
            String.raw`Let $V$ be a vector space over a field $\mathbb{F}$. A linear relation among vectors in a subset $S\subseteq V$ is an equation
$$
c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k=\mathbf{0}
$$
with $k\ge1$, distinct vectors $\mathbf{v}_1,\dots,\mathbf{v}_k\in S$, and scalars $c_1,\dots,c_k\in\mathbb{F}$. The relation is trivial if $c_1=\cdots=c_k=0$ and nontrivial otherwise.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Linear dependence and independence',
          body: [
            String.raw`A subset $S\subseteq V$ is linearly dependent if there exists at least one nontrivial linear relation among elements of $S$. Otherwise $S$ is linearly independent: the only way to combine finitely many distinct members of $S$ to obtain $\mathbf{0}$ is to give every coefficient the value $0$. The empty set is linearly independent, because it contains no nonempty list of vectors on which to build a relation.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For a finite ordered list $\mathbf{v}_1,\dots,\mathbf{v}_k$ the same language is used: the list is linearly dependent if there are scalars $c_1,\dots,c_k$, not all zero, with $c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k=\mathbf{0}$, and otherwise it is independent. For a list with distinct entries this matches the set definition. A list that repeats a vector is automatically dependent, since $1\mathbf{v}+(-1)\mathbf{v}=\mathbf{0}$ has nonzero coefficients. For a general subset $S$, only finite relations are allowed, so $S$ is dependent as soon as some finite subset of $S$ is dependent.`,
        },
      ],
    },
    {
      id: 'dependent-sets-and-combinations',
      heading: 'Dependent Sets and Linear Combinations',
      blocks: [
        {
          kind: 'theorem',
          title: 'Dependence means one vector is a combination of the others',
          body: [
            String.raw`Let $S$ be a subset of a vector space $V$ over $\mathbb{F}$. Then $S$ is linearly dependent if and only if there is a vector $\mathbf{v}\in S$ such that $\mathbf{v}\in\operatorname{span}(S\setminus\{\mathbf{v}\})$. In other words, $S$ is dependent exactly when some member of $S$ is a linear combination of finitely many other members of $S$. For a list with distinct entries, this says that the list is dependent if and only if at least one of its vectors is a linear combination of the remaining ones.`,
          ],
          proof: [
            String.raw`Suppose first that $S$ is dependent, and choose a nontrivial relation $c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k=\mathbf{0}$ with distinct $\mathbf{v}_1,\dots,\mathbf{v}_k\in S$. Some coefficient is nonzero; choose $j$ with $c_j\ne0$. Then
$$
\mathbf{v}_j=\sum_{i\ne j}\left(-\frac{c_i}{c_j}\right)\mathbf{v}_i,
$$
so $\mathbf{v}_j$ lies in $\operatorname{span}(S\setminus\{\mathbf{v}_j\})$.

Conversely, suppose $\mathbf{v}\in S$ satisfies $\mathbf{v}\in\operatorname{span}(S\setminus\{\mathbf{v}\})$. Then
$$
\mathbf{v}=d_1\mathbf{w}_1+\cdots+d_\ell\mathbf{w}_\ell
$$
for some distinct $\mathbf{w}_1,\dots,\mathbf{w}_\ell\in S\setminus\{\mathbf{v}\}$ (take $\ell=0$ if $\mathbf{v}=\mathbf{0}$). Moving everything to one side gives
$$
\mathbf{v}-d_1\mathbf{w}_1-\cdots-d_\ell\mathbf{w}_\ell=\mathbf{0},
$$
a linear relation among elements of $S$ whose coefficient of $\mathbf{v}$ is $1\ne0$. This relation is nontrivial, so $S$ is dependent.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'The zero vector and singletons',
          body: [
            String.raw`Let $V$ be a vector space over a field $\mathbb{F}$. (a) Any subset $S\subseteq V$ that contains $\mathbf{0}$ is linearly dependent. (b) The empty set is linearly independent, and for $\mathbf{v}\in V$ the singleton $\{\mathbf{v}\}$ is linearly independent if and only if $\mathbf{v}\ne\mathbf{0}$.`,
          ],
          proof: [
            String.raw`(a) If $\mathbf{0}\in S$, then $1\cdot\mathbf{0}=\mathbf{0}$ is a linear relation in $S$ with coefficient $1\ne0$, so it is nontrivial and $S$ is dependent.

(b) The empty set has no elements, so it admits no nontrivial relation and is independent. For $\{\mathbf{v}\}$, the only possible relations are $c\mathbf{v}=\mathbf{0}$ with $c\in\mathbb{F}$. The basic scalar law says $c\mathbf{v}=\mathbf{0}$ implies $c=0$ or $\mathbf{v}=\mathbf{0}$. If $\mathbf{v}=\mathbf{0}$, then $1\mathbf{v}=\mathbf{0}$ is nontrivial and $\{\mathbf{v}\}$ is dependent. If $\mathbf{v}\ne\mathbf{0}$, then every relation $c\mathbf{v}=\mathbf{0}$ forces $c=0$, so all relations are trivial and $\{\mathbf{v}\}$ is independent.`,
          ],
        },
        {
          kind: 'example',
          title: 'Polynomials and a hidden relation',
          body: [
            String.raw`(a) Show that $\{1,x,x^2\}$ is linearly independent in $\mathbb{F}[x]$ for every field $\mathbb{F}$. (b) Show that $\{1+x+x^2,\ 1+2x+3x^2,\ 1-x^2\}$ is linearly dependent and exhibit a nontrivial relation. (c) Is $\{1,\ 1+x,\ (1+x)^2\}$ linearly independent over $\mathbb{F}_2$?`,
          ],
          solution: [
            String.raw`(a) A relation $a\cdot1+b\cdot x+c\cdot x^2=\mathbf{0}$ means the polynomial $a+bx+cx^2$ is the zero polynomial. Equality of polynomials is coefficientwise, so $a=b=c=0$. Hence the only relation is trivial and $\{1,x,x^2\}$ is independent.

(b) Direct computation gives
$$
2(1+x+x^2)-(1+2x+3x^2)-(1-x^2)=(2-1-1)+(2-2)x+(2-3+1)x^2=\mathbf{0}.
$$
The coefficients $2,-1,-1$ are not all zero, so the set is dependent. The same computation gives a nontrivial relation in every field: if $2=0$, then $-1=1\ne0$, so the coefficients are still not all zero.

(c) Over $\mathbb{F}_2$ we have $2=0$, so $(1+x)^2=1+2x+x^2=1+x^2$. A relation
$$
a\cdot1+b(1+x)+c(1+x)^2=(a+b+c)+bx+cx^2=\mathbf{0}
$$
forces $c=0$ from the $x^2$-coefficient, then $b=0$ from the $x$-coefficient, then $a=0$ from the constant term. Hence $\{1,1+x,(1+x)^2\}$ is linearly independent over $\mathbb{F}_2$ (and, by the same comparison of coefficients, over every field).`,
          ],
        },
      ],
    },
    {
      id: 'hereditary-properties-and-sequential-criterion',
      heading: 'Hereditary Properties and the Sequential Criterion',
      blocks: [
        {
          kind: 'theorem',
          title: 'Subsets and supersets',
          body: [
            String.raw`Let $S\subseteq T$ be subsets of a vector space $V$ over $\mathbb{F}$. (a) If $T$ is linearly independent, then $S$ is linearly independent. (b) If $S$ is linearly dependent, then $T$ is linearly dependent.`,
          ],
          proof: [
            String.raw`(a) Any linear relation among elements of $S$ is also a linear relation among elements of $T$, because every element of $S$ belongs to $T$. If $T$ is independent, every relation in $T$ has all coefficients zero, so the same is true of every relation in $S$; hence $S$ is independent.

(b) A nontrivial relation among elements of $S$ uses vectors and coefficients that also belong to $T$, so it is a nontrivial relation in $T$. Hence $T$ is dependent.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Contrapositive reading',
          body: [
            String.raw`Part (b) is the contrapositive of part (a): if $T$ is independent, then every subset $S\subseteq T$ is independent. Notice that the converses fail. A dependent set may contain independent subsets, and an independent set may sit inside a dependent one; the two vectors $(1,0)$ and $(2,0)$ form a dependent set, while each singleton is independent.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Sequential criterion',
          body: [
            String.raw`Let $\mathbf{v}_1,\dots,\mathbf{v}_k$ be vectors in a vector space $V$ over $\mathbb{F}$. Then the list $\mathbf{v}_1,\dots,\mathbf{v}_k$ is linearly independent if and only if:

(1) $\mathbf{v}_1\ne\mathbf{0}$, and

(2) for each $j=2,\dots,k$, the vector $\mathbf{v}_j$ does not lie in $\operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_{j-1}\}$.`,
          ],
          proof: [
            String.raw`Assume first that the list is independent. If $\mathbf{v}_1=\mathbf{0}$, then $1\cdot\mathbf{v}_1=\mathbf{0}$ is a nontrivial relation, a contradiction; so $\mathbf{v}_1\ne\mathbf{0}$. If for some $j\ge2$ we had $\mathbf{v}_j\in\operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_{j-1}\}$, then
$$
\mathbf{v}_j=c_1\mathbf{v}_1+\cdots+c_{j-1}\mathbf{v}_{j-1},
$$
and moving $\mathbf{v}_j$ to the left gives
$$
c_1\mathbf{v}_1+\cdots+c_{j-1}\mathbf{v}_{j-1}-\mathbf{v}_j=\mathbf{0}.
$$
The coefficient of $\mathbf{v}_j$ is $-1\ne0$, so this is a nontrivial relation, contradicting independence.

Conversely, assume (1) and (2), and suppose $c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k=\mathbf{0}$ with some coefficient nonzero. Let $j$ be the largest index with $c_j\ne0$. If $j=1$, then $c_1\mathbf{v}_1=\mathbf{0}$ with $c_1\ne0$, so $\mathbf{v}_1=\mathbf{0}$, contradicting (1). If $j\ge2$, then all terms with index larger than $j$ have coefficient zero, so
$$
\mathbf{v}_j=\sum_{i=1}^{j-1}\left(-\frac{c_i}{c_j}\right)\mathbf{v}_i\in\operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_{j-1}\},
$$
contradicting (2). Therefore all coefficients are zero and the list is independent.`,
          ],
        },
        {
          kind: 'example',
          title: 'Building an independent list step by step',
          body: [
            String.raw`Show that $\mathbf{v}_1=(1,0,0)$, $\mathbf{v}_2=(0,1,1)$, and $\mathbf{v}_3=(1,1,2)$ are linearly independent in $\mathbb{R}^3$, whereas replacing $\mathbf{v}_3$ by $\mathbf{w}=(1,1,1)$ makes the list dependent.`,
          ],
          solution: [
            String.raw`First, $\mathbf{v}_1=(1,0,0)\ne\mathbf{0}$. Next,
$$
\operatorname{span}\{\mathbf{v}_1\}=\{(t,0,0):t\in\mathbb{R}\},
$$
and $\mathbf{v}_2=(0,1,1)$ is not of this form because its second coordinate is $1\ne0$. Thus $\mathbf{v}_2\notin\operatorname{span}\{\mathbf{v}_1\}$.

Next,
$$
\operatorname{span}\{\mathbf{v}_1,\mathbf{v}_2\}=\{s(1,0,0)+t(0,1,1):s,t\in\mathbb{R}\}=\{(s,t,t):s,t\in\mathbb{R}\}.
$$
Every vector in this span has equal second and third coordinates. For $\mathbf{v}_3=(1,1,2)$ those coordinates are $1$ and $2$, which differ, so $\mathbf{v}_3\notin\operatorname{span}\{\mathbf{v}_1,\mathbf{v}_2\}$. By the sequential criterion, $\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3$ are linearly independent.

For $\mathbf{w}=(1,1,1)$ we have $\mathbf{w}=(1,0,0)+(0,1,1)=\mathbf{v}_1+\mathbf{v}_2$, so $\mathbf{w}\in\operatorname{span}\{\mathbf{v}_1,\mathbf{v}_2\}$. The criterion fails at the third step, and indeed $\mathbf{v}_1+\mathbf{v}_2-\mathbf{w}=\mathbf{0}$ is a nontrivial relation.`,
          ],
        },
      ],
    },
    {
      id: 'checking-independence-by-row-reduction',
      heading: 'Checking Independence by Row Reduction',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Let $\mathbf{v}_1,\dots,\mathbf{v}_n\in\mathbb{F}^m$ and let $A$ be the $m\times n$ matrix whose columns are these vectors. A relation $c_1\mathbf{v}_1+\cdots+c_n\mathbf{v}_n=\mathbf{0}$ is exactly the homogeneous system $A\mathbf{x}=\mathbf{0}$ with $\mathbf{x}=(c_1,\dots,c_n)^T$. Independence is therefore a question about the solutions of a homogeneous linear system, and row reduction answers it mechanically.`,
        },
        {
          kind: 'theorem',
          title: 'Column independence criterion',
          body: [
            String.raw`Let $A$ be an $m\times n$ matrix over a field $\mathbb{F}$. The following are equivalent:

(1) the $n$ columns of $A$ are linearly independent;

(2) the homogeneous system $A\mathbf{x}=\mathbf{0}$ has only the zero solution $\mathbf{x}=\mathbf{0}$;

(3) $\operatorname{rank}A=n$, that is, every column of $A$ is a pivot column in the reduced row echelon form of $A$.`,
          ],
          proof: [
            String.raw`Write $A=[\mathbf{a}_1\ \cdots\ \mathbf{a}_n]$ and $\mathbf{x}=(c_1,\dots,c_n)^T$. Then $A\mathbf{x}=c_1\mathbf{a}_1+\cdots+c_n\mathbf{a}_n$, so $A\mathbf{x}=\mathbf{0}$ is precisely the relation $c_1\mathbf{a}_1+\cdots+c_n\mathbf{a}_n=\mathbf{0}$. A nonzero solution is therefore exactly a nontrivial relation among the columns, which proves (1)$\iff$(2).

For (2)$\iff$(3), reduce $A$ to its reduced row echelon form $R$. Row operations preserve the solution set, so $A\mathbf{x}=\mathbf{0}$ and $R\mathbf{x}=\mathbf{0}$ have the same solutions, and $\operatorname{rank}A$ is the number of pivots of $R$. If $\operatorname{rank}A=n$, then all $n$ columns of $R$ contain pivots, so there are no free variables and the only solution is $\mathbf{x}=\mathbf{0}$. Conversely, if $\operatorname{rank}A<n$, then some column of $R$ has no pivot and corresponds to a free variable $t$. Set $t=1$, set any other free variables to $0$, and solve for the pivot variables from $R\mathbf{x}=\mathbf{0}$; this produces a nonzero solution of $R\mathbf{x}=\mathbf{0}$, hence of $A\mathbf{x}=\mathbf{0}$. Thus (2) holds if and only if $\operatorname{rank}A=n$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'More vectors than coordinates',
          body: [
            String.raw`An $m\times n$ matrix has at most $m$ pivots, so $\operatorname{rank}A\le m$. If $n>m$, then $\operatorname{rank}A\le m<n$ automatically, and the columns are linearly dependent. Thus any list of more than $m$ vectors in $\mathbb{F}^m$ is linearly dependent.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The practical procedure is short: form the matrix $A$ with the given vectors as columns, row reduce $A$ to reduced row echelon form (no augmented column is needed for a homogeneous system), and check whether every column has a pivot. If every column is a pivot column, the vectors are independent. If some column is free, set that free variable to $1$ and the other free variables to $0$, solve for the pivot variables, and the resulting vector gives the coefficients of a nontrivial relation.`,
        },
        {
          kind: 'example',
          title: String.raw`Row reduction in $\mathbb{R}^4$`,
          body: [
            String.raw`Test $\mathbf{v}_1=(1,2,1,0)$, $\mathbf{v}_2=(0,1,0,1)$, $\mathbf{v}_3=(2,3,2,-1)$ for linear independence, and test $\mathbf{w}_1=(1,1,0,2)$, $\mathbf{w}_2=(0,1,1,1)$, $\mathbf{w}_3=(1,0,1,0)$ as well.`,
          ],
          solution: [
            String.raw`For the first list, form the $4\times3$ matrix with the vectors as columns:
$$
A=\begin{pmatrix}1&0&2\\2&1&3\\1&0&2\\0&1&-1\end{pmatrix}.
$$
Subtract row 1 from row 3 to get a row of zeros. Subtract twice row 1 from row 2 to get $(0,1,-1)$ in row 2; row 4 is already $(0,1,-1)$, so subtracting row 2 from row 4 gives another zero row. Hence $A$ reduces to
$$
\begin{pmatrix}1&0&2\\0&1&-1\\0&0&0\\0&0&0\end{pmatrix}.
$$
There are only two pivots, so $\operatorname{rank}A=2<3$; the columns are linearly dependent. The pivot equations are $c_1+2c_3=0$ and $c_2-c_3=0$. Taking the free variable $c_3=1$ gives $c_1=-2$ and $c_2=1$, so
$$
-2\mathbf{v}_1+\mathbf{v}_2+\mathbf{v}_3=\mathbf{0},\qquad\text{that is,}\qquad \mathbf{v}_3=2\mathbf{v}_1-\mathbf{v}_2.
$$
Check: $2(1,2,1,0)-(0,1,0,1)=(2,3,2,-1)=\mathbf{v}_3$.

For the second list, form
$$
W=\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\\2&1&0\end{pmatrix}.
$$
Subtract row 1 from row 2 and twice row 1 from row 4:
$$
\begin{pmatrix}1&0&1\\0&1&-1\\0&1&1\\0&1&-2\end{pmatrix}.
$$
Subtract row 2 from rows 3 and 4:
$$
\begin{pmatrix}1&0&1\\0&1&-1\\0&0&2\\0&0&-1\end{pmatrix}.
$$
There are pivots in columns 1, 2, and 3, so $\operatorname{rank}W=3$. Since $W$ has three columns, every column is a pivot column and the vectors $\mathbf{w}_1,\mathbf{w}_2,\mathbf{w}_3$ are linearly independent. Solving explicitly, $2c_3=0$ and $-c_3=0$ give $c_3=0$, then $c_2=0$ and $c_1=0$.`,
          ],
        },
      ],
    },
    {
      id: 'geometric-criteria-in-the-plane-and-in-space',
      heading: 'Geometric Criteria in the Plane and in Space',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`In $\mathbb{R}^2$ and $\mathbb{R}^3$ linear dependence has a direct geometric reading. Two vectors are dependent when they point along the same line through the origin, and three vectors in space are dependent when they lie in the same plane through the origin.`,
        },
        {
          kind: 'theorem',
          title: String.raw`Geometric criteria in $\mathbb{R}^2$ and $\mathbb{R}^3$`,
          body: [
            String.raw`Let $\mathbf{u},\mathbf{v},\mathbf{w}\in\mathbb{R}^3$.

(a) Two vectors in $\mathbb{R}^2$ or $\mathbb{R}^3$ are linearly dependent if and only if one is a scalar multiple of the other, which includes the case where one of them is $\mathbf{0}$.

(b) The ordered list $(\mathbf{u},\mathbf{v},\mathbf{w})$ in $\mathbb{R}^3$ is linearly dependent if and only if the three vectors are coplanar, meaning that all three lie in a single plane through the origin (repetitions are allowed). Equivalently, writing the vectors as the columns of a $3\times3$ matrix,
$$
\det\begin{pmatrix}u_1&v_1&w_1\\u_2&v_2&w_2\\u_3&v_3&w_3\end{pmatrix}=0.
$$

(c) Any four vectors in $\mathbb{R}^3$ are linearly dependent, and hence any set of more than three vectors in $\mathbb{R}^3$ is linearly dependent.`,
          ],
          proof: [
            String.raw`(a) If $\mathbf{u}=a\mathbf{v}$ or $\mathbf{v}=a\mathbf{u}$, then $\mathbf{u}-a\mathbf{v}=\mathbf{0}$ or $\mathbf{v}-a\mathbf{u}=\mathbf{0}$ is a nontrivial relation. Conversely, suppose $a\mathbf{u}+b\mathbf{v}=\mathbf{0}$ with $(a,b)\ne(0,0)$. If $b\ne0$, then $\mathbf{v}=-(a/b)\mathbf{u}$; if $b=0$, then $a\ne0$ and $\mathbf{u}=\mathbf{0}=0\cdot\mathbf{v}$.

(b) If $\mathbf{u}$ and $\mathbf{v}$ are dependent, there is a nontrivial relation $a\mathbf{u}+b\mathbf{v}=\mathbf{0}$; adding the zero coefficient to $\mathbf{w}$ gives a nontrivial relation $a\mathbf{u}+b\mathbf{v}+0\mathbf{w}=\mathbf{0}$, so the ordered list $(\mathbf{u},\mathbf{v},\mathbf{w})$ is dependent. Also the determinant vanishes because $\mathbf{u}\times\mathbf{v}=\mathbf{0}$, and a plane through the origin containing $\operatorname{span}(\mathbf{u},\mathbf{v})$ and $\mathbf{w}$ always exists. Now suppose $\mathbf{u}$ and $\mathbf{v}$ are independent. They span a plane $P$ through the origin. If $\mathbf{w}\in\operatorname{span}\{\mathbf{u},\mathbf{v}\}=P$, then the ordered list $(\mathbf{u},\mathbf{v},\mathbf{w})$ is dependent. Conversely, in a nontrivial relation $a\mathbf{u}+b\mathbf{v}+c\mathbf{w}=\mathbf{0}$, the coefficient $c$ cannot be zero because $\mathbf{u}$ and $\mathbf{v}$ are independent; hence $c\ne0$ and $\mathbf{w}\in\operatorname{span}\{\mathbf{u},\mathbf{v}\}=P$. Thus the ordered list $(\mathbf{u},\mathbf{v},\mathbf{w})$ is dependent if and only if $\mathbf{w}\in P$. Any plane through the origin containing $\mathbf{u}$ and $\mathbf{v}$ must equal $P$, so this is exactly the condition that the three vectors are coplanar.

For the determinant, expanding along the first column shows that
$$
\det[\mathbf{u}\ \mathbf{v}\ \mathbf{w}]=\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}).
$$
By the cyclic symmetry of the scalar triple product, this also equals $\mathbf{w}\cdot(\mathbf{u}\times\mathbf{v})$. When $\mathbf{u}$ and $\mathbf{v}$ are independent, $\mathbf{n}=\mathbf{u}\times\mathbf{v}$ is a nonzero normal vector to $P$, and the plane $P$ has equation $\mathbf{n}\cdot\mathbf{x}=0$. Hence $\det[\mathbf{u}\ \mathbf{v}\ \mathbf{w}]=\mathbf{w}\cdot\mathbf{n}=0$ if and only if $\mathbf{w}\in P$, proving the determinant criterion in this case. When $\mathbf{u}$ and $\mathbf{v}$ are dependent, both sides vanish, as already noted.

(c) Let $A$ be the $3\times n$ matrix whose columns are $n\ge4$ vectors in $\mathbb{R}^3$. Its reduced row echelon form has at most three pivot columns because it has only three rows, so at least one of the $n$ columns is not a pivot column. By the column independence criterion, the columns are linearly dependent. Any larger set contains four vectors as a subset, so it is dependent as well.`,
          ],
        },
        {
          kind: 'example',
          title: 'Coplanarity and determinants',
          body: [
            String.raw`Test whether $\mathbf{v}_1=(1,2,0)$, $\mathbf{v}_2=(0,1,3)$, $\mathbf{v}_3=(1,3,3)$ are linearly independent in $\mathbb{R}^3$, and test $\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_4=(1,3,4)$ as well.`,
          ],
          solution: [
            String.raw`Form the matrix with $\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3$ as columns and expand its determinant along the first row:
$$
\det\begin{pmatrix}1&0&1\\2&1&3\\0&3&3\end{pmatrix}
=1\cdot\det\begin{pmatrix}1&3\\3&3\end{pmatrix}-0\cdot\det\begin{pmatrix}2&3\\0&3\end{pmatrix}+1\cdot\det\begin{pmatrix}2&1\\0&3\end{pmatrix}
=1(3-9)+1(6-0)=0.
$$
The determinant vanishes, so the three vectors are linearly dependent (coplanar). Indeed,
$$
\mathbf{v}_1+\mathbf{v}_2=(1,2,0)+(0,1,3)=(1,3,3)=\mathbf{v}_3,
$$
which gives the nontrivial relation $\mathbf{v}_1+\mathbf{v}_2-\mathbf{v}_3=\mathbf{0}$.

For $\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_4$, replace the third column and compute again:
$$
\det\begin{pmatrix}1&0&1\\2&1&3\\0&3&4\end{pmatrix}
=1(1\cdot4-3\cdot3)+1(2\cdot3-1\cdot0)=(4-9)+6=1\ne0.
$$
The determinant is nonzero, so $\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_4$ are linearly independent; geometrically they are not coplanar.`,
          ],
        },
        {
          kind: 'remark',
          title: 'A glimpse of dimension',
          body: [
            String.raw`The fact that every four vectors in $\mathbb{R}^3$ are dependent is a first glimpse of dimension: a space can support only a bounded number of linearly independent directions, and for $\mathbb{R}^3$ that bound is $3$. The general theory of dimension makes this idea precise.`,
          ],
        },
      ],
    },
    {
      id: 'function-spaces-and-changing-fields',
      heading: 'Function Spaces and Changing Fields',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Dependence is not limited to coordinate vectors or polynomials. In a space of functions, any identity relating the functions gives a linear relation, and proving independence requires showing that no such identity exists.`,
        },
        {
          kind: 'example',
          title: 'Trigonometric functions',
          body: [
            String.raw`In the space of all functions $\mathbb{R}\to\mathbb{R}$: (a) show that $\{\sin^2 x,\cos^2 x,1\}$ is linearly dependent; (b) show that $\{1,\cos x,\cos 2x\}$ is linearly independent.`,
          ],
          solution: [
            String.raw`(a) For every real $x$,
$$
\sin^2 x+\cos^2 x=1,
$$
so $1\cdot\sin^2 x+1\cdot\cos^2 x+(-1)\cdot1$ is the zero function. The coefficients $1,1,-1$ are not all zero, so the three functions are linearly dependent. Similarly, $\sin 2x=2\sin x\cos x$ shows that $\{\sin x\cos x,\sin 2x\}$ is dependent.

(b) Suppose $a\cdot1+b\cos x+c\cos 2x=0$ for every real $x$. Evaluating at three values of $x$ gives:
$$
\begin{aligned}
x=0:&\qquad a+b+c=0,\\
x=\frac{\pi}{2}:&\qquad a-c=0,\\
x=\pi:&\qquad a-b+c=0.
\end{aligned}
$$
Here $\cos 0=1$, $\cos(\pi/2)=0$, $\cos\pi=-1$, and $\cos 2x$ takes the values $1,-1,1$ at $x=0,\pi/2,\pi$, respectively. The second equation gives $a=c$. Substituting into the first gives $2a+b=0$, and substituting into the third gives $2a-b=0$. Adding these two equations yields $4a=0$, so $a=0$; then $c=0$ and $b=0$. Thus every relation is trivial and $\{1,\cos x,\cos 2x\}$ is linearly independent.`,
          ],
        },
        {
          kind: 'example',
          title: 'Dependence depends on the field',
          body: [
            String.raw`Consider $\mathbf{v}_1=(1,1)$ and $\mathbf{v}_2=(1,-1)$ in $\mathbb{F}^2$. Are they linearly independent over $\mathbb{R}$? Over $\mathbb{F}_2$? Over $\mathbb{F}_3$?`,
          ],
          solution: [
            String.raw`Suppose $a\mathbf{v}_1+b\mathbf{v}_2=\mathbf{0}$ in $\mathbb{F}^2$. Comparing coordinates gives
$$
a+b=0,\qquad a-b=0.
$$
Adding the two equations gives $2a=0$, and subtracting them gives $2b=0$. Over $\mathbb{R}$ (and over any field in which $2\ne0$, such as $\mathbb{Q}$, $\mathbb{C}$, or $\mathbb{F}_3$), this forces $a=b=0$. Hence $\{\mathbf{v}_1,\mathbf{v}_2\}$ is linearly independent over these fields.

Over $\mathbb{F}_2$ we have $-1=1$, so $\mathbf{v}_2=(1,1)=\mathbf{v}_1$. Then
$$
\mathbf{v}_1+\mathbf{v}_2=(1,1)+(1,1)=(0,0),
$$
a nontrivial relation with coefficients $1,1$; the vectors are linearly dependent over $\mathbb{F}_2$. Equivalently, the $2\times2$ determinant with these vectors as columns is $-2$, which vanishes exactly when $2=0$ in the field.`,
          ],
        },
      ],
    },
    {
      id: 'common-pitfalls-and-summary',
      heading: 'Common Pitfalls and Summary',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`To test a finite list $\mathbf{v}_1,\dots,\mathbf{v}_n$ for independence, form the matrix with the vectors as columns, row reduce, and check whether every column is a pivot column. Pivot in every column means independent; a free column produces a nontrivial relation by setting that free variable to $1$. The following errors are common when using the definition directly.`,
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`Assuming a dependent set must contain $\mathbf{0}$: the set $\{(1,0),(2,0)\}$ in $\mathbb{R}^2$ is dependent because $2(1,0)-(2,0)=\mathbf{0}$, yet neither vector is zero.`,
            String.raw`Checking only that vectors are pairwise non-proportional: for three or more vectors this is not enough. The vectors $(1,2,0)$, $(0,1,3)$, and $(1,3,3)$ are pairwise non-proportional, yet the third is the sum of the first two.`,
            String.raw`Confusing one relation with all relations: exhibiting a single nontrivial relation proves dependence, but independence requires proving that every relation has all coefficients zero.`,
            String.raw`Repeating vectors in a list: $(\mathbf{v},\mathbf{v})$ is dependent because $\mathbf{v}-\mathbf{v}=\mathbf{0}$, while a set does not record repetitions.`,
            String.raw`Ignoring the [[fields-and-finite-fields|field]]: in $\mathbb{F}_2$ we have $1+1=0$ and $-1=1$, so signs and the number $2$ can disappear; a relation over $\mathbb{R}$ may become trivial or a new relation may appear over another field.`,
            String.raw`Looking for a relation among more than $m$ vectors in $\mathbb{F}^m$: such a list is automatically dependent because $\operatorname{rank}A\le m$ for an $m\times n$ matrix with $n>m$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Dependence and spanning are complementary ideas. A generating system can be trimmed until no vector is redundant, and a linearly independent generating system is called a [[basis|basis]]; bases, [[dimension|dimension]], and their many applications are developed in later notes.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Determine whether each list is linearly independent in $\mathbb{R}^3$: (a) $(1,2,3),(2,4,6)$; (b) $(1,2,3),(2,4,5)$.`,
      answer: String.raw`(a) The second vector is twice the first, so
$$
2(1,2,3)-(2,4,6)=(0,0,0)
$$
is a nontrivial relation with coefficients $2,-1$. The list is linearly dependent.

(b) Suppose $a(1,2,3)+b(2,4,5)=(0,0,0)$. Comparing coordinates gives
$$
a+2b=0,\qquad 2a+4b=0,\qquad 3a+5b=0.
$$
The first equation gives $a=-2b$; substituting into the third gives $3(-2b)+5b=-b=0$, so $b=0$ and then $a=0$. The only relation is trivial, so the two vectors are linearly independent.`,
    },
    {
      prompt: String.raw`Use the determinant criterion (or row reduction) to decide whether $(1,2,0)$, $(3,1,1)$, and $(0,5,1)$ are linearly independent in $\mathbb{R}^3$.`,
      answer: String.raw`Form the matrix with these vectors as columns:
$$
A=\begin{pmatrix}1&3&0\\2&1&5\\0&1&1\end{pmatrix}.
$$
Expanding along the first row,
$$
\det A=1\cdot\det\begin{pmatrix}1&5\\1&1\end{pmatrix}-3\cdot\det\begin{pmatrix}2&5\\0&1\end{pmatrix}+0
=1(1-5)-3(2-0)=-4-6=-10.
$$
Since $\det A=-10\ne0$, the three vectors are linearly independent. Row reduction agrees: subtracting twice row 1 from row 2 gives $(0,-5,5)$ in row 2; adding five times row 3 to that row gives $(0,0,10)$, so the matrix has pivots in all three columns and rank $3$.`,
    },
    {
      prompt: String.raw`Which of the following sets of functions $\mathbb{R}\to\mathbb{R}$ are linearly dependent? When a set is dependent, exhibit a nontrivial relation. (a) $\{1,e^x,e^{2x}\}$; (b) $\{\sin^2 x,\cos^2 x,\cos 2x\}$.`,
      answer: String.raw`(a) Suppose $a+be^x+ce^{2x}=0$ for every real $x$. Evaluating at $x=0$, $x=\ln 2$, and $x=\ln 3$ gives
$$
a+b+c=0,\qquad a+2b+4c=0,\qquad a+3b+9c=0.
$$
Subtracting the first equation from the second gives $b+3c=0$, and subtracting the second from the third gives $b+5c=0$. Subtracting these gives $2c=0$, so $c=0$; then $b=0$ and $a=0$. Hence $\{1,e^x,e^{2x}\}$ is linearly independent.

(b) For every real $x$, $\cos 2x=\cos^2 x-\sin^2 x$, so
$$
\sin^2 x-\cos^2 x+\cos 2x=0.
$$
The coefficients $1,-1,1$ are not all zero, so the set is linearly dependent.`,
    },
    {
      prompt: String.raw`Test the polynomials $2-x$, $1+x^2$, and $x-x^2$ for linear independence over $\mathbb{R}$ and over $\mathbb{F}_3$.`,
      answer: String.raw`Suppose
$$
a(2-x)+b(1+x^2)+c(x-x^2)=(2a+b)+(-a+c)x+(b-c)x^2=\mathbf{0}.
$$
Comparing coefficients gives
$$
2a+b=0,\qquad -a+c=0,\qquad b-c=0.
$$
The second and third equations give $c=a$ and $b=c=a$. Substituting into the first gives $2a+a=3a=0$.

Over $\mathbb{R}$ we have $3\ne0$, so $a=0$, then $b=c=0$. The three polynomials are linearly independent over $\mathbb{R}$.

Over $\mathbb{F}_3$ we have $3=0$, so $a=1$ gives a nonzero solution $a=b=c=1$. Indeed,
$$
(2-x)+(1+x^2)+(x-x^2)=3+0x+0x^2=\mathbf{0}
$$
in $\mathbb{F}_3$. Hence the polynomials are linearly dependent over $\mathbb{F}_3$.`,
    },
    {
      prompt: String.raw`For which real numbers $t$ are the vectors $(1,1,t)$, $(1,t,1)$, and $(t,1,1)$ linearly independent in $\mathbb{R}^3$?`,
      answer: String.raw`Form the matrix with these vectors as columns:
$$
A=\begin{pmatrix}1&1&t\\1&t&1\\t&1&1\end{pmatrix}.
$$
Expanding the determinant along the first row:
$$
\det A=1(t\cdot1-1\cdot1)-1(1\cdot1-1\cdot t)+t(1\cdot1-t\cdot t)
=(t-1)-(1-t)+t(1-t^2).
$$
Simplifying,
$$
\det A=t-1-1+t+t-t^3=-t^3+3t-2=-(t-1)^2(t+2).
$$
The vectors are linearly independent exactly when $\det A\ne0$, that is, when $t\ne1$ and $t\ne-2$.

Checks: at $t=1$ all three vectors equal $(1,1,1)$; at $t=-2$ the vectors are $(1,1,-2)$, $(1,-2,1)$, $(-2,1,1)$, whose sum is $(0,0,0)$. Both special values are indeed dependent.`,
    },
    {
      prompt: String.raw`Let $\mathbf{v}_1,\dots,\mathbf{v}_k$ be linearly independent vectors in a vector space $V$, and let $\mathbf{w}\in V$. Prove that the list $(\mathbf{v}_1,\dots,\mathbf{v}_k,\mathbf{w})$ is linearly dependent if and only if $\mathbf{w}\in\operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$.`,
      answer: String.raw`Suppose first that $\mathbf{w}\in\operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$. Then $\mathbf{w}=c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k$ for some scalars $c_i$, so
$$
c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k-\mathbf{w}=\mathbf{0}
$$
is a relation among the $k+1$ entries of the list (the coefficient of $\mathbf{w}$ is $-1\ne0$ even when $\mathbf{w}$ happens to equal one of the $\mathbf{v}_i$, because the entries are kept with multiplicity). It is nontrivial, so the list $(\mathbf{v}_1,\dots,\mathbf{v}_k,\mathbf{w})$ is linearly dependent.

Conversely, suppose $(\mathbf{v}_1,\dots,\mathbf{v}_k,\mathbf{w})$ is linearly dependent. Then there are scalars $a_1,\dots,a_k,b$, not all zero, such that
$$
a_1\mathbf{v}_1+\cdots+a_k\mathbf{v}_k+b\mathbf{w}=\mathbf{0}.
$$
If $b=0$, then $a_1\mathbf{v}_1+\cdots+a_k\mathbf{v}_k=\mathbf{0}$, and the linear independence of $\mathbf{v}_1,\dots,\mathbf{v}_k$ forces $a_1=\cdots=a_k=0$, contradicting that not all coefficients were zero. Therefore $b\ne0$. Dividing by $b$ gives
$$
\mathbf{w}=\left(-\frac{a_1}{b}\right)\mathbf{v}_1+\cdots+\left(-\frac{a_k}{b}\right)\mathbf{v}_k\in\operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_k\}.
$$
This proves both directions.`,
    },
  ],
  takeaways: [
    String.raw`A set is linearly dependent when some finite linear combination of its elements with not all coefficients zero equals $\mathbf{0}$; otherwise it is linearly independent.`,
    String.raw`A set is dependent if and only if one of its vectors is a linear combination of the others; any set containing $\mathbf{0}$ is dependent, and $\{\mathbf{v}\}$ is independent if and only if $\mathbf{v}\ne\mathbf{0}$.`,
    String.raw`Subsets of independent sets are independent, supersets of dependent sets are dependent, and a list is independent if and only if it starts with a nonzero vector and each later vector lies outside the [[span-and-generating-systems|span]] of the earlier ones.`,
    String.raw`The columns of an $m\times n$ matrix $A$ are independent if and only if $A\mathbf{x}=\mathbf{0}$ has only the zero solution, equivalently $\operatorname{rank}A=n$.`,
    String.raw`In $\mathbb{R}^2$ and $\mathbb{R}^3$, two vectors are dependent exactly when they are proportional; three vectors in $\mathbb{R}^3$ are dependent exactly when they are coplanar ([[determinant|determinant]] zero), and any four vectors in $\mathbb{R}^3$ are dependent.`,
  ],
};
