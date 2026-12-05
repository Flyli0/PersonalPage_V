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
        prompt: 'Кратко представьте себя. Расскажите об интересах, подходе к работе и целях.',
        cards: [
          { label: 'ВВЕДЕНИЕ', placeholder: '[Добавьте краткое представление о себе]' },
          {
            label: 'ПРОФЕССИОНАЛЬНЫЙ ОПЫТ',
            placeholder: '[Добавьте сведения об опыте и профессиональном пути]'
          },
          { label: 'ТЕКУЩИЕ ЦЕЛИ', placeholder: '[Чему вы учитесь или над чем работаете сейчас?]' }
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
          { label: 'УЧЕБНОЕ ЗАВЕДЕНИЕ', placeholder: '[Добавьте школу, колледж или университет]' },
          { label: 'ПРОГРАММА / СТЕПЕНЬ', placeholder: '[Добавьте программу или квалификацию]' },
          { label: 'ДАТЫ И ПОДРОБНОСТИ', placeholder: '[Добавьте даты и важные учебные курсы]' }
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
          { label: 'НАЗВАНИЕ ПРОЕКТА', placeholder: '[Добавьте название и краткое описание проекта]' },
          { label: 'ВАШ ВКЛАД', placeholder: '[Опишите свою роль]' },
          { label: 'ТЕХНОЛОГИИ И ССЫЛКИ', placeholder: '[Добавьте технологии и ссылки на проекты]' }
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
        prompt: 'Өзіңізді қысқаша таныстырыңыз. Қызығушылықтарыңыз, жұмыс тәсіліңіз және мақсаттарыңыз туралы айтыңыз.',
        cards: [
          { label: 'КІРІСПЕ', placeholder: '[Өзіңіз туралы қысқаша мәлімет қосыңыз]' },
          { label: 'КӘСІБИ ТӘЖІРИБЕ', placeholder: '[Тиісті тәжірибе мен кәсіби жолыңызды қосыңыз]' },
          { label: 'ҚАЗІРГІ МАҚСАТТАР', placeholder: '[Қазір нені үйреніп жүрсіз немесе немен айналысасыз?]' }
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
          { label: 'ОҚУ ОРНЫ', placeholder: '[Мектепті, колледжді немесе университетті қосыңыз]' },
          { label: 'БАҒДАРЛАМА / ДӘРЕЖЕ', placeholder: '[Бағдарлама немесе біліктілікті қосыңыз]' },
          { label: 'КҮНДЕР МЕН МӘЛІМЕТТЕР', placeholder: '[Күндерді және маңызды оқу курстарын қосыңыз]' }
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
          { label: 'ЖОБА АТАУЫ', placeholder: '[Жоба атауы мен қысқаша сипаттамасын қосыңыз]' },
          { label: 'СІЗДІҢ ҮЛЕСІҢІЗ', placeholder: '[Жобадағы рөліңізді сипаттаңыз]' },
          { label: 'ТЕХНОЛОГИЯЛАР МЕН СІЛТЕМЕЛЕР', placeholder: '[Технологиялар мен жоба сілтемелерін қосыңыз]' }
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
        prompt: 'Write a concise introduction in your own words. Focus on your interests, approach, and goals.',
        cards: [
          { label: 'INTRODUCTION', placeholder: '[Add a short personal introduction]' },
          { label: 'PROFESSIONAL BACKGROUND', placeholder: '[Add relevant background and experience]' },
          { label: 'CURRENT FOCUS', placeholder: '[What are you learning or working on?]' }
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
          { label: 'INSTITUTION', placeholder: '[Add school, college, or university]' },
          { label: 'PROGRAM / DEGREE', placeholder: '[Add program or qualification]' },
          { label: 'DATES & DETAILS', placeholder: '[Add dates and relevant coursework]' }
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
          { label: 'PROJECT NAME', placeholder: '[Add project name and concise description]' },
          { label: 'YOUR CONTRIBUTION', placeholder: '[Describe your role]' },
          { label: 'TECHNOLOGIES & LINKS', placeholder: '[Add technologies and project URLs]' }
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
        prompt: 'Te breviter introduce. De studiis, ratione laborandi, propositis narra.',
        cards: [
          { label: 'INTRODUCTIO', placeholder: '[Breve introductionem personalem adde]' },
          { label: 'CURRICULUM PROFESSIONALE', placeholder: '[Experientiam et curriculum adde]' },
          { label: 'STUDIA NUNC', placeholder: '[Quid nunc discis aut facis?]' }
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
          { label: 'INSTITUTUM', placeholder: '[Scholam, collegium aut universitatem adde]' },
          { label: 'PROGRAMMA / GRADUS', placeholder: '[Programma aut gradum adde]' },
          { label: 'TEMPORA ET NOTITIAE', placeholder: '[Tempora et cursus pertinentes adde]' }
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
          { label: 'NOMEN OPERIS', placeholder: '[Nomen et descriptionem brevem adde]' },
          { label: 'CONTRIBUTIO TUA', placeholder: '[Munus tuum describe]' },
          { label: 'TECHNOLOGIAE ET NEXUS', placeholder: '[Technologias et nexus adde]' }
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
