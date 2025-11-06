// Mock data for the prototype - will be replaced with real data later
// todo: remove mock functionality

import heroAtlas from '@assets/generated_images/Atlas_Mountains_luxury_drive_5961169c.png';
import heroCoastal from '@assets/generated_images/Coastal_highway_sunset_drive_4a56793e.png';
import heroDesert from '@assets/generated_images/Sahara_desert_adventure_8d28c57b.png';
import mercedesImg from '@assets/generated_images/Mercedes_in_Moroccan_medina_f050af0c.png';
import bmwImg from '@assets/generated_images/BMW_luxury_studio_shot_67cc2754.png';
import audiImg from '@assets/generated_images/Audi_at_Hassan_Mosque_57b538d9.png';
import peugeot3008Img from '@assets/generated_images/Peugeot_SUV_mountain_pass_f046ec40.png';
import tucsonImg from '@assets/generated_images/Hyundai_Tucson_studio_67d738ce.png';
import dusterImg from '@assets/generated_images/Dacia_Duster_countryside_78511381.png';
import corollaImg from '@assets/generated_images/Toyota_Corolla_studio_shot_3fd33e80.png';
import peugeot208Img from '@assets/generated_images/Peugeot_208_city_car_c1e916cb.png';
import clioImg from '@assets/generated_images/Renault_Clio_studio_5cd31a8a.png';
import loganImg from '@assets/generated_images/Dacia_Logan_family_sedan_fe6ce941.png';
import marrakechImg from '@assets/generated_images/Marrakech_panoramic_view_7d3b3395.png';
import casaImg from '@assets/generated_images/Casablanca_coastal_skyline_d264966a.png';
import fesImg from '@assets/generated_images/Fes_blue_gate_27949fff.png';
import rabatImg from '@assets/generated_images/Rabat_Kasbah_Oudaias_6a1ec4a3.png';
import essaouiraImg from '@assets/generated_images/Essaouira_coastal_port_a93ebbb1.png';
import agadirImg from '@assets/generated_images/Agadir_beach_resort_98092cb7.png';
import chefchaouenImg from '@assets/generated_images/Chefchaouen_blue_city_901912fc.png';
import ifraneImg from '@assets/generated_images/Ifrane_mountain_town_032e15bc.png';
import tangierImg from '@assets/generated_images/Tangier_coastal_medina_05fc2058.png';
import ouarzazateImg from '@assets/generated_images/Ouarzazate_kasbah_landscape_dab4fd27.png';
import avatar1 from '@assets/generated_images/Client_testimonial_avatar_male_48691bcb.png';
import avatar2 from '@assets/generated_images/Client_testimonial_avatar_female_cb241713.png';
import avatar3 from '@assets/generated_images/Testimonial_avatar_young_man_103ae50a.png';
import avatar4 from '@assets/generated_images/Testimonial_avatar_professional_woman_46fed0b4.png';
import blogMountains from '@assets/generated_images/Blog_scenic_mountain_routes_df4288d1.png';
import blogDesert from '@assets/generated_images/Blog_desert_driving_guide_b1fd59f8.png';
import officeImg from '@assets/generated_images/Agency_office_Khenifra_fed9cb15.png';

export const heroImages = [heroAtlas, heroCoastal, heroDesert];

