'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Language = 'uz' | 'ru' | 'en';

export const languageNames: Record<Language, string> = {
  uz: "O'zbekcha",
  ru: 'Русский',
  en: 'English',
};

type Dict = {
  header: {
    searchPlaceholder: string;
    profile: string;
  };
  nav: {
    profile: string;
  };
  hero: {
    subtitle: string;
    shopNow: string;
  };
  products: {
    title: string;
    subtitle: string;
    addToCart: string;
    added: string;
    bonus: string;
    noProducts: string;
    unit_pubg: string;
    unit_fc: string;
    unit_cs2: string;
    unit_valorant: string;
    unit_mobileLegends: string;
  };
  custom: {
    title: string;
    subtitle: string;
    inputLabel: string;
    price: string;
    min: string;
    max: string;
    add: string;
    invalid: string;
  };
  cart: {
    title: string;
    empty: string;
    remove: string;
    total: string;
    checkout: string;
    clear: string;
    freePrize: string;
    close: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    nicknameLabel: string;
    nicknamePlaceholder: string;
    idLabel: string;
    idPlaceholder: string;
    submit: string;
    cancel: string;
    success: string;
    successDesc: string;
    orderNumber: string;
    required: string;
    close: string;
  };
  wheel: {
    title: string;
    description: string;
    spin: string;
    spinning: string;
    youWon: string;
    noSpins: string;
    noSpinsDesc: string;
    spinsAvailable: string;
    addedToCart: string;
    perDay: string;
  };
  recent: {
    title: string;
    subtitle: string;
    purchased: string;
    completed: string;
  };
  footer: {
    rights: string;
    terms: string;
    privacy: string;
    support: string;
  };
};

const uz: Dict = {
  header: {
    searchPlaceholder: 'Paketlarni qidirish...',
    profile: 'Profil',
  },
  nav: { profile: 'Profil' },
  hero: {
    subtitle: "Eng yaxshi valyuta paketlarini maxsus chegirmalar va bonuslar bilan oling",
    shopNow: 'Hozir xarid qiling',
  },
  products: {
    title: 'Valyuta paketlari',
    subtitle: "O'yin uslubingizga mos paketni tanlang",
    addToCart: 'Savatga qo\u2018shish',
    added: "Qo'shildi",
    bonus: 'Bonus',
    noProducts: 'Bu o\u2018yin uchun paketlar mavjud emas.',
    unit_pubg: 'UC',
    unit_fc: 'Ochko',
    unit_cs2: 'Kalit',
    unit_valorant: 'VP',
    unit_mobileLegends: 'Olmos',
  },
  custom: {
    title: "O'zingiz xohlagan miqdor",
    subtitle: "Tayyor paketlar mos kelmasa, kerakli miqdorni o'zingiz kiriting",
    inputLabel: 'Miqdorni kiriting',
    price: 'Narxi',
    min: 'Min',
    max: 'Maks',
    add: 'Savatga qo\u2018shish',
    invalid: "Iltimos, ruxsat etilgan oraliqda qiymat kiriting",
  },
  cart: {
    title: 'Savatcha',
    empty: 'Savatcha bo\u2018sh',
    remove: "O'chirish",
    total: 'Jami',
    checkout: 'Buyurtma berish',
    clear: 'Tozalash',
    freePrize: 'Sovg\u2018a (bepul)',
    close: 'Yopish',
  },
  checkout: {
    title: 'Buyurtmani rasmiylashtirish',
    subtitle: "Buyurtmani yetkazib berish uchun o'yindagi ma'lumotlaringizni kiriting",
    nicknameLabel: "O'yindagi nickname",
    nicknamePlaceholder: 'Masalan: ShadowNinja',
    idLabel: "O'yin ID raqami",
    idPlaceholder: 'Masalan: 123456789 (1234)',
    submit: 'Tasdiqlash',
    cancel: 'Bekor qilish',
    success: 'Buyurtma qabul qilindi!',
    successDesc: 'Buyurtmangiz muvaffaqiyatli qabul qilindi va tez orada yetkazib beriladi.',
    orderNumber: 'Buyurtma raqami',
    required: 'Bu maydonni to\u2018ldirish shart',
    close: 'Yopish',
  },
  wheel: {
    title: 'Kunlik omad chambaragi',
    description: "Chambaraqni aylantiring va ushbu o'yin uchun eksklyuziv bonuslar yutib oling! Chambaraq faqat xarid qilgandan so'ng ishlaydi.",
    spin: 'Aylantirish',
    spinning: 'Aylanmoqda...',
    youWon: 'Siz yutdingiz',
    noSpins: 'Aylantirish imkoni yo\u2018q',
    noSpinsDesc: "Chambaraqni aylantirish uchun avval shu o'yindan xarid qiling",
    spinsAvailable: 'Mavjud aylanishlar',
    addedToCart: 'Yutuq savatchaga qo\u2018shildi!',
    perDay: 'Har bir xariddan so\u2018ng 1 marta aylantirish huquqi beriladi',
  },
  recent: {
    title: "So'nggi xaridlar",
    subtitle: "Minglab o'yinchilar allaqachon bizning do'konimizdan foydalanmoqda",
    purchased: 'xarid qildi:',
    completed: 'Yakunlandi',
  },
  footer: {
    rights: 'Barcha huquqlar himoyalangan.',
    terms: 'Shartlar',
    privacy: 'Maxfiylik',
    support: "Qo'llab-quvvatlash",
  },
};

