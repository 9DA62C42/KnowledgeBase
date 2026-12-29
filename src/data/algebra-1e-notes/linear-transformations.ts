// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const linearTransformations: Note = {
  slug: 'linear-transformations',
  order: 11,
  stage: 3,
  title: 'Linear Transformations',
  summary:
    'Linear transformations are maps between vector spaces that preserve addition and scalar multiplication. This note develops their basic properties, their description by matrices, kernels and images, and the rank-nullity theorem.',
  keywords: [
    'linear transformation',
    'linear map',
    'linearity',
    'kernel',
    'nullity',
    'image',
    'rank',
    'rank-nullity theorem',
    'injective',
    'surjective',
    'isomorphism',
    'automorphism',
    'endomorphism',
    'composition of linear maps',
    'linear extension',
  ],
  prerequisites: ['basis', 'matrices'],
  seeAlso: [
    'coordinate-and-matrix-representation',
    'determinant',
    'diagonalization-and-minimal-polynomial',
    'sums-and-direct-sums',
  ],
  sections: [
    {
      id: 'motivation-and-definition',
      heading: 'Motivation and Definition',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Vector spaces carry two operations, addition and scalar multiplication, and the maps between them that matter most are those respecting both. In coordinates such a map is given by linear expressions without constant terms, so sums and scalar multiples in the domain become sums and scalar multiples in the codomain. This compatibility makes linear maps computable, composable and classifiable.`,
        },
        {
          kind: 'definition',
          title: 'Linear transformation',
          body: [
            String.raw`Let $V$ and $W$ be vector spaces over a field $\mathbb{F}$. A map $T: V \to W$ is a linear transformation, or linear map, if for all $u, v \in V$ and all $c \in \mathbb{F}$ it satisfies`,
            String.raw`$$
T(u+v)=T(u)+T(v) \qquad \text{and} \qquad T(cv)=cT(v).
$$`,
            String.raw`The first condition is additivity and the second is homogeneity, or scalar compatibility.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Equivalent form of linearity',
          body: [
            String.raw`A map $T: V \to W$ is linear if and only if`,
            String.raw`$$
T(cu+v)=cT(u)+T(v)
$$`,
            String.raw`for all $u,v \in V$ and all $c \in \mathbb{F}$. Every linear map also satisfies $T(\mathbf{0})=\mathbf{0}$ and $T(-v)=-T(v)$ for every $v \in V$.`,
          ],
          proof: [
            String.raw`If $T$ is linear, then $T(cu+v)=T(cu)+T(v)=cT(u)+T(v)$. Conversely, assume the combined condition. Taking $c=1$ gives additivity. From additivity, $T(\mathbf{0})=T(\mathbf{0}+\mathbf{0})=T(\mathbf{0})+T(\mathbf{0})$, and subtracting $T(\mathbf{0})$ from both sides gives $T(\mathbf{0})=\mathbf{0}$. Then $T(cu)=T(cu+\mathbf{0})=cT(u)+T(\mathbf{0})=cT(u)$, so $T$ is linear. Finally, for a linear map, $T(\mathbf{0})=T(0\cdot\mathbf{0})=0\cdot T(\mathbf{0})=\mathbf{0}$, and $T(v)+T(-v)=T(v+(-v))=T(\mathbf{0})=\mathbf{0}$, hence $T(-v)=-T(v)$.`,
          ],
        },
      ],
    },
    {
      id: 'examples-and-non-examples',
      heading: 'Examples and Non-Examples',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Linearity is an algebraic condition that makes sense over every field, including finite fields. Familiar operations from the geometry of the plane and from calculus provide many examples.`,
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`The zero map $v \mapsto \mathbf{0}$ and the identity map $\operatorname{id}_V: v \mapsto v$ on any vector space $V$.`,
            String.raw`Matrix-vector multiplication $x \mapsto Ax$ from $\mathbb{F}^n$ to $\mathbb{F}^m$.`,
            String.raw`Rotation of $\mathbb{R}^2$ by a fixed angle $\theta$: $R_\theta(x,y)=(x\cos\theta-y\sin\theta,\; x\sin\theta+y\cos\theta)$.`,
            String.raw`Differentiation $D(p)=p'$ on polynomial spaces over $\mathbb{R}$ or $\mathbb{Q}$, and integration $p(x) \mapsto \int_0^x p(t)\,dt$.`,
            String.raw`Evaluation at a fixed scalar $a$: the map $p \mapsto p(a)$ on a polynomial space.`,
            String.raw`Transposition $A \mapsto A^T$ on the space of $m \times n$ matrices.`,
            String.raw`Complex conjugation $z \mapsto \overline{z}$ on $\mathbb{C}$: it is linear over $\mathbb{R}$, since $\overline{z+w}=\overline{z}+\overline{w}$ and $\overline{cz}=c\overline{z}$ for real $c$, but it is not linear over $\mathbb{C}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Non-examples are just as instructive. The translation $S(x,y)=(x+1,y)$ fails because $S(0,0)=(1,0) \ne (0,0)$. The map $Q(x,y)=(x^2,y)$ does fix the origin, but $Q(2,0)=(4,0)$ while $2Q(1,0)=(2,0)$, so homogeneity fails. The scalar function $f(x)=x^2$ fails additivity, and the [[determinant|determinant]] on $2 \times 2$ matrices fails homogeneity when $2 \ne 0$ in the field, because $\det(cA)=c^2\det(A)$ rather than $c\det(A)$. Complex conjugation fails $\mathbb{C}$-linearity because $\overline{i \cdot 1}=-i$, whereas $i \cdot \overline{1}=i$.`,
        },
        {
          kind: 'remark',
          title: 'A necessary but insufficient test',
          body: [
            String.raw`If $T(\mathbf{0}) \ne \mathbf{0}$, then $T$ is not linear. However, $T(\mathbf{0})=\mathbf{0}$ alone does not prove linearity, as $Q(x,y)=(x^2,y)$ shows; additivity and homogeneity must still be verified.`,
          ],
        },
        {
          kind: 'example',
          title: 'Testing linearity directly',
          body: [
            String.raw`Decide whether each map is linear: (a) $T: \mathbb{R}^2 \to \mathbb{R}^2$ with $T(x,y)=(2x-y,\; x+3y)$; (b) $S: \mathbb{R}^2 \to \mathbb{R}^2$ with $S(x,y)=(x+1,\; y)$; (c) conjugation $C: \mathbb{C} \to \mathbb{C}$, $C(z)=\overline{z}$, viewed as a map of complex vector spaces.`,
          ],
          solution: [
            String.raw`(a) Let $u=(x,y)$, $v=(x',y')$ and $c \in \mathbb{R}$. Then
$$
\begin{aligned}
T(u+v) &= \bigl(2(x+x')-(y+y'),\; (x+x')+3(y+y')\bigr) \\
&= (2x-y,\; x+3y)+(2x'-y',\; x'+3y') = T(u)+T(v),
\end{aligned}
$$
and
$$
T(cu)=(2cx-cy,\; cx+3cy)=c(2x-y,\; x+3y)=cT(u).
$$
Hence $T$ is linear, and $T(0,0)=(0,0)$ confirms the zero test.`,
            String.raw`(b) Since $S(0,0)=(1,0) \ne (0,0)$, the map $S$ is not linear. Equivalently, additivity fails: $S((1,0)+(0,1))=S(1,1)=(2,1)$, but $S(1,0)+S(0,1)=(2,0)+(1,1)=(3,1)$.`,
            String.raw`(c) For complex vector spaces the scalars are complex numbers, and homogeneity must hold for every $c \in \mathbb{C}$. We have $\overline{z+w}=\overline{z}+\overline{w}$, but with $c=i$ and $z=1$ we get $C(i \cdot 1)=\overline{i}=-i$, while $i\,C(1)=i$, so $C$ is not $\mathbb{C}$-linear.`,
          ],
        },
      ],
    },
    {
      id: 'linear-maps-between-coordinate-spaces',
      heading: 'Linear Maps Between Coordinate Spaces',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Let $e_1,\dots,e_n$ denote the standard basis of $\mathbb{F}^n$, where $e_j$ has a single $1$ in position $j$ and zeros elsewhere. Every vector $x=(x_1,\dots,x_n)^T$ is $x=\sum_{j=1}^n x_j e_j$.`,
        },
        {
          kind: 'theorem',
          title: String.raw`Linear maps from $\mathbb{F}^n$ to $\mathbb{F}^m$ are matrix maps`,
          body: [
            String.raw`Let $A \in M_{m \times n}(\mathbb{F})$. The map $T_A: \mathbb{F}^n \to \mathbb{F}^m$ defined by $T_A(x)=Ax$ is linear. Conversely, if $T: \mathbb{F}^n \to \mathbb{F}^m$ is linear, then there is a unique matrix $A \in M_{m \times n}(\mathbb{F})$ such that $T(x)=Ax$ for all $x \in \mathbb{F}^n$. The $j$-th column of $A$ is $T(e_j)$.`,
          ],
          proof: [
            String.raw`For $T_A$, the distributive laws of matrix arithmetic give $A(cu+v)=cAu+Av$, so $T_A$ is linear. Now let $T$ be linear and put $a_j=T(e_j) \in \mathbb{F}^m$. If $x=\sum_{j=1}^n x_j e_j$, then additivity and homogeneity give
$$
T(x)=\sum_{j=1}^n x_j T(e_j)=\sum_{j=1}^n x_j a_j = Ax,
$$
where $A$ is the matrix with columns $a_1,\dots,a_n$. For uniqueness, if $Ax=Bx$ for every $x$, evaluate at $x=e_j$: the $j$-th columns satisfy $Ae_j=Be_j$, so $A=B$.`,
          ],
        },
        {
          kind: 'remark',
          body: [
            String.raw`This theorem shows that matrices are precisely the linear maps between coordinate spaces. The next note extends the correspondence to maps between arbitrary finite-dimensional spaces by choosing bases.`,
          ],
        },
      ],
    },
    {
      id: 'linear-maps-and-bases',
      heading: 'Linear Maps Are Determined by a Basis',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`On an arbitrary finite-dimensional vector space, a linear map is still determined by very little data: its values on a basis. Moreover, those values may be chosen freely in the target space.`,
        },
        {
          kind: 'theorem',
          title: 'Unique linear extension from a basis',
          body: [
            String.raw`Let $V$ be a finite-dimensional vector space over $\mathbb{F}$ with ordered basis $\mathcal{B}=(b_1,\dots,b_n)$, let $W$ be a vector space over $\mathbb{F}$, and let $w_1,\dots,w_n \in W$ be arbitrary vectors. Then there exists exactly one linear map $T: V \to W$ such that $T(b_j)=w_j$ for every $j$, and it is given by
$$
T(c_1b_1+\cdots+c_nb_n)=c_1w_1+\cdots+c_nw_n.
$$`,
          ],
          proof: [
            String.raw`Every $v \in V$ has a unique expansion $v=\sum_{j=1}^n c_jb_j$, so the displayed formula defines a map $T: V \to W$ unambiguously. If $v=\sum c_jb_j$ and $v'=\sum d_jb_j$, then $v+v'=\sum (c_j+d_j)b_j$ and $cv=\sum (cc_j)b_j$, so
$$
T(v+v')=\sum (c_j+d_j)w_j=T(v)+T(v'), \qquad T(cv)=\sum (cc_j)w_j=cT(v).
$$
Thus $T$ is linear, and $T(b_j)=w_j$ by taking $c_j=1$ and all other coefficients $0$. If $T'$ is another linear map with $T'(b_j)=w_j$, then $T'(v)=\sum c_jT'(b_j)=\sum c_jw_j=T(v)$ for every $v$, so $T'=T$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Extending values from the standard basis',
          body: [
            String.raw`Let $T: \mathbb{R}^2 \to \mathbb{R}^2$ be linear with $T(1,0)=(2,1)$ and $T(0,1)=(-1,3)$. Find a formula for $T(x,y)$, compute $T(4,-2)$, and show that $T$ is an isomorphism by exhibiting its inverse.`,
          ],
          solution: [
            String.raw`Write $(x,y)=x(1,0)+y(0,1)$. By linearity,
$$
T(x,y)=x(2,1)+y(-1,3)=(2x-y,\; x+3y).
$$
Therefore $T(4,-2)=(2\cdot 4-(-2),\; 4+3(-2))=(10,-2)$.`,
            String.raw`To invert, set $(u,v)=T(x,y)=(2x-y,\; x+3y)$. From the first equation $y=2x-u$; substituting into the second gives $v=x+3(2x-u)=7x-3u$, hence $x=(3u+v)/7$ and $y=2(3u+v)/7-u=(-u+2v)/7$. Thus
$$
S(u,v)=\left(\frac{3u+v}{7},\; \frac{-u+2v}{7}\right).
$$
A direct substitution gives
$$
T(S(u,v))=\left(2\frac{3u+v}{7}-\frac{-u+2v}{7},\; \frac{3u+v}{7}+3\frac{-u+2v}{7}\right)=(u,v),
$$
and similarly $S(T(x,y))=(x,y)$. Hence $S=T^{-1}$, so $T$ is an isomorphism.`,
          ],
        },
      ],
    },
    {
      id: 'algebra-of-linear-transformations',
      heading: 'Algebra of Linear Transformations',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Linear maps between fixed spaces can be added, scaled and composed, and these operations make the set of linear maps into algebraic structures of their own.`,
        },
        {
          kind: 'definition',
          title: String.raw`The spaces $\mathcal{L}(V,W)$ and $\operatorname{End}(V)$`,
          body: [
            String.raw`Let $V$ and $W$ be vector spaces over $\mathbb{F}$. The set of all linear maps $T: V \to W$ is denoted $\mathcal{L}(V,W)$. For $S,T \in \mathcal{L}(V,W)$ and $c \in \mathbb{F}$, the pointwise sum $S+T$ and scalar multiple $cT$ are defined by
$$
(S+T)(v)=S(v)+T(v), \qquad (cT)(v)=cT(v).
$$
When $V=W$, we write $\operatorname{End}(V)=\mathcal{L}(V,V)$; its elements are called endomorphisms of $V$.`,
          ],
        },
        {
          kind: 'theorem',
          title: String.raw`$\mathcal{L}(V,W)$ is a vector space`,
          body: [
            String.raw`With the pointwise operations above, $\mathcal{L}(V,W)$ is a vector space over $\mathbb{F}$. Its zero element is the zero map, and the additive inverse of $T$ is $-T$, defined by $(-T)(v)=-T(v)$.`,
          ],
          proof: [
            String.raw`The zero map is linear, and for linear $S,T$ and $c \in \mathbb{F}$,
$$
(S+T)(cu+v)=S(cu+v)+T(cu+v)=cS(u)+S(v)+cT(u)+T(v)=c(S+T)(u)+(S+T)(v),
$$
so $S+T$ is linear; similarly, for $\lambda \in \mathbb{F}$,
$$
(\lambda T)(cu+v)=\lambda T(cu+v)=\lambda\bigl(cT(u)+T(v)\bigr)=c\lambda T(u)+\lambda T(v)=c(\lambda T)(u)+(\lambda T)(v),
$$
so $\lambda T$ is linear. Each vector-space axiom (associativity, commutativity, distributivity, identity and additive inverses) is then checked pointwise in $W$: for instance, $(S+T)(v)=S(v)+T(v)=T(v)+S(v)=(T+S)(v)$ and $(T+(-T))(v)=T(v)-T(v)=\mathbf{0}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For $T: V \to W$ and $S: W \to U$, the composition $S \circ T: V \to U$ is defined by $(S \circ T)(v)=S(T(v))$. It is linear because $S(T(cu+v))=S(cT(u)+T(v))=cS(T(u))+S(T(v))$. Composition is associative and distributes over addition on both sides. In particular, $\operatorname{End}(V)$ with pointwise addition and composition is a ring whose multiplicative identity is $\operatorname{id}_V$.`,
        },
        {
          kind: 'remark',
          title: 'Composition is not commutative in general',
          body: [
            String.raw`On $\mathbb{R}^2$ define $T(x,y)=(0,x)$ and $S(x,y)=(x,0)$. Then $(S \circ T)(x,y)=S(0,x)=(0,0)$, while $(T \circ S)(x,y)=T(x,0)=(0,x)$, so $S \circ T \ne T \circ S$. Thus $\operatorname{End}(V)$ is a ring but not a commutative ring when $\dim V \ge 2$; it is commutative when $\dim V \le 1$, where every linear map is multiplication by a scalar.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Monomorphisms, epimorphisms, isomorphisms and automorphisms',
          body: [
            String.raw`A linear map $T: V \to W$ is a monomorphism if it is injective, an epimorphism if it is surjective, and an isomorphism if it is bijective. An isomorphism $T: V \to V$ is an automorphism of $V$. Two vector spaces $V$ and $W$ are isomorphic if there exists a linear isomorphism $T: V \to W$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Inverses and isomorphic finite-dimensional spaces',
          body: [
            String.raw`If $T: V \to W$ is a linear isomorphism, then $T^{-1}: W \to V$ is linear. Two finite-dimensional vector spaces over the same field $\mathbb{F}$ are isomorphic if and only if they have the same dimension.`,
          ],
          proof: [
            String.raw`Let $T$ be an isomorphism and let $w_1,w_2 \in W$, $c \in \mathbb{F}$. Put $v_i=T^{-1}(w_i)$. Then $T(cv_1+v_2)=cT(v_1)+T(v_2)=cw_1+w_2$, so $T^{-1}(cw_1+w_2)=cv_1+v_2=cT^{-1}(w_1)+T^{-1}(w_2)$; hence $T^{-1}$ is linear.`,
            String.raw`Now suppose $V$ and $W$ are finite-dimensional. If $T: V \to W$ is an isomorphism and $b_1,\dots,b_n$ is a basis of $V$, then $T(b_1),\dots,T(b_n)$ span $W$, because every $w=T(v)=T(\sum c_jb_j)=\sum c_jT(b_j)$, and they are linearly independent, because $\sum c_jT(b_j)=\mathbf{0}$ implies $T(\sum c_jb_j)=\mathbf{0}$, hence $\sum c_jb_j=\mathbf{0}$ and all $c_j=0$. Thus they form a basis of $W$ and $\dim W=n=\dim V$. Conversely, if both spaces have dimension $n$, choose bases $b_1,\dots,b_n$ of $V$ and $c_1,\dots,c_n$ of $W$. By unique extension there is a linear map $T: V \to W$ with $T(b_j)=c_j$. It is surjective because the $c_j$ span $W$, and if $T(\sum a_jb_j)=\sum a_jc_j=\mathbf{0}$, independence of the $c_j$ gives all $a_j=0$, so $T$ is injective; hence $T$ is an isomorphism.`,
          ],
        },
        {
          kind: 'example',
          title: String.raw`An isomorphism between quadratic polynomials and $\mathbb{R}^3$`,
          body: [
            String.raw`Let $\mathbb{R}_2[x]$ be the space of real polynomials of degree at most $2$, and define $E: \mathbb{R}_2[x] \to \mathbb{R}^3$ by $E(p)=\bigl(p(-1),p(0),p(1)\bigr)$. Show that $E$ is a linear isomorphism.`,
          ],
          solution: [
            String.raw`Each coordinate $p \mapsto p(a)$ is linear (evaluation at $a$ preserves sums and scalar multiples), so $E$ is linear. Let $p(x)=a+bx+cx^2$ lie in $\ker E$. Then
$$
p(0)=a=0, \qquad p(1)=b+c=0, \qquad p(-1)=-b+c=0.
$$
Adding the last two equations gives $2c=0$, so $c=0$ and then $b=0$. Thus $p=0$, which shows $\ker E=\{\mathbf{0}\}$ and $E$ is injective. Since $\dim \mathbb{R}_2[x]=3=\dim \mathbb{R}^3$, the rank-nullity theorem below implies that $E$ is also surjective, hence an isomorphism.`,
          ],
        },
      ],
    },
    {
      id: 'kernel-and-image',
      heading: 'Kernel and Image',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Two subspaces measure how far a linear map is from being one-to-one or onto.`,
        },
        {
          kind: 'definition',
          title: 'Kernel, image, rank and nullity',
          body: [
            String.raw`For a linear map $T: V \to W$, the kernel and image are
$$
\operatorname{ker} T=\{v \in V : T(v)=\mathbf{0}\} \subseteq V, \qquad \operatorname{im} T=\{T(v): v \in V\} \subseteq W.
$$
When $V$ is finite-dimensional, the rank of $T$ is $\operatorname{rank} T=\dim\operatorname{im} T$ and the nullity of $T$ is $\operatorname{nullity} T=\dim\operatorname{ker} T$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Kernel and image are subspaces',
          body: [
            String.raw`Let $T: V \to W$ be linear. Then $\operatorname{ker} T$ is a subspace of $V$ and $\operatorname{im} T$ is a subspace of $W$.`,
          ],
          proof: [
            String.raw`Since $T(\mathbf{0})=\mathbf{0}$, we have $\mathbf{0} \in \operatorname{ker} T$. If $u,v \in \operatorname{ker} T$ and $c \in \mathbb{F}$, then $T(cu+v)=cT(u)+T(v)=\mathbf{0}$, so $cu+v \in \operatorname{ker} T$; by the subspace test, $\operatorname{ker} T$ is a subspace of $V$. Also $\mathbf{0}=T(\mathbf{0}) \in \operatorname{im} T$. If $w_1=T(v_1)$ and $w_2=T(v_2)$ lie in $\operatorname{im} T$, then $cw_1+w_2=T(cv_1+v_2) \in \operatorname{im} T$, so $\operatorname{im} T$ is a subspace of $W$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Injectivity and surjectivity via kernel and image',
          body: [
            String.raw`A linear map $T: V \to W$ is injective if and only if $\operatorname{ker} T=\{\mathbf{0}\}$, and it is surjective if and only if $\operatorname{im} T=W$.`,
          ],
          proof: [
            String.raw`If $T$ is injective and $v \in \operatorname{ker} T$, then $T(v)=\mathbf{0}=T(\mathbf{0})$, so $v=\mathbf{0}$. Conversely, suppose $\operatorname{ker} T=\{\mathbf{0}\}$ and $T(u)=T(v)$. Then $T(u-v)=T(u)-T(v)=\mathbf{0}$, so $u-v \in \operatorname{ker} T$ and therefore $u-v=\mathbf{0}$, that is $u=v$. The statement about the image is simply the definition of surjectivity.`,
          ],
        },
        {
          kind: 'example',
          title: 'Kernel and image of differentiation',
          body: [
            String.raw`Let $\mathbb{R}_3[x]$ be the space of real polynomials of degree at most $3$ and $\mathbb{R}_2[x]$ the space of degree at most $2$. For the differentiation map $D: \mathbb{R}_3[x] \to \mathbb{R}_2[x]$, $D(p)=p'$, find bases of $\operatorname{ker} D$ and $\operatorname{im} D$ and verify the dimension count.`,
          ],
          solution: [
            String.raw`A polynomial has derivative zero exactly when it is constant, so $\operatorname{ker} D=\{a : a \in \mathbb{R}\}=\operatorname{span}\{1\}$. Thus $\{1\}$ is a basis of the kernel and $\dim\operatorname{ker} D=1$.`,
            String.raw`On the standard monomials, $D(1)=0$, $D(x)=1$, $D(x^2)=2x$ and $D(x^3)=3x^2$. Since $p=a_0+a_1x+a_2x^2+a_3x^3$ has $D(p)=a_1+2a_2x+3a_3x^2$, the image consists of all $b_0+b_1x+b_2x^2$: given such a polynomial, take $p=b_0x+\frac{b_1}{2}x^2+\frac{b_2}{3}x^3$. Hence $\operatorname{im} D=\mathbb{R}_2[x]$, with basis $\{1,x,x^2\}$ and dimension $3$.`,
            String.raw`The dimensions satisfy $4=\dim \mathbb{R}_3[x]=\dim\operatorname{ker} D+\dim\operatorname{im} D=1+3$, and $D$ is surjective but not injective.`,
          ],
        },
        {
          kind: 'example',
          title: 'Kernel and image from a matrix',
          body: [
            String.raw`Let $T: \mathbb{R}^4 \to \mathbb{R}^3$ be $T(x)=Ax$ with
$$
A=\begin{pmatrix} 1 & 2 & -1 & 0 \\ 2 & 4 & 0 & 1 \\ 3 & 6 & -1 & 1 \end{pmatrix}.
$$
Find bases of $\operatorname{ker} T$ and $\operatorname{im} T$ and check rank-nullity.`,
          ],
          solution: [
            String.raw`Solving $Ax=0$ means solving
$$
x_1+2x_2-x_3=0, \qquad 2x_1+4x_2+x_4=0,
$$
because the third row is the sum of the first two. Taking $x_2=s$ and $x_3=t$ as free parameters gives $x_1=-2s+t$ and
$$
x_4=-2x_1-4x_2=-2(-2s+t)-4s=-2t.
$$
Thus
$$
x=s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}1\\0\\1\\-2\end{pmatrix},
$$
so a basis of $\operatorname{ker} T$ is $(-2,1,0,0)^T$, $(1,0,1,-2)^T$ and $\operatorname{nullity} T=2$.`,
            String.raw`For the image, the columns of $A$ are $a_1=(1,2,3)^T$, $a_2=(2,4,6)^T=2a_1$, $a_3=(-1,0,-1)^T$ and $a_4=(0,1,1)^T$. Moreover
$$
a_4=\tfrac{1}{2}a_1+\tfrac{1}{2}a_3,
$$
and $a_1,a_3$ are not scalar multiples of each other, so they form a basis of $\operatorname{im} T$. Hence $\operatorname{rank} T=2$, and indeed $4=2+2$.`,
          ],
        },
      ],
    },
    {
      id: 'rank-nullity',
      heading: 'The Rank-Nullity Theorem',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`The dimensions of the kernel and the image of a linear map are not independent: for a finite-dimensional domain they always add up to the dimension of the domain.`,
        },
        {
          kind: 'theorem',
          title: 'Rank-nullity theorem',
          body: [
            String.raw`Let $V$ be a finite-dimensional vector space over a field $\mathbb{F}$ and let $T: V \to W$ be linear. Then
$$
\dim V=\dim\operatorname{ker} T+\dim\operatorname{im} T.
$$`,
          ],
          proof: [
            String.raw`Let $k=\dim\operatorname{ker} T$ and $n=\dim V$. Choose a basis $b_1,\dots,b_k$ of $\operatorname{ker} T$ (if $k=0$, this list is empty) and extend it to a basis $b_1,\dots,b_k,b_{k+1},\dots,b_n$ of $V$. We claim that $T(b_{k+1}),\dots,T(b_n)$ is a basis of $\operatorname{im} T$.`,
            String.raw`Spanning: if $v=\sum_{i=1}^n c_ib_i$, then $T(v)=\sum_{i=k+1}^n c_iT(b_i)$, because $T(b_i)=\mathbf{0}$ for $i \le k$. Thus every element of $\operatorname{im} T$ is a linear combination of $T(b_{k+1}),\dots,T(b_n)$. Independence: suppose $\sum_{i=k+1}^n c_iT(b_i)=\mathbf{0}$. Then $T\bigl(\sum_{i=k+1}^n c_ib_i\bigr)=\mathbf{0}$, so $\sum_{i=k+1}^n c_ib_i \in \operatorname{ker} T$. Hence $\sum_{i=k+1}^n c_ib_i=\sum_{i=1}^k d_ib_i$ for some scalars $d_i$, and uniqueness of coordinates in the basis $b_1,\dots,b_n$ forces $c_i=0$ for all $i>k$ and $d_i=0$ for all $i$. Thus the images are independent. Therefore $\dim\operatorname{im} T=n-k$, which rearranges to the stated formula.`,
          ],
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`If $\dim V=n<\infty$, then $\operatorname{rank} T+\operatorname{nullity} T=n$, and in particular $\operatorname{rank} T \le \dim V$.`,
            String.raw`If $\dim V=\dim W=n<\infty$, then a linear map $T: V \to W$ is injective if and only if it is surjective, and then it is invertible.`
            ,
            String.raw`For $A \in M_{m \times n}(\mathbb{F})$, the map $T_A: \mathbb{F}^n \to \mathbb{F}^m$ satisfies $\operatorname{rank} A+\operatorname{nullity} A=n$, where $\operatorname{rank} A=\dim\operatorname{im} T_A$; if $m=n$, then the square matrix $A$ is invertible if and only if $\operatorname{rank} A=n$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For the second item, injectivity is equivalent to $\dim\operatorname{ker} T=0$, which by rank-nullity is equivalent to $\dim\operatorname{im} T=n=\dim W$, that is, surjectivity. For the third item with $A$ square, $A$ is invertible exactly when $T_A$ is an isomorphism, which happens exactly when $\operatorname{rank} A=n=m$.`,
        },
      ],
    },
    {
      id: 'linear-maps-and-subspaces',
      heading: 'Linear Maps and Subspaces',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Linear maps transport subspaces forward to the codomain and pull subspaces back to the domain.`,
        },
        {
          kind: 'theorem',
          title: 'Images and inverse images of subspaces',
          body: [
            String.raw`Let $T: V \to W$ be linear, let $U \subseteq V$ be a subspace and let $Z \subseteq W$ be a subspace. Then $T(U)=\{T(u): u \in U\}$ is a subspace of $W$, and the inverse image
$$
T^{-1}(Z)=\{v \in V : T(v) \in Z\}
$$
is a subspace of $V$. In particular, $T^{-1}(\{\mathbf{0}\})=\operatorname{ker} T$.`,
          ],
          proof: [
            String.raw`Because $\mathbf{0} \in U$ and $T(\mathbf{0})=\mathbf{0}$, we have $\mathbf{0} \in T(U)$. If $w_1=T(u_1)$ and $w_2=T(u_2)$ with $u_1,u_2 \in U$, then for $c \in \mathbb{F}$ the vector $cu_1+u_2$ lies in $U$ and $cw_1+w_2=T(cu_1+u_2) \in T(U)$; so $T(U)$ is a subspace of $W$. For the inverse image, $T(\mathbf{0})=\mathbf{0} \in Z$, so $\mathbf{0} \in T^{-1}(Z)$. If $u,v \in T^{-1}(Z)$ and $c \in \mathbb{F}$, then $T(u),T(v) \in Z$, hence $T(cu+v)=cT(u)+T(v) \in Z$ because $Z$ is a subspace, so $cu+v \in T^{-1}(Z)$. Taking $Z=\{\mathbf{0}\}$ gives $T^{-1}(\{\mathbf{0}\})=\{v : T(v)=\mathbf{0}\}=\operatorname{ker} T$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Invertibility and matrices',
          body: [
            String.raw`Let $V$ and $W$ be finite-dimensional vector spaces over the same field with $\dim V=\dim W=n$, and let $T: V \to W$ have [[coordinate-and-matrix-representation|matrix representation]] $A$ relative to chosen ordered bases. Then $A$ is an $n\times n$ matrix, and $T$ is invertible if and only if $A$ is invertible.`,
          ],
          proof: [
            String.raw`If $T$ is invertible then it is both injective and surjective, so $\dim V=\dim W$ by the dimension criterion for isomorphisms, and $\operatorname{ker} T=\{\mathbf{0}\}$ gives $\dim\operatorname{im} T=\dim V$ by rank-nullity. Thus $T$ has full column rank, and the matrix $A$ has full rank, so it is invertible. Conversely, if $A$ is invertible, then the map $x \mapsto A^{-1}x$ is linear and is the two-sided inverse of $x \mapsto Ax$; undoing the coordinate identifications shows that $T$ has a two-sided linear inverse.`,
          ],
        },
      ],
    },
    {
      id: 'pitfalls-and-perspective',
      heading: 'Common Pitfalls',
      blocks: [
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`The condition $T(\mathbf{0})=\mathbf{0}$ is necessary but not sufficient for linearity.`,
            String.raw`The kernel lives in the domain $V$ and the image lives in the codomain $W$; they are not both subspaces of the same space unless $V=W$.`,
            String.raw`The identity $\dim V=\dim\operatorname{ker} T+\dim\operatorname{im} T$ requires the domain $V$ to be finite-dimensional.`,
            String.raw`Composition order matters: $S \circ T$ means first apply $T$, then $S$, and it is defined only when the codomain of $T$ equals the domain of $S$.`,
            String.raw`A linear map between spaces of different dimensions may be injective and not surjective, or surjective and not injective; only when the finite dimensions are equal do these properties coincide.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`These facts will be used repeatedly. The next note makes the connection with matrices explicit by introducing coordinates relative to a basis, so that every linear map between finite-dimensional spaces becomes a matrix and composition becomes matrix multiplication.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Determine whether $T: \mathbb{R}^2 \to \mathbb{R}^3$ given by $T(x,y)=(x+2y,\; 3x-y,\; y)$ is linear. If it is, write its matrix relative to the standard bases.`,
      hint: String.raw`Check the combined condition $T(cu+v)=cT(u)+T(v)$.`,
      answer: String.raw`Each coordinate of $T$ is a linear expression in $x$ and $y$, with no constant terms. For $u=(x,y)$, $v=(x',y')$ and $c \in \mathbb{R}$,
$$
T(cu+v)=T(cx+x',cy+y')=\bigl(c(x+2y)+(x'+2y'),\; c(3x-y)+(3x'-y'),\; cy+y'\bigr)=cT(u)+T(v).
$$
Hence $T$ is linear. The columns of its matrix are $T(1,0)=(1,3,0)^T$ and $T(0,1)=(2,-1,1)^T$, so
$$
A=\begin{pmatrix} 1 & 2 \\ 3 & -1 \\ 0 & 1 \end{pmatrix}.
$$`,
    },
    {
      prompt: String.raw`For $T: \mathbb{R}^3 \to \mathbb{R}^2$ defined by $T(x,y,z)=(x-z,\; 2y+z)$, find a basis of $\operatorname{ker} T$ and a basis of $\operatorname{im} T$, and verify rank-nullity.`,
      answer: String.raw`Solving $T(x,y,z)=(0,0)$ gives $x=z$ and $2y=-z$. Taking $z=2$ yields $(x,y,z)=(2,-1,2)$, so
$$
\operatorname{ker} T=\operatorname{span}\{(2,-1,2)\},
$$
a one-dimensional space. Also $T(1,0,0)=(1,0)$ and $T(0,1,0)=(0,2)$ are linearly independent, so they span a two-dimensional image, namely all of $\mathbb{R}^2$; a basis is $\{(1,0),(0,2)\}$. Since $\dim \mathbb{R}^3=3$, the count $3=1+2$ holds.`,
    },
    {
      prompt: String.raw`On $M_2(\mathbb{R})$, define $T(A)=A-A^T$. Show that $T$ is linear, find bases of $\operatorname{ker} T$ and $\operatorname{im} T$, and decide whether $T$ is injective or surjective.`,
      answer: String.raw`For $A,B \in M_2(\mathbb{R})$ and $c \in \mathbb{R}$,
$$
T(cA+B)=(cA+B)-(cA+B)^T=cA+B-cA^T-B^T=cT(A)+T(B),
$$
so $T$ is linear. Now
$$
T\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}0&b-c\\c-b&0\end{pmatrix}.
$$
Hence $T(A)=0$ exactly when $b=c$, that is, when $A$ is symmetric. A basis of the symmetric [[matrices|matrices]] is
$$
\begin{pmatrix}1&0\\0&0\end{pmatrix},\quad \begin{pmatrix}0&1\\1&0\end{pmatrix},\quad \begin{pmatrix}0&0\\0&1\end{pmatrix},
$$
so $\dim\operatorname{ker} T=3$. Every value of $T$ is a scalar multiple of $E=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, and taking $b=1$, $c=0$ realizes $E$, so $\operatorname{im} T=\operatorname{span}\{E\}$ has dimension $1$. Rank-nullity holds: $4=3+1$. Since the kernel is nonzero, $T$ is not injective; since the image is only one-dimensional, $T$ is not surjective.`,
    },
    {
      prompt: String.raw`For which $a \in \mathbb{R}$ is $T_a: \mathbb{R}^3 \to \mathbb{R}^3$ with $T_a(x,y,z)=(x+y,\; y+az,\; x+2y+z)$ invertible? For the exceptional value, find a basis of $\operatorname{ker} T_a$.`,
      hint: String.raw`Use row operations on the matrix of $T_a$; the third row becomes simpler after subtracting the first row.`,
      answer: String.raw`The matrix of $T_a$ relative to the standard basis is
$$
A_a=\begin{pmatrix}1&1&0\\0&1&a\\1&2&1\end{pmatrix}.
$$
Subtract row $1$ from row $3$:
$$
A_a \sim \begin{pmatrix}1&1&0\\0&1&a\\0&1&1\end{pmatrix},
$$
and then subtract row $2$ from row $3$ to get the row $(0,0,1-a)$. Thus $A_a$ has three pivots exactly when $a \ne 1$, so $T_a$ is invertible if and only if $a \ne 1$. When $a=1$, the equations for the kernel are $x+y=0$ and $y+z=0$, giving $y=-x$ and $z=-y=x$. Hence
$$
\operatorname{ker} T_1=\operatorname{span}\{(1,-1,1)\},
$$
with basis $\{(1,-1,1)\}$.`,
    },
    {
      prompt: String.raw`Let $V$ be a finite-dimensional vector space with basis $b_1,\dots,b_n$, let $W$ be a vector space, and let $T: V \to W$ be linear. Prove that $T$ is injective if and only if $T(b_1),\dots,T(b_n)$ are linearly independent.`,
      hint: String.raw`For the converse, take $v=\sum c_jb_j$ in the kernel and apply $T$.`,
      answer: String.raw`Assume first that $T$ is injective, and suppose $\sum_{j=1}^n c_jT(b_j)=0$. By linearity,
$$
T\left(\sum_{j=1}^n c_jb_j\right)=0=T(\mathbf{0}).
$$
Injectivity gives $\sum_{j=1}^n c_jb_j=\mathbf{0}$, and independence of the basis $b_1,\dots,b_n$ gives $c_1=\cdots=c_n=0$. Hence the images are [[linear-dependence-and-independence|linearly independent]].

Conversely, assume that $T(b_1),\dots,T(b_n)$ are linearly independent, and let $v=\sum_{j=1}^n c_jb_j \in \operatorname{ker} T$. Then
$$
\mathbf{0}=T(v)=\sum_{j=1}^n c_jT(b_j),
$$
so independence of the images forces $c_1=\cdots=c_n=0$, hence $v=\mathbf{0}$. Therefore $\operatorname{ker} T=\{\mathbf{0}\}$ and $T$ is injective.`,
    },
    {
      prompt: String.raw`Let $V$ be a finite-dimensional vector space and let $T: V \to V$ be linear with $T^2=0$, meaning $T(T(v))=\mathbf{0}$ for every $v \in V$. Prove that $\operatorname{im} T \subseteq \operatorname{ker} T$ and that $2\operatorname{rank} T \le \dim V$. Then give an example on $\mathbb{R}^2$ with $\operatorname{im} T=\operatorname{ker} T=\operatorname{span}\{(1,2)\}$.`,
      answer: String.raw`If $w \in \operatorname{im} T$, write $w=T(v)$. Then $T(w)=T(T(v))=T^2(v)=\mathbf{0}$, so $w \in \operatorname{ker} T$. Thus $\operatorname{im} T \subseteq \operatorname{ker} T$. By rank-nullity,
$$
\dim V=\dim\operatorname{ker} T+\dim\operatorname{im} T \ge 2\dim\operatorname{im} T=2\operatorname{rank} T.
$$
For the example, define $T(x,y)=(2x-y)\,(1,2)=\bigl(2x-y,\;4x-2y\bigr)$. Then $T(1,2)=\mathbf{0}$, so $\operatorname{span}\{(1,2)\} \subseteq \operatorname{ker} T$; conversely $T(x,y)=\mathbf{0}$ forces $2x-y=0$, so $y=2x$ and $(x,y)=x(1,2)$. Thus $\operatorname{ker} T=\operatorname{span}\{(1,2)\}$. Also the image consists of all multiples of $(1,2)$, and $T(1,0)=(1,2)$, so $\operatorname{im} T=\operatorname{span}\{(1,2)\}$ as well. Since $\operatorname{im} T=\operatorname{ker} T$, we have $T^2=0$ and $2=2\operatorname{rank} T=\dim \mathbb{R}^2$.`,
    },
  ],
  takeaways: [
    String.raw`A linear map preserves sums and scalar multiples; consequently it sends $\mathbf{0}$ to $\mathbf{0}$, negatives to negatives and subspaces to subspaces.`,
    String.raw`Every linear map $\mathbb{F}^n \to \mathbb{F}^m$ has the form $x \mapsto Ax$, and a linear map on a finite-dimensional space is determined uniquely by its values on a [[basis|basis]].`,
    String.raw`The space $\mathcal{L}(V,W)$ is a [[vector-spaces-and-subspaces|vector space]] under pointwise operations, while $\operatorname{End}(V)$ is a ring under addition and composition that is not commutative in general.`,
    String.raw`A linear map is injective exactly when its kernel is $\{\mathbf{0}\}$, and rank-nullity states that $\dim V=\dim\operatorname{ker} T+\dim\operatorname{im} T$ for finite-dimensional $V$.`,
    String.raw`For finite-dimensional spaces of equal [[dimension|dimension]], a linear map is injective if and only if it is surjective, and then it is invertible.`,
  ],
};
