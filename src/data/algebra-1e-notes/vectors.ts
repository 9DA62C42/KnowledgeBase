// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Note } from './types.ts';

export const vectors: Note = {
  slug: 'vectors',
  order: 3,
  stage: 1,
  title: 'Vectors',
  summary: String.raw`Study vectors in the plane and in space, their geometric operations, dot and cross products, lines and planes, and coordinate vectors over an arbitrary field. Connect linear combinations and spans to lines, planes and all of space, and prepare for general vector spaces.`,
  keywords: [
    'vector',
    'position vector',
    'magnitude',
    'unit vector',
    'dot product',
    'orthogonality',
    'angle between vectors',
    'cross product',
    'parametric line',
    'skew lines',
    'plane equation',
    'normal vector',
    'distance to plane',
    'linear combination',
    'span',
    'standard basis',
  ],
  prerequisites: ['fields-and-finite-fields'],
  seeAlso: ['matrices', 'vector-spaces-and-subspaces', 'span-and-generating-systems'],
  sections: [
    {
      id: 'geometric-vectors',
      heading: 'Vectors in the Plane and in Space',
      blocks: [
        {
          kind: 'definition',
          title: 'Vectors in R^2 and R^3',
          body: [
            String.raw`A vector in $\mathbb{R}^2$ is an ordered pair $\mathbf{u} = (u_1, u_2)$ of real numbers, and a vector in $\mathbb{R}^3$ is an ordered triple $\mathbf{u} = (u_1, u_2, u_3)$ of real numbers. The numbers are called components. Two vectors in $\mathbb{R}^n$ are equal exactly when corresponding components agree. The zero vector is $\mathbf{0} = (0,\dots,0)$.`,
            String.raw`Geometrically a vector is an arrow with a length and direction; arrows differing only by a translation represent the same vector. The position vector of $A = (a_1, a_2, a_3)$ is the arrow from the origin, and the displacement from $A$ to $B = (b_1,b_2,b_3)$ is
$$
\overrightarrow{AB} = B - A = (b_1 - a_1,\, b_2 - a_2,\, b_3 - a_3).
$$
The magnitude (or norm) of $\mathbf{u}$ is
$$
|\mathbf{u}| = \sqrt{u_1^2 + u_2^2 + u_3^2},
$$
with the evident two-coordinate version in $\mathbb{R}^2$. If $\mathbf{u} \ne \mathbf{0}$, its unit vector is $\mathbf{u}/|\mathbf{u}|$, of length $1$ in the same direction. The zero vector has magnitude $0$ and no defined direction.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Addition and scalar multiplication are componentwise:
$$
\mathbf{u} + \mathbf{v} = (u_1+v_1,\, u_2+v_2,\, u_3+v_3), \qquad c\mathbf{u} = (cu_1,\, cu_2,\, cu_3), \qquad c \in \mathbb{R}.
$$
Geometrically, $\mathbf{u}+\mathbf{v}$ is the diagonal of the parallelogram with sides $\mathbf{u},\mathbf{v}$ (parallelogram law) and the third side of the triangle with consecutive sides $\mathbf{u},\mathbf{v}$ (triangle law). Multiplication by $c > 0$ stretches the arrow without changing direction, while $c < 0$ reverses it; in particular $\mathbf{u} - \mathbf{v} = \mathbf{u} + (-\mathbf{v})$. These operations satisfy the usual commutative, associative and distributive laws, inherited componentwise from $\mathbb{R}$.`,
        },
        {
          kind: 'example',
          title: 'Vector arithmetic in R^3',
          body: [
            String.raw`Let $\mathbf{u} = (2,-3,6)$ and $\mathbf{v} = (1,2,2)$. Compute $2\mathbf{u} - 3\mathbf{v}$, $|\mathbf{u}|$, $|\mathbf{v}|$, the unit vector in the direction of $\mathbf{u}$, and the vector of length $14$ pointing opposite to $\mathbf{u}$.`,
          ],
          solution: [
            String.raw`Componentwise,
$$
2\mathbf{u} - 3\mathbf{v} = (4,-6,12) - (3,6,6) = (1,-12,6).
$$
The magnitudes are
$$
|\mathbf{u}| = \sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7, \qquad |\mathbf{v}| = \sqrt{1^2 + 2^2 + 2^2} = \sqrt{9} = 3.
$$
The unit vector in the direction of $\mathbf{u}$ is
$$
\frac{\mathbf{u}}{|\mathbf{u}|} = \left(\frac{2}{7}, -\frac{3}{7}, \frac{6}{7}\right),
$$
which has length $\sqrt{4/49 + 9/49 + 36/49} = 1$. A vector of length $14$ opposite to $\mathbf{u}$ is
$$
-14\,\frac{\mathbf{u}}{7} = -2\mathbf{u} = (-4, 6, -12),
$$
since $|-2\mathbf{u}| = 2|\mathbf{u}| = 14$.`,
          ],
        },
      ],
    },
    {
      id: 'dot-product-and-angles',
      heading: 'The Dot Product and Angles',
      blocks: [
        {
          kind: 'definition',
          title: 'Dot product and orthogonality',
          body: [
            String.raw`The dot product of $\mathbf{u} = (u_1,u_2,u_3)$ and $\mathbf{v} = (v_1,v_2,v_3)$ in $\mathbb{R}^3$ is the real number
$$
\mathbf{u} \cdot \mathbf{v} = u_1 v_1 + u_2 v_2 + u_3 v_3,
$$
and in $\mathbb{R}^2$ the sum has two terms. Two vectors are orthogonal (perpendicular) if $\mathbf{u} \cdot \mathbf{v} = 0$; the zero vector is orthogonal to every vector. Notice that $\mathbf{u} \cdot \mathbf{u} = |\mathbf{u}|^2$, and that the dot product is symmetric and bilinear:
$$
\mathbf{u} \cdot \mathbf{v} = \mathbf{v} \cdot \mathbf{u}, \qquad \mathbf{u} \cdot (\mathbf{v} + \mathbf{w}) = \mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w}, \qquad \mathbf{u} \cdot (c\mathbf{v}) = c(\mathbf{u}\cdot\mathbf{v}).
$$`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Dot product, angle and Cauchy-Schwarz',
          body: [
            String.raw`Let $\mathbf{u},\mathbf{v} \in \mathbb{R}^2$ or $\mathbb{R}^3$ be nonzero, and let $\theta \in [0,\pi]$ be the angle between them. Then
$$
\mathbf{u} \cdot \mathbf{v} = |\mathbf{u}|\,|\mathbf{v}|\cos\theta.
$$
Consequently $|\mathbf{u}\cdot\mathbf{v}| \le |\mathbf{u}|\,|\mathbf{v}|$ (the Cauchy-Schwarz inequality), and $\mathbf{u}\cdot\mathbf{v} = 0$ if and only if $\theta = \pi/2$, that is, if and only if $\mathbf{u}$ and $\mathbf{v}$ are orthogonal.`,
          ],
          proof: [
            String.raw`Consider the triangle with sides $\mathbf{u}$, $\mathbf{v}$ and $\mathbf{u}-\mathbf{v}$. The law of cosines gives
$$
|\mathbf{u}-\mathbf{v}|^2 = |\mathbf{u}|^2 + |\mathbf{v}|^2 - 2|\mathbf{u}|\,|\mathbf{v}|\cos\theta.
$$
On the other hand, expanding the left side using the dot product gives
$$
|\mathbf{u}-\mathbf{v}|^2 = (\mathbf{u}-\mathbf{v})\cdot(\mathbf{u}-\mathbf{v}) = |\mathbf{u}|^2 - 2\,\mathbf{u}\cdot\mathbf{v} + |\mathbf{v}|^2.
$$
Comparing the two expressions gives $-2\,\mathbf{u}\cdot\mathbf{v} = -2|\mathbf{u}||\mathbf{v}|\cos\theta$, hence $\mathbf{u}\cdot\mathbf{v} = |\mathbf{u}||\mathbf{v}|\cos\theta$.

Since $|\cos\theta| \le 1$, taking absolute values yields $|\mathbf{u}\cdot\mathbf{v}| \le |\mathbf{u}|\,|\mathbf{v}|$. Finally, $|\mathbf{u}|$ and $|\mathbf{v}|$ are positive, so $\mathbf{u}\cdot\mathbf{v} = 0$ exactly when $\cos\theta = 0$, which on $[0,\pi]$ means $\theta = \pi/2$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The theorem lets us compute the angle from the formula $\cos\theta = \frac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{u}||\mathbf{v}|}$. It also produces the projection of $\mathbf{v}$ onto a nonzero vector $\mathbf{u}$:
$$
\operatorname{proj}_{\mathbf{u}}\mathbf{v} = \frac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{u}\cdot\mathbf{u}}\,\mathbf{u}.
$$
The difference $\mathbf{v} - \operatorname{proj}_{\mathbf{u}}\mathbf{v}$ is orthogonal to $\mathbf{u}$, because
$$
\mathbf{u}\cdot\left(\mathbf{v} - \frac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{u}\cdot\mathbf{u}}\mathbf{u}\right) = \mathbf{u}\cdot\mathbf{v} - \frac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{u}|^2}|\mathbf{u}|^2 = 0.
$$
Thus $\mathbf{v}$ splits into a part parallel to $\mathbf{u}$ and a part orthogonal to $\mathbf{u}$.`,
        },
        {
          kind: 'example',
          title: 'Angle and orthogonal decomposition',
          body: [
            String.raw`For $\mathbf{u} = (1,1,0)$ and $\mathbf{v} = (1,0,1)$, find the angle between them and decompose $\mathbf{v}$ into a part parallel to $\mathbf{u}$ and a part orthogonal to $\mathbf{u}$.`,
          ],
          solution: [
            String.raw`Compute
$$
\mathbf{u}\cdot\mathbf{v} = 1\cdot 1 + 1\cdot 0 + 0\cdot 1 = 1, \qquad |\mathbf{u}| = \sqrt{2}, \qquad |\mathbf{v}| = \sqrt{2}.
$$
Hence
$$
\cos\theta = \frac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{u}||\mathbf{v}|} = \frac{1}{\sqrt{2}\sqrt{2}} = \frac{1}{2},
$$
so $\theta = \pi/3$, or $60^\circ$. The projection of $\mathbf{v}$ onto $\mathbf{u}$ is
$$
\operatorname{proj}_{\mathbf{u}}\mathbf{v} = \frac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{u}\cdot\mathbf{u}}\mathbf{u} = \frac{1}{2}(1,1,0) = \left(\frac{1}{2}, \frac{1}{2}, 0\right).
$$
The orthogonal part is
$$
\mathbf{v} - \operatorname{proj}_{\mathbf{u}}\mathbf{v} = (1,0,1) - \left(\frac{1}{2},\frac{1}{2},0\right) = \left(\frac{1}{2}, -\frac{1}{2}, 1\right).
$$
Check: $\mathbf{u}\cdot(1/2,-1/2,1) = 1/2 - 1/2 + 0 = 0$, and the two parts add to $\mathbf{v}$.`,
          ],
        },
      ],
    },
    {
      id: 'cross-product',
      heading: 'The Cross Product',
      blocks: [
        {
          kind: 'definition',
          title: 'Cross product in R^3',
          body: [
            String.raw`The cross product of $\mathbf{u} = (u_1,u_2,u_3)$ and $\mathbf{v} = (v_1,v_2,v_3)$ in $\mathbb{R}^3$ is the vector
$$
\mathbf{u} \times \mathbf{v} = \bigl(u_2 v_3 - u_3 v_2,\; u_3 v_1 - u_1 v_3,\; u_1 v_2 - u_2 v_1\bigr).
$$
It can be remembered by expanding the formal [[determinant|determinant]]
$$
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\
u_1 & u_2 & u_3 \\
v_1 & v_2 & v_3
\end{vmatrix}
$$
along the first row, where $\mathbf{i} = (1,0,0)$, $\mathbf{j} = (0,1,0)$ and $\mathbf{k} = (0,0,1)$. The cross product is defined only for vectors in $\mathbb{R}^3$.`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Basic properties of the cross product',
          body: [
            String.raw`Let $\mathbf{u},\mathbf{v},\mathbf{w} \in \mathbb{R}^3$ and $c \in \mathbb{R}$. Then:
$$
\begin{aligned}
&\text{(a)}\ \mathbf{u} \times \mathbf{v} \text{ is orthogonal to both } \mathbf{u} \text{ and } \mathbf{v},\\
&\text{(b)}\ \mathbf{v} \times \mathbf{u} = -(\mathbf{u} \times \mathbf{v}) \text{ and } \mathbf{u} \times \mathbf{u} = \mathbf{0},\\
&\text{(c)}\ \text{for nonzero } \mathbf{u},\mathbf{v},\ |\mathbf{u} \times \mathbf{v}| = |\mathbf{u}|\,|\mathbf{v}|\sin\theta, \text{ the area of the parallelogram spanned by } \mathbf{u},\mathbf{v}\\
&\text{(d)}\ \text{for nonzero } \mathbf{u},\mathbf{v}, \text{ we have } \mathbf{u}\times\mathbf{v} = \mathbf{0} \text{ if and only if } \mathbf{u},\mathbf{v} \text{ are parallel},\\
&\text{(e)}\ \text{cross product is bilinear: it distributes over addition and commutes with scalars.}
\end{aligned}
$$`,
          ],
          proof: [
            String.raw`Write $\mathbf{u} = (u_1,u_2,u_3)$ and $\mathbf{v} = (v_1,v_2,v_3)$. For (a), expand the dot product:
$$
\mathbf{u}\cdot(\mathbf{u}\times\mathbf{v}) = u_1(u_2v_3 - u_3v_2) + u_2(u_3v_1 - u_1v_3) + u_3(u_1v_2 - u_2v_1) = 0,
$$
because the six terms cancel in pairs, such as $u_1u_2v_3 - u_2u_1v_3 = 0$. The same expansion with $\mathbf{v}$ in place of $\mathbf{u}$ gives $\mathbf{v}\cdot(\mathbf{u}\times\mathbf{v}) = 0$. For (b), swapping $\mathbf{u}$ and $\mathbf{v}$ changes the sign of each component, and $\mathbf{u}\times\mathbf{u} = \mathbf{0}$ follows by setting $\mathbf{v} = \mathbf{u}$.`,
            String.raw`For (c), if either vector is zero then $|\mathbf{u}\times\mathbf{v}|$ and the parallelogram area are both $0$; assume now that $\mathbf{u}$ and $\mathbf{v}$ are nonzero, so the angle $\theta$ between them is defined. Expanding the squared norm and collecting terms gives the Lagrange identity
$$
|\mathbf{u}\times\mathbf{v}|^2 = |\mathbf{u}|^2|\mathbf{v}|^2 - (\mathbf{u}\cdot\mathbf{v})^2.
$$
(Each side is a sum of six terms, which match pairwise.) By the dot product theorem, $\mathbf{u}\cdot\mathbf{v} = |\mathbf{u}||\mathbf{v}|\cos\theta$, so
$$
|\mathbf{u}\times\mathbf{v}|^2 = |\mathbf{u}|^2|\mathbf{v}|^2(1 - \cos^2\theta) = |\mathbf{u}|^2|\mathbf{v}|^2\sin^2\theta.
$$
Since $0 \le \theta \le \pi$, $\sin\theta \ge 0$, and taking square roots gives $|\mathbf{u}\times\mathbf{v}| = |\mathbf{u}||\mathbf{v}|\sin\theta$, the base $|\mathbf{u}|$ times the height $|\mathbf{v}|\sin\theta$ of the parallelogram.`,
            String.raw`For (d), if $\mathbf{u}$ and $\mathbf{v}$ are nonzero, then (c) shows $\mathbf{u}\times\mathbf{v} = \mathbf{0}$ exactly when $\sin\theta = 0$, that is, $\theta = 0$ or $\theta = \pi$, which means the vectors are parallel. Part (e) follows directly by expanding components and using the distributive and associative laws of $\mathbb{R}$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`The direction of $\mathbf{u}\times\mathbf{v}$ follows the right-hand rule: curling the right-hand fingers from $\mathbf{u}$ toward $\mathbf{v}$ through the smaller angle, the thumb points along $\mathbf{u}\times\mathbf{v}$. The scalar triple product $\mathbf{w}\cdot(\mathbf{u}\times\mathbf{v})$ equals, up to sign, the volume of the parallelepiped with edges $\mathbf{u},\mathbf{v},\mathbf{w}$, and is zero exactly when the three vectors are coplanar.`,
        },
        {
          kind: 'example',
          title: 'Cross product and area',
          body: [
            String.raw`Let $\mathbf{u} = (2,-1,3)$ and $\mathbf{v} = (1,4,-2)$. Compute $\mathbf{u}\times\mathbf{v}$, verify that it is orthogonal to both vectors, and find the area of the parallelogram and of the triangle spanned by $\mathbf{u}$ and $\mathbf{v}$.`,
          ],
          solution: [
            String.raw`Using the component formula,
$$
\mathbf{u}\times\mathbf{v} = \bigl((-1)(-2) - (3)(4),\; (3)(1) - (2)(-2),\; (2)(4) - (-1)(1)\bigr) = (-10, 7, 9).
$$
Check orthogonality:
$$
\mathbf{u}\cdot(-10,7,9) = 2(-10) + (-1)(7) + 3(9) = -20 - 7 + 27 = 0,
$$
$$
\mathbf{v}\cdot(-10,7,9) = 1(-10) + 4(7) + (-2)(9) = -10 + 28 - 18 = 0.
$$
The area of the parallelogram is
$$
|\mathbf{u}\times\mathbf{v}| = \sqrt{(-10)^2 + 7^2 + 9^2} = \sqrt{100 + 49 + 81} = \sqrt{230},
$$
and the triangle spanned by $\mathbf{u}$ and $\mathbf{v}$ has half that area, $\frac{\sqrt{230}}{2}$.`,
          ],
        },
      ],
    },
    {
      id: 'lines-in-space',
      heading: 'Lines in the Plane and in Space',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A line in $\mathbb{R}^2$ or $\mathbb{R}^3$ is determined by a point $\mathbf{p}$ on it and a nonzero direction vector $\mathbf{d}$: the line consists of all points $\mathbf{x}$ with position vector
$$
\mathbf{x} = \mathbf{p} + t\mathbf{d}, \qquad t \in \mathbb{R}.
$$
This is the parametric vector equation of the line. In coordinates in $\mathbb{R}^3$ it reads $(x,y,z) = (p_1,p_2,p_3) + t(d_1,d_2,d_3)$, giving three parametric equations $x = p_1 + td_1$, $y = p_2 + td_2$, $z = p_3 + td_3$. The parameter $t$ is not unique in the sense that a line has many parametrizations: the base point can be any point on the line and the direction can be any nonzero scalar multiple of $\mathbf{d}$.`,
        },
        {
          kind: 'paragraph',
          text: String.raw`Two lines in $\mathbb{R}^2$ either are parallel (including coincident) or meet in exactly one point; there is no skew case in the plane. In $\mathbb{R}^3$ they may coincide, be parallel and distinct, intersect in one point, or be skew, meaning not parallel and not intersecting (hence not coplanar).`,
        },
        {
          kind: 'theorem',
          title: 'Classifying two lines in R^3',
          body: [
            String.raw`Let $L_1$ have equation $\mathbf{x} = \mathbf{p}_1 + s\mathbf{d}_1$ and $L_2$ have equation $\mathbf{x} = \mathbf{p}_2 + t\mathbf{d}_2$, with $\mathbf{d}_1,\mathbf{d}_2 \ne \mathbf{0}$.
$$
\begin{aligned}
&\text{(a)}\ \mathbf{d}_1 \times \mathbf{d}_2 = \mathbf{0} \iff L_1 \text{ and } L_2 \text{ are parallel};\\
&\text{(b)}\ \text{if parallel, they coincide} \iff \mathbf{p}_2 - \mathbf{p}_1 \text{ is a scalar multiple of } \mathbf{d}_1;\\
&\text{(c)}\ \text{if } \mathbf{d}_1 \times \mathbf{d}_2 \ne \mathbf{0}, \text{ they are coplanar} \iff (\mathbf{p}_2 - \mathbf{p}_1)\cdot(\mathbf{d}_1\times\mathbf{d}_2) = 0;\\
&\text{(d)}\ \text{if not parallel and coplanar, they intersect in exactly one point; if not coplanar, they are skew.}
\end{aligned}
$$`,
          ],
          proof: [
            String.raw`(a) By the cross product theorem, $\mathbf{d}_1\times\mathbf{d}_2 = \mathbf{0}$ exactly when the nonzero directions are parallel, which is the definition of parallel lines. For (b), parallel lines coincide exactly when $\mathbf{p}_2$ lies on $L_1$, meaning $\mathbf{p}_2 = \mathbf{p}_1 + s\mathbf{d}_1$ for some $s$, that is, $\mathbf{p}_2 - \mathbf{p}_1$ is a multiple of $\mathbf{d}_1$.`,
            String.raw`(c) Assume $\mathbf{d}_1\times\mathbf{d}_2 \ne \mathbf{0}$. Then $\mathbf{n} = \mathbf{d}_1\times\mathbf{d}_2$ is orthogonal to both directions. The line $L_1$ lies in $P_1 = \{\mathbf{x} : \mathbf{n}\cdot(\mathbf{x} - \mathbf{p}_1) = 0\}$ because $\mathbf{n}\cdot(\mathbf{p}_1 + s\mathbf{d}_1 - \mathbf{p}_1) = s\,\mathbf{n}\cdot\mathbf{d}_1 = 0$, and $L_2$ lies in the parallel plane $P_2 = \{\mathbf{x} : \mathbf{n}\cdot(\mathbf{x}-\mathbf{p}_2) = 0\}$. The lines are coplanar exactly when $P_1 = P_2$, that is, when $\mathbf{n}\cdot(\mathbf{p}_2 - \mathbf{p}_1) = 0$.`,
            String.raw`(d) Coplanar nonparallel lines lie in one plane and meet in exactly one point, found by solving $\mathbf{p}_1 + s\mathbf{d}_1 = \mathbf{p}_2 + t\mathbf{d}_2$. If the triple product is nonzero, the lines are not coplanar and, being nonparallel, cannot intersect, so they are skew.`,
          ],
        },
        {
          kind: 'example',
          title: 'Classifying two lines in R^3',
          body: [
            String.raw`Let $L_1: \mathbf{x} = (1,2,0) + s(1,-1,2)$ and $L_2: \mathbf{x} = (0,3,1) + t(2,1,-1)$. Decide whether they coincide, are parallel and distinct, intersect, or are skew.`,
          ],
          solution: [
            String.raw`The directions are $\mathbf{d}_1 = (1,-1,2)$ and $\mathbf{d}_2 = (2,1,-1)$. Their cross product is
$$
\mathbf{d}_1 \times \mathbf{d}_2 = \bigl((-1)(-1) - (2)(1),\; (2)(2) - (1)(-1),\; (1)(1) - (-1)(2)\bigr) = (-1, 5, 3) \ne \mathbf{0},
$$
so the lines are not parallel. With $\mathbf{p}_2 - \mathbf{p}_1 = (-1,1,1)$, the scalar triple product is
$$
(\mathbf{p}_2 - \mathbf{p}_1)\cdot(\mathbf{d}_1\times\mathbf{d}_2) = (-1)(-1) + (1)(5) + (1)(3) = 9 \ne 0.
$$
Hence the lines are not coplanar, so they are skew. Directly, $(1,2,0) + s(1,-1,2) = (0,3,1) + t(2,1,-1)$ gives
$$
1 + s = 2t, \qquad 2 - s = 3 + t, \qquad 2s = 1 - t.
$$
The third equation gives $t = 1 - 2s$, and the first then gives $s = 1/5$, $t = 3/5$. But the second would require $9/5 = 18/5$, a contradiction; no values of $s,t$ satisfy all three equations.`,
          ],
        },
      ],
    },
    {
      id: 'planes-in-space',
      heading: 'Planes in Space',
      blocks: [
        {
          kind: 'paragraph',
          text: String.raw`A plane in $\mathbb{R}^3$ is determined by a point $\mathbf{p}$ on it and a nonzero normal vector $\mathbf{n}$ perpendicular to the plane. The normal form of the plane is
$$
\mathbf{n}\cdot(\mathbf{x} - \mathbf{p}) = 0.
$$
Writing $\mathbf{n} = (a,b,c)$ and $\mathbf{x} = (x,y,z)$ this becomes $a(x-p_1) + b(y-p_2) + c(z-p_3) = 0$, or $ax + by + cz = d$ with $d = \mathbf{n}\cdot\mathbf{p}$. The plane has a parametric form as well:
$$
\mathbf{x} = \mathbf{p} + s\mathbf{u} + t\mathbf{v}, \qquad s,t \in \mathbb{R},
$$
where $\mathbf{u}$ and $\mathbf{v}$ are nonparallel direction vectors parallel to the plane. Given $\mathbf{u},\mathbf{v}$, one normal is $\mathbf{n} = \mathbf{u}\times\mathbf{v}$; given $\mathbf{n}$, two nonparallel vectors orthogonal to $\mathbf{n}$ provide parameters. The plane through three noncollinear points $A,B,C$ has direction vectors $\overrightarrow{AB}$ and $\overrightarrow{AC}$ and normal $\overrightarrow{AB}\times\overrightarrow{AC}$.`,
        },
        {
          kind: 'theorem',
          title: 'Distance from a point to a plane',
          body: [
            String.raw`Let $P = \{\mathbf{x}\in\mathbb{R}^3 : \mathbf{n}\cdot(\mathbf{x}-\mathbf{p}) = 0\}$ be a plane with $\mathbf{n} \ne \mathbf{0}$, and let $\mathbf{q} \in \mathbb{R}^3$. The distance from $\mathbf{q}$ to $P$ is
$$
\operatorname{dist}(\mathbf{q}, P) = \frac{|\mathbf{n}\cdot(\mathbf{q}-\mathbf{p})|}{|\mathbf{n}|}.
$$
The closest point of $P$ to $\mathbf{q}$ is
$$
\mathbf{q}' = \mathbf{q} - \frac{\mathbf{n}\cdot(\mathbf{q}-\mathbf{p})}{|\mathbf{n}|^2}\,\mathbf{n}.
$$`,
          ],
          proof: [
            String.raw`First check that $\mathbf{q}'$ lies in $P$:
$$
\mathbf{n}\cdot(\mathbf{q}'-\mathbf{p}) = \mathbf{n}\cdot(\mathbf{q}-\mathbf{p}) - \frac{\mathbf{n}\cdot(\mathbf{q}-\mathbf{p})}{|\mathbf{n}|^2}\,\mathbf{n}\cdot\mathbf{n} = 0.
$$
Now let $\mathbf{x}$ be any point of $P$. Then $\mathbf{q}-\mathbf{x} = (\mathbf{q}-\mathbf{q}') + (\mathbf{q}'-\mathbf{x})$. The vector $\mathbf{q}-\mathbf{q}' = \frac{\mathbf{n}\cdot(\mathbf{q}-\mathbf{p})}{|\mathbf{n}|^2}\mathbf{n}$ is parallel to $\mathbf{n}$, while
$$
(\mathbf{q}'-\mathbf{x})\cdot\mathbf{n} = \mathbf{n}\cdot(\mathbf{q}'-\mathbf{p}) - \mathbf{n}\cdot(\mathbf{x}-\mathbf{p}) = 0 - 0 = 0,
$$
so $\mathbf{q}'-\mathbf{x}$ is orthogonal to $\mathbf{n}$ and hence to $\mathbf{q}-\mathbf{q}'$. By the Pythagorean theorem,
$$
|\mathbf{q}-\mathbf{x}|^2 = |\mathbf{q}-\mathbf{q}'|^2 + |\mathbf{q}'-\mathbf{x}|^2 \ge |\mathbf{q}-\mathbf{q}'|^2,
$$
with equality exactly when $\mathbf{x} = \mathbf{q}'$. Therefore $\mathbf{q}'$ is the closest point of $P$ to $\mathbf{q}$, and the minimum distance is
$$
|\mathbf{q}-\mathbf{q}'| = \left|\frac{\mathbf{n}\cdot(\mathbf{q}-\mathbf{p})}{|\mathbf{n}|^2}\right| |\mathbf{n}| = \frac{|\mathbf{n}\cdot(\mathbf{q}-\mathbf{p})|}{|\mathbf{n}|}.
$$`,
          ],
        },
        {
          kind: 'example',
          title: 'Equation of a plane and distance',
          body: [
            String.raw`Find the normal equation and a parametric form of the plane through $A = (1,0,2)$, $B = (2,1,1)$ and $C = (0,2,3)$, and find the distance from $Q = (2,3,4)$ to this plane.`,
          ],
          solution: [
            String.raw`Two direction vectors are
$$
\overrightarrow{AB} = (1,1,-1), \qquad \overrightarrow{AC} = (-1,2,1).
$$
Their cross product is a normal vector:
$$
\mathbf{n} = \overrightarrow{AB}\times\overrightarrow{AC} = \bigl(1\cdot 1 - (-1)\cdot 2,\; (-1)(-1) - 1\cdot 1,\; 1\cdot 2 - 1\cdot(-1)\bigr) = (3, 0, 3),
$$
which we may replace by the simpler parallel vector $(1,0,1)$. The plane is therefore
$$
(1,0,1)\cdot\bigl((x,y,z) - (1,0,2)\bigr) = 0 \iff (x-1) + (z-2) = 0 \iff x + z = 3.
$$
Check: $A$ gives $1+2=3$, $B$ gives $2+1=3$, and $C$ gives $0+3=3$. A parametric form is
$$
\mathbf{x} = (1,0,2) + s(1,1,-1) + t(-1,2,1).
$$
The distance from $Q = (2,3,4)$ to the plane $x+z-3 = 0$ is
$$
\frac{|2 + 4 - 3|}{\sqrt{1^2 + 0^2 + 1^2}} = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}.
$$`,
          ],
        },
      ],
    },
    {
      id: 'vectors-over-arbitrary-fields',
      heading: 'Vectors over an Arbitrary Field',
      blocks: [
        {
          kind: 'definition',
          title: 'Coordinate space F^n',
          body: [
            String.raw`Let $\mathbb{F}$ be a field and $n \ge 1$ an integer. An element of $\mathbb{F}^n$ is an ordered $n$-tuple $\mathbf{x} = (x_1, x_2, \dots, x_n)$ with each $x_i \in \mathbb{F}$; such an element is called a vector over $\mathbb{F}$. Two vectors are equal exactly when all corresponding components agree. Addition and scalar multiplication are defined componentwise:
$$
(x_1,\dots,x_n) + (y_1,\dots,y_n) = (x_1+y_1,\dots,x_n+y_n), \qquad c(x_1,\dots,x_n) = (cx_1,\dots,cx_n),
$$
for $c \in \mathbb{F}$. The zero vector is $\mathbf{0} = (0,\dots,0)$. The standard basis vectors are
$$
\mathbf{e}_1 = (1,0,\dots,0), \quad \mathbf{e}_2 = (0,1,\dots,0), \quad \dots, \quad \mathbf{e}_n = (0,\dots,0,1).
$$`,
          ],
        },
        {
          kind: 'theorem',
          title: 'Arithmetic laws in F^n',
          body: [
            String.raw`Let $\mathbf{u},\mathbf{v},\mathbf{w} \in \mathbb{F}^n$ and $a,b \in \mathbb{F}$. Then:
$$
\begin{aligned}
&(1)\ \mathbf{u}+\mathbf{v} = \mathbf{v}+\mathbf{u}, &&(2)\ (\mathbf{u}+\mathbf{v})+\mathbf{w} = \mathbf{u}+(\mathbf{v}+\mathbf{w}),\\
&(3)\ \mathbf{u}+\mathbf{0} = \mathbf{u}, &&(4)\ \mathbf{u}+(-\mathbf{u}) = \mathbf{0},\\
&(5)\ a(\mathbf{u}+\mathbf{v}) = a\mathbf{u}+a\mathbf{v}, &&(6)\ (a+b)\mathbf{u} = a\mathbf{u}+b\mathbf{u},\\
&(7)\ (ab)\mathbf{u} = a(b\mathbf{u}), &&(8)\ 1\mathbf{u} = \mathbf{u},\\
&(9)\ 0\mathbf{u} = \mathbf{0}, &&(10)\ a\mathbf{0} = \mathbf{0},
\end{aligned}
$$
where $-\mathbf{u} = (-1)\mathbf{u}$.`,
          ],
          proof: [
            String.raw`Each law is checked coordinate by coordinate using the field axioms. For example, the $i$-th coordinate of $a(\mathbf{u}+\mathbf{v})$ is
$$
a(u_i + v_i) = a u_i + a v_i
$$
by distributivity in $\mathbb{F}$, and this is the $i$-th coordinate of $a\mathbf{u}+a\mathbf{v}$, proving (5). Similarly the $i$-th coordinate of $(a+b)\mathbf{u}$ is $(a+b)u_i = au_i + bu_i$, giving (6), and
$$
\bigl((ab)\mathbf{u}\bigr)_i = (ab)u_i = a(bu_i) = \bigl(a(b\mathbf{u})\bigr)_i, \qquad (1\mathbf{u})_i = 1 u_i = u_i,
$$
giving (7) and (8). The additive laws (1)–(4) hold because addition in $\mathbb{F}$ is commutative and associative and $0$ is its identity, and $(-\mathbf{u})_i = (-1)u_i = -u_i$. Finally, $(0\mathbf{u})_i = 0\cdot u_i = 0$ and $(a\mathbf{0})_i = a \cdot 0 = 0$ by the basic properties of a field, proving (9) and (10).`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Every vector is a sum of multiples of the standard basis:
$$
(x_1,x_2,\dots,x_n) = x_1\mathbf{e}_1 + x_2\mathbf{e}_2 + \cdots + x_n\mathbf{e}_n,
$$
and the coefficients are unique because the $i$-th coordinate of $\sum c_j\mathbf{e}_j$ is $c_i$. Thus $\{\mathbf{e}_1,\dots,\mathbf{e}_n\}$ generates $\mathbb{F}^n$, and when $\mathbb{F}$ is finite with $q$ elements, $\mathbb{F}^n$ has $q^n$ elements. The same componentwise rules work over $\mathbb{F}_2$, $\mathbb{F}_3$ or $\mathbb{F}_p$; for instance in $\mathbb{F}_3$, $(2,1) + (2,2) = (1,0)$ and $2(2,1) = (1,2)$.`,
        },
        {
          kind: 'example',
          title: 'Arithmetic in F_5^3',
          body: [
            String.raw`In $\mathbb{F}_5^3$, let $\mathbf{u} = (2,0,4)$ and $\mathbf{v} = (3,1,2)$. Compute $\mathbf{u}+\mathbf{v}$, $3\mathbf{u}$, $2\mathbf{u}+4\mathbf{v}$, and write $\mathbf{u}$ in terms of the standard basis.`,
          ],
          solution: [
            String.raw`Compute componentwise modulo $5$:
$$
\mathbf{u}+\mathbf{v} = (2+3,\, 0+1,\, 4+2) = (5,1,6) \equiv (0,1,1),
$$
$$
3\mathbf{u} = (6,0,12) \equiv (1,0,2),
$$
and
$$
2\mathbf{u}+4\mathbf{v} = (4,0,8) + (12,4,8) = (16,4,16) \equiv (1,4,1) \pmod 5.
$$
The standard basis is $\mathbf{e}_1 = (1,0,0)$, $\mathbf{e}_2 = (0,1,0)$, $\mathbf{e}_3 = (0,0,1)$, and
$$
\mathbf{u} = (2,0,4) = 2\mathbf{e}_1 + 0\mathbf{e}_2 + 4\mathbf{e}_3 = 2\mathbf{e}_1 + 4\mathbf{e}_3.
$$
Check: $2(1,0,0) + 4(0,0,1) = (2,0,4)$.`,
          ],
        },
      ],
    },
    {
      id: 'linear-combinations-and-spans',
      heading: 'Linear Combinations and Spans',
      blocks: [
        {
          kind: 'definition',
          title: 'Linear combination and span',
          body: [
            String.raw`Let $\mathbf{v}_1,\dots,\mathbf{v}_k$ be vectors in $\mathbb{F}^n$ and let $c_1,\dots,c_k \in \mathbb{F}$. A linear combination of $\mathbf{v}_1,\dots,\mathbf{v}_k$ is a vector
$$
c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k.
$$
The span of $\mathbf{v}_1,\dots,\mathbf{v}_k$, written $\operatorname{span}(\mathbf{v}_1,\dots,\mathbf{v}_k)$, is the set of all such linear combinations. By convention the span of the empty set is $\{\mathbf{0}\}$. A vector $\mathbf{w}$ belongs to the span of $\mathbf{v}_1,\dots,\mathbf{v}_k$ exactly when the vector equation $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{w}$ has a solution in scalars $c_1,\dots,c_k$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Geometrically, in $\mathbb{R}^2$ the span of one nonzero vector $\mathbf{u}$ is the line through the origin in direction $\mathbf{u}$, while two nonparallel vectors span all of $\mathbb{R}^2$; two parallel vectors span at most a line through the origin (a line when at least one is nonzero, and $\{\mathbf{0}\}$ when both are zero). In $\mathbb{R}^3$ one nonzero vector spans a line through the origin. Two nonparallel vectors $\mathbf{u},\mathbf{v}$ span the plane through the origin with normal $\mathbf{u}\times\mathbf{v}$, because
$$
(\mathbf{u}\times\mathbf{v})\cdot(a\mathbf{u} + b\mathbf{v}) = a(\mathbf{u}\times\mathbf{v})\cdot\mathbf{u} + b(\mathbf{u}\times\mathbf{v})\cdot\mathbf{v} = 0,
$$
and solving the resulting linear system expresses every vector of that plane as $a\mathbf{u}+b\mathbf{v}$. If $\mathbf{w}$ is not in this plane, then $\operatorname{span}(\mathbf{u},\mathbf{v},\mathbf{w}) = \mathbb{R}^3$. In general $\operatorname{span}(\mathbf{v}_1,\dots,\mathbf{v}_k)$ is the smallest subset of $\mathbb{F}^n$ containing $\mathbf{v}_1,\dots,\mathbf{v}_k$ (and hence $\mathbf{0}$) and closed under addition and scalar multiplication.`,
        },
        {
          kind: 'example',
          title: 'Span of two vectors in R^3',
          body: [
            String.raw`Let $\mathbf{u} = (1,2,1)$, $\mathbf{v} = (2,1,-1)$ and $\mathbf{w} = (5,4,-1)$. Describe $\operatorname{span}(\mathbf{u},\mathbf{v})$ as a plane, show that $\mathbf{w} = \mathbf{u} + 2\mathbf{v}$, and decide whether $(1,1,1)$ lies in the span.`,
          ],
          solution: [
            String.raw`The vectors are not parallel: their cross product is
$$
\mathbf{u}\times\mathbf{v} = \bigl(2(-1) - 1(1),\; 1(2) - 1(-1),\; 1(1) - 2(2)\bigr) = (-3, 3, -3),
$$
so a normal vector is $\mathbf{n} = (1,-1,1)$, and the span lies in the plane
$$
(1,-1,1)\cdot(x,y,z) = 0 \iff x - y + z = 0.
$$
Both $\mathbf{u}$ and $\mathbf{v}$ satisfy this equation: $1-2+1 = 0$ and $2-1-1 = 0$. Also
$$
\mathbf{u} + 2\mathbf{v} = (1,2,1) + (4,2,-2) = (5,4,-1) = \mathbf{w},
$$
so $\mathbf{w}$ lies in the span. The vector $(1,1,1)$ is not in the span because $1 - 1 + 1 = 1 \ne 0$. Since $\mathbf{u},\mathbf{v}$ are nonparallel, the span is exactly the plane $x-y+z=0$.`,
          ],
        },
      ],
    },
    {
      id: 'pitfalls-and-synthesis',
      heading: 'Common Pitfalls and Synthesis',
      blocks: [
        {
          kind: 'list',
          ordered: false,
          items: [
            String.raw`The displacement from $A$ to $B$ is $B-A$, not $A-B$; a vector and a point are different objects.`,
            String.raw`The zero vector has no direction and cannot be normalized: $\mathbf{u}/|\mathbf{u}|$ requires $\mathbf{u} \ne \mathbf{0}$.`,
            String.raw`The dot product is a scalar, while the cross product is a vector defined only in $\mathbb{R}^3$.`,
            String.raw`$\mathbf{u}\cdot\mathbf{v} = 0$ means orthogonal (for nonzero vectors), whereas $\mathbf{u}\times\mathbf{v} = \mathbf{0}$ means parallel (or one factor is zero).`,
            String.raw`Lines in $\mathbb{R}^2$ cannot be skew; skewness requires three dimensions and is detected by a nonzero scalar triple product when the directions are not parallel.`,
            String.raw`Over a general field the dot product has no angle interpretation: in $\mathbb{F}_2^2$, the nonzero vector $(1,1)$ satisfies $(1,1)\cdot(1,1) = 1+1 = 0$.`,
          ],
        },
        {
          kind: 'paragraph',
          text: String.raw`Vectors organize space through addition, scalar multiplication, the dot product (angles and projections) and the cross product (normals and areas). Lines and planes become vector equations with parameters or normal vectors, and distances come from projection onto a normal. Over any field the componentwise arithmetic in $\mathbb{F}^n$ remains valid; only geometric interpretations need real coordinates. Spans unify these pictures: one nonzero vector spans a line (the zero vector spans only $\{\mathbf{0}\}$), two nonparallel vectors [[span-and-generating-systems|span]] a plane, and three noncoplanar vectors span all of $\mathbb{R}^3$.`,
        },
      ],
    },
  ],
  practice: [
    {
      prompt: String.raw`Let $\mathbf{a} = (4,-1,2)$ and $\mathbf{b} = (-2,3,1)$. Compute $\mathbf{a}+2\mathbf{b}$, $3\mathbf{a}-\mathbf{b}$, $|\mathbf{a}|$, $|\mathbf{b}|$, $\mathbf{a}\cdot\mathbf{b}$, and a unit vector in the direction of $\mathbf{a}$.`,
      answer: String.raw`Componentwise,
$$
\mathbf{a}+2\mathbf{b} = (4,-1,2) + (-4,6,2) = (0,5,4), \qquad 3\mathbf{a}-\mathbf{b} = (12,-3,6) - (-2,3,1) = (14,-6,5).
$$
The magnitudes are
$$
|\mathbf{a}| = \sqrt{16+1+4} = \sqrt{21}, \qquad |\mathbf{b}| = \sqrt{4+9+1} = \sqrt{14},
$$
and
$$
\mathbf{a}\cdot\mathbf{b} = 4(-2) + (-1)(3) + 2(1) = -8 - 3 + 2 = -9.
$$
A unit vector in the direction of $\mathbf{a}$ is
$$
\frac{\mathbf{a}}{|\mathbf{a}|} = \frac{1}{\sqrt{21}}(4,-1,2) = \left(\frac{4}{\sqrt{21}}, -\frac{1}{\sqrt{21}}, \frac{2}{\sqrt{21}}\right).
$$`,
    },
    {
      prompt: String.raw`(a) Find all real $t$ such that $\mathbf{u} = (2,t,-1)$ and $\mathbf{v} = (t,3,4)$ are orthogonal. (b) Find all unit vectors orthogonal to both $(1,1,1)$ and $(1,2,3)$.`,
      answer: String.raw`(a) Orthogonality means $\mathbf{u}\cdot\mathbf{v} = 0$:
$$
2t + 3t - 4 = 5t - 4 = 0 \implies t = \frac{4}{5}.
$$

(b) A vector orthogonal to both is their cross product:
$$
(1,1,1)\times(1,2,3) = (3-2,\; 1-3,\; 2-1) = (1,-2,1).
$$
Its length is $\sqrt{6}$, so the two unit vectors are
$$
\pm\frac{1}{\sqrt{6}}(1,-2,1).
$$
Check: $(1,1,1)\cdot(1,-2,1) = 0$ and $(1,2,3)\cdot(1,-2,1) = 1-4+3 = 0$.`,
    },
    {
      prompt: String.raw`Let $\mathbf{u} = (3,1,-2)$ and $\mathbf{v} = (1,-1,4)$. Compute $\mathbf{u}\times\mathbf{v}$, verify it is orthogonal to both vectors, and find the area of the parallelogram and the triangle spanned by $\mathbf{u}$ and $\mathbf{v}$.`,
      answer: String.raw`The cross product is
$$
\mathbf{u}\times\mathbf{v} = \bigl(1\cdot 4 - (-2)(-1),\; (-2)(1) - 3\cdot 4,\; 3(-1) - 1\cdot 1\bigr) = (2,-14,-4).
$$
Check:
$$
\mathbf{u}\cdot(2,-14,-4) = 6 - 14 + 8 = 0, \qquad \mathbf{v}\cdot(2,-14,-4) = 2 + 14 - 16 = 0.
$$
The parallelogram area is
$$
|\mathbf{u}\times\mathbf{v}| = \sqrt{2^2 + (-14)^2 + (-4)^2} = \sqrt{4+196+16} = \sqrt{216} = 6\sqrt{6},
$$
so the triangle area is half of that, $3\sqrt{6}$.`,
    },
    {
      prompt: String.raw`Consider the lines
$$
L_1: \mathbf{x} = (1,0,2) + s(2,-1,1), \quad L_2: \mathbf{x} = (3,-1,3) + t(4,-2,2),
$$
$$
L_3: \mathbf{x} = (0,1,0) + t(-2,1,-1), \quad L_4: \mathbf{x} = (0,0,0) + t(1,1,1).
$$
Classify the pairs $(L_1,L_2)$, $(L_1,L_3)$ and $(L_1,L_4)$ as coincident, parallel distinct, intersecting, or skew.`,
      answer: String.raw`$(L_1,L_2)$: The directions satisfy $(4,-2,2) = 2(2,-1,1)$, so the lines are parallel. The base point $(3,-1,3) = (1,0,2) + (2,-1,1)$ lies on $L_1$ at $s = 1$. Hence $L_1$ and $L_2$ coincide: they are the same line with different parametrizations.

$(L_1,L_3)$: The direction $(-2,1,-1) = -(2,-1,1)$ is parallel to that of $L_1$. But $(0,1,0) - (1,0,2) = (-1,1,-2)$ is not a multiple of $(2,-1,1)$ (the first coordinate would force multiplier $-1/2$, giving second coordinate $1/2 \ne 1$). So the lines are parallel and distinct.

$(L_1,L_4)$: The directions $(2,-1,1)$ and $(1,1,1)$ are not parallel, with cross product $(-2,-1,3) \ne \mathbf{0}$. Also $\mathbf{p}_4 - \mathbf{p}_1 = (-1,0,-2)$ gives
$$
(-1,0,-2)\cdot(-2,-1,3) = 2 + 0 - 6 = -4 \ne 0,
$$
so the lines are not coplanar and hence are skew.`,
    },
    {
      prompt: String.raw`Find an equation of the plane through $A = (2,-1,1)$, $B = (0,2,3)$ and $C = (-1,0,2)$, and find the distance from $P = (1,2,3)$ to this plane.`,
      answer: String.raw`Two direction vectors in the plane are
$$
\overrightarrow{AB} = (-2,3,2), \qquad \overrightarrow{AC} = (-3,1,1).
$$
Their cross product is a normal vector:
$$
\mathbf{n} = \overrightarrow{AB}\times\overrightarrow{AC} = \bigl(3\cdot 1 - 2\cdot 1,\; 2(-3) - (-2)(1),\; (-2)(1) - 3(-3)\bigr) = (1,-4,7).
$$
Using $A = (2,-1,1)$, the plane is
$$
(1,-4,7)\cdot\bigl((x,y,z)-(2,-1,1)\bigr) = 0 \iff (x-2) - 4(y+1) + 7(z-1) = 0 \iff x - 4y + 7z = 13.
$$
Check: $B$ gives $0 - 8 + 21 = 13$ and $C$ gives $-1 + 0 + 14 = 13$.

The distance from $P = (1,2,3)$ is
$$
\frac{|1 - 4(2) + 7(3) - 13|}{\sqrt{1^2 + (-4)^2 + 7^2}} = \frac{|1 - 8 + 21 - 13|}{\sqrt{1+16+49}} = \frac{1}{\sqrt{66}} = \frac{\sqrt{66}}{66}.
$$`,
    },
    {
      prompt: String.raw`In $\mathbb{F}_3^4$, let $\mathbf{u} = (2,1,0,2)$ and $\mathbf{v} = (0,2,1,1)$. Compute $\mathbf{u}+\mathbf{v}$, $2\mathbf{u}-\mathbf{v}$, $3\mathbf{u}$, $\mathbf{u}\cdot\mathbf{v}$, write $\mathbf{u}$ in terms of the standard basis, and decide whether $\mathbf{w} = (1,2,2,0)$ lies in $\operatorname{span}(\mathbf{u},\mathbf{v})$.`,
      answer: String.raw`All arithmetic is modulo $3$:
$$
\mathbf{u}+\mathbf{v} = (2,3,1,3) \equiv (2,0,1,0), \qquad 2\mathbf{u} = (4,2,0,4) \equiv (1,2,0,1),
$$
$$
2\mathbf{u}-\mathbf{v} \equiv (1,2,0,1) - (0,2,1,1) = (1,0,-1,0) \equiv (1,0,2,0),
$$
$$
3\mathbf{u} = (6,3,0,6) \equiv (0,0,0,0), \qquad \mathbf{u}\cdot\mathbf{v} = 0 + 2 + 0 + 2 = 4 \equiv 1 \pmod 3.
$$
In the standard basis, $\mathbf{u} = 2\mathbf{e}_1 + \mathbf{e}_2 + 2\mathbf{e}_4$. Finally, if $a\mathbf{u} + b\mathbf{v} = \mathbf{w}$ with $a,b \in \mathbb{F}_3$, comparing coordinates gives
$$
2a = 1, \qquad a + 2b = 2, \qquad b = 2, \qquad 2a + b = 0.
$$
From $2a = 1$ we get $a = 2$; then $a + 2b = 2$ gives $2b = 0$ and $b = 0$, contradicting $b = 2$. Hence $\mathbf{w} \notin \operatorname{span}(\mathbf{u},\mathbf{v})$.`,
    },
  ],
  takeaways: [
    String.raw`Vectors in $\mathbb{R}^2$ and $\mathbb{R}^3$ add and scale componentwise, have magnitude $|\mathbf{u}|$, and a nonzero vector has unit vector $\mathbf{u}/|\mathbf{u}|$.`,
    String.raw`The dot product satisfies $\mathbf{u}\cdot\mathbf{v} = |\mathbf{u}||\mathbf{v}|\cos\theta$, detects orthogonality by $\mathbf{u}\cdot\mathbf{v} = 0$, and gives projections onto a line.`,
    String.raw`The cross product in $\mathbb{R}^3$ is orthogonal to both factors, has magnitude equal to the spanned parallelogram area, and vanishes exactly for parallel (or zero) vectors.`,
    String.raw`Lines satisfy $\mathbf{x} = \mathbf{p} + t\mathbf{d}$ and planes satisfy $\mathbf{n}\cdot(\mathbf{x}-\mathbf{p}) = 0$; in $\mathbb{R}^3$ nonparallel lines intersect when coplanar and are skew otherwise, and the distance from $\mathbf{q}$ to a plane is $|\mathbf{n}\cdot(\mathbf{q}-\mathbf{p})|/|\mathbf{n}|$.`,
    String.raw`Over any [[fields-and-finite-fields|field]] $\mathbb{F}$, vectors in $\mathbb{F}^n$ have componentwise operations and [[basis|standard basis]] $\mathbf{e}_1,\dots,\mathbf{e}_n$; spans in $\mathbb{R}^3$ are $\{\mathbf{0}\}$, lines, planes or all of space by parallelism and coplanarity.`,
  ],
};
