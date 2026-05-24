-- =============================================================
-- SAVE — Sistema de Alerta y Valoración del Estudiante
-- Esquema de base de datos para Supabase PostgreSQL
-- UPIIG — Instituto Politécnico Nacional
-- =============================================================

-- Extensión para UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================
-- TABLA: carreras (catálogo)
-- =============================================================
CREATE TABLE carreras (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO carreras (nombre) VALUES
  ('Ingeniería Aeronáutica'),
  ('Ingeniería Industrial'),
  ('Ingeniería en Sistemas Automotrices');

-- =============================================================
-- TABLA: usuarios (extends auth.users de Supabase)
-- =============================================================
CREATE TABLE usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nombre_completo VARCHAR(200) NOT NULL,
  boleta VARCHAR(50) UNIQUE NOT NULL,
  correo VARCHAR(255) UNIQUE NOT NULL,
  carrera_id UUID REFERENCES carreras(id),
  semestre INTEGER CHECK (semestre BETWEEN 1 AND 12),
  grupo VARCHAR(10),
  rol VARCHAR(20) NOT NULL DEFAULT 'estudiante' CHECK (rol IN ('estudiante', 'profesor', 'administrador')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- TABLA: materias
-- =============================================================
CREATE TABLE materias (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre VARCHAR(200) NOT NULL,
  codigo VARCHAR(20) UNIQUE NOT NULL,
  carrera_id UUID REFERENCES carreras(id),
  creditos INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- TABLA: examenes
-- =============================================================
CREATE TABLE examenes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  materia_id UUID NOT NULL REFERENCES materias(id) ON DELETE CASCADE,
  titulo VARCHAR(200) NOT NULL,
  tipo VARCHAR(30) NOT NULL CHECK (tipo IN ('diagnostico', 'parcial', 'final', 'unidad', 'previo')),
  duracion_minutos INTEGER NOT NULL,
  created_by UUID REFERENCES usuarios(id),
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- TABLA: preguntas
-- =============================================================
CREATE TABLE preguntas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  examen_id UUID NOT NULL REFERENCES examenes(id) ON DELETE CASCADE,
  pregunta TEXT NOT NULL,
  opciones JSONB NOT NULL,
  indice_correcto INTEGER NOT NULL,
  tema VARCHAR(100) NOT NULL,
  dificultad VARCHAR(10) DEFAULT 'media' CHECK (dificultad IN ('facil', 'media', 'dificil')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- TABLA: intentos (resultados de exámenes)
-- =============================================================
CREATE TABLE intentos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  estudiante_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  examen_id UUID NOT NULL REFERENCES examenes(id) ON DELETE CASCADE,
  puntuacion INTEGER NOT NULL,
  total_preguntas INTEGER NOT NULL,
  porcentaje DECIMAL(5,2) NOT NULL,
  tiempo_segundos INTEGER NOT NULL,
  respuestas JSONB NOT NULL,
  temas JSONB NOT NULL,
  fecha TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- TABLA: alertas academicas
-- =============================================================
CREATE TABLE alertas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  estudiante_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  examen_id UUID REFERENCES examenes(id) ON DELETE SET NULL,
  nivel VARCHAR(10) NOT NULL CHECK (nivel IN ('bajo', 'medio', 'alto')),
  mensaje TEXT NOT NULL,
  temas TEXT[] DEFAULT '{}',
  leida BOOLEAN DEFAULT false,
  fecha TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- TABLA: estadisticas_grupales
-- =============================================================
CREATE TABLE estadisticas_grupales (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  materia_id UUID REFERENCES materias(id) ON DELETE CASCADE,
  promedio DECIMAL(5,2),
  porcentaje_aprobacion DECIMAL(5,2),
  total_estudiantes INTEGER,
  preguntas_mas_falladas JSONB DEFAULT '[]',
  fecha_calculo TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- TABLA: correos_enviados
-- =============================================================
CREATE TABLE correos_enviados (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  destinatario VARCHAR(255) NOT NULL,
  asunto VARCHAR(300) NOT NULL,
  tipo VARCHAR(30) NOT NULL CHECK (tipo IN ('resultado_estudiante', 'reporte_profesor', 'alerta', 'recuperacion')),
  intento_id UUID REFERENCES intentos(id) ON DELETE SET NULL,
  enviado BOOLEAN DEFAULT true,
  fecha TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- INDICES
-- =============================================================
CREATE INDEX idx_intentos_estudiante ON intentos(estudiante_id);
CREATE INDEX idx_intentos_examen ON intentos(examen_id);
CREATE INDEX idx_alertas_estudiante ON alertas(estudiante_id);
CREATE INDEX idx_examenes_materia ON examenes(materia_id);
CREATE INDEX idx_preguntas_examen ON preguntas(examen_id);
CREATE INDEX idx_usuarios_carrera ON usuarios(carrera_id);
CREATE INDEX idx_usuarios_rol ON usuarios(rol);
