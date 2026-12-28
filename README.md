# Nexo Studio · Checkout

Checkout responsivo de um curso digital fictício, criado para o desafio Front-end Júnior. A jornada apresenta o produto, coleta nome e e-mail, permite escolher a forma de pagamento e exibe o resultado da simulação.

## Executar localmente

Requisitos observados neste desenvolvimento: Node.js 24 e npm 11.

```bash
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite no terminal. Para gerar e visualizar a versão de distribuição

```bash
npm run build
npm run preview
```

Para executar os testes

```bash
npm test
```

O arquivo `.env.example` informa que nenhuma variável é necessária nesta versão. Não há banco de dados, API própria ou Swagger UI. Esses itens não se aplicam ao escopo exclusivamente front-end.

## Fluxo de pagamento e limitação

A gateway escolhida é a **PagSmile**. A [referência oficial do Payin](https://docs.pagsmile.com/reference/payin) documenta o All-In-One Checkout. A [criação do checkout](https://docs.pagsmile.com/reference/payin/checkout-page) utiliza uma operação de API que exige credenciais da aplicação e uma URL de notificação, e retorna uma URL de checkout hospedado.

O enunciado proíbe servidor próprio. A referência consultada não confirmou um fluxo completo de criação do pagamento exclusivamente no navegador. Por isso, esta versão usa um **simulador local identificado**. Não há chamadas à PagSmile, transações reais nem integração homologada.

Em resposta à consulta sobre o desafio, a organização confirmou que a demonstração com mock identificado pode ser entregue quando a integração exige operações exclusivas de backend. O simulador desta versão demonstra a jornada nessas condições.

Para experimentar, preencha nome e e-mail fictícios, escolha Pix ou boleto e inicie o pagamento. Em **Recursos de demonstração**, selecione o resultado da próxima simulação para ver aprovação, pendência, recusa, falha ou cancelamento. Ao voltar, os dados permanecem no formulário durante a sessão da página.

## Tecnologias e organização

- React e TypeScript compõem a interface e os estados da jornada.
- Vite executa o ambiente local e gera a distribuição.
- CSS responsivo define a identidade visual e a adaptação para celular.
- Vitest e Testing Library verificam a experiência dos componentes.
- `src/App.tsx` reúne a jornada e seus componentes de interface.
- `src/checkout.ts` contém catálogo, formatação, validação e simulador.
- `src/ProductArt.tsx` contém a capa vetorial original do produto fictício.
- `src/styles.css` contém os estilos e as regras responsivas.

## Verificações realizadas

O build TypeScript/Vite e sete testes automatizados passaram no ambiente local. Os testes cobrem validação, carregamento, retorno ao formulário e os cinco resultados simulados. A interface foi visualizada em 1440 × 900 e 390 × 844. A revisão dos princípios de interface está em [docs/experiencia.md](docs/experiencia.md).

## Uso de inteligência artificial

Utilizei o Codex como apoio ao planejamento, à implementação dos componentes, à estilização, aos testes e à documentação. Usei a ferramenta para estruturar a jornada de checkout, preparar os estados da interface e criar os testes de componentes.

A revisão assistida incluiu a conferência dos componentes, das validações e dos estados da jornada. A validação incluiu a execução do build, sete testes automatizados e a inspeção visual em duas larguras de tela. Não realizei a integração externa com a PagSmile porque a criação do checkout hospedado descrita na documentação exige credenciais da aplicação e uma URL de notificação. Como o desafio proíbe um servidor próprio e não identifiquei um fluxo completo exclusivo do navegador, optei pelo simulador local identificado, conforme a orientação da organização.

## Entrega

Repositório público em [GitHub](https://github.com/lucasanttos/nexo-checkout). A [demonstração na Vercel](https://nexo-checkout.vercel.app) está disponível online.

A publicação foi feita diretamente pelos arquivos do projeto. Alterações futuras precisam de nova publicação enquanto o vínculo automático com GitHub não estiver configurado.

O [modelo de entrega](docs/entrega.md) reúne os campos solicitados pelo organizador.
