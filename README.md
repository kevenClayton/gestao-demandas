# Sistema de Gestão de Demandas (Tickets)

Um sistema completo de gestão de demandas desenvolvido com Laravel 12 + Vue.js 3 + Shadcn/UI, inspirado no layout do protótipo V0. O sistema oferece uma interface moderna e intuitiva para gerenciar solicitações através de múltiplas fases com controle de responsáveis, checklists, prazos e interações com clientes.

## 🚀 Características Principais

- **Interface Kanban**: Visualização em colunas por fase (Descrição, Em Progresso, A Fazer, Testando, Publicado)
- **Dashboard Analítico**: Estatísticas em tempo real com gráficos e métricas
- **Sistema de Checklists**: Templates por fase com aplicação automática
- **Interações com Cliente**: Sistema de chat interno/externo 
- **Gestão de Equipes**: Organização por equipes com cores personalizáveis
- **Sistema de Prioridades**: Baixa, Média, Alta com ordenação visual
- **Controle de Permissões**: Roles (Admin, Manager, User, Client) com políticas de acesso
- **Múltiplas Origens**: Sistema, E-mail, WhatsApp, Formulário, Outros
- **Histórico de Versões**: Controle completo de alterações
- **Interface Responsiva**: Adaptável para desktop e mobile

## 🛠️ Tecnologias Utilizadas

- **Backend**: Laravel 12.x
- **Frontend**: Vue.js 3 + TypeScript + Inertia.js
- **UI Components**: Shadcn/UI para Vue
- **Styling**: Tailwind CSS v4
- **Banco de Dados**: PostgreSQL/MySQL (com suporte a UUID)
- **Autenticação**: Laravel Fortify + Two-Factor Authentication
- **Filas**: Laravel Queue (Redis recomendado)
- **Cache**: Redis (opcional)

## 📋 Pré-requisitos

- PHP 8.2+
- Composer 2.x
- Node.js 18+
- PostgreSQL 14+ ou MySQL 8+
- Redis (opcional, mas recomendado)

## ⚙️ Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd sistema-gestao-demandas
   ```

2. **Instale as dependências**
   ```bash
   composer install
   npm install
   ```

3. **Configure o ambiente**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configure o banco de dados no `.env`**
   ```env
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=demandas
   DB_USERNAME=postgres
   DB_PASSWORD=sua_senha
   ```

5. **Execute as migrações e seeders**
   ```bash
   php artisan migrate --seed
   ```

6. **Compile os assets**
   ```bash
   npm run build
   ```

7. **Inicie o servidor**
   ```bash
   php artisan serve
   ```

8. **Acesse o sistema**
   - URL: `http://localhost:8000/dashboard`
   - Login: `admin@demandas.com`
   - Senha: `password`

## 👤 Usuários Padrão

O sistema vem com usuários pré-configurados para teste:

| Nome | Email | Role | Senha |
|------|-------|------|-------|
| Administrador | admin@demandas.com | Admin | password |
| João Silva | joao@demandas.com | Manager | password |
| Maria Santos | maria@demandas.com | User | password |

## 🏗️ Estrutura do Sistema

### Entidades Principais

- **Demandas**: Tickets/solicitações com fases, prioridades e prazos
- **Equipes**: Organização por setores com cores personalizáveis  
- **Checklists**: Items verificáveis por fase com templates
- **Interações**: Sistema de chat/comunicação cliente-equipe
- **Usuários**: Sistema de autenticação com roles e permissões

### Fases do Processo

1. **Descrição**: Documentação inicial e definição de escopo
2. **Em Progresso**: Desenvolvimento ativo da solicitação
3. **A Fazer**: Revisão e preparação para testes
4. **Testando**: Validação e homologação
5. **Publicado**: Deploy e entrega final

### Níveis de Permissão

- **Admin**: Acesso total ao sistema
- **Manager**: Gerencia equipe e demandas 
- **User**: Visualiza e edita demandas atribuídas
- **Client**: Acesso apenas às suas demandas

## 📊 Funcionalidades Principais

### Dashboard
- Total de demandas por status
- Gráficos de distribuição por fase/equipe
- Demandas recentes e interações
- Métricas de performance

### Quadro Kanban  
- Visualização em colunas por fase
- Filtros por equipe e busca global
- Cards com informações detalhadas
- Criação rápida de demandas

### Gestão de Checklists
- Templates pré-configurados por fase
- Aplicação automática em novas demandas
- Controle de progresso por fase
- Marcação individual ou em lote

### Sistema de Interações
- Chat integrado por demanda
- Mensagens internas/externas
- Histórico completo de comunicações
- Notificações em tempo real

## 🔧 Configuração Avançada

### Cache Redis
```env
CACHE_DRIVER=redis
SESSION_DRIVER=redis
QUEUE_CONNECTION=redis
```

### Filas de Processamento
```bash
php artisan queue:work --tries=3 --timeout=60
```

### Configuração de E-mail
```env
MAIL_MAILER=smtp
MAIL_HOST=seu-smtp-host
MAIL_PORT=587
MAIL_USERNAME=seu-email
MAIL_PASSWORD=sua-senha
MAIL_ENCRYPTION=tls
```

## 🧪 Testes

Execute os testes automatizados:

```bash
php artisan test
```

## 📁 Estrutura de Arquivos

```
app/
├── Filament/
│   ├── Pages/          # Páginas customizadas (Kanban)
│   ├── Resources/      # CRUDs do Filament
│   └── Widgets/        # Widgets do dashboard
├── Models/             # Models Eloquent
├── Observers/          # Observers para automação
└── Policies/           # Políticas de autorização

database/
├── migrations/         # Estrutura do banco
└── seeders/           # Dados iniciais

resources/
└── views/filament/    # Views customizadas
```

## 🔄 Fluxo de Trabalho

1. **Criação**: Nova demanda é criada com fase "Descrição"
2. **Templates**: Checklists são aplicados automaticamente
3. **Atribuição**: Responsáveis são designados para a demanda  
4. **Progresso**: Demanda avança pelas fases do processo
5. **Interações**: Comunicação contínua com cliente via chat
6. **Conclusão**: Entrega final na fase "Publicado"

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Para suporte ou dúvidas:
- Abra uma [issue](../../issues) no GitHub
- Entre em contato via [email](mailto:contato@exemplo.com)

---

**Desenvolvido com ❤️ usando Laravel + Filament**
