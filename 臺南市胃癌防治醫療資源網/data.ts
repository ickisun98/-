
import { Clinic } from './types';

export const CLINIC_DATA: Clinic[] = [
  // Page 1 Data
  { id: '1', district: '新營區', name: '衛生福利部新營醫院', address: '臺南市新營區信義街73號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-6351131#2126' },
  { id: '2', district: '新營區', name: '登原診所', address: '臺南市新營區延平路36號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-6322337' },
  { id: '3', district: '新營區', name: '鄭立華小兒科診所', address: '臺南市新營區中正路205號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '0952794086' },
  { id: '4', district: '新營區', name: '新興醫療社團法人新興醫院', address: '臺南市新營區中興路10號', hasScreening: true, gastroscopyType: '否', hasTherapy: true, phone: '06-6330011#308' },
  { id: '5', district: '新營區', name: '陳俊達家醫科診所', address: '臺南市新營區民治路9號', hasScreening: true, gastroscopyType: '否', hasTherapy: true, phone: '06-6321211' },
  { id: '6', district: '新營區', name: '曾建昌內小兒科診所', address: '臺南市新營區中山路202號', hasScreening: true, gastroscopyType: '一般', hasTherapy: true, phone: '06-6359119' },
  { id: '7', district: '新營區', name: '營新醫院', address: '臺南市新營區隋唐街228號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-6592345#119' },
  { id: '8', district: '鹽水區', name: '林正發診所', address: '臺南市鹽水區中正路49號', hasScreening: true, gastroscopyType: '否', hasTherapy: true, phone: '06-6522349' },
  { id: '9', district: '麻豆區', name: '王渭鵬內科診所', address: '臺南市麻豆區新生南路90號', hasScreening: true, gastroscopyType: '一般', hasTherapy: true, phone: '06-5711117' },
  { id: '10', district: '佳里區', name: '奇美醫療財團法人佳里奇美醫院', address: '臺南市佳里區佳興里佳里興606號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-7263333#33289' },
  { id: '11', district: '新化區', name: '衛生福利部臺南醫院新化分院', address: '臺南市新化區那拔林牧場72號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-5911929#3000' },
  { id: '12', district: '善化區', name: '東升診所', address: '臺南市善化區中山路230號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '0932835161' },
  { id: '13', district: '柳營區', name: '奇美醫療財團法人柳營奇美醫院', address: '臺南市柳營區太康里太康201號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-6226999#77143' },
  { id: '14', district: '六甲區', name: '賴冠維診所', address: '臺南市六甲區復興街55號', hasScreening: false, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-6990990' },
  { id: '15', district: '新市區', name: '弘大內科診所', address: '臺南市新市區中正路147號', hasScreening: true, gastroscopyType: '一般', hasTherapy: true, phone: '06-5899504' },
  { id: '16', district: '仁德區', name: '衛生福利部胸腔病院', address: '臺南市仁德區中山路864號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2146006#5301' },
  
  // Page 2 Data
  { id: '17', district: '仁德區', name: '協和家醫科診所', address: '臺南市仁德區中正路三段79號', hasScreening: true, gastroscopyType: '否', hasTherapy: true, phone: '0939229024' },
  { id: '18', district: '永康區', name: '高榮臺南分院', address: '臺南市永康區復興路427號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-3120101#68022' },
  { id: '19', district: '永康區', name: '奇美醫院', address: '臺南市永康區中華路901號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2812811#53289' },
  { id: '20', district: '東區', name: '台南新樓醫院', address: '臺南市東區東門路一段57號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2748316#1515' },
  { id: '21', district: '東區', name: '臺南市立醫院', address: '臺南市東區崇德路670號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2609926#26202' },
  { id: '22', district: '南區', name: '洪允宗診所', address: '臺南市南區金華路一段246號', hasScreening: true, gastroscopyType: '一般', hasTherapy: true, phone: '06-2915632' },
  { id: '23', district: '南區', name: '李昭榮內科診所', address: '臺南市南區金華路二段281號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2610266' },
  { id: '24', district: '中西區', name: '衛生福利部臺南醫院', address: '臺南市中西區中山路125號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2200055#2612' },
  { id: '25', district: '中西區', name: '郭綜合醫院', address: '臺南市中西區民生路二段22號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2221111#1231' },
  { id: '26', district: '北區', name: '成大醫院', address: '臺南市北區勝利路138號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2353535#3082' },
  { id: '27', district: '北區', name: '誠逸診所', address: '臺南市北區北安路一段189號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2516866' },
  
  // Page 3 Data
  { id: '28', district: '安南區', name: '臺南市立安南醫院', address: '臺南市安南區長和路二段66號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-3553111#1444' },
  { id: '29', district: '安南區', name: '奇安內科診所', address: '臺南市安南區北安路三段138號', hasScreening: true, gastroscopyType: '一般', hasTherapy: true, phone: '06-2471101' },
  { id: '30', district: '安平區', name: '豐盈診所', address: '臺南市安平區文平里永華路二段393號', hasScreening: true, gastroscopyType: '無痛/一般', hasTherapy: true, phone: '06-2989900' },

  // Adding more entries based on the image list (Health Centers / Clinics)
  { id: '31', district: '新營區', name: '新營區衛生所', address: '臺南市新營區三民路72號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-6355696#315' },
  { id: '32', district: '白河區', name: '白河區衛生所', address: '臺南市白河區國光路5號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-6852024' },
  { id: '33', district: '鹽水區', name: '鹽水區衛生所', address: '臺南市鹽水區武廟路1號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-6521041' },
  { id: '34', district: '麻豆區', name: '麻豆區衛生所', address: '臺南市麻豆區興國路11-1號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5722215#112' },
  { id: '35', district: '善化區', name: '善化區衛生所', address: '臺南市善化區中山路200號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5837035' },
  { id: '36', district: '學甲區', name: '學甲區衛生所', address: '臺南市學甲區建國路38號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-7833359#110' },
  { id: '37', district: '後壁區', name: '後壁區衛生所', address: '臺南市後壁區後壁里3號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-6872624' },
  { id: '38', district: '東山區', name: '東山區衛生所', address: '臺南市東山區東山里236號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-6802618#118' },
  { id: '39', district: '下營區', name: '下營區衛生所', address: '臺南市下營區中山路二段137號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-6892149' },
  { id: '40', district: '官田區', name: '官田區衛生所', address: '臺南市官田區中山路一段128號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5791493#115' },
  { id: '41', district: '大內區', name: '大內區衛生所', address: '臺南市大內區大內里2號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5761044#207' },
  { id: '42', district: '西港區', name: '西港區衛生所', address: '臺南市西港區中山路368號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-7952338#101' },
  { id: '43', district: '七股區', name: '七股區衛生所', address: '臺南市七股區大埕里379號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-7872277' },
  { id: '44', district: '將軍區', name: '將軍區衛生所', address: '臺南市將軍區忠興里185-6號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-7942007' },
  { id: '45', district: '北門區', name: '北門區衛生所', address: '臺南市北門區港北50號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-7862043#103' },
  { id: '46', district: '新市區', name: '新市區衛生所', address: '臺南市新市區中興街12號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5992504' },
  { id: '47', district: '安定區', name: '安定區衛生所', address: '臺南市安定區安定59-1號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5922022' },
  { id: '48', district: '山上區', name: '山上區衛生所', address: '臺南市山上區山上里35-2號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5781013#210' },
  { id: '49', district: '玉井區', name: '玉井區衛生所', address: '臺南市玉井區中正路5號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5742275' },
  { id: '50', district: '楠西區', name: '楠西區衛生所', address: '臺南市楠西區中正路226號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5751006' },
  { id: '51', district: '南化區', name: '南化區衛生所', address: '臺南市南化區南化里226-1號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5771139' },
  { id: '52', district: '左鎮區', name: '左鎮區衛生所', address: '臺南市左鎮區中正里172-15號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5731114#101' },
  { id: '53', district: '歸仁區', name: '歸仁區衛生所', address: '臺南市歸仁區中正北路一段1號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-2393309#203' },
  { id: '54', district: '關廟區', name: '關廟區衛生所', address: '臺南市關廟區中正路', hasScreening: true, gastroscopyType: '否', hasTherapy: true, phone: '06-5952395#206' },
  { id: '55', district: '龍崎區', name: '龍崎區衛生所', address: '臺南市龍崎區崎頂里158號', hasScreening: true, gastroscopyType: '否', hasTherapy: false, phone: '06-5941397#203' },
];

export const DISTRICTS = Array.from(new Set(CLINIC_DATA.map(c => c.district)));
