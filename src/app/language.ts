import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';

export type LanguageCode = 'ru' | 'kz' | 'eng' | 'lat';

export type HomeNavigationKey =
  | 'aboutMe'
  | 'skills'
  | 'education'
  | 'contacts'
  | 'workExperience'
  | 'portfolio';

export type MainNavigationKey =
  | 'home'
  | 'about'
  | 'skills'
  | 'education'
  | 'experience'
  | 'projects'
  | 'contact';

export type SectionKey =
  | 'about'
  | 'skills'
  | 'education'
  | 'experience'
  | 'projects'
  | 'contact';

export interface SectionCard {
  label: string;
  placeholder: string;
  url?: string;
}

export interface SectionContent {
  number: string;
  title: string;
  summary: string;
  prompt: string;
  cards: SectionCard[];
}

export interface LocaleMessages {
  languageSelector: string;
  languageNames: Record<LanguageCode, string>;
  homeRegion: string;
  homeTitle: string;
  homeNavigation: string;
  homeLinks: Record<HomeNavigationKey, string>;
  mainNavigation: string;
  mainLinks: Record<MainNavigationKey, string>;
  footerCv: string;
  footerTagline: string;
  backToHome: string;
  profileSection: string;
  contentNote: string;
  addDetails: string;
  sections: Record<SectionKey, SectionContent>;
}

