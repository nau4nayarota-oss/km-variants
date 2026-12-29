// Новый контракт добавляется записью в CONTRACTS, новый сертификат записью в CERTS.
// Файлы пока лежат на действующем сайте, пути сохранены.
const FILES = 'https://www.kmnw.ru';

// seq('31209-02-', 1, 6) => 31209-02-001 … 31209-02-006
const seq = (prefix, from, to) => Array.from({ length: to - from + 1 }, (_, i) => prefix + String(from + i).padStart(3, '0'));

const DRV_10_11 = { name: 'Драйверы', size: '667 МБ', url: '/upload/pasport for IZ-2023-05/Drivers.zip' };

const CONTRACTS = [
  {
    no: '046-24', date: '20.08.2024', item: 'ПК Variant Z1', made: '2024', warranty: '12 месяцев',
    serials: ['40829-07-001', '40426-07-002'],
    files: [
      { name: 'Паспорт', size: 'PDF, 727 КБ', url: '/upload/contract046-24/Паспорт.pdf' },
      { name: 'Фотографии и сертификаты', size: 'RAR, 6,2 МБ', url: '/upload/contract046-24/Фотографии+сертификаты.rar' },
      { name: 'Драйверы на сайте MSI', url: 'https://ru.msi.com/Motherboard/A520M-PRO/support' },
    ],
  },
  {
    no: '06/24/ОАЭ/223/МП', item: 'Автоматизированное рабочее место Universal D1D',
    serials: ['40402-11-001', ...seq('40426-07-', 1, 15)],
    files: [
      { name: 'Паспорт', size: 'PDF, 727 КБ', url: '/upload/spbgu-06-24-223/Паспорт.pdf' },
      { name: 'Фотографии и сертификаты', size: 'RAR, 6,2 МБ', url: '/upload/spbgu-06-24-223/Фотографии+сертификаты.rar' },
      { name: 'Драйверы на сайте Gigabyte', url: 'https://www.gigabyte.ru/products/page/mb/H610M-S2H-V2-DDR4-rev-10/support#support-dl' },
    ],
  },
  {
    no: '0372200031623000044001', date: '20.11.2023', item: 'Рабочая станция тип 3 UNIVERSAL D1N', made: '2023', warranty: '12 месяцев',
    serials: [...seq('31209-02-', 1, 6), ...seq('31209-03-', 1, 13), '31209-04-001'],
    files: [
      { name: 'Паспорт', size: 'DOCX, 56 КБ', url: '/help/drivers/contract0372200031623000044001/pasport-0372200031623000044001.docx' },
      DRV_10_11,
    ],
  },
  {
    no: 'ИЗ/2023-05', date: '08.09.2023', item: 'Автоматизированное рабочее место Universal (моноблок)', made: '2023', warranty: '24 месяца',
    serials: seq('30920-06-', 1, 40),
    files: [
      { name: 'Паспорт', size: 'DOCX, 56 КБ', url: '/upload/pasport for IZ-2023-05/pasport.docx' },
      DRV_10_11,
    ],
  },
  {
    no: '23/023/ЭА', date: '21.03.2023', item: 'Системный блок Universal D1', made: '27.04.2023', warranty: '36 месяцев',
    customer: 'ГБУЗ АО «АКПТД»', eis: '0124200000623000821', ikz: '232290105289729010100100230012620244',
    parts: ['Процессор AMD Ryzen 5 4600G', 'Системная плата Asrock B550M PRO4', 'Память Digma 8 ГБ DDR4 2666 МГц', 'SSD Netac SA500 480 ГБ', 'Корпус Winard 5826'],
    // Серийные номера комплектующих: процессор, плата, память, SSD
    units: {
      '30414-17-001': ['9LC8517O20323_100-000000147', 'FCM0XB024210', 'D2D106F6', 'W23W005973T'],
      '30414-16-001': ['9LC8517O20321_100-000000147', 'FBM0XB040171', 'D2D10CA4', 'W23W005968T'],
      '30414-16-002': ['9LC8517O20320_100-000000147', 'FBM0XB040172', 'D2D10CA3', 'W23W005962T'],
      '30414-16-003': ['9LC8517O20324_100-000000147', 'FCM0XB024637', 'D2D10C82', 'W23W005966T'],
      '30414-16-004': ['9LC8517O20457_100-000000147', 'FBM0XB040174', 'D2D10CA2', 'W23W005967T'],
      '30414-16-005': ['9LC8517O20326_100-000000147', 'FBM0XB040175', 'D2D10CA0', 'W23W006000T'],
      '30414-16-006': ['9LC8517O20438_100-000000147', 'FBM0XB040176', 'D2D10C81', 'W23W005961T'],
      '30414-16-007': ['9LC8517O20325_100-000000147', 'FBM0XB040177', 'D2D1076D', 'W23W005993T'],
      '30414-16-008': ['9LC8517O20319_100-000000147', 'FBM0XB040178', 'D2D107B5', 'W23W005994T'],
      '30414-16-009': ['9LC8517O20317_100-000000147', 'FBM0XB040179', 'D2D107B7', 'W23W005999T'],
      '30414-16-010': ['9LC8517O20315_100-000000147', 'FBM0XB040180', 'D2D107B6', 'W23W005992T'],
    },
    files: [],
  },
];
CONTRACTS.forEach(c => { c.serials ??= Object.keys(c.units); });

