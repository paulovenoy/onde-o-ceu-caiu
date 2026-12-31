<div align="center">

<img src="docs/imagens/readme/venoy.png" width="108" alt="Venoy">

# Onde o Céu Caiu

**A estrela Venoy saiu do lugar. Em Orla, os ponteiros agora apontam para o chão.**

[![Jogar agora](https://img.shields.io/badge/Jogar_agora-242429?style=for-the-badge&logo=github&logoColor=white)](https://paulovenoy.github.io/onde-o-ceu-caiu/)

[Conheça Orla](#uma-viagem-por-orla) · [Controles](#controles) · [Narração](#narração) · [Rodar localmente](#rodar-localmente)

</div>

Uma cartógrafa corre para copiar os mapas antes que alguém corrija o norte a tinta. Você desperta no santuário, escolhe quem será e parte com um guia. **Onde o Céu Caiu** é a versão de Venoy de [Crônicas de Aether](https://github.com/realizarei/cronicas-de-aether), um RPG de ação em pixel art com 18 capítulos e dois finais. Dá para jogar em português no computador e no celular.

## Quem atravessa o santuário com você?

Escolha entre 11 raças e 14 classes. Cada classe combina um ataque básico, um golpe pesado e quatro habilidades. Depois, escolha seu guia. Faísca, Nino, Lua e Canela dão dicas e disputam a pontuação com você.

![As quatorze classes em pixel art](docs/imagens/readme/classes.png)

<div align="center"><img src="docs/imagens/readme/guias.png" alt="Faísca, Nino, Lua e Canela" width="65%"></div>

## Uma viagem por Orla

| Âmbarra                                                      | Vila de Cantiga                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------- |
| ![O palácio e o bazar de Âmbarra](docs/imagens/ambarra.png)  | ![As casas em forma de flor na Vila de Cantiga](docs/imagens/cantiga.png) |
| Atravesse a cidade-bazar entre cúpulas e pátios de espelhos. | Siga pelas ilhas até o teatro escondido sob as raízes.                    |

| Rei Gosma                                       | Forja Viva                                        | Gula                                     |
| ----------------------------------------------- | ------------------------------------------------- | ---------------------------------------- |
| ![Rei Gosma](docs/imagens/readme/rei-gosma.png) | ![Forja Viva](docs/imagens/readme/forja-viva.png) | ![Gula](docs/imagens/readme/gula.png)    |
| Carrega um pedaço da estrela na barriga.        | Ocupa o túnel inteiro. Prepare-se para correr.    | Oferece um banquete em troca de um nome. |

## Controles

| Ação                                     | Teclado e mouse          |
| ---------------------------------------- | ------------------------ |
| Andar                                    | WASD ou setas            |
| Mirar e atacar                           | Mouse e botão esquerdo   |
| Carregar e soltar o golpe pesado         | Botão direito            |
| Rolar                                    | Espaço                   |
| Pular ou planar                          | C ou segure C            |
| Usar habilidades                         | Q, R, T e G              |
| Conversar e interagir                    | E                        |
| Voltar dois segundos ou chamar o reflexo | Z ou X, após desbloquear |
| Pausar                                   | Esc ou P                 |

No celular, vire a tela de lado. Use o polegar esquerdo para andar e o direito para atacar. O progresso é salvo no navegador. Para guardar uma cópia, abra **Pausa → Exportar save**.

## Narração

Abra **Configurações → Som → Narrar diálogos** no título ou na pausa. A opção começa desligada e aparece nos navegadores com síntese de voz. Ao ativá-la, a caixa de diálogo lê a fala inteira e interrompe a leitura quando você avança. Ajuste **Vozes** e **Volume geral** na mesma aba. O jogo pede português do Brasil e a voz disponível depende do dispositivo.

## Rodar localmente

Com Node.js 24 instalado, execute os comandos abaixo.

```sh
git clone https://github.com/paulovenoy/onde-o-ceu-caiu.git
cd onde-o-ceu-caiu
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite. Para conferir tipos, formatação e testes, execute `npm run check`. Para gerar o site em `dist/`, execute `npm run build`.

[Guia de desenvolvimento](docs/DESENVOLVIMENTO.md) · [Relatar um problema](https://github.com/paulovenoy/onde-o-ceu-caiu/issues)
