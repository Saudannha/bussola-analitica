/*
 DADOS DOS ESTUDOS DE CASO DOS PROJETOS
Edite aqui os textos e links reais sempre que atualizar ou adcionar projetos.
*/

const caseStudies = {
        'projeto-1': {
        eyebrow: 'Projeto #1 - Estudo de Caso',
        title: 'Bússola Analítica (Este Site Portfólio)',
        problem:
            'Construir uma vitrine digital interativa para apresentar minha transição para Dados & BI, tornar projetos técnicos visuais e facilitar a avaliação de recrutadores e gestores além do PDF.',
        solution:
            'Planejamento estruturado de arquitetura e conteúdo, prototipagem e geração de código com apoio de IA (Google AI Studio), organização modular (HTML, CSS E JS separados) e hospedagem web gratuita.',
        challenges:
            'Estruturar a narrativa de carreira de forma clara e escaneável, equilibrar proximidade humana com objetividade técnica e publicar a v1.0 funcional sem travar no perfeccionismo.',
        result:
            'Versão 1.0 estruturada e pronta para publicação, com vitrine de projetos e estudo de caso interativo.',
        links: [
            /* EDITAR AQUI: Troque os "#" pelos links reais quando publicar */
            { label: 'Site no ar', url: 'https://saudannha.github.io/bussola-analitica/'},
            { label: 'Repositório no GitHub', url: 'https://github.com/Saudannha/bussola-analitica'}
        ]
    },

    'projeto-2': {
        eyebrow: 'Projeto #2 - Estudo de Caso',
        title: 'Projeto Sentinela (Edge AI, IoT & Monitoramento)',
        problem:
            'Desenvolvido durante a Residência Tecnológica em Dados, IA e IoT (CPQD & FIAP, mar/2025 - abr/2026), o projeto teve como objetivo prototipar um sistema fim-a-fim de detecção precoce de incêndios unindo visão computacional na borda, coleta de sensores e acompanhamento de métricas.',
        solution:
            'Desenvolvimento de pipeline com visão computacional (YOLOv8 e OpenCV) em Raspberry Pi 5 e coleta de sensores em Raspberry Pi Pico 2W, integração via MQTT e Node-RED, backend containerizado em Docker, banco de séries temporais InfluxDB e dashboards de monitoramento no Grafana.',
        challenges:
            'Lidar com hardware restrito, latência, estabilidade da comunicação entre módulos e organização de séries temporais, fortalecendo a base prática em dados do sensor ao painel e leitura confiável de métricas.',
        result:
            'Protótipo funcional validado na residência tecnológica, demonstrando integração ponta a ponta do sensor ao painel de séries temporais. Nota: o código-fonte permanece privado em conformidade com a política de propriedade intelectual do programa (CPQD & FIAP).',
        links: []
    },

    'projeto-3': {
        eyebrow: 'Projeto #3 - Estudo de Caso',
        title: 'Análise de Dados Criminais de Jaguariúna (SSP-SP)',
        problem:
            'Transformar 26 planilhas anuais brutas (.xlsx) das estatísticas oficiais de ocorrências policiais da SSP-SP para Jaguariúna (2001-2026) em uma base analítica estruturada (tidy data), permitindo analisar evolução histórica, natureza criminal e sazonalidade sem distorções estatísticas.',
        solution:
            'Desenvolvimento de pipeline ETL automatizado em Python (pandas e openpyxl) com inspeção de schema, padronização de categorias, separação entre boletins de ocorrência e contagem de vítimas, remoção de subtotais embutidos e análise exploratória (matplotlib e seaborn) com visualização de séries temporais e sazonalidade.',
        challenges:
            'Prevenir dupla contagem causada pela mistura entre linhas de vítimas e ocorrências, filtrar subtotais embutidos (como Total de Estupro e Total de Roubo - Outros), tratar a quebra metodológica oficial de julho/2001 e realizar comparação justa entre anos parciais (Jan–Out de 2025 vs. 2026).',
        result:
            'Pipeline reproduzível publicado no GitHub revelando que crimes patrimoniais sem violência (furtos) somaram 59,9% das ocorrências no decênio 2016–2025, setembro apresenta pico sazonal acima de 210 ocorrências/mês (mais que o dobro da média mensal de 104,3) e o acumulado Jan–Out de 2026 teve queda de 27,7% (-303 ocorrências) frente ao mesmo período de 2025.',
        links: [
            /* EDITAR AQUI: Troque pelo link real do repositório quando subir no GitHub */
            { label: 'Ver no GitHub', url: 'https://github.com/Saudannha/ssp-jaguariuna-analise-criminal'}
        ]
    }
};
