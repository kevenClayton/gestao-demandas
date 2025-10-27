-- Insert sample users
INSERT INTO users (id, name, email, avatar_url) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Keven Clayton', 'keven@example.com', NULL),
  ('550e8400-e29b-41d4-a716-446655440002', 'Maria Silva', 'maria@example.com', NULL),
  ('550e8400-e29b-41d4-a716-446655440003', 'João Santos', 'joao@example.com', NULL),
  ('550e8400-e29b-41d4-a716-446655440004', 'Ana Costa', 'ana@example.com', NULL)
ON CONFLICT (email) DO NOTHING;

-- Insert sample demands
INSERT INTO demands (id, title, description, stage, priority, created_by) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', 'Documentação Técnica – API de Cupons de Desconto', 'Criar documentação completa da API de cupons incluindo endpoints, estrutura de dados e exemplos de uso.', 'a_fazer', 'alta', '550e8400-e29b-41d4-a716-446655440001'),
  ('650e8400-e29b-41d4-a716-446655440002', 'Implementar Sistema de Notificações', 'Desenvolver sistema de notificações em tempo real para alertas de demandas.', 'descricao', 'media', '550e8400-e29b-41d4-a716-446655440002'),
  ('650e8400-e29b-41d4-a716-446655440003', 'Refatoração do Módulo de Pagamentos', 'Melhorar performance e adicionar novos métodos de pagamento.', 'testando', 'alta', '550e8400-e29b-41d4-a716-446655440003'),
  ('650e8400-e29b-41d4-a716-446655440004', 'Dashboard de Analytics', 'Criar dashboard com métricas e gráficos de uso do sistema.', 'descricao', 'baixa', '550e8400-e29b-41d4-a716-446655440004'),
  ('650e8400-e29b-41d4-a716-446655440005', 'Integração com API Externa', 'Integrar sistema com API de terceiros para sincronização de dados.', 'a_fazer', 'media', '550e8400-e29b-41d4-a716-446655440001')
ON CONFLICT (id) DO NOTHING;

-- Assign responsibles to demands
INSERT INTO demand_responsibles (demand_id, user_id) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001'),
  ('650e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002'),
  ('650e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003'),
  ('650e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001'),
  ('650e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004')
ON CONFLICT (demand_id, user_id) DO NOTHING;

-- Insert sample checklists
INSERT INTO checklists (demand_id, title, is_completed, position) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', 'Definir estrutura de endpoints', TRUE, 1),
  ('650e8400-e29b-41d4-a716-446655440001', 'Documentar modelos de dados', TRUE, 2),
  ('650e8400-e29b-41d4-a716-446655440001', 'Criar exemplos de requisições', TRUE, 3),
  ('650e8400-e29b-41d4-a716-446655440001', 'Adicionar códigos de erro', TRUE, 4),
  ('650e8400-e29b-41d4-a716-446655440001', 'Revisar documentação', TRUE, 5),
  ('650e8400-e29b-41d4-a716-446655440001', 'Testar endpoints documentados', FALSE, 6),
  ('650e8400-e29b-41d4-a716-446655440001', 'Adicionar autenticação', FALSE, 7),
  ('650e8400-e29b-41d4-a716-446655440001', 'Documentar rate limits', FALSE, 8),
  ('650e8400-e29b-41d4-a716-446655440001', 'Criar guia de início rápido', FALSE, 9),
  ('650e8400-e29b-41d4-a716-446655440001', 'Publicar documentação', FALSE, 10)
ON CONFLICT DO NOTHING;

-- Insert stage progress
INSERT INTO stage_progress (demand_id, stage, progress_percentage, notes) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', 'a_fazer', 80, 'Documentação base completa, faltam detalhes de autenticação')
ON CONFLICT DO NOTHING;

-- Insert client interactions
INSERT INTO client_interactions (demand_id, user_id, message, is_internal) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002', 'Precisamos incluir exemplos em Python e JavaScript na documentação.', FALSE),
  ('650e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Entendido, vou adicionar os exemplos em ambas as linguagens.', TRUE)
ON CONFLICT DO NOTHING;
