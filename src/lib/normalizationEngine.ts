// Algorithms for Relational Normalization & Functional Dependencies

export interface FunctionalDependency {
  left: string[];
  right: string[];
}

export interface KeyResult {
  keys: string[][];
  primeAttributes: string[];
  nonPrimeAttributes: string[];
  steps: string[];
}

export interface NormalFormAnalysis {
  highestNormalForm: '1NF' | '2NF' | '3NF' | 'BCNF';
  is1NF: boolean;
  is2NF: boolean;
  is3NF: boolean;
  isBCNF: boolean;
  violations2NF: string[];
  violations3NF: string[];
  violationsBCNF: string[];
  explanations: string[];
}

// Parse string representation of FDs, supporting both textbook single-letter
// notation ("AB -> C, C -> D") and named attributes ("(MaSV, MaMH) -> Diem; MaMH -> TenMH")
export function parseFDs(fdString: string): FunctionalDependency[] {
  const fds: FunctionalDependency[] = [];
  const rawLines = fdString
    .split(/[\n;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const clauses: string[] = [];
  for (const rawLine of rawLines) {
    // Split on comma ONLY when separating distinct FD clauses (both sides contain -> or →)
    const commaParts = rawLine.split(',');
    let current = commaParts[0];
    for (let i = 1; i < commaParts.length; i++) {
      const rest = commaParts.slice(i).join(',');
      if (/->|→/.test(current) && /->|→/.test(rest)) {
        clauses.push(current.trim());
        current = commaParts[i];
      } else {
        current += ',' + commaParts[i];
      }
    }
    if (current.trim()) {
      clauses.push(current.trim());
    }
  }

  const parseSideAttrs = (str: string): string[] => {
    const clean = str.replace(/[{}()]/g, ' ').trim();
    if (!clean) return [];
    if (/[\s,]/.test(clean)) {
      return clean
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
    // All-uppercase token without lowercase letters => textbook single-letter attributes ("AB" -> ["A", "B"])
    if (/^[A-Z0-9]+$/.test(clean)) {
      return clean.split('');
    }
    // Named identifier containing lowercase letters ("MaSV", "TenMH", "Diem")
    return [clean];
  };

  for (const clause of clauses) {
    const parts = clause.split(/->|→/).map((s) => s.trim());
    if (parts.length === 2 && parts[0] && parts[1]) {
      const left = parseSideAttrs(parts[0]);
      const right = parseSideAttrs(parts[1]);
      if (left.length && right.length) {
        fds.push({ left, right });
      }
    }
  }
  return fds;
}

// Compute attribute closure X+ under F
export function computeClosure(
  X: string[],
  fds: FunctionalDependency[],
  trackSteps: boolean = false
): { closure: string[]; steps: string[] } {
  let closure = Array.from(new Set(X));
  const steps: string[] = [`Khởi tạo X^{(0)} = { ${closure.join(', ')} }`];
  let changed = true;
  let iter = 1;

  while (changed) {
    changed = false;
    for (const fd of fds) {
      // Check if left is subset of closure
      const leftInClosure = fd.left.every((attr) => closure.includes(attr));
      if (leftInClosure) {
        const newAttrs = fd.right.filter((attr) => !closure.includes(attr));
        if (newAttrs.length > 0) {
          closure = Array.from(new Set([...closure, ...newAttrs]));
          changed = true;
          const stepNum = iter++;
          steps.push(
            `Bước ${stepNum}: Áp dụng ${fd.left.join('')} → ${fd.right.join('')} (do {${fd.left.join(', ')}} ⊆ X), nạp thêm {${newAttrs.join(', ')}} ⇒ X^{(${stepNum})} = { ${closure.join(', ')} }`
          );
        }
      }
    }
  }

  return { closure: closure.sort(), steps };
}

// Find all candidate keys using L, R, D, O partitioning
export function findAllKeys(
  allAttributes: string[],
  fds: FunctionalDependency[]
): KeyResult {
  const steps: string[] = [];
  const attrs = Array.from(new Set(allAttributes)).sort();

  // 1. Identify left-only (L), right-only (R), both (D), neither (O)
  const leftAppears = new Set<string>();
  const rightAppears = new Set<string>();

  for (const fd of fds) {
    fd.left.forEach((a) => leftAppears.add(a));
    fd.right.forEach((a) => rightAppears.add(a));
  }

  const L = attrs.filter((a) => leftAppears.has(a) && !rightAppears.has(a));
  const R_right = attrs.filter((a) => !leftAppears.has(a) && rightAppears.has(a));
  const D = attrs.filter((a) => leftAppears.has(a) && rightAppears.has(a));
  const O = attrs.filter((a) => !leftAppears.has(a) && !rightAppears.has(a));

  steps.push(`Phân hoạch tập thuộc tính:\n- Tập nguồn L (chỉ ở vế trái): { ${L.join(', ') || '∅'} }\n- Tập đích R (chỉ ở vế phải): { ${R_right.join(', ') || '∅'} }\n- Tập trung gian D (ở cả hai vế): { ${D.join(', ') || '∅'} }\n- Tập cô lập O (không ở vế nào): { ${O.join(', ') || '∅'} }`);

  // Initial core set K0 = L U O
  const K0 = Array.from(new Set([...L, ...O])).sort();
  steps.push(`Tập thuộc tính bắt buộc phải có mặt trong mọi khóa K_{0} = L ∪ O = { ${K0.join(', ') || '∅'} }`);

  const { closure: k0Closure } = computeClosure(K0, fds);
  const isAll = (arr: string[]) => attrs.every((a) => arr.includes(a));

  if (isAll(k0Closure)) {
    steps.push(`Bao đóng K_{0}^{+} = { ${k0Closure.join(', ')} } = R ⇒ K_{0} chính là KHÓA DUY NHẤT của quan hệ!`);
    return {
      keys: [K0],
      primeAttributes: K0,
      nonPrimeAttributes: attrs.filter((a) => !K0.includes(a)),
      steps,
    };
  }

  steps.push(`Bao đóng K_{0}^{+} = { ${k0Closure.join(', ')} } ≠ R. Tiến hành thử kết hợp K_{0} với các tổ hợp thuộc tính của tập trung gian D...`);

  // Generate subsets of D of increasing sizes
  const keys: string[][] = [];

  const getSubsets = (arr: string[], size: number): string[][] => {
    if (size === 0) return [[]];
    if (arr.length === 0) return [];
    const head = arr[0];
    const tail = arr.slice(1);
    const withHead = getSubsets(tail, size - 1).map((s) => [head, ...s]);
    const withoutHead = getSubsets(tail, size);
    return [...withHead, ...withoutHead];
  };

  for (let sz = 1; sz <= D.length; sz++) {
    const subsets = getSubsets(D, sz);
    for (const sub of subsets) {
      const candidate = Array.from(new Set([...K0, ...sub])).sort();
      // Check if candidate is a superset of an already discovered key
      const isSuper = keys.some((k) => k.every((attr) => candidate.includes(attr)));
      if (!isSuper) {
        const { closure } = computeClosure(candidate, fds);
        if (isAll(closure)) {
          keys.push(candidate);
          steps.push(`Tìm thấy khóa: { ${candidate.join(', ')} } (Bao đóng = R và không thừa thuộc tính).`);
        }
      }
    }
    if (keys.length > 0 && sz >= 3) {
      // Typically keys won't be arbitrarily large in classroom problems
    }
  }

  // If no key found through D, whole R is key
  if (keys.length === 0) {
    keys.push(attrs);
    steps.push(`Toàn bộ thuộc tính { ${attrs.join(', ')} } tạo thành khóa duy nhất.`);
  }

  const primeSet = new Set<string>();
  keys.forEach((k) => k.forEach((a) => primeSet.add(a)));
  const primeAttributes = Array.from(primeSet).sort();
  const nonPrimeAttributes = attrs.filter((a) => !primeSet.has(a));

  steps.push(`Tổng kết: Có ${keys.length} khóa ứng viên: ${keys.map((k) => `{${k.join(', ')}}`).join(', ')}.`);
  steps.push(`Thuộc tính khóa: { ${primeAttributes.join(', ')} }`);
  steps.push(`Thuộc tính không khóa: { ${nonPrimeAttributes.join(', ') || 'Không có'} }`);

  return {
    keys,
    primeAttributes,
    nonPrimeAttributes,
    steps,
  };
}

// Analyze Normal Form
export function analyzeNormalForms(
  allAttributes: string[],
  fds: FunctionalDependency[]
): NormalFormAnalysis {
  const { keys, primeAttributes, nonPrimeAttributes } = findAllKeys(allAttributes, fds);
  const violations2NF: string[] = [];
  const violations3NF: string[] = [];
  const violationsBCNF: string[] = [];
  const explanations: string[] = [];

  // Check 1NF: assumed true if atomic
  const is1NF = true;

  // Check 2NF: No non-prime attribute depends on a proper subset of ANY candidate key
  let is2NF = true;
  for (const fd of fds) {
    for (const rightAttr of fd.right) {
      if (nonPrimeAttributes.includes(rightAttr)) {
        // Check if fd.left is a proper subset of ANY candidate key
        for (const key of keys) {
          const isSubset = fd.left.every((a) => key.includes(a));
          const isProperSubset = isSubset && fd.left.length < key.length;
          if (isProperSubset) {
            is2NF = false;
            violations2NF.push(
              `PTH ${fd.left.join('')} → ${rightAttr}: Thuộc tính không khóa '${rightAttr}' phụ thuộc bộ phận vào tập con thực sự {${fd.left.join(', ')}} của khóa {${key.join(', ')}}`
            );
          }
        }
      }
    }
  }

  // Check 3NF: For every X -> A, either X is a superkey OR A is prime
  let is3NF = is2NF;
  const isSuperkey = (X: string[]) => {
    const { closure } = computeClosure(X, fds);
    return allAttributes.every((a) => closure.includes(a));
  };

  for (const fd of fds) {
    const xIsSuper = isSuperkey(fd.left);
    for (const a of fd.right) {
      if (!fd.left.includes(a)) {
        const aIsPrime = primeAttributes.includes(a);
        if (!xIsSuper && !aIsPrime) {
          is3NF = false;
          violations3NF.push(
            `PTH ${fd.left.join('')} → ${a}: Vế trái {${fd.left.join(', ')}} không phải là siêu khóa VÀ vế phải '${a}' không phải là thuộc tính khóa`
          );
        }
      }
    }
  }

  // Check BCNF: For every X -> A (A not in X), X must be a superkey
  let isBCNF = is3NF;
  for (const fd of fds) {
    const xIsSuper = isSuperkey(fd.left);
    for (const a of fd.right) {
      if (!fd.left.includes(a)) {
        if (!xIsSuper) {
          isBCNF = false;
          violationsBCNF.push(
            `PTH ${fd.left.join('')} → ${a}: Vế trái {${fd.left.join(', ')}} không phải là siêu khóa`
          );
        }
      }
    }
  }

  let highestNormalForm: '1NF' | '2NF' | '3NF' | 'BCNF' = '1NF';
  if (isBCNF) highestNormalForm = 'BCNF';
  else if (is3NF) highestNormalForm = '3NF';
  else if (is2NF) highestNormalForm = '2NF';

  return {
    highestNormalForm,
    is1NF,
    is2NF,
    is3NF,
    isBCNF,
    violations2NF,
    violations3NF,
    violationsBCNF,
    explanations,
  };
}
