# Scriber

Transforme qualquer áudio ou vídeo em texto com identificação automática de quem está falando.

---

## O que é o Scriber?

O Scriber é uma ferramenta web que transcreve reuniões, entrevistas, podcasts, aulas e qualquer outro conteúdo em áudio ou vídeo. Além de gerar o texto completo, ele identifica os diferentes participantes da conversa — então você sabe exatamente quem disse o quê, sem precisar ouvir o arquivo novamente.

---

## Como usar

### 1. Escolha como enviar o seu arquivo

Você tem duas opções:

- **Enviar arquivo** — selecione um arquivo do seu computador arrastando e soltando ou clicando na área de upload. Suporta arquivos de até 3 GB.
- **Usar URL** — cole um link direto para o arquivo. Funciona com links do **Google Drive**, **OneDrive** e links diretos de áudio/vídeo. Ideal quando o arquivo é muito grande ou já está na nuvem.

### 2. Ajuste as configurações (opcional)

- **Idioma** — selecione o idioma do áudio para aumentar a precisão. Se não souber ou o áudio tiver mais de um idioma, deixe em "Detectar automaticamente".
- **Nº de speakers** — informe quantas pessoas participam da conversa. Não é obrigatório, mas ajuda o sistema a separar melhor as falas.

### 3. Clique em "Transcrever"

Aguarde enquanto o Scriber processa o arquivo. O tempo varia conforme a duração do áudio — uma reunião de 1 hora costuma levar alguns minutos.

### 4. Veja o resultado

Após a transcrição, você pode visualizar o conteúdo de duas formas:

- **Conversa** — as falas são exibidas separadas por participante, com cores diferentes para cada pessoa (Speaker A, Speaker B, etc.) e os respectivos horários.
- **Texto** — o conteúdo completo em formato corrido, sem separação de speakers.

Use o botão **Copiar** para levar o texto para onde quiser.

---

## Formatos suportados

| Tipo | Formatos aceitos |
|------|-----------------|
| Áudio | MP3, WAV, FLAC, M4A, OGG, MPGA |
| Vídeo | MP4, MPEG, WebM |

---

## Dicas para melhores resultados

- **Áudio limpo dá resultados melhores.** Gravações com muito ruído de fundo, eco ou pessoas falando ao mesmo tempo podem reduzir a precisão.
- **Informe o idioma.** Quando o idioma é definido manualmente, a transcrição tende a ser mais precisa do que com a detecção automática.
- **Informe o número de participantes.** Se você sabe quantas pessoas estão na conversa, preencha o campo "Nº de speakers" — isso ajuda bastante na separação das falas.
- **Use URL para arquivos grandes.** Arquivos acima de alguns centenas de MB podem demorar para subir dependendo da sua conexão. Com um link do Google Drive ou OneDrive, o processo é mais rápido.

---

## Privacidade

O Scriber utiliza a [AssemblyAI](https://www.assemblyai.com) para processar as transcrições. Os arquivos enviados são tratados conforme a política de privacidade da AssemblyAI.

---

## Configuração

Para rodar o Scriber, você precisará de uma chave de API da AssemblyAI. Crie uma conta em [assemblyai.com](https://www.assemblyai.com), obtenha sua chave e adicione ao arquivo `.env.local`:

```
ASSEMBLYAI_API_KEY=sua_chave_aqui
```