export const vehicles = [
  {
    id: '1',
    name: 'Mercedes Classe C',
    category: 'Luxe',
    year: 2024,
    pricePerDay: 1200,
    transmission: 'Automatique',
    fuel: 'Diesel',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: true,
    trunkSize: 480,
    imageUrl: mercedesImg,
    badge: 'Populaire',
    rating: 5,
  },
  {
    id: '2',
    name: 'BMW Série 3',
    category: 'Luxe',
    year: 2024,
    pricePerDay: 1300,
    transmission: 'Automatique',
    fuel: 'Diesel',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: true,
    trunkSize: 480,
    imageUrl: bmwImg,
    badge: 'Nouveau',
    rating: 5,
  },
  {
    id: '3',
    name: 'Audi A4',
    category: 'Luxe',
    year: 2023,
    pricePerDay: 1400,
    transmission: 'Automatique',
    fuel: 'Diesel',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: true,
    trunkSize: 480,
    imageUrl: audiImg,
    badge: null,
    rating: 5,
  },
  {
    id: '4',
    name: 'Peugeot 3008',
    category: 'SUV',
    year: 2024,
    pricePerDay: 700,
    transmission: 'Automatique',
    fuel: 'Diesel',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: false,
    trunkSize: 520,
    imageUrl: peugeot3008Img,
    badge: 'Promo -20%',
    rating: 5,
  },
  {
    id: '5',
    name: 'Hyundai Tucson',
    category: 'SUV',
    year: 2023,
    pricePerDay: 600,
    transmission: 'Automatique',
    fuel: 'Diesel',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: false,
    trunkSize: 513,
    imageUrl: tucsonImg,
    badge: 'Populaire',
    rating: 5,
  },
  {
    id: '6',
    name: 'Dacia Duster',
    category: 'SUV',
    year: 2023,
    pricePerDay: 550,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: false,
    trunkSize: 445,
    imageUrl: dusterImg,
    badge: null,
    rating: 4,
  },
  {
    id: '7',
    name: 'Toyota Corolla',
    category: 'Berlines',
    year: 2024,
    pricePerDay: 450,
    transmission: 'Automatique',
    fuel: 'Essence',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: false,
    trunkSize: 471,
    imageUrl: corollaImg,
    badge: 'Populaire',
    rating: 5,
  },
  {
    id: '8',
    name: 'Peugeot 208',
    category: 'Citadines',
    year: 2023,
    pricePerDay: 350,
    transmission: 'Manuelle',
    fuel: 'Essence',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: false,
    trunkSize: 311,
    imageUrl: peugeot208Img,
    badge: null,
    rating: 4,
  },
  {
    id: '9',
    name: 'Renault Clio',
    category: 'Citadines',
    year: 2023,
    pricePerDay: 340,
    transmission: 'Manuelle',
    fuel: 'Essence',
    seats: 5,
    hasAC: true,
    hasBluetooth: true,
    hasGPS: false,
    trunkSize: 391,
    imageUrl: clioImg,
    badge: 'Promo -15%',
    rating: 4,
  },
  {
    id: '10',
    name: 'Dacia Logan',
    category: 'Économiques',
    year: 2023,
    pricePerDay: 280,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    seats: 5,
    hasAC: true,
    hasBluetooth: false,
    hasGPS: false,
    trunkSize: 510,
    imageUrl: loganImg,
    badge: null,
    rating: 4,
  },
];

export const destinations = [
  { id: '1', name: { ar: 'مراكش', fr: 'Marrakech' }, image: marrakechImg, distance: '2h30', description: { ar: 'المدينة الحمراء مع جامع الفنا', fr: 'La ville rouge avec la place Jemaa el-Fna' } },
  { id: '2', name: { ar: 'الدار البيضاء', fr: 'Casablanca' }, image: casaImg, distance: '3h00', description: { ar: 'العاصمة الاقتصادية ومسجد الحسن الثاني', fr: 'Capitale économique et mosquée Hassan II' } },
  { id: '3', name: { ar: 'فاس', fr: 'Fès' }, image: fesImg, distance: '2h00', description: { ar: 'عاصمة الثقافة المغربية', fr: 'Capitale culturelle du Maroc' } },
  { id: '4', name: { ar: 'الرباط', fr: 'Rabat' }, image: rabatImg, distance: '3h30', description: { ar: 'العاصمة الإدارية', fr: 'Capitale administrative' } },
  { id: '5', name: { ar: 'الصويرة', fr: 'Essaouira' }, image: essaouiraImg, distance: '4h00', description: { ar: 'المدينة الساحلية الجميلة', fr: 'Charmante ville côtière' } },
  { id: '6', name: { ar: 'أكادير', fr: 'Agadir' }, image: agadirImg, distance: '5h30', description: { ar: 'منتجع شاطئي على الأطلسي', fr: 'Station balnéaire atlantique' } },
  { id: '7', name: { ar: 'شفشاون', fr: 'Chefchaouen' }, image: chefchaouenImg, distance: '5h00', description: { ar: 'المدينة الزرقاء الساحرة', fr: 'La perle bleue' } },
  { id: '8', name: { ar: 'إفران', fr: 'Ifrane' }, image: ifraneImg, distance: '1h00', description: { ar: 'سويسرا المغرب', fr: 'La petite Suisse marocaine' } },
  { id: '9', name: { ar: 'طنجة', fr: 'Tanger' }, image: tangierImg, distance: '6h00', description: { ar: 'بوابة إفريقيا', fr: 'Porte de l\'Afrique' } },
  { id: '10', name: { ar: 'ورزازات', fr: 'Ouarzazate' }, image: ouarzazateImg, distance: '4h00', description: { ar: 'بوابة الصحراء', fr: 'Porte du désert' } },
];

