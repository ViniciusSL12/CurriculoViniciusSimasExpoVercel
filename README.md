📱 Currículo Vinicius Simas

Aplicativo mobile de currículo e portfólio desenvolvido com React Native + Expo Router, consumindo dados de uma API hospedada na Vercel integrada ao banco PostgreSQL da Neon.

🚀 Tecnologias Utilizadas
⚛️ React Native
📱 Expo SDK
🧭 Expo Router
🔷 TypeScript
🟢 Node.js
🐘 PostgreSQL (Neon)
💾 AsyncStorage
🌈 Expo Linear Gradient
🔤 Expo Google Fonts — Space Grotesk
📂 Funcionalidades
🌗 Tema claro/escuro com persistência local
📄 Exibição dinâmica de currículo via API
📱 Interface responsiva e moderna
🔗 Integração com links externos (GitHub, LinkedIn, demos)
☁️ Backend hospedado na Vercel
⚙️ Como Executar o Projeto
1️⃣ Instale as dependências
npm install
2️⃣ Configure o .env

Crie um arquivo .env baseado no .env.example:

DATABASE_URL=postgresql://USER:PASSWORD@HOST.neon.tech/DBNAME?sslmode=require

EXPO_PUBLIC_RESUME_API_URL=https://curriculo-express-livid.vercel.app/api/profile
3️⃣ Inicie o projeto
npm run start:lan

Caso o QR Code não funcione corretamente no celular:

npm run start:tunnel
🗄️ Estrutura do Banco de Dados

O projeto utiliza PostgreSQL no Neon com tabelas organizadas para:

👤 Perfil profissional
🧠 Habilidades
🎓 Formação acadêmica
💼 Experiências profissionais
🚀 Projetos
📜 Certificações
☁️ Deploy
Publicar no Expo
npx expo login
npx expo publish

Após a publicação, o Expo irá gerar automaticamente um link e QR Code para abrir o aplicativo no Expo Go.

📎 Links
🌐 API: https://curriculo-express-livid.vercel.app
💻 Front-end Mobile: React Native + Expo
🛢️ Banco de Dados: Neon PostgreSQL
👨‍💻 Autor

Desenvolvido por Vinicius Simas
🎓 Estudante de Sistemas para Internet
💡 Desenvolvedor Full Stack Mobile & Web
