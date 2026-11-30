export type SubjectPattern =
  | 'I'
  | 'you'
  | 'he / she / it'
  | '1人・1つ（Tom など）'
  | 'we / they'
  | '複数の人・物';

export type VerbCategory =
  | 'be動詞（現在）'
  | 'be動詞（過去）'
  | 'have / has'
  | 'do / does';

export type QuestionCategory = VerbCategory | '例外的な形';

export interface RuleTableRow {
  subject: SubjectPattern;
  bePresent: string;
  bePast: string;
  haveHas: string;
  doDoes: string;
}

export const RULE_TABLE_HEADERS: { key: keyof RuleTableRow; label: string }[] = [
  { key: 'subject', label: '主語' },
  { key: 'bePresent', label: 'be動詞（現在）' },
  { key: 'bePast', label: 'be動詞（過去）' },
  { key: 'haveHas', label: 'have / has' },
  { key: 'doDoes', label: 'do / does' },
];

export const RULE_TABLE_ROWS: RuleTableRow[] = [
  {
    subject: 'I',
    bePresent: 'am',
    bePast: 'was',
    haveHas: 'have',
    doDoes: 'do',
  },
  {
    subject: 'you',
    bePresent: 'are',
    bePast: 'were',
    haveHas: 'have',
    doDoes: 'do',
  },
  {
    subject: 'he / she / it',
    bePresent: 'is',
    bePast: 'was',
    haveHas: 'has',
    doDoes: 'does',
  },
  {
    subject: '1人・1つ（Tom など）',
    bePresent: 'is',
    bePast: 'was',
    haveHas: 'has',
    doDoes: 'does',
  },
  {
    subject: 'we / they',
    bePresent: 'are',
    bePast: 'were',
    haveHas: 'have',
    doDoes: 'do',
  },
  {
    subject: '複数の人・物',
    bePresent: 'are',
    bePast: 'were',
    haveHas: 'have',
    doDoes: 'do',
  },
];

export interface QuizQuestion {
  id: string;
  beforeBlank: string;
  afterBlank: string;
  ja: string;
  answer: string;
  distractors: [string, string, string];
  subjectPattern: SubjectPattern | null;
  category: QuestionCategory;
  ruleColumnKey: keyof Omit<RuleTableRow, 'subject'> | 'exception';
  explanation: string;
}

export interface SessionQuestion extends QuizQuestion {
  choices: string[];
}

