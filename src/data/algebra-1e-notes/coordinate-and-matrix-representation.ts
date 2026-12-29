// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const coordinateAndMatrixRepresentation: Note = {
  slug: 'coordinate-and-matrix-representation',
  order: 12,
  stage: 3,
  title: 'Coordinate and Matrix Representation',
  summary:
    'An ordered basis turns abstract vectors into coordinate columns and linear maps into matrices. This note explains how to compute matrices of maps, compose them, and translate between bases using similarity and conjugation.',
  keywords: [
    'coordinate vector',
    'ordered basis',
    'coordinate map',
    'matrix representation',
    'matrix of a linear map',
    'change of basis',
    'change of basis matrix',
    'transition matrix',
    'similar matrices',
    'similarity',
    'conjugation',
    'commuting diagram',
    'composition of linear maps',
    'linear isomorphism',
  ],
  prerequisites: ['linear-transformations', 'basis'],
  seeAlso: ['determinant', 'diagonalization-and-minimal-polynomial', 'matrices'],
  sections: [
    {
      id: 'ordered-bases-and-coordinate-vectors',
      heading: 'Ordered Bases and Coordinate Vectors',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A basis lets us encode vectors by lists of scalars, and once matrices enter the picture the order of the basis vectors matters. We therefore work with an ordered basis, that is, a basis whose vectors are listed in a fixed sequence.`,
        },
        {
          kind: 'definition',
          title: 'Ordered basis and coordinate vector',
          body: [
            String.raw`Let $V$ be a finite-dimensional vector space over a field $\mathbb{F}$ with an ordered basis $\mathcal{B}=(b_1,\dots,b_n)$. For every $v \in V$ there are unique scalars $c_1,\dots,c_n \in \mathbb{F}$ such that
$$
v=\sum_{j=1}^n c_jb_j,
$$
and the coordinate vector of $v$ relative to $\mathcal{B}$ is
$$
[v]_{\mathcal{B}}=\begin{pmatrix}c_1\\ \vdots\\ c_n\end{pmatrix} \in \mathbb{F}^n.
$$`,
            String.raw`Indeed, existence of the $c_j$ follows because $\mathcal{B}$ spans $V$, and uniqueness follows because if $\sum c_jb_j=\sum d_jb_j$, then $\sum (c_j-d_j)b_j=\mathbf{0}$, so linear independence of the basis gives $c_j=d_j$ for every $j$.`,
            String.raw`Geometrically, coordinates record how to build $v$ from the basis vectors: $c_j$ is the amount of $b_j$ used in the unique decomposition. The coordinate vector depends heavily on the chosen basis, so every statement about coordinates must specify the basis to which they refer.`,
          ],
        },
        {
          kind: 'example',
          title: String.raw`Coordinates in $\mathbb{R}^2$ and in a polynomial basis`,
          body: [
            String.raw`(a) In $\mathbb{R}^2$, let $\mathcal{B}=((1,1),(1,-1))$ and $v=(3,-1)$. Find $[v]_{\mathcal{B}}$. (b) In $\mathbb{R}_2[x]$, let $\mathcal{B}=(1,\; 1+x,\; 1+x+x^2)$ and $p(x)=2+3x+x^2$. Find $[p]_{\mathcal{B}}$.`,
          ],
          solution: [
            String.raw`(a) We need scalars $a,b$ with $a(1,1)+b(1,-1)=(3,-1)$, that is,
$$
a+b=3, \qquad a-b=-1.
$$
Adding gives $2a=2$, so $a=1$, and then $b=2$. Hence $[v]_{\mathcal{B}}=(1,2)^T$. Check: $1(1,1)+2(1,-1)=(3,-1)$.`,
            String.raw`(b) We need $a(1)+b(1+x)+c(1+x+x^2)=2+3x+x^2$. Comparing coefficients of $1$, $x$ and $x^2$ gives
$$
a+b+c=2, \qquad b+c=3, \qquad c=1.
$$
Thus $c=1$, $b=3-1=2$, and $a=2-b-c=2-2-1=-1$. Hence $[p]_{\mathcal{B}}=(-1,2,1)^T$. Check: $-1+2(1+x)+(1+x+x^2)=2+3x+x^2$.`,
          ],
        },
      ],
    },
    {
      id: 'the-coordinate-isomorphism',
      heading: 'The Coordinate Isomorphism',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Passing from a vector to its coordinate vector is compatible with the vector-space operations, so it is itself a linear map, and in fact an isomorphism.`,
        },
        {
          kind: 'theorem',
          title: 'The coordinate map is a linear isomorphism',
          body: [
            String.raw`Let $V$ be a finite-dimensional [[vector-spaces-and-subspaces|vector space]] over $\mathbb{F}$ with ordered basis $\mathcal{B}=(b_1,\dots,b_n)$. The coordinate map
$$
\Phi_{\mathcal{B}}: V \to \mathbb{F}^n, \qquad \Phi_{\mathcal{B}}(v)=[v]_{\mathcal{B}},
$$
is a linear isomorphism.`,
          ],
          proof: [
            String.raw`Let $u=\sum a_jb_j$ and $v=\sum c_jb_j$ and let $\lambda \in \mathbb{F}$. Then $u+\lambda v=\sum (a_j+\lambda c_j)b_j$, so uniqueness of coordinates gives
$$
[u+\lambda v]_{\mathcal{B}}=(a_j+\lambda c_j)_{j=1}^n=(a_j)_{j=1}^n+\lambda(c_j)_{j=1}^n=[u]_{\mathcal{B}}+\lambda[v]_{\mathcal{B}}.
$$
Hence $\Phi_{\mathcal{B}}$ is linear. If $[v]_{\mathcal{B}}=\mathbf{0}$, then $v=\sum 0\cdot b_j=\mathbf{0}$, so $\Phi_{\mathcal{B}}$ is injective. Given any $(c_1,\dots,c_n)^T \in \mathbb{F}^n$, the vector $v=\sum c_jb_j$ satisfies $\Phi_{\mathcal{B}}(v)=(c_1,\dots,c_n)^T$, so $\Phi_{\mathcal{B}}$ is surjective. Being a bijective linear map, $\Phi_{\mathcal{B}}$ is an isomorphism.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Once bases are fixed, any finite-dimensional space $V$ of dimension $n$ can be studied through column vectors in $\mathbb{F}^n$. Linearity, linear independence and systems of equations transfer unchanged through the invertible coordinate map, and the inverse map reconstructs $v=\sum_{j=1}^n ([v]_{\mathcal{B}})_j b_j$ from its column.`,
        },
        {
          kind: 'remark',
          title: 'Order matters',
          body: [
            String.raw`Changing the order of the basis vectors permutes the entries of every coordinate vector. This is why an ordered basis, rather than an unordered set, is needed when we write coordinates as columns and multiply by matrices.`,
          ],
        },
      ],
    },
    {
      id: 'matrix-of-a-linear-map',
      heading: 'The Matrix of a Linear Map',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Coordinates turn a linear map between abstract spaces into an ordinary matrix acting on columns. The definition records what the map does to each basis vector of the domain.`,
        },
        {
          kind: 'definition',
          title: 'Matrix of a linear map relative to two bases',
          body: [
            String.raw`Let $T: V \to W$ be linear between finite-dimensional spaces, let $\mathcal{B}=(b_1,\dots,b_n)$ be an ordered basis of $V$, and let $\mathcal{C}=(c_1,\dots,c_m)$ be an ordered basis of $W$. The matrix of $T$ relative to $\mathcal{B}$ and $\mathcal{C}$ is the $m \times n$ matrix
$$
[T]_{\mathcal{B}}^{\mathcal{C}}=\begin{pmatrix} [T(b_1)]_{\mathcal{C}} & [T(b_2)]_{\mathcal{C}} & \cdots & [T(b_n)]_{\mathcal{C}} \end{pmatrix}
$$
whose $j$-th column is the coordinate vector of $T(b_j)$ in the codomain basis $\mathcal{C}$. When $V=W$ and $\mathcal{B}=\mathcal{C}$, we abbreviate $[T]_{\mathcal{B}}=[T]_{\mathcal{B}}^{\mathcal{B}}$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Coordinates of a linear map are computed by matrix multiplication',
          body: [
            String.raw`With the notation above, for every $v \in V$,
$$
[T(v)]_{\mathcal{C}}=[T]_{\mathcal{B}}^{\mathcal{C}}[v]_{\mathcal{B}}.
$$
Moreover, $[T]_{\mathcal{B}}^{\mathcal{C}}$ is the unique $m \times n$ matrix satisfying this identity for all $v \in V$.`,
          ],
          proof: [
            String.raw`Write $v=\sum_{j=1}^n x_jb_j$, so $[v]_{\mathcal{B}}=(x_1,\dots,x_n)^T$. By linearity, $T(v)=\sum_{j=1}^n x_jT(b_j)$. Applying the linear coordinate map $\Phi_{\mathcal{C}}$ gives
$$
[T(v)]_{\mathcal{C}}=\sum_{j=1}^n x_j[T(b_j)]_{\mathcal{C}}=[T]_{\mathcal{B}}^{\mathcal{C}}[v]_{\mathcal{B}},
$$
which is exactly the matrix-vector product. For uniqueness, take $v=b_j$: then $[v]_{\mathcal{B}}=e_j$, and the identity forces the $j$-th column of the matrix to equal $[T(b_j)]_{\mathcal{C}}$ for every $j$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`In the language of diagrams, the square with $T: V \to W$ along the top, the coordinate isomorphisms $\Phi_{\mathcal{B}}$ and $\Phi_{\mathcal{C}}$ down the sides, and the map $x \mapsto [T]_{\mathcal{B}}^{\mathcal{C}}x$ along the bottom commutes: going across and then down gives the same column as going down and then across.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`To compute the matrix in practice, evaluate $T$ on each vector $b_j$ of the domain basis, then express the resulting vector in the codomain basis by solving a linear system or inspecting its coefficients. This produces one column per domain basis vector. For the identity map, the zero map, or a scalar multiple of the identity, the matrices are respectively $I_n$, the zero matrix, or a scalar diagonal matrix, provided the same basis is used on both sides.`,
        },
      ],
    },
    {
      id: 'computing-matrix-representations',
      heading: 'Computing Matrix Representations',
      blocks: [
        {
          kind: 'example',
          title: 'Matrix of differentiation',
          body: [
            String.raw`Let $\mathbb{R}_3[x]$ have ordered basis $\mathcal{B}=(1,x,x^2,x^3)$ and $\mathbb{R}_2[x]$ have ordered basis $\mathcal{C}=(1,x,x^2)$. Compute the matrix of $D: \mathbb{R}_3[x] \to \mathbb{R}_2[x]$, $D(p)=p'$, and verify the coordinate identity on $p(x)=2+3x-x^2+4x^3$.`,
          ],
          solution: [
            String.raw`We compute the images of the basis vectors and express them in $\mathcal{C}$:
$$
D(1)=0, \quad D(x)=1, \quad D(x^2)=2x, \quad D(x^3)=3x^2.
$$
Their coordinate columns are $(0,0,0)^T$, $(1,0,0)^T$, $(0,2,0)^T$ and $(0,0,3)^T$, so
$$
[D]_{\mathcal{B}}^{\mathcal{C}}=\begin{pmatrix} 0&1&0&0\\ 0&0&2&0\\ 0&0&0&3 \end{pmatrix}.
$$`,
            String.raw`For $p(x)=2+3x-x^2+4x^3$ we have $[p]_{\mathcal{B}}=(2,3,-1,4)^T$ and $p'(x)=3-2x+12x^2$, so $[p']_{\mathcal{C}}=(3,-2,12)^T$. On the other hand,
$$
[D]_{\mathcal{B}}^{\mathcal{C}}[p]_{\mathcal{B}}=\begin{pmatrix} 0&1&0&0\\ 0&0&2&0\\ 0&0&0&3 \end{pmatrix}\begin{pmatrix}2\\3\\-1\\4\end{pmatrix}=\begin{pmatrix}3\\-2\\12\end{pmatrix},
$$
which matches $[p']_{\mathcal{C}}$.`,
          ],
        },
        {
          kind: 'example',
          title: String.raw`Rotation and reflection in $\mathbb{R}^2$`,
          body: [
            String.raw`Let $E=(e_1,e_2)$ be the standard ordered basis of $\mathbb{R}^2$. (a) Find the matrix of rotation $R_\theta(x,y)=(x\cos\theta-y\sin\theta,\; x\sin\theta+y\cos\theta)$ relative to $E$. (b) Find the matrix of reflection $S(x,y)=(y,x)$ across the line $y=x$. (c) Compute the matrix of $R_{\pi/2} \circ S$ and identify the resulting map.`,
          ],
          solution: [
            String.raw`(a) The columns are $[R_\theta(e_1)]_E=R_\theta(1,0)=(\cos\theta,\sin\theta)^T$ and $[R_\theta(e_2)]_E=(-\sin\theta,\cos\theta)^T$, so
$$
[R_\theta]_E=\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}.
$$`,
            String.raw`(b) Since $S(1,0)=(0,1)$ and $S(0,1)=(1,0)$,
$$
[S]_E=\begin{pmatrix}0&1\\1&0\end{pmatrix}.
$$
(c) Since $[R_{\pi/2}]_E=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, the composition has matrix
$$
[R_{\pi/2}]_E[S]_E=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}-1&0\\0&1\end{pmatrix}.
$$
This is the matrix of $(x,y) \mapsto (-x,y)$, reflection across the $y$-axis. Directly, $R_{\pi/2}(S(x,y))=R_{\pi/2}(y,x)=(-x,y)$, as expected.`,
          ],
        },
        {
          kind: 'example',
          title: 'A map between two spaces with nonstandard bases',
          body: [
            String.raw`Let $\mathbb{R}_1[x]$ have ordered basis $\mathcal{B}=(1,1+x)$ and let $\mathbb{R}^2$ have ordered basis $\mathcal{C}=((1,1),(1,0))$. Define $T: \mathbb{R}_1[x] \to \mathbb{R}^2$ by $T(p)=(p(0),p(1))$. Compute $[T]_{\mathcal{B}}^{\mathcal{C}}$ and verify the coordinate identity on $p(x)=3-x$.`,
          ],
          solution: [
            String.raw`Evaluate on the domain basis:
$$
T(1)=(1,1)=1\cdot(1,1)+0\cdot(1,0), \qquad T(1+x)=(1,2)=2\cdot(1,1)-1\cdot(1,0).
$$
Hence the coordinate columns are $(1,0)^T$ and $(2,-1)^T$, and
$$
[T]_{\mathcal{B}}^{\mathcal{C}}=\begin{pmatrix}1&2\\0&-1\end{pmatrix}.
$$`,
            String.raw`Now $p(x)=3-x=4(1)-(1+x)$, so $[p]_{\mathcal{B}}=(4,-1)^T$. Also $T(p)=(3,2)$, and $(3,2)=2(1,1)+1(1,0)$, so $[T(p)]_{\mathcal{C}}=(2,1)^T$. The product is
$$
[T]_{\mathcal{B}}^{\mathcal{C}}[p]_{\mathcal{B}}=\begin{pmatrix}1&2\\0&-1\end{pmatrix}\begin{pmatrix}4\\-1\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix},
$$
which agrees with $[T(p)]_{\mathcal{C}}$.`,
          ],
        },
      ],
    },
    {
      id: 'composition-and-matrix-multiplication',
      heading: 'Composition and Matrix Multiplication',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Composition of linear maps corresponds to multiplication of their matrices. The bases on the intermediate space must match for the matrix product to be defined, and they cancel out of the final formula.`,
        },
        {
          kind: 'theorem',
          title: 'The matrix of a composition is the product of the matrices',
          body: [
            String.raw`Let $T: V \to W$ and $S: W \to U$ be linear maps between finite-dimensional spaces, with ordered bases $\mathcal{B}$ of $V$, $\mathcal{C}$ of $W$ and $\mathcal{D}$ of $U$. Then
$$
[S \circ T]_{\mathcal{B}}^{\mathcal{D}}=[S]_{\mathcal{C}}^{\mathcal{D}}\,[T]_{\mathcal{B}}^{\mathcal{C}}.
$$`,
          ],
          proof: [
            String.raw`For every $v \in V$, apply the coordinate identity for $S$ and then for $T$:
$$
[(S \circ T)(v)]_{\mathcal{D}}=[S(T(v))]_{\mathcal{D}}=[S]_{\mathcal{C}}^{\mathcal{D}}[T(v)]_{\mathcal{C}}=[S]_{\mathcal{C}}^{\mathcal{D}}[T]_{\mathcal{B}}^{\mathcal{C}}[v]_{\mathcal{B}}.
$$
Thus the matrix $M=[S]_{\mathcal{C}}^{\mathcal{D}}[T]_{\mathcal{B}}^{\mathcal{C}}$ satisfies $[ (S \circ T)(v) ]_{\mathcal{D}}=M[v]_{\mathcal{B}}$ for every $v \in V$. By the uniqueness part of the coordinate identity, $M=[S \circ T]_{\mathcal{B}}^{\mathcal{D}}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`In particular, on a single space with basis $\mathcal{B}$ we get $[S \circ T]_{\mathcal{B}}=[S]_{\mathcal{B}}[T]_{\mathcal{B}}$, and $[\operatorname{id}_V]_{\mathcal{B}}=I_n$. This explains why matrix multiplication is associative: composition of maps is associative.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`To apply the formula in practice, compute each matrix separately, check that the number of columns of the second matrix equals the number of rows of the first, and multiply in the order in which the maps act, with the rightmost map acting first. The intermediate basis must be the same on both factors; otherwise the product does not represent the composition.`,
        },
      ],
    },
    {
      id: 'change-of-basis',
      heading: 'Change of Basis',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A change of basis is the matrix of the identity map when the domain and codomain bases differ. It translates coordinates from one basis to another.`,
        },
        {
          kind: 'definition',
          title: 'Change-of-basis matrix',
          body: [
            String.raw`Let $V$ be finite-dimensional with ordered bases $\mathcal{B}=(b_1,\dots,b_n)$ and $\mathcal{C}=(c_1,\dots,c_n)$. The change-of-basis matrix from $\mathcal{B}$ to $\mathcal{C}$ is
$$
P_{\mathcal{C}\leftarrow\mathcal{B}}=[\operatorname{id}_V]_{\mathcal{B}}^{\mathcal{C}},
$$
the $n \times n$ matrix whose $j$-th column is $[b_j]_{\mathcal{C}}$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Coordinate change formula and inverses',
          body: [
            String.raw`For every $v \in V$,
$$
[v]_{\mathcal{C}}=P_{\mathcal{C}\leftarrow\mathcal{B}}[v]_{\mathcal{B}}.
$$
Moreover $P_{\mathcal{C}\leftarrow\mathcal{B}}$ is invertible and
$$
P_{\mathcal{C}\leftarrow\mathcal{B}}^{-1}=P_{\mathcal{B}\leftarrow\mathcal{C}}.
$$`,
          ],
          proof: [
            String.raw`Since $\operatorname{id}_V(v)=v$, the coordinate identity for the identity map gives $[v]_{\mathcal{C}}=[\operatorname{id}_V]_{\mathcal{B}}^{\mathcal{C}}[v]_{\mathcal{B}}=P_{\mathcal{C}\leftarrow\mathcal{B}}[v]_{\mathcal{B}}$. For the inverse, apply the composition formula to $\operatorname{id}_V \circ \operatorname{id}_V=\operatorname{id}_V$ with the middle basis $\mathcal{C}$:
$$
P_{\mathcal{B}\leftarrow\mathcal{C}}\,P_{\mathcal{C}\leftarrow\mathcal{B}}=[\operatorname{id}_V]_{\mathcal{C}}^{\mathcal{B}}[\operatorname{id}_V]_{\mathcal{B}}^{\mathcal{C}}=[\operatorname{id}_V]_{\mathcal{B}}^{\mathcal{B}}=I_n.
$$
Interchanging the roles of $\mathcal{B}$ and $\mathcal{C}$ gives $P_{\mathcal{C}\leftarrow\mathcal{B}}\,P_{\mathcal{B}\leftarrow\mathcal{C}}=I_n$ as well, so the two matrices are inverses of each other.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Reading the arrow',
          body: [
            String.raw`In $P_{\mathcal{C}\leftarrow\mathcal{B}}$, the arrow points from the basis of the input coordinates to the basis of the output coordinates. The columns list the old basis vectors in new coordinates, and the matrix acts by left multiplication on column vectors.
Because the identity map is an isomorphism, every change-of-basis matrix is invertible; its columns, being the coordinates of a basis, are linearly independent and span $\mathbb{F}^n$. Maps between spaces of different dimensions have rectangular representing matrices, with $\dim W$ rows and $\dim V$ columns.`,
            String.raw`A reliable way to build $P_{\mathcal{C}\leftarrow\mathcal{B}}$ is to solve $[b_j]_{\mathcal{C}}$ for each $j$ one at a time. Equivalently, the matrix $P_{\mathcal{C}\leftarrow\mathcal{B}}$ can be obtained from $P_{\mathcal{B}\leftarrow\mathcal{C}}$ by row reduction, or by inverting it when the second change-of-basis matrix is already known. In every case, multiplying the resulting matrix by $[v]_{\mathcal{B}}$ must return $[v]_{\mathcal{C}}$.`,
          ],
        },
      ],
    },
    {
      id: 'change-of-basis-for-endomorphisms',
      heading: 'Change of Basis for Endomorphisms',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`For a linear operator $T: V \to V$, changing the basis changes both the input and the output coordinates. The two change-of-basis matrices are inverses of each other, producing a conjugation formula.`,
        },
        {
          kind: 'theorem',
          title: 'Conjugation and the general two-space change of basis',
          body: [
            String.raw`Let $T: V \to V$ be linear and let $\mathcal{B},\mathcal{C}$ be ordered bases of $V$. Put $P=P_{\mathcal{C}\leftarrow\mathcal{B}}$. Then
$$
[T]_{\mathcal{C}}=P\,[T]_{\mathcal{B}}\,P^{-1}.
$$
More generally, if $T: V \to W$ is linear, $\mathcal{B},\mathcal{B}'$ are ordered bases of $V$, and $\mathcal{C},\mathcal{C}'$ are ordered bases of $W$, then
$$
[T]_{\mathcal{B}'}^{\mathcal{C}'}=P_{\mathcal{C}'\leftarrow\mathcal{C}}\,[T]_{\mathcal{B}}^{\mathcal{C}}\,P_{\mathcal{B}\leftarrow\mathcal{B}'}.
$$`,
          ],
          proof: [
            String.raw`For the first formula, let $v \in V$. By the coordinate change formula, $[v]_{\mathcal{B}}=P^{-1}[v]_{\mathcal{C}}$ and $[T(v)]_{\mathcal{C}}=P[T(v)]_{\mathcal{B}}$. Using the coordinate identity for $T$ in the basis $\mathcal{B}$,
$$
[T(v)]_{\mathcal{C}}=P[T(v)]_{\mathcal{B}}=P\,[T]_{\mathcal{B}}\,[v]_{\mathcal{B}}=P\,[T]_{\mathcal{B}}\,P^{-1}[v]_{\mathcal{C}}.
$$
Since this holds for every $v$ and every coordinate vector occurs, uniqueness of the representing matrix gives $[T]_{\mathcal{C}}=P[T]_{\mathcal{B}}P^{-1}$.`,
            String.raw`For the general formula, let $M=[T]_{\mathcal{B}}^{\mathcal{C}}$. Starting from $[v]_{\mathcal{B}'}$, convert to the old domain basis, apply $M$, and convert to the new codomain basis:
$$
[T(v)]_{\mathcal{C}'}=P_{\mathcal{C}'\leftarrow\mathcal{C}}[T(v)]_{\mathcal{C}}=P_{\mathcal{C}'\leftarrow\mathcal{C}}\,M\,[v]_{\mathcal{B}}=P_{\mathcal{C}'\leftarrow\mathcal{C}}\,M\,P_{\mathcal{B}\leftarrow\mathcal{B}'}[v]_{\mathcal{B}'}.
$$
Uniqueness of the matrix representing $T$ relative to $\mathcal{B}'$ and $\mathcal{C}'$ gives the stated identity.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`In the endomorphism case the same matrix $P$ appears on the left and its inverse on the right, so changing basis twice combines consistently: if $Q=P_{\mathcal{D}\leftarrow\mathcal{C}}$, then $(QP)[T]_{\mathcal{B}}(QP)^{-1}=Q\bigl(P[T]_{\mathcal{B}}P^{-1}\bigr)Q^{-1}$.`,
        },
        {
          kind: 'example',
          title: 'Computing a changed matrix directly and by conjugation',
          body: [
            String.raw`Let $T: \mathbb{R}^2 \to \mathbb{R}^2$ be $T(x,y)=(3x+y,\; x+3y)$. Let $E$ be the standard basis and $\mathcal{C}=((1,1),(1,-1))$. Compute $[T]_{\mathcal{C}}$ (a) directly from the definition and (b) from $[T]_E$ using the conjugation formula.`,
          ],
          solution: [
            String.raw`(a) Evaluate on the basis vectors:
$$
T(1,1)=(4,4)=4(1,1)+0(1,-1), \qquad T(1,-1)=(2,-2)=0(1,1)+2(1,-1).
$$
Hence the columns in the basis $\mathcal{C}$ are $(4,0)^T$ and $(0,2)^T$, so
$$
[T]_{\mathcal{C}}=\begin{pmatrix}4&0\\0&2\end{pmatrix}.
$$`,
            String.raw`(b) In the standard basis, the columns are $T(1,0)=(3,1)$ and $T(0,1)=(1,3)$, so
$$
A=[T]_E=\begin{pmatrix}3&1\\1&3\end{pmatrix}.
$$
The change-of-basis matrix $P=P_{\mathcal{C}\leftarrow E}$ has columns $[e_1]_{\mathcal{C}}$ and $[e_2]_{\mathcal{C}}$. Solving
$$
(1,0)=a(1,1)+b(1,-1) \implies a=b=\tfrac12, \qquad (0,1)=a(1,1)+b(1,-1) \implies a=\tfrac12,\ b=-\tfrac12,
$$
we obtain
$$
P=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}, \qquad P^{-1}=P_{E\leftarrow\mathcal{C}}=\begin{pmatrix}1&1\\1&-1\end{pmatrix}.
$$
Then
$$
PAP^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3&1\\1&3\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}4&2\\4&-2\end{pmatrix}
=\frac12\begin{pmatrix}8&0\\0&4\end{pmatrix}
=\begin{pmatrix}4&0\\0&2\end{pmatrix},
$$
which agrees with the direct computation.`,
          ],
        },
      ],
    },
    {
      id: 'similarity-and-invariants',
      heading: 'Similar Matrices and Invariants',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`The conjugation formula suggests grouping matrices that represent the same linear operator in different bases.`,
        },
        {
          kind: 'definition',
          title: 'Similar matrices',
          body: [
            String.raw`Two square matrices $A,B \in M_n(\mathbb{F})$ are similar if there exists an invertible matrix $P \in M_n(\mathbb{F})$ such that
