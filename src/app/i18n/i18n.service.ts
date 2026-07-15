import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppLanguage = 'en' | 'zh';

export interface LanguageOption {
  code: AppLanguage;
  label: string;
  nativeLabel: string;
}

const STORAGE_KEY = 'app.language';

const TRANSLATIONS: Record<AppLanguage, Record<string, string>> = {
  en: {
    'tabs.home': 'Home',
    'tabs.outlets': 'Outlets',
    'tabs.scan': 'Scan',
    'tabs.rewards': 'Rewards',
    'tabs.profile': 'Profile',
    'common.back': 'Go back',
    'common.seeAll': 'See All',
    'common.language': 'Language',
    'profile.title': 'My Profile',
    'profile.memberName': 'MY Member',
    'profile.memberDetails': 'Member details',
    'profile.settings': 'Profile settings',
    'profile.personalInformation': 'Personal Information',
    'profile.myMembership': 'My Membership',
    'profile.paymentMethods': 'Payment Methods',
    'profile.addressBook': 'Address Book',
    'profile.notificationSettings': 'Notification Settings',
    'profile.helpSupport': 'Help & Support',
    'profile.aboutUs': 'About Us',
    'profile.termsConditions': 'Terms & Conditions',
    'language.title': 'Language',
    'language.english': 'English',
    'language.chinese': 'Chinese',
    'language.cancel': 'Cancel',
  },
  zh: {
    'tabs.home': '首页',
    'tabs.outlets': '门店',
    'tabs.scan': '扫描',
    'tabs.rewards': '奖励',
    'tabs.profile': '我的',
    'common.back': '返回',
    'common.seeAll': '查看全部',
    'common.language': '语言',
    'profile.title': '我的资料',
    'profile.memberName': 'MY 会员',
    'profile.memberDetails': '会员资料',
    'profile.settings': '个人设置',
    'profile.personalInformation': '个人信息',
    'profile.myMembership': '我的会员',
    'profile.paymentMethods': '付款方式',
    'profile.addressBook': '地址簿',
    'profile.notificationSettings': '通知设置',
    'profile.helpSupport': '帮助与支持',
    'profile.aboutUs': '关于我们',
    'profile.termsConditions': '条款与条件',
    'language.title': '语言',
    'language.english': '英文',
    'language.malay': '马来文',
    'language.chinese': '中文',
    'language.cancel': '取消',
  },
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly languages: LanguageOption[] = [
    { code: 'en', label: 'English', nativeLabel: 'English' },
    { code: 'zh', label: 'Chinese', nativeLabel: '中文' },
  ];

  private readonly languageSubject = new BehaviorSubject<AppLanguage>(this.getInitialLanguage());
  readonly language$ = this.languageSubject.asObservable();

  get currentLanguage(): AppLanguage {
    return this.languageSubject.value;
  }

  get currentLanguageLabel(): string {
    return this.languages.find((language) => language.code === this.currentLanguage)?.label ?? 'English';
  }

  setLanguage(language: AppLanguage): void {
    this.languageSubject.next(language);
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language === 'zh' ? 'zh-Hans' : language;
  }

  translate(key: string): string {
    return TRANSLATIONS[this.currentLanguage][key] ?? TRANSLATIONS.en[key] ?? key;
  }

  private getInitialLanguage(): AppLanguage {
    const savedLanguage = localStorage.getItem(STORAGE_KEY) as AppLanguage | null;

    if (savedLanguage && this.isSupportedLanguage(savedLanguage)) {
      document.documentElement.lang = savedLanguage === 'zh' ? 'zh-Hans' : savedLanguage;
      return savedLanguage;
    }

    const browserLanguage = navigator.language.toLowerCase();

    if (browserLanguage.startsWith('zh')) {
      return 'zh';
    }

    return 'en';
  }

  private isSupportedLanguage(language: string): language is AppLanguage {
    return language === 'en' || language === 'zh';
  }
}
