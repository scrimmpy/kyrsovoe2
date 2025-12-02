import img1 from '../photos/img1.png';
import img2 from '../photos/img2.png';
import img4 from '../photos/img4.png';
import img5 from '../photos/img5.png';
import img6 from '../photos/img6.png';
import img7 from '../photos/img7.png';

export const cardData = [
    {
        id: 1,
        slug: 'kostyum-gnomik-dlinnoe-nazvanie',
        model: '3009-01',
        description: 'Отличный костюм для маленького гномика, выполнен из высококачественного хлопка. Мягкий, дышащий и долговечный. Идеален для осенних прогулок.',
        image: img1,
        title: 'Костюм Гномик длинное название',
        price: '250$',
        oldPrice: '300$',
        discount: '30%',
        size: '98-102-104-106-108-112',
        fabric: 'Хлопок'
    },
    {
        id: 2,
        slug: 'kostyum-zoo-siniy',
        model: '3009-02',
        description: 'Теплый костюм для прохладной погоды. Сочетает комфорт шерсти и стильный дизайн. Лучшая покупка в этом сезоне!',
        image: img2,
        title: 'Костюм Зоо',
        price: '200$',
        oldPrice: '250$',
        discount: '20%',
        size: '104-110',
        fabric: 'Шерсть'
    },
    {
        id: 3,
        slug: 'platie-edinorog',
        model: '3009-03',
        description: 'Нарядное шелковое платье для праздников. Легкое и воздушное, подарит ощущение сказки. Рекомендуется ручная стирка.',
        image: img4,
        title: 'Платье Единорог',
        price: '400$',
        size: '110-116',
        fabric: 'Шелк'
    },
    {
        id: 4,
        slug: 'kostyum-zoo-top',
        model: '3009-04',
        description: 'ТОП продаж! Льняной костюм, идеальный для лета. Пропускает воздух и не вызывает раздражения. Легко гладится.',
        image: img4,
        title: 'Костюм Зоо',
        price: '320$',
        discount: 'ТОП',
        size: '110-116',
        fabric: 'Лён'
    },
    {
        id: 5,
        slug: 'komplekt-zima-flis',
        model: '3009-05',
        description: 'Теплый флисовый комплект для зимних прогулок. Очень мягкий и приятный на ощупь. Сохраняет тепло даже при сильном морозе.',
        image: img5,
        title: 'Комплект Зима',
        price: '320$',
        size: '110-116',
        fabric: 'Флис'
    },
    {
        id: 6,
        slug: 'kostyum-vesna-hlopok',
        model: '3009-06',
        description: 'Универсальный хлопковый костюм для весенней погоды. Комфорт и практичность. Доступен в нескольких цветах.',
        image: img6,
        title: 'Костюм Весна',
        price: '320$',
        size: '110-116',
        fabric: 'Хлопок'
    },
    { id: 7, slug: 'platie-leto-shelk', model: '3009-07', description: 'Легкое летнее платье.', image: img7, title: 'Платье Лето', price: '150$', size: '92-98', fabric: 'Шелк' },
    { id: 8, slug: 'kostyum-dubl-8', model: '3009-08', description: 'Хлопковый костюм.', image: img1, title: 'Костюм Дубль 8', price: '280$', size: '110-116', fabric: 'Хлопок' },
    { id: 9, slug: 'kostyum-dubl-9', model: '3009-09', description: 'Шерстяной костюм.', image: img2, title: 'Костюм Дубль 9', price: '290$', size: '110-116', fabric: 'Шерсть' },
    { id: 10, slug: 'kostyum-dubl-10', model: '3009-10', description: 'Льняной костюм.', image: img4, title: 'Костюм Дубль 10', price: '300$', discount: '30%', size: '110-116', fabric: 'Лён' },
    { id: 11, slug: 'komplekt-dubl-11', model: '3009-11', description: 'Хлопковый комплект.', image: img5, title: 'Комплект Дубль 11', price: '310$', size: '110-116', fabric: 'Хлопок' },
    { id: 12, slug: 'kostyum-dubl-12', model: '3009-12', description: 'Шерстяной костюм.', image: img6, title: 'Костюм Дубль 12', price: '320$', size: '110-116', fabric: 'Шерсть' },
    { id: 13, slug: 'platie-dubl-13', model: '3009-13', description: 'Льняное платье.', image: img7, title: 'Платье Дубль 13', price: '330$', discount: 'ТОП', size: '110-116', fabric: 'Лён' }
];

export const mainPageCardData = cardData.slice(0, 6);