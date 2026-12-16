<p align="center">
    <img width="128px" src="assets/logo.svg">
    <h1 align="center">HueCord</h1>
    <p align="center"><strong>Deixe o Discord do seu jeito.</strong> Um cliente modificado do Discord para Android.</p>
</p>

## ✨ Recursos

- **🔌 Plugins**: adicione novos recursos ao Discord
- **🎨 Temas, fontes, ícones e emojis**: personalize a aparência do Discord
- **🛡️ Sem rastreamento**: bloqueia a telemetria do Discord e do Sentry
- **🩹 Modo de recuperação**: se um plugin quebrar o Discord, o HueCord abre em modo seguro
- **🧪 Experimentos**: teste recursos novos do Discord antes de todo mundo

## ⬇️ Instalação

Baixe o **HueCord Manager** em [Releases](https://github.com/HueCord/huecord-manager/releases/latest), abra o app e toque em **Instalar**.

## 👷 Código

O repositório tem três módulos:

- **[bundle](bundle)**: código em TypeScript que roda dentro do Discord, compilado para bytecode Hermes.
- **[core](core)**: código Kotlin compartilhado pelo loader, com o sistema de plugins.
- **[android](android)**: loader Android (módulo Xposed) que carrega o HueCord no Discord.
  - **[android/patches](android/patches)**: patches que o HueCord Manager aplica no Discord para carregar o módulo.

### Compilar

Requisitos: [Deno](https://deno.land/) (versão em `bundle/.dvmrc`), JDK 25 e Android SDK.

```sh
cd bundle
deno install
deno run build
deno run test
cd ..
./gradlew :android:assembleDebug
```

O bundle fica em `bundle/dist/huecord.bundle` e o APK do loader em `android/build/outputs/apk/debug`.

## 📄 Licença

Licenciado sob a GPL-3.0, veja [LICENSE](LICENSE). A pasta [android/patches](android/patches) é licenciada sob a AGPL-3.0, veja a [licença](android/patches/LICENSE) e o [aviso](android/patches/NOTICE) dela.

O HueCord é baseado em outros projetos de código aberto, veja [CREDITS.md](CREDITS.md).