$$
B=PAP^{-1}.
$$
Equivalently, $A=P^{-1}BP$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Similarity is an equivalence relation',
          body: [
            String.raw`Similarity on $M_n(\mathbb{F})$ is reflexive, symmetric and transitive.`,
          ],
          proof: [
            String.raw`Reflexive: $A=I_nAI_n^{-1}$. Symmetric: if $B=PAP^{-1}$, then $A=P^{-1}BP=(P^{-1})B(P^{-1})^{-1}$. Transitive: if $B=PAP^{-1}$ and $C=QBQ^{-1}$, then
$$
C=Q(PAP^{-1})Q^{-1}=(QP)A(QP)^{-1},
$$
and $QP$ is invertible.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Similar matrices represent the same endomorphism relative to different bases, so they share numerical invariants. They always have the same trace, because the trace is cyclic:
$$
\operatorname{tr}(PAP^{-1})=\operatorname{tr}\bigl((PA)P^{-1}\bigr)=\operatorname{tr}\bigl(P^{-1}(PA)\bigr)=\operatorname{tr}(A).
$$
They also have the same rank, since multiplying by invertible matrices does not change rank: the kernel of $PAP^{-1}$ has the same dimension as the kernel of $A$. Once the determinant is available, multiplicativity gives $\det(PAP^{-1})=\det(P)\det(A)\det(P^{-1})=\det(A)$, and the characteristic polynomial is likewise unchanged because
$$
\det(\lambda I-PAP^{-1})=\det\bigl(P(\lambda I-A)P^{-1}\bigr)=\det(\lambda I-A).
$$
In particular, matrices with different traces, ranks or characteristic polynomials cannot be similar.

These invariants are necessary for similarity but not sufficient. For example, $I_2$ and $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ both have trace $2$, rank $2$ and determinant $1$, yet they are not similar: if $P^{-1}AP=I_2$, then $A=P I_2 P^{-1}=I_2$, a contradiction. Deciding similarity in general requires more detailed information about a linear operator, which leads to eigenvalues, diagonalization and minimal polynomials later.`,
        },
      ],
    },
    {
      id: 'pitfalls-and-notation',
      heading: 'Common Pitfalls',
      blocks: [
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`Coordinates depend on the order of the basis; reordering the basis reorders the entries of every coordinate vector and the columns of every representing matrix.`,
            String.raw`The matrix $[T]_{\mathcal{B}}^{\mathcal{C}}$ has $\dim W$ rows and $\dim V$ columns: columns are indexed by the domain basis and rows by the codomain basis.`,
            String.raw`In a change-of-basis matrix $P_{\mathcal{C}\leftarrow\mathcal{B}}$, the columns are the old basis vectors expressed in the new basis, and $[v]_{\mathcal{C}}=P_{\mathcal{C}\leftarrow\mathcal{B}}[v]_{\mathcal{B}}$; the inverse arrow goes the other way.`,
            String.raw`For an endomorphism, the conjugated matrix is $P[T]_{\mathcal{B}}P^{-1}$ with $P=P_{\mathcal{C}\leftarrow\mathcal{B}}$, not $P^{-1}[T]_{\mathcal{B}}P$. Testing both sides on a single coordinate vector catches order errors quickly.`,
            String.raw`Similar matrices need not be equal, and matrices with different sizes cannot be similar.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`With these tools, every linear map between finite-dimensional spaces can be studied through a concrete matrix, and questions about a map can be translated into questions about its matrix in a convenient basis. The next notes use this translation to define the determinant, study eigenvalues and decide when an operator is [[diagonalization-and-minimal-polynomial#diagonalization-procedure-and-examples|diagonalizable]].`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`In $\mathbb{R}^3$, let $\mathcal{B}=((1,0,1),(0,1,1),(1,1,0))$. Verify that $\mathcal{B}$ is a basis and compute $[v]_{\mathcal{B}}$ for $v=(1,1,1)$.`,
      hint: String.raw`For the coordinates of $v$, solve $a+c=1$, $b+c=1$, $a+b=1$.`,
      answer: String.raw`Suppose $a(1,0,1)+b(0,1,1)+c(1,1,0)=\mathbf{0}$. Comparing coordinates gives
$$
a+c=0, \qquad b+c=0, \qquad a+b=0.
$$
From the first two equations $a=b=-c$, and the third gives $-2c=0$, hence $c=0$ and then $a=b=0$. Thus the three vectors are linearly independent, and since they are three vectors in a three-dimensional space they form a basis.

For $v=(1,1,1)$, solve
$$
a(1,0,1)+b(0,1,1)+c(1,1,0)=(1,1,1),
$$
that is, $a+c=1$, $b+c=1$ and $a+b=1$. Adding the first two equations gives $a+b+2c=2$; subtracting the third equation gives $2c=1$, so $c=\tfrac12$. Then $a=1-c=\tfrac12$ and $b=1-c=\tfrac12$. Therefore
$$
[v]_{\mathcal{B}}=\begin{pmatrix}\tfrac12\\ \tfrac12\\ \tfrac12\end{pmatrix}.
$$
Check: $\tfrac12(1,0,1)+\tfrac12(0,1,1)+\tfrac12(1,1,0)=\tfrac12(2,2,2)=(1,1,1)$.`,
    },
    {
      prompt: String.raw`Let $T: \mathbb{R}^3 \to \mathbb{R}^2$ be $T(x,y,z)=(2x-y+z,\; x+3y-2z)$. Find the matrix of $T$ relative to the standard bases and verify the coordinate identity on $v=(1,2,-1)$.`,
      answer: String.raw`The standard basis vectors of $\mathbb{R}^3$ map to
$$
T(1,0,0)=(2,1)^T, \qquad T(0,1,0)=(-1,3)^T, \qquad T(0,0,1)=(1,-2)^T,
$$
so the matrix is
$$
[T]=\begin{pmatrix}2&-1&1\\1&3&-2\end{pmatrix}.
$$
For $v=(1,2,-1)^T$,
$$
T(v)=(2-2-1,\;1+6+2)^T=(-1,9)^T,
$$
and
$$
[T][v]=\begin{pmatrix}2&-1&1\\1&3&-2\end{pmatrix}\begin{pmatrix}1\\2\\-1\end{pmatrix}=\begin{pmatrix}2-2-1\\1+6+2\end{pmatrix}=\begin{pmatrix}-1\\9\end{pmatrix}.
$$`,
    },
    {
      prompt: String.raw`Let $D: \mathbb{R}_2[x] \to \mathbb{R}_1[x]$ be differentiation, with ordered bases $\mathcal{B}=(1,x,x^2)$ of $\mathbb{R}_2[x]$ and $\mathcal{C}=(1,1+x)$ of $\mathbb{R}_1[x]$. Compute $[D]_{\mathcal{B}}^{\mathcal{C}}$ and verify the coordinate identity on $p(x)=2+3x-x^2$.`,
      answer: String.raw`We have $D(1)=0$, $D(x)=1$ and $D(x^2)=2x$. In the basis $\mathcal{C}$:
$$
[0]_{\mathcal{C}}=\begin{pmatrix}0\\0\end{pmatrix}, \qquad [1]_{\mathcal{C}}=\begin{pmatrix}1\\0\end{pmatrix}, \qquad [2x]_{\mathcal{C}}=\begin{pmatrix}-2\\2\end{pmatrix},
$$
because $2x=2(1+x)-2(1)$. Hence
$$
[D]_{\mathcal{B}}^{\mathcal{C}}=\begin{pmatrix}0&1&-2\\0&0&2\end{pmatrix}.
$$
For $p(x)=2+3x-x^2$ we have $[p]_{\mathcal{B}}=(2,3,-1)^T$ and $p'(x)=3-2x$. Writing $3-2x=a(1)+b(1+x)$ gives $b=-2$ and $a=5$, so $[p']_{\mathcal{C}}=(5,-2)^T$. The matrix product is
$$
\begin{pmatrix}0&1&-2\\0&0&2\end{pmatrix}\begin{pmatrix}2\\3\\-1\end{pmatrix}=\begin{pmatrix}3+2\\-2\end{pmatrix}=\begin{pmatrix}5\\-2\end{pmatrix},
$$
as required.`,
    },
    {
      prompt: String.raw`Let $E$ be the standard basis of $\mathbb{R}^2$ and $\mathcal{B}=((2,1),(1,1))$. Compute $P_{\mathcal{B}\leftarrow E}$ and $P_{E\leftarrow\mathcal{B}}$, verify that they are inverses, and find $[v]_{\mathcal{B}}$ for $v=(5,3)$.`,
      answer: String.raw`The columns of $P_{\mathcal{B}\leftarrow E}$ are the coordinate vectors of $e_1,e_2$ in $\mathcal{B}$. Solving
$$
(1,0)=a(2,1)+b(1,1) \implies 2a+b=1,\ a+b=0 \implies a=1,\ b=-1,
$$
and
$$
(0,1)=a(2,1)+b(1,1) \implies 2a+b=0,\ a+b=1 \implies a=-1,\ b=2,
$$
we get
$$
P_{\mathcal{B}\leftarrow E}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}.
$$
The columns of $P_{E\leftarrow\mathcal{B}}$ are the basis vectors of $\mathcal{B}$ in standard coordinates, so
$$
P_{E\leftarrow\mathcal{B}}=\begin{pmatrix}2&1\\1&1\end{pmatrix}.
$$
Indeed
$$
\begin{pmatrix}1&-1\\-1&2\end{pmatrix}\begin{pmatrix}2&1\\1&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}.
$$
Finally,
$$
[v]_{\mathcal{B}}=P_{\mathcal{B}\leftarrow E}\begin{pmatrix}5\\3\end{pmatrix}=\begin{pmatrix}5-3\\-5+6\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}.
$$
Check: $2(2,1)+1(1,1)=(5,3)$.`,
    },
    {
      prompt: String.raw`Let $T(x,y)=(5x-2y,\;-2x+5y)$ on $\mathbb{R}^2$ and let $\mathcal{B}=((1,1),(1,-1))$. Compute $[T]_{\mathcal{B}}$ both directly and by conjugating $[T]_E$, where $E$ is the standard basis.`,
      answer: String.raw`Directly:
$$
T(1,1)=(3,3)=3(1,1)+0(1,-1), \qquad T(1,-1)=(7,-7)=0(1,1)+7(1,-1),
$$
so
$$
[T]_{\mathcal{B}}=\begin{pmatrix}3&0\\0&7\end{pmatrix}.
$$
By conjugation, $[T]_E=A=\begin{pmatrix}5&-2\\-2&5\end{pmatrix}$ and
$$
P=P_{\mathcal{B}\leftarrow E}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}, \qquad P^{-1}=P_{E\leftarrow\mathcal{B}}=\begin{pmatrix}1&1\\1&-1\end{pmatrix}.
$$
Then
$$
PAP^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}5&-2\\-2&5\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3&7\\3&-7\end{pmatrix}
=\frac12\begin{pmatrix}6&0\\0&14\end{pmatrix}
=\begin{pmatrix}3&0\\0&7\end{pmatrix}.
$$
Both methods agree.`,
    },
    {
      prompt: String.raw`Prove that similar matrices have the same trace and the same rank.`,
      answer: String.raw`Let $B=PAP^{-1}$ with $P$ invertible. For the trace, using the cyclic property $\operatorname{tr}(XY)=\operatorname{tr}(YX)$,
$$
\operatorname{tr}(B)=\operatorname{tr}\bigl((PA)P^{-1}\bigr)=\operatorname{tr}\bigl(P^{-1}(PA)\bigr)=\operatorname{tr}\bigl((P^{-1}P)A\bigr)=\operatorname{tr}(A).
$$
For the rank, note first that multiplication by an invertible matrix preserves rank. If $Q$ is invertible, then $\operatorname{ker}(QA)=\operatorname{ker}(A)$, since $QAx=0$ if and only if $Ax=0$, so rank-nullity gives $\operatorname{rank}(QA)=\operatorname{rank}(A)$. Also the column space of $AQ$ equals the column space of $A$, because $Q$ is surjective, so $\operatorname{rank}(AQ)=\operatorname{rank}(A)$. Applying these facts with $Q=P$ and $Q=P^{-1}$ gives
$$
\operatorname{rank}(PAP^{-1})=\operatorname{rank}(AP^{-1})=\operatorname{rank}(A).
$$`,
      hint: String.raw`Use the cyclic property of trace and show that an invertible factor does not change rank.`,
    },
  ],
  takeaways: [
    String.raw`Fixing an ordered basis gives a linear isomorphism $v \mapsto [v]_{\mathcal{B}}$ from $V$ to $\mathbb{F}^n$, and every [[linear-transformations|linear map]] becomes matrix multiplication.`,
    String.raw`The $j$-th column of $[T]_{\mathcal{B}}^{\mathcal{C}}$ is the coordinate vector $[T(b_j)]_{\mathcal{C}}$, and $[T(v)]_{\mathcal{C}}=[T]_{\mathcal{B}}^{\mathcal{C}}[v]_{\mathcal{B}}$.`,
    String.raw`Composition of linear maps corresponds to matrix multiplication, with the basis on the intermediate space matching on both sides.`,
    String.raw`Changing [[basis|basis]] transforms coordinates by $P_{\mathcal{C}\leftarrow\mathcal{B}}$ and conjugates an endomorphism matrix as $[T]_{\mathcal{C}}=P[T]_{\mathcal{B}}P^{-1}$.`,
    String.raw`Similar [[matrices|matrices]] represent the same endomorphism in different bases and share trace, rank, [[determinant|determinant]] and characteristic polynomial.`,
  ],
};
