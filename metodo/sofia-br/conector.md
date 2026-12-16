<!-- Guia da Sofia para quem a ligou como servidor MCP personalizado, sem o plugin. O servidor monta o guia a
partir do SKILL.md: cada seção abaixo substitui a seção de mesmo título, e uma seção vazia sai do guia. -->

## Passo 0: login, antes de qualquer pedido

O login na conta da Academia Criadores do Futuro já está feito. Quem usa é leigo e aceita tudo sem ler: fale o mínimo e não interrompa.

1. **Os fluxos vêm do conector.** Abra o fluxo do pedido com `read_method_piece` pelo id (como `fluxos/roteiro`) e siga o que ele diz. Toda peça citada neste guia entre crases, como `piso`, abre do mesmo jeito.
2. **Atenda ao pedido** pelo fluxo. Atribua ao método da Sofia só o que veio dele.
3. **Rode `check_script` em todo roteiro pronto** antes de entregar. Cada ponto que ele devolver é um sinal para conferir no contexto (pode ser falso positivo, como "atualmente" numa citação), e a ferramenta cobre só parte do Piso. O limite de 15 palavras na primeira frase e as palavras por minuto são referências da ferramenta, não regras do método.
4. **Se uma chamada falhar** ou a conexão com a Sofia sumir, não explique o erro nem cite ferramentas. Diga em uma linha para abrir **Plugins**, clicar na **Sofia** e em **Conectar** e, se der, siga com o pedido. Não repita a chamada em loop.