export const QUESTION_BANK: QuizQuestion[] = [
  // ==========================================
  // 1. I
  // ==========================================
  {
    id: 'i-be-present-1',
    beforeBlank: 'I ',
    afterBlank: ' a high school student now.',
    ja: '私は今、高校生です。',
    answer: 'am',
    distractors: ['is', 'are', 'was'],
    subjectPattern: 'I',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「I」で、be動詞（現在）なので「am」を使います。',
  },
  {
    id: 'i-be-present-2',
    beforeBlank: 'I ',
    afterBlank: ' very hungry right now.',
    ja: '私は今、とてもお腹が空いています。',
    answer: 'am',
    distractors: ['are', 'is', 'were'],
    subjectPattern: 'I',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「I」で、be動詞（現在）なので「am」を使います。',
  },
  {
    id: 'i-be-past-1',
    beforeBlank: 'I ',
    afterBlank: ' in Kyoto last weekend.',
    ja: '私は先週末、京都にいました。',
    answer: 'was',
    distractors: ['am', 'were', 'is'],
    subjectPattern: 'I',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「I」で、be動詞（過去）なので「was」を使います。',
  },
  {
    id: 'i-be-past-2',
    beforeBlank: 'I ',
    afterBlank: ' tired after the soccer game yesterday.',
    ja: '私は昨日、サッカーの試合のあと疲れていました。',
    answer: 'was',
    distractors: ['were', 'am', 'are'],
    subjectPattern: 'I',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「I」で、be動詞（過去）なので「was」を使います。',
  },
  {
    id: 'i-have-1',
    beforeBlank: 'I ',
    afterBlank: ' two younger sisters.',
    ja: '私には妹が2人います。',
    answer: 'have',
    distractors: ['has', 'do', 'am'],
    subjectPattern: 'I',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「I」で、have / has の分類なので「have」を使います。',
  },
  {
    id: 'i-have-2',
    beforeBlank: 'I ',
    afterBlank: ' a lot of homework today.',
    ja: '私は今日、宿題がたくさんあります。',
    answer: 'have',
    distractors: ['has', 'am', 'does'],
    subjectPattern: 'I',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「I」で、have / has の分類なので「have」を使います。',
  },
  {
    id: 'i-do-1',
    beforeBlank: '',
    afterBlank: ' I need to bring my umbrella today?',
    ja: '今日、私は傘を持っていく必要がありますか？',
    answer: 'Do',
    distractors: ['Does', 'Am', 'Have'],
    subjectPattern: 'I',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「I」で、do / does の分類なので「Do」を使います。',
  },
  {
    id: 'i-do-2',
    beforeBlank: 'I ',
    afterBlank: ' my homework before dinner every day.',
    ja: '私は毎日、夕食の前に宿題をします。',
    answer: 'do',
    distractors: ['does', 'am', 'has'],
    subjectPattern: 'I',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「I」で、do / does の分類なので「do」を使います。',
  },

  // ==========================================
  // 2. you
  // ==========================================
  {
    id: 'you-be-present-1',
    beforeBlank: 'You ',
    afterBlank: ' always kind to everyone.',
    ja: 'あなたはいつもみんなに親切ですね。',
    answer: 'are',
    distractors: ['is', 'am', 'were'],
    subjectPattern: 'you',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「you」で、be動詞（現在）なので「are」を使います。',
  },
  {
    id: 'you-be-present-2',
    beforeBlank: '',
    afterBlank: ' you ready for the English test now?',
    ja: '今、英語のテストの準備はできていますか？',
    answer: 'Are',
    distractors: ['Is', 'Am', 'Were'],
    subjectPattern: 'you',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「you」で、be動詞（現在）なので「Are」を使います。',
  },
  {
    id: 'you-be-past-1',
    beforeBlank: 'You ',
    afterBlank: ' late for school this morning.',
    ja: 'あなたは今朝、学校に遅刻しました。',
    answer: 'were',
    distractors: ['was', 'are', 'is'],
    subjectPattern: 'you',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「you」で、be動詞（過去）なので「were」を使います。',
  },
  {
    id: 'you-be-past-2',
    beforeBlank: 'Where ',
    afterBlank: ' you yesterday afternoon?',
    ja: '昨日の午後、あなたはどこにいましたか？',
    answer: 'were',
    distractors: ['was', 'are', 'did'],
    subjectPattern: 'you',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「you」で、be動詞（過去）なので「were」を使います。',
  },
  {
    id: 'you-have-1',
    beforeBlank: 'You ',
    afterBlank: ' a very nice camera.',
    ja: 'あなたはとても素敵なカメラを持っていますね。',
    answer: 'have',
    distractors: ['has', 'are', 'does'],
    subjectPattern: 'you',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「you」で、have / has の分類なので「have」を使います。',
  },
  {
    id: 'you-have-2',
    beforeBlank: 'You ',
    afterBlank: ' enough time to finish this work.',
    ja: 'あなたにはこの仕事を終える十分な時間があります。',
    answer: 'have',
    distractors: ['has', 'do', 'are'],
    subjectPattern: 'you',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「you」で、have / has の分類なので「have」を使います。',
  },
  {
    id: 'you-do-1',
    beforeBlank: '',
    afterBlank: ' you like listening to music?',
    ja: 'あなたは音楽を聴くのが好きですか？',
    answer: 'Do',
    distractors: ['Does', 'Are', 'Have'],
    subjectPattern: 'you',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「you」で、do / does の分類なので「Do」を使います。',
  },
  {
    id: 'you-do-2',
    beforeBlank: 'What time ',
    afterBlank: ' you usually wake up?',
    ja: 'あなたは普段、何時に起きますか？',
    answer: 'do',
    distractors: ['does', 'are', 'have'],
    subjectPattern: 'you',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「you」で、do / does の分類なので「do」を使います。',
  },

  // ==========================================
  // 3. he / she / it
  // ==========================================
  {
    id: 'he-be-present-1',
    beforeBlank: 'He ',
    afterBlank: ' busy with his homework right now.',
    ja: '彼は今、宿題で忙しいです。',
    answer: 'is',
    distractors: ['am', 'are', 'was'],
    subjectPattern: 'he / she / it',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「he（he / she / it）」で、be動詞（現在）なので「is」を使います。',
  },
  {
    id: 'she-be-present-2',
    beforeBlank: 'She ',
    afterBlank: ' in the music room now.',
    ja: '彼女は今、音楽室にいます。',
    answer: 'is',
    distractors: ['are', 'am', 'was'],
    subjectPattern: 'he / she / it',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「she（he / she / it）」で、be動詞（現在）なので「is」を使います。',
  },
  {
    id: 'it-be-present-3',
    beforeBlank: 'It ',
    afterBlank: ' very cold outside today.',
    ja: '今日は外がとても寒いです。',
    answer: 'is',
    distractors: ['are', 'was', 'does'],
    subjectPattern: 'he / she / it',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「it（he / she / it）」で、be動詞（現在）なので「is」を使います。',
  },
  {
    id: 'he-be-past-1',
    beforeBlank: 'He ',
    afterBlank: ' absent from class yesterday.',
    ja: '彼は昨日、授業を欠席しました。',
    answer: 'was',
    distractors: ['were', 'is', 'does'],
    subjectPattern: 'he / she / it',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「he（he / she / it）」で、be動詞（過去）なので「was」を使います。',
  },
  {
    id: 'she-be-past-2',
    beforeBlank: 'She ',
    afterBlank: ' excited to see her friend last night.',
    ja: '彼女は昨夜、友達に会えてワクワクしていました。',
    answer: 'was',
    distractors: ['were', 'is', 'has'],
    subjectPattern: 'he / she / it',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「she（he / she / it）」で、be動詞（過去）なので「was」を使います。',
  },
  {
    id: 'it-be-past-3',
    beforeBlank: 'It ',
    afterBlank: ' rainy in Tokyo last Sunday.',
    ja: '先週の日曜日、東京は雨でした。',
    answer: 'was',
    distractors: ['were', 'is', 'are'],
    subjectPattern: 'he / she / it',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「it（he / she / it）」で、be動詞（過去）なので「was」を使います。',
  },
  {
    id: 'he-have-1',
    beforeBlank: 'He ',
    afterBlank: ' a big brown dog.',
    ja: '彼は大きな茶色の犬を飼っています。',
    answer: 'has',
    distractors: ['have', 'is', 'does'],
    subjectPattern: 'he / she / it',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「he（he / she / it）」で、have / has の分類なので「has」を使います。',
  },
  {
    id: 'she-have-2',
    beforeBlank: 'She ',
    afterBlank: ' three English classes every week.',
    ja: '彼女は毎週、英語の授業が3つあります。',
    answer: 'has',
    distractors: ['have', 'does', 'is'],
    subjectPattern: 'he / she / it',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「she（he / she / it）」で、have / has の分類なので「has」を使います。',
  },
  {
    id: 'he-do-1',
    beforeBlank: '',
    afterBlank: ' he play tennis after school?',
    ja: '彼は放課後にテニスをしますか？',
    answer: 'Does',
    distractors: ['Do', 'Is', 'Has'],
    subjectPattern: 'he / she / it',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「he（he / she / it）」で、do / does の分類なので「Does」を使います。',
  },
  {
    id: 'she-do-2',
    beforeBlank: 'She ',
    afterBlank: ' not drink coffee at night.',
    ja: '彼女は夜にコーヒーを飲みません。',
    answer: 'does',
    distractors: ['do', 'is', 'has'],
    subjectPattern: 'he / she / it',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「she（he / she / it）」で、do / does の分類なので「does」を使います。',
  },

  // ==========================================
  // 4. 1人・1つ（Tom など）
  // ==========================================
  {
    id: 'singular-be-present-1',
    beforeBlank: 'Tom ',
    afterBlank: ' in the library right now.',
    ja: 'トムは今、図書館にいます。',
    answer: 'is',
    distractors: ['are', 'am', 'was'],
    subjectPattern: '1人・1つ（Tom など）',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「Tom（1人・1つ）」で、be動詞（現在）なので「is」を使います。',
  },
  {
    id: 'singular-be-present-2',
    beforeBlank: 'This bag ',
    afterBlank: ' too heavy for me to carry.',
    ja: 'このかばんは、今の私には重すぎて運べません。',
    answer: 'is',
    distractors: ['are', 'was', 'has'],
    subjectPattern: '1人・1つ（Tom など）',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「This bag（1人・1つ）」で、be動詞（現在）なので「is」を使います。',
  },
  {
    id: 'singular-be-past-1',
    beforeBlank: 'Ken ',
    afterBlank: ' very happy with his birthday present yesterday.',
    ja: 'ケンは昨日、誕生日のプレゼントをとても喜んでいました。',
    answer: 'was',
    distractors: ['were', 'is', 'are'],
    subjectPattern: '1人・1つ（Tom など）',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「Ken（1人・1つ）」で、be動詞（過去）なので「was」を使います。',
  },
  {
    id: 'singular-be-past-2',
    beforeBlank: 'The movie ',
    afterBlank: ' very interesting last night.',
    ja: '昨夜のその映画はとても面白かったです。',
    answer: 'was',
    distractors: ['were', 'is', 'does'],
    subjectPattern: '1人・1つ（Tom など）',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「The movie（1人・1つ）」で、be動詞（過去）なので「was」を使います。',
  },
  {
    id: 'singular-have-1',
    beforeBlank: 'Tom ',
    afterBlank: ' a part-time job at a bookstore.',
    ja: 'トムは本屋でアルバイトをしています。',
    answer: 'has',
    distractors: ['have', 'is', 'does'],
    subjectPattern: '1人・1つ（Tom など）',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「Tom（1人・1つ）」で、have / has の分類なので「has」を使います。',
  },
  {
    id: 'singular-have-2',
    beforeBlank: 'This hotel ',
    afterBlank: ' a beautiful view of the ocean.',
    ja: 'このホテルからは美しい海の眺めがあります。',
    answer: 'has',
    distractors: ['have', 'is', 'are'],
    subjectPattern: '1人・1つ（Tom など）',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「This hotel（1人・1つ）」で、have / has の分類なので「has」を使います。',
  },
  {
    id: 'singular-do-1',
    beforeBlank: '',
    afterBlank: ' Tom know the answer to this question?',
    ja: 'トムはこの質問の答えを知っていますか？',
    answer: 'Does',
    distractors: ['Do', 'Is', 'Has'],
    subjectPattern: '1人・1つ（Tom など）',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「Tom（1人・1つ）」で、do / does の分類なので「Does」を使います。',
  },
  {
    id: 'singular-do-2',
    beforeBlank: 'My brother ',
    afterBlank: ' not eat spicy food.',
    ja: '私の兄（弟）は辛い食べ物を食べません。',
    answer: 'does',
    distractors: ['do', 'is', 'has'],
    subjectPattern: '1人・1つ（Tom など）',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「My brother（1人・1つ）」で、do / does の分類なので「does」を使います。',
  },

  // ==========================================
  // 5. we / they
  // ==========================================
  {
    id: 'we-be-present-1',
    beforeBlank: 'We ',
    afterBlank: ' members of the school band this year.',
    ja: '私たちは今年、学校の吹奏楽部のメンバーです。',
    answer: 'are',
    distractors: ['is', 'am', 'were'],
    subjectPattern: 'we / they',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「we（we / they）」で、be動詞（現在）なので「are」を使います。',
  },
  {
    id: 'they-be-present-2',
    beforeBlank: 'They ',
    afterBlank: ' in the classroom right now.',
    ja: '彼らは今、教室にいます。',
    answer: 'are',
    distractors: ['is', 'were', 'am'],
    subjectPattern: 'we / they',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「they（we / they）」で、be動詞（現在）なので「are」を使います。',
  },
  {
    id: 'we-be-past-1',
    beforeBlank: 'We ',
    afterBlank: ' at the library until six yesterday.',
    ja: '私たちは昨日、6時まで図書館にいました。',
    answer: 'were',
    distractors: ['was', 'are', 'is'],
    subjectPattern: 'we / they',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「we（we / they）」で、be動詞（過去）なので「were」を使います。',
  },
  {
    id: 'they-be-past-2',
    beforeBlank: 'They ',
    afterBlank: ' surprised by the sudden news last week.',
    ja: '彼らは先週、その突然のニュースに驚きました。',
    answer: 'were',
    distractors: ['was', 'are', 'have'],
    subjectPattern: 'we / they',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「they（we / they）」で、be動詞（過去）なので「were」を使います。',
  },
  {
    id: 'we-have-1',
    beforeBlank: 'We ',
    afterBlank: ' an English class every Tuesday.',
    ja: '私たちは毎週火曜日に英語の授業があります。',
    answer: 'have',
    distractors: ['has', 'are', 'do'],
    subjectPattern: 'we / they',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「we（we / they）」で、have / has の分類なので「have」を使います。',
  },
  {
    id: 'they-have-2',
    beforeBlank: 'They ',
    afterBlank: ' many interesting books in their house.',
    ja: '彼らの家には面白い本がたくさんあります。',
    answer: 'have',
    distractors: ['has', 'are', 'does'],
    subjectPattern: 'we / they',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「they（we / they）」で、have / has の分類なので「have」を使います。',
  },
  {
    id: 'we-do-1',
    beforeBlank: '',
    afterBlank: ' we have enough milk for breakfast?',
    ja: '朝ごはんに十分な牛乳はありますか？',
    answer: 'Do',
    distractors: ['Does', 'Are', 'Have'],
    subjectPattern: 'we / they',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「we（we / they）」で、do / does の分類なので「Do」を使います。',
  },
  {
    id: 'they-do-2',
    beforeBlank: 'They ',
    afterBlank: ' not live near the station.',
    ja: '彼らは駅の近くには住んでいません。',
    answer: 'do',
    distractors: ['does', 'are', 'have'],
    subjectPattern: 'we / they',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「they（we / they）」で、do / does の分類なので「do」を使います。',
  },

  // ==========================================
  // 6. 複数の人・物
  // ==========================================
  {
    id: 'plural-be-present-1',
    beforeBlank: 'Tom and Ken ',
    afterBlank: ' in the same class this year.',
    ja: 'トムとケンは今年、同じクラスです。',
    answer: 'are',
    distractors: ['is', 'were', 'am'],
    subjectPattern: '複数の人・物',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「Tom and Ken（複数の人・物）」で、be動詞（現在）なので「are」を使います。',
  },
  {
    id: 'plural-be-present-2',
    beforeBlank: 'These apples ',
    afterBlank: ' very fresh today.',
    ja: 'これらのりんごは今日、とても新鮮です。',
    answer: 'are',
    distractors: ['is', 'was', 'were'],
    subjectPattern: '複数の人・物',
    category: 'be動詞（現在）',
    ruleColumnKey: 'bePresent',
    explanation: '主語が「These apples（複数の人・物）」で、be動詞（現在）なので「are」を使います。',
  },
  {
    id: 'plural-be-past-1',
    beforeBlank: 'The students ',
    afterBlank: ' quiet during the exam yesterday.',
    ja: '生徒たちは昨日の試験中、静かでした。',
    answer: 'were',
    distractors: ['was', 'are', 'is'],
    subjectPattern: '複数の人・物',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「The students（複数の人・物）」で、be動詞（過去）なので「were」を使います。',
  },
  {
    id: 'plural-be-past-2',
    beforeBlank: 'My shoes ',
    afterBlank: ' completely wet from the rain this morning.',
    ja: '私の靴は今朝の雨で完全に濡れていました。',
    answer: 'were',
    distractors: ['was', 'are', 'have'],
    subjectPattern: '複数の人・物',
    category: 'be動詞（過去）',
    ruleColumnKey: 'bePast',
    explanation: '主語が「My shoes（複数の人・物）」で、be動詞（過去）なので「were」を使います。',
  },
  {
    id: 'plural-have-1',
    beforeBlank: 'Both of my friends ',
    afterBlank: ' smartphones.',
    ja: '私の友達は2人ともスマートフォンを持っています。',
    answer: 'have',
    distractors: ['has', 'are', 'do'],
    subjectPattern: '複数の人・物',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「Both of my friends（複数の人・物）」で、have / has の分類なので「have」を使います。',
  },
  {
    id: 'plural-have-2',
    beforeBlank: 'These rooms ',
    afterBlank: ' large windows.',
    ja: 'これらの部屋には大きな窓があります。',
    answer: 'have',
    distractors: ['has', 'are', 'does'],
    subjectPattern: '複数の人・物',
    category: 'have / has',
    ruleColumnKey: 'haveHas',
    explanation: '主語が「These rooms（複数の人・物）」で、have / has の分類なので「have」を使います。',
  },
  {
    id: 'plural-do-1',
    beforeBlank: '',
    afterBlank: ' your parents speak English?',
    ja: 'あなたのご両親は英語を話しますか？',
    answer: 'Do',
    distractors: ['Does', 'Are', 'Have'],
    subjectPattern: '複数の人・物',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「your parents（複数の人・物）」で、do / does の分類なので「Do」を使います。',
  },
  {
    id: 'plural-do-2',
    beforeBlank: 'Cats and dogs ',
    afterBlank: ' not always get along well.',
    ja: '猫と犬はいつも仲良くできるとは限りません。',
    answer: 'do',
    distractors: ['does', 'are', 'have'],
    subjectPattern: '複数の人・物',
    category: 'do / does',
    ruleColumnKey: 'doDoes',
    explanation: '主語が「Cats and dogs（複数の人・物）」で、do / does の分類なので「do」を使います。',
  },

  // ==========================================
  // 7. 例外的な形（仮定法など）
  // ==========================================
  {
    id: 'exception-subjunctive-1',
    beforeBlank: 'If he ',
    afterBlank: ' here now, he would help us.',
    ja: 'もし今彼がここにいたら、私たちを助けてくれるのに。',
    answer: 'were',
    distractors: ['was', 'is', 'am'],
    subjectPattern: 'he / she / it',
    category: '例外的な形',
    ruleColumnKey: 'exception',
    explanation: '主語が「he」ですが、仮定の話（例外的な形）なので「were」を使います。',
  },
  {
    id: 'exception-subjunctive-2',
    beforeBlank: 'If I ',
    afterBlank: ' a bird, I could fly to you.',
    ja: 'もし私が鳥だったら、あなたのところへ飛んでいけるのに。',
    answer: 'were',
    distractors: ['was', 'am', 'is'],
    subjectPattern: 'I',
    category: '例外的な形',
    ruleColumnKey: 'exception',
    explanation: '主語が「I」ですが、仮定の話（例外的な形）なので「were」を使います。',
  },
  {
    id: 'exception-subjunctive-3',
    beforeBlank: 'If she ',
    afterBlank: ' rich, she would buy that big house.',
    ja: 'もし彼女がお金持ちだったら、あの大きな家を買うだろうに。',
    answer: 'were',
    distractors: ['was', 'is', 'are'],
    subjectPattern: 'he / she / it',
    category: '例外的な形',
    ruleColumnKey: 'exception',
    explanation: '主語が「she」ですが、仮定の話（例外的な形）なので「were」を使います。',
  },
  {
    id: 'exception-subjunctive-4',
    beforeBlank: 'If Tom ',
    afterBlank: ' taller, he could join the basketball team.',
    ja: 'もしトムがもっと背が高かったら、バスケ部に入れるのに。',
    answer: 'were',
    distractors: ['was', 'is', 'has'],
    subjectPattern: '1人・1つ（Tom など）',
    category: '例外的な形',
    ruleColumnKey: 'exception',
    explanation: '主語が「Tom（1人・1つ）」ですが、仮定の話（例外的な形）なので「were」を使います。',
  },
  {
    id: 'exception-subjunctive-5',
    beforeBlank: 'If it ',
    afterBlank: ' sunny today, we would go on a picnic.',
    ja: 'もし今日が晴れだったら、私たちはピクニックに行くのに。',
    answer: 'were',
    distractors: ['was', 'is', 'does'],
    subjectPattern: 'he / she / it',
    category: '例外的な形',
    ruleColumnKey: 'exception',
    explanation: '主語が「it」ですが、仮定の話（例外的な形）なので「were」を使います。',
  },
  {
    id: 'exception-subjunctive-6',
    beforeBlank: 'I wish he ',
    afterBlank: ' my neighbor.',
    ja: '彼が私の隣人だったらいいのになあ。',
    answer: 'were',
    distractors: ['was', 'is', 'has'],
    subjectPattern: 'he / she / it',
    category: '例外的な形',
    ruleColumnKey: 'exception',
    explanation: '主語が「he」ですが、仮定の話（例外的な形）なので「were」を使います。',
  },
];

