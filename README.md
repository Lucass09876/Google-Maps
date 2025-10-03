Meu Maps App

Este projeto é um aplicativo React Native/Expo que exibe um mapa do Google Maps com geolocalização real, UI moderna e segurança da chave de API.
O app implementa SafeArea usando o pacote react-native-safe-area-context para garantir que o mapa não fique escondido por notch, 
barra de status ou bordas arredondadas. Todo o conteúdo é envolvido por SafeAreaProvider e SafeAreaView.

A chave do Google Maps é protegida em variáveis de ambiente dentro do arquivo .env, que está listado no .gitignore para não ser commitado. O app.
config.js injeta a chave no Android e iOS de forma segura, evitando deixar a chave literal no código.

Para a geolocalização real, o app utiliza expo-location para pedir permissão ao usuário e obter a posição atual. A localização fixa foi substituída 
pelas coordenadas reais do dispositivo, que são exibidas no mapa com um marcador indicando a posição do usuário.

Pré-requisitos
É necessário ter Node.js v18 ou superior, Git, Expo CLI local (npx expo) e uma conta no Google Cloud com Google Maps API Key habilitada para Maps 
SDK (iOS/Android).

Instalação e execução
Para instalar, clone o projeto com git clone https://github.com/seuusuario/meu-maps-app.git e entre na pasta com cd meu-maps-app. Em seguida, instale 
as dependências com npx expo install react-native-maps expo-location react-native-safe-area-context e npm install dotenv --save.
Crie o arquivo .env na raiz do projeto com a linha EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=AAAAA-CHAVE-AQUI-xxxxx e garanta que .env esteja listado no .gitignore.

Para rodar localmente, use npx expo start. Mapas com chave personalizada podem exigir um development build para refletir a API nativa. Exemplo de build 
de desenvolvimento com EAS: npx eas build --profile development --platform android ou npx eas build --profile development --platform ios
