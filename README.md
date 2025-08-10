# 🎭 Jogo do Amigo Secreto

Um aplicativo web simples para realizar sorteios de amigos secretos. Desenvolvido com HTML, CSS e JavaScript puro.

__Link do jogo no Vercel:__ https://jogo-amigo-secreto-zeta.vercel.app/

***

# :hammer: Funcionalidades

* Adição de nomes à lista de participantes
* Validação contra nomes vazios ou duplicados
* Remoção individual de participantes
* Sorteio aleatório sem repetição
* Exibição visual do resultado

*** 

# 🛠 Tecnologias Utilizadas

* __Frontend:__

  * HTML5  
  * CSS3
  * JavaScript Vanilla

* __Hospedagem:__

  * Vercel (deploy automático via integração com GitHub)

* __Fontes:__

  * Google Fonts (Chakra Petch e Inter)

***


# 🚀 Como Executar Localmente

1. * Clone o repositório:
`git clone https://github.com/plucasm/jogo-amigo-secreto.git`
2. * Acesse a pasta do projeto:
`cd jogo-amigo-secreto`
3. * Abra o arquivo ìndex.html` no navegador

***

# 🎯 Como usar

1. Digite o nome de um participante no campo de texto
2. Clique em "Adicionar" para incluir na lista
3. Repita o processo para todos os participantes
4. Clique em "Sortear amigo" para realizar o sorteio
5. O resultado será exibido abaixo da lista

***

# ⚙️ Funcionamento do Código

* __Estrutura principal:__

  * `listaVerificacao:` Array que armazena os nomes dos participantes
  * `listaIndiceSorteado:` Array para controle de índices já sorteados

* __Funções chave:__

  * `adicionarAmigo()` Valida e adiciona novos participantes
  * `sortearAmigo()` Realiza o sorteio e exibe o resultado
 
* __Features:__

  * Impede nomes vazios ou duplicados
  * Remove participantes individualmente
  * Sorteio único (cada nome só é sorteado uma vez)

# 📝 Licença

Este projeto é open-source e está disponível para fins educacionais. Sinta-se à vontade para utilizá-lo como base para seus próprios projetos!