const ru: Dict = {
  header: {
    searchPlaceholder: 'Поиск пакетов...',
    profile: 'Профиль',
  },
  nav: { profile: 'Профиль' },
  hero: {
    subtitle: 'Получите лучшие пакеты валюты с эксклюзивными скидками и бонусами',
    shopNow: 'Купить сейчас',
  },
  products: {
    title: 'Пакеты валюты',
    subtitle: 'Выберите пакет, подходящий именно вам',
    addToCart: 'В корзину',
    added: 'Добавлено',
    bonus: 'Бонус',
    noProducts: 'Для этой игры пакеты недоступны.',
    unit_pubg: 'UC',
    unit_fc: 'Очков',
    unit_cs2: 'Ключей',
    unit_valorant: 'VP',
    unit_mobileLegends: 'Алмазов',
  },
  custom: {
    title: 'Произвольное количество',
    subtitle: 'Если готовые пакеты не подходят, введите нужное количество сами',
    inputLabel: 'Введите количество',
    price: 'Цена',
    min: 'Мин',
    max: 'Макс',
    add: 'В корзину',
    invalid: 'Пожалуйста, введите значение в допустимом диапазоне',
  },
  cart: {
    title: 'Корзина',
    empty: 'Корзина пуста',
    remove: 'Удалить',
    total: 'Итого',
    checkout: 'Оформить заказ',
    clear: 'Очистить',
    freePrize: 'Приз (бесплатно)',
    close: 'Закрыть',
  },
  checkout: {
    title: 'Оформление заказа',
    subtitle: 'Введите данные вашего игрового аккаунта для доставки заказа',
    nicknameLabel: 'Никнейм в игре',
    nicknamePlaceholder: 'Например: ShadowNinja',
    idLabel: 'ID игрока',
    idPlaceholder: 'Например: 123456789 (1234)',
    submit: 'Подтвердить',
    cancel: 'Отмена',
    success: 'Заказ принят!',
    successDesc: 'Ваш заказ успешно принят и скоро будет доставлен.',
    orderNumber: 'Номер заказа',
    required: 'Это поле обязательно',
    close: 'Закрыть',
  },
  wheel: {
    title: 'Ежедневное колесо удачи',
    description: 'Крутите колесо и выигрывайте эксклюзивные бонусы для этой игры! Колесо работает только после совершения покупки.',
    spin: 'Крутить',
    spinning: 'Крутится...',
    youWon: 'Вы выиграли',
    noSpins: 'Нет доступных попыток',
    noSpinsDesc: 'Чтобы крутить колесо, сначала сделайте покупку в этой игре',
    spinsAvailable: 'Доступно попыток',
    addedToCart: 'Приз добавлен в корзину!',
    perDay: 'За каждую покупку даётся 1 попытка',
  },
  recent: {
    title: 'Последние покупки',
    subtitle: 'Тысячи игроков уже пользуются нашим магазином',
    purchased: 'приобрёл(а):',
    completed: 'Завершено',
  },
  footer: {
    rights: 'Все права защищены.',
    terms: 'Условия',
    privacy: 'Конфиденциальность',
    support: 'Поддержка',
  },
};

