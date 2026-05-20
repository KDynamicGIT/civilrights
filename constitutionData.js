const constitutionData = {
  US: {
    countryName: "United States",
    flagEmoji: "????",
    description: "The supreme law of the United States of America, originally comprising seven articles and subsequently amended twenty-seven times.",
    articles: [
      {
        id: "us-amend-1",
        title: "First Amendment",
        subtitle: "Freedom of Speech, Press, Religion, Assembly, and Petition",
        summary: "Protects your right to speak freely, practice your religion, write and share news, gather peacefully in protest, and ask the government to fix problems.",
        text: "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.",
        context: "Ratified in 1791 as part of the Bill of Rights. It ensures that the government cannot establish a state religion or suppress dissenting opinions, establishing the foundational principles of American open society.",
        glossary: {
          "abridging": "Limiting, cutting short, or taking away a right.",
          "redress of grievances": "Addressing a complaint or correcting a wrong committed by the government.",
          "establishment of religion": "The government setting up or declaring an official state religion or favoring one religion over another."
        },
        tags: ["speech", "religion", "press", "assembly", "protest", "expression", "petition"]
      },
      {
        id: "us-amend-4",
        title: "Fourth Amendment",
        subtitle: "Search and Seizure Rights",
        summary: "Protects you from unreasonable searches of your body, home, papers, and electronic devices, and requires police to show probable cause to get a search warrant.",
        text: "The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated, and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized.",
        context: "Ratified in 1791. Built in response to the British 'writs of assistance' which gave officials blanket authority to search anyone's home. In the modern era, this protection extends to digital privacy and cell phone searches.",
        glossary: {
          "seizure": "The act of law enforcement taking your property or detaining your person.",
          "probable cause": "A reasonable belief, based on factual evidence, that a crime has been committed.",
          "warrant": "A legal document signed by a judge giving police permission to conduct a search or arrest."
        },
        tags: ["search", "seizure", "privacy", "police", "home", "phone", "property"]
      },
      {
        id: "us-amend-5",
        title: "Fifth Amendment",
        subtitle: "Due Process, Self-Incrimination, and Double Jeopardy",
        summary: "Guarantees that you cannot be tried twice for the same crime, don't have to testify against yourself, and must receive a fair legal process before being deprived of life, liberty, or property.",
        text: "No person shall be held to answer for a capital, or otherwise infamous crime, unless on a presentment or indictment of a Grand Jury... nor shall any person be subject for the same offence to be twice put in jeopardy of life or limb; nor shall be compelled in any criminal case to be a witness against himself, nor be deprived of life, liberty, or property, without due process of law; nor shall private property be taken for public use, without just compensation.",
        context: "Ratified in 1791. It provides critical checks against the abuse of prosecutorial power and ensures the state must follow strict procedures rather than acting arbitrarily.",
        glossary: {
          "due process": "Fair treatment through the normal, established judicial system.",
          "double jeopardy": "Being prosecuted or tried twice for the exact same criminal offense.",
          "self-incrimination": "Providing statements or evidence that exposes oneself to criminal prosecution."
        },
        tags: ["silence", "trial", "fairness", "court", "due process", "property", "eminent domain"]
      }
    ],
    wizard: [
      {
        id: "us-q1",
        question: "What legal concern do you want to resolve?",
        options: [
          { text: "Can the police search my personal belongings?", next: "us-q-search" },
          { text: "Can I speak or post online without censorship?", next: "us-q-speech" },
          { text: "What happens if I'm arrested or accused of a crime?", next: "us-q-arrest" }
        ]
      },
      {
        id: "us-q-search",
        question: "Where did the search take place or is expected to take place?",
        options: [
          { text: "In my private home", result: "us-r-home-search" },
          { text: "On my personal phone, laptop, or digital accounts", result: "us-r-digital-search" },
          { text: "In a public space or my car", result: "us-r-public-search" }
        ]
      },
      {
        id: "us-q-speech",
        question: "Who is attempting to restrict or punish your speech?",
        options: [
          { text: "A government official, public school, or police officer", result: "us-r-govt-speech" },
          { text: "A private employer, website, or social media company", result: "us-r-private-speech" }
        ]
      },
      {
        id: "us-q-arrest",
        question: "What is the primary concern regarding your arrest/accusation?",
        options: [
          { text: "Being forced to answer questions or talk to police", result: "us-r-silence" },
          { text: "Having a fair trial and understanding the charges", result: "us-r-trial" }
        ]
      }
    ],
    results: {
      "us-r-home-search": {
        title: "Searches in Your Home",
        content: "Under the **Fourth Amendment**, your home has the highest level of privacy protection. In almost all circumstances, police cannot search your home without a **warrant** signed by a judge. Exceptions exist only in emergencies (e.g. chasing a fleeing suspect or protecting someone in danger) or if you freely give consent. *Action point:* You have the right to ask to see a warrant before permitting entry.",
        articleRef: "us-amend-4"
      },
      "us-r-digital-search": {
        title: "Searches of Your Phone or Laptop",
        content: "The Supreme Court has ruled that modern cell phones contain vast amounts of private data, requiring the protection of the **Fourth Amendment**. Police generally *cannot* search your phone without a **warrant**, even if you are arrested. *Action point:* You are not required to unlock your device or provide passwords without a court order.",
        articleRef: "us-amend-4"
      },
      "us-r-public-search": {
        title: "Searches in Public Spaces or Cars",
        content: "In public, your expectation of privacy is lower. Police can search your car if they have **probable cause** (reasonable belief of illegal items inside) or perform a brief outer-clothing pat-down if they have reasonable suspicion you are armed. *Action point:* You can clearly state: 'I do not consent to searches.'",
        articleRef: "us-amend-4"
      },
      "us-r-govt-speech": {
        title: "Government Restrictions on Speech",
        content: "The **First Amendment** directly prevents government entities (including police, city halls, and public schools) from restricting speech based on its message. Government censorship is subject to the strictest legal scrutiny. *Action point:* While the government can regulate the 'time, place, and manner' of speech (e.g. requiring a permit for loud night protests), they cannot ban the speech because they dislike the message.",
        articleRef: "us-amend-1"
      },
      "us-r-private-speech": {
        title: "Private Platforms or Employers",
        content: "The **First Amendment** only restricts the *government*. It does not apply to private entities, such as private employers or social media platforms. Private platforms have the legal right to enforce terms of service and remove content, and private employers can terminate employees for speech (unless protected by specific employment or labor laws).",
        articleRef: "us-amend-1"
      },
      "us-r-silence": {
        title: "Right to Remain Silent",
        content: "The **Fifth Amendment** guarantees your right to refuse to answer questions that might incriminate you. You cannot be penalized for exercising this right. *Action point:* You can say: 'I am exercising my right to remain silent and I want to speak to an attorney.' All questioning must cease immediately.",
        articleRef: "us-amend-5"
      },
      "us-r-trial": {
        title: "Right to a Fair Trial",
        content: "The **Fifth Amendment** (due process) and the Sixth Amendment guarantee that if you are accused, you have a right to know the charges, have a speedy trial, confront witnesses, and have a lawyer. If you cannot afford a lawyer, the government must provide one.",
        articleRef: "us-amend-5"
      }
    }
  },
  IN: {
    countryName: "India",
    flagEmoji: "????",
    description: "The longest written constitution of any sovereign country in the world, containing 395 articles in 22 parts and 12 schedules (at adoption).",
    articles: [
      {
        id: "in-art-19",
        title: "Article 19",
        subtitle: "Protection of Certain Rights Regarding Freedom of Speech, etc.",
        summary: "Guarantees Indian citizens six democratic freedoms, including freedom of speech and expression, peaceful assembly, forming associations, free movement, residence, and trade.",
        text: "All citizens shall have the right— (a) to freedom of speech and expression; (b) to assemble peaceably and without arms; (c) to form associations or unions or co-operative societies; (d) to move freely throughout the territory of India; (e) to reside and settle in any part of the territory of India; and (g) to practice any profession, or to carry on any occupation, trade or business.",
        context: "Enacted in 1950. While granting broad freedoms, it allows the state to impose 'reasonable restrictions' on grounds like national security, public order, decency, and relations with foreign states.",
        glossary: {
          "reasonable restrictions": "Limits placed on rights by law that are balanced, fair, and not arbitrary.",
          "public order": "The peace, safety, and tranquility of the general community."
        },
        tags: ["speech", "assembly", "association", "movement", "profession", "business", "protest"]
      },
      {
        id: "in-art-21",
        title: "Article 21",
        subtitle: "Protection of Life and Personal Liberty",
        summary: "No person can be deprived of their life or personal liberty except according to procedures established by law. Courts have expanded this to include privacy, clean environment, and education.",
        text: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
        context: "Widely regarded as the heart of the Constitution. Through landmark judicial rulings, Article 21 has been interpreted to encompass the right to privacy (2017), right to clean water, right to livelihood, and medical care.",
        glossary: {
          "procedure established by law": "A formal process enacted by a legislature that must be fair, just, and reasonable, rather than arbitrary.",
          "personal liberty": "The freedom of an individual to behave, think, and live without unjust governmental control."
        },
        tags: ["life", "liberty", "privacy", "health", "arrest", "environment", "education"]
      }
    ],
    wizard: [
      {
        id: "in-q1",
        question: "What legal concern do you want to resolve?",
        options: [
          { text: "My freedom of speech or protest is being restricted.", next: "in-q-speech" },
          { text: "My personal safety, privacy, or liberty is threatened.", next: "in-q-liberty" }
        ]
      },
      {
        id: "in-q-speech",
        question: "In what way is your freedom of expression restricted?",
        options: [
          { text: "Protesting or gathering in a public space", result: "in-r-protest" },
          { text: "Sharing views online or on social media", result: "in-r-online-speech" }
        ]
      },
      {
        id: "in-q-liberty",
        question: "What is the primary threat to your liberty?",
        options: [
          { text: "Concerns about government surveillance or data privacy", result: "in-r-privacy" },
          { text: "Arrest or detention by law enforcement authorities", result: "in-r-detention" }
        ]
      }
    ],
    results: {
      "in-r-protest": {
        title: "Freedom of Assembly in India",
        content: "Under **Article 19(1)(b)**, citizens have the right to assemble peaceably and without arms. However, the government can impose *reasonable restrictions* in the interest of public order or traffic management. *Action point:* Peaceful demonstrations are protected, but local police permits (e.g., Section 144 orders) can legally restrict gatherings if public peace is threatened.",
        articleRef: "in-art-19"
      },
      "in-r-online-speech": {
        title: "Online Expression in India",
        content: "Your right to online expression falls under **Article 19(1)(a)** (Freedom of Speech and Expression). The Supreme Court struck down Section 66A of the IT Act, which allowed arrests for 'offensive' online posts, reinforcing digital expression. However, posts causing public disharmony or national security risks can still face restrictions.",
        articleRef: "in-art-19"
      },
      "in-r-privacy": {
        title: "Right to Privacy as a Fundamental Right",
        content: "In the landmark *Puttaswamy* judgment (2017), the Supreme Court ruled that the **Right to Privacy** is an integral part of life and liberty under **Article 21**. Any state invasion of privacy (like phone tapping or biometric collection) must satisfy a three-fold test: legality, necessity, and proportionality.",
        articleRef: "in-art-21"
      },
      "in-r-detention": {
        title: "Rights Upon Arrest in India",
        content: "Under **Article 21** and Article 22, you have critical protections if arrested. You must be informed of the grounds of your arrest, have the right to consult a lawyer of your choice, and must be produced before a magistrate within 24 hours of arrest. *Action point:* You cannot be detained indefinitely without judicial oversight.",
        articleRef: "in-art-21"
      }
    }
  },
  DE: {
    countryName: "Germany",
    flagEmoji: "????",
    description: "The Basic Law (Grundgesetz) was enacted in 1949 to establish a democratic federal state, prioritizing human dignity as its core inviolable value.",
    articles: [
      {
        id: "de-art-1",
        title: "Article 1",
        subtitle: "Human Dignity",
        summary: "Human dignity is inviolable. To respect and protect it is the duty of all state authority. This forms the foundation of all German constitutional rights.",
        text: "Human dignity shall be inviolable. To respect and protect it shall be the duty of all state authority. The German people therefore acknowledge inviolable and inalienable human rights as the basis of every community, of peace and of justice in the world.",
        context: "Adopted in 1949 directly in response to the atrocities committed under the National Socialist regime. It is protected by the 'eternity clause' (Article 79), meaning it can never be amended or abolished.",
        glossary: {
          "inviolable": "Secure from destruction, infringement, or desecration; absolute.",
          "state authority": "Any government agency, police force, court, or official representing the public power."
        },
        tags: ["dignity", "human rights", "equality", "state", "ethics"]
      },
      {
        id: "de-art-5",
        title: "Article 5",
        subtitle: "Freedom of Expression, Arts, and Sciences",
        summary: "Guarantees freedom of opinion, speech, press, and artistic/scientific research. However, it explicitly states these rights find limits in general laws and the protection of youth and personal honor.",
        text: "Every person shall have the right freely to express and disseminate his opinions in speech, writing and pictures, and to inform himself without hindrance from generally accessible sources... These rights shall find their limits in the provisions of general laws, in provisions for the protection of young persons, and in the right to personal honor.",
        context: "Establishes a free press and bans censorship. However, unlike the US, Germany places high value on personal honor and public peace, meaning hate speech (Volksverhetzung) and Nazi propaganda are constitutionally banned.",
        glossary: {
          "disseminate": "Spread or circulate information or opinions widely.",
          "personal honor": "An individual's right not to be defamed, insulted, or publicly degraded."
        },
        tags: ["speech", "opinion", "press", "media", "art", "science", "censorship", "hate speech"]
      }
    ],
    wizard: [
      {
        id: "de-q1",
        question: "What legal concern do you want to resolve?",
        options: [
          { text: "My freedom of expression or media publication is restricted.", next: "de-q-speech" },
          { text: "I want to understand basic protections against discrimination or indignity.", result: "de-r-dignity" }
        ]
      },
      {
        id: "de-q-speech",
        question: "What is the nature of the speech or content?",
        options: [
          { text: "Expressing an opinion or journalistic reporting", result: "de-r-press" },
          { text: "Content that may border on hate speech or defamation", result: "de-r-limits" }
        ]
      }
    ],
    results: {
      "de-r-dignity": {
        title: "Protection of Human Dignity",
        content: "Under **Article 1**, your dignity is absolute. This means the state cannot subject you to torture, degrading treatment, or extreme surveillance that treats you as a mere object. It also mandates that the state actively protect you from systemic discrimination or harassment.",
        articleRef: "de-art-1"
      },
      "de-r-press": {
        title: "Freedom of the Press & Expression",
        content: "Under **Article 5**, Germany guarantees that there is no official state censorship. You have the right to express opinions in print, online, or speech, and journalists have broad rights to protect their sources.",
        articleRef: "de-art-5"
      },
      "de-r-limits": {
        title: "Constitutional Limits on Speech",
        content: "Unlike absolute speech doctrines, **Article 5(2)** limits expression when it harms personal honor or violates general criminal laws. For example, incitement to hatred (Volksverhetzung), denying the Holocaust, or using symbols of unconstitutional organizations are illegal under German law and not protected.",
        articleRef: "de-art-5"
      }
    }
  },
  ZA: {
    countryName: "South Africa",
    flagEmoji: "????",
    description: "Widely regarded as one of the most progressive constitutions in the world, drafted in 1996 to build a democratic, non-racial, and non-sexist society post-apartheid.",
    articles: [
      {
        id: "za-art-9",
        title: "Section 9",
        subtitle: "Equality",
        summary: "Everyone is equal before the law and has the right to equal protection. The state may not unfairly discriminate against anyone on grounds including race, gender, sex, sexual orientation, age, or belief.",
        text: "Everyone is equal before the law and has the right to equal protection and benefit of the law... The state may not unfairly discriminate directly or indirectly against anyone on one or more grounds, including race, gender, sex, pregnancy, marital status, ethnic or social origin, colour, sexual orientation, age, disability, religion, conscience, belief, culture, language and birth.",
        context: "Adopted post-apartheid. It is unique globally for explicitly prohibiting discrimination based on sexual orientation, pregnancy, marital status, and gender, and allowing positive action (affirmative measures) to correct historical injustices.",
        glossary: {
          "discriminate": "To treat people differently and unfairly based on personal characteristics.",
          "affirmative measures": "Actions taken to promote the achievement of equality for individuals previously disadvantaged by unfair discrimination."
        },
        tags: ["equality", "discrimination", "race", "gender", "lgbtq", "rights", "fairness"]
      },
      {
        id: "za-art-27",
        title: "Section 27",
        subtitle: "Health Care, Food, Water, and Social Security",
        summary: "Guarantees the right to healthcare, sufficient food and water, and social security. The state must take reasonable measures, within its available resources, to realize these rights.",
        text: "Everyone has the right to have access to: (a) health care services, including reproductive health care; (b) sufficient food and water; and (c) social security, including, if they are unable to support themselves and their dependants, appropriate social assistance. The state must take reasonable legislative and other measures, within its available resources, to achieve the progressive realisation of each of these rights.",
        context: "Constitutes a prime example of justiciable social and economic rights. It allows citizens to take the government to court if it fails to provide basic access to water or medical care without reasonable justification.",
        glossary: {
          "progressive realisation": "The requirement that the government must actively work toward fully providing these services over time, as resources permit.",
          "justiciable": "Capable of being decided by a court of law."
        },
        tags: ["water", "healthcare", "food", "social security", "welfare", "poverty", "health"]
      }
    ],
    wizard: [
      {
        id: "za-q1",
        question: "What legal concern do you want to resolve?",
        options: [
          { text: "Discrimination or unfair treatment by the state or an employer", next: "za-q-equality" },
          { text: "Lack of access to basic needs like water, food, or healthcare", result: "za-r-socioeconomic" }
        ]
      },
      {
        id: "za-q-equality",
        question: "On what grounds do you believe you were treated unfairly?",
        options: [
          { text: "Race, gender, or sex", result: "za-r-equality-race" },
          { text: "Sexual orientation or marital status", result: "za-r-equality-lgbtq" },
          { text: "Other factors (age, belief, culture, disability)", result: "za-r-equality-other" }
        ]
      }
    ],
    results: {
      "za-r-socioeconomic": {
        title: "Access to Basic Needs & Welfare",
        content: "Under **Section 27**, the government is legally mandated to provide access to clean water, basic food, and healthcare. If the state fails to show a reasonable plan to supply these services, communities can seek redress in courts. *Action point:* No healthcare facility may refuse emergency medical treatment.",
        articleRef: "za-art-27"
      },
      "za-r-equality-race": {
        title: "Equality & Racial/Gender Protections",
        content: "Under **Section 9**, the constitution strictly outlaws discrimination based on race or gender. It also authorizes affirmative actions to remediate historical apartheid disparities. Unfair treatment by private companies is also illegal under the Promotion of Equality Act.",
        articleRef: "za-art-9"
      },
      "za-r-equality-lgbtq": {
        title: "Protections for LGBTQ+ and Marital Status",
        content: "South Africa's constitution was the first in the world to outlaw discrimination based on **sexual orientation**. This protection guarantees equal marriage rights, inheritance, and employment protections for LGBTQ+ individuals.",
        articleRef: "za-art-9"
      },
      "za-r-equality-other": {
        title: "General Protection from Unfair Discrimination",
        content: "Discrimination based on disability, age, culture, religion, or language is strictly prohibited by **Section 9**. Public institutions must accommodate languages and religious beliefs reasonably.",
        articleRef: "za-art-9"
      }
    }
  }
};

export default constitutionData;