export const TRANSLATIONS = {
  ru: {
    languageSelector: 'Выбрать язык',
    languageNames: {
      ru: 'Русский',
      kz: 'Казахский',
      eng: 'Английский',
      lat: 'Латинский'
    },
    homeRegion: 'Главная страница портфолио',
    homeTitle: 'Личное портфолио',
    homeNavigation: 'Разделы портфолио',
    homeLinks: {
      aboutMe: 'Обо мне',
      skills: 'Навыки',
      education: 'Образование',
      contacts: 'Контакты',
      workExperience: 'Опыт работы',
      portfolio: 'Портфолио'
    },
    mainNavigation: 'Основная навигация',
    mainLinks: {
      home: 'Главная',
      about: 'Обо мне',
      skills: 'Навыки',
      education: 'Образование',
      experience: 'Опыт',
      projects: 'Проекты',
      contact: 'Контакты'
    },
    footerCv: 'Личное резюме',
    footerTagline: 'Шаблон личного портфолио',
    backToHome: '← На главную',
    profileSection: 'РАЗДЕЛ ПРОФИЛЯ',
    contentNote: 'ПРИМЕЧАНИЕ',
    addDetails: 'ДОБАВИТЬ ДАННЫЕ',
    sections: {
      about: {
        number: '01',
        title: 'Обо мне',
        summary: 'Краткое представление и профессиональный опыт.',
        prompt: 'Меня зовут Кирилл. Я люблю играть в волейбол, рисовать и программировать. Я хочу попробовать себя в разных направлениях IT, поэтому стараюсь выбирать разные дисциплины по выбору в университете. Мой главный принцип — никогда не сдаваться!',
        cards: [
          { label: 'ВВЕДЕНИЕ', placeholder: 'Я студент и хочу работать в сфере IT и зарабатывать много денег.' },
          {
            label: 'ПРОФЕССИОНАЛЬНЫЙ ОПЫТ',
            placeholder: 'У меня пока нет опыта работы, но я хочу его получить.'
          },
          { label: 'ТЕКУЩИЕ ЦЕЛИ', placeholder: 'Я хочу учиться и пробовать себя в как можно большем количестве сфер IT.' }
        ]
      },
      skills: {
        number: '02',
        title: 'Навыки',
        summary: 'Обзор технических и личных сильных сторон.',
        prompt: 'Разделите навыки по категориям и укажите только то, что можете уверенно описать.',
        cards: [
          { label: 'ТЕХНИЧЕСКИЕ НАВЫКИ', placeholder: '[Добавьте языки, фреймворки и инструменты]' },
          { label: 'ЛИЧНЫЕ НАВЫКИ', placeholder: '[Добавьте важные навыки общения и взаимодействия]' },
          { label: 'ЯЗЫКИ', placeholder: '[Добавьте языки и уровень владения]' }
        ]
      },
      education: {
        number: '03',
        title: 'Образование',
        summary: 'Обучение, курсы и важные академические достижения.',
        prompt: 'Перечислите образование в обратном хронологическом порядке и укажите важные предметы или курсы.',
        cards: [
          { label: 'ШКОЛЬНОЕ ОБРАЗОВАНИЕ', placeholder: 'Лицей с углублённым изучением физики и математики' },
          { label: 'УНИВЕРСИТЕТ', placeholder: '3-й курс бакалавриата по специальности «Информационные системы» в KBTU' },
          { label: 'ПРОЧИЕ КУРСЫ', placeholder: "Cisco Netacad: Основы кибербезопасности, 'Huawei HCIA computing V3.0', 'Cisco netacad Networking '" }
        ]
      },
      experience: {
        number: '04',
        title: 'Опыт',
        summary: 'Профессиональные роли, обязанности и достижения.',
        prompt: 'Для каждой роли укажите проверяемые даты, обязанности и результаты.',
        cards: [
          { label: 'ДОЛЖНОСТЬ И ОРГАНИЗАЦИЯ', placeholder: '[Добавьте должность и организацию]' },
          { label: 'ДАТЫ', placeholder: '[Добавьте даты начала и окончания]' },
          { label: 'ОБЯЗАННОСТИ И РЕЗУЛЬТАТЫ', placeholder: '[Добавьте основные обязанности и достижения]' }
        ]
      },
      projects: {
        number: '05',
        title: 'Проекты',
        summary: 'Избранные работы, описание проектов и технологии.',
        prompt: 'Укажите проекты, в которых вы участвовали. Добавьте свою роль и фактически использованные технологии.',
        cards: [
          { label: 'RSA and Digital Signatures', placeholder: 'Реализовано с нуля.', url: 'https://github.com/Flyli0/RSA-and-Signatures' },
          { label: 'University system on Java', placeholder: 'Очень крутое ООП.', url: 'https://github.com/Flyli0/OOP_final_Project' },
          { label: 'Hashing Algorithms', placeholder: 'Реализовано с нуля.', url: 'https://github.com/Flyli0/Hashing' },
          { label: 'Algorithms and Data Structures', placeholder: '', url: 'https://github.com/Flyli0/ADS' }
        ]
      },
      contact: {
        number: '06',
        title: 'Контакты',
        summary: 'Контактные данные и ссылки на профессиональные профили.',
        prompt: 'Публикуйте только те контактные данные и профессиональные профили, которыми готовы поделиться.',
        cards: [
          { label: 'ЭЛЕКТРОННАЯ ПОЧТА', placeholder: '[Добавьте профессиональный адрес электронной почты]' },
          { label: 'GITHUB', placeholder: '[Добавьте ссылку на профиль GitHub]' },
          { label: 'LINKEDIN', placeholder: '[Добавьте ссылку на профиль LinkedIn]' }
        ]
      }
    }
  },
  kz: {
    languageSelector: 'Тілді таңдау',
    languageNames: {
      ru: 'Орыс тілі',
      kz: 'Қазақ тілі',
      eng: 'Ағылшын тілі',
      lat: 'Латын тілі'
    },
    homeRegion: 'Жеке портфолионың басты беті',
    homeTitle: 'Жеке портфолио',
    homeNavigation: 'Портфолио бөлімдері',
    homeLinks: {
      aboutMe: 'Мен туралы',
      skills: 'Дағдылар',
      education: 'Білім',
      contacts: 'Байланыс',
      workExperience: 'Жұмыс тәжірибесі',
      portfolio: 'Портфолио'
    },
    mainNavigation: 'Басты навигация',
    mainLinks: {
      home: 'Басты бет',
      about: 'Мен туралы',
      skills: 'Дағдылар',
      education: 'Білім',
      experience: 'Тәжірибе',
      projects: 'Жобалар',
      contact: 'Байланыс'
    },
    footerCv: 'Жеке түйіндеме',
    footerTagline: 'Жеке портфолио үлгісі',
    backToHome: '← Басты бетке',
    profileSection: 'ПРОФИЛЬ БӨЛІМІ',
    contentNote: 'МАЗМҰН ТУРАЛЫ ЕСКЕРТПЕ',
    addDetails: 'МӘЛІМЕТ ҚОСУ',
    sections: {
      about: {
        number: '01',
        title: 'Мен туралы',
        summary: 'Өзіңіз туралы қысқаша таныстыру және кәсіби тәжірибе.',
        prompt: 'Менің атым — Кирилл. Волейбол ойнағанды, сурет салғанды және бағдарламалағанды ұнатамын. IT саласының әртүрлі бағыттарын байқап көргім келеді, сондықтан университетте әртүрлі таңдау пәндерін таңдауға тырысамын. Негізгі ұстанымым — ешқашан берілмеу!',
        cards: [
          { label: 'КІРІСПЕ', placeholder: 'Мен студентпін, IT саласында жұмыс істеп, көп ақша тапқым келеді.' },
          { label: 'КӘСІБИ ТӘЖІРИБЕ', placeholder: 'Әзірге жұмыс тәжірибем жоқ, бірақ оны жинағым келеді.' },
          { label: 'ҚАЗІРГІ МАҚСАТТАР', placeholder: 'IT саласының мүмкіндігінше көп бағытын оқып, байқап көргім келеді.' }
        ]
      },
      skills: {
        number: '02',
        title: 'Дағдылар',
        summary: 'Техникалық және тұлғааралық дағдыларға қысқаша шолу.',
        prompt: 'Дағдыларды санаттарға бөліп, сенімді түрде сипаттай алатын құралдар мен қабілеттерді ғана көрсетіңіз.',
        cards: [
          { label: 'ТЕХНИКАЛЫҚ ДАҒДЫЛАР', placeholder: '[Бағдарламалау тілдерін, фреймворктер мен құралдарды қосыңыз]' },
          { label: 'ТҰЛҒААРАЛЫҚ ДАҒДЫЛАР', placeholder: '[Маңызды қарым-қатынас дағдыларын қосыңыз]' },
          { label: 'ТІЛДЕР', placeholder: '[Тілдер мен меңгеру деңгейін көрсетіңіз]' }
        ]
      },
      education: {
        number: '03',
        title: 'Білім',
        summary: 'Оқу, курстар және маңызды академиялық жетістіктер.',
        prompt: 'Біліміңізді соңғысынан бастап ретімен көрсетіп, маңызды пәндер мен курстарды қосыңыз.',
        cards: [
          { label: 'МЕКТЕП БІЛІМІ', placeholder: 'Физика мен математикаға басымдық беретін лицей' },
          { label: 'УНИВЕРСИТЕТ', placeholder: 'KBTU-да ақпараттық жүйелер мамандығы бойынша бакалавриаттың 3-курс студенті' },
          { label: 'БАСҚА КУРСТАР', placeholder: "Cisco Netacad: Киберқауіпсіздік негіздері, 'Huawei HCIA computing V3.0', 'Cisco netacad Networking '" }
        ]
      },
      experience: {
        number: '04',
        title: 'Тәжірибе',
        summary: 'Кәсіби қызметтер, міндеттер және жетістіктер.',
        prompt: 'Әр қызмет үшін тексеруге болатын күндерді, міндеттер мен нәтижелерді көрсетіңіз.',
        cards: [
          { label: 'ЛАУАЗЫМ ЖӘНЕ ҰЙЫМ', placeholder: '[Лауазым мен ұйымды қосыңыз]' },
          { label: 'КҮНДЕР', placeholder: '[Басталу және аяқталу күндерін қосыңыз]' },
          { label: 'МІНДЕТТЕР МЕН НӘТИЖЕЛЕР', placeholder: '[Негізгі міндеттер мен жетістіктерді қосыңыз]' }
        ]
      },
      projects: {
        number: '05',
        title: 'Жобалар',
        summary: 'Таңдалған жұмыстар, жоба сипаттамалары және технологиялар.',
        prompt: 'Өзіңіз қатысқан жобаларды көрсетіңіз. Рөліңіз бен нақты қолданылған технологияларды қосыңыз.',
        cards: [
          { label: 'RSA and Digital Signatures', placeholder: 'Нөлден бастап жасалған.', url: 'https://github.com/Flyli0/RSA-and-Signatures' },
          { label: 'University system on Java', placeholder: 'Объектіге бағытталған бағдарламалаудың керемет үлгісі.', url: 'https://github.com/Flyli0/OOP_final_Project' },
          { label: 'Hashing Algorithms', placeholder: 'Нөлден бастап жасалған.', url: 'https://github.com/Flyli0/Hashing' },
          { label: 'Algorithms and Data Structures', placeholder: '', url: 'https://github.com/Flyli0/ADS' }
        ]
      },
      contact: {
        number: '06',
        title: 'Байланыс',
        summary: 'Кәсіби байланыс мәліметтері мен профиль сілтемелері.',
        prompt: 'Жариялағыңыз келетін байланыс мәліметтері мен кәсіби профильдерді ғана бөлісіңіз.',
        cards: [
          { label: 'ЭЛЕКТРОНДЫҚ ПОШТА', placeholder: '[Кәсіби электрондық пошта мекенжайын қосыңыз]' },
          { label: 'GITHUB', placeholder: '[GitHub профилінің сілтемесін қосыңыз]' },
          { label: 'LINKEDIN', placeholder: '[LinkedIn профилінің сілтемесін қосыңыз]' }
        ]
      }
    }
  },
  eng: {
    languageSelector: 'Choose language',
    languageNames: {
      ru: 'Russian',
      kz: 'Kazakh',
      eng: 'English',
      lat: 'Latin'
    },
    homeRegion: 'Portfolio home',
    homeTitle: 'Personal portfolio',
    homeNavigation: 'Portfolio sections',
    homeLinks: {
      aboutMe: 'About Me',
      skills: 'Skills',
      education: 'Education',
      contacts: 'Contacts',
      workExperience: 'Work Experience',
      portfolio: 'Portfolio'
    },
    mainNavigation: 'Main navigation',
    mainLinks: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      education: 'Education',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact'
    },
    footerCv: 'Personal CV',
    footerTagline: 'Personal portfolio template',
    backToHome: '← Back to home',
    profileSection: 'PROFILE SECTION',
    contentNote: 'CONTENT NOTE',
    addDetails: 'ADD DETAILS',
    sections: {
      about: {
        number: '01',
        title: 'About me',
        summary: 'A personal introduction and professional background.',
        prompt: "My name's Kirill. I like playing volleyball, drawing, and coding. I want to try different directions in IT, so I try to choose different elective courses at university. My main approach: Never give up!",
        cards: [
          { label: 'INTRODUCTION', placeholder: "I'm a student, and I want to work in IT and earn lots of money." },
          { label: 'PROFESSIONAL BACKGROUND', placeholder: "I don't have any work experience yet, but I want to gain some." },
          { label: 'CURRENT FOCUS', placeholder: 'I want to study and explore as many IT fields as I can.' }
        ]
      },
      skills: {
        number: '02',
        title: 'Skills',
        summary: 'A clear overview of your technical and interpersonal strengths.',
        prompt: 'Group skills by category and include only tools or abilities you can confidently describe.',
        cards: [
          { label: 'TECHNICAL SKILLS', placeholder: '[Add languages, frameworks, and tools]' },
          { label: 'SOFT SKILLS', placeholder: '[Add relevant interpersonal skills]' },
          { label: 'LANGUAGES', placeholder: '[Add languages and proficiency levels]' }
        ]
      },
      education: {
        number: '03',
        title: 'Education',
        summary: 'Studies, courses, and academic milestones.',
        prompt: 'List your education in reverse chronological order and add relevant subjects or courses.',
        cards: [
          { label: 'SCHOOL EDUCATION', placeholder: 'Lyceum with priority on physics and mathematics' },
          { label: 'UNIVERSITY', placeholder: '3rd-year Bachelor of Information Systems student at KBTU' },
          { label: 'OTHER COURSES', placeholder: "Cisco Netacad Basics of cybersecurity, 'Huawei HCIA computing V3.0', 'Cisco netacad Networking '" }
        ]
      },
      experience: {
        number: '04',
        title: 'Experience',
        summary: 'Professional roles, responsibilities, and achievements.',
        prompt: 'Describe each role with accurate dates, responsibilities, and outcomes you can verify.',
        cards: [
          { label: 'ROLE & ORGANIZATION', placeholder: '[Add position and organization]' },
          { label: 'DATES', placeholder: '[Add start and end dates]' },
          { label: 'RESPONSIBILITIES & IMPACT', placeholder: '[Add key responsibilities and achievements]' }
        ]
      },
      projects: {
        number: '05',
        title: 'Projects',
        summary: 'Selected work, project descriptions, and technologies.',
        prompt: 'Feature projects you have contributed to. Include your role and the technologies actually used.',
        cards: [
          { label: 'RSA and Digital Signatures', placeholder: 'Built from scratch.', url: 'https://github.com/Flyli0/RSA-and-Signatures' },
          { label: 'University system on Java', placeholder: 'Very cool OOP.', url: 'https://github.com/Flyli0/OOP_final_Project' },
          { label: 'Hashing Algorithms', placeholder: 'Built from scratch.', url: 'https://github.com/Flyli0/Hashing' },
          { label: 'Algorithms and Data Structures', placeholder: '', url: 'https://github.com/Flyli0/ADS' }
        ]
      },
      contact: {
        number: '06',
        title: 'Contact',
        summary: 'Professional contact details and profile links.',
        prompt: 'Share only the contact information and professional profiles you want to make public.',
        cards: [
          { label: 'EMAIL', placeholder: '[Add a professional email address]' },
          { label: 'GITHUB', placeholder: '[Add your GitHub profile URL]' },
          { label: 'LINKEDIN', placeholder: '[Add your LinkedIn profile URL]' }
        ]
      }
    }
  },
  lat: {
    languageSelector: 'Linguam elige',
    languageNames: {
      ru: 'Lingua Russica',
      kz: 'Lingua Kazakhica',
      eng: 'Lingua Anglica',
      lat: 'Lingua Latina'
    },
    homeRegion: 'Pagina principalis portfolii',
    homeTitle: 'Portfolium personale',
    homeNavigation: 'Sectiones portfolii',
    homeLinks: {
      aboutMe: 'De me',
      skills: 'Artes',
      education: 'Educatio',
      contacts: 'Contactus',
      workExperience: 'Experientia laboris',
      portfolio: 'Portfolium'
    },
    mainNavigation: 'Navigatio principalis',
    mainLinks: {
      home: 'Domus',
      about: 'De me',
      skills: 'Artes',
      education: 'Educatio',
      experience: 'Experientia',
      projects: 'Opera',
      contact: 'Contactus'
    },
    footerCv: 'Curriculum vitae personale',
    footerTagline: 'Exemplar portfolii personalis',
    backToHome: '← Ad paginam principalem',
    profileSection: 'SECTIO PERSONAE',
    contentNote: 'NOTA DE MATERIA',
    addDetails: 'ADDE NOTITIAS',
    sections: {
      about: {
        number: '01',
        title: 'De me',
        summary: 'Introductio personalis et curriculum professionale.',
        prompt: 'Kirillus appellor. Pila volatica ludere, pingere et programmare mihi placet. Diversas informaticae vias experiri volo; itaque disciplinas optativas diversas in universitate eligere conor. Principium meum praecipuum: Numquam desistere!',
        cards: [
          { label: 'INTRODUCTIO', placeholder: 'Discipulus sum; in campo informaticae laborare et multam pecuniam mereri volo.' },
          { label: 'CURRICULUM PROFESSIONALE', placeholder: 'Nondum laboris experientiam habeo, sed eam adipisci cupio.' },
          { label: 'STUDIA NUNC', placeholder: 'Studere et quam plurimas informaticae regiones experiri volo.' }
        ]
      },
      skills: {
        number: '02',
        title: 'Artes',
        summary: 'Conspectus facultatum technicarum et socialium.',
        prompt: 'Artes per genera dispone; ea tantum instrumenta et facultates enumera quae confidenter explicare potes.',
        cards: [
          { label: 'ARTES TECHNICAE', placeholder: '[Linguae programmandi, instrumenta et structuras adde]' },
          { label: 'ARTES SOCIALES', placeholder: '[Artes communicationis adde]' },
          { label: 'LINGUAE', placeholder: '[Linguas et gradum peritiae adde]' }
        ]
      },
      education: {
        number: '03',
        title: 'Educatio',
        summary: 'Studia, cursus et res academicae memorabiles.',
        prompt: 'Studia a recentissimis incipe et materias vel cursus pertinentes adde.',
        cards: [
          { label: 'EDUCATIO SCHOLASTICA', placeholder: 'Lyceum in quo physicae et mathematicae studium praecipuum est' },
          { label: 'UNIVERSITAS', placeholder: 'Anno tertio in baccalaureatu systematum informationis apud KBTU' },
          { label: 'ALII CURSUS', placeholder: "Cisco Netacad: Fundamenta securitatis cyberneticae, 'Huawei HCIA computing V3.0', 'Cisco netacad Networking '" }
        ]
      },
      experience: {
        number: '04',
        title: 'Experientia',
        summary: 'Munera professionale, officia et res gestae.',
        prompt: 'Pro unoquoque munere tempora, officia et eventus verificabiles describe.',
        cards: [
          { label: 'MUNUS ET INSTITUTUM', placeholder: '[Munus et institutum adde]' },
          { label: 'TEMPORA', placeholder: '[Tempora initii et finis adde]' },
          { label: 'OFFICIA ET EFFECTUS', placeholder: '[Officia et res gestas adde]' }
        ]
      },
      projects: {
        number: '05',
        title: 'Opera',
        summary: 'Opera selecta, descriptiones et technologiae.',
        prompt: 'Opera quibus contulisti ostende. Munus tuum et technologias adhibitas indica.',
        cards: [
          { label: 'RSA and Digital Signatures', placeholder: 'Ab initio effectum.', url: 'https://github.com/Flyli0/RSA-and-Signatures' },
          { label: 'University system on Java', placeholder: 'Programmatio obiectis ordinata valde praeclara.', url: 'https://github.com/Flyli0/OOP_final_Project' },
          { label: 'Hashing Algorithms', placeholder: 'Ab initio effectum.', url: 'https://github.com/Flyli0/Hashing' },
          { label: 'Algorithms and Data Structures', placeholder: '', url: 'https://github.com/Flyli0/ADS' }
        ]
      },
      contact: {
        number: '06',
        title: 'Contactus',
        summary: 'Notitiae contactus et nexus ad personas professionales.',
        prompt: 'Notitias contactus et personas professionales tantum publice communica si vis.',
        cards: [
          { label: 'CURSUS ELECTRONICUS', placeholder: '[Inscriptionem electronicam adde]' },
          { label: 'GITHUB', placeholder: '[Nexum ad personam GitHub adde]' },
          { label: 'LINKEDIN', placeholder: '[Nexum ad personam LinkedIn adde]' }
        ]
      }
    }
  }
} satisfies Record<LanguageCode, LocaleMessages>;

const LANGUAGE_TAGS: Record<LanguageCode, string> = {
  ru: 'ru',
  kz: 'kk',
  eng: 'en',
  lat: 'la'
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly languageState = signal<LanguageCode>('eng');

  readonly currentLanguage = this.languageState.asReadonly();
  readonly messages = computed(() => TRANSLATIONS[this.languageState()]);

  constructor() {
    this.document.documentElement.lang = LANGUAGE_TAGS[this.languageState()];
  }

  setLanguage(language: LanguageCode): void {
    this.languageState.set(language);
    this.document.documentElement.lang = LANGUAGE_TAGS[language];
  }
}