const en: Dict = {
  header: {
    searchPlaceholder: 'Search packages...',
    profile: 'Profile',
  },
  nav: { profile: 'Profile' },
  hero: {
    subtitle: 'Get the best currency packages with exclusive discounts and bonuses',
    shopNow: 'Shop Now',
  },
  products: {
    title: 'Currency Packages',
    subtitle: 'Choose the perfect package for your playstyle',
    addToCart: 'Add to Cart',
    added: 'Added',
    bonus: 'Bonus',
    noProducts: 'No products available for this game.',
    unit_pubg: 'UC',
    unit_fc: 'PTS',
    unit_cs2: 'Keys',
    unit_valorant: 'VP',
    unit_mobileLegends: 'Diamonds',
  },
  custom: {
    title: 'Custom Amount',
    subtitle: "If the preset packages don't fit, enter your own amount",
    inputLabel: 'Enter amount',
    price: 'Price',
    min: 'Min',
    max: 'Max',
    add: 'Add to Cart',
    invalid: 'Please enter a value within the allowed range',
  },
  cart: {
    title: 'Cart',
    empty: 'Your cart is empty',
    remove: 'Remove',
    total: 'Total',
    checkout: 'Checkout',
    clear: 'Clear',
    freePrize: 'Prize (free)',
    close: 'Close',
  },
  checkout: {
    title: 'Complete Your Order',
    subtitle: 'Enter your in-game details so we can deliver your order',
    nicknameLabel: 'In-game nickname',
    nicknamePlaceholder: 'e.g. ShadowNinja',
    idLabel: 'Player ID',
    idPlaceholder: 'e.g. 123456789 (1234)',
    submit: 'Confirm Order',
    cancel: 'Cancel',
    success: 'Order Placed!',
    successDesc: 'Your order was successfully placed and will be delivered soon.',
    orderNumber: 'Order number',
    required: 'This field is required',
    close: 'Close',
  },
  wheel: {
    title: 'Daily Prize Wheel',
    description: 'Spin the wheel to win exclusive bonuses for this game! The wheel only works after you make a purchase.',
    spin: 'Spin the Wheel',
    spinning: 'Spinning...',
    youWon: 'You won',
    noSpins: 'No spins available',
    noSpinsDesc: 'Make a purchase in this game first to unlock a spin',
    spinsAvailable: 'Spins available',
    addedToCart: 'Prize added to cart!',
    perDay: 'Each purchase grants 1 spin',
  },
  recent: {
    title: 'Recent Purchases',
    subtitle: 'Join thousands of players already enjoying our store',
    purchased: 'purchased',
    completed: 'Completed',
  },
  footer: {
    rights: 'All rights reserved.',
    terms: 'Terms',
    privacy: 'Privacy',
    support: 'Support',
  },
};

export const translations: Record<Language, Dict> = { uz, ru, en };

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'gamestore_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('uz');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved && (saved === 'uz' || saved === 'ru' || saved === 'en')) {
        setLangState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const setLang = (l: Language) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
