import { Exam, Subject, Question, ExamAttempt, StudentStats, GroupStats, User, AcademicAlert, CAREERS } from "./types";

export const careersList = [...CAREERS] as string[];

export const mockQuestions: Record<string, Question[]> = {
  "calculo": [
    { id: "c1", text: "¿Cuál es la derivada de f(x) = 3x²?", options: ["6x", "3x", "6x²", "2x"], correctIndex: 0, topic: "Derivadas", difficulty: "easy" },
    { id: "c2", text: "∫(2x)dx es igual a:", options: ["x² + C", "2x² + C", "x + C", "2 + C"], correctIndex: 0, topic: "Integrales", difficulty: "easy" },
    { id: "c3", text: "Límite cuando x→0 de sen(x)/x:", options: ["0", "1", "∞", "No existe"], correctIndex: 1, topic: "Límites", difficulty: "medium" },
    { id: "c4", text: "¿Cuál es la regla de la cadena?", options: ["f(g(x))' = f'(g(x))·g'(x)", "(fg)' = f'g + fg'", "(f/g)' = (f'g - fg')/g²", "f' = 0"], correctIndex: 0, topic: "Derivadas", difficulty: "medium" },
    { id: "c5", text: "∫₀¹ x² dx =", options: ["1/3", "1/2", "1", "0"], correctIndex: 0, topic: "Integrales", difficulty: "medium" },
  ],
  "algebra": [
    { id: "a1", text: "¿Cuál es el determinante de [[1,0],[0,1]]?", options: ["0", "1", "2", "-1"], correctIndex: 1, topic: "Matrices", difficulty: "easy" },
    { id: "a2", text: "Solución de x² - 5x + 6 = 0:", options: ["2 y 3", "1 y 6", "-2 y -3", "5 y -1"], correctIndex: 0, topic: "Ecuaciones", difficulty: "easy" },
    { id: "a3", text: "¿Qué es un espacio vectorial?", options: ["Conjunto con suma y producto escalar", "Conjunto de números", "Matriz de 2x2", "Ecuación lineal"], correctIndex: 0, topic: "Vectores", difficulty: "medium" },
    { id: "a4", text: "Rango de una matriz se refiere a:", options: ["Número de filas L.I.", "Número de columnas", "Determinante", "Traza"], correctIndex: 0, topic: "Matrices", difficulty: "hard" },
  ],
  "fisica": [
    { id: "f1", text: "F = ma es la ley de:", options: ["Newton", "Einstein", "Maxwell", "Faraday"], correctIndex: 0, topic: "Mecánica", difficulty: "easy" },
    { id: "f2", text: "Un objeto en caída libre acelera a:", options: ["9.8 m/s²", "0 m/s²", "1 m/s²", "100 m/s²"], correctIndex: 0, topic: "Mecánica", difficulty: "easy" },
    { id: "f3", text: "Ley de la conservación de la energía:", options: ["No se crea ni destruye", "Solo se destruye", "Solo se crea", "Variable"], correctIndex: 0, topic: "Energía", difficulty: "medium" },
    { id: "f4", text: "¿Qué establece la segunda ley de Newton?", options: ["F = ma", "E = mc²", "V = IR", "P = F/A"], correctIndex: 0, topic: "Mecánica", difficulty: "easy" },
  ],
  "programacion": [
    { id: "p1", text: "¿Qué imprime console.log(typeof 42)?", options: ["number", "string", "object", "undefined"], correctIndex: 0, topic: "Tipos", difficulty: "easy" },
    { id: "p2", text: "¿Qué es una variable?", options: ["Espacio de memoria con nombre", "Un número", "Una función", "Un archivo"], correctIndex: 0, topic: "Fundamentos", difficulty: "easy" },
    { id: "p3", text: "¿Qué estructura repite un bloque?", options: ["for", "if", "else", "switch"], correctIndex: 0, topic: "Control", difficulty: "easy" },
  ],
  "quimica": [
    { id: "q1", text: "¿Cuál es el símbolo del oxígeno?", options: ["O", "Ox", "Om", "Oy"], correctIndex: 0, topic: "Elementos", difficulty: "easy" },
    { id: "q2", text: "pH neutro es igual a:", options: ["7", "0", "14", "1"], correctIndex: 0, topic: "Ácidos", difficulty: "easy" },
    { id: "q3", text: "Enlace iónico implica:", options: ["Transferencia de electrones", "Compartir electrones", "Fusión nuclear", "Ninguna"], correctIndex: 0, topic: "Enlaces", difficulty: "medium" },
  ],
  "comunicacion": [
    { id: "cm1", text: "¿Qué es una tesis?", options: ["Afirmación fundamentada", "Pregunta", "Resumen", "Opinión"], correctIndex: 0, topic: "Argumentación", difficulty: "easy" },
    { id: "cm2", text: "Formato APA se usa para:", options: ["Citar fuentes", "Dibujar", "Programar", "Cantar"], correctIndex: 0, topic: "Redacción", difficulty: "easy" },
  ],
};

