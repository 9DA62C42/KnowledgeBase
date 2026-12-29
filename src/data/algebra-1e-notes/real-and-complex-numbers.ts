// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const realAndComplexNumbers: Note = {
  slug: 'real-and-complex-numbers',
  order: 1,
  stage: 1,
  title: 'Real and Complex Numbers',
  summary: String.raw`Build the number systems that serve as scalar fields for linear algebra, from rational and real numbers to complex numbers in Cartesian and polar form, with conjugates, moduli, De Moivre's theorem, roots of unity and the Fundamental Theorem of Algebra.`,
  keywords: [
    'complex numbers',
    'imaginary unit',
    'complex conjugate',
    'modulus',
    'complex plane',
    'polar form',
    'argument',
    'de moivre theorem',
    'euler formula',
    'roots of unity',
    'nth roots',
    'triangle inequality',
    'fundamental theorem of algebra',
    'scalar field',
  ],
  prerequisites: [],
  seeAlso: ['fields-and-finite-fields', 'polynomials', 'diagonalization-and-minimal-polynomial'],
  sections: [
    {
      id: 'number-systems-as-scalar-fields',
      heading: 'Number Systems as Scalar Fields',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Linear algebra scales vectors by numbers, so the allowed scalars must support addition, multiplication and division by nonzero elements. Each familiar number system repairs a failure of the previous one while keeping earlier arithmetic.`,
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`$\mathbb{N}$ (natural numbers) supports addition and multiplication, but $2 - 5$ and $1/2$ fall outside it.`,
            String.raw`$\mathbb{Z}$ (integers) makes subtraction work, but $2x = 1$ has no integer solution.`,
            String.raw`$\mathbb{Q}$ (rationals) adds fractions $p/q$ with $q \ne 0$, so nonzero integers are invertible, but $x^2 = 2$ has no rational solution.`,
            String.raw`$\mathbb{R}$ (reals) completes $\mathbb{Q}$, so $\sqrt{2}$ exists, but $x^2 + 1 = 0$ has no real solution.`,
            String.raw`$\mathbb{C}$ (complex numbers) adjoins $i$ with $i^2 = -1$, so $x^2 + 1 = 0$ has a solution.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The missing $\sqrt{2}$ is an algebraic obstruction: if $(p/q)^2 = 2$ with coprime integers $p, q$, then $p^2 = 2q^2$ forces $p$ even, say $p = 2r$, so $4r^2 = 2q^2$ and $q^2 = 2r^2$ forces $q$ even, a contradiction. The sets $\mathbb{Q}$, $\mathbb{R}$ and $\mathbb{C}$ are fields: addition, multiplication and division by nonzero elements are always possible. Their formal axioms appear later; here we use the familiar laws freely while developing $\mathbb{C}$, the scalar field used whenever real scalars do not suffice.`,
        },
      ],
    },
    {
      id: 'complex-numbers-and-arithmetic',
      heading: 'Complex Numbers and Cartesian Arithmetic',
      blocks: [
        {
          kind: 'definition',
          title: 'Complex number',
          body: [
            String.raw`A complex number is an expression
$$
z = a + bi,
$$
where $a,b \in \mathbb{R}$ and $i$ is a symbol with $i^2 = -1$. The real number $a$ is the real part $\operatorname{Re}(z)$ and $b$ is the imaginary part $\operatorname{Im}(z)$; note that $\operatorname{Im}(z)$ is real and can be negative. The set of all complex numbers is denoted $\mathbb{C}$.`,
            String.raw`Two complex numbers are equal exactly when both parts agree:
$$
a + bi = c + di \iff a = c \text{ and } b = d.
$$
Real numbers occur as $a = a + 0i$, and numbers $bi$ with $a = 0$ are purely imaginary. The additive identity is $0 = 0 + 0i$ and the multiplicative identity is $1 = 1 + 0i$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Addition and subtraction act componentwise:
$$
(a+bi) \pm (c+di) = (a \pm c) + (b \pm d)i.
$$
Multiplication expands and replaces $i^2$ by $-1$:
$$
(a+bi)(c+di) = ac + adi + bci + bd\,i^2 = (ac - bd) + (ad + bc)i.
$$
These operations are commutative and associative, multiplication distributes over addition, and $0, 1$ behave as expected.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`Division multiplies numerator and denominator by the conjugate of the denominator:
$$
\frac{a+bi}{c+di} = \frac{(a+bi)(c-di)}{(c+di)(c-di)} = \frac{(ac+bd) + (bc-ad)i}{c^2+d^2}, \qquad c^2+d^2 \ne 0.
$$
For $c + di \ne 0$, the denominator $c^2 + d^2$ is a positive real number, so the quotient is again in standard form $A + Bi$.`,
        },
        {
          kind: 'example',
          title: 'Arithmetic and division in Cartesian form',
          body: [
            String.raw`Let $z = 4 + 3i$ and $w = 2 - 5i$. Compute $z + w$, $z - w$, $zw$ and $z/w$, and check the quotient by multiplying back.`,
          ],
          solution: [
            String.raw`Add and subtract componentwise:
$$
z + w = 6 - 2i, \qquad z - w = 2 + 8i.
$$
For the product,
$$
zw = (4+3i)(2-5i) = 8 - 20i + 6i - 15i^2 = 8 - 14i + 15 = 23 - 14i.
$$
For the quotient, multiply numerator and denominator by $2 + 5i$:
$$
\frac{z}{w} = \frac{(4+3i)(2+5i)}{(2-5i)(2+5i)} = \frac{8 + 20i + 6i + 15i^2}{4 + 25} = \frac{-7 + 26i}{29}.
$$
Check: $(2-5i)(-7+26i)/29 = (-14 + 52i + 35i - 130i^2)/29 = (116 + 87i)/29 = 4 + 3i$.`,
          ],
        },
      ],
    },
    {
      id: 'conjugates-moduli-and-inequalities',
      heading: 'Conjugates, Moduli and the Triangle Inequality',
      blocks: [
        {
          kind: 'definition',
          title: 'Complex conjugate and modulus',
          body: [
            String.raw`For $z = a + bi$ with $a,b \in \mathbb{R}$, the complex conjugate is $\bar z = a - bi$ and the modulus is
$$
|z| = \sqrt{a^2 + b^2}.
$$
Geometrically $\bar z$ reflects $z$ across the real axis, while $|z|$ is the distance from $z$ to the origin. Direct expansion gives
$$
z\bar z = (a+bi)(a-bi) = a^2 + b^2 = |z|^2.
$$
Thus $|z| = 0$ exactly when $z = 0$, and for $z \ne 0$ we have $z^{-1} = \bar z/|z|^2$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Conjugate and modulus laws',
          body: [
            String.raw`For all $z,w \in \mathbb{C}$ (with $w \ne 0$ where a quotient appears):
$$
\overline{z+w} = \bar z + \bar w, \qquad \overline{zw} = \bar z\,\bar w, \qquad \overline{\bar z} = z, \qquad \overline{z/w} = \bar z/\bar w,
$$
$$
z + \bar z = 2\operatorname{Re}(z), \qquad z - \bar z = 2i\operatorname{Im}(z), \qquad z\bar z = |z|^2,
$$
$$
|zw| = |z|\,|w|, \qquad \left|\frac{z}{w}\right| = \frac{|z|}{|w|}, \qquad |\bar z| = |z|.
$$
Moreover,
$$
|z+w| \le |z| + |w| \qquad \text{and} \qquad \bigl||z| - |w|\bigr| \le |z+w|.
$$
The first is the triangle inequality and the second is its reverse form.`,
          ],
          proof: [
            String.raw`Write $z = a+bi$ and $w = c+di$ with real parts $a,c$ and imaginary parts $b,d$. Then
$$
\overline{z+w} = (a+c) - (b+d)i = \bar z + \bar w, \qquad \bar z\,\bar w = (a-bi)(c-di) = (ac-bd) - (ad+bc)i = \overline{zw}.
$$
Also $\overline{\bar z} = z$, $z\bar z = a^2 + b^2 = |z|^2$, $z + \bar z = 2a$ and $z - \bar z = 2bi$. For products,
$$
|zw|^2 = (zw)\overline{(zw)} = zw\,\bar z\,\bar w = (z\bar z)(w\bar w) = |z|^2|w|^2,
$$
so taking nonnegative square roots gives $|zw| = |z||w|$. Similarly $|z/w|^2 = |z|^2/|w|^2$ gives $|z/w| = |z|/|w|$, and $|\bar z|^2 = a^2 + b^2 = |z|^2$. For the quotient conjugate, $u = z/w$ satisfies $uw = z$, so $\bar u\,\bar w = \bar z$ and $\bar u = \bar z/\bar w$.`,
            String.raw`For the triangle inequality, expand
$$
|z+w|^2 = (z+w)(\bar z + \bar w) = |z|^2 + |w|^2 + z\bar w + \bar z w = |z|^2 + |w|^2 + 2\operatorname{Re}(z\bar w).
$$
Since $\operatorname{Re}(z\bar w) \le |z\bar w| = |z||w|$,
$$
|z+w|^2 \le |z|^2 + 2|z||w| + |w|^2 = (|z| + |w|)^2,
$$
and taking square roots gives $|z+w| \le |z| + |w|$. Applying this to $z = (z+w) + (-w)$ gives $|z| \le |z+w| + |w|$, so $|z+w| \ge |z| - |w|$. Swapping $z$ and $w$ gives $|z+w| \ge |w| - |z|$, hence $|z+w| \ge \bigl||z|-|w|\bigr|$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'A frequent algebraic slip',
          body: [
            String.raw`The modulus does not add: $|z+w|^2 = |z|^2 + |w|^2 + 2\operatorname{Re}(z\bar w)$, so $|z+w|^2 \ne |z|^2 + |w|^2$ in general. Also $z^2$ need not equal $|z|^2$: for $z = i$, $z^2 = -1$ while $|z|^2 = 1$.`,
          ],
        },
      ],
    },
    {
      id: 'complex-plane-geometry',
      heading: 'The Complex Plane',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`Identify $z = a + bi$ with the point $(a,b)$ in the plane: the horizontal axis is the real axis and the vertical axis is the imaginary axis. Then $|z|$ is the length of the position vector of $(a,b)$, and $|z-w|$ is the Euclidean distance between $z$ and $w$. Conjugation reflects across the real axis, so $\bar z = z$ exactly when $z$ is real. Addition agrees with vector addition, so $z+w$ is the fourth vertex of the parallelogram with vertices $0, z, w, z+w$. Multiplication by $i$ sends $(a,b)$ to $(-b,a)$, a counterclockwise rotation by $90^\circ$; more generally multiplication by $w = c+di$ sends $(x,y)$ to $(cx-dy, dx+cy)$, a rotation combined with scaling by $|w|$. In particular $|z - w_0| = r$ is the circle of centre $w_0$ and radius $r$, and $|z-a| = |z-b|$ is the perpendicular bisector of the segment from $a$ to $b$.`,
        },
        {
          kind: 'example',
          title: 'A circle in the complex plane',
          body: [
            String.raw`Describe $S = \{z \in \mathbb{C} : |z - (1 + 2i)| = 3\}$ and find the largest and smallest values of $|z|$ on $S$, with the points where they occur.`,
          ],
          solution: [
            String.raw`The condition says the distance from $z$ to $w_0 = 1 + 2i$ equals $3$, so $S$ is the circle with centre $(1,2)$ and radius $3$, namely $(x-1)^2 + (y-2)^2 = 9$ for $z = x+yi$. Also $|w_0| = \sqrt{1^2 + 2^2} = \sqrt{5}$. By the triangle inequality, for $z \in S$,
$$
|z| = |w_0 + (z - w_0)| \le |w_0| + |z - w_0| = \sqrt{5} + 3,
$$
with equality when $z - w_0$ is a nonnegative multiple of $w_0$, that is, at $z_{\max} = w_0(1 + 3/\sqrt{5})$. This is the point of the circle farthest from the origin.`,
            String.raw`By the reverse triangle inequality,
$$
|z| = |w_0 + (z - w_0)| \ge \bigl||w_0| - |z - w_0|\bigr| = |\sqrt{5} - 3| = 3 - \sqrt{5},
$$
because $3 > \sqrt{5}$. Equality occurs when $z - w_0$ points opposite to $w_0$ with length $3$, that is, at $z_{\min} = w_0(1 - 3/\sqrt{5})$. Since $\sqrt{5} < 3$, the origin lies inside the disk bounded by the circle, so the closest point of the circle is opposite the centre and has modulus $3 - \sqrt{5}$. Thus the maximum modulus is $3 + \sqrt{5}$ and the minimum is $3 - \sqrt{5}$.`,
          ],
        },
      ],
    },
    {
      id: 'polar-form-and-eulers-formula',
      heading: 'Polar Form and Euler\'s Formula',
      blocks: [
        {
          kind: 'definition',
          title: 'Polar form and argument',
          body: [
            String.raw`Let $z = a + bi \ne 0$ and set $r = |z| > 0$. Any real angle $\theta$ satisfying $a = r\cos\theta$ and $b = r\sin\theta$ gives the polar form
$$
z = r(\cos\theta + i\sin\theta).
$$
Such an angle $\theta$ is an argument of $z$. Arguments are not unique: $\theta + 2\pi k$ is also an argument for every integer $k$. The principal argument $\operatorname{Arg}(z)$ is the unique argument in $(-\pi, \pi]$. For example, $\operatorname{Arg}(1+i) = \pi/4$, $\operatorname{Arg}(2i) = \pi/2$, $\operatorname{Arg}(-1) = \pi$ and $\operatorname{Arg}(-\sqrt{3}-i) = -5\pi/6$. The argument of $0$ is undefined.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For nonzero $z = r(\cos\theta + i\sin\theta)$ and $w = s(\cos\varphi + i\sin\varphi)$, expanding and using the angle addition formulas gives
$$
zw = rs\bigl(\cos(\theta+\varphi) + i\sin(\theta+\varphi)\bigr), \qquad \frac{z}{w} = \frac{r}{s}\bigl(\cos(\theta-\varphi) + i\sin(\theta-\varphi)\bigr).
$$
Moduli multiply or divide while arguments add or subtract, modulo $2\pi$. Euler's formula introduces the notation
$$
e^{i\theta} = \cos\theta + i\sin\theta,
$$
so that $z = re^{i\theta}$, the angle addition identity becomes $e^{i\theta}e^{i\varphi} = e^{i(\theta+\varphi)}$, and $|e^{i\theta}| = 1$ places $e^{i\theta}$ on the unit circle. The special value $\theta = \pi$ gives Euler's identity $e^{i\pi} + 1 = 0$.`,
        },
        {
          kind: 'theorem',
          title: "De Moivre's theorem",
          body: [
            String.raw`Let $z = r(\cos\theta + i\sin\theta)$ with $r > 0$ and $\theta \in \mathbb{R}$. For every integer $n$,
$$
z^n = r^n\bigl(\cos(n\theta) + i\sin(n\theta)\bigr).
$$
In exponential notation, $(re^{i\theta})^n = r^n e^{in\theta}$.`,
          ],
          proof: [
            String.raw`For $n = 0$, $z^0 = 1$ and $r^0(\cos 0 + i\sin 0) = 1$; for $n = 1$ the formula is the polar form of $z$. Suppose the formula holds for some $n \ge 1$. Then
$$
z^{n+1} = z^n z = r^n\bigl(\cos(n\theta) + i\sin(n\theta)\bigr)\, r\bigl(\cos\theta + i\sin\theta\bigr).
$$
By the polar multiplication rule, moduli multiply to $r^{n+1}$ and arguments add, so
$$
z^{n+1} = r^{n+1}\bigl(\cos((n+1)\theta) + i\sin((n+1)\theta)\bigr).
$$
This proves the formula for every $n \ge 0$ by induction. For negative exponents, first note
$$
z^{-1} = \frac{\bar z}{|z|^2} = \frac{1}{r}\bigl(\cos(-\theta) + i\sin(-\theta)\bigr).
$$
Applying the positive case to $z^{-1}$ gives
$$
z^{-n} = (z^{-1})^n = r^{-n}\bigl(\cos(-n\theta) + i\sin(-n\theta)\bigr) = r^{-n}\bigl(\cos(n\theta) - i\sin(n\theta)\bigr),
$$
so the formula holds for all integers $n$.`,
          ],
        },
        {
          kind: 'remark',
          title: 'What about fractional powers?',
          body: [
            String.raw`De Moivre's theorem is single-valued for integer exponents. For a rational exponent $m/n$ in lowest terms with $n > 0$, the expression is multi-valued: the $n$ numbers $r^{m/n}e^{im(\theta+2\pi k)/n}$ for $k = 0,\dots,n-1$ all have $n$-th power $z^m$. Writing $z^{1/n}$ without choosing a branch is ambiguous and must be treated as a set of roots.`,
          ],
        },
        {
          kind: 'example',
          title: 'Multiplication, division and powers in polar form',
          body: [
            String.raw`Let $z = 2(\cos(\pi/6) + i\sin(\pi/6))$ and $w = 4(\cos(2\pi/3) + i\sin(2\pi/3))$. Compute $zw$, $z/w$ and $z^6$ in standard form.`,
          ],
          solution: [
            String.raw`Multiply moduli and add arguments:
$$
zw = 8\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right) = 8\left(-\frac{\sqrt{3}}{2} + \frac{i}{2}\right) = -4\sqrt{3} + 4i.
$$
Divide moduli and subtract arguments:
$$
\frac{z}{w} = \frac{1}{2}\left(\cos\left(-\frac{\pi}{2}\right) + i\sin\left(-\frac{\pi}{2}\right)\right) = -\frac{i}{2}.
$$
Raise the modulus to the sixth power and multiply the argument by $6$:
$$
z^6 = 2^6\left(\cos\pi + i\sin\pi\right) = -64.
$$
As a check, $z = \sqrt{3}+i$ and $w = -2+2\sqrt{3}i$, and $(\sqrt{3}+i)(-2+2\sqrt{3}i) = -2\sqrt{3}+6i-2i-2\sqrt{3} = -4\sqrt{3}+4i$.`,
          ],
        },
      ],
    },
    {
      id: 'roots-of-complex-numbers',
      heading: 'Roots of Complex Numbers and Roots of Unity',
      blocks: [
        {
          kind: 'definition',
          title: 'n-th roots and roots of unity',
          body: [
            String.raw`For $z \in \mathbb{C}$ and an integer $n \ge 1$, an $n$-th root of $z$ is a complex number $\zeta$ with $\zeta^n = z$. The $n$-th roots of unity are the $n$-th roots of $1$, that is, the solutions of $\zeta^n = 1$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'n-th roots of a complex number',
          body: [
            String.raw`Let $z = r(\cos\theta + i\sin\theta)$ with $r > 0$ and let $n \ge 1$. Then $z$ has exactly $n$ distinct $n$-th roots:
$$
\zeta_k = r^{1/n}\left(\cos\frac{\theta + 2\pi k}{n} + i\sin\frac{\theta + 2\pi k}{n}\right), \qquad k = 0, 1, \dots, n-1,
$$
where $r^{1/n}$ is the positive real $n$-th root of $r$. In exponential form $\zeta_k = r^{1/n}e^{i(\theta+2\pi k)/n}$. These roots are the vertices of a regular $n$-gon centred at the origin with radius $r^{1/n}$.`,
          ],
          proof: [
            String.raw`By De Moivre's theorem, each $\zeta_k$ has modulus $r$ after taking the $n$-th power and argument $\theta + 2\pi k$, so $\zeta_k^n = r(\cos\theta + i\sin\theta) = z$. For $0 \le j < k \le n-1$, the arguments of $\zeta_j$ and $\zeta_k$ differ by $2\pi(k-j)/n$, which lies strictly between $0$ and $2\pi$; hence the $\zeta_k$ are $n$ distinct points on the circle of radius $r^{1/n}$.`,
            String.raw`Conversely, let $\zeta = \rho(\cos\varphi + i\sin\varphi)$ satisfy $\zeta^n = z$. Then $\rho^n(\cos(n\varphi)+i\sin(n\varphi)) = r(\cos\theta+i\sin\theta)$, so $\rho^n = r$ and $\rho = r^{1/n}$ as both are positive, and $n\varphi = \theta + 2\pi m$ for some integer $m$. Thus $\varphi = (\theta + 2\pi m)/n$. Writing $m = qn + k$ with $0 \le k \le n-1$ changes $\varphi$ by $2\pi q$, leaving $\zeta$ unchanged, so $\zeta = \zeta_k$. There are no other roots.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`For $z = 1$ with $\theta = 0$, the theorem gives the $n$-th roots of unity $\omega_k = e^{2\pi i k/n}$ for $k = 0,\dots,n-1$. For $n = 2$ they are $\pm 1$; for $n = 3$ they are $1$, $\omega = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$ and $\omega^2 = \bar\omega = -\frac{1}{2} - \frac{\sqrt{3}}{2}i$. Since $\omega^3 = 1$ and $\omega \ne 1$, $(\omega - 1)(\omega^2 + \omega + 1) = 0$, so $1 + \omega + \omega^2 = 0$.`,
        },
        {
          kind: 'theorem',
          title: 'Existence of square roots',
          body: [
            String.raw`Every complex number $w$ has a square root in $\mathbb{C}$. For $w = r(\cos\theta + i\sin\theta) \ne 0$, the two square roots are
$$
\pm\sqrt{r}\left(\cos\frac{\theta}{2} + i\sin\frac{\theta}{2}\right).
$$
Equivalently, for $w = u + vi \ne 0$, writing $a^2 = (|w|+u)/2$ and $b^2 = (|w|-u)/2$ with the sign of $2ab$ matching $v$ gives $(a+bi)^2 = w$.`,
          ],
          proof: [
            String.raw`For $w = 0$, $\zeta = 0$ works. For $w \ne 0$, let $\zeta = \sqrt{r}(\cos(\theta/2)+i\sin(\theta/2))$; De Moivre's theorem gives $\zeta^2 = r(\cos\theta+i\sin\theta) = w$, and $(-\zeta)^2 = w$ too. If $\xi^2 = w = \zeta^2$, then $(\xi-\zeta)(\xi+\zeta) = 0$ in the field $\mathbb{C}$, so $\xi = \pm\zeta$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Solving a cubic over the complex numbers',
          body: [
            String.raw`Solve $z^3 = -8i$ in $\mathbb{C}$, write the roots in standard form, and factor $z^3 + 8i$.`,
          ],
          solution: [
            String.raw`Here $-8i$ has modulus $8$ and argument $-\pi/2$. The cube roots are
$$
\zeta_k = 2\left(\cos\frac{-\pi/2 + 2\pi k}{3} + i\sin\frac{-\pi/2 + 2\pi k}{3}\right), \qquad k = 0,1,2.
$$
For $k = 0$ the angle is $-\pi/6$, giving $\zeta_0 = \sqrt{3} - i$. For $k = 1$ the angle is $\pi/2$, giving $\zeta_1 = 2i$. For $k = 2$ the angle is $7\pi/6$, giving $\zeta_2 = -\sqrt{3} - i$.`,
            String.raw`Check: $(\sqrt{3}-i)^2 = 2 - 2\sqrt{3}i$, so
$$
(\sqrt{3}-i)^3 = (2-2\sqrt{3}i)(\sqrt{3}-i) = 2\sqrt{3} - 2i - 6i + 2\sqrt{3}i^2 = -8i,
$$
and $(2i)^3 = 8i^3 = -8i$; $-\sqrt{3}-i$ is checked similarly. Therefore
$$
z^3 + 8i = (z - \sqrt{3} + i)(z - 2i)(z + \sqrt{3} + i).
$$
The roots are $2i$ times the three cube roots of unity: $2i$, $2i\omega = -\sqrt{3}-i$ and $2i\omega^2 = \sqrt{3}-i$.`,
          ],
        },
        {
          kind: 'example',
          title: 'Finding square roots algebraically',
          body: [
            String.raw`Find all complex numbers $z$ with $z^2 = 3 + 4i$.`,
          ],
          solution: [
            String.raw`Write $z = a + bi$ with real $a, b$. Then
$$
a^2 - b^2 = 3, \qquad 2ab = 4, \qquad a^2 + b^2 = |3+4i| = 5.
$$
Adding and subtracting the first and third equations gives $a^2 = 4$ and $b^2 = 1$, so $a = \pm 2$ and $b = \pm 1$. Since $2ab = 4 > 0$, $a$ and $b$ have the same sign, so
$$
z = 2 + i \qquad \text{or} \qquad z = -2 - i.
$$
Indeed $(2+i)^2 = 4 + 4i + i^2 = 3 + 4i$, and $(-2-i)^2 = (2+i)^2$.`,
          ],
        },
      ],
    },
    {
      id: 'fields-and-factorization',
      heading: 'The Field of Complex Numbers and Factorization',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`With these operations $\mathbb{C}$ satisfies all field axioms: it is an abelian group under addition, the nonzero elements form an abelian group under multiplication, and multiplication distributes over addition. Every nonzero $z$ has inverse $z^{-1} = \bar z/|z|^2$. The subsets $\mathbb{Q}$ and $\mathbb{R}$ are fields too, while $\mathbb{Z}$ fails because most integers have no integer reciprocal. Unlike $\mathbb{R}$, $\mathbb{C}$ cannot be ordered compatibly with arithmetic: in an ordered field squares are nonnegative and $1 > 0$, but $i^2 = -1 < 0$.`,
        },
        {
          kind: 'theorem',
          title: 'Fundamental Theorem of Algebra (statement)',
          body: [
            String.raw`Every nonconstant polynomial
$$
p(z) = a_n z^n + a_{n-1}z^{n-1} + \cdots + a_1 z + a_0, \qquad a_n \ne 0, \ n \ge 1,
$$
with complex coefficients has a root $\zeta \in \mathbb{C}$, so $p(\zeta) = 0$. Equivalently, $p$ factors into linear factors over $\mathbb{C}$:
$$
p(z) = a_n (z - \zeta_1)(z - \zeta_2)\cdots(z - \zeta_n),
$$
for complex numbers $\zeta_1,\dots,\zeta_n$, counted with multiplicity.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`A proof of the Fundamental Theorem of Algebra uses analysis or topology and is not given here; polynomial theory later in the course builds on it. Once one root $\zeta_1$ is known, division by $z - \zeta_1$ produces a polynomial of degree $n-1$, and repeating gives the full factorization. Hence a degree $n$ polynomial has $n$ roots counted with multiplicity and at most $n$ distinct roots unless it is the zero polynomial.`,
        },
        {
          kind: 'remark',
          title: 'Real polynomials and conjugate pairs',
          body: [
            String.raw`If $p$ has real coefficients and $\zeta$ is a root, then $\bar\zeta$ is a root, because conjugation fixes the coefficients and respects sums and products: $p(\bar\zeta) = \overline{p(\zeta)} = 0$. Thus nonreal roots of real polynomials occur in conjugate pairs, and real polynomials factor into linear and irreducible quadratic factors, while over $\mathbb{C}$ those quadratics split. For example, $x^2 + 1 = (x - i)(x + i)$. This is why $\mathbb{C}$ is convenient for [[diagonalization-and-minimal-polynomial|eigenvalue]] computations later: complex characteristic polynomials always split completely.`,
          ],
        },
      ],
    },
    {
      id: 'common-pitfalls-and-summary',
      heading: 'Common Pitfalls and Summary',
      blocks: [
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`Confusing $z^2$ with $|z|^2$: for $z = 1+i$, $z^2 = 2i$ while $|z|^2 = 2$.`,
            String.raw`Using $i^2 = 1$ instead of $i^2 = -1$; the powers of $i$ cycle $i, -1, -i, 1$.`,
            String.raw`Forgetting that $\operatorname{Im}(z)$ is real: if $z = 2 - 3i$, then $\operatorname{Im}(z) = -3$, not $-3i$.`,
            String.raw`Adding arguments without reducing modulo $2\pi$; principal arguments lie in $(-\pi,\pi]$, so sums may need adjustment.`,
            String.raw`Treating fractional powers as single-valued: $\zeta^n = z$ has $n$ solutions when $z \ne 0$.`,
            String.raw`Assuming $|z+w| = |z|+|w|$; equality holds only when one of $z,w$ is a nonnegative real multiple of the other.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`In Cartesian form $z = a + bi$, addition is componentwise and multiplication uses $i^2 = -1$. In polar form $z = re^{i\theta}$, multiplication multiplies lengths and adds angles, so De Moivre's theorem computes powers and the $n$-th roots theorem describes all solutions of $\zeta^n = z$ as a regular polygon. The triangle inequality controls size, and the Fundamental Theorem of Algebra guarantees that every nonconstant complex polynomial has a root.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Let $z = 2 - 3i$ and $w = 4 + 5i$. Compute $z + w$, $zw$ and $z/w$ in standard form.`,
      hint: String.raw`For the quotient, multiply numerator and denominator by $\bar w = 4 - 5i$.`,
      answer: String.raw`Componentwise addition gives $z + w = 6 + 2i$. For the product,
$$
zw = (2-3i)(4+5i) = 8 + 10i - 12i - 15i^2 = 23 - 2i.
$$
For the quotient,
$$
\frac{z}{w} = \frac{(2-3i)(4-5i)}{(4+5i)(4-5i)} = \frac{8 - 10i - 12i + 15i^2}{16+25} = \frac{-7 - 22i}{41} = -\frac{7}{41} - \frac{22}{41}i.
$$
Check: $(4+5i)(-7-22i)/41 = (-28-88i-35i+110)/41 = (82-123i)/41 = 2-3i$.`,
    },
    {
      prompt: String.raw`Write $z = -1 + \sqrt{3}\,i$ in polar form using its principal argument, and compute $z^6$ and the polar form of $\bar z$.`,
      answer: String.raw`Here $|z| = \sqrt{1+3} = 2$. Since $(-1,\sqrt{3})$ lies in the second quadrant with $\cos\theta = -1/2$ and $\sin\theta = \sqrt{3}/2$, the principal argument is $2\pi/3$, so
$$
z = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = 2e^{2\pi i/3}.
$$
De Moivre's theorem gives
$$
z^6 = 2^6\left(\cos 4\pi + i\sin 4\pi\right) = 64.
$$
Conjugation reflects across the real axis, so $\bar z = 2e^{-2\pi i/3} = -1 - \sqrt{3}i$.`,
    },
    {
      prompt: String.raw`Find all complex numbers $z$ with $z^2 = 5 - 12i$.`,
      hint: String.raw`Write $z = a + bi$ and use $a^2 + b^2 = |5 - 12i|$.`,
      answer: String.raw`Write $z = a+bi$ with real $a,b$. Then
$$
a^2 - b^2 = 5, \qquad 2ab = -12, \qquad a^2 + b^2 = |5-12i| = \sqrt{25+144} = 13.
$$
Adding and subtracting gives $a^2 = 9$ and $b^2 = 4$, so $a = \pm 3$ and $b = \pm 2$. Since $2ab = -12 < 0$, the signs are opposite:
$$
z = 3 - 2i \qquad \text{or} \qquad z = -3 + 2i.
$$
Check: $(3-2i)^2 = 9 - 12i + 4i^2 = 5 - 12i$.`,
    },
    {
      prompt: String.raw`Solve $z^4 = -4$ in $\mathbb{C}$ and write the roots in standard form.`,
      answer: String.raw`The number $-4$ has modulus $4$ and argument $\pi$, so the fourth roots are
$$
\zeta_k = \sqrt{2}\left(\cos\left(\frac{\pi}{4} + \frac{k\pi}{2}\right) + i\sin\left(\frac{\pi}{4} + \frac{k\pi}{2}\right)\right), \qquad k = 0,1,2,3.
$$
Evaluating gives $\zeta_0 = 1+i$, $\zeta_1 = -1+i$, $\zeta_2 = -1-i$ and $\zeta_3 = 1-i$. Check: $(1+i)^2 = 2i$, so $(1+i)^4 = -4$; multiplying a root by $i$ preserves the equation since $i^4 = 1$.`,
    },
    {
      prompt: String.raw`Let $\omega = e^{2\pi i/3} = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$. Show that $1 + \omega + \omega^2 = 0$ and $\omega^2 = \bar\omega$, then simplify $(1+\omega)^4$.`,
      answer: String.raw`Since $\omega^3 = 1$ and $\omega \ne 1$, the factorization $\omega^3 - 1 = (\omega - 1)(\omega^2 + \omega + 1)$ gives $1 + \omega + \omega^2 = 0$. Also
$$
\omega^2 = \frac{1}{4} - \frac{\sqrt{3}}{2}i + \frac{3}{4}i^2 = -\frac{1}{2} - \frac{\sqrt{3}}{2}i = \bar\omega.
$$
From $1 + \omega = -\omega^2$,
$$
(1+\omega)^4 = (-\omega^2)^4 = \omega^8 = \omega^2 = -\frac{1}{2} - \frac{\sqrt{3}}{2}i.
$$
Check: $1+\omega = e^{i\pi/3}$, so $(1+\omega)^4 = e^{4\pi i/3} = -\frac{1}{2} - \frac{\sqrt{3}}{2}i$.`,
    },
    {
      prompt: String.raw`Prove that $\bigl||z| - |w|\bigr| \le |z - w|$ for all $z,w \in \mathbb{C}$. Then find the minimum of $|z + 2 - i|$ over all $z$ with $|z| = 3$, and give a point where it is attained.`,
      hint: String.raw`Apply the triangle inequality to $z = (z-w) + w$; for the second part write $z + 2 - i = z - (-2 + i)$.`,
      answer: String.raw`From $|z| = |(z-w)+w| \le |z-w| + |w|$ we get $|z| - |w| \le |z-w|$. Swapping $z$ and $w$ gives $|w| - |z| \le |z-w|$; combining yields $\bigl||z|-|w|\bigr| \le |z-w|$.

Let $w_0 = -2 + i$, so $|w_0| = \sqrt{5}$ and $|z + 2 - i| = |z - w_0| \ge \bigl||z| - |w_0|\bigr| = 3 - \sqrt{5}$. Equality holds when $z$ is a positive multiple of $w_0$ with $|z| = 3$, namely
$$
z = \frac{3}{\sqrt{5}}(-2+i) = -\frac{6}{\sqrt{5}} + \frac{3}{\sqrt{5}}i.
$$
Then $z - w_0 = (3/\sqrt{5} - 1)(-2+i)$, whose modulus is $(3/\sqrt{5}-1)\sqrt{5} = 3 - \sqrt{5}$. Thus the minimum is $3-\sqrt{5}$, attained at this $z$.`,
    },
  ],
  takeaways: [
    String.raw`Complex numbers extend $\mathbb{R}$ by adjoining $i$ with $i^2 = -1$; multiplication is $(a+bi)(c+di) = (ac-bd) + (ad+bc)i$.`,
    String.raw`The conjugate satisfies $\overline{zw} = \bar z\,\bar w$ and $z\bar z = |z|^2$, giving $z^{-1} = \bar z/|z|^2$ and the modulus laws $|zw| = |z||w|$, $|z/w| = |z|/|w|$ and $|z+w| \le |z|+|w|$.`,
    String.raw`In [[#polar-form-and-eulers-formula|polar form]] $z = re^{i\theta}$, multiplication multiplies moduli and adds arguments, so De Moivre's theorem gives $(re^{i\theta})^n = r^n e^{in\theta}$ for all integers $n$.`,
    String.raw`Every nonzero complex number has exactly $n$ distinct $n$-th roots on a circle of radius $r^{1/n}$, and every complex number has a square root.`,
    String.raw`$\mathbb{C}$ is a [[fields-and-finite-fields|field]], and every nonconstant complex [[polynomials|polynomial]] splits into linear factors by the Fundamental Theorem of Algebra.`,
  ],
};
