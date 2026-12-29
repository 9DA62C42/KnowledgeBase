export interface CheckpointItem {
  prompt: string;
  answer: string;
}

export interface CourseSection {
  heading: string;
  body: string[];
}

export interface CourseStage {
  number: 1 | 2 | 3 | 4;
  slug: 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4';
  title: string;
  summary: string;
  intro: string[];
  sections: CourseSection[];
  checkpoint: {
    title: string;
    meta: string;
    items: CheckpointItem[];
  };
}

export interface AlgebraOneExtendedCourse {
  title: string;
  subject: string;
  stageCount: number;
  path: string;
  description: string;
  stages: CourseStage[];
}

export const algebraOneExtended: AlgebraOneExtendedCourse = {
  title: 'Algebra 1/Extended',
  subject: 'Math',
  stageCount: 4,
  path: '/courses/algebra-1-extended/',
  description:
    'A four-stage study guide to fields, complex numbers, vectors, matrices, vector spaces, linear maps, determinants and diagonalisation.',
  stages: [
    {
      number: 1,
      slug: 'stage-1',
      title: 'Fields, complex numbers, vectors, and matrices',
      summary:
        'Arithmetic rules that allow division, complex arithmetic, and vectors and matrices that act on vectors.',
      intro: [
        String.raw`This first stage sets up the objects used throughout the guide: number systems where division works, vectors that can be added and scaled, and matrices that package linear calculations.`,
      ],
      sections: [
        {
          heading: 'Fields',
          body: [
            String.raw`A field is a set $\mathbb{F}$ with two operations, addition and multiplication, governed by the familiar rules of arithmetic: both operations are associative and commutative; there is an additive identity $0$ and a multiplicative identity $1$ with $0 \ne 1$; every element $a$ has an additive inverse $-a$; every nonzero element $a$ has a multiplicative inverse $a^{-1}$; and multiplication distributes over addition. In symbols, for all $a, b, c \in \mathbb{F}$,
$$a + b = b + a, \qquad ab = ba, \qquad (a + b) + c = a + (b + c), \qquad (ab)c = a(bc),$$
$$a(b + c) = ab + ac, \qquad a + 0 = a, \qquad a \cdot 1 = a, \qquad a + (-a) = 0, \qquad a \cdot a^{-1} = 1 \ \text{for } a \ne 0.$$`,
            String.raw`The rational numbers $\mathbb{Q}$, the real numbers $\mathbb{R}$, and the complex numbers $\mathbb{C}$ are fields. The integers $\mathbb{Z}$ do not form a field: for instance, $2$ has no multiplicative inverse in $\mathbb{Z}$, because the only candidate is $1/2$, which is not an integer. Knowing which field you work over tells you which divisions are legal.`,
          ],
        },
        {
          heading: 'Complex numbers',
          body: [
            String.raw`Adjoin a number $i$ satisfying $i^2 = -1$ to the real numbers. Every complex number has the form $a + bi$ with real $a$ and $b$, and the field rules extend from $\mathbb{R}$ to $\mathbb{C}$. To add complex numbers, add their real and imaginary parts. To multiply, expand and replace $i^2$ by $-1$. For example,
$$(1 + 2i)(3 - i) = 3 - i + 6i - 2i^2 = 3 + 5i + 2 = 5 + 5i.$$`,
            String.raw`The conjugate of $a + bi$ is $a - bi$. A complex number times its conjugate gives the real number $a^2 + b^2$, because
$$(a + bi)(a - bi) = a^2 - abi + abi - b^2 i^2 = a^2 + b^2.$$
This lets you write a quotient in the form $a + bi$ by multiplying numerator and denominator by the conjugate of the denominator. For example,
$$\frac{1}{1 - 2i} = \frac{1 + 2i}{(1 - 2i)(1 + 2i)} = \frac{1 + 2i}{5} = \frac{1}{5} + \frac{2}{5}i.$$`,
          ],
        },
        {
          heading: 'Vectors and matrices',
          body: [
            String.raw`A vector in $\mathbb{R}^n$ is an ordered list of $n$ real numbers. Vectors add entry by entry, and a scalar multiplies every entry. An $m \times n$ matrix is a rectangular array with $m$ rows and $n$ columns. We write a matrix row by row, so
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}$$
means the $2 \times 2$ matrix with first row $a, b$ and second row $c, d$.`,
            String.raw`Matrix multiplication composes linear actions: the entry in row $i$, column $j$ of $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$. For example,
$$\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 3 \\ 4 \end{pmatrix} = \begin{pmatrix} 1 \cdot 3 + 2 \cdot 4 \\ 0 \cdot 3 + 1 \cdot 4 \end{pmatrix} = \begin{pmatrix} 11 \\ 4 \end{pmatrix}.$$`,
            String.raw`The $n \times n$ identity matrix $I$ has $1$s on the diagonal and $0$s elsewhere. A square matrix $A$ is invertible when some matrix $A^{-1}$ satisfies $A A^{-1} = A^{-1} A = I$. For a $2 \times 2$ matrix
$$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix},$$
the determinant is $\det(A) = ad - bc$, and if $ad - bc \ne 0$, then
$$A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}.$$
Multiplying checks the formula:
$$A A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} ad - bc & 0 \\ 0 & ad - bc \end{pmatrix} = I.$$`,
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint 1',
        meta: 'Work by hand',
        items: [
          {
            prompt: String.raw`Explain why the integers are not a field by naming a nonzero integer with no multiplicative inverse in $\mathbb{Z}$.`,
            answer: String.raw`For example, $2$. Its multiplicative inverse would have to be $1/2$, since $2 \cdot \frac{1}{2} = 1$, and $\frac{1}{2}$ is not an integer. Hence $2$ has no multiplicative inverse in $\mathbb{Z}$, so $\mathbb{Z}$ is not a field.`,
          },
          {
            prompt: String.raw`Write $(2 + 3i)(1 - 2i)$ in the form $a + bi$.`,
            answer: String.raw`Expand and replace $i^2$ by $-1$:
$$(2 + 3i)(1 - 2i) = 2 - 4i + 3i - 6i^2 = 2 - i + 6 = 8 - i.$$
So $a = 8$ and $b = -1$.`,
          },
          {
            prompt: String.raw`For $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$, compute $\det(A)$ and $A^{-1}$.`,
            answer: String.raw`We have
$$\det(A) = 2 \cdot 3 - 1 \cdot 5 = 6 - 5 = 1 \ne 0,$$
so $A$ is invertible and
$$A^{-1} = \frac{1}{1} \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}.$$
Check:
$$A A^{-1} = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix} \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 2 \cdot 3 + 1 \cdot (-5) & 2 \cdot (-1) + 1 \cdot 2 \\ 5 \cdot 3 + 3 \cdot (-5) & 5 \cdot (-1) + 3 \cdot 2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$`,
          },
          {
            prompt: String.raw`Write $\frac{1}{2 + i}$ in the form $a + bi$.`,
            answer: String.raw`Multiply numerator and denominator by the conjugate $2 - i$ of the denominator:
$$\frac{1}{2 + i} = \frac{2 - i}{(2 + i)(2 - i)} = \frac{2 - i}{2^2 + 1^2} = \frac{2 - i}{5} = \frac{2}{5} - \frac{1}{5}i.$$`,
          },
        ],
      },
    },
    {
      number: 2,
      slug: 'stage-2',
      title: 'Vector spaces, spanning, independence, bases, and dimension',
      summary: 'Linear combinations, coordinate systems, and the size of a vector space.',
      intro: [
        String.raw`Here the informal picture of vectors becomes an abstract structure with precise rules. The payoff is a way to measure a space and to describe every one of its vectors using coordinates.`,
      ],
      sections: [
        {
          heading: 'Vector spaces and subspaces',
          body: [
            String.raw`Fix a field $\mathbb{F}$, such as $\mathbb{R}$ or $\mathbb{C}$. A vector space over $\mathbb{F}$ is a set $V$ with vector addition and scalar multiplication by elements of $\mathbb{F}$ that satisfy the expected rules: addition is associative and commutative with a zero vector and additive inverses; scalar multiplication is compatible with field multiplication and the identity scalar; and both operations distribute over each other. Examples include $\mathbb{R}^n$ over $\mathbb{R}$, the polynomials of degree at most $n$ over $\mathbb{R}$ (including the zero polynomial), and all $m \times n$ matrices over $\mathbb{R}$.`,
            String.raw`A subset $U$ of $V$ is a subspace when it contains the zero vector and is closed under addition and scalar multiplication. Every subspace is itself a vector space with the operations inherited from $V$. For example,
$$U = \{(x, y, 0) : x, y \in \mathbb{R}\}$$
is a subspace of $\mathbb{R}^3$: adding two vectors with third coordinate $0$, or scaling one, keeps the third coordinate $0$. The set $\{(x, y, 1) : x, y \in \mathbb{R}\}$ is not a subspace, because it does not contain $(0, 0, 0)$.`,
          ],
        },
        {
          heading: 'Spanning and independence',
          body: [
            String.raw`Given vectors $\vv_1, \dots, \vv_k$ in $V$, a linear combination is an expression $c_1 \vv_1 + \dots + c_k \vv_k$ with scalars $c_1, \dots, c_k$ from $\mathbb{F}$. The span of a set of vectors is the collection of all its linear combinations, and it is always a subspace. The vectors span $V$ when every vector in $V$ can be written as such a combination. For example, $(1, 1)$ and $(1, -1)$ span $\mathbb{R}^2$, because
$$(a, b) = \frac{a + b}{2}(1, 1) + \frac{a - b}{2}(1, -1)$$
for every $(a, b)$ in $\mathbb{R}^2$.`,
            String.raw`The vectors $\vv_1, \dots, \vv_k$ are linearly independent when $c_1 \vv_1 + \dots + c_k \vv_k = 0$ forces $c_1 = \dots = c_k = 0$. Otherwise they are linearly dependent: some combination with at least one nonzero coefficient gives the zero vector. A single vector $\vv \ne 0$ is always independent. To test independence, solve the resulting system of linear equations; a nonzero solution means dependence. For instance, $(1, 0)$ and $(2, 0)$ in $\mathbb{R}^2$ are dependent because $2(1, 0) - 1(2, 0) = (0, 0)$, while $(1, 0)$ and $(0, 1)$ are independent: from $c_1(1, 0) + c_2(0, 1) = (c_1, c_2) = (0, 0)$, both coefficients must be zero.`,
          ],
        },
        {
          heading: 'Bases and dimension',
          body: [
            String.raw`A basis of $V$ is a set of vectors that both spans $V$ and is linearly independent. Every vector in $V$ then has exactly one expression as a combination of basis vectors; the coefficients are its coordinates in that basis. For example, $B = ((1, 1), (1, -1))$ is a basis of $\mathbb{R}^2$: it spans $\mathbb{R}^2$ by the formula above, and it is independent because $c_1(1, 1) + c_2(1, -1) = (0, 0)$ gives $c_1 + c_2 = 0$ and $c_1 - c_2 = 0$, so $c_1 = c_2 = 0$. Since $(3, 1) = 2(1, 1) + 1(1, -1)$, the coordinate vector of $(3, 1)$ in $B$ is $(2, 1)$.`,
            String.raw`The dimension of $V$ is the number of vectors in any basis, because all bases of the same space have the same size. For instance, $\mathbb{R}^n$ has dimension $n$ with the standard basis $e_1, \dots, e_n$, while polynomials of degree at most $n$ have dimension $n + 1$ with basis $1, x, \dots, x^n$. A subspace of an $n$-dimensional space has dimension at most $n$.`,
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint 2',
        meta: 'Work by hand',
        items: [
          {
            prompt: String.raw`Are $(1, 2, 0)$, $(0, 1, 3)$, and $(1, 0, -3)$ linearly independent in $\mathbb{R}^3$? Show the system you solve.`,
            answer: String.raw`Suppose $c_1(1, 2, 0) + c_2(0, 1, 3) + c_3(1, 0, -3) = (0, 0, 0)$. Comparing coordinates gives
$$c_1 + c_3 = 0, \qquad 2c_1 + c_2 = 0, \qquad 3c_2 - 3c_3 = 0.$$
The first two equations give $c_3 = -c_1$ and $c_2 = -2c_1$. Substituting into the third gives $3(-2c_1) - 3(-c_1) = -3c_1 = 0$, so $c_1 = 0$ and hence $c_2 = c_3 = 0$. The three vectors are linearly independent.`,
          },
          {
            prompt: String.raw`Find a basis for the subspace $U = \{(x, y, z) \in \mathbb{R}^3 : x + 2y - z = 0\}$.`,
            answer: String.raw`Solving $x + 2y - z = 0$ for $z$ gives $z = x + 2y$, so
$$(x, y, z) = (x, y, x + 2y) = x(1, 0, 1) + y(0, 1, 2).$$
Thus $(1, 0, 1)$ and $(0, 1, 2)$ span $U$. They are independent, since
$$a(1, 0, 1) + b(0, 1, 2) = (a, b, a + 2b) = (0, 0, 0)$$
forces $a = b = 0$. So $((1, 0, 1), (0, 1, 2))$ is a basis and $\dim U = 2$.`,
          },
          {
            prompt: String.raw`Express $(4, 5, 6)$ as a linear combination of $(1, 2, 0)$, $(0, 1, 3)$, and $(1, 0, -3)$.`,
            answer: String.raw`We seek scalars $c_1, c_2, c_3$ with
$$c_1(1, 2, 0) + c_2(0, 1, 3) + c_3(1, 0, -3) = (4, 5, 6).$$
The equations are $c_1 + c_3 = 4$, $2c_1 + c_2 = 5$, and $3c_2 - 3c_3 = 6$. From the first, $c_3 = 4 - c_1$; from the second, $c_2 = 5 - 2c_1$. Substituting into the third gives
$$3(5 - 2c_1) - 3(4 - c_1) = 15 - 6c_1 - 12 + 3c_1 = 3 - 3c_1 = 6,$$
so $c_1 = -1$, then $c_2 = 7$ and $c_3 = 5$. Hence
$$(4, 5, 6) = -(1, 2, 0) + 7(0, 1, 3) + 5(1, 0, -3).$$
Check: $(-1 + 0 + 5, -2 + 7 + 0, 0 + 21 - 15) = (4, 5, 6)$.`,
          },
        ],
      },
    },
    {
      number: 3,
      slug: 'stage-3',
      title: 'Linear maps, change of basis, and determinants',
      summary: 'Structure-preserving maps, the same map in new coordinates, and signed volume scaling.',
      intro: [
        String.raw`A linear map is a structure-preserving function between vector spaces. Matrices describe these maps once bases are chosen, and changing the basis changes the matrix without changing the map.`,
      ],
      sections: [
        {
          heading: 'Linear maps, kernel, and image',
          body: [
            String.raw`Let $T: V \to W$ be a map between vector spaces over the same field. It is linear when
$$T(\vv + \mathbf{w}) = T(\vv) + T(\mathbf{w}) \qquad \text{and} \qquad T(c\vv) = c T(\vv)$$
for all vectors $\vv, \mathbf{w} \in V$ and all scalars $c$. Once bases of $V$ and $W$ are fixed, $T$ is represented by a matrix whose columns are the images of the domain basis vectors written in the codomain basis.`,
            String.raw`The kernel of $T$ is the set of vectors mapped to $0$, and the image is the set of all outputs $T(\vv)$:
$$\ker T = \{\vv \in V : T(\vv) = 0\}, \qquad \operatorname{im} T = \{T(\vv) : \vv \in V\}.$$
The kernel is a subspace of $V$, the image is a subspace of $W$, and the rank-nullity theorem says
$$\dim V = \dim(\ker T) + \dim(\operatorname{im} T).$$
In particular, $T$ is injective exactly when $\ker T = \{0\}$. For a linear map from a finite-dimensional space to itself (in particular, for a square matrix), injective, surjective, and invertible are equivalent. For example, the map $T(x, y) = (x, 0)$ from $\mathbb{R}^2$ to $\mathbb{R}^2$ has kernel $\{(0, y) : y \in \mathbb{R}\}$ and image $\{(x, 0) : x \in \mathbb{R}\}$, each of dimension $1$, matching $2 = 1 + 1$.`,
          ],
        },
        {
          heading: 'Change of basis',
          body: [
            String.raw`Let $B = (b_1, \dots, b_n)$ and $C = (c_1, \dots, c_n)$ be two bases of the same space, and let $P$ be the matrix whose $j$-th column is the coordinate vector of $b_j$ in basis $C$. Then
$$[\vv]_C = P [\vv]_B$$
for every vector $\vv$. If $A$ is the matrix of $T$ in basis $B$, its matrix in basis $C$ is
$$[T]_C = P A P^{-1}.$$
The matrices $A$ and $[T]_C$ are similar: they describe the same linear map in different coordinates. A quick check shows the formula:
$$[T(\vv)]_C = P [T(\vv)]_B = P A [\vv]_B = P A P^{-1} [\vv]_C,$$
so the matrix in basis $C$ is indeed $P A P^{-1}$.`,
          ],
        },
        {
          heading: 'Determinants',
          body: [
            String.raw`For a square matrix $A$, the determinant $\det(A)$ is a scalar that records the signed volume scaling of the map $x \mapsto Ax$. It can be computed by cofactor expansion or row reduction, and it satisfies
$$\det(AB) = \det(A)\det(B), \qquad \det(I) = 1.$$
A square matrix is invertible if and only if $\det(A) \ne 0$. Similar matrices have the same determinant, so the determinant belongs to the linear map rather than to one coordinate description of it.`,
            String.raw`For $2 \times 2$ matrices,
$$\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc.$$
For example,
$$\det \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = 1$$
(a shear preserves area) and
$$\det \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 4$$
(scaling both directions by $2$ multiplies area by $4$).`,
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint 3',
        meta: 'Work by hand',
        items: [
          {
            prompt: String.raw`Define $T: \mathbb{R}^2 \to \mathbb{R}^2$ by $T(x, y) = (x + 2y, 3x + 4y)$. Write its matrix $A$ in the standard basis, find $\ker T$, and decide whether $T$ is invertible.`,
            answer: String.raw`The columns of $A$ are the images of the standard basis vectors, so
$$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad T(1, 0) = (1, 3), \qquad T(0, 1) = (2, 4).$$
A vector $(x, y)$ lies in $\ker T$ when $x + 2y = 0$ and $3x + 4y = 0$. From the first equation, $x = -2y$; substituting into the second gives $3(-2y) + 4y = -2y = 0$, so $y = 0$ and $x = 0$. Hence $\ker T = \{(0, 0)\}$. Also,
$$\det(A) = 1 \cdot 4 - 2 \cdot 3 = -2 \ne 0,$$
so $T$ is invertible.`,
          },
          {
            prompt: String.raw`Let $T(x) = Ax$ for $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, and let $B = ((1, 1), (0, 1))$ be a basis of $\mathbb{R}^2$. Find the matrix of $T$ in basis $B$.`,
            answer: String.raw`With $b_1 = (1, 1)$ and $b_2 = (0, 1)$, the change-of-basis matrix from $B$ to the standard basis is
$$P = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}.$$
Since $A$ is the matrix of $T$ in the standard basis, the matrix in basis $B$ is
$$[T]_B = P^{-1} A P = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 2 & 2 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 3 & 2 \\ 4 & 2 \end{pmatrix}.$$
As a check, $T(b_1) = (3, 7) = 3b_1 + 4b_2$ and $T(b_2) = (2, 4) = 2b_1 + 2b_2$, giving the columns $(3, 4)$ and $(2, 2)$.`,
          },
          {
            prompt: String.raw`Compute $\det \begin{pmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 1 & 0 & 2 \end{pmatrix}$ and state whether the matrix is invertible.`,
            answer: String.raw`Expanding along the first row gives
$$\det \begin{pmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 1 & 0 & 2 \end{pmatrix} = 2 \det \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix} - 1 \det \begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix} + 0 = 2(3 \cdot 2 - 1 \cdot 0) - 1(0 \cdot 2 - 1 \cdot 1) = 2 \cdot 6 - 1(-1) = 12 + 1 = 13.$$
Since $13 \ne 0$, the matrix is invertible.`,
          },
        ],
      },
    },
    {
      number: 4,
      slug: 'stage-4',
      title: 'Polynomials, eigenvalues, diagonalisation, and the minimal polynomial',
      summary: 'Polynomial algebra applied to matrices, eigenvalues, and when a linear map becomes diagonal.',
      intro: [
        String.raw`The final stage brings polynomial algebra together with matrices. The characteristic and minimal polynomials of a matrix encode its eigenvalues, and the minimal polynomial gives a compact test for diagonalisability.`,
      ],
      sections: [
        {
          heading: 'Polynomials and division',
          body: [
            String.raw`A polynomial over a field $\mathbb{F}$ is an expression
$$p(x) = a_0 + a_1 x + \dots + a_n x^n$$
with coefficients in $\mathbb{F}$. If $a_n \ne 0$, its degree is $n$. Polynomials add and multiply in the usual way. The division algorithm says that for a polynomial $p$ and a nonzero polynomial $q$ there are unique polynomials $s$ and $r$ with $r = 0$ or $\deg r < \deg q$, and
$$p = qs + r.$$
Taking $q = x - a$ gives the remainder theorem: the remainder is the constant $p(a)$. For example, dividing $p(x) = x^2 - 1$ by $x - 2$ gives
$$x^2 - 1 = (x - 2)(x + 2) + 3,$$
and indeed $p(2) = 3$.`,
            String.raw`Thus $a$ is a root of $p$ exactly when $x - a$ divides $p$. Over the complex numbers, every nonconstant polynomial splits into linear factors, and a degree $n$ polynomial has exactly $n$ roots counted with multiplicity, so it has at most $n$ distinct roots.`,
          ],
        },
        {
          heading: 'Eigenvalues and diagonalisation',
          body: [
            String.raw`Let $T: V \to V$ be linear with matrix $A$ in some basis. A nonzero vector $\vv$ is an eigenvector with eigenvalue $\lambda$ when
$$A \vv = \lambda \vv.$$
Equivalently, $\vv$ lies in the kernel of $A - \lambda I$, so $\lambda$ must be a root of the characteristic polynomial $\det(A - \lambda I)$. For example,
$$A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$$
has characteristic polynomial $(2 - \lambda)(3 - \lambda)$, eigenvalues $2$ and $3$, and eigenvectors $(1, 0)$ and $(0, 1)$.`,
            String.raw`The matrix $A$ is diagonalisable when there is an invertible matrix $P$ and a diagonal matrix $D$ with
$$A = P D P^{-1}.$$
The columns of $P$ are then a basis of eigenvectors, and the diagonal entries of $D$ are their eigenvalues: $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$. An $n \times n$ matrix is diagonalisable exactly when it has $n$ linearly independent eigenvectors. Having $n$ distinct eigenvalues guarantees this, but repeated eigenvalues can still allow diagonalisation when enough independent eigenvectors exist.`,
          ],
        },
        {
          heading: 'Minimal polynomial',
          body: [
            String.raw`For a square matrix $A$, a polynomial $p$ annihilates $A$ when $p(A) = 0$, where $p(A)$ means substituting $A$ for $x$ and reading the constant term $c$ as $cI$. The minimal polynomial $m_A$ is the monic annihilating polynomial of smallest degree. The Cayley–Hamilton theorem says that the characteristic polynomial annihilates $A$, so $m_A$ exists and divides the characteristic polynomial; moreover, $m_A$ and the characteristic polynomial have the same distinct roots.`,
            String.raw`Over the complex numbers, $A$ is diagonalisable exactly when its minimal polynomial has no repeated root, that is, when it is a product of distinct linear factors. For example, the $2 \times 2$ scalar matrix $2I$ has characteristic polynomial $(\lambda - 2)^2$ but minimal polynomial $x - 2$, so it is diagonalisable. By contrast,
$$\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$$
has minimal polynomial $(x - 3)^2$ and is not diagonalisable.`,
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint 4',
        meta: 'Work by hand',
        items: [
          {
            prompt: String.raw`Divide $p(x) = x^3 - 2x^2 + x - 3$ by $x - 2$. Write the quotient and remainder.`,
            answer: String.raw`Polynomial long division gives
$$x^3 - 2x^2 + x - 3 = (x - 2)(x^2 + 1) - 1.$$
The quotient is $x^2 + 1$ and the remainder is $-1$, which also equals $p(2) = 8 - 8 + 2 - 3 = -1$.`,
          },
          {
            prompt: String.raw`Diagonalise $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ by finding its eigenvalues, eigenvectors, and matrices $P$ and $D$.`,
            answer: String.raw`The characteristic polynomial is
$$\det(A - \lambda I) = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2),$$
so the eigenvalues are $5$ and $2$. For $\lambda = 5$,
$$A - 5I = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix},$$
which gives $y = x$ and eigenvector $(1, 1)$. For $\lambda = 2$,
$$A - 2I = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix},$$
which gives $y = -2x$ and eigenvector $(1, -2)$. Taking
$$P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}, \qquad D = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}$$
gives $A = P D P^{-1}$. Indeed,
$$AP = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix} = \begin{pmatrix} 5 & 2 \\ 5 & -4 \end{pmatrix} = PD,$$
and $\det(P) = -3 \ne 0$, so $P$ is invertible, with
$$P^{-1} = \frac{1}{3} \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}.$$`,
          },
          {
            prompt: String.raw`For $A = \begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$, find the characteristic and minimal polynomials, and explain why $A$ is not diagonalisable.`,
            answer: String.raw`The characteristic polynomial is $\det(A - \lambda I) = (3 - \lambda)^2$. Since
$$A - 3I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \ne 0$$
while
$$(A - 3I)^2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix},$$
the minimal polynomial is $(x - 3)^2$. The eigenspace for $\lambda = 3$ is the kernel of $A - 3I$: solving
$$(A - 3I)\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} y \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$$
gives $y = 0$, so the eigenspace is spanned by $(1, 0)$ alone. There is only one independent eigenvector in $\mathbb{R}^2$, so $A$ is not diagonalisable.`,
          },
        ],
      },
    },
  ],
};

export const courseStages: CourseStage[] = algebraOneExtended.stages;