export const mockSubjects: Subject[] = [
  { id: "calculo", name: "Cálculo Diferencial e Integral", code: "CAL101", professor: "Dr. García", credits: 10, progress: 75, grade: 85, color: "#00B4D8" },
  { id: "algebra", name: "Álgebra Lineal", code: "ALG201", professor: "Mtra. López", credits: 8, progress: 60, grade: 78, color: "#7C3AED" },
  { id: "fisica", name: "Física Clásica", code: "FIS101", professor: "Dr. Martínez", credits: 9, progress: 45, grade: 70, color: "#F59E0B" },
  { id: "programacion", name: "Fundamentos de Programación", code: "PROG101", professor: "Ing. Hernández", credits: 8, progress: 90, grade: 92, color: "#22C55E" },
  { id: "quimica", name: "Química General", code: "QUI101", professor: "Dra. Rodríguez", credits: 7, progress: 30, grade: 65, color: "#EF4444" },
  { id: "comunicacion", name: "Comunicación Científica", code: "COM101", professor: "Mtra. Torres", credits: 4, progress: 80, grade: 88, color: "#EC4899" },
];

export const mockPrevios: Exam[] = [
  {
    id: "pv1", title: "Examen Previo - Cálculo Diferencial", subjectId: "calculo", subjectName: "Cálculo Diferencial e Integral",
    type: "previo", duration: 30, questions: mockQuestions["calculo"], totalQuestions: 5,
  },
  {
    id: "pv2", title: "Examen Previo - Álgebra Lineal", subjectId: "algebra", subjectName: "Álgebra Lineal",
    type: "previo", duration: 25, questions: mockQuestions["algebra"], totalQuestions: 4,
  },
  {
    id: "pv3", title: "Examen Previo - Física Clásica", subjectId: "fisica", subjectName: "Física Clásica",
    type: "previo", duration: 20, questions: mockQuestions["fisica"], totalQuestions: 4,
  },
  {
    id: "pv4", title: "Examen Previo - Programación", subjectId: "programacion", subjectName: "Fundamentos de Programación",
    type: "previo", duration: 20, questions: mockQuestions["programacion"], totalQuestions: 3,
  },
  {
    id: "pv5", title: "Examen Previo - Química General", subjectId: "quimica", subjectName: "Química General",
    type: "previo", duration: 20, questions: mockQuestions["quimica"], totalQuestions: 3,
  },
  {
    id: "pv6", title: "Examen Previo - Comunicación Científica", subjectId: "comunicacion", subjectName: "Comunicación Científica",
    type: "previo", duration: 15, questions: mockQuestions["comunicacion"], totalQuestions: 2,
  },
];

export const mockExams: Exam[] = [
  {
    id: "ex1", title: "Diagnóstico de Cálculo", subjectId: "calculo", subjectName: "Cálculo Diferencial e Integral",
    type: "diagnostic", duration: 30, questions: mockQuestions["calculo"], totalQuestions: 5,
  },
  {
    id: "ex2", title: "Examen Parcial 1 - Álgebra", subjectId: "algebra", subjectName: "Álgebra Lineal",
    type: "partial", duration: 25, questions: mockQuestions["algebra"], totalQuestions: 4,
  },
  {
    id: "ex3", title: "Examen Final - Física", subjectId: "fisica", subjectName: "Física Clásica",
    type: "final", duration: 20, questions: mockQuestions["fisica"], totalQuestions: 3,
  },
  {
    id: "ex4", title: "Evaluación Programación", subjectId: "programacion", subjectName: "Fundamentos de Programación",
    type: "unit", duration: 20, questions: mockQuestions["programacion"], totalQuestions: 3,
  },
  {
    id: "ex5", title: "Diagnóstico Química", subjectId: "quimica", subjectName: "Química General",
    type: "diagnostic", duration: 20, questions: mockQuestions["quimica"], totalQuestions: 3,
  },
];

