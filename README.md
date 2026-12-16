# 💸 Controle Financeiro

PWA de finanças pessoais pensado para uma coisa: **registrar um gasto em menos de 10 segundos, direto do celular, na hora da compra.**

## Por quê?

Eu controlava meus gastos numa planilha, mas lançava tudo depois, de memória. Muitos gastos ficavam sem descrição, e a planilha não mostrava quando eu tinha estourado o mês. Este app resolve o registro na hora, não a análise depois.

## Funcionalidades (v1)

- [ ] **Lançamento rápido**: a tela inicial já abre pronta para digitar o valor, com descrição, forma de pagamento (crédito, débito, pix ou dinheiro) e data de hoje por padrão
- [ ] **Saldo do mês no topo**: entrada menos gastos, em vermelho quando fica negativo
- [ ] **Entrada do mês**: definição do salário ou entrada mensal
- [ ] **Lista do mês**: gastos do mais recente para o mais antigo, com edição e exclusão
- [ ] **Recorrentes**: gastos como assinaturas são recriados todo mês, podem ser cancelados e têm um total separado

## Stack

- React + Vite + TypeScript
- PWA com funcionamento offline
- IndexedDB via Dexie (os dados ficam só no aparelho)
- Tailwind CSS, mobile-first
- Deploy na Vercel

## Como rodar

```bash
npm install
npm run dev
```

## Roadmap

- **v2**: fatura do cartão (fecha dia 3, vence dia 10)
- **v3**: categorias
- **v4**: metas
- **v5**: exportar CSV e gráficos
- **v6**: backend e sincronização
- **v7**: Open Finance

## Status

🚧 Em desenvolvimento. Projeto de estudo, construído sessão a sessão.
