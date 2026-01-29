# Blur for WhatsApp Web

> Extensão de privacidade que desfoca elementos do WhatsApp Web até você passar o mouse

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## ✨ Funcionalidades

- **Privacidade instantânea**: Desfoca mensagens, fotos, nomes e mídia automaticamente
- **Revelação por hover**: Conteúdo aparece ao passar o mouse sobre os elementos
- **Atalho rápido**: `Alt + X` para ligar/desligar a extensão
- **100% local**: Nenhum dado é enviado para servidores externos
- **Configurável**: Ajuste a intensidade do desfoque e escolha quais elementos ocultar

## 🛠️ Sobre este projeto

Esta é uma versão **refatorada e modernizada** do projeto original de [Lucas Lenhardt](https://lukaslen.com). O maior desafio de uma extensão como esta é manter os **seletores CSS atualizados**, já que o WhatsApp Web muda frequentemente sua estrutura DOM sem aviso prévio.

### O que foi melhorado:
- ✅ **Seletores CSS atualizados** para as versões recentes do WhatsApp Web
- ✅ **Código simplificado** e mais conciso que o original
- ✅ **Arquitetura modernizada** com melhores práticas
- ✅ **Recursos otimizados** focando no essencial
- ✅ **Sistema de build automatizado** com minificação

> **Nota importante**: Como o WhatsApp Web atualiza seus seletores CSS constantemente, esta extensão requer manutenção frequente. Se algo parar de funcionar após uma atualização do WhatsApp, provavelmente os seletores precisam ser atualizados.

## 🚀 Instalação

```bash
# Clone o repositório
git clone https://github.com/leitaoodavid/blur-for-whatsapp-web.git
cd blur-for-whatsapp-web

# Instale dependências e compile
npm install
npm run build

# Carregue a pasta dist/ como extensão no navegador
# Chrome: chrome://extensions/ (ative "Modo desenvolvedor")
# Firefox: about:debugging#/runtime/this-firefox
```

## 🎯 Como usar

1. **Instale a extensão** seguindo as instruções acima
2. **Abra o WhatsApp Web** em uma nova aba
3. **Configure as opções** clicando no ícone da extensão
4. **Use `Alt + X`** para ligar/desligar rapidamente
5. **Passe o mouse** sobre elementos desfocados para revelá-los

## 📄 Licença

MIT License - Baseado no trabalho original de [Lucas Lenhardt](https://lukaslen.com)

---

**Desenvolvido por [David Leitão Miranda](https://github.com/leitaoodavid)**

> Este é meu primeiro projeto público no GitHub. Espero que seja o primeiro de muitos! 🚀