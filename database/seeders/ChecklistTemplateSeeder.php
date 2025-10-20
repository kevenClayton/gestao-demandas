<?php

namespace Database\Seeders;

use App\Models\ChecklistTemplate;
use Illuminate\Database\Seeder;

class ChecklistTemplateSeeder extends Seeder
{
    public function run(): void
    {
        $templates = [
            // Fase: Descrição
            ['stage' => 'descricao', 'title' => 'Definir escopo do projeto', 'position' => 1],
            ['stage' => 'descricao', 'title' => 'Identificar stakeholders', 'position' => 2],
            ['stage' => 'descricao', 'title' => 'Documentar requisitos funcionais', 'position' => 3],
            ['stage' => 'descricao', 'title' => 'Documentar requisitos não-funcionais', 'position' => 4],
            ['stage' => 'descricao', 'title' => 'Aprovar documentação com cliente', 'position' => 5],

            // Fase: Em Progresso
            ['stage' => 'em_progresso', 'title' => 'Configurar ambiente de desenvolvimento', 'position' => 1],
            ['stage' => 'em_progresso', 'title' => 'Implementar funcionalidades core', 'position' => 2],
            ['stage' => 'em_progresso', 'title' => 'Criar interface do usuário', 'position' => 3],
            ['stage' => 'em_progresso', 'title' => 'Integrar com APIs externas', 'position' => 4],
            ['stage' => 'em_progresso', 'title' => 'Implementar autenticação e autorização', 'position' => 5],

            // Fase: A Fazer
            ['stage' => 'a_fazer', 'title' => 'Revisar código desenvolvido', 'position' => 1],
            ['stage' => 'a_fazer', 'title' => 'Configurar ambiente de homologação', 'position' => 2],
            ['stage' => 'a_fazer', 'title' => 'Preparar documentação técnica', 'position' => 3],
            ['stage' => 'a_fazer', 'title' => 'Criar manual do usuário', 'position' => 4],

            // Fase: Testando
            ['stage' => 'testando', 'title' => 'Executar testes unitários', 'position' => 1],
            ['stage' => 'testando', 'title' => 'Executar testes de integração', 'position' => 2],
            ['stage' => 'testando', 'title' => 'Realizar testes de usabilidade', 'position' => 3],
            ['stage' => 'testando', 'title' => 'Validar performance', 'position' => 4],
            ['stage' => 'testando', 'title' => 'Testar em diferentes navegadores', 'position' => 5],
            ['stage' => 'testando', 'title' => 'Aprovar homologação com cliente', 'position' => 6],

            // Fase: Publicado
            ['stage' => 'publicado', 'title' => 'Configurar ambiente de produção', 'position' => 1],
            ['stage' => 'publicado', 'title' => 'Realizar deploy para produção', 'position' => 2],
            ['stage' => 'publicado', 'title' => 'Configurar monitoramento', 'position' => 3],
            ['stage' => 'publicado', 'title' => 'Treinar usuários finais', 'position' => 4],
            ['stage' => 'publicado', 'title' => 'Entregar documentação final', 'position' => 5],
            ['stage' => 'publicado', 'title' => 'Coletar feedback inicial', 'position' => 6],
        ];

        foreach ($templates as $template) {
            ChecklistTemplate::create($template);
        }
    }
}
