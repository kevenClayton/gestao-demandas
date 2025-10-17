# Sistema de Gestão de Demandas (Tickets)
## Especificação Técnica Completa para Implementação com Laravel + Filament

---

## 1. Visão Geral do Sistema

### 1.1 Objetivo
Sistema completo de gestão de demandas (tickets) com interface moderna e intuitiva, permitindo gerenciamento de solicitações através de múltiplas fases, com controle de responsáveis, checklists, prazos e interações com clientes.

### 1.2 Tecnologias Recomendadas
- **Backend**: Laravel 11.x
- **Admin Panel**: Filament 3.x
- **Banco de Dados**: PostgreSQL ou MySQL
- **Frontend**: Livewire 3.x (integrado com Filament)
- **Autenticação**: Laravel Sanctum ou Jetstream
- **Filas**: Redis + Laravel Queue
- **Storage**: Laravel Storage (S3 ou local)

---

## 2. Estrutura do Banco de Dados

### 2.1 Tabela: users
\`\`\`sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL
);
\`\`\`

### 2.2 Tabela: teams
\`\`\`sql
CREATE TABLE teams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    color VARCHAR(7) NOT NULL DEFAULT '#3b82f6',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL
);
\`\`\`

### 2.3 Tabela: demands
\`\`\`sql
CREATE TABLE demands (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(500) NOT NULL,
    description TEXT,
    stage VARCHAR(50) NOT NULL DEFAULT 'descricao',
    priority VARCHAR(20) NOT NULL DEFAULT 'media',
    priority_order INTEGER DEFAULT 0,
    team_id UUID REFERENCES teams(id) ON DELETE SET NULL,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    origin VARCHAR(50) DEFAULT 'sistema',
    general_deadline TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    CHECK (stage IN ('descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado')),
    CHECK (priority IN ('baixa', 'media', 'alta')),
    CHECK (origin IN ('sistema', 'email', 'whatsapp', 'formulario', 'outros'))
);

CREATE INDEX idx_demands_stage ON demands(stage);
CREATE INDEX idx_demands_team ON demands(team_id);
CREATE INDEX idx_demands_priority ON demands(priority);
CREATE INDEX idx_demands_created_at ON demands(created_at DESC);
\`\`\`

### 2.4 Tabela: demand_responsibles
\`\`\`sql
CREATE TABLE demand_responsibles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    demand_id UUID REFERENCES demands(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(demand_id, user_id)
);

CREATE INDEX idx_demand_responsibles_demand ON demand_responsibles(demand_id);
CREATE INDEX idx_demand_responsibles_user ON demand_responsibles(user_id);
\`\`\`

### 2.5 Tabela: phase_data
\`\`\`sql
CREATE TABLE phase_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    demand_id UUID REFERENCES demands(id) ON DELETE CASCADE,
    stage VARCHAR(50) NOT NULL,
    progress_percentage INTEGER DEFAULT 0,
    deadline TIMESTAMP NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(demand_id, stage),
    CHECK (stage IN ('descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado')),
    CHECK (progress_percentage >= 0 AND progress_percentage <= 100)
);

CREATE INDEX idx_phase_data_demand ON phase_data(demand_id);
\`\`\`

### 2.6 Tabela: checklists
\`\`\`sql
CREATE TABLE checklists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    demand_id UUID REFERENCES demands(id) ON DELETE CASCADE,
    stage VARCHAR(50) NOT NULL,
    title VARCHAR(500) NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    
    CHECK (stage IN ('descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado'))
);

CREATE INDEX idx_checklists_demand ON checklists(demand_id);
CREATE INDEX idx_checklists_stage ON checklists(stage);
\`\`\`

### 2.7 Tabela: checklist_templates
\`\`\`sql
CREATE TABLE checklist_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    stage VARCHAR(50) NOT NULL,
    title VARCHAR(500) NOT NULL,
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CHECK (stage IN ('descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado'))
);

CREATE INDEX idx_checklist_templates_stage ON checklist_templates(stage);
\`\`\`

### 2.8 Tabela: client_interactions
\`\`\`sql
CREATE TABLE client_interactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    demand_id UUID REFERENCES demands(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CHECK (LENGTH(message) > 0)
);

CREATE INDEX idx_interactions_demand ON client_interactions(demand_id);
CREATE INDEX idx_interactions_created ON client_interactions(created_at DESC);
\`\`\`

### 2.9 Tabela: demand_versions (para histórico)
\`\`\`sql
CREATE TABLE demand_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    demand_id UUID REFERENCES demands(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    changes JSONB NOT NULL,
    version_number INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_versions_demand ON demand_versions(demand_id);
CREATE INDEX idx_versions_created ON demand_versions(created_at DESC);
\`\`\`

---

## 3. Modelos Laravel (Eloquent)

### 3.1 Model: User
\`\`\`php
<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class User extends Authenticatable
{
    use HasUuids, SoftDeletes;

    protected $fillable = [
        'name',
        'email',
        'password',
        'avatar_url',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    public function createdDemands()
    {
        return $this->hasMany(Demand::class, 'created_by');
    }

    public function assignedDemands()
    {
        return $this->belongsToMany(Demand::class, 'demand_responsibles');
    }

    public function interactions()
    {
        return $this->hasMany(ClientInteraction::class);
    }
}
\`\`\`

### 3.2 Model: Team
\`\`\`php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class Team extends Model
{
    use HasUuids, SoftDeletes;

    protected $fillable = [
        'name',
        'color',
    ];

    public function demands()
    {
        return $this->hasMany(Demand::class);
    }
}
\`\`\`

### 3.3 Model: Demand
\`\`\`php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class Demand extends Model
{
    use HasUuids, SoftDeletes;

    protected $fillable = [
        'title',
        'description',
        'stage',
        'priority',
        'priority_order',
        'team_id',
        'created_by',
        'origin',
        'general_deadline',
    ];

    protected $casts = [
        'general_deadline' => 'datetime',
    ];

    public function team()
    {
        return $this->belongsTo(Team::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function responsibles()
    {
        return $this->belongsToMany(User::class, 'demand_responsibles');
    }

    public function phaseData()
    {
        return $this->hasMany(PhaseData::class);
    }

    public function checklists()
    {
        return $this->hasMany(Checklist::class);
    }

    public function interactions()
    {
        return $this->hasMany(ClientInteraction::class);
    }

    public function versions()
    {
        return $this->hasMany(DemandVersion::class);
    }

    // Scopes
    public function scopeByStage($query, $stage)
    {
        return $query->where('stage', $stage);
    }

    public function scopeByTeam($query, $teamId)
    {
        return $query->where('team_id', $teamId);
    }

    public function scopeHighPriority($query)
    {
        return $query->where('priority', 'alta');
    }
}
\`\`\`

### 3.4 Model: PhaseData
\`\`\`php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class PhaseData extends Model
{
    use HasUuids;

    protected $fillable = [
        'demand_id',
        'stage',
        'progress_percentage',
        'deadline',
        'notes',
    ];

    protected $casts = [
        'deadline' => 'datetime',
    ];

    public function demand()
    {
        return $this->belongsTo(Demand::class);
    }
}
\`\`\`

### 3.5 Model: Checklist
\`\`\`php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Checklist extends Model
{
    use HasUuids;

    public $timestamps = false;

    protected $fillable = [
        'demand_id',
        'stage',
        'title',
        'is_completed',
        'position',
        'completed_at',
    ];

    protected $casts = [
        'is_completed' => 'boolean',
        'completed_at' => 'datetime',
        'created_at' => 'datetime',
    ];

    public function demand()
    {
        return $this->belongsTo(Demand::class);
    }
}
\`\`\`

### 3.6 Model: ChecklistTemplate
\`\`\`php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class ChecklistTemplate extends Model
{
    use HasUuids;

    protected $fillable = [
        'stage',
        'title',
        'position',
    ];
}
\`\`\`

### 3.7 Model: ClientInteraction
\`\`\`php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class ClientInteraction extends Model
{
    use HasUuids;

    public $timestamps = false;

    protected $fillable = [
        'demand_id',
        'user_id',
        'message',
        'is_internal',
    ];

    protected $casts = [
        'is_internal' => 'boolean',
        'created_at' => 'datetime',
    ];

    public function demand()
    {
        return $this->belongsTo(Demand::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
\`\`\`

---

## 4. Recursos Filament

### 4.1 DemandResource
\`\`\`php
<?php

namespace App\Filament\Resources;

use App\Filament\Resources\DemandResource\Pages;
use App\Models\Demand;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class DemandResource extends Resource
{
    protected static ?string $model = Demand::class;
    protected static ?string $navigationIcon = 'heroicon-o-ticket';
    protected static ?string $navigationLabel = 'Demandas';
    protected static ?string $modelLabel = 'Demanda';
    protected static ?string $pluralModelLabel = 'Demandas';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Informações Básicas')
                    ->schema([
                        Forms\Components\TextInput::make('title')
                            ->label('Título')
                            ->required()
                            ->maxLength(500),
                        
                        Forms\Components\RichEditor::make('description')
                            ->label('Descrição')
                            ->columnSpanFull(),
                        
                        Forms\Components\Select::make('team_id')
                            ->label('Equipe/Setor')
                            ->relationship('team', 'name')
                            ->searchable()
                            ->preload(),
                        
                        Forms\Components\Select::make('origin')
                            ->label('Origem')
                            ->options([
                                'sistema' => 'Sistema',
                                'email' => 'E-mail',
                                'whatsapp' => 'WhatsApp',
                                'formulario' => 'Formulário',
                                'outros' => 'Outros',
                            ])
                            ->required(),
                    ])
                    ->columns(2),

                Forms\Components\Section::make('Status e Prioridade')
                    ->schema([
                        Forms\Components\Select::make('stage')
                            ->label('Fase')
                            ->options([
                                'descricao' => 'Descrição',
                                'em_progresso' => 'Em Progresso',
                                'a_fazer' => 'A Fazer',
                                'testando' => 'Testando',
                                'publicado' => 'Publicado',
                            ])
                            ->required(),
                        
                        Forms\Components\Select::make('priority')
                            ->label('Prioridade')
                            ->options([
                                'baixa' => 'Baixa',
                                'media' => 'Média',
                                'alta' => 'Alta',
                            ])
                            ->required(),
                        
                        Forms\Components\DateTimePicker::make('general_deadline')
                            ->label('Prazo Geral'),
                    ])
                    ->columns(3),

                Forms\Components\Section::make('Responsáveis')
                    ->schema([
                        Forms\Components\Select::make('responsibles')
                            ->label('Responsáveis')
                            ->relationship('responsibles', 'name')
                            ->multiple()
                            ->searchable()
                            ->preload(),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('title')
                    ->label('Título')
                    ->searchable()
                    ->sortable()
                    ->limit(50),
                
                Tables\Columns\BadgeColumn::make('stage')
                    ->label('Fase')
                    ->colors([
                        'primary' => 'descricao',
                        'warning' => 'em_progresso',
                        'info' => 'a_fazer',
                        'secondary' => 'testando',
                        'success' => 'publicado',
                    ])
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'descricao' => 'Descrição',
                        'em_progresso' => 'Em Progresso',
                        'a_fazer' => 'A Fazer',
                        'testando' => 'Testando',
                        'publicado' => 'Publicado',
                    }),
                
                Tables\Columns\BadgeColumn::make('priority')
                    ->label('Prioridade')
                    ->colors([
                        'danger' => 'alta',
                        'warning' => 'media',
                        'success' => 'baixa',
                    ])
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'alta' => 'Alta',
                        'media' => 'Média',
                        'baixa' => 'Baixa',
                    }),
                
                Tables\Columns\TextColumn::make('team.name')
                    ->label('Equipe')
                    ->sortable(),
                
                Tables\Columns\TextColumn::make('origin')
                    ->label('Origem')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => ucfirst($state)),
                
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Criado em')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('stage')
                    ->label('Fase')
                    ->options([
                        'descricao' => 'Descrição',
                        'em_progresso' => 'Em Progresso',
                        'a_fazer' => 'A Fazer',
                        'testando' => 'Testando',
                        'publicado' => 'Publicado',
                    ]),
                
                Tables\Filters\SelectFilter::make('priority')
                    ->label('Prioridade')
                    ->options([
                        'alta' => 'Alta',
                        'media' => 'Média',
                        'baixa' => 'Baixa',
                    ]),
                
                Tables\Filters\SelectFilter::make('team')
                    ->label('Equipe')
                    ->relationship('team', 'name'),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->defaultSort('created_at', 'desc');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListDemands::route('/'),
            'create' => Pages\CreateDemand::route('/create'),
            'edit' => Pages\EditDemand::route('/{record}/edit'),
        ];
    }
}
\`\`\`

---

## 5. Funcionalidades Principais

### 5.1 Drag and Drop para Priorização
- Implementar ordenação por `priority_order`
- Usar Livewire Sortable ou biblioteca JavaScript
- Atualizar ordem ao arrastar demandas dentro da mesma fase

### 5.2 Sistema de Fases
- 5 fases: Descrição, Em Progresso, A Fazer, Testando, Publicado
- Badge mostrando fase atual da demanda
- Visualização de qualquer fase sem alterar o status
- Diálogo de confirmação ao avançar/retroceder fase

### 5.3 Checklists por Fase
- Cada fase tem checklists independentes
- Templates de checklist configuráveis
- Novos demands herdam checklists padrão
- Cálculo automático de progresso por fase

### 5.4 Gestão de Equipes/Setores
- CRUD completo de equipes
- Cores personalizáveis por equipe
- Filtro por equipe no sidebar

### 5.5 Dashboard Analítico
- Total de demandas
- Demandas por fase
- Demandas por prioridade
- Demandas por origem
- Demandas por equipe
- Demandas atrasadas
- Demandas recentes

### 5.6 Origem das Demandas
- Sistema, E-mail, WhatsApp, Formulário, Outros
- Ícones visuais para cada origem
- Filtros e relatórios por origem

### 5.7 Interações com Cliente
- Chat interno/externo
- Histórico completo de mensagens
- Timestamps de cada interação

### 5.8 Controle de Versões
- Histórico de alterações
- Versionamento automático
- Comparação entre versões

---

## 6. APIs e Endpoints

### 6.1 Demands API
\`\`\`
GET    /api/demands              - Listar demandas
POST   /api/demands              - Criar demanda
GET    /api/demands/{id}         - Detalhes da demanda
PUT    /api/demands/{id}         - Atualizar demanda
DELETE /api/demands/{id}         - Excluir demanda
PATCH  /api/demands/{id}/stage   - Alterar fase
PATCH  /api/demands/{id}/reorder - Reordenar prioridade
\`\`\`

### 6.2 Checklists API
\`\`\`
GET    /api/demands/{id}/checklists       - Listar checklists
POST   /api/demands/{id}/checklists       - Criar checklist
PATCH  /api/checklists/{id}/toggle        - Marcar/desmarcar
DELETE /api/checklists/{id}               - Excluir checklist
\`\`\`

### 6.3 Interactions API
\`\`\`
GET    /api/demands/{id}/interactions     - Listar interações
POST   /api/demands/{id}/interactions     - Adicionar interação
\`\`\`

---

## 7. Segurança e Permissões

### 7.1 Roles
- Admin: Acesso total
- Manager: Gerenciar equipe e demandas
- User: Visualizar e editar demandas atribuídas
- Client: Visualizar apenas suas demandas

### 7.2 Policies
\`\`\`php
// DemandPolicy.php
public function view(User $user, Demand $demand): bool
{
    return $user->isAdmin() 
        || $demand->responsibles->contains($user)
        || $demand->created_by === $user->id;
}

public function update(User $user, Demand $demand): bool
{
    return $user->isAdmin() 
        || $demand->responsibles->contains($user);
}
\`\`\`

---

## 8. Notificações

### 8.1 Eventos para Notificar
- Nova demanda criada
- Demanda atribuída a usuário
- Fase alterada
- Prazo próximo do vencimento
- Nova interação com cliente
- Checklist completado

### 8.2 Canais
- E-mail
- Notificações in-app
- WhatsApp (via API)

---

## 9. Performance e Otimização

### 9.1 Índices de Banco
- Índices em colunas de busca frequente
- Índices compostos para queries complexas

### 9.2 Cache
- Cache de estatísticas do dashboard
- Cache de listas de equipes e usuários

### 9.3 Eager Loading
\`\`\`php
Demand::with(['team', 'responsibles', 'phaseData', 'checklists'])
    ->get();
\`\`\`

---

## 10. Testes

### 10.1 Feature Tests
- Criar demanda
- Atualizar fase
- Adicionar checklist
- Reordenar demandas
- Adicionar interação

### 10.2 Unit Tests
- Cálculo de progresso
- Validação de dados
- Permissões

---

## 11. Deploy e Infraestrutura

### 11.1 Requisitos
- PHP 8.2+
- PostgreSQL 14+ ou MySQL 8+
- Redis
- Node.js 18+ (para build de assets)

### 11.2 Variáveis de Ambiente
\`\`\`env
APP_NAME="Sistema de Gestão de Demandas"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://demandas.exemplo.com

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=demandas
DB_USERNAME=postgres
DB_PASSWORD=senha_segura

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=null
MAIL_PASSWORD=null
\`\`\`

---

## 12. Documentação Adicional

### 12.1 Guia do Usuário
- Como criar uma demanda
- Como gerenciar checklists
- Como interagir com clientes
- Como usar o dashboard

### 12.2 Guia do Desenvolvedor
- Estrutura do código
- Como adicionar novas funcionalidades
- Padrões de código
- Testes automatizados

---

**Fim da Especificação**

Esta especificação fornece todos os detalhes necessários para implementar o sistema completo de gestão de demandas usando Laravel + Filament. Inclui estrutura de banco de dados, modelos, recursos Filament, APIs, segurança, e muito mais.
