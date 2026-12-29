// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const diagonalizationAndMinimalPolynomial: Note = {
  slug: 'diagonalization-and-minimal-polynomial',
  order: 15,
  stage: 4,
  title: 'Diagonalization and Minimal Polynomial',
  summary: String.raw`Eigenvalues, eigenvectors and eigenspaces describe how a linear operator acts along invariant directions. This note develops the characteristic polynomial, diagonalization criteria, annihilating and minimal polynomials, the Cayley-Hamilton theorem and a minimal-polynomial test for diagonalizability.`,
  keywords: [
    'eigenvalue',
    'eigenvector',
    'eigenspace',
    'characteristic polynomial',
    'algebraic multiplicity',
    'geometric multiplicity',
    'diagonalization',
    'diagonalizable matrix',
    'minimal polynomial',
    'annihilating polynomial',
    'cayley-hamilton theorem',
    'nilpotent matrix',
    'jordan block',
    'similar matrices',
    'cayley hamilton',
    'roots of minimal polynomial',
  ],
  prerequisites: ['polynomials', 'determinant', 'coordinate-and-matrix-representation'],
  seeAlso: ['sums-and-direct-sums', 'real-and-complex-numbers', 'linear-transformations'],
  sections: [
    {
      id: 'eigenvalues-eigenvectors-and-eigenspaces',
      heading: 'Eigenvalues, Eigenvectors and Eigenspaces',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Diagonal matrices are easiest to use: powers, determinants and linear systems are read off from their diagonal entries. We ask when a linear operator becomes diagonal in a suitable basis; the answer is governed by directions along which the operator scales vectors.`,
        },
        {
          kind: 'definition',
          title: 'Eigenvalue, eigenvector and eigenspace',
          body: [
            String.raw`Let $V$ be a finite-dimensional vector space over a field $\mathbb{F}$, and let $T:V\to V$ be linear. An element $\lambda\in\mathbb{F}$ is an eigenvalue of $T$ if there exists a nonzero vector $v\in V$ such that $Tv=\lambda v$. Such a vector $v$ is an eigenvector of $T$ belonging to $\lambda$. The eigenspace of $T$ for $\lambda$ is
$$
E_\lambda=\operatorname{ker}(T-\lambda I)=\{v\in V:Tv=\lambda v\}.
$$`,
            String.raw`For an $n\times n$ matrix $A$ over $\mathbb{F}$, the same definitions apply with $Av=\lambda v$, and $E_\lambda=\operatorname{ker}(A-\lambda I)$. Each eigenspace is a subspace containing $0$, but $0$ is never an eigenvector. The geometric multiplicity of $\lambda$ is $\dim E_\lambda$, and $\lambda$ is an eigenvalue exactly when $E_\lambda\ne\{\mathbf{0}\}$. Since $E_0=\operatorname{ker} T$, the scalar $0$ is an eigenvalue exactly when $T$ is singular.`,
          ],
        },
      ],
    },
    {
      id: 'characteristic-polynomial-and-eigenvalue-criterion',
      heading: 'Characteristic Polynomial and Eigenvalue Criterion',
      blocks: [
        {
          kind: 'theorem',
          title: 'Eigenvalue criterion',
          body: [
            String.raw`Let $T:V\to V$ be linear with matrix $A$ relative to some basis, and let $\lambda\in\mathbb{F}$. Then $\lambda$ is an eigenvalue of $T$ if and only if $T-\lambda I$ is singular, equivalently if and only if
$$
\det(A-\lambda I)=0.
$$`,
          ],
          proof: [
            String.raw`By definition $\lambda$ is an eigenvalue if and only if there exists $v\ne0$ with $(T-\lambda I)v=0$, which says exactly that the kernel of $T-\lambda I$ is nontrivial. A square matrix is singular if and only if its determinant vanishes, and the determinant of $T-\lambda I$ is independent of the chosen basis.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Characteristic polynomial',
          body: [
            String.raw`The characteristic polynomial of $T$ (or of its matrix $A$) is
$$
p_T(\lambda)=\det(\lambda I-A).
$$
Expanding the determinant shows that $p_T(\lambda)$ is a monic polynomial of degree $n$ over $\mathbb{F}$, with
$$
p_T(\lambda)=\lambda^n-\operatorname{tr}(A)\lambda^{n-1}+\cdots+(-1)^n\det(A).
$$
In particular the coefficient of $\lambda^{n-1}$ is minus the trace of $A$, and the constant term is $(-1)^n\det(A)$.`,
            String.raw`Some texts use $\det(A-\lambda I)$; the two conventions differ by $(-1)^n$ and have the same roots and multiplicities, but $\det(\lambda I-A)$ is always monic.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Similarity invariance',
          body: [
            String.raw`If $A$ and $B$ are [[coordinate-and-matrix-representation|similar matrices]] over $\mathbb{F}$, then $p_A(\lambda)=p_B(\lambda)$. Hence the characteristic polynomial depends only on the linear operator, not on the basis chosen to represent it.`,
          ],
          proof: [
            String.raw`Let $B=P^{-1}AP$ for an invertible $P$. Then
$$
p_B(\lambda)=\det(\lambda I-P^{-1}AP)
=\det\bigl(P^{-1}(\lambda I-A)P\bigr)
=\det(P^{-1})\det(\lambda I-A)\det(P)
=p_A(\lambda).
$$`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`By the eigenvalue criterion, the eigenvalues of $T$ in $\mathbb{F}$ are the roots of $p_T$ in $\mathbb{F}$; hence there are at most $n$ distinct eigenvalues. For an eigenvalue $\lambda$, its algebraic multiplicity $a_\lambda$ is its multiplicity as a root of $p_T$. The algebraic multiplicities of eigenvalues in $\mathbb{F}$ sum to at most $n$, with equality exactly when $p_T$ splits into linear factors over $\mathbb{F}$.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`Eigenvalues depend on the field. The $90^\circ$ rotation $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ has
$$
p_R(\lambda)=\det\begin{pmatrix}\lambda&1\\-1&\lambda\end{pmatrix}=\lambda^2+1,
$$
with no real root. Thus $R$ has no real eigenvalues or eigenvectors, since it rotates every nonzero vector away from its line. Over $\mathbb{C}$, $p_R=(\lambda-i)(\lambda+i)$, with eigenvalues $\pm i$ and eigenvectors $(1,-i)$, $(1,i)$.`,
        },
      ],
    },
    {
      id: 'multiplicity-and-diagonalizability',
      heading: 'Multiplicity, Direct Sums and Diagonalizability',
      blocks: [
        {
          kind: 'definition',
          title: 'Algebraic multiplicity',
          body: [
            String.raw`For an eigenvalue $\lambda\in\mathbb{F}$ of $T$, its algebraic multiplicity $a_\lambda$ is its multiplicity as a root of $p_T$, and its geometric multiplicity is $g_\lambda=\dim E_\lambda$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Eigenspaces of distinct eigenvalues',
          body: [
            String.raw`Let $\lambda_1,\dots,\lambda_k$ be distinct elements of $\mathbb{F}$. Then the sum of the eigenspaces $E_{\lambda_1},\dots,E_{\lambda_k}$ is direct:
$$
E_{\lambda_1}+\cdots+E_{\lambda_k}=E_{\lambda_1}\oplus\cdots\oplus E_{\lambda_k}.
$$
In particular, the sum of the geometric multiplicities of distinct eigenvalues is at most $\dim V$.`,
          ],
          proof: [
            String.raw`We induct on $k$. Any relation $v_1+\cdots+v_k=0$ with $v_i\in E_{\lambda_i}$ and $k=1$ gives $v_1=0$. For $k\ge2$, apply $T-\lambda_kI$: since $(T-\lambda_kI)v_k=0$ and $(T-\lambda_kI)v_i=(\lambda_i-\lambda_k)v_i$,
$$
\sum_{i=1}^{k-1}(\lambda_i-\lambda_k)v_i=0.
$$
Each term lies in $E_{\lambda_i}$, so by induction every term is zero; since $\lambda_i\ne\lambda_k$, $v_i=0$ for $i<k$, and then $v_k=0$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Geometric multiplicity bound',
          body: [
            String.raw`For every eigenvalue $\lambda\in\mathbb{F}$ of $T$,
$$
1\le g_\lambda\le a_\lambda.
$$`,
          ],
          proof: [
            String.raw`Choose a basis $v_1,\dots,v_g$ of $E_\lambda$ and extend it to a basis of $V$. Since $Tv_i=\lambda v_i$, the matrix of $T$ is block upper triangular with diagonal blocks $\lambda I_g$ and $B'$. Hence $p_T(x)=(x-\lambda)^g p_{B'}(x)$, so $(x-\lambda)^g\mid p_T$ and $g\le a_\lambda$. Since $\lambda$ is an eigenvalue, $g\ge1$.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Diagonalizable operator and matrix',
          body: [
            String.raw`A linear operator $T:V\to V$ is diagonalizable over $\mathbb{F}$ if $V$ has a basis of eigenvectors. An $n\times n$ matrix $A$ is diagonalizable over $\mathbb{F}$ if there are an invertible matrix $P$ over $\mathbb{F}$ and a diagonal matrix $D$ with
$$
A=PDP^{-1},
\qquad\text{equivalently}\qquad
P^{-1}AP=D.
$$
The columns of $P$ are eigenvectors and the diagonal entries of $D$ are the matching eigenvalues in order.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Equivalent criteria for diagonalizability',
          body: [
            String.raw`For a linear operator $T$ on an $n$-dimensional space $V$ over $\mathbb{F}$, the following conditions are equivalent:
(1) $T$ is diagonalizable over $\mathbb{F}$;
(2) $V$ has a basis of $n$ eigenvectors of $T$;
(3) $V=E_{\lambda_1}\oplus\cdots\oplus E_{\lambda_r}$, where $\lambda_1,\dots,\lambda_r$ are the distinct eigenvalues of $T$ in $\mathbb{F}$;
(4) $\sum_{\lambda}\dim E_\lambda=n$, where the sum runs over the eigenvalues of $T$ in $\mathbb{F}$;
(5) $p_T$ splits into linear factors over $\mathbb{F}$ and $g_\lambda=a_\lambda$ for every eigenvalue $\lambda\in\mathbb{F}$.`,
          ],
          proof: [
            String.raw`Conditions (1) and (2) are the definition. Grouping a basis of eigenvectors by eigenvalue exhibits $V$ as the direct sum of the eigenspaces, and conversely taking bases of the eigenspaces in a direct sum gives a basis of eigenvectors; thus (2) and (3) are equivalent. Taking dimensions shows (3) is equivalent to (4). If $p_T$ splits, the algebraic multiplicities sum to $n$, so $\sum g_\lambda=n$ if and only if $g_\lambda=a_\lambda$ for every eigenvalue; if $p_T$ does not split, both sums are below $n$. Hence (4) and (5) are equivalent.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Distinct eigenvalues imply diagonalizability',
          body: [
            String.raw`If an $n\times n$ matrix $A$ over $\mathbb{F}$ has $n$ distinct eigenvalues in $\mathbb{F}$, then $A$ is diagonalizable over $\mathbb{F}$.`,
          ],
          proof: [
            String.raw`Choosing one eigenvector for each of the $n$ distinct eigenvalues gives $n$ vectors that are linearly independent by the [[sums-and-direct-sums|direct sum]] theorem, hence a basis of eigenvectors.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`A repeated eigenvalue need not prevent diagonalization: the scalar matrix $2I$ has only eigenvalue $2$ with algebraic multiplicity $2$, yet it is diagonal and $E_2$ is the whole space. What matters is whether the eigenspaces are large enough, not whether an eigenvalue repeats.`,
        },
      ],
    },
    {
      id: 'diagonalization-procedure-and-examples',
      heading: 'Diagonalization Procedure and Worked Examples',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            String.raw`Compute $p_A(\lambda)=\det(\lambda I-A)$ and find its roots in the field $\mathbb{F}$ (or a stated extension field).`,
            String.raw`For each eigenvalue $\lambda$, solve $(A-\lambda I)x=0$ to find a basis of $E_\lambda$.`,
            String.raw`Check whether the basis eigenvectors total $n$, equivalently whether $\sum_\lambda\dim E_\lambda=n$.`,
            String.raw`If so, form $P$ with those eigenvectors as columns and $D$ with matching eigenvalues on the diagonal; then $AP=PD$ and $A=PDP^{-1}$. Otherwise the matrix is not diagonalizable.`,
            String.raw`Verify by checking $AP=PD$, which avoids computing $P^{-1}$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Diagonalizing a 2x2 matrix',
          body: [
            String.raw`Diagonalize $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ over $\mathbb{R}$ by finding $P$ and diagonal $D$ with $A=PDP^{-1}$.`,
          ],
          solution: [
            String.raw`First compute
$$
p_A(\lambda)=\det\begin{pmatrix}\lambda-4&-1\\-2&\lambda-3\end{pmatrix}
=(\lambda-4)(\lambda-3)-2
=\lambda^2-7\lambda+10
=(\lambda-5)(\lambda-2).
$$
So the eigenvalues are $5$ and $2$. For $\lambda=5$,
$$
A-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix},
$$
and the equation $(A-5I)x=0$ gives $-x_1+x_2=0$, so $E_5=\operatorname{span}\{(1,1)\}$. For $\lambda=2$,
$$
A-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix},
$$
and $2x_1+x_2=0$, so $E_2=\operatorname{span}\{(1,-2)\}$.`,
            String.raw`Take
$$
P=\begin{pmatrix}1&1\\1&-2\end{pmatrix},
\qquad
D=\begin{pmatrix}5&0\\0&2\end{pmatrix}.
$$
Then $\det P=-3\ne0$, so $P$ is invertible, with
$$
P^{-1}=-\frac13\begin{pmatrix}-2&-1\\-1&1\end{pmatrix}
=\begin{pmatrix}2/3&1/3\\1/3&-1/3\end{pmatrix}.
$$
To verify, compute
$$
AP=\begin{pmatrix}5&2\\5&-4\end{pmatrix}=PD,
$$
so $P^{-1}AP=D$ and $A=PDP^{-1}$. Direct multiplication also confirms $PDP^{-1}=A$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Diagonalizing a 3x3 matrix with a repeated eigenvalue',
          body: [
            String.raw`Diagonalize $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$ over $\mathbb{R}$, and explain why the repeated eigenvalue causes no obstruction.`,
          ],
          solution: [
            String.raw`Expanding the characteristic [[determinant|determinant]] gives
$$
p_A(\lambda)=\det\begin{pmatrix}\lambda-2&-1&-1\\-1&\lambda-2&-1\\-1&-1&\lambda-2\end{pmatrix}
=(\lambda-4)(\lambda-1)^2.
$$
Thus the eigenvalues are $4$ with algebraic multiplicity $1$ and $1$ with algebraic multiplicity $2$. For $\lambda=4$,
$$
A-4I=\begin{pmatrix}-2&1&1\\1&-2&1\\1&1&-2\end{pmatrix},
$$
whose [[linear-transformations|kernel]] is $\operatorname{span}\{(1,1,1)\}$. For $\lambda=1$,
$$
A-I=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix},
$$
so the eigenspace is the plane $x_1+x_2+x_3=0=\operatorname{span}\{(1,-1,0),(1,0,-1)\}$, of dimension $2$.`,
            String.raw`The geometric multiplicities sum to $1+2=3$, equal to the algebraic multiplicities and to the dimension, so $A$ is diagonalizable. Set
$$
P=\begin{pmatrix}1&1&1\\1&-1&0\\1&0&-1\end{pmatrix},
\qquad
D=\begin{pmatrix}4&0&0\\0&1&0\\0&0&1\end{pmatrix}.
$$
Then $\det P=3\ne0$ and
$$
P^{-1}=\frac13\begin{pmatrix}1&1&1\\1&-2&1\\1&1&-2\end{pmatrix}.
$$
The columns of $P$ are eigenvectors, so $AP=PD$: indeed $A(1,1,1)=4(1,1,1)$ and $A(1,-1,0)=(1,-1,0)$, $A(1,0,-1)=(1,0,-1)$. Hence $P^{-1}AP=D$ and $A=PDP^{-1}$.`,
          ],
        },
      ],
    },
    {
      id: 'non-diagonalizable-matrices',
      heading: 'When Diagonalization Fails',
      blocks: [
        {
          kind: 'example',
          title: 'A Jordan block',
          body: [
            String.raw`Show that $J=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ is not diagonalizable over $\mathbb{R}$ (or over $\mathbb{C}$).`,
          ],
          solution: [
            String.raw`The characteristic polynomial is $p_J(\lambda)=(\lambda-2)^2$, so $2$ is the only eigenvalue with algebraic multiplicity $2$. Since
$$
J-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix},
$$
we have $E_2=\operatorname{ker}(J-2I)=\operatorname{span}\{(1,0)\}$, of dimension $1<2$. Hence there are not enough independent eigenvectors for a basis, so $J$ is not diagonalizable. Equivalently, $J=PDP^{-1}$ with $D$ diagonal would force $D=2I$ and hence $J=2I$, a contradiction. Notice that $2I$ has the same characteristic polynomial yet is diagonalizable, so $p_T$ alone does not decide diagonalizability.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Nilpotent matrices',
          body: [
            String.raw`The nilpotent matrix $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ has $N^2=0$, only eigenvalue $0$, and $E_0=\operatorname{ker} N$ of dimension $1<2$, so it is not diagonalizable; a diagonalizable nilpotent matrix would have to be zero.`,
          ],
        },
      ],
    },
    {
      id: 'annihilating-and-minimal-polynomials',
      heading: 'Annihilating and Minimal Polynomials',
      blocks: [
        {
          kind: 'definition',
          title: 'Annihilating polynomial and minimal polynomial',
          body: [
            String.raw`Let $T:V\to V$ be linear over $\mathbb{F}$, and let $p(x)=a_0+a_1x+\cdots+a_mx^m\in\mathbb{F}[x]$. The evaluation of $p$ at $T$ is the operator
$$
p(T)=a_0I+a_1T+\cdots+a_mT^m.
$$
Constants are interpreted as scalar multiples of the identity, and the zero polynomial evaluates to the zero operator. We say that $p$ annihilates $T$ if $p(T)=0$. The minimal polynomial $m_T$ of $T$ is the monic polynomial of smallest degree that annihilates $T$. For a square matrix $A$, the same definitions apply with $A$ in place of $T$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Existence, uniqueness and divisibility',
          body: [
            String.raw`Let $T$ be a linear operator on an $n$-dimensional vector space with $n\ge1$. Then its minimal polynomial $m_T$ exists, is unique, is monic, and divides every polynomial that annihilates $T$. Moreover,
$$
1\le\deg m_T\le n.
$$`,
          ],
          proof: [
            String.raw`The space of operators on $V$ has dimension $n^2$, so the $n^2+1$ operators $I,T,\dots,T^{n^2}$ are linearly dependent; hence some nonzero polynomial of degree at most $n^2$ annihilates $T$. Divide a nonzero annihilator of least degree by its leading coefficient to obtain $m_T$.`,
            String.raw`If $m,m'$ are monic minimal-degree annihilators, then $m-m'$ annihilates $T$ and has degree below $\deg m$; if nonzero, scaling it to be monic contradicts minimality. Hence $m=m'$.`,
            String.raw`For any annihilator $p$, divide $p=qm_T+r$ with $r=0$ or $\deg r<\deg m_T$. Then $r(T)=p(T)-q(T)m_T(T)=0$; if $r\ne0$, scaling $r$ to be monic contradicts minimality, so $r=0$ and $m_T\mid p$. Since $1(T)=I\ne0$, $\deg m_T\ge1$; Cayley-Hamilton below shows $p_T$ annihilates $T$, so $m_T\mid p_T$ and $\deg m_T\le n$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The minimal polynomial of a diagonal matrix is easy to read off. Let $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$. For any polynomial $q$,
$$
q(D)=\operatorname{diag}\bigl(q(\lambda_1),\dots,q(\lambda_n)\bigr),
$$
so $q$ annihilates $D$ exactly when $q(\lambda_i)=0$ for every diagonal entry. Hence
$$
m_D(x)=\prod_{\mu}\ (x-\mu),
$$
where the product runs over the distinct values among $\lambda_1,\dots,\lambda_n$. In particular, a scalar matrix $\lambda I$ has minimal polynomial $x-\lambda$ (for $n\ge1$), regardless of $n$. For example, $D=\operatorname{diag}(2,2,3)$ has $p_D(x)=(x-2)^2(x-3)$ but $m_D(x)=(x-2)(x-3)$, while $2I$ has $p_{2I}(x)=(x-2)^2$ and $m_{2I}(x)=x-2$.`,
        },
        {
          kind: 'remark',
          title: 'Minimal polynomial and similarity',
          body: [
            String.raw`If $B=P^{-1}AP$, then $p(B)=P^{-1}p(A)P$ for every polynomial $p$, so $p$ annihilates $B$ exactly when it annihilates $A$. Thus $p_T$ and $m_T$ are invariants of the operator.`,
          ],
        },
      ],
    },
    {
      id: 'cayley-hamilton-and-roots',
      heading: 'Cayley-Hamilton Theorem and Eigenvalues of the Minimal Polynomial',
      blocks: [
        {
          kind: 'theorem',
          title: 'Cayley-Hamilton theorem',
          body: [
            String.raw`Let $A$ be an $n\times n$ matrix over $\mathbb{F}$ with characteristic polynomial
$$
p_A(\lambda)=\det(\lambda I-A)=\lambda^n+c_{n-1}\lambda^{n-1}+\cdots+c_1\lambda+c_0.
$$
Then
$$
p_A(A)=A^n+c_{n-1}A^{n-1}+\cdots+c_1A+c_0I=0.
$$
The same statement holds for any linear operator $T$ on a finite-dimensional vector space.`,
          ],
          proof: [
            String.raw`Let $B(\lambda)=\operatorname{adj}(\lambda I-A)$. Then $(\lambda I-A)B(\lambda)=p_A(\lambda)I$. Each entry of $B(\lambda)$ has degree at most $n-1$ in $\lambda$, so write $B(\lambda)=B_{n-1}\lambda^{n-1}+\cdots+B_0$ with $B_i\in M_n(\mathbb{F})$. Comparing coefficients gives
$$
B_{n-1}=I,\qquad B_{k-1}-AB_k=c_kI\ (1\le k\le n-1),\qquad -AB_0=c_0I.
$$
Multiply the first equation by $A^n$, the $k$-th by $A^k$, the last by $I$, and add. The terms telescope to $0$ on the left and $p_A(A)$ on the right, so $p_A(A)=0$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Cayley-Hamilton lets one reduce every power of $A$ to a combination of $I,A,\dots,A^{n-1}$. It also gives an inverse formula when $A$ is invertible. If $c_0=(-1)^n\det A\ne0$, then $p_A(A)=0$ rearranges to
$$
A\bigl(A^{n-1}+c_{n-1}A^{n-2}+\cdots+c_1I\bigr)=-c_0I,
$$
so
$$
A^{-1}=-\frac{1}{c_0}\bigl(A^{n-1}+c_{n-1}A^{n-2}+\cdots+c_1I\bigr).
$$
For a $2\times2$ matrix this reduces to $A^{-1}=\frac{1}{\det A}\bigl((\operatorname{tr}A)I-A\bigr)$.`,
        },
        {
          kind: 'theorem',
          title: 'Roots of the minimal polynomial',
          body: [
            String.raw`Let $T:V\to V$ be linear over $\mathbb{F}$, and let $\lambda\in\mathbb{F}$. Then $\lambda$ is an eigenvalue of $T$ if and only if $m_T(\lambda)=0$. Consequently $m_T$ and $p_T$ have exactly the same distinct roots in $\mathbb{F}$.`,
          ],
          proof: [
            String.raw`If $\lambda$ is an eigenvalue with eigenvector $v\ne0$, then $T^kv=\lambda^kv$, so $0=m_T(T)v=m_T(\lambda)v$ and hence $m_T(\lambda)=0$. Conversely, if $m_T(\lambda)=0$, then Cayley-Hamilton and divisibility give $m_T\mid p_T$, so $p_T(\lambda)=0$ and $\lambda$ is an eigenvalue by the eigenvalue criterion. Thus $m_T$ and $p_T$ have the same distinct roots in $\mathbb{F}$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Cayley-Hamilton and an inverse',
          body: [
            String.raw`Verify the Cayley-Hamilton theorem for $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$ and use it to compute $A^{-1}$.`,
          ],
          solution: [
            String.raw`Here $\operatorname{tr}A=5$ and $\det A=6-1=5$, so
$$
p_A(\lambda)=\lambda^2-5\lambda+5.
$$
Cayley-Hamilton predicts $A^2-5A+5I=0$. Indeed,
$$
A^2=\begin{pmatrix}5&5\\5&10\end{pmatrix},
\qquad
5A-5I=\begin{pmatrix}10&5\\5&15\end{pmatrix}-\begin{pmatrix}5&0\\0&5\end{pmatrix}
=\begin{pmatrix}5&5\\5&10\end{pmatrix},
$$
so $A^2=5A-5I$. Since $\det A=5\ne0$, $A$ is invertible and $A^2-5A=-5I$ gives
$$
A(A-5I)=-5I,
\qquad
A^{-1}=-\frac15(A-5I)=\frac15(5I-A)=\frac15\begin{pmatrix}3&-1\\-1&2\end{pmatrix}.
$$
Checking,
$$
A\cdot\frac15\begin{pmatrix}3&-1\\-1&2\end{pmatrix}
=\frac15\begin{pmatrix}5&0\\0&5\end{pmatrix}=I.
$$`,
          ],
        },
        {
          kind: 'example',
          title: 'Computing minimal polynomials',
          body: [
            String.raw`Find the minimal polynomial of each matrix over $\mathbb{R}$:
(a) $D=\operatorname{diag}(2,2,3)$;
(b) $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$;
(c) $J=\begin{pmatrix}2&1\\0&2\end{pmatrix}$;
(d) $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$;
(e) $B=\begin{pmatrix}1&1&0\\0&1&1\\0&0&2\end{pmatrix}$.`,
          ],
          solution: [
            String.raw`(a) By the formula for diagonal matrices, $m_D(x)=(x-2)(x-3)$. Indeed $(D-2I)(D-3I)=0$, while neither $D-2I$ nor $D-3I$ is zero, so no linear polynomial annihilates $D$.`,
            String.raw`(b) From the earlier computation, $p_A(x)=(x-5)(x-2)$. Both $5$ and $2$ are eigenvalues, hence roots of $m_A$; since $m_A\mid p_A$, we get $m_A(x)=(x-5)(x-2)$. (Directly, $(A-5I)(A-2I)=0$ and $A$ is not a scalar matrix.)`,
            String.raw`(c) Here $p_J(x)=(x-2)^2$. The eigenvalue $2$ must be a root of $m_J$, so $(x-2)\mid m_J$, and $m_J\mid(x-2)^2$. Since $J-2I\ne0$, $m_J\ne x-2$, hence $m_J(x)=(x-2)^2$.`,
            String.raw`(d) Here $p_N(x)=x^2$. The eigenvalue $0$ gives $x\mid m_N$, and $N\ne0$ rules out $m_N=x$; since $N^2=0$, we get $m_N(x)=x^2$.`,
            String.raw`(e) Since $B$ is upper triangular, $p_B(x)=(x-1)^2(x-2)$. Both $1$ and $2$ are eigenvalues, so $(x-1)(x-2)\mid m_B\mid(x-1)^2(x-2)$. The only candidates are $(x-1)(x-2)$ and $(x-1)^2(x-2)$. A direct multiplication gives
$$
(B-I)(B-2I)=\begin{pmatrix}0&-1&1\\0&0&0\\0&0&0\end{pmatrix}\ne0,
$$
so the first candidate fails; hence $m_B(x)=(x-1)^2(x-2)$.`,
          ],
        },
      ],
    },
    {
      id: 'diagonalization-via-minimal-polynomial',
      heading: 'Diagonalization via the Minimal Polynomial',
      blocks: [
        {
          kind: 'theorem',
          title: 'Coprime factor decomposition',
          body: [
            String.raw`Let $p,q\in\mathbb{F}[x]$ be coprime and let $p(T)q(T)=0$. Then
$$
V=\operatorname{ker} p(T)\oplus\operatorname{ker} q(T).
$$`,
          ],
          proof: [
            String.raw`By Bézout's identity, $ap+bq=1$ for some $a,b\in\mathbb{F}[x]$, so $a(T)p(T)+b(T)q(T)=I$. For $w\in V$,
$$
w=a(T)p(T)w+b(T)q(T)w.
$$
The first term lies in $\operatorname{ker} q(T)$ since $q(T)a(T)p(T)w=a(T)p(T)q(T)w=0$, and the second lies in $\operatorname{ker} p(T)$ analogously. If $w\in\operatorname{ker} p(T)\cap\operatorname{ker} q(T)$, both terms vanish, so $w=0$; hence the sum is direct and equals $V$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Minimal polynomial criterion for diagonalizability',
          body: [
            String.raw`Let $T:V\to V$ be linear over $\mathbb{F}$. Then $T$ is diagonalizable over $\mathbb{F}$ if and only if its minimal polynomial has the form
$$
m_T(x)=(x-\lambda_1)(x-\lambda_2)\cdots(x-\lambda_r)
$$
for distinct elements $\lambda_1,\dots,\lambda_r\in\mathbb{F}$. In other words, $m_T$ splits into linear factors over $\mathbb{F}$ with no repeated roots.`,
          ],
          proof: [
            String.raw`Suppose $T$ is diagonalizable. In a basis of eigenvectors, the distinct eigenvalues occurring are $\lambda_1,\dots,\lambda_r$, and these are all eigenvalues of $T$. Let $q(x)=\prod_{i=1}^r(x-\lambda_i)$. Then $q(T)$ vanishes on the basis, so $q(T)=0$ and $m_T\mid q$. Each $\lambda_i$ is an eigenvalue and hence a root of $m_T$, so $q\mid m_T$; since both are monic, $m_T=q$.`,
            String.raw`Conversely, suppose $m_T=\prod_{i=1}^r(x-\lambda_i)$ with distinct $\lambda_i$. Write $m_T=(x-\lambda_1)q_1$ with $q_1=\prod_{i=2}^r(x-\lambda_i)$. Since $\gcd(x-\lambda_1,q_1)=1$ and $m_T(T)=0$, the coprime factor decomposition gives
$$
V=\operatorname{ker}(T-\lambda_1I)\oplus\operatorname{ker} q_1(T).
$$
The subspace $W=\operatorname{ker} q_1(T)$ is $T$-invariant and $q_1(T)=0$ on $W$; iterating the decomposition on $W$ yields $V=E_{\lambda_1}\oplus\cdots\oplus E_{\lambda_r}$. Thus $V$ has a basis of eigenvectors and $T$ is diagonalizable.`,
          ],
        },
        {
          kind: 'example',
          title: 'Comparing matrices with the same characteristic polynomial',
          body: [
            String.raw`Use the minimal polynomial criterion to decide whether
$$
A=\begin{pmatrix}2&1&0\\0&2&0\\0&0&3\end{pmatrix}
\qquad\text{and}\qquad
D=\operatorname{diag}(2,2,3)
$$
are diagonalizable over $\mathbb{R}$. Also decide whether the matrix $S=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$ from the earlier example (where it was named $A$) is diagonalizable.`,
          ],
          solution: [
            String.raw`Both $A$ and $D$ are upper triangular with diagonal entries $2,2,3$, so
$$
p_A(\lambda)=p_D(\lambda)=(\lambda-2)^2(\lambda-3).
$$
For $D$, $m_D(x)=(x-2)(x-3)$ is a product of distinct linear factors, so $D$ is diagonalizable.`,
            String.raw`For $A$, both $2$ and $3$ are eigenvalues, and $m_A\mid(\lambda-2)^2(\lambda-3)$. The candidate $(x-2)(x-3)$ fails:
$$
(A-2I)(A-3I)
=\begin{pmatrix}0&1&0\\0&0&0\\0&0&1\end{pmatrix}
\begin{pmatrix}-1&1&0\\0&-1&0\\0&0&0\end{pmatrix}
=\begin{pmatrix}0&-1&0\\0&0&0\\0&0&0\end{pmatrix}\ne0,
$$
while $(A-2I)^2(A-3I)=0$. Hence $m_A(x)=(x-2)^2(x-3)$ has a repeated root, so $A$ is not diagonalizable; directly, $E_2=\operatorname{span}\{(1,0,0)\}$ has dimension $1<2$.`,
            String.raw`For $S$, the earlier eigenbasis gives $m_S(x)=(x-4)(x-1)$, so $S$ is diagonalizable despite the repeated eigenvalue $1$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Common pitfalls',
          body: [
            String.raw`The zero vector is never an eigenvector, although every eigenspace contains it. Eigenvalues depend on the base field, so the $90^\circ$ rotation matrix $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ (or any rotation through an angle that is not a multiple of $\pi$) has no real eigenvalues yet is diagonalizable over $\mathbb{C}$. A repeated eigenvalue does not prevent diagonalization (compare $2I$ with the Jordan block), and the characteristic polynomial alone never decides diagonalizability because matrices with the same $p_T$ can have different minimal polynomials. When evaluating $p$ at a matrix, replace the constant term $c$ by $cI$.`,
          ],
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Diagonalize $A=\begin{pmatrix}3&2\\1&2\end{pmatrix}$ over $\mathbb{R}$ by finding an invertible matrix $P$ and a diagonal matrix $D$ with $A=PDP^{-1}$.`,
      answer: String.raw`The characteristic polynomial is
$$
p_A(\lambda)=(\lambda-3)(\lambda-2)-2=\lambda^2-5\lambda+4=(\lambda-4)(\lambda-1).
$$
For $\lambda=4$, $A-4I=\begin{pmatrix}-1&2\\1&-2\end{pmatrix}$ gives $x_1=2x_2$, so $E_4=\operatorname{span}\{(2,1)\}$. For $\lambda=1$, $A-I=\begin{pmatrix}2&2\\1&1\end{pmatrix}$ gives $x_1+x_2=0$, so $E_1=\operatorname{span}\{(1,-1)\}$. Take
$$
P=\begin{pmatrix}2&1\\1&-1\end{pmatrix},
\qquad
D=\begin{pmatrix}4&0\\0&1\end{pmatrix}.
$$
Then $\det P=-3\ne0$, and
$$
AP=\begin{pmatrix}8&1\\4&-1\end{pmatrix}
=PD,
$$
so $P^{-1}AP=D$ and $A=PDP^{-1}$. Here
$$
P^{-1}=\frac13\begin{pmatrix}1&1\\1&-2\end{pmatrix}.
$$`,
    },
    {
      prompt: String.raw`For each matrix decide whether it is diagonalizable over $\mathbb{R}$, justify your answer, and diagonalize it when possible:
$$
A=\begin{pmatrix}5&0&0\\0&2&1\\0&0&2\end{pmatrix},
\qquad
B=\begin{pmatrix}5&1&0\\0&2&0\\0&0&2\end{pmatrix}.
$$`,
      hint: String.raw`Both are upper triangular; inspect the eigenspace for the repeated eigenvalue $2$.`,
      answer: String.raw`For $A$, the eigenvalues are $5$ and $2$ (the latter with algebraic multiplicity $2$). Since
$$
A-2I=\begin{pmatrix}3&0&0\\0&0&1\\0&0&0\end{pmatrix},
$$
the equation $(A-2I)x=0$ forces $x_1=0$ and $x_3=0$, while $x_2$ is free. Thus $E_2=\operatorname{span}\{(0,1,0)\}$ has [[dimension|dimension]] $1<2$, so $A$ is not diagonalizable. For $\lambda=5$, $A-5I=\begin{pmatrix}0&0&0\\0&-3&1\\0&0&-3\end{pmatrix}$ gives $x_2=x_3=0$ and $E_5=\operatorname{span}\{(1,0,0)\}$; the geometric multiplicities sum to $2<3$, confirming the conclusion.
For $B$, the eigenvalues are again $5$ and $2$, with $2$ having algebraic multiplicity $2$. For $\lambda=5$,
$$
B-5I=\begin{pmatrix}0&1&0\\0&-3&0\\0&0&-3\end{pmatrix}
$$
forces $x_2=x_3=0$, so $E_5=\operatorname{span}\{(1,0,0)\}$. For $\lambda=2$,
$$
B-2I=\begin{pmatrix}3&1&0\\0&0&0\\0&0&0\end{pmatrix}
$$
gives $3x_1+x_2=0$, so $E_2=\operatorname{span}\{(1,-3,0),(0,0,1)\}$ has dimension $2$, equal to the algebraic multiplicity. The geometric multiplicities sum to $1+2=3$, so $B$ is diagonalizable. Taking
$$
P=\begin{pmatrix}1&1&0\\0&-3&0\\0&0&1\end{pmatrix},
\qquad
D=\begin{pmatrix}5&0&0\\0&2&0\\0&0&2\end{pmatrix},
$$
we have $\det P=-3\ne0$ and $BP=PD$ by construction of the columns, hence $B=PDP^{-1}$.`,
    },
    {
      prompt: String.raw`Compute the minimal polynomial of
$$
A=\begin{pmatrix}2&0&0\\0&2&1\\0&0&2\end{pmatrix}
$$
over $\mathbb{R}$, and decide whether $A$ is diagonalizable.`,
      answer: String.raw`Since $A$ is upper triangular, $p_A(\lambda)=(\lambda-2)^3$. The only eigenvalue is $2$, so $(x-2)\mid m_A$ and $m_A\mid(x-2)^3$. Now
$$
A-2I=\begin{pmatrix}0&0&0\\0&0&1\\0&0&0\end{pmatrix}\ne0,
\qquad
(A-2I)^2=0.
$$
Thus $m_A(x)=(x-2)^2$. Because $m_A$ has the repeated root $2$, $A$ is not diagonalizable; directly, $E_2=\operatorname{ker}(A-2I)$ has $\dim E_2=2<3$.`,
    },
    {
      prompt: String.raw`Let $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Verify the Cayley-Hamilton theorem for $A$, use it to compute $A^{-1}$, and use it to compute $A^3$.`,
      answer: String.raw`We have $\operatorname{tr}A=5$ and $\det A=4-6=-2$, so
$$
p_A(\lambda)=\lambda^2-5\lambda-2.
$$
Cayley-Hamilton says $A^2-5A-2I=0$. Indeed
$$
A^2=\begin{pmatrix}7&10\\15&22\end{pmatrix},
\qquad
5A+2I=\begin{pmatrix}7&10\\15&22\end{pmatrix}.
$$
Thus $A^2=5A+2I$. Because $\det A=-2\ne0$, $A$ is invertible, and $A^2-5A=2I$ gives $A(A-5I)=2I$, so
$$
A^{-1}=\frac12(A-5I)=\frac12\begin{pmatrix}-4&2\\3&-1\end{pmatrix}
=\begin{pmatrix}-2&1\\3/2&-1/2\end{pmatrix}.
$$
For the cube, $A^3=5A^2+2A=5(5A+2I)+2A=27A+10I$, hence
$$
A^3=27\begin{pmatrix}1&2\\3&4\end{pmatrix}+\begin{pmatrix}10&0\\0&10\end{pmatrix}
=\begin{pmatrix}37&54\\81&118\end{pmatrix}.
$$`,
    },
    {
      prompt: String.raw`Let $A$ be a $3\times3$ matrix over $\mathbb{R}$ with characteristic polynomial $(\lambda-2)^2(\lambda+1)$. (a) If $A$ is diagonalizable, what is its minimal polynomial? (b) If not, what is its minimal polynomial? (c) Give an explicit example of each type.`,
      answer: String.raw`(a) If $A$ is diagonalizable, $m_A$ is the product of its distinct linear factors, so $m_A(x)=(x-2)(x+1)$. (b) Otherwise $m_A$ divides $p_A$ and has both roots $2,-1$; the only possibility with a repeated factor is $m_A(x)=(x-2)^2(x+1)$. (c) A diagonalizable example is $D=\operatorname{diag}(2,2,-1)$, with $m_D=(x-2)(x+1)$. A non-diagonalizable example is
$$
B=\begin{pmatrix}2&1&0\\0&2&0\\0&0&-1\end{pmatrix}.
$$
It is block diagonal with blocks $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ and $(-1)$; the first requires $(x-2)^2$ and the second requires $x+1$, so $m_B=(x-2)^2(x+1)$ has a repeated root and $B$ is not diagonalizable.`,
    },
    {
      prompt: String.raw`(a) Prove that if a square matrix $A$ over $\mathbb{R}$ satisfies $A^2=A$, then $A$ is diagonalizable over $\mathbb{R}$.
(b) Show that $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ is not diagonalizable over $\mathbb{R}$, but is diagonalizable over $\mathbb{C}$ by exhibiting $P$ and $D$ with $R=PDP^{-1}$.`,
      answer: String.raw`(a) For any $v\in\mathbb{R}^n$, write $v=Av+(v-Av)$. Since $A(Av)=Av$ and $A(v-Av)=0$, these terms lie in $E_1$ and $E_0$. Also $E_1\cap E_0=\{\mathbf{0}\}$, so $\mathbb{R}^n=E_1\oplus E_0$; combining [[basis|bases]] of $E_1$ and $E_0$ gives an eigenbasis, hence $A$ is diagonalizable.
(b) $p_R(\lambda)=\lambda^2+1$ has no real root, so $R$ has no real eigenvalues and is not diagonalizable over $\mathbb{R}$. Over $\mathbb{C}$, $R(1,-i)=i(1,-i)$ and $R(1,i)=-i(1,i)$. Thus with
$$
P=\begin{pmatrix}1&1\\-i&i\end{pmatrix},
\qquad
D=\begin{pmatrix}i&0\\0&-i\end{pmatrix},
$$
we have $\det P=2i\ne0$ and $RP=PD$, so $R=PDP^{-1}$ and $R$ is diagonalizable over $\mathbb{C}$.`,
    },
  ],
  takeaways: [
    String.raw`An eigenvalue $\lambda$ satisfies $\det(\lambda I-A)=0$; $p_T$ is monic of degree $n$, invariant under similarity, and its roots depend on the base field.`,
    String.raw`Eigenspaces of distinct eigenvalues sum directly, and geometric multiplicity is at most algebraic multiplicity.`,
    String.raw`$T$ is diagonalizable exactly when it has a basis of eigenvectors, equivalently when $\sum_\lambda\dim E_\lambda=n$, equivalently when $p_T$ splits and $g_\lambda=a_\lambda$ for all eigenvalues.`,
    String.raw`The minimal polynomial is the monic annihilator of least degree; it is unique, divides every annihilating polynomial, and has degree between $1$ and $n$.`,
    String.raw`Cayley-Hamilton gives $p_T(T)=0$; $m_T$ and $p_T$ have the same distinct roots, and $T$ is diagonalizable exactly when $m_T$ is a product of distinct linear factors.`,
    String.raw`A repeated eigenvalue may or may not be diagonalizable, so inspect eigenspace dimensions or the minimal [[polynomials|polynomial]] rather than $p_T$ alone.`,
  ],
};
