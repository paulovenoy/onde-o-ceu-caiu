# Onde o Céu Caiu

> A estrela Venoy, a mais brilhante no céu, saiu do lugar.

Os ponteiros viram para o chão. Em Orla, uma cartógrafa corre para copiar os mapas antes que alguém corrija o norte a tinta.

Esta adaptação de **Crônicas de Aether**, feita por **Venoy**, muda a abertura no santuário, encontros dos capítulos 1 e 2 e passagens do capítulo 18. O arquivo `campanha.patch` reúne os diálogos, os créditos e o novo título para o menu, o navegador e a tela inicial do celular.

## Jogar no computador

Com Git e Node.js 24 instalados, execute:

```sh
git clone https://github.com/paulovenoy/onde-o-ceu-caiu.git
cd onde-o-ceu-caiu
git clone https://github.com/realizarei/cronicas-de-aether.git jogo
git -C jogo checkout --detach 6ebcc21bad75bbb7b087474f4b47bd99ca5e8dba
git -C jogo apply ../campanha.patch
cd jogo
npm ci
npm run dev
```

Abra o endereço local informado pelo Vite e escolha **Iniciar** para ver a nova abertura.
