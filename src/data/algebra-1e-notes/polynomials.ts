// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const polynomials: Note = {
  slug: 'polynomials',
  order: 14,
  stage: 4,
  title: 'Polynomials',
  summary: String.raw`Polynomials over a field are formal sums studied both as a commutative ring and as a vector space. This note develops division with remainder, greatest common divisors, unique factorisation, irreducibility tests, complex roots, Vieta's formulas and interpolation.`,
  keywords: [
    'polynomials',
    'polynomial ring',
    'division algorithm',
    'remainder theorem',
    'factor theorem',
    'multiplicity',
    'euclidean algorithm',
    'bezout identity',
    'irreducible polynomial',
    'unique factorization',
    'rational root theorem',
    'eisenstein criterion',
    'gauss lemma',
    'fundamental theorem of algebra',
    'vietas formulas',
    'lagrange interpolation',
  ],
  prerequisites: ['real-and-complex-numbers', 'fields-and-finite-fields'],
  seeAlso: ['diagonalization-and-minimal-polynomial', 'vector-spaces-and-subspaces', 'basis'],
  sections: [
    {
      id: 'polynomials-and-degree',
      heading: 'Polynomials, Degree and Formal Equality',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`We study expressions such as $x^2-5x+6$ as formal objects with coefficients in a field $\mathbb{F}$, not merely as recipes for functions; the distinction matters over finite fields.`,
        },
        {
          kind: 'definition',
          title: 'Polynomial over a field',
          body: [
            String.raw`Let $\mathbb{F}$ be a field. A polynomial in the indeterminate $x$ over $\mathbb{F}$ is a formal sum
$$
p(x)=a_0+a_1x+\cdots+a_nx^n,
$$
where $n\ge 0$ and each $a_i\in\mathbb{F}$. The elements $a_i$ are the coefficients. If $p\ne 0$, the largest index with $a_i\ne 0$ is the degree $\deg p$, and its coefficient is the leading coefficient. A polynomial is monic if its leading coefficient is $1$, constant if its degree is $0$, and the zero polynomial $0$ has every coefficient equal to $0$.`,
            String.raw`Two polynomials are equal when the coefficients of each power $x^i$ agree. With the convention $\deg 0=-\infty$, the rules $\deg(p+q)\le\max(\deg p,\deg q)$ and $\deg(pq)=\deg p+\deg q$ hold under extended arithmetic; the zero polynomial has no leading coefficient and is never monic.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Evaluating $p$ at $a\in\mathbb{F}$ induces a function $\mathbb{F}\to\mathbb{F}$. Over infinite fields, equal functions force equal polynomials because a nonzero difference has finitely many roots; over finite fields this fails. Over $\mathbb{F}_2$, $x^2-x$ vanishes at $0$ and $1$ but is not zero, and over $\mathbb{F}_p$ Fermat's little theorem gives $a^p=a$ for all $a$, so $x^p-x$ vanishes everywhere despite having degree $p$. Formal equality and equality as functions must be distinguished.`,
        },
      ],
    },
    {
      id: 'ring-structure-and-divisibility',
      heading: 'Ring Structure, Arithmetic and Divisibility',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Addition and multiplication in $\mathbb{F}[x]$ are coefficientwise, with the coefficient of $x^k$ in $pq$ equal to $\sum_{i+j=k}a_i b_j$. Then $\mathbb{F}[x]$ is a commutative ring with unity $1$ and no zero divisors, because for $p,q\ne0$ the leading coefficient of $pq$ is the product of the leading coefficients; hence $\deg(pq)=\deg p+\deg q$ and $\mathbb{F}[x]$ is an integral domain.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`For $n\ge0$, the polynomials of degree at most $n$ together with $0$ form a [[vector-spaces-and-subspaces|vector space]] $\mathbb{F}_n[x]$ of [[dimension|dimension]] $n+1$ with basis $1,x,\dots,x^n$. The full ring $\mathbb{F}[x]$ is infinite-dimensional over $\mathbb{F}$, since no finite list spans powers of arbitrarily large degree.`,
        },
        {
          kind: 'definition',
          title: 'Divisibility, units and associates',
          body: [
            String.raw`Let $a,b\in\mathbb{F}[x]$ with $a\ne0$. We say $a\mid b$ if $b=ac$ for some $c\in\mathbb{F}[x]$. The units of $\mathbb{F}[x]$ are exactly the nonzero constants, since $\deg(uv)=0$ forces both degrees to be $0$. Nonzero $a,b$ are associates if $b=ca$ for some nonzero constant $c$, equivalently if each divides the other; each nonzero polynomial has a unique monic associate.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Why the polynomial ring is not a field',
          body: [
            String.raw`The ring $\mathbb{F}[x]$ is not a field: $x$ has no inverse, because $\deg(xq)=1+\deg q\ne 0=\deg 1$ for every nonzero $q\in\mathbb{F}[x]$.`,
          ],
        },
      ],
    },
    {
      id: 'division-algorithm-remainder-and-roots',
      heading: 'Division Algorithm, Remainder Theorem and Roots',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Polynomial division mimics Euclidean division of integers; the field hypothesis lets us invert the leading coefficient of the divisor when cancelling leading terms.`,
        },
        {
          kind: 'theorem',
          title: 'Division algorithm',
          body: [
            String.raw`Let $f,g\in\mathbb{F}[x]$ with $g\ne 0$. There exist unique polynomials $q,r\in\mathbb{F}[x]$ such that
$$
f=qg+r
\qquad\text{and}\qquad
r=0\ \text{or}\ \deg r<\deg g.
$$`,
          ],
          proof: [
            String.raw`We induct on $\deg f$. If $f=0$ or $\deg f<\deg g$, take $q=0$ and $r=f$. Otherwise let $m=\deg f$ and $n=\deg g$, with leading terms $a_mx^m$ and $b_nx^n$. Since $\mathbb{F}$ is a field, $c=a_m/b_n$ exists, and $f_1=f-cx^{m-n}g$ has degree below $m$ because the leading terms cancel. By induction $f_1=q_1g+r$ with $r=0$ or $\deg r<n$, so $f=(cx^{m-n}+q_1)g+r$.`,
            String.raw`For uniqueness, suppose $qg+r=q'g+r'$ with both remainders zero or of degree below $\deg g$. Then $(q-q')g=r'-r$. If $q\ne q'$, the left side has degree $\deg(q-q')+\deg g\ge\deg g$, while the right side is zero or has degree below $\deg g$, a contradiction. Hence $q=q'$ and $r=r'$.`,
          ],
        },
        {
          kind: 'example',
          title: String.raw`Long division over $\mathbb{Q}$`,
          body: [
            String.raw`Divide $f(x)=2x^4-3x^3+5x-1$ by $g(x)=x^2-x+2$ over $\mathbb{Q}$.`,
          ],
          solution: [
            String.raw`Match leading terms repeatedly. First $2x^2g=2x^4-2x^3+4x^2$, and subtracting from $f$ leaves $-x^3-4x^2+5x-1$. Next $-xg=-x^3+x^2-2x$, and subtracting leaves $-5x^2+7x-1$. Finally $-5g=-5x^2+5x-10$, and subtracting leaves $2x+9$. Since $\deg(2x+9)=1<2=\deg g$, the quotient is $q(x)=2x^2-x-5$ and the remainder is $r(x)=2x+9$.`,
            String.raw`As a check, $(x^2-x+2)(2x^2-x-5)=2x^4-3x^3+3x-10$, and adding $2x+9$ recovers $2x^4-3x^3+5x-1=f(x)$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Remainder theorem',
          body: [
            String.raw`For $a\in\mathbb{F}$ and $f\in\mathbb{F}[x]$, the remainder on dividing $f$ by $x-a$ is the constant $f(a)$.`,
          ],
          proof: [
            String.raw`By the division algorithm, $f=(x-a)q+r$ with $\deg r<1$, so $r$ is a constant. Evaluating at $a$ gives $f(a)=(a-a)q(a)+r=r$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Factor theorem',
          body: [
            String.raw`For $a\in\mathbb{F}$ and $f\in\mathbb{F}[x]$, the polynomial $x-a$ divides $f$ if and only if $f(a)=0$.`,
          ],
          proof: [
            String.raw`By the remainder theorem, the remainder of division by $x-a$ is $f(a)$. Divisibility means that this remainder is $0$, which is exactly $f(a)=0$.`,
          ],
        },
        {
          kind: 'definition',
          title: 'Root and multiplicity',
          body: [
            String.raw`An element $a\in\mathbb{F}$ is a root of $f$ if $f(a)=0$. If $f\ne0$ and $f(a)=0$, the multiplicity of $a$ is the largest $m\ge1$ such that $(x-a)^m\mid f$; the root is simple if $m=1$ and repeated if $m\ge2$. Non-roots have multiplicity $0$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'At most $n$ roots over a field',
          body: [
            String.raw`Let $f\in\mathbb{F}[x]$ be nonzero of degree $n$. Then $f$ has at most $n$ roots in $\mathbb{F}$, counted with multiplicity. In particular, $f$ has at most $n$ distinct roots.`,
          ],
          proof: [
            String.raw`We induct on $n$. If $n=0$, $f$ is a nonzero constant with no roots. Let $n\ge1$; if $f$ has no root, stop. Otherwise let $a$ be a root of multiplicity $m\ge1$ and write $f=(x-a)^mh$ with $h(a)\ne0$ and $\deg h=n-m$. For any root $b\ne a$ of $f$, $0=(b-a)^mh(b)$, and since $b-a\ne0$ in the field, $h(b)=0$; the multiplicity of $b$ in $f$ equals its multiplicity in $h$. By induction the roots of $h$ contribute at most $\deg h=n-m$, and including the $m$ copies of $a$ gives at most $n$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Recovering coefficients from roots',
          body: [
            String.raw`Let $f(x)=x^3+ax^2+bx+6$ have roots $1$ and $-2$. Find $a$ and $b$, factor $f$ completely over $\mathbb{Q}$, and list its roots with multiplicity.`,
          ],
          solution: [
            String.raw`The factor theorem gives $f(1)=1+a+b+6=0$, so $a+b=-7$, and $f(-2)=-8+4a-2b+6=0$, so $2a-b=1$. Adding these equations gives $3a=-6$, hence $a=-2$ and $b=-5$. Thus
$$
f(x)=x^3-2x^2-5x+6.
$$`,
            String.raw`Dividing by $x-1$ gives $f(x)=(x-1)(x^2-x-6)=(x-1)(x-3)(x+2)$. The roots are $1$, $3$, and $-2$, each simple, matching the bound of at most three roots for a nonzero cubic.`,
          ],
        },
      ],
    },
    {
      id: 'gcd-bezout-and-euclid',
      heading: 'Greatest Common Divisors and Bézout Identity',
      blocks: [
        {
          kind: 'definition',
          title: 'Greatest common divisor',
          body: [
            String.raw`Let $f,g\in\mathbb{F}[x]$ be not both zero. Their greatest common divisor $\gcd(f,g)$ is the unique monic common divisor $d$ of $f$ and $g$ that is divisible by every common divisor; equivalently, it is a common divisor of maximal degree made monic.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Euclidean algorithm',
          body: [
            String.raw`If $a=qb+r$ in $\mathbb{F}[x]$, then $\gcd(a,b)=\gcd(b,r)$. Repeatedly dividing,
$$
r_{i-1}=q_i r_i+r_{i+1},
\qquad \deg r_{i+1}<\deg r_i,
$$
produces a last nonzero remainder $r_k$; the gcd is $r_k$ divided by its leading coefficient.`,
          ],
          proof: [
            String.raw`A polynomial divides $a$ and $b$ if and only if it divides $b$ and $r=a-qb$, so $(a,b)$ and $(b,r)$ have the same common divisors and the same monic gcd. Remainder degrees strictly decrease, so the process terminates. If $r_{k+1}=0$, then $r_k$ divides $r_{k-1}$, and working backwards $r_k$ divides all earlier remainders and $a,b$; conversely every common divisor of $a,b$ divides each remainder, hence $r_k$. Making $r_k$ monic gives the gcd.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Bézout identity',
          body: [
            String.raw`For $f,g\in\mathbb{F}[x]$ not both zero, there exist $u,v\in\mathbb{F}[x]$ such that
$$
\gcd(f,g)=uf+vg.
$$`,
          ],
          proof: [
            String.raw`First suppose $g=0$. Then $f\ne0$ (by convention $\gcd(f,0)$ is defined for $f\ne0$), and the monic gcd is a nonzero constant multiple of $f$: writing $d=cf$ with $c\ne0$, we have $d=c\cdot f+0\cdot 0$. Now assume $g\ne0$ and induct on $\deg g$. If $g\mid f$, the monic gcd $d$ is a nonzero constant multiple of $g$, say $d=cg$, so $d=0\cdot f+c\cdot g$. Otherwise write $f=qg+r$ with $\deg r<\deg g$. By induction the monic gcd $d=\gcd(g,r)$ has the form $d=u'g+v'r$. Substituting $r=f-qg$ gives $d=v'f+(u'-v'q)g$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Euclidean algorithm and Bézout coefficients',
          body: [
            String.raw`Find $\gcd(f,g)$ and polynomials $u,v\in\mathbb{Q}[x]$ with $\gcd(f,g)=uf+vg$ for $f(x)=x^4+x^2+x-1$ and $g(x)=x^3+1$.`,
          ],
          solution: [
            String.raw`Divide repeatedly:
$$
\begin{aligned}
f&=x\cdot g+(x^2-1),\\
g&=x\cdot(x^2-1)+(x+1),\\
x^2-1&=(x-1)(x+1)+0.
\end{aligned}
$$
The last nonzero remainder is $x+1$, which is monic, so $\gcd(f,g)=x+1$.`,
            String.raw`Back-substitute:
$$
\begin{aligned}
x+1&=g-x(x^2-1)\\
&=g-x(f-xg)\\
&=(x^2+1)g-xf.
\end{aligned}
$$
Thus $u(x)=-x$ and $v(x)=x^2+1$. Expanding gives $(x^2+1)(x^3+1)-x(x^4+x^2+x-1)=(x^5+x^3+x^2+1)-(x^5+x^3+x^2-x)=x+1$, as required.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Coprime divisibility lemma',
          body: [
            String.raw`If $a,b,c\in\mathbb{F}[x]$ with $a,b$ nonzero, $\gcd(a,b)=1$, and $a\mid bc$, then $a\mid c$.`,
          ],
          proof: [
            String.raw`By Bézout's identity there are $u,v\in\mathbb{F}[x]$ with $ua+vb=1$. Multiplying by $c$ gives $c=uac+vbc$. The first term is divisible by $a$, and the second is divisible by $a$ because $a\mid bc$. Hence $a$ divides their sum $c$.`,
          ],
        },
      ],
    },
    {
      id: 'irreducible-polynomials-and-unique-factorisation',
      heading: 'Irreducible Polynomials and Unique Factorisation',
      blocks: [
        {
          kind: 'definition',
          title: 'Irreducible and reducible polynomials',
          body: [
            String.raw`A polynomial $p\in\mathbb{F}[x]$ is irreducible over $\mathbb{F}$ if it is nonzero, not a unit, and whenever $p=ab$ with $a,b\in\mathbb{F}[x]$, one of $a,b$ is a unit. Otherwise $p$ is reducible, meaning $p=ab$ with $\deg a,\deg b\ge 1$. Nonzero constants are units, so they are neither irreducible nor reducible; the zero polynomial is excluded as well.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Equivalently, $p$ is irreducible when its only divisors are nonzero constants and constant multiples of $p$, and every degree $1$ polynomial is irreducible. Irreducibility depends on the field: $x^2-2$ is irreducible over $\mathbb{Q}$ but factors over $\mathbb{R}$, while $x^2+1$ is irreducible over $\mathbb{R}$ but splits over $\mathbb{C}$.`,
        },
        {
          kind: 'theorem',
          title: 'Irreducibility criterion in degrees 2 and 3',
          body: [
            String.raw`Let $f\in\mathbb{F}[x]$ have degree $2$ or $3$. Then $f$ is irreducible over $\mathbb{F}$ if and only if $f$ has no root in $\mathbb{F}$.`,
          ],
          proof: [
            String.raw`If $f$ has a root $a\in\mathbb{F}$, the factor theorem gives $f=(x-a)q$ with $\deg q=\deg f-1\ge 1$, so both factors are nonunits and $f$ is reducible. Conversely, suppose $f=gh$ with $1\le\deg g,\deg h$. Since $\deg g+\deg h=\deg f\le 3$, one of the factors has degree $1$, say $g=cx+d$ with $c\ne 0$. Then $-d/c\in\mathbb{F}$ is a root of $g$, hence of $f$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'Why degree 4 is different',
          body: [
            String.raw`The criterion fails in degree $4$ and higher: $x^4+x^2+1$ has no real root, yet it factors as $(x^2+x+1)(x^2-x+1)$ over $\mathbb{Q}$ and over $\mathbb{R}$.`,
          ],
        },
        {
          kind: 'theorem',
          title: String.raw`Unique factorisation in $\mathbb{F}[x]$`,
          body: [
            String.raw`Every nonzero nonunit $f\in\mathbb{F}[x]$ can be written as
$$
f=c\,p_1p_2\cdots p_r,
$$
where $c\in\mathbb{F}^\times$ and each $p_i$ is monic and irreducible. This factorization is unique up to the order of the factors.`,
          ],
          proof: [
            String.raw`Existence follows by induction on $\deg f$: if $f$ is irreducible, factor out its leading coefficient; if $f=gh$ with smaller positive degrees, apply induction to $g$ and $h$ and collect constants into $c$.`,
            String.raw`For uniqueness, use Euclid's lemma for irreducibles: if an irreducible $p$ divides a product $q_1\cdots q_s$ of irreducibles, then $\gcd(p,q_1)$ is $1$ or $p$. In the first case the coprime divisibility lemma reduces $p\mid q_1\cdots q_s$ to $p\mid q_2\cdots q_s$; repeating eventually gives $p\mid q_i$, and since $q_i$ is irreducible, $p$ and $q_i$ are associates. Matching factors from two factorizations and cancelling matched factors (valid since $\mathbb{F}[x]$ has no zero divisors) pairs all factors up to permutation and compares leading constants.`,
          ],
        },
      ],
    },
    {
      id: 'irreducibility-over-q-and-finite-fields',
      heading: String.raw`Irreducibility over $\mathbb{Q}$ and Finite Fields`,
      blocks: [
        {
          kind: 'theorem',
          title: "Gauss's lemma",
          body: [
            String.raw`Let $f\in\mathbb{Z}[x]$ be primitive, meaning the gcd of its coefficients is $1$. If $f=gh$ with nonzero $g,h\in\mathbb{Q}[x]$, then there exist a nonzero rational $a,b$ and primitive $G,H\in\mathbb{Z}[x]$ with $g=aG$, $h=bH$, $\deg G=\deg g$, $\deg H=\deg h$, and $f=\pm GH$. In particular, if $g\in\mathbb{Z}[x]$ is already primitive, then $a=\pm1$ and $G=\pm g$. Thus a primitive polynomial is reducible over $\mathbb{Q}$ if and only if it is reducible over $\mathbb{Z}$.`,
          ],
          proof: [
            String.raw`Write $g=\frac pqG_0$ and $h=\frac rsH_0$ with positive integers $p,q,r,s$ and primitive $G_0,H_0\in\mathbb{Z}[x]$ (divide out the content of each numerator). Then $qs\,f=pr\,G_0H_0$. A product of primitive integer polynomials is primitive: modulo any prime $\ell$, both factors are nonzero in the integral domain $\mathbb{F}_\ell[x]$, so their product is nonzero. Comparing contents in $qs\,f=pr\,G_0H_0$ gives $qs=pr$, hence $f=\pm G_0H_0$. Finally, if $g$ is primitive in $\mathbb{Z}[x]$ and $g=\frac pqG_0$, then the content of $\frac pqG_0$ is $\frac pq=1$ because $g$ has integer coefficients and content $1$; hence $p=q$ and $G_0=\pm g$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Rational root theorem',
          body: [
            String.raw`Let $f(x)=a_nx^n+\cdots+a_1x+a_0\in\mathbb{Z}[x]$ with $a_n\ne0$ and $a_0\ne0$. If $p/q\in\mathbb{Q}$, written in lowest terms with $p,q\in\mathbb{Z}$, $q>0$, and $\gcd(|p|,q)=1$, is a root of $f$, then $p\mid a_0$ and $q\mid a_n$. If $a_0=0$, remove powers of $x$ first.`,
          ],
          proof: [
            String.raw`Divide out the content of $f$ to make it primitive without changing its roots (this removes only an integer factor, so the divisibility conclusions below are unaffected). The primitive polynomial $g(x)=qx-p$ divides $f$ in $\mathbb{Q}[x]$. If $\deg f=1$, then $f$ and $g$ are primitive linear polynomials, so $f=\pm g$ and the claims are immediate. Otherwise write $f=gh$ with $h\in\mathbb{Q}[x]$ nonzero. By the strengthened Gauss lemma, $f=\pm GH$ for primitive $G,H\in\mathbb{Z}[x]$ with $\deg G=\deg g$, $\deg H=\deg h$, and $G=\pm g$ because $g$ itself is primitive with integer coefficients; absorbing the sign into $H$, we have $f=gH_0$ for some $H_0\in\mathbb{Z}[x]$ with $\deg H_0=\deg h$. Comparing leading coefficients in $f=gH_0$ gives $q\mid a_n$, and comparing constant terms gives $p\mid a_0$.`,
          ],
        },
        {
          kind: 'theorem',
          title: "Eisenstein's criterion",
          body: [
            String.raw`Let $f(x)=a_nx^n+\cdots+a_0\in\mathbb{Z}[x]$ with $n\ge 1$. Suppose there is a prime $p$ such that $p\nmid a_n$, $p\mid a_i$ for every $0\le i<n$, and $p^2\nmid a_0$. Then $f$ is irreducible over $\mathbb{Q}$.`,
          ],
          proof: [
            String.raw`Dividing $f$ by its content does not change irreducibility over $\mathbb{Q}$, so assume $f$ is primitive. Suppose $f=gh$ with $g,h\in\mathbb{Q}[x]$ of positive degree; by Gauss's lemma take $g,h\in\mathbb{Z}[x]$. Reducing modulo $p$ gives $\overline{g}\,\overline{h}=\overline{a_n}x^n$ in $\mathbb{F}_p[x]$, since all lower coefficients of $f$ vanish modulo $p$. Both reductions are nonzero because $p\nmid a_n$. In the domain $\mathbb{F}_p[x]$, a product equal to a nonzero scalar times $x^n$ forces each factor to be a nonzero scalar times a power of $x$. Both factors have positive degree, so $p$ divides the constant terms of both $g$ and $h$, hence $p^2\mid g(0)h(0)=a_0$, contradicting $p^2\nmid a_0$.`,
          ],
        },
        {
          kind: 'example',
          title: String.raw`Rational roots and Eisenstein over $\mathbb{Q}$`,
          body: [
            String.raw`Show that $x^3-3x+1$ is irreducible over $\mathbb{Q}$, that $x^4+3x+3$ and $x^3-2$ are irreducible over $\mathbb{Q}$ by Eisenstein's criterion, and discuss $x^2+4$ and $x^2-2$.`,
          ],
          solution: [
            String.raw`For $x^3-3x+1$, the rational root theorem leaves only $\pm1$. Since $f(1)=-1$ and $f(-1)=3$, there is no rational root; a reducible cubic would have a linear factor and hence a rational root, so it is irreducible.`,
            String.raw`For $x^4+3x+3$, Eisenstein at $p=3$ applies: $3\nmid1$, the lower coefficients $0,0,3,3$ are divisible by $3$, and $9\nmid3$. For $x^3-2$, Eisenstein at $p=2$ applies since $2\mid0,0,-2$ and $4\nmid-2$. Both are irreducible over $\mathbb{Q}$.`,
            String.raw`For $x^2+4$, Eisenstein at $p=2$ fails since $4$ is divisible by $4$, yet $x^2+4$ has no rational root ($\pm1,\pm2,\pm4$ all fail), so it is irreducible over $\mathbb{Q}$ and $\mathbb{R}$. Meanwhile $x^2-2$ is irreducible over $\mathbb{Q}$ but factors over $\mathbb{R}$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Irreducibility over finite fields',
          body: [
            String.raw`Test $f(x)=x^3+x+1$ over $\mathbb{F}_2$, $g(x)=x^2+x+1$ over $\mathbb{F}_3$, and $h(x)=x^2+1$ over both $\mathbb{F}_2$ and $\mathbb{F}_3$.`,
          ],
          solution: [
            String.raw`Over $\mathbb{F}_2$, $f(0)=1$ and $f(1)=1+1+1=1$, so $f$ has no root; since $\deg f=3$, it is irreducible.`,
            String.raw`Over $\mathbb{F}_3$, $g(1)=3=0$, so $g$ is reducible; indeed $g(x)=(x-1)^2=x^2+x+1$ in $\mathbb{F}_3[x]$.`,
            String.raw`For $h(x)=x^2+1$ over $\mathbb{F}_3$, $h(0)=1$, $h(1)=2$, and $h(2)=5=2$, so $h$ has no root and is irreducible. Over $\mathbb{F}_2$, $h(1)=0$ and $h(x)=(x+1)^2=x^2+1$, so $h$ is reducible.`,
          ],
        },
      ],
    },
    {
      id: 'complex-roots-vieta-and-interpolation',
      heading: 'Complex Roots, Vieta Formulas and Interpolation',
      blocks: [
        {
          kind: 'theorem',
          title: 'Fundamental theorem of algebra',
          body: [
            String.raw`Every nonconstant polynomial $f\in\mathbb{C}[x]$ has a root in $\mathbb{C}$. Equivalently, if $\deg f=n\ge 1$, then
$$
f(x)=c(x-z_1)(x-z_2)\cdots(x-z_n)
$$
for some $c\in\mathbb{C}^\times$ and $z_1,\dots,z_n\in\mathbb{C}$, counted with multiplicity. Consequently a degree $n$ polynomial has exactly $n$ [[real-and-complex-numbers|complex roots]] counted with multiplicity.`,
          ],
          proof: [
            String.raw`This analytic theorem is not proved here; once one root exists, the factor theorem extracts a linear factor and induction gives the full factorization.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For real polynomials, nonreal roots occur in conjugate pairs, since conjugating $f(\alpha)=0$ gives $f(\overline{\alpha})=0$. Hence every irreducible real polynomial has degree $1$ or $2$.`,
        },
        {
          kind: 'theorem',
          title: "Vieta's formulas",
          body: [
            String.raw`Let $f(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_0$ with $a_n\ne 0$, and let $r_1,\dots,r_n$ be its roots in a splitting field, counted with multiplicity. For each $k=1,\dots,n$, the sum $e_k$ of all products of $k$ distinct roots satisfies
$$
e_k=(-1)^k\frac{a_{n-k}}{a_n}.
$$
In particular, for a monic cubic $x^3+bx^2+cx+d$ with roots $r_1,r_2,r_3$,
$$
r_1+r_2+r_3=-b,\qquad r_1r_2+r_1r_3+r_2r_3=c,\qquad r_1r_2r_3=-d.
$$`,
          ],
          proof: [
            String.raw`Expanding $a_n\prod_{i=1}^n(x-r_i)$ by choosing $x$ from $n-k$ factors and $-r_i$ from $k$ factors gives coefficient $a_n(-1)^ke_k$ at $x^{n-k}$. Comparing with $a_{n-k}$ yields $a_{n-k}=a_n(-1)^ke_k$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Using Vieta formulas',
          body: [
            String.raw`Let $\alpha,\beta,\gamma\in\mathbb{C}$ be the roots of $f(x)=x^3-2x^2+3x-4$. Compute $\alpha+\beta+\gamma$, $\alpha\beta+\alpha\gamma+\beta\gamma$, $\alpha\beta\gamma$, and $1/\alpha+1/\beta+1/\gamma$, and then compute $\alpha^2+\beta^2+\gamma^2$.`,
          ],
          solution: [
            String.raw`Here $a_3=1$, $a_2=-2$, $a_1=3$, and $a_0=-4$. Vieta's formulas give
$$
\alpha+\beta+\gamma=2,\qquad
\alpha\beta+\alpha\gamma+\beta\gamma=3,\qquad
\alpha\beta\gamma=4.
$$
In particular none of the roots is zero, and
$$
\frac1\alpha+\frac1\beta+\frac1\gamma
=\frac{\alpha\beta+\alpha\gamma+\beta\gamma}{\alpha\beta\gamma}
=\frac34.
$$`,
            String.raw`Using the identity
$$
(\alpha+\beta+\gamma)^2
=\alpha^2+\beta^2+\gamma^2+2(\alpha\beta+\alpha\gamma+\beta\gamma),
$$
we obtain $\alpha^2+\beta^2+\gamma^2=2^2-2\cdot3=4-6=-2$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Interpolation reverses evaluation. Given $n$ points $(x_i,y_i)$ with distinct $x_i$, there is a unique polynomial of degree at most $n-1$ with $p(x_i)=y_i$, namely
$$
p(x)=\sum_{i=1}^n y_iL_i(x),
\qquad
L_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}.
$$
Each $L_i$ equals $1$ at $x_i$ and $0$ at the other $x_j$; uniqueness follows because a nonzero difference would have $n$ distinct roots but degree at most $n-1$.`,
        },
        {
          kind: 'example',
          title: 'Lagrange interpolation',
          body: [
            String.raw`Find the polynomial of degree at most $2$ whose graph passes through $(0,2)$, $(1,3)$, and $(2,6)$.`,
          ],
          solution: [
            String.raw`The Lagrange [[basis|basis]] polynomials are
$$
L_0(x)=\frac{(x-1)(x-2)}{(0-1)(0-2)}=\frac{(x-1)(x-2)}2,
\qquad
L_1(x)=\frac{x(x-2)}{(1-0)(1-2)}=-x(x-2),
$$
and $L_2(x)=\frac{x(x-1)}{(2-0)(2-1)}=\frac{x(x-1)}2$. Therefore
$$
\begin{aligned}
p(x)&=2L_0(x)+3L_1(x)+6L_2(x)\\
&=(x^2-3x+2)+(-3x^2+6x)+(3x^2-3x)\\
&=x^2+2.
\end{aligned}
$$
Checking gives $p(0)=2$, $p(1)=3$, and $p(2)=6$, as required.`,
          ],
        },
      ],
    },
    {
      id: 'common-pitfalls-and-checklist',
      heading: 'Common Pitfalls and a Practical Checklist',
      blocks: [
        {
          kind: 'remark',
          title: 'Frequent errors',
          body: [
            String.raw`Quick computations often blur the following distinctions.`,
          ],
        },
        {
          kind: 'list',
          items: [
            String.raw`The zero polynomial has degree $-\infty$, while a nonzero constant has degree $0$.`,
            String.raw`Nonzero constants are units, not irreducibles; factorization ignores units and treats associates as the same factor.`,
            String.raw`Absence of roots guarantees irreducibility only in degrees $2$ and $3$, not in higher degrees such as $x^4+x^2+1$.`,
            String.raw`Eisenstein's criterion is sufficient but not necessary: $x^2+4$ is irreducible over $\mathbb{Q}$ although it fails for every prime.`,
            String.raw`Over a finite field a nonzero polynomial can vanish everywhere; compare coefficients to test formal equality.`,
            String.raw`If $p$ does not divide the leading coefficient and the reduction modulo $p$ is irreducible over $\mathbb{F}_p$, then the polynomial is irreducible over $\mathbb{Q}$; a factorization modulo $p$ does not prove reducibility over $\mathbb{Q}$ ($x^3-2$ is irreducible yet factors modulo $5$ as $(x-3)(x^2+3x+4)$).`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`To test a polynomial over $\mathbb{Q}$, clear denominators, try the rational root theorem, apply the degree $2$ or $3$ criterion, try Eisenstein's criterion, and look for a prime whose reduction is irreducible. Over a finite field, test all elements in degrees $2$ and $3$; in higher degrees divide by irreducibles of smaller degree.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Divide $f(x)=x^4-3x^2+2x-5$ by $g(x)=x^2+2x-1$ over $\mathbb{Q}$, and write $f=qg+r$ with $r=0$ or $\deg r<\deg g$.`,
      answer: String.raw`First $x^2g=x^4+2x^3-x^2$, leaving $-2x^3-2x^2+2x-5$. Next $-2xg=-2x^3-4x^2+2x$, leaving $2x^2-5$. Finally $2g=2x^2+4x-2$, leaving $-4x-3$. Hence
$$
f(x)=(x^2+2x-1)(x^2-2x+2)+(-4x-3),
$$
so $q(x)=x^2-2x+2$ and $r(x)=-4x-3$. Checking, $(x^2+2x-1)(x^2-2x+2)=x^4-3x^2+6x-2$, and subtracting $4x+3$ gives $x^4-3x^2+2x-5$.`,
    },
    {
      prompt: String.raw`Use the remainder theorem to find the remainder when $p(x)=2x^4-x^3+3x-5$ is divided by $x+2$. Then factor $f(x)=x^3-3x^2-4x+12$ completely over $\mathbb{Q}$ and state the multiplicity of each root.`,
      hint: String.raw`The remainder on division by $x+2$ is $p(-2)$; for the factorization, test small integer divisors of $12$.`,
      answer: String.raw`By the remainder theorem, the remainder on division by $x+2=x-(-2)$ is
$$
p(-2)=2(-2)^4-(-2)^3+3(-2)-5=32+8-6-5=29.
$$
For $f$, $f(2)=8-12-8+12=0$, so $x-2$ divides $f$. Division gives
$$
f(x)=(x-2)(x^2-x-6)=(x-2)(x-3)(x+2),
$$
so the roots are $2$, $3$, and $-2$, each of multiplicity $1$.`,
    },
    {
      prompt: String.raw`Find $\gcd(a,b)$ and polynomials $u,v\in\mathbb{Q}[x]$ such that $\gcd(a,b)=ua+vb$ for $a(x)=x^4+2x^3+2x^2+x$ and $b(x)=x^3+x^2+x+1$.`,
      answer: String.raw`Euclidean division gives
$$
a=(x+1)b-(x+1),\qquad
b=(x^2+1)(x+1)+0.
$$
The remainder $-(x+1)$ is a nonzero scalar multiple of the monic polynomial $x+1$, which divides $b$; hence $\gcd(a,b)=x+1$. Back-substituting from the first identity,
$$
x+1=(x+1)b-a.
$$
Hence $u(x)=-1$ and $v(x)=x+1$. Checking: $(x+1)(x^3+x^2+x+1)-(x^4+2x^3+2x^2+x)=(x^4+2x^3+2x^2+2x+1)-(x^4+2x^3+2x^2+x)=x+1$.`,
    },
    {
      prompt: String.raw`Factor $f(x)=2x^3+x^2-13x+6$ completely over $\mathbb{Q}$ using the rational root theorem, and prove that $h(x)=x^3-2x+2$ is irreducible over $\mathbb{Q}$.`,
      hint: String.raw`For $f$, rational roots must be of the form $p/q$ with $p\mid 6$ and $q\mid 2$.`,
      answer: String.raw`For $f$, rational root candidates are $\pm1,\pm2,\pm3,\pm6,\pm1/2,\pm3/2$. Since $f(2)=16+4-26+6=0$, $x-2$ is a factor. Synthetic division gives $2x^2+5x-3=(2x-1)(x+3)$, hence
$$
f(x)=(x-2)(2x-1)(x+3),
$$
with roots $2$, $1/2$, and $-3$.
For $h$, the candidates $\pm1,\pm2$ give $h(1)=1$, $h(-1)=3$, $h(2)=6$, and $h(-2)=-2$. No rational root exists, so the cubic has no linear factor and is irreducible over $\mathbb{Q}$.`,
    },
    {
      prompt: String.raw`Test irreducibility and factor where possible: (a) $x^3+3x+3$ over $\mathbb{Q}$; (b) $x^3+x^2+1$ over $\mathbb{F}_2$; (c) $x^2+x+2$ over $\mathbb{F}_3$; (d) $x^3+x$ over $\mathbb{F}_2$.`,
      answer: String.raw`(a) Eisenstein at $p=3$ applies: $3\nmid1$, the coefficients $0,3,3$ are divisible by $3$, and $9\nmid3$; hence $x^3+3x+3$ is irreducible over $\mathbb{Q}$.
(b) Over $\mathbb{F}_2$, $f(0)=1$ and $f(1)=1+1+1=1$; no root exists, and the degree is $3$, so $x^3+x^2+1$ is irreducible.
(c) Over $\mathbb{F}_3$, $g(0)=2$, $g(1)=4=1$, and $g(2)=8=2$; no root exists, and the degree is $2$, so $x^2+x+2$ is irreducible.
(d) Over $\mathbb{F}_2$, $x^3+x=x(x^2+1)=x(x+1)^2$, so it is reducible, with roots $0$ and $1$.`,
    },
    {
      prompt: String.raw`Let $p$ be a prime. (a) Prove that in $\mathbb{F}_p[x]$,
$$
x^p-x=\prod_{a\in\mathbb{F}_p}(x-a).
$$
(b) Explain why this shows that $x^p$ and $x$ induce the same function on $\mathbb{F}_p$ although they are different formal polynomials. (c) Does this contradict the theorem that a nonzero polynomial of degree $n$ has at most $n$ roots in a field? Explain.`,
      hint: String.raw`For a nonzero $a\in\mathbb{F}_p$, the multiplicative group $\mathbb{F}_p^\times$ has order $p-1$.`,
      answer: String.raw`(a) Fermat's little theorem gives $a^p=a$ for all $a\in\mathbb{F}_p$ (for $a\ne0$ use Lagrange's theorem on $\mathbb{F}_p^\times$). Thus each $a$ is a root of $x^p-x$, so each $x-a$ divides it. These factors are pairwise coprime, hence their product $q(x)=\prod_{a\in\mathbb{F}_p}(x-a)$ divides $x^p-x$; both are monic of degree $p$, so $x^p-x=q(x)$.
(b) Since $a^p=a$ on $\mathbb{F}_p$, $x^p$ and $x$ induce the same function, but their coefficients at $x^p$ and $x$ differ, so they are distinct formally; $x^p-x$ is nonzero yet vanishes everywhere.
(c) No contradiction: $x^p-x$ has degree $p$ and exactly $p$ distinct roots, attaining the degree-$p$ bound because the field has only $p$ elements.`,
    },
  ],
  takeaways: [
    String.raw`A polynomial over a field is a formal coefficient list; degree and leading coefficient govern arithmetic, while evaluation can lose information over finite fields.`,
    String.raw`The division algorithm gives a unique quotient and remainder with $\deg r<\deg g$ and yields the remainder and factor theorems; the Euclidean algorithm computes gcds and Bézout's identity writes a gcd as a polynomial combination.`,
    String.raw`Over a field every nonzero nonunit factors uniquely into a constant times monic irreducibles, and degree $2$ or $3$ polynomials are irreducible exactly when they have no root.`,
    String.raw`Irreducibility depends on the [[fields-and-finite-fields|field]]: the rational root theorem and Eisenstein's criterion test candidates over $\mathbb{Q}$, while finite-field tests use the degree $2$ or $3$ criterion or explicit division.`,
    String.raw`Over $\mathbb{C}$ every polynomial splits into linear factors, [[polynomials§complex-roots-vieta-and-interpolation|Vieta]]'s formulas relate coefficients to roots, and Lagrange interpolation reconstructs a polynomial from distinct points.`,
  ],
};