export const testimonials = [
  { id: '1', name: 'Ahmed Benjelloun', city: 'Casablanca', image: avatar1, rating: 5, comment: { ar: 'خدمة ممتازة وسيارة نظيفة. أنصح بشدة!', fr: 'Service excellent et voiture impeccable. Je recommande vivement!' }, date: '2024-12-15', vehicle: 'Mercedes Classe C' },
  { id: '2', name: 'Fatima Zahra', city: 'Rabat', image: avatar2, rating: 5, comment: { ar: 'تجربة رائعة، الموظفون محترفون جدا', fr: 'Expérience formidable, personnel très professionnel' }, date: '2024-12-10', vehicle: 'Peugeot 3008' },
  { id: '3', name: 'Youssef Idrissi', city: 'Marrakech', image: avatar3, rating: 5, comment: { ar: 'أفضل وكالة تأجير في المغرب', fr: 'Meilleure agence de location au Maroc' }, date: '2024-12-05', vehicle: 'BMW Série 3' },
  { id: '4', name: 'Khadija Alami', city: 'Fès', image: avatar4, rating: 5, comment: { ar: 'أسعار معقولة وخدمة ممتازة', fr: 'Prix raisonnables et service impeccable' }, date: '2024-11-28', vehicle: 'Toyota Corolla' },
];

export const blogArticles = [
  { id: '1', title: { ar: 'أفضل 10 طرق بانورامية في المغرب', fr: 'Top 10 routes panoramiques au Maroc' }, image: blogMountains, excerpt: { ar: 'اكتشف أروع الطرق الجبلية', fr: 'Découvrez les plus belles routes de montagne' } },
  { id: '2', title: { ar: 'نصائح للقيادة في الصحراء', fr: 'Conseils pour conduire dans le désert' }, image: blogDesert, excerpt: { ar: 'دليلك الكامل للمغامرة الصحراوية', fr: 'Votre guide complet pour l\'aventure saharienne' } },
  { id: '3', title: { ar: 'عروض رمضان الخاصة', fr: 'Offres spéciales Ramadan' }, image: officeImg, excerpt: { ar: 'خصومات تصل إلى 25%', fr: 'Réductions jusqu\'à 25%' } },
];

export const faqData = [
  {
    question: { ar: 'ما هي الوثائق المطلوبة للإيجار؟', fr: 'Quels documents sont nécessaires pour louer?' },
    answer: { ar: 'رخصة قيادة سارية، بطاقة الهوية الوطنية أو جواز السفر، وبطاقة ائتمان للكفالة.', fr: 'Permis de conduire valide, carte d\'identité nationale ou passeport, et carte de crédit pour la caution.' }
  },
  {
    question: { ar: 'ما هو العمر الأدنى للسائق؟', fr: 'Quel est l\'âge minimum du conducteur?' },
    answer: { ar: 'يجب أن يكون عمر السائق 21 سنة على الأقل مع خبرة قيادة سنة واحدة على الأقل.', fr: 'Le conducteur doit avoir au moins 21 ans avec une expérience de conduite d\'au moins un an.' }
  },
  {
    question: { ar: 'هل التأمين مشمول؟', fr: 'L\'assurance est-elle incluse?' },
    answer: { ar: 'نعم، التأمين الشامل مشمول في السعر. يمكنك أيضا إضافة تأمين بريميوم.', fr: 'Oui, l\'assurance tous risques est incluse. Vous pouvez également ajouter une assurance premium.' }
  },
  {
    question: { ar: 'ما هي سياسة الإلغاء؟', fr: 'Quelle est la politique d\'annulation?' },
    answer: { ar: 'إلغاء مجاني حتى 48 ساعة قبل موعد الاستلام.', fr: 'Annulation gratuite jusqu\'à 48 heures avant la prise en charge.' }
  },
  {
    question: { ar: 'هل الكيلومترات غير محدودة؟', fr: 'Le kilométrage est-il illimité?' },
    answer: { ar: 'نعم، جميع تأجيراتنا تشمل كيلومترات غير محدودة داخل المغرب.', fr: 'Oui, toutes nos locations incluent un kilométrage illimité au Maroc.' }
  },
];

export const cities = [
  'Khénifra', 'Rabat', 'Casablanca', 'Marrakech', 'Fès', 'Tanger', 
  'Agadir', 'Béni Mellal', 'Meknès', 'Oujda', 'Essaouira', 
  'Ouarzazate', 'Errachidia', 'Ifrane', 'Tétouan'
];
