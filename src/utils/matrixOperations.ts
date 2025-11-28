export function generateRandomMatrix(rows: number, cols: number, invertible = false): number[][] {
  const matrix: number[][] = [];

  for (let i = 0; i < rows; i++) {
    matrix[i] = [];
    for (let j = 0; j < cols; j++) {
      matrix[i][j] = Math.floor(Math.random() * 20) - 10;
    }
  }

  if (invertible && rows === cols) {
    let det = determinant(matrix);
    while (Math.abs(det) < 0.1) {
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          matrix[i][j] = Math.floor(Math.random() * 20) - 10;
        }
      }
      det = determinant(matrix);
    }
  }

  return matrix;
}

export function multiplyMatrices(a: number[][], b: number[][]): number[][] {
  const rows = a.length;
  const cols = b[0].length;
  const common = b.length;

  const result: number[][] = [];

  for (let i = 0; i < rows; i++) {
    result[i] = [];
    for (let j = 0; j < cols; j++) {
      let sum = 0;
      for (let k = 0; k < common; k++) {
        sum += a[i][k] * b[k][j];
      }
      result[i][j] = sum;
    }
  }

  return result;
}

function determinant(matrix: number[][]): number {
  const n = matrix.length;

  if (n === 1) return matrix[0][0];
  if (n === 2) {
    return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
  }

  let det = 0;
  for (let j = 0; j < n; j++) {
    det += Math.pow(-1, j) * matrix[0][j] * determinant(minor(matrix, 0, j));
  }

  return det;
}

function minor(matrix: number[][], row: number, col: number): number[][] {
  return matrix
    .filter((_, i) => i !== row)
    .map(r => r.filter((_, j) => j !== col));
}

function cofactorMatrix(matrix: number[][]): number[][] {
  const n = matrix.length;
  const cofactors: number[][] = [];

  for (let i = 0; i < n; i++) {
    cofactors[i] = [];
    for (let j = 0; j < n; j++) {
      const minorMatrix = minor(matrix, i, j);
      cofactors[i][j] = Math.pow(-1, i + j) * determinant(minorMatrix);
    }
  }

  return cofactors;
}

function transpose(matrix: number[][]): number[][] {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result: number[][] = [];

  for (let j = 0; j < cols; j++) {
    result[j] = [];
    for (let i = 0; i < rows; i++) {
      result[j][i] = matrix[i][j];
    }
  }

  return result;
}

export function invertMatrix(matrix: number[][]): number[][] {
  const det = determinant(matrix);

  if (Math.abs(det) < 0.0001) {
    throw new Error('Matrix is not invertible');
  }

  const cofactors = cofactorMatrix(matrix);
  const adjugate = transpose(cofactors);

  const inverse: number[][] = adjugate.map(row =>
    row.map(val => val / det)
  );

  return inverse;
}