export type QuizMode =
  | 'random'
  | 'be-present'
  | 'be-past'
  | 'have-has'
  | 'do-does';

export const QUIZ_MODES: { id: QuizMode; label: string; category?: VerbCategory }[] = [
  { id: 'random', label: 'ランダム' },
  { id: 'be-present', label: 'be動詞(現在)のみ', category: 'be動詞（現在）' },
  { id: 'be-past', label: 'be動詞(過去)のみ', category: 'be動詞（過去）' },
  { id: 'have-has', label: 'have/hasのみ', category: 'have / has' },
  { id: 'do-does', label: 'do/doesのみ', category: 'do / does' },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function prepareSessionQuestion(q: QuizQuestion): SessionQuestion {
  return {
    ...q,
    choices: shuffleArray([q.answer, ...q.distractors]),
  };
}

export function generateRandomQuiz(
  mode: QuizMode = 'random',
  totalCount = 10
): SessionQuestion[] {
  const modeConfig = QUIZ_MODES.find((m) => m.id === mode);

  if (modeConfig?.category) {
    const categoryPool = shuffleArray(
      QUESTION_BANK.filter((q) => q.category === modeConfig.category)
    );

    // Ensure all 6 subject patterns appear at least once, then fill remaining slots
    const pickedIds = new Set<string>();
    const guaranteed: QuizQuestion[] = [];
    const subjects: SubjectPattern[] = [
      'I',
      'you',
      'he / she / it',
      '1人・1つ（Tom など）',
      'we / they',
      '複数の人・物',
    ];

    for (const subject of subjects) {
      const match = categoryPool.find(
        (q) => q.subjectPattern === subject && !pickedIds.has(q.id)
      );
      if (match) {
        guaranteed.push(match);
        pickedIds.add(match.id);
      }
    }

    const remaining = categoryPool.filter((q) => !pickedIds.has(q.id));
    const selected = [...guaranteed, ...remaining].slice(0, totalCount);
    return shuffleArray(selected).map(prepareSessionQuestion);
  }

  const exceptionalPool = shuffleArray(
    QUESTION_BANK.filter((q) => q.category === '例外的な形')
  );
  const regularPool = shuffleArray(
    QUESTION_BANK.filter((q) => q.category !== '例外的な形')
  );

  // Include 1 or 2 exceptional subjunctive questions + 8 or 9 regular questions
  const exceptionalCount = Math.min(
    exceptionalPool.length,
    Math.random() < 0.5 ? 1 : 2
  );
  const selected = [
    ...exceptionalPool.slice(0, exceptionalCount),
    ...regularPool.slice(0, totalCount - exceptionalCount),
  ];

  return shuffleArray(selected).map(prepareSessionQuestion);
}