export const mockAttempts: ExamAttempt[] = [
  { id: "at1", examId: "ex1", userId: "1", score: 4, total: 5, percentage: 80, duration: 15, date: "2026-05-10", answers: [0, 0, 1, 0, 0], topics: { "Derivadas": { correct: 2, total: 2 }, "Integrales": { correct: 1, total: 2 }, "Límites": { correct: 1, total: 1 } } },
  { id: "at2", examId: "ex2", userId: "1", score: 3, total: 4, percentage: 75, duration: 20, date: "2026-05-12", answers: [1, 0, 0, 0], topics: { "Matrices": { correct: 1, total: 2 }, "Ecuaciones": { correct: 1, total: 1 }, "Vectores": { correct: 1, total: 1 } } },
  { id: "at3", examId: "ex4", userId: "1", score: 3, total: 3, percentage: 100, duration: 10, date: "2026-05-15", answers: [0, 0, 0], topics: { "Tipos": { correct: 1, total: 1 }, "Fundamentos": { correct: 1, total: 1 }, "Control": { correct: 1, total: 1 } } },
  { id: "at4", examId: "pv1", userId: "1", score: 3, total: 5, percentage: 60, duration: 18, date: "2026-05-18", answers: [0, 0, 2, 0, 0], topics: { "Derivadas": { correct: 1, total: 2 }, "Integrales": { correct: 1, total: 2 }, "Límites": { correct: 1, total: 1 } } },
  { id: "at5", examId: "pv3", userId: "1", score: 2, total: 4, percentage: 50, duration: 14, date: "2026-05-20", answers: [0, 0, 1, 0], topics: { "Mecánica": { correct: 2, total: 3 }, "Energía": { correct: 0, total: 1 } } },
];

export const mockAlerts: AcademicAlert[] = [
  { id: "al1", userId: "1", examId: "pv3", level: "high", message: "Rendimiento crítico en Física. Múltiples temas con bajo dominio.", topics: ["Energía", "Mecánica"], date: "2026-05-20", read: false },
  { id: "al2", userId: "1", examId: "pv1", level: "medium", message: "Dificultad en Integrales. Se recomienda reforzar práctica.", topics: ["Integrales"], date: "2026-05-18", read: true },
];

export function createStudentStats(): StudentStats {
  const total = mockAttempts.reduce((acc, a) => acc + a.percentage, 0);
  const count = mockAttempts.length;
  const weakTopics: string[] = [];
  const strongTopics: string[] = [];

  mockAttempts.forEach(a => {
    Object.entries(a.topics).forEach(([topic, data]) => {
      if (data.correct / data.total < 0.6 && !weakTopics.includes(topic)) weakTopics.push(topic);
      else if (data.correct / data.total >= 0.8 && !strongTopics.includes(topic)) strongTopics.push(topic);
    });
  });

  const avg = count > 0 ? Math.round(total / count) : 0;
  let riskLevel: "low" | "medium" | "high" = "low";
  if (avg < 60 || weakTopics.length >= 3) riskLevel = "high";
  else if (avg < 75 || weakTopics.length >= 2) riskLevel = "medium";

  return {
    average: avg,
    totalExams: count,
    timeAverage: count > 0 ? Math.round(mockAttempts.reduce((a, e) => a + e.duration, 0) / count) : 0,
    strongTopics: [...new Set(strongTopics)],
    weakTopics: [...new Set(weakTopics)],
    evolution: mockAttempts.map(a => ({ date: a.date, score: a.percentage })),
    subjectGrades: mockSubjects.map(s => ({ name: s.name, grade: s.grade, color: s.color })),
    alerts: mockAlerts,
    riksLevel: riskLevel,
  };
}

export const mockUsers: User[] = [
  { id: "1", name: "Carlos Mendoza", email: "cmendoza@upiig.ipn.mx", role: "student", boleta: "2024UPIIG001", career: "Ingeniería Aeronáutica", semester: 2, group: "1AV1" },
  { id: "2", name: "Dr. García", email: "jgarciam@ipn.mx", role: "professor" },
  { id: "3", name: "Admin SAVE", email: "admin@save.upiig.ipn.mx", role: "admin" },
];

export const mockGroupStats: GroupStats = {
  average: 78,
  passRate: 72,
  hardestQuestions: [
    { question: "Límite cuando x→0 de sen(x)/x", failRate: 65 },
    { question: "¿Qué es un espacio vectorial?", failRate: 58 },
    { question: "Enlace iónico implica:", failRate: 45 },
  ],
  gradeDistribution: [
    { range: "0-59", count: 8 },
    { range: "60-69", count: 12 },
    { range: "70-79", count: 18 },
    { range: "80-89", count: 15 },
    { range: "90-100", count: 7 },
  ],
  comparison: [
    { group: "1AV1", average: 72 },
    { group: "1AV2", average: 78 },
    { group: "1IV1", average: 65 },
    { group: "1SV1", average: 81 },
  ],
  criticalSubjects: [
    { name: "Cálculo", avgGrade: 68, color: "#EF4444" },
    { name: "Física", avgGrade: 65, color: "#F59E0B" },
    { name: "Química", avgGrade: 72, color: "#7C3AED" },
  ],
  studentsAtRisk: 8,
};
