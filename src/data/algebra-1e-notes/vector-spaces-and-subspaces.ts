// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const vectorSpacesAndSubspaces: Note = {
  slug: 'vector-spaces-and-subspaces',
  order: 5,
  stage: 2,
  title: 'Vector Spaces and Subspaces',
  summary: 'Abstract vector spaces package the familiar arithmetic of coordinate vectors, matrices, and polynomials into one list of axioms. This note states those axioms, derives their first consequences, and develops the subspace test with geometric, affine, and quotient examples.',
  keywords: [
    'vector space',
    'subspace',
    'subspace test',
    'field',
    'vector space axioms',
    'affine subset',
    'coset',
    'quotient space',
    'product space',
    'function space',
    'polynomial space',
    'symmetric matrices',
    'trace zero',
    'homogeneous system',
  ],
  prerequisites: ['fields-and-finite-fields', 'vectors'],
  seeAlso: ['span-and-generating-systems', 'sums-and-direct-sums', 'linear-transformations'],
  sections: [
    {
      id: 'from-arrows-to-axioms',
      heading: 'From Coordinate Vectors to Abstract Vector Spaces',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`In earlier notes, vectors in $\mathbb{R}^2$ and $\mathbb{R}^3$ were added componentwise and multiplied by real numbers, and many of the same manipulations worked for matrices and polynomials. Rather than checking the arithmetic laws separately for each new type of object, we isolate the laws that matter and take them as axioms. The resulting structure is called a vector space. Every theorem proved from the axioms then holds at once for coordinate vectors, matrices, polynomials, functions, and many other collections.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`The scalars come from a field $\mathbb{F}$, such as $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$, or a finite field $\mathbb{F}_p$. The same set can behave differently over different fields: $\mathbb{C}$ is a vector space over $\mathbb{C}$ and also over $\mathbb{R}$ and over $\mathbb{Q}$, while $\mathbb{R}$ is a vector space over $\mathbb{R}$ and over $\mathbb{Q}$. A vector space is therefore always a vector space over a specified field, and the field is part of the data.`,
        },
      ],
    },
    {
      id: 'vector-space-axioms',
      heading: 'The Vector Space Axioms',
      blocks: [
        {
          kind: 'definition',
          title: 'Vector space over a field',
          body: [
            String.raw`Let $\mathbb{F}$ be a field. A vector space over $\mathbb{F}$ is a set $V$, together with an addition $V\times V\to V$ and a scalar multiplication $\mathbb{F}\times V\to V$, such that the following axioms hold for all $\mathbf{u},\mathbf{v},\mathbf{w}\in V$ and all $a,b\in\mathbb{F}$. The operations are closed by definition, and $V$ is nonempty because it contains a zero vector.`,
          ],
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`Addition: $(\mathbf{u}+\mathbf{v})+\mathbf{w}=\mathbf{u}+(\mathbf{v}+\mathbf{w})$; $\mathbf{u}+\mathbf{v}=\mathbf{v}+\mathbf{u}$; there is a zero vector $\mathbf{0}\in V$ with $\mathbf{v}+\mathbf{0}=\mathbf{v}$; and each $\mathbf{v}$ has an additive inverse $-\mathbf{v}$ with $\mathbf{v}+(-\mathbf{v})=\mathbf{0}$.`,
            String.raw`Scalar multiplication and field multiplication: $a(b\mathbf{v})=(ab)\mathbf{v}$.`,
            String.raw`Distributivity: $a(\mathbf{u}+\mathbf{v})=a\mathbf{u}+a\mathbf{v}$ and $(a+b)\mathbf{v}=a\mathbf{v}+b\mathbf{v}$.`,
            String.raw`Unit law: $1\mathbf{v}=\mathbf{v}$, where $1$ is the multiplicative identity of $\mathbb{F}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The elements of $V$ are called vectors, regardless of whether they are arrows, tuples, matrices, or functions; elements of $\mathbb{F}$ are called scalars. The symbol $\mathbf{0}$ denotes the zero vector in $V$, while the zero of $\mathbb{F}$ is also written $0$. No axiom forbids $2=0$ in $\mathbb{F}$: over the field $\mathbb{F}_2$ we have $1+1=0$, so $\mathbf{v}+\mathbf{v}=\mathbf{0}$ for every vector. Proofs therefore must not divide by an integer unless that integer is nonzero in the field.`,
        },
        {
          kind: 'remark',
          title: 'Cancellation',
          body: [
            String.raw`Adding the same vector to both sides can be cancelled: if $\mathbf{u}+\mathbf{w}=\mathbf{v}+\mathbf{w}$, add $-\mathbf{w}$ to both sides and use associativity to obtain $\mathbf{u}=\mathbf{v}$. This elementary step is used silently throughout the subject.`,
          ],
        },
      ],
    },
    {
      id: 'first-consequences',
      heading: 'First Consequences of the Axioms',
      blocks: [
        {
          kind: 'theorem',
          title: 'Basic arithmetic in a vector space',
          body: [
            String.raw`Let $V$ be a vector space over a field $\mathbb{F}$. Then for every $a\in\mathbb{F}$ and every $\mathbf{v}\in V$,
$$
0\mathbf{v}=\mathbf{0},\qquad a\mathbf{0}=\mathbf{0},\qquad (-1)\mathbf{v}=-\mathbf{v},\qquad a\mathbf{v}=\mathbf{0}\ \Rightarrow\ a=0\ \text{or}\ \mathbf{v}=\mathbf{0}.
$$`,
          ],
          proof: [
            String.raw`Additive inverses in the abelian group $(V,+)$ are unique. For the first identity,
$$
0\mathbf{v}+0\mathbf{v}=(0+0)\mathbf{v}=0\mathbf{v}.
$$
Adding $-(0\mathbf{v})$ to both sides gives $0\mathbf{v}=\mathbf{0}$. For the second,
$$
a\mathbf{0}+a\mathbf{0}=a(\mathbf{0}+\mathbf{0})=a\mathbf{0},
$$
and cancelling one copy of $a\mathbf{0}$ gives $a\mathbf{0}=\mathbf{0}$. For the third, using the unit law and distributivity,
$$
\mathbf{v}+(-1)\mathbf{v}=1\mathbf{v}+(-1)\mathbf{v}=(1+(-1))\mathbf{v}=0\mathbf{v}=\mathbf{0}.
$$
Thus $(-1)\mathbf{v}$ is an additive inverse of $\mathbf{v}$, so by uniqueness $(-1)\mathbf{v}=-\mathbf{v}$.

Finally, suppose $a\mathbf{v}=\mathbf{0}$. If $a=0$ we are done. If $a\ne0$, then $a$ has a multiplicative inverse $a^{-1}$ in the field, and
$$
\mathbf{v}=1\mathbf{v}=(a^{-1}a)\mathbf{v}=a^{-1}(a\mathbf{v})=a^{-1}\mathbf{0}=\mathbf{0}.
$$
Conversely, $a=0$ or $\mathbf{v}=\mathbf{0}$ does give $a\mathbf{v}=\mathbf{0}$ by the first two identities.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`These four identities are the complete "arithmetic of zero" available in an arbitrary vector space. In particular, a nonzero scalar multiple of a nonzero vector is nonzero (that is, $a \ne 0$ and $\mathbf{v} \ne \mathbf{0}$ imply $a\mathbf{v} \ne \mathbf{0}$), a fact used constantly when solving equations or checking independence.`,
        },
      ],
    },
    {
      id: 'standard-examples',
      heading: 'Standard Examples of Vector Spaces',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`The prototype is $\mathbb{F}^n$, the set of ordered $n$-tuples $(x_1,\dots,x_n)$ with entries in $\mathbb{F}$, with componentwise addition and scalar multiplication:
$$
(x_1,\dots,x_n)+(y_1,\dots,y_n)=(x_1+y_1,\dots,x_n+y_n),\qquad a(x_1,\dots,x_n)=(ax_1,\dots,ax_n).
$$
The zero vector is $(0,\dots,0)$. Taking $\mathbb{F}=\mathbb{R}$ or $\mathbb{C}$ recovers the familiar spaces, and taking $\mathbb{F}=\mathbb{F}_p$ produces finite vector spaces. Similarly, $M_{m\times n}(\mathbb{F})$, the set of $m\times n$ matrices with entries in $\mathbb{F}$, is a vector space under entrywise addition and scalar multiplication; the zero matrix is its zero vector.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`Let $\mathbb{F}[x]$ denote the set of all [[polynomials|polynomials]] in one indeterminate $x$ with coefficients in $\mathbb{F}$, with coefficientwise addition and scalar multiplication. For an integer $n\ge0$, let $\mathbb{F}_n[x]$ be the set of polynomials of degree at most $n$, together with the zero polynomial, whose degree is $-\infty$ by convention. Then $\mathbb{F}_n[x]$ is a vector space: adding two polynomials of degree at most $n$, or scaling one, cannot raise the degree above $n$. By contrast, the set of polynomials of degree exactly $n$ is not a vector space for $n\ge1$: it omits the zero polynomial, and $x^n+(-x^n+1)=1$ has degree $0$. The subscript $n$ therefore records a degree bound, not an exact degree.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`For a nonempty set $X$, let $\mathbb{F}^X$ be the set of all functions $f:X\to\mathbb{F}$, with pointwise operations
$$
(f+g)(x)=f(x)+g(x),\qquad (af)(x)=a f(x).
$$
The zero vector is the zero function. Taking $X=\{1,\dots,n\}$ recovers $\mathbb{F}^n$ up to the obvious identification, while $X=\mathbb{N}$ gives the space of all sequences with entries in $\mathbb{F}$. Spaces of functions are the setting for differential equations and analysis.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`The field is part of the structure. The complex numbers form a vector space over $\mathbb{R}$ with the usual addition and real scalar multiplication, and they also form a vector space over $\mathbb{C}$ with complex scalar multiplication. Likewise $\mathbb{R}$ is a vector space over $\mathbb{Q}$. More generally, if $\mathbb{K}$ is a subfield of $\mathbb{F}$, then $\mathbb{F}$ is a vector space over $\mathbb{K}$. These examples are genuine vector spaces, and the choice of scalar field can change whether a set [[span-and-generating-systems|spans]] or is independent.`,
        },
        {
          kind: 'example',
          title: 'A failed attempt at scalar multiplication',
          body: [
            String.raw`Let $V=\mathbb{R}^2$ with the usual addition, but define scalar multiplication by $a\cdot(x,y)=(ax,y)$. Which vector space axioms fail?`,
          ],
          solution: [
            String.raw`Closure holds, the addition axioms hold, $1\cdot(x,y)=(x,y)$, and
$$
a\cdot(b\cdot(x,y))=a\cdot(bx,y)=(abx,y)=(ab)\cdot(x,y),
$$
so the scalar multiplication compatibility law also holds. However, distributivity over scalar addition fails:
$$
(a+b)\cdot(x,y)=((a+b)x,y),\qquad a\cdot(x,y)+b\cdot(x,y)=(ax,y)+(bx,y)=((a+b)x,2y).
$$
Taking $a=b=1$ and $(x,y)=(0,1)$ gives $(0,1)$ on the left and $(0,2)$ on the right. As the theorem predicts, the derived identity $0\mathbf{v}=\mathbf{0}$ also fails: $0\cdot(0,1)=(0,1)\ne(0,0)$.`,
          ],
        },
      ],
    },
    {
      id: 'subspaces-and-the-subspace-test',
      heading: 'Subspaces and the Subspace Test',
      blocks: [
        {
          kind: 'definition',
          title: 'Subspace',
          body: [
            String.raw`Let $V$ be a vector space over $\mathbb{F}$. A subset $U\subseteq V$ is a subspace of $V$ if $U$ is itself a vector space over $\mathbb{F}$ under the addition and scalar multiplication inherited from $V$. Thus $U$ must contain $\mathbf{0}$, be closed under both operations, and satisfy the same axioms; most of the axioms transfer automatically from $V$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Subspace test',
          body: [
            String.raw`Let $V$ be a vector space over $\mathbb{F}$ and let $U\subseteq V$ be nonempty. The following are equivalent:

(1) $U$ is a subspace of $V$.

(2) $U$ is closed under addition and scalar multiplication: for all $\mathbf{u},\mathbf{v}\in U$ and $a\in\mathbb{F}$, both $\mathbf{u}+\mathbf{v}\in U$ and $a\mathbf{u}\in U$.

(3) For all $\mathbf{u},\mathbf{v}\in U$ and $a\in\mathbb{F}$, the combination $a\mathbf{u}+\mathbf{v}$ lies in $U$.`,
          ],
          proof: [
            String.raw`(1)$\Rightarrow$(2) because the operations on a subspace are the operations of $V$, and (2)$\Rightarrow$(3) is immediate. For (3)$\Rightarrow$(2), choose some $\mathbf{u}_0\in U$, which is possible because $U\ne\varnothing$. Taking $a=-1$ and $\mathbf{v}=\mathbf{u}_0$ gives $(-1)\mathbf{u}_0+\mathbf{u}_0=\mathbf{0}\in U$. Taking $\mathbf{v}=\mathbf{0}$ then gives $a\mathbf{u}=a\mathbf{u}+\mathbf{0}\in U$ for every $\mathbf{u}\in U$ and $a\in\mathbb{F}$, and taking $a=1$ gives $\mathbf{u}+\mathbf{v}\in U$. Thus (2) holds.

Now assume (2). As just shown, $\mathbf{0}\in U$ and $(-1)\mathbf{u}=-\mathbf{u}\in U$ for each $\mathbf{u}\in U$. Associativity, commutativity, and the distributive and unit laws are identities that hold for all vectors in $V$, so they hold for vectors in $U$ as well. Hence $U$ is a vector space under the inherited operations, so (1) holds.`,
          ],
        },
        {
          kind: 'remark',
          title: 'How to use the test',
          body: [
            String.raw`In practice one checks that $U$ is nonempty (usually by exhibiting $\mathbf{0}$), that $U$ is closed under addition, and that $U$ is closed under scalar multiplication; alternatively one verifies $a\mathbf{u}+\mathbf{v}\in U$ once. To prove that $U$ is not a subspace, a single failure suffices: show that $\mathbf{0}\notin U$, or find two elements whose sum lies outside $U$, or find an element and a scalar whose product lies outside $U$. The zero subspace $\{\mathbf{0}\}$ and $V$ itself are always subspaces, called the trivial subspaces. For example, in $\mathbb{R}^3$ the plane $x+2y-z=0$ passes the test, while the parallel plane $x+2y-z=1$ fails because $(0,0,0)$ does not lie on it.`,
          ],
        },
      ],
    },
    {
      id: 'subspace-examples-and-non-examples',
      heading: 'Subspace Examples and Non-Examples',
      blocks: [
        {
          kind: 'example',
          title: String.raw`A line through the origin in $\mathbb{R}^3$`,
          body: [
            String.raw`Show that $U=\{(t,2t,-t):t\in\mathbb{R}\}$ is a subspace of $\mathbb{R}^3$.`,
          ],
          solution: [
            String.raw`First, $(0,2\cdot0,-0)=(0,0,0)\in U$, so $U$ is nonempty. Let $\mathbf{u}=(s,2s,-s)$ and $\mathbf{v}=(t,2t,-t)$ with $s,t\in\mathbb{R}$, and let $a\in\mathbb{R}$. Then
$$
a\mathbf{u}+\mathbf{v}=(as+t,\,2as+2t,\,-as-t)=(r,2r,-r),\qquad r=as+t\in\mathbb{R},
$$
so $a\mathbf{u}+\mathbf{v}$ has the required form and lies in $U$. By the subspace test, $U$ is a subspace. Geometrically it is the line through the origin in direction $(1,2,-1)$.`,
          ],
        },
        {
          kind: 'example',
          title: 'An affine line that is not a subspace',
          body: [
            String.raw`Show that $W=\{(x,y)\in\mathbb{R}^2:x+2y=3\}$ is not a subspace of $\mathbb{R}^2$.`,
          ],
          solution: [
            String.raw`The zero vector lies outside $W$ because $0+2\cdot0=0\ne3$, so $W$ cannot be a subspace. Closure also fails directly. Both $(3,0)$ and $(-1,2)$ lie in $W$, since $3+0=3$ and $-1+4=3$, but their sum $(2,2)$ satisfies $2+4=6\ne3$ and is outside $W$. Likewise $(1,1)\in W$ while $2(1,1)=(2,2)\notin W$. Geometrically $W$ is the translate $(1,1)+U$ of the line $U=\{(x,y):x+2y=0\}$, an affine line parallel to a subspace but not passing through the origin. The line $\{(x,y):x+y=1\}=(1,0)+\{(x,y):x+y=0\}$ fails for the same reason: it misses the origin.`,
          ],
        },
        {
          kind: 'example',
          title: 'Solution set of a homogeneous system',
          body: [
            String.raw`Show that
$$
U=\{(x,y,z)\in\mathbb{R}^3:x-2y+3z=0,\quad 2x+y-z=0\}
$$
is a subspace of $\mathbb{R}^3$, and describe $U$ geometrically.`,
          ],
          solution: [
            String.raw`The zero vector satisfies both equations, so $U$ is nonempty. Let $\mathbf{u}=(x_1,y_1,z_1)$ and $\mathbf{v}=(x_2,y_2,z_2)$ satisfy both equations, and let $a\in\mathbb{R}$. Then
$$
(ax_1+x_2)-2(ay_1+y_2)+3(az_1+z_2)=a(x_1-2y_1+3z_1)+(x_2-2y_2+3z_2)=0,
$$
and in the same way
$$
2(ax_1+x_2)+(ay_1+y_2)-(az_1+z_2)=a(2x_1+y_1-z_1)+(2x_2+y_2-z_2)=0.
$$
Thus $a\mathbf{u}+\mathbf{v}\in U$, and $U$ is a subspace by the subspace test.

To describe $U$, solve the equations. From $x=2y-3z$, substituting into $2x+y-z=0$ gives $4y-6z+y-z=5y-7z=0$, so $y=7z/5$ and $x=14z/5-3z=-z/5$. Writing $t=z/5$ gives
$$
(x,y,z)=t(-1,7,5).
$$
Hence $U$ is the line through the origin in direction $(-1,7,5)$. Checking $t=1$: $-1-14+15=0$ and $-2+7-5=0$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Symmetric and trace-zero matrices',
          body: [
            String.raw`In $M_2(\mathbb{R})$, let $U=\{A:A^T=A\}$ and $W=\{A:\operatorname{tr}(A)=0\}$. Show that both are subspaces and describe $U\cap W$.`,
          ],
          solution: [
            String.raw`Both contain the zero matrix. If $A,B\in U$ and $c\in\mathbb{R}$, then
$$
(cA+B)^T=cA^T+B^T=cA+B,
$$
so $cA+B\in U$. If $A,B\in W$, then $\operatorname{tr}(cA+B)=c\operatorname{tr}(A)+\operatorname{tr}(B)=0$, because the trace is the sum of the diagonal entries and is therefore linear. Hence $cA+B\in W$. Both sets pass the subspace test.

For $A=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$, symmetry means $b=c$ and trace zero means $a+d=0$, so $d=-a$. Therefore
$$
U\cap W=\left\{\begin{pmatrix}a&b\\ b&-a\end{pmatrix}:a,b\in\mathbb{R}\right\}.
$$
Being an intersection of subspaces, this set is again a subspace.`,
          ],
        },
        {
          kind: 'example',
          title: 'Polynomials vanishing at a point',
          body: [
            String.raw`Show that $U=\{p\in\mathbb{F}_3[x]:p(1)=0\}$ is a subspace of $\mathbb{F}_3[x]$, while $W=\{p\in\mathbb{F}_3[x]:p(1)=1\}$ is not.`,
          ],
          solution: [
            String.raw`The zero polynomial satisfies $0(1)=0$, so $U$ is nonempty. For $p,q\in U$ and $a\in\mathbb{F}_3$,
$$
(ap+q)(1)=a\,p(1)+q(1)=a\cdot0+0=0,
$$
so $ap+q\in U$ and $U$ is a subspace. The zero polynomial does not lie in $W$, so $W$ is not a subspace. (One can also note that if $f,g\in W$ then $(f+g)(1)=2$, so $W$ is not closed under addition either.)`,
          ],
        },
      ],
    },
    {
      id: 'intersections-and-unions',
      heading: 'Intersections and Unions of Subspaces',
      blocks: [
        {
          kind: 'theorem',
          title: 'Intersection of subspaces',
          body: [
            String.raw`Let $\{U_i\}_{i\in I}$ be any collection of subspaces of a vector space $V$ over $\mathbb{F}$. Then $\bigcap_{i\in I}U_i$ is a subspace of $V$.`,
          ],
          proof: [
            String.raw`Each $U_i$ contains $\mathbf{0}$, so $\mathbf{0}\in\bigcap_{i\in I}U_i$ and the intersection is nonempty. Let $\mathbf{u},\mathbf{v}\in\bigcap_{i\in I}U_i$ and $a\in\mathbb{F}$. For every $i\in I$ we have $\mathbf{u},\mathbf{v}\in U_i$, hence $a\mathbf{u}+\mathbf{v}\in U_i$ by the subspace test. Since this holds for every $i$, the vector $a\mathbf{u}+\mathbf{v}$ lies in $\bigcap_{i\in I}U_i$. The subspace test now shows that the intersection is a subspace. The index set $I$ may be infinite; the argument uses only that each $U_i$ is a subspace.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'When is a union of two subspaces a subspace?',
          body: [
            String.raw`Let $U$ and $W$ be subspaces of a vector space $V$. Then $U\cup W$ is a subspace of $V$ if and only if $U\subseteq W$ or $W\subseteq U$.`,
          ],
          proof: [
            String.raw`If $U\subseteq W$, then $U\cup W=W$, which is a subspace; similarly if $W\subseteq U$. Conversely, suppose $U\cup W$ is a subspace and neither containment holds. Choose $\mathbf{u}\in U\setminus W$ and $\mathbf{w}\in W\setminus U$. Both vectors lie in $U\cup W$, so $\mathbf{u}+\mathbf{w}\in U\cup W$. If $\mathbf{u}+\mathbf{w}\in U$, then $\mathbf{w}=(\mathbf{u}+\mathbf{w})-\mathbf{u}\in U$ because $U$ is closed under subtraction, contradicting $\mathbf{w}\notin U$. If $\mathbf{u}+\mathbf{w}\in W$, then $\mathbf{u}=(\mathbf{u}+\mathbf{w})-\mathbf{w}\in W$, contradicting $\mathbf{u}\notin W$. Both cases are impossible, so one containment must hold.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For example, the coordinate axes $U=\{(x,0):x\in\mathbb{R}\}$ and $W=\{(0,y):y\in\mathbb{R}\}$ are subspaces of $\mathbb{R}^2$, but their union is not a subspace: $(1,0)\in U$ and $(0,1)\in W$, while $(1,0)+(0,1)=(1,1)\notin U\cup W$. Intersections, by contrast, are always subspaces. This is why a set described by several homogeneous linear equations, which is the intersection of the solution sets of the individual equations, is automatically a subspace.`,
        },
      ],
    },
    {
      id: 'products-affine-sets-and-quotients',
      heading: 'Product Spaces, Affine Sets, and Quotients',
      blocks: [
        {
          kind: 'definition',
          title: 'Product of vector spaces',
          body: [
            String.raw`Let $V_1,\dots,V_k$ be vector spaces over the same field $\mathbb{F}$. Their product (or direct product) is the set $V_1\times\cdots\times V_k$ of ordered $k$-tuples $(\mathbf{v}_1,\dots,\mathbf{v}_k)$, with componentwise operations
$$
(\mathbf{v}_1,\dots,\mathbf{v}_k)+(\mathbf{w}_1,\dots,\mathbf{w}_k)=(\mathbf{v}_1+\mathbf{w}_1,\dots,\mathbf{v}_k+\mathbf{w}_k),\qquad a(\mathbf{v}_1,\dots,\mathbf{v}_k)=(a\mathbf{v}_1,\dots,a\mathbf{v}_k).
$$
The zero vector is $(\mathbf{0},\dots,\mathbf{0})$. The vector space axioms are checked coordinate by coordinate, so the product is a vector space over $\mathbb{F}$. For instance, $\mathbb{R}^3=\mathbb{R}\times\mathbb{R}\times\mathbb{R}$, and $M_{m\times n}(\mathbb{F})$ can be viewed as $(\mathbb{F}^m)^n$.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Affine subset (coset)',
          body: [
            String.raw`Let $U$ be a subspace of a vector space $V$ over $\mathbb{F}$ and let $\mathbf{v}\in V$. The set
$$
\mathbf{v}+U=\{\mathbf{v}+\mathbf{u}:\mathbf{u}\in U\}
$$
is an affine subset of $V$, or a coset of $U$, and $U$ is its direction. Two cosets are equal exactly when their base vectors differ by an element of $U$:
$$
\mathbf{v}+U=\mathbf{w}+U\quad\iff\quad \mathbf{v}-\mathbf{w}\in U.
$$`,
            String.raw`Indeed, if $\mathbf{v}-\mathbf{w}=\mathbf{u}_0\in U$, then for every $\mathbf{u}\in U$ we have $\mathbf{v}+\mathbf{u}=\mathbf{w}+(\mathbf{u}_0+\mathbf{u})\in\mathbf{w}+U$, so $\mathbf{v}+U\subseteq\mathbf{w}+U$, and symmetry gives equality. Conversely, if the cosets are equal, then $\mathbf{v}=\mathbf{v}+\mathbf{0}\in\mathbf{w}+U$, so $\mathbf{v}=\mathbf{w}+\mathbf{u}$ for some $\mathbf{u}\in U$, giving $\mathbf{v}-\mathbf{w}=\mathbf{u}\in U$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'When is a coset a subspace?',
          body: [
            String.raw`Let $U$ be a subspace of $V$ and let $\mathbf{v}\in V$. Then $\mathbf{v}+U$ is a subspace of $V$ if and only if $\mathbf{v}\in U$, in which case $\mathbf{v}+U=U$.`,
          ],
          proof: [
            String.raw`If $\mathbf{v}\in U$, then $\mathbf{v}+\mathbf{u}\in U$ for every $\mathbf{u}\in U$, so $\mathbf{v}+U\subseteq U$. Conversely, every $\mathbf{u}\in U$ can be written as $\mathbf{u}=\mathbf{v}+(\mathbf{u}-\mathbf{v})$ with $\mathbf{u}-\mathbf{v}\in U$, so $U\subseteq\mathbf{v}+U$. Hence $\mathbf{v}+U=U$, which is a subspace. If instead $\mathbf{v}+U$ is a subspace, then it contains $\mathbf{0}$, so $\mathbf{0}=\mathbf{v}+\mathbf{u}$ for some $\mathbf{u}\in U$, and therefore $\mathbf{v}=-\mathbf{u}\in U$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Thus a translate of a subspace is a subspace only when it is the subspace itself. For example, the line $x+2y=3$ above is a coset of the line $x+2y=0$ and is not a subspace.`,
        },
        {
          kind: 'example',
          title: String.raw`Cosets of a line in $\mathbb{R}^2$`,
          body: [
            String.raw`Let $U=\{(t,t):t\in\mathbb{R}\}$. Describe the cosets of $U$, show that $(2,1)+U=(3,2)+U$, and check that this coset is not a subspace.`,
          ],
          solution: [
            String.raw`For $\mathbf{v}=(a,b)$,
$$
(a,b)+U=\{(a+t,b+t):t\in\mathbb{R}\},
$$
which is the line through $(a,b)$ of slope $1$, namely the set of points with $x-y=a-b$. Two cosets $(a,b)+U$ and $(c,d)+U$ agree exactly when $(a-c,b-d)\in U$, that is, when $a-c=b-d$, equivalently $a-b=c-d$. So the distinct cosets are the parallel lines $x-y=r$ for $r\in\mathbb{R}$.

Since $(3,2)-(2,1)=(1,1)\in U$, we have $(2,1)+U=(3,2)+U$. Finally $(2,1)\notin U$ because $2\ne1$, so by the coset criterion this coset is not a subspace. Directly, $(0,0)\notin(2,1)+U$, because $(0,0)=(2+t,1+t)$ would force $t=-2$ and $t=-1$ at the same time.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Quotient space',
          body: [
            String.raw`Let $U$ be a subspace of a vector space $V$ over $\mathbb{F}$. The quotient space $V/U$ is the set of all cosets of $U$,
$$
V/U=\{\mathbf{v}+U:\mathbf{v}\in V\},
$$
with addition and scalar multiplication defined by
$$
(\mathbf{v}+U)+(\mathbf{w}+U)=(\mathbf{v}+\mathbf{w})+U,\qquad a(\mathbf{v}+U)=(a\mathbf{v})+U.
$$`,
            String.raw`These operations are well defined. If $\mathbf{v}'=\mathbf{v}+\mathbf{u}_1$ and $\mathbf{w}'=\mathbf{w}+\mathbf{u}_2$ with $\mathbf{u}_1,\mathbf{u}_2\in U$, then $\mathbf{v}'+\mathbf{w}'=(\mathbf{v}+\mathbf{w})+(\mathbf{u}_1+\mathbf{u}_2)$ lies in the same coset as $\mathbf{v}+\mathbf{w}$, and $a\mathbf{v}'=a\mathbf{v}+a\mathbf{u}_1$ lies in the same coset as $a\mathbf{v}$. The zero element of $V/U$ is $\mathbf{0}+U=U$, and the vector space axioms follow from those of $V$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For $V=\mathbb{R}^2$ and $U=\{(t,t)\}$, each coset is one of the parallel lines $x-y=r$, and the coset operations add these labels. For instance, $(2,1)+U$ has label $1$, $(0,1)+U$ has label $-1$, and their sum is $(2,2)+U=U$ with label $0$. So each element of the quotient space is labelled by a single real number. Similarly, $\mathbb{R}^3$ modulo the plane $U=\{(x,y,0)\}$ has cosets indexed by the $z$-coordinate: two points lie in the same coset exactly when they have the same height, and the cosets are the horizontal planes.`,
        },
      ],
    },
    {
      id: 'common-pitfalls-and-summary',
      heading: 'Common Pitfalls and Summary',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Several errors recur when checking subspaces or manipulating cosets.`,
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`Forgetting nonemptiness or the zero vector: the empty set satisfies both closure conditions vacuously, yet it is not a subspace because it has no zero vector.`,
            String.raw`Checking closure under addition only: $\mathbb{Z}^2\subseteq\mathbb{R}^2$ is closed under addition, but multiplying $(1,1)$ by $1/2$ leaves $\mathbb{Z}^2$, so scalar multiplication fails.`,
            String.raw`Assuming a union of subspaces is a subspace: the union of the two coordinate axes in $\mathbb{R}^2$ is not closed under addition.`,
            String.raw`Confusing a subspace with a translate: a line not passing through the origin is an affine subset, not a subspace, because it misses $\mathbf{0}$.`,
            String.raw`Ignoring the field: the same set can carry different vector space structures over different scalar fields, and identities such as $2=0$ in $\mathbb{F}_2$ change which arguments are legal.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The axioms of a vector space are short, but they are strong enough to support the entire theory of linear algebra. The subspace test turns the verification of the axioms for a subset into two closure checks, and the coset construction shows how to build new vector spaces by identifying [[vectors|vectors]] that differ by an element of a chosen subspace.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Show that $U=\{(x,y,z)\in\mathbb{R}^3:2x-y+5z=0\}$ is a subspace of $\mathbb{R}^3$.`,
      answer: String.raw`The zero vector satisfies $2(0)-0+5(0)=0$, so $U$ is nonempty. Let $\mathbf{u}=(x_1,y_1,z_1)$ and $\mathbf{v}=(x_2,y_2,z_2)$ lie in $U$, and let $a\in\mathbb{R}$. Then
$$
2(ax_1+x_2)-(ay_1+y_2)+5(az_1+z_2)=a(2x_1-y_1+5z_1)+(2x_2-y_2+5z_2)=a\cdot0+0=0.
$$
Hence $a\mathbf{u}+\mathbf{v}\in U$, so $U$ is a subspace by the subspace test. Geometrically $U$ is the plane through the origin with normal vector $(2,-1,5)$.`,
    },
    {
      prompt: String.raw`Is $W=\{(x,y)\in\mathbb{R}^2:xy=0\}$ a subspace of $\mathbb{R}^2$? Justify your answer.`,
      answer: String.raw`No. The set $W$ is the union of the coordinate axes. Both $(1,0)$ and $(0,1)$ lie in $W$, but their sum $(1,0)+(0,1)=(1,1)$ has $xy=1\ne0$ and therefore lies outside $W$. Since $W$ is not closed under addition, it is not a subspace.`,
    },
    {
      prompt: String.raw`Let $\mathbb{F}$ be a field. (a) Show that the set $U$ of upper triangular $2\times2$ matrices,
$$
U=\left\{\begin{pmatrix}a&b\\ 0&d\end{pmatrix}:a,b,d\in\mathbb{F}\right\},
$$
is a subspace of $M_2(\mathbb{F})$. (b) Is $W=\left\{\begin{pmatrix}a&b\\ 0&1\end{pmatrix}:a,b\in\mathbb{F}\right\}$ a subspace?`,
      answer: String.raw`(a) The zero matrix has $a=b=d=0$ and lies in $U$. For
$$
A=\begin{pmatrix}a&b\\ 0&d\end{pmatrix},\qquad B=\begin{pmatrix}a'&b'\\ 0&d'\end{pmatrix},\qquad c\in\mathbb{F},
$$
we have
$$
cA+B=\begin{pmatrix}ca+a'&cb+b'\\ 0&cd+d'\end{pmatrix}\in U.
$$
By the subspace test, $U$ is a subspace of $M_2(\mathbb{F})$.

(b) No. Every matrix in $W$ has $(2,2)$-entry equal to $1$, so the zero matrix does not lie in $W$. Also $W$ is not closed under addition: the sum of two matrices in $W$ has $(2,2)$-entry $2$, which equals $1$ only when $1=0$ in $\mathbb{F}$, impossible in a field.`,
    },
    {
      prompt: String.raw`Let $V=\mathbb{R}^{\mathbb{R}}$ be the vector space of all functions $\mathbb{R}\to\mathbb{R}$. (a) Show that $U=\{f\in V:f(0)=0\}$ is a subspace. (b) Show that $W=\{f\in V:f(1)=1\}$ is not a subspace.`,
      answer: String.raw`(a) The zero function satisfies $0(0)=0$, so $U$ is nonempty. If $f,g\in U$ and $c\in\mathbb{R}$, then
$$
(cf+g)(0)=c\,f(0)+g(0)=c\cdot0+0=0,
$$
so $cf+g\in U$. Hence $U$ is a subspace by the subspace test.

(b) The zero function has value $0$ at $x=1$, so $0\notin W$ and $W$ is not a subspace. Equivalently, if $f,g\in W$ then $(f+g)(1)=2\ne1$, so $W$ is not closed under addition.`,
    },
    {
      prompt: String.raw`In $\mathbb{R}^2$, let $U=\{(t,3t):t\in\mathbb{R}\}$. Show that $(1,-2)+U=(2,1)+U$, and determine whether this coset is a subspace.`,
      answer: String.raw`We have
$$
(2,1)-(1,-2)=(1,3)\in U,
$$
because $(1,3)=(t,3t)$ with $t=1$. By the coset criterion, $(1,-2)+U=(2,1)+U$. The coset is not a subspace: $(2,1)\notin U$ since $1\ne3\cdot2=6$, and therefore the coset is not a subspace by the coset criterion. Explicitly, $(0,0)\notin(2,1)+U$: an equality $(0,0)=(2+t,1+3t)$ would give $t=-2$ and $t=-1/3$ simultaneously.`,
    },
    {
      prompt: String.raw`Let $U$ and $W$ be subspaces of a vector space $V$. Prove that $U\cup W$ is a subspace of $V$ if and only if $U\subseteq W$ or $W\subseteq U$.`,
      answer: String.raw`If $U\subseteq W$, then $U\cup W=W$ is a subspace; if $W\subseteq U$, then $U\cup W=U$ is a subspace.

Conversely, assume $U\cup W$ is a subspace and suppose neither containment holds. Choose $\mathbf{u}\in U\setminus W$ and $\mathbf{w}\in W\setminus U$. Since $\mathbf{u},\mathbf{w}\in U\cup W$ and $U\cup W$ is a subspace, $\mathbf{u}+\mathbf{w}\in U\cup W$. If $\mathbf{u}+\mathbf{w}\in U$, then $\mathbf{w}=(\mathbf{u}+\mathbf{w})-\mathbf{u}\in U$, contradicting $\mathbf{w}\notin U$. If $\mathbf{u}+\mathbf{w}\in W$, then $\mathbf{u}=(\mathbf{u}+\mathbf{w})-\mathbf{w}\in W$, contradicting $\mathbf{u}\notin W$. Both possibilities are impossible, so $U\subseteq W$ or $W\subseteq U$.`,
    },
  ],
  takeaways: [
    String.raw`A vector space is a set with addition and scalar multiplication over a field satisfying the abelian group axioms, compatibility $a(b\mathbf{v})=(ab)\mathbf{v}$, both distributive laws, and $1\mathbf{v}=\mathbf{v}$.`,
    String.raw`In every vector space over every [[fields-and-finite-fields|field]], $0\mathbf{v}=\mathbf{0}$, $a\mathbf{0}=\mathbf{0}$, $(-1)\mathbf{v}=-\mathbf{v}$, and $a\mathbf{v}=\mathbf{0}$ implies $a=0$ or $\mathbf{v}=\mathbf{0}$.`,
    String.raw`A nonempty subset $U$ of $V$ is a subspace if and only if it is closed under addition and scalar multiplication, equivalently if $a\mathbf{u}+\mathbf{v}\in U$ for all $a\in\mathbb{F}$ and $\mathbf{u},\mathbf{v}\in U$.`,
    String.raw`Arbitrary intersections of subspaces are subspaces, while a union of two subspaces is a subspace only when one contains the other.`,
    String.raw`A coset $\mathbf{v}+U$ is a subspace exactly when $\mathbf{v}\in U$, in which case $\mathbf{v}+U=U$; the cosets of $U$ form the quotient space $V/U$.`,
  ],
};