const SERVERS = [
  {
    name: 'RAMEC Tsunami-1 S011 M4', photo: '/help/drivers/ramec/photo/SuperChassis.jpg',
    spec: [['Процессор', '2 × Intel Xeon Silver 4214R'], ['Системная плата', 'C621'], ['Память', '4 × 64 ГБ DDR4 ECC REG'], ['Накопители', '2 × SSD 480 ГБ SATA, 8 × HDD 1,2 ТБ SAS'], ['Порты', '2 × SATA, 9 × PCIe, 2 × LAN, IPMI'], ['RAID', '0, 1, 5, 6, 10, 50, 60'], ['Контроллер', 'Broadcom/LSI 9361-8i SGL'], ['Видеокарта', 'PowerColor AMD Radeon RX 6400'], ['Корпус', 'SuperMicro CSE-745BAC-R1K23B']],
    files: [
      { name: 'Сертификат соответствия', size: 'PDF, 1,5 МБ', url: '/help/drivers/ramec/photo/sertifikat.pdf' },
      { name: 'Выписка из реестра', size: 'PDF, 44 КБ', url: '/help/drivers/ramec/photo/vupiska.pdf' },
      { name: 'Драйверы на сайте «Гравитон»', url: 'https://graviton.ru/page/zagruzka-drayverov/' },
    ],
  },
  {
    name: 'UNIVERSAL S1 на платформе ASUS', photo: '/help/drivers/servers/photo/1us311.png',
    spec: [['Процессор', 'Intel Xeon Silver 4216'], ['Системная плата', 'ASUS Z11PR-D16'], ['Память', '8 × 32 ГБ DDR4 Nanya'], ['Накопители', '4 × SSD Foxline X5SE 512 ГБ'], ['Порты', '11 × SATA, 8 × PCIe, 2 × LAN, IPMI'], ['RAID', '0, 1, 5, 10'], ['Охлаждение', 'QLogic AHS-S10200 1U'], ['Видеокарта', 'PowerColor AMD Radeon RX 6400'], ['Корпус', 'Chenbro RM13310H01*15151, 1U']],
    files: [{ name: 'Драйверы на сайте ASUS', url: 'https://www.asus.com/ru/networking-iot-servers/servers/server-motherboards/z11pr-d16/helpdesk_download/?model2Name=Z11PR-D16' }],
  },
];

const COMMON = [
  { name: 'Платформа Intel 10–11 поколения', size: 'ZIP, 667 МБ', url: '/upload/pasport for IZ-2023-05/Drivers.zip' },
  { name: 'Платформа Intel 12–14 поколения', size: 'ZIP, 203 МБ', url: '/upload/pasport for IZ-2023-05/HN-DP1000T-D_Win10_Win11_DRV.zip' },
];

// till в формате ГГГГ-ММ-ДД: просроченные сами уходят в архив
const CERTS = [
  { title: 'Компьютеры UNIVERSAL D, UNIVERSAL P и серверы UNIVERSAL S', no: 'ЕАЭС RU C-RU.НВ26.B.02509/22', from: '16.12.2022', till: '2027-12-15', img: '/upload/medialibrary/bc4/bc416dff02913d11a3384fac764ee966.jpg' },
  { title: 'Партнёр YADRO', no: 'Партнёрский сертификат', from: '19.01.2023', img: '/company/certificate/Сертификат_партнера-001.jpg' },
  { title: 'Партнёр RDW Computers', no: 'Партнёрский сертификат', from: '01.08.2024', till: '2025-08-01', img: '/company/certificate/rdw_certificate.jpg' },
  { title: 'Партнёр Delta Computers', no: 'Партнёрский сертификат', from: '06.05.2024', till: '2024-12-31', img: '/company/certificate/delta.png' },
  { title: 'Моноблоки UNIVERSAL', no: 'ЕАЭС RU C-RU.НА46.B.01021/21', from: '27.04.2021', till: '2023-08-26', img: '/upload/medialibrary/58d/58dbc1b77ad0691206ffdd163d08c7fd.jpg' },
  { title: 'Системные блоки UNIVERSAL', no: 'RU C-RU.МЕ83.B.00380', from: '11.07.2018', till: '2023-07-10', img: '/company/certificate/Сертификат Блок 2018.jpg' },
  { title: 'Серверы UNIVERSAL', no: 'RU C-RU.МЕ83.B.00381', from: '11.07.2018', till: '2023-07-10', img: '/company/certificate/Сертификат Сервер 2018.jpg' },
  { title: 'Система менеджмента качества, ISO 9001-2015', no: 'РОСС RU.13CK03.00723', from: '16.05.2018', till: '2021-05-15', img: '/company/certificate/ИСО КМ ИС на рус..jpg' },
];
