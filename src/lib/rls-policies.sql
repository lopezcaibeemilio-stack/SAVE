-- =============================================================
-- SAVE — Row Level Security Policies para Supabase
-- =============================================================

-- Habilitar RLS en todas las tablas
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE materias ENABLE ROW LEVEL SECURITY;
ALTER TABLE examenes ENABLE ROW LEVEL SECURITY;
ALTER TABLE preguntas ENABLE ROW LEVEL SECURITY;
ALTER TABLE intentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE alertas ENABLE ROW LEVEL SECURITY;
ALTER TABLE estadisticas_grupales ENABLE ROW LEVEL SECURITY;
ALTER TABLE correos_enviados ENABLE ROW LEVEL SECURITY;

-- =============================================================
-- POLICIES: usuarios
-- =============================================================

-- Los usuarios pueden leer su propio perfil
CREATE POLICY "usuarios_select_own" ON usuarios
  FOR SELECT USING (auth.uid() = id);

-- Los profesores pueden leer todos los estudiantes
CREATE POLICY "usuarios_select_profesor" ON usuarios
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol IN ('profesor', 'administrador'))
  );

-- Los administradores pueden insertar/actualizar
CREATE POLICY "usuarios_insert_admin" ON usuarios
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol = 'administrador')
  );

CREATE POLICY "usuarios_update_own" ON usuarios
  FOR UPDATE USING (auth.uid() = id);

-- =============================================================
-- POLICIES: materias
-- =============================================================

-- Todos los usuarios autenticados pueden leer materias
CREATE POLICY "materias_select_all" ON materias
  FOR SELECT USING (auth.role() = 'authenticated');

-- Solo administradores pueden modificar
CREATE POLICY "materias_insert_admin" ON materias
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol = 'administrador')
  );

CREATE POLICY "materias_update_admin" ON materias
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol = 'administrador')
  );

-- =============================================================
-- POLICIES: examenes
-- =============================================================

-- Todos los autenticados pueden leer exámenes
CREATE POLICY "examenes_select_all" ON examenes
  FOR SELECT USING (auth.role() = 'authenticated');

-- Profesores y administradores pueden crear/modificar
CREATE POLICY "examenes_insert_profesor" ON examenes
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol IN ('profesor', 'administrador'))
  );

CREATE POLICY "examenes_update_profesor" ON examenes
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol IN ('profesor', 'administrador'))
  );

-- =============================================================
-- POLICIES: preguntas
-- =============================================================

CREATE POLICY "preguntas_select_all" ON preguntas
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "preguntas_insert_profesor" ON preguntas
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol IN ('profesor', 'administrador'))
  );

CREATE POLICY "preguntas_update_profesor" ON preguntas
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol IN ('profesor', 'administrador'))
  );

-- =============================================================
-- POLICIES: intentos
-- =============================================================

-- Estudiantes solo ven sus propios intentos
CREATE POLICY "intentos_select_own" ON intentos
  FOR SELECT USING (estudiante_id = auth.uid());

-- Profesores ven todos los intentos
CREATE POLICY "intentos_select_profesor" ON intentos
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol IN ('profesor', 'administrador'))
  );

-- Estudiantes insertan sus propios intentos
CREATE POLICY "intentos_insert_own" ON intentos
  FOR INSERT WITH CHECK (estudiante_id = auth.uid());

-- =============================================================
-- POLICIES: alertas
-- =============================================================

-- Estudiantes ven sus propias alertas
CREATE POLICY "alertas_select_own" ON alertas
  FOR SELECT USING (estudiante_id = auth.uid());

-- Profesores ven todas las alertas
CREATE POLICY "alertas_select_profesor" ON alertas
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol IN ('profesor', 'administrador'))
  );

-- Sistema inserta alertas (service role)
CREATE POLICY "alertas_insert_system" ON alertas
  FOR INSERT WITH CHECK (true);

-- =============================================================
-- POLICIES: estadisticas_grupales
-- =============================================================

CREATE POLICY "estadisticas_select_all" ON estadisticas_grupales
  FOR SELECT USING (auth.role() = 'authenticated');

-- =============================================================
-- FUNCIÓN: actualizar updated_at
-- =============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER usuarios_updated_at
  BEFORE UPDATE ON usuarios
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
