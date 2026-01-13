// bi_center_script.js

// Este script implementa as interações para o Centro de Business Intelligence (BI) no WorkAdventure.
// Ele inclui um NPC Analista de Dados e dashboards interativos.

// Função para interação com o Analista de Dados NPC
WA.onInit().then(() => {
    WA.player.onPlayerCollide('analistaDeDadosNPC', () => {
        WA.chat.sendChatMessage('Olá! Eu sou o Analista de Dados da DOM360. Aqui no Centro de BI, transformamos dados brutos em insights acionáveis para acelerar suas vendas!', 'Analista de Dados');
    });

    // Função para interação com os Dashboards Interativos
    WA.player.onPlayerEnterZone('dashboardZone', () => {
        WA.chat.sendChatMessage('Bem-vindo aos nossos Dashboards Interativos! Visualize em tempo real a performance de vendas, marketing e muito mais. A DOM360 te ajuda a tomar decisões baseadas em dados!', 'Sistema BI');
    });

    WA.player.onPlayerLeaveZone('dashboardZone', () => {
        WA.chat.sendChatMessage('Até logo! Continue explorando o poder dos dados com a DOM360.', 'Sistema BI');
    });
});

// Para que este script funcione, as seguintes zonas e objetos devem ser configurados no mapa:
// - Um objeto NPC com a propriedade 'name' definida como 'analistaDeDadosNPC'.
// - Uma zona de interação (action layer) com a propriedade 'name' definida como 'dashboardZone' ao redor dos dashboards.
