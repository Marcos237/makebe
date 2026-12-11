# Agenda --- DiaBloqueado do Colaborador

## Objetivo

Adicionar à agenda, no fluxo de **Colaborador**, um campo de calendário
chamado `DiaBloqueado`, permitindo selecionar um ou mais dias
específicos em que o colaborador não estará disponível.

A implementação deve acrescentar somente esse campo, preservando as
regras de negócio, os comportamentos e o layout já existentes.

## Requisitos funcionais

1.  No formulário da agenda do fluxo de **Colaborador**, adicionar o
    campo `DiaBloqueado` imediatamente abaixo do campo **Bloqueio Fim**.
2.  O campo deve permitir selecionar **um ou mais dias** por meio de um
    calendário.
3.  A exibição de cada data deve conter somente **dia, mês e ano**, sem
    horário.
4.  Após a seleção, os dias escolhidos devem ser
    apresentados/preenchidos com a cor **magenta**, seguindo o padrão
    visual já utilizado pelo projeto.
5.  As datas selecionadas devem compor uma lista chamada `DiaBloqueado`.
6.  A lista `DiaBloqueado` deve ser enviada ao backend junto com os
    demais dados do formulário.
7.  Na edição, quando o backend retornar valores na lista
    `DiaBloqueado`, o formulário deve carregar esses dias no calendário
    e apresentá-los preenchidos em magenta.
8.  Utilizar os campos de `AgendaAbertaInicio` como referência de layout
    e comportamento visual para a implementação do novo campo,
    adaptando-os à seleção de múltiplas datas.

## Regras de exibição por tipo de agenda

-   **Colaborador:** exibir o campo `DiaBloqueado` abaixo de **Bloqueio
    Fim**.
-   **Loja:** não exibir o novo campo. Manter integralmente o
    comportamento e o layout atuais do fluxo de Loja.

## Integração com o backend

-   Enviar as datas selecionadas em uma lista denominada `DiaBloqueado`.
-   Na edição, utilizar a lista retornada pelo backend para preencher o
    calendário.
-   Manter o formato de data compatível com o contrato já utilizado pelo
    backend. As datas devem representar apenas dia, mês e ano, sem
    componente de horário.

## Restrições e cuidados

-   Não alterar as regras de negócio existentes.
-   Não modificar os campos atuais, seus comportamentos ou validações.
-   Não reorganizar nem redesenhar o formulário existente.
-   Não modificar o fluxo de Loja.
-   Implementar somente o acréscimo solicitado no fluxo de Colaborador.
-   Reutilizar os padrões de componentes, estilos, cores e organização
    já existentes no projeto.

## Critérios de aceite

-   [ ] O campo `DiaBloqueado` aparece abaixo de **Bloqueio Fim**
    somente no fluxo de Colaborador.
-   [ ] O calendário permite selecionar mais de uma data.
-   [ ] As datas são exibidas sem horário, somente com dia, mês e ano.
-   [ ] Todas as datas selecionadas aparecem em magenta, conforme o
    padrão do projeto.
-   [ ] O formulário envia a lista `DiaBloqueado` ao backend.
-   [ ] Na edição, as datas retornadas pelo backend aparecem
    selecionadas e em magenta.
-   [ ] O fluxo de Loja permanece exatamente como está.
-   [ ] Nenhuma regra, validação ou parte do layout existente é alterada
    além da inclusão solicitada.
