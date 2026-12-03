import { accessSlug, guideSlug, regionsPolicyUrl } from "./after-hours";
import type { AIArticle } from "./ai-articles";

export const communityArticles: AIArticle[] = [
  {
    id: guideSlug,
    date: "2026-12-03",
    category: "guide",
    copy: {
      zh: {
        title: "如何面对 AI 焦虑？从一个可控的小实验开始",
        summary: "不用每天追新模型。用一周时间试一个真实任务，记下 AI 带来的收益和返工成本，再决定哪些步骤值得保留。",
        body: [
          "先写下你真正担心的事。是工作任务会变化、作品变得难以区分，还是打开信息流就觉得落后？把那句话改成一个容易观察的问题，例如「AI 能帮我整理一页公开的会议笔记吗？」",
          "第一天照平常的方式做一次，记下耗时。接下来挑一款手边已有的工具，设一个 20 分钟的上限，用一份可以公开的样本再试一次。记下提示词、输出里真正可用的部分，以及查证和改写用了多久。把这些时间都算进去。",
          "周末把结果分成三栏：我愿意交给 AI 初拟的事、我想自己保留的决定、下周想再试一次的问题。比如让它提取主题，自己检查人名与时间，并保留写结论的过程。给自己留一晚不刷新产品动态，看看对实际工作有多大影响。",
          "交流时可以直接说「我用某个工具做了某件事，结果省了十分钟，但事实核对花了十五分钟」。这种具体经验，比一份工具排行榜更容易复用。",
        ],
      },
      en: {
        title: "Facing AI anxiety? Start with one experiment you can control",
        summary: "Spend a week testing AI on one real task. Track what it saves and what you have to redo, then decide which steps to keep.",
        body: [
          "Write down the specific worry. Is your job changing, is it harder to make your work stand out, or does catching up on the news leave you feeling behind? Turn that feeling into a question you can observe, such as whether AI can help organize a page of public meeting notes.",
          "Do the task once as you normally would and time it. Then give a tool you already have 20 minutes with a sample you could share publicly. Record the prompt, the parts of the output you can use, and the time you spend checking and rewriting. Count all of it.",
          "At the end of the week, make three columns for tasks AI can draft, decisions you want to keep, and questions to try again. You might have AI extract themes, check names and dates yourself, and keep the conclusion in your own hands. Spend an evening away from product announcements and see what changes in your actual work.",
          "When you share the result, say what you tried and what happened. A report that a tool saved ten minutes and took fifteen minutes to fact-check gives others something concrete to try.",
        ],
      },
      es: {
        title: "Cómo afrontar la ansiedad por la IA con un experimento que puedes controlar",
        summary: "Prueba la IA en una tarea real durante una semana. Mide lo que ahorras y lo que debes corregir, y decide qué pasos conservar.",
        body: [
          "Escribe qué te preocupa. ¿Está cambiando tu trabajo? ¿Te cuesta que tu obra se distinga? ¿Lees las noticias y sientes que te quedas atrás? Ponlo en forma de pregunta que puedas comprobar, como si la IA puede ordenar una página de notas públicas de una reunión.",
          "Haz la tarea una vez como siempre y anota el tiempo. Después prueba durante 20 minutos una herramienta que ya tengas, con un ejemplo que puedas compartir en público. Registra la instrucción, qué partes del resultado sirven y cuánto tardas en verificar y reescribir. Cuenta todo ese tiempo.",
          "Al final de la semana, haz tres columnas para las tareas que puede empezar la IA, las decisiones que quieres tomar tú y las preguntas que volverás a probar. Puedes pedir a la IA que extraiga temas, comprobar los nombres y fechas y escribir tú la conclusión. Pasa una tarde sin seguir las novedades y observa si cambia algo en tu trabajo.",
          "Al compartir la experiencia, explica qué probaste y qué pasó. Saber que una herramienta ahorró diez minutos y exigió quince de verificación da a los demás una idea concreta que pueden probar.",
        ],
      },
    },
    sources: [],
  },
  {
    id: accessSlug,
    date: "2026-12-03",
    category: "opinion",
    copy: {
      zh: {
        title: "Anti-Anthropic｜为什么我们要求 Claude 公平准入",
        summary: "我们反对 Anthropic 以地区和控制权为依据的不公平区别对待，也要求清晰的封禁理由、人工申诉与数据导出机制。",
        body: [
          "Anthropic 的地区政策规定，Claude 等服务只在列出的地区提供。限制同时涉及所在地、组织注册地或总部所在地，以及组织是否由不受支持地区的个人或实体多数持有或控制。在受支持地区工作的人，也可能因所属组织的控制权而受到限制。",
          "Anti-Anthropic 是本站围绕公平准入开展的倡议。我们反对将宽泛的地区或组织归属用于不公平地区别对待用户。我们要求 Anthropic 公布采用这些限制的依据和适用范围，说明个人与组织分别如何受到影响，并披露如何处理例外。",
          "账号被限制时，用户应该收到可读的原因和适用规则，看到人工申诉的入口和预计处理时间，并能在权限允许时取回自己的内容。解释一个真实案例时，请区分官方确认的规则、用户的经历以及对原因的推断。",
          "如果你遇到类似情况，可以记录日期、产品和通知原文，再遮盖账号、密钥和他人信息。你可以在本站的社区区分享经历，在相关档案补充出处，也可以参与公开联署。",
        ],
      },
      en: {
        title: "Anti-Anthropic: Why we demand fair access to Claude",
        summary: "Our campaign opposes unfair treatment under Anthropic’s regional and ownership restrictions and calls for clear explanations, human appeals, and access to user data.",
        body: [
          "Anthropic’s Supported Regions Policy limits where Claude and related services are available. It covers physical location, where an organization is incorporated or headquartered, and whether people or entities in unsupported regions own or control it. Staff in a supported region can also be affected by restrictions on their organization.",
          "Anti-Anthropic is this site’s campaign for fair access. We oppose using broad geographic or ownership criteria to treat users unfairly. We ask Anthropic to publish the basis and scope of these rules, explain how they apply to individuals and organizations, and clarify how exceptions are handled.",
          "If an account is restricted, its user should receive a readable explanation, a human appeal with an estimated review time, and a way to retrieve their content where permissible. When documenting a case, distinguish published policy, the user’s own account, and any inference about the cause.",
          "If you have faced a restriction, record the date, product and notice. Redact account details, keys and other people’s information. Share your experience in the community, add sources to a relevant archive entry or sign the public petition.",
        ],
      },
      es: {
        title: "Anti-Anthropic y la exigencia de un acceso justo a Claude",
        summary: "Nos oponemos al trato injusto bajo las restricciones regionales y de propiedad de Anthropic. Pedimos motivos claros, apelaciones humanas y acceso a los datos propios.",
        body: [
          "La política regional de Anthropic delimita dónde se ofrecen Claude y otros servicios. Tiene en cuenta la ubicación física, dónde está constituida una organización o dónde tiene su sede y si está controlada por personas o entidades de regiones no admitidas. Esto puede afectar también a personal ubicado en regiones admitidas.",
          "Anti-Anthropic es nuestra campaña por el acceso justo. Nos oponemos al uso de criterios geográficos o de propiedad amplios para tratar de forma injusta a los usuarios. Pedimos a Anthropic que publique los fundamentos y el alcance de las restricciones, explique cómo afectan a personas y organizaciones y aclare cómo tramita las excepciones.",
          "Si se restringe una cuenta, su titular debería recibir una explicación comprensible, una vía de apelación humana con un plazo estimado y un medio para recuperar sus contenidos cuando esté permitido. Al documentar un caso, distingue la política publicada, el testimonio y las inferencias sobre la causa.",
          "Si te han aplicado una restricción, apunta la fecha, el producto y el aviso. Oculta los datos de la cuenta, las claves y la información de otras personas. Puedes compartir tu experiencia en la comunidad, aportar fuentes al archivo o firmar la petición pública.",
        ],
      },
    },
    sources: [
      { label: "Anthropic · Supported Regions Policy", url: regionsPolicyUrl },
    ],
  },
];
