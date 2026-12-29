// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const sumsAndDirectSums: Note = {
  slug: 'sums-and-direct-sums',
  order: 10,
  stage: 2,
  title: 'Sums and Direct Sums',
  summary: String.raw`The sum of subspaces gathers all sums of their vectors and is governed by the dimension formula for two subspaces. A sum is direct when decompositions are unique, and the equivalent criteria lead to complements and the external direct sum.`,
  keywords: [
    'sum of subspaces',
    'direct sum',
    'internal direct sum',
    'external direct sum',
    'dimension formula',
    'subspace intersection',
    'unique decomposition',
    'trivial intersection',
    'complement',
    'direct complement',
    'span of union of bases',
    'dimension inequality',
    'pairwise intersections',
    'eigenspaces',
    'vector space decomposition',
  ],
  prerequisites: ['dimension'],
  seeAlso: ['linear-transformations', 'diagonalization-and-minimal-polynomial', 'basis'],
  sections: [
    {
      id: 'sums-of-subspaces',
      heading: 'Sums of Subspaces',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Subspaces can be combined by adding their vectors together. The resulting set is again a subspace, the smallest one containing all the pieces, and understanding its dimension is the first step toward decomposing a vector space into simpler parts.`,
        },
        {
          kind: 'definition',
          title: 'Sum of subsets and subspaces',
          body: [
            String.raw`For subsets $S,T\subseteq V$, define $S+T=\{s+t:s\in S,\ t\in T\}$. For subspaces $W_1,\dots,W_k$ of a vector space $V$ over a field $\mathbb{F}$, their sum is
$$
W_1+\dots+W_k=\{w_1+\dots+w_k:w_i\in W_i\text{ for each }i\}.
$$
When $k=2$ we write $W_1+W_2$. Since each $W_i$ contains $\mathbf{0}$, the sum contains $\mathbf{0}=\mathbf{0}+\dots+\mathbf{0}$ and contains each $W_i$ by taking all other terms to be zero.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For example, in $\mathbb{R}^3$ the sum of the $x$-axis $\operatorname{span}\{e_1\}$ and the $y$-axis $\operatorname{span}\{e_2\}$ is the $xy$-plane $\operatorname{span}\{e_1,e_2\}$. The sum of the line $\operatorname{span}\{(1,0,0)\}$ and the line $\operatorname{span}\{(0,1,1)\}$ is the plane through the origin spanned by $(1,0,0)$ and $(0,1,1)$.`,
        },
        {
          kind: 'theorem',
          title: 'The sum is the smallest subspace containing all pieces',
          body: [
            String.raw`Let $W_1,\dots,W_k$ be subspaces of a vector space $V$ over a field $\mathbb{F}$. Then $W=W_1+\dots+W_k$ is a subspace of $V$ containing every $W_i$, and every subspace of $V$ that contains all $W_i$ also contains $W$. Moreover, $W=\operatorname{span}(W_1\cup\dots\cup W_k)$.`,
          ],
          proof: [
            String.raw`The sum is nonempty because $\mathbf{0}\in W$. If $w=w_1+\dots+w_k$ and $w'=w_1'+\dots+w_k'$ with $w_i,w_i'\in W_i$, and if $c\in\mathbb{F}$, then
$$
w+w'=(w_1+w_1')+\dots+(w_k+w_k')\in W, \qquad cw=cw_1+\dots+cw_k\in W,
$$
because each $W_i$ is closed under addition and scalar multiplication. By the subspace test, $W$ is a subspace. Each $W_i$ is contained in $W$ by setting all other terms to zero. If $U$ is any subspace containing every $W_i$, then $U$ is closed under addition, so $w_1+\dots+w_k\in U$ whenever $w_i\in W_i$; hence $W\subseteq U$.`,
            String.raw`For the span description, every $W_i$ is contained in $W$ and $W$ is a subspace, so $\operatorname{span}(W_1\cup\dots\cup W_k)\subseteq W$. Conversely, each $W_i$ is contained in $\operatorname{span}(W_1\cup\dots\cup W_k)$, and the span is a subspace, so every sum $w_1+\dots+w_k$ lies in it; hence $W\subseteq\operatorname{span}(W_1\cup\dots\cup W_k)$, giving equality.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Sum via bases',
          body: [
            String.raw`Let $W_1,\dots,W_k$ be subspaces of $V$ and let $\mathcal{B}_i$ be a basis of $W_i$ for each $i$. Then
$$
W_1+\dots+W_k=\operatorname{span}(\mathcal{B}_1\cup\dots\cup\mathcal{B}_k).
$$`,
          ],
          proof: [
            String.raw`Each $\mathcal{B}_i$ is contained in $W_i\subseteq W_1+\dots+W_k$, and the sum is a subspace, so $\operatorname{span}(\mathcal{B}_1\cup\dots\cup\mathcal{B}_k)\subseteq W_1+\dots+W_k$. Conversely, every $w_i\in W_i$ is a linear combination of elements of $\mathcal{B}_i$, so every sum $w_1+\dots+w_k$ is a linear combination of elements of the union. Hence the reverse inclusion holds.`,
          ],
        },
      ],
    },
    {
      id: 'dimension-of-a-sum',
      heading: 'The Dimension Formula for Two Subspaces',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`The dimension of a sum is not simply the sum of the dimensions, because the two subspaces may overlap. For two subspaces the overlap is measured exactly by their intersection.`,
        },
        {
          kind: 'theorem',
          title: 'Dimension formula for two subspaces',
          body: [
            String.raw`Let $U$ and $W$ be subspaces of a finite-dimensional vector space $V$ over a field $\mathbb{F}$. Then
$$
\dim(U+W)=\dim U+\dim W-\dim(U\cap W).
$$`,
          ],
          proof: [
            String.raw`Let $I=U\cap W$ and $m=\dim I$. Choose a basis $\{u_1,\dots,u_m\}$ of $I$ (the list is empty when $m=0$). By basis extension, extend it to a basis
$$
\{u_1,\dots,u_m,v_1,\dots,v_p\}
$$
of $U$, and extend it to a basis
$$
\{u_1,\dots,u_m,w_1,\dots,w_q\}
$$
of $W$. Then $p=\dim U-m$ and $q=\dim W-m$. Let
$$
\mathcal{B}=\{u_1,\dots,u_m,v_1,\dots,v_p,w_1,\dots,w_q\}.
$$
Every element of $U+W$ is a sum of an element of $U$ and an element of $W$, hence a linear combination of $\mathcal{B}$, so $\mathcal{B}$ spans $U+W$.`,
            String.raw`To check independence, suppose
$$
\sum_{i=1}^m a_iu_i+\sum_{j=1}^p b_jv_j+\sum_{\ell=1}^q c_\ell w_\ell=\mathbf{0}.
$$
Set $z=\sum_{\ell=1}^q c_\ell w_\ell$. Since $z=-\sum a_iu_i-\sum b_jv_j\in U$ and also $z\in W$, we have $z\in I=\operatorname{span}\{u_1,\dots,u_m\}$, so $z=\sum_{i=1}^m d_iu_i$ for some scalars $d_i$. Then
$$
\sum_{\ell=1}^q c_\ell w_\ell-\sum_{i=1}^m d_iu_i=\mathbf{0}
$$
is a linear relation among the basis vectors $\{u_1,\dots,u_m,w_1,\dots,w_q\}$ of $W$. Hence $c_\ell=0$ for all $\ell$ and $d_i=0$ for all $i$. Substituting back gives $\sum a_iu_i+\sum b_jv_j=\mathbf{0}$, a relation among the basis vectors $\{u_1,\dots,u_m,v_1,\dots,v_p\}$ of $U$, so $a_i=0$ for all $i$ and $b_j=0$ for all $j$. Thus $\mathcal{B}$ is linearly independent. When $m=0$ the $u$-terms are absent, and the same argument with $z=\mathbf{0}$ applies.`,
            String.raw`Therefore $\mathcal{B}$ is a basis of $U+W$, and
$$
\dim(U+W)=m+p+q=m+(\dim U-m)+(\dim W-m)=\dim U+\dim W-\dim I.
$$`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The formula immediately gives $\dim(U+W)\le\dim U+\dim W$, with equality if and only if $\dim(U\cap W)=0$, that is, $U\cap W=\{\mathbf{0}\}$. For more than two subspaces the same monotonicity holds, but the bound need not be sharp even when every pair of subspaces meets only at zero.`,
        },
        {
          kind: 'theorem',
          title: 'Dimension inequality for several subspaces',
          body: [
            String.raw`Let $W_1,\dots,W_k$ be finite-dimensional subspaces of a vector space $V$. Then
$$
\dim(W_1+\dots+W_k)\le\dim W_1+\dots+\dim W_k.
$$`,
          ],
          proof: [
            String.raw`Use induction on $k$. For $k=1$ the statement is an equality. For $k\ge2$, write $W_1+\dots+W_k=(W_1+\dots+W_{k-1})+W_k$. By the dimension formula for two subspaces and the fact that dimensions of subspaces are nonnegative,
$$
\dim(W_1+\dots+W_k)\le\dim(W_1+\dots+W_{k-1})+\dim W_k.
$$
Applying the induction hypothesis to the first term gives the claimed inequality.`,
          ],
        },
      ],
    },
    {
      id: 'direct-sums',
      heading: 'Direct Sums and Unique Decomposition',
      blocks: [
        {
          kind: 'definition',
          title: 'Internal direct sum',
          body: [
            String.raw`Let $W_1,\dots,W_k$ be subspaces of $V$ and let $W=W_1+\dots+W_k$. The sum is direct, written
$$
W=W_1\oplus\dots\oplus W_k,
$$
if every $w\in W$ has a unique expression $w=w_1+\dots+w_k$ with $w_i\in W_i$. If $W=V$, we say that $V$ is the direct sum of the subspaces $W_1,\dots,W_k$. The symbol $\oplus$ does not change the set: $W_1\oplus\dots\oplus W_k$ is the same subspace as $W_1+\dots+W_k$, equipped with the property that representations are unique.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'The zero relation criterion',
          body: [
            String.raw`Let $W_1,\dots,W_k$ be subspaces of $V$ and $W=W_1+\dots+W_k$. Then $W=W_1\oplus\dots\oplus W_k$ if and only if the only relation
$$
w_1+\dots+w_k=\mathbf{0}, \qquad w_i\in W_i,
$$
is the trivial one $w_1=\dots=w_k=\mathbf{0}$.`,
          ],
          proof: [
            String.raw`Suppose the sum is direct. Then $\mathbf{0}=\mathbf{0}+\dots+\mathbf{0}$ is a representation of $\mathbf{0}$ with each term in $W_i$. If $w_1+\dots+w_k=\mathbf{0}$ with $w_i\in W_i$, uniqueness forces $w_i=\mathbf{0}$ for every $i$.`,
            String.raw`Conversely, suppose the only zero relation is trivial, and let
$$
w_1+\dots+w_k=w_1'+\dots+w_k', \qquad w_i,w_i'\in W_i.
$$
Subtracting gives $\sum_{i=1}^k(w_i-w_i')=\mathbf{0}$ with $w_i-w_i'\in W_i$. By hypothesis $w_i-w_i'=\mathbf{0}$ for every $i$, so $w_i=w_i'$. Hence every representation is unique and the sum is direct.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Direct sum of two subspaces',
          body: [
            String.raw`Let $U$ and $W$ be subspaces of a vector space $V$. Then $U+W=U\oplus W$ if and only if $U\cap W=\{\mathbf{0}\}$.`,
          ],
          proof: [
            String.raw`If $U+W=U\oplus W$ and $x\in U\cap W$, then $x=x+\mathbf{0}=\mathbf{0}+x$ are two representations of $x$ with terms in $U$ and $W$. Uniqueness gives $x=\mathbf{0}$, so $U\cap W=\{\mathbf{0}\}$.`,
            String.raw`Conversely, suppose $U\cap W=\{\mathbf{0}\}$, and let $u+w=u'+w'$ with $u,u'\in U$ and $w,w'\in W$. Then $u-u'=w'-w$ belongs to both $U$ and $W$, hence is $\mathbf{0}$. Thus $u=u'$ and $w=w'$, so representations are unique and $U+W=U\oplus W$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Combining the two-subspace criterion with the dimension formula, a direct sum $U\oplus W$ of finite-dimensional subspaces has $\dim(U\oplus W)=\dim U+\dim W$. The next criteria extend this dimension additivity and the intersection test to any number of summands.`,
        },
      ],
    },
    {
      id: 'criteria-for-several-subspaces',
      heading: 'Criteria for Several Subspaces',
      blocks: [
        {
          kind: 'theorem',
          title: 'Equivalent conditions for a direct sum',
          body: [
            String.raw`Let $W_1,\dots,W_k$ be subspaces of a finite-dimensional vector space $V$ and let $W=W_1+\dots+W_k$. The following conditions are equivalent: (a) $W=W_1\oplus\dots\oplus W_k$; (b) the only relation $w_1+\dots+w_k=\mathbf{0}$ with $w_i\in W_i$ is the trivial one; (c) for any choices of bases $\mathcal{B}_i$ of $W_i$, the bases are pairwise disjoint and their union $\mathcal{B}_1\cup\dots\cup\mathcal{B}_k$ is a basis of $W$ (equivalently, concatenating the lists $\mathcal{B}_i$ gives a basis); (d) $\dim W=\dim W_1+\dots+\dim W_k$; (e) for each $j=2,\dots,k$, $W_j\cap(W_1+\dots+W_{j-1})=\{\mathbf{0}\}$; (f) for each $j=1,\dots,k$, $W_j\cap\sum_{i\ne j}W_i=\{\mathbf{0}\}$.`,
          ],
          proof: [
            String.raw`Conditions (a) and (b) are equivalent by the zero relation criterion. Assume (b). If $x\in W_j\cap(W_1+\dots+W_{j-1})$, write $x=w_j=w_1+\dots+w_{j-1}$ with $w_i\in W_i$. Then $w_j-w_1-\dots-w_{j-1}=\mathbf{0}$ (with zero terms for the remaining summands), so (b) gives $x=w_j=\mathbf{0}$; this proves (e). Conversely, assume (e) and suppose $w_1+\dots+w_k=\mathbf{0}$. Then
$$
w_k=-(w_1+\dots+w_{k-1})\in W_k\cap(W_1+\dots+W_{k-1})=\{\mathbf{0}\},
$$
so $w_k=\mathbf{0}$. Repeating the same argument for $k-1,\dots,2$ gives $w_i=\mathbf{0}$ for all $i$, proving (b).`,
            String.raw`Assume (b). We show (c). Choose bases $\mathcal{B}_i$ of $W_i$. If a nonzero vector $x$ belonged to both $\mathcal{B}_i$ and $\mathcal{B}_j$ with $i\ne j$, then $x+(-x)=\mathbf{0}$ would be a nontrivial relation with one term in $W_i$ and one in $W_j$, contradicting (b). Thus the bases are pairwise disjoint. Their union $\mathcal{B}$ spans $W$ by the sum-via-bases theorem. If a linear combination of the elements of $\mathcal{B}$ is zero, disjointness lets us group the terms uniquely by basis, giving $z_1+\dots+z_k=\mathbf{0}$ with $z_i\in W_i$ a combination of elements of $\mathcal{B}_i$. By (b) every $z_i=\mathbf{0}$, and independence of $\mathcal{B}_i$ forces every coefficient to vanish. Hence $\mathcal{B}$ is a basis of $W$, proving (c); counting its elements gives (d).`,
            String.raw`Assume (d). Choose bases $\mathcal{B}_i$ of $W_i$ and let $\mathcal{B}=\mathcal{B}_1\cup\dots\cup\mathcal{B}_k$. Then $\mathcal{B}$ spans $W$ by the sum-via-bases theorem. Since $\mathcal{B}$ is a spanning set of $W$, the Steinitz exchange lemma gives $|\mathcal{B}|\ge\dim W$, while $|\mathcal{B}|\le\sum_i\dim W_i=\dim W$ by (d). Therefore $|\mathcal{B}|=\sum_i\dim W_i$, so the bases $\mathcal{B}_i$ are pairwise disjoint, and $|\mathcal{B}|=\dim W$. A spanning set of size $\dim W$ is independent (otherwise a proper subset would still span $W$ and a basis extracted from it would have fewer than $\dim W$ elements), so $\mathcal{B}$ is a basis of $W$. Now let $w_1+\dots+w_k=\mathbf{0}$ with $w_i\in W_i$. Expanding each $w_i$ in $\mathcal{B}_i$ produces a linear relation among the elements of $\mathcal{B}$, whose independence forces every coefficient to be zero; hence every $w_i=\mathbf{0}$. This proves (b).`,
            String.raw`Assume (b). If $x\in W_j\cap\sum_{i\ne j}W_i$, write $x=w_j$ with $w_j\in W_j$ and $x=\sum_{i\ne j}z_i$ with $z_i\in W_i$; then $w_j-\sum_{i\ne j}z_i=\mathbf{0}$, so (b) forces $x=w_j=\mathbf{0}$. This proves (f). Finally, (f) implies (e) because $W_1+\dots+W_{j-1}\subseteq\sum_{i\ne j}W_i$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Pairwise intersections are not enough',
          body: [
            String.raw`For $k=2$ the conditions (e) and (f) both say $W_1\cap W_2=\{\mathbf{0}\}$. For $k\ge3$, the pairwise conditions $W_i\cap W_j=\{\mathbf{0}\}$ are strictly weaker than (f). Three distinct lines through the origin in $\mathbb{R}^2$ have pairwise trivial intersections, yet no sum of three one-dimensional subspaces of $\mathbb{R}^2$ can be direct because its dimension would be $3$. The pairwise data misses that one summand lies inside the sum of the other two.`,
          ],
        },
      ],
    },
    {
      id: 'complements',
      heading: 'Complements',
      blocks: [
        {
          kind: 'definition',
          title: 'Complement of a subspace',
          body: [
            String.raw`Let $W$ be a subspace of a vector space $V$. A subspace $W'$ of $V$ is a complement of $W$ in $V$ if $V=W\oplus W'$, meaning that $W+W'=V$ and $W\cap W'=\{\mathbf{0}\}$. A complement is a subspace, not a set-theoretic complement: it contains $\mathbf{0}$ and need not be disjoint from $W$ as a set, only in the vector $\mathbf{0}$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Existence and dimension of complements',
          body: [
            String.raw`Let $V$ be a finite-dimensional vector space over a field $\mathbb{F}$ and let $W$ be a subspace of $V$. Then $W$ has a complement $W'$ in $V$, and every complement $W'$ satisfies $\dim W'=\dim V-\dim W$.`,
          ],
          proof: [
            String.raw`Choose a basis $\{w_1,\dots,w_m\}$ of $W$ and extend it to a basis
$$
\{w_1,\dots,w_m,u_1,\dots,u_r\}
$$
of $V$; this is possible by basis extension, and $m+r=\dim V$. Let $W'=\operatorname{span}\{u_1,\dots,u_r\}$. Since the full basis spans $V$, every vector of $V$ lies in $W+W'$, so $W+W'=V$. If a vector lay in $W\cap W'$, it would be both a combination of the $w_i$ and a combination of the $u_j$; subtracting the two expressions would give a linear relation among the basis vectors of $V$, so all coefficients, and hence the vector, would be zero. Thus $W\cap W'=\{\mathbf{0}\}$ and $V=W\oplus W'$. Also $\dim W'=r=\dim V-m=\dim V-\dim W$.`,
            String.raw`If $W'$ is any complement of $W$, then $V=W\oplus W'$, so the dimension additivity for direct sums gives $\dim V=\dim W+\dim W'$. Hence $\dim W'=\dim V-\dim W$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Complements are generally far from unique. In $\mathbb{R}^2$, the $x$-axis is complemented by every line through the origin other than itself. More generally, if $W'\cap W=\{\mathbf{0}\}$ and $\dim W'=\dim V-\dim W$ in a finite-dimensional space, then the dimension formula gives $\dim(W+W')=\dim W+\dim W'=\dim V$, so $W+W'=V$ and $W'$ is automatically a complement.`,
        },
      ],
    },
    {
      id: 'external-direct-sums',
      heading: 'External Direct Sums',
      blocks: [
        {
          kind: 'definition',
          title: 'External direct sum',
          body: [
            String.raw`Let $V_1,\dots,V_k$ be vector spaces over the same field $\mathbb{F}$, not necessarily subspaces of a common space. On the Cartesian product $V_1\times\dots\times V_k$ define coordinatewise operations
$$
(v_1,\dots,v_k)+(w_1,\dots,w_k)=(v_1+w_1,\dots,v_k+w_k),
$$
and $c(v_1,\dots,v_k)=(cv_1,\dots,cv_k)$ for $c\in\mathbb{F}$. With these operations the product is a vector space over $\mathbb{F}$, with zero $(0,\dots,0)$ and additive inverses taken coordinatewise. It is called the external direct sum of the spaces $V_i$ and is written $V_1\oplus\dots\oplus V_k$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Internal and external direct sums are isomorphic',
          body: [
            String.raw`Let $W=W_1\oplus\dots\oplus W_k$ be an internal direct sum of subspaces of a vector space $V$. Then the map
$$
\Phi:W_1\times\dots\times W_k\to W, \qquad (w_1,\dots,w_k)\mapsto w_1+\dots+w_k,
$$
is a linear isomorphism from the external direct sum $W_1\oplus\dots\oplus W_k$ onto $W$. Conversely, the external direct sum decomposes as the internal direct sum of its coordinate subspaces.`,
          ],
          proof: [
            String.raw`Linearity of $\Phi$ is the componentwise definition of addition and scalar multiplication together with the vector space axioms in $W$. It is surjective because every element of $W$ is a sum $w_1+\dots+w_k$ by definition of the sum. It is injective because if $\Phi(w_1,\dots,w_k)=\mathbf{0}$, then $w_1+\dots+w_k=\mathbf{0}$, so directness forces all $w_i=\mathbf{0}$. Hence $\Phi$ is a linear bijection.`,
            String.raw`In the external direct sum, let $U_i$ be the subspace of tuples whose only possibly nonzero entry is in position $i$. Every tuple is uniquely a sum of one vector from each $U_i$, namely its coordinate components, so the external direct sum is the internal direct sum $U_1\oplus\dots\oplus U_k$, and each $U_i$ is isomorphic to $V_i$ via $v_i\mapsto(0,\dots,v_i,\dots,0)$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Thus an internal direct sum of subspaces and an external direct sum of abstract spaces carry the same structure. In particular, if each $W_i$ is finite-dimensional, choosing a basis of each $W_i$ gives a basis of the internal direct sum via the union of these bases, so $\dim(W_1\oplus\dots\oplus W_k)=\sum_i\dim W_i$.`,
        },
      ],
    },
    {
      id: 'worked-examples',
      heading: 'Worked Examples',
      blocks: [
        {
          kind: 'example',
          title: 'Two planes in R^3',
          body: [
            String.raw`Let $U=\{(x,y,z)\in\mathbb{R}^3:x+y+z=0\}$ and $W=\{(x,y,z)\in\mathbb{R}^3:x-y=0\}$. Find $\dim U$, $\dim W$, $\dim(U\cap W)$ and $\dim(U+W)$, and decide whether $U+W$ is direct.`,
          ],
          solution: [
            String.raw`Each plane is defined by one nonzero linear equation in three variables, so each has dimension $2$. Explicitly, $U$ has basis $\{(1,-1,0),(1,0,-1)\}$ and $W$ has basis $\{(1,1,0),(0,0,1)\}$.`,
            String.raw`For $U\cap W$, impose both equations: $y=x$ and then $z=-x-y=-2x$. Thus
$$
U\cap W=\{(x,x,-2x):x\in\mathbb{R}\}=\operatorname{span}\{(1,1,-2)\},
$$
which has dimension $1$. The dimension formula gives
$$
\dim(U+W)=2+2-1=3.
$$
Since $U+W$ is a subspace of $\mathbb{R}^3$ with dimension $3$, it equals $\mathbb{R}^3$. Because $U\cap W\ne\{\mathbf{0}\}$, the sum is not direct: the vector $(1,1,-2)$ has the two different representations $(1,1,-2)+\mathbf{0}$ and $\mathbf{0}+(1,1,-2)$ with terms in $U$ and $W$.`,
          ],
        },
        {
          kind: 'example',
          title: 'A direct sum in R^3',
          body: [
            String.raw`Let $U=\operatorname{span}\{(1,0,0),(0,1,0)\}$ and $W=\operatorname{span}\{(1,1,1)\}$. Show that $\mathbb{R}^3=U\oplus W$ and decompose $(2,-1,4)$ accordingly.`,
          ],
          solution: [
            String.raw`Clearly $\dim U=2$ and $\dim W=1$. If $t(1,1,1)=(a,b,0)\in U$, then the third coordinate gives $t=0$, so the vector is zero and $U\cap W=\{\mathbf{0}\}$. Since $\dim U+\dim W=3=\dim\mathbb{R}^3$, the two-subspace criterion gives $\mathbb{R}^3=U\oplus W$.`,
            String.raw`To decompose $(2,-1,4)=u+w$ with $u\in U$ and $w\in W$, write $w=t(1,1,1)$ and $u=(2-t,-1-t,4-t)$. The condition $u\in U$ means its third coordinate is zero, so $4-t=0$ and $t=4$. Hence
$$
(2,-1,4)=(-2,-5,0)+(4,4,4),
$$
where $(-2,-5,0)\in U$ and $(4,4,4)=4(1,1,1)\in W$. The decomposition is unique by directness.`,
          ],
        },
        {
          kind: 'example',
          title: 'Three lines with pairwise trivial intersections',
          body: [
            String.raw`In $\mathbb{R}^2$ let $W_1=\operatorname{span}\{(1,0)\}$, $W_2=\operatorname{span}\{(0,1)\}$ and $W_3=\operatorname{span}\{(1,1)\}$. Show that all pairwise intersections are $\{\mathbf{0}\}$, yet $W_1+W_2+W_3$ is not direct.`,
          ],
          solution: [
            String.raw`Distinct lines through the origin in $\mathbb{R}^2$ meet only at $\mathbf{0}$, so $W_i\cap W_j=\{\mathbf{0}\}$ for $i\ne j$. However,
$$
(1,0)+(0,1)-(1,1)=\mathbf{0}
$$
is a nontrivial relation with terms in $W_1,W_2,W_3$. Equivalently, $W_1+W_2=\mathbb{R}^2$ already contains $W_3$, so $W_3\cap(W_1+W_2)=W_3\ne\{\mathbf{0}\}$ and condition (e) fails at $j=3$. Also $\dim(W_1+W_2+W_3)=2$ while $1+1+1=3$, so dimension additivity fails.`,
          ],
        },
        {
          kind: 'example',
          title: 'Complements are not unique',
          body: [
            String.raw`Let $W=\{(x,y,z)\in\mathbb{R}^3:x+y+z=0\}$. Show that $W'=\operatorname{span}\{(1,1,1)\}$ and $W''=\operatorname{span}\{(1,0,0)\}$ are both complements of $W$, and decompose $(2,0,1)$ in both ways.`,
          ],
          solution: [
            String.raw`The plane $W$ has basis $\{(1,-1,0),(0,1,-1)\}$, so $\dim W=2$. Neither $(1,1,1)$ nor $(1,0,0)$ lies in $W$, because their coordinate sums are $3$ and $1$, both nonzero. Each of $W'$ and $W''$ is one-dimensional, and a one-dimensional subspace not contained in $W$ intersects $W$ trivially. Since the dimensions add to $3=\dim\mathbb{R}^3$, both are complements.`,
            String.raw`For $W\oplus W'$, write $(2,0,1)=w+t(1,1,1)$ with $w\in W$. Taking coordinate sums, $3=\text{sum}(w)+3t=3t$, so $t=1$ and $w=(1,-1,0)$. Thus $(2,0,1)=(1,-1,0)+(1,1,1)$. For $W\oplus W''$, write $(2,0,1)=w'+s(1,0,0)$ with $w'\in W$. Taking coordinate sums gives $3=0+s$, so $s=3$ and $w'=(-1,0,1)$. Thus $(2,0,1)=(-1,0,1)+(3,0,0)$. The two decompositions are different, confirming that complements are not unique.`,
          ],
        },
      ],
    },
    {
      id: 'pitfalls-and-outlook',
      heading: 'Common Pitfalls and Outlook',
      blocks: [
        {
          kind: 'list',
          items: [
            String.raw`For three or more subspaces, pairwise intersections $W_i\cap W_j=\{\mathbf{0}\}$ do not guarantee a direct sum; check each $W_j$ against the sum of the others, or check dimension additivity.`,
            String.raw`The direct sum $W_1\oplus\dots\oplus W_k$ has the same underlying set as $W_1+\dots+W_k$; only the uniqueness of decompositions is being asserted.`,
            String.raw`$W\cap W'=\{\mathbf{0}\}$ alone does not make $W'$ a complement of $W$; one also needs $W+W'=V$, which in finite dimensions follows from the dimension condition $\dim W'=\dim V-\dim W$.`,
            String.raw`In the dimension formula, subtract $\dim(U\cap W)$, not $\dim(U+W)$. The inequality $\dim(U+W)\le\dim U+\dim W$ is an equality exactly when $U\cap W=\{\mathbf{0}\}$ for two subspaces.`,
            String.raw`Complements are not unique, so the phrase "the complement of $W$" is misleading without further structure. Internal and external direct sums use the same symbol but live in different settings; the map $(w_1,\dots,w_k)\mapsto w_1+\dots+w_k$ identifies them.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Direct sum decompositions become especially important when a [[linear-transformations|linear map]] preserves subspaces. In the study of [[diagonalization-and-minimal-polynomial|eigenvalues]], eigenvectors for distinct eigenvalues turn out to be linearly independent, so the corresponding eigenspaces have trivial intersections in the strong sense above and their sum is direct. A linear map is diagonalisable exactly when the whole space is the direct sum of its eigenspaces, and the criteria of this note reduce that question to checking dimensions or intersections.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`In $\mathbb{R}^3$, let $U=\operatorname{span}\{(1,1,0),(0,1,1)\}$ and $W=\operatorname{span}\{(1,-1,0)\}$. Show that $\mathbb{R}^3=U\oplus W$ and decompose $(2,1,3)$ accordingly.`,
      answer: String.raw`The two generators of $U$ are not scalar multiples, so $\dim U=2$, and $W$ is one-dimensional. If $(1,-1,0)=a(1,1,0)+b(0,1,1)=(a,a+b,b)$, then $b=0$ and $a=1$, but then $a+b=1\ne-1$; hence $(1,-1,0)\notin U$. Since $W$ is one-dimensional, this means $U\cap W=\{\mathbf{0}\}$. Because $\dim U+\dim W=3=\dim\mathbb{R}^3$, the sum is all of $\mathbb{R}^3$ and is direct.

Write $(2,1,3)=\alpha(1,1,0)+\beta(0,1,1)+\gamma(1,-1,0)$. Comparing coordinates gives $\beta=3$, $\alpha+\gamma=2$ and $\alpha+3-\gamma=1$, so $\alpha-\gamma=-2$. Adding the last two equations gives $2\alpha=0$, so $\alpha=0$ and $\gamma=2$. Therefore
$$
(2,1,3)=(0,3,3)+(2,-2,0)=3(0,1,1)+2(1,-1,0),
$$
with $3(0,1,1)\in U$ and $2(1,-1,0)\in W$.`,
    },
    {
      prompt: String.raw`In $\mathbb{R}^4$, let $U=\operatorname{span}\{(1,0,1,0),(0,1,0,1)\}$ and $W=\operatorname{span}\{(1,1,0,0),(0,1,1,0)\}$. Show that $U+W$ is direct and decompose $(1,2,3,4)$ as a sum of an element of $U$ and an element of $W$.`,
      answer: String.raw`An element of $U$ has the form $(a,b,a,b)$ and an element of $W$ has the form $c(1,1,0,0)+d(0,1,1,0)=(c,c+d,d,0)$. If such a vector lies in $U\cap W$, then comparing the second and fourth coordinates gives $c+d=0$, while comparing the first and third coordinates gives $c=d$. Together these force $2c=0$, so $c=d=0$ over $\mathbb{R}$, and then $a=b=0$. Hence $U\cap W=\{\mathbf{0}\}$, so the sum is direct. Both spaces have dimension $2$, so $\dim(U+W)=4$ and $U+W=\mathbb{R}^4$.

Set
$$
(1,2,3,4)=a(1,0,1,0)+b(0,1,0,1)+c(1,1,0,0)+d(0,1,1,0).
$$
The fourth coordinate gives $b=4$, the first gives $a+c=1$, the second gives $b+c+d=2$, and the third gives $a+d=3$. Hence $c+d=-2$ and $d-c=2$, so $d=0$ and $c=-2$; then $a=3$. Therefore
$$
(1,2,3,4)=(3,4,3,4)+(-2,-2,0,0),
$$
with $(3,4,3,4)=3(1,0,1,0)+4(0,1,0,1)\in U$ and $(-2,-2,0,0)=-2(1,1,0,0)\in W$.`,
    },
    {
      prompt: String.raw`In $\mathbb{R}^3$, let $W_1=\operatorname{span}\{(1,0,0)\}$, $W_2=\operatorname{span}\{(0,1,0)\}$ and $W_3=\operatorname{span}\{(1,1,0)\}$. Show that the three pairwise intersections are $\{\mathbf{0}\}$ but $W_1+W_2+W_3$ is not direct. What is its dimension?`,
      answer: String.raw`These are three distinct lines through the origin in the $xy$-plane, and two distinct lines through the origin meet only at $\mathbf{0}$, so $W_i\cap W_j=\{\mathbf{0}\}$ for $i\ne j$. However, $W_1+W_2$ is the $xy$-plane, which contains $W_3$, so $W_3\cap(W_1+W_2)=W_3\ne\{\mathbf{0}\}$. Equivalently,
$$
(1,0,0)+(0,1,0)-(1,1,0)=\mathbf{0}
$$
is a nontrivial relation among the three subspaces. Thus the sum is not direct. Its dimension is $2$ because $W_1+W_2+W_3=W_1+W_2$ is the $xy$-plane, whereas $\dim W_1+\dim W_2+\dim W_3=3$.`,
    },
    {
      prompt: String.raw`Let $W=\operatorname{span}\{(1,0,1),(0,1,1)\}$ in $\mathbb{R}^3$. Show that $W_1=\operatorname{span}\{(1,0,0)\}$ and $W_2=\operatorname{span}\{(0,0,1)\}$ are both complements of $W$, and decompose $(2,3,4)$ in both ways.`,
      answer: String.raw`Every vector of $W$ has the form $a(1,0,1)+b(0,1,1)=(a,b,a+b)$, so $\dim W=2$. The vector $(1,0,0)$ is not in $W$ since it would require $a=1$, $b=0$ and $0=a+b=1$, a contradiction. Similarly $(0,0,1)$ is not in $W$ since it would require $a=0$, $b=0$ and $1=a+b=0$. Each of $W_1,W_2$ is one-dimensional and not contained in $W$, so each intersects $W$ trivially. Since $2+1=3=\dim\mathbb{R}^3$, both are complements.

For $W\oplus W_1$, write $(2,3,4)=(a,b,a+b)+t(1,0,0)$. The third coordinate gives $a+b=4$ and the second gives $b=3$, so $a=1$ and $t=2-1=1$. Hence $(2,3,4)=(1,3,4)+(1,0,0)$. For $W\oplus W_2$, write $(2,3,4)=(a,b,a+b)+s(0,0,1)$. The first two coordinates give $a=2$, $b=3$, so $a+b=5$ and $4=5+s$, giving $s=-1$. Hence $(2,3,4)=(2,3,5)+(0,0,-1)$.`,
    },
    {
      prompt: String.raw`Let $U$ and $W$ be subspaces of a $7$-dimensional [[vector-spaces-and-subspaces|vector space]] with $\dim U=5$ and $\dim W=4$. What are the possible values of $\dim(U\cap W)$? Give an example in $\mathbb{R}^7$ for each value.`,
      answer: String.raw`Put $d=\dim(U\cap W)$. Then $\dim(U+W)=5+4-d=9-d$. Since $U+W$ lies in a $7$-dimensional space, $9-d\le7$, so $d\ge2$. Also $U\cap W\subseteq W$ gives $d\le4$. Thus $d\in\{2,3,4\}$. All three occur in $\mathbb{R}^7$ with $U=\operatorname{span}\{e_1,\dots,e_5\}$: for $d=2$ take $W=\operatorname{span}\{e_4,e_5,e_6,e_7\}$, giving $U\cap W=\operatorname{span}\{e_4,e_5\}$; for $d=3$ take $W=\operatorname{span}\{e_3,e_4,e_5,e_6\}$, giving $U\cap W=\operatorname{span}\{e_3,e_4,e_5\}$; for $d=4$ take $W=\operatorname{span}\{e_2,e_3,e_4,e_5\}$, giving $U\cap W=W$. In each case $\dim U=5$ and $\dim W=4$.`,
    },
    {
      prompt: String.raw`Let $V=W_1\oplus\dots\oplus W_k$ be a direct sum of finite-dimensional subspaces, and let $U_i$ be a subspace of $W_i$ for each $i$. Prove that $U_1+\dots+U_k$ is direct and that $\dim(U_1+\dots+U_k)=\dim U_1+\dots+\dim U_k$.`,
      answer: String.raw`Suppose $u_1+\dots+u_k=\mathbf{0}$ with $u_i\in U_i$. Since $U_i\subseteq W_i$, this is also a relation among elements of $W_1,\dots,W_k$. Because $V=W_1\oplus\dots\oplus W_k$ is direct, the zero relation criterion forces $u_i=\mathbf{0}$ for every $i$. Therefore $U_1+\dots+U_k$ is direct by the same criterion.

For each $i$, choose a basis $\mathcal{B}_i$ of $U_i$. By the direct sum criteria applied to $U_1,\dots,U_k$, the union $\mathcal{B}_1\cup\dots\cup\mathcal{B}_k$ is a basis of $U_1+\dots+U_k$. Counting its elements gives $\dim(U_1+\dots+U_k)=|\mathcal{B}_1|+\dots+|\mathcal{B}_k|=\dim U_1+\dots+\dim U_k$.`,
    },
  ],
  takeaways: [
    String.raw`The sum $W_1+\dots+W_k$ consists of all sums $w_1+\dots+w_k$ with $w_i\in W_i$; it is the smallest subspace containing all $W_i$ and equals the [[span-and-generating-systems|span]] of the union of any bases of the $W_i$.`,
    String.raw`For finite-dimensional subspaces, $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$, and in general $\dim(W_1+\dots+W_k)\le\sum_i\dim W_i$.`,
    String.raw`A sum is direct when decompositions are unique, equivalently when the only zero relation is trivial, equivalently when the union of bases is a basis and dimensions add.`,
    String.raw`For two subspaces, $U+W=U\oplus W$ if and only if $U\cap W=\{\mathbf{0}\}$; for three or more subspaces, pairwise intersections are not enough and each summand must meet the sum of the others trivially.`,
    String.raw`Every subspace of a finite-dimensional space has a complement obtained by extending a [[basis|basis]], its [[dimension|dimension]] is $\dim V-\dim W$, and the complement is not unique.`,
    String.raw`The external direct sum is the Cartesian product with coordinatewise operations; it is isomorphic to any internal direct sum through the addition map $(w_1,\dots,w_k)\mapsto w_1+\dots+w_k$.`,
  ],
};
