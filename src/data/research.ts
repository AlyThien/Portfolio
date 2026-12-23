export const aspects = ['overall', 'plot', 'acting', 'director', 'music', 'visual'] as const;
export type Aspect = (typeof aspects)[number];
export type Polarity = 'positive' | 'negative' | 'neutral' | 'none';

export const aspectLabels: Record<Aspect, string> = {
  overall: 'Overall',
  plot: 'Plot',
  acting: 'Acting',
  director: 'Director',
  music: 'Music',
  visual: 'Visual',
};

export const TOTAL_COMMENTS = 10797;

/** Label counts per aspect, train and test together. Source: the repository README, checked against final_dataset.csv. */
export const labelCounts: Record<Aspect, Record<Polarity, number>> = {
  overall: { positive: 4183, negative: 3286, neutral: 467, none: 2861 },
  plot: { positive: 1581, negative: 2217, neutral: 789, none: 6210 },
  acting: { positive: 851, negative: 723, neutral: 161, none: 9062 },
  director: { positive: 442, negative: 490, neutral: 77, none: 9788 },
  music: { positive: 458, negative: 181, neutral: 48, none: 10110 },
  visual: { positive: 769, negative: 465, neutral: 137, none: 9426 },
};

export type Comment = { text: string; gloss: string; labels: Partial<Record<Aspect, Exclude<Polarity, 'none'>>> };

/** Real rows from the dataset. The English glosses were written for this site and are not part of the dataset. */
export const comments: Comment[] = [
  {
    text: 'phim có hình ảnh đẹp, âm nhạc hay, nhịp phim hơi có vấn đề nhưng vẫn tạm ổn. đáng bỏ tiền ra rạp xem.',
    gloss: 'Beautiful images, good music, pacing a bit off but fine. Worth paying to see in a cinema.',
    labels: { overall: 'positive', plot: 'neutral', music: 'positive', visual: 'positive' },
  },
  {
    text: 'mình thấy không hay như p1 đâu ạ nhưng kỹ xảo thì không chê được.',
    gloss: 'Not as good as part one, but you can’t fault the effects.',
    labels: { overall: 'negative', visual: 'positive' },
  },
  {
    text: 'phim này kịch bản tốt hơn interstella. điểm trừ duy nhất là phần nhạc của nó quá giống interstella.',
    gloss: 'Better script than Interstellar. The only minus is that the music is too much like Interstellar.',
    labels: { plot: 'positive', music: 'negative' },
  },
  {
    text: 'đúng tốt, nhịp phim cuốn, diễn tự nhiên vì đó là họ ở ngoài đời.',
    gloss: 'Really good. It pulls you in, and the acting is natural because that’s who they are in real life.',
    labels: { overall: 'positive', plot: 'positive', acting: 'positive' },
  },
  {
    text: 'một câu chuyện về gia đình được xây dựng rất đời thật nhưng diễn xuất hay kịch bản đều chưa hay, 5,5/10đ',
    gloss: 'A family story that feels true to life, but neither the acting nor the script is there yet. 5.5 out of 10.',
    labels: { overall: 'neutral', plot: 'negative', acting: 'negative' },
  },
  {
    text: 'phim này đạo diễn không kinh nghiệm nên không kì vọng',
    gloss: 'The director has no experience, so I’m not expecting much.',
    labels: { overall: 'negative', director: 'negative' },
  },
  {
    text: 'hay quá chắc cày lại hết phim của christopho nolan thoi má',
    gloss: 'So good. I might just rewatch every Christopher Nolan film.',
    labels: { overall: 'positive', director: 'positive' },
  },
  {
    text: 'robot hơi xấu thôi chứ xem cuốn phết',
    gloss: 'The robots are a bit ugly, but it’s gripping.',
    labels: { overall: 'positive', visual: 'negative' },
  },
];

export const models = ['Logistic regression', 'BiLSTM', 'SVM + TF-IDF', 'PhoBERT'] as const;

/** Macro-F1 over positive, negative and neutral, in the order of `models`. */
export const results: { label: string; scores: [number, number, number, number] }[] = [
  { label: 'Overall', scores: [0.632, 0.554, 0.652, 0.734] },
  { label: 'Plot', scores: [0.606, 0.581, 0.609, 0.711] },
  { label: 'Acting', scores: [0.547, 0.523, 0.506, 0.657] },
  { label: 'Director', scores: [0.557, 0.529, 0.493, 0.544] },
  { label: 'Music', scores: [0.497, 0.506, 0.465, 0.564] },
  { label: 'Visual', scores: [0.46, 0.441, 0.466, 0.601] },
  { label: 'Average', scores: [0.55, 0.522, 0.532, 0.635] },
];

export const paper = {
  title: 'ViMovieABSA: A Vietnamese Aspect-Based Sentiment Dataset for Movie Reviews with Reliability-Decomposed Annotation',
  domain: 'Natural language processing, aspect-based sentiment analysis',
  status: 'Accepted at KSE 2026, the 18th International Conference on Knowledge and Systems Engineering, held in Kanazawa, Japan, in November 2026. The dataset is public under CC BY 4.0.',
  role: 'First author, with six co-authors. I wrote the annotation guidelines and the testing protocol: data split, label conventions and evaluation rules.',
  /** From the paper. The table on the page shows only the baselines published in the repository. */
  benchmark: 'The paper also tests six pre-trained language models and few-shot LLMs. The best F1 is 0.88 for finding an aspect and 0.78 for judging its sentiment.',
  /** Add the paper URL here once it is public. */
  href: null as string | null,
  repo: 'https://github.com/AlyThien/ViMovieABSA-A-Vietnamese-Aspect-Based-Sentiment-Dataset-for-Movie-Reviews-with-Reliability-Decompos',
  abstract:
    'People rarely review a film with one opinion. ViMovieABSA collects 10,797 Vietnamese comments from four platforms and labels each one across six aspects. A language model writes the first labels, trained native speakers verify a sample, and agreement is measured for each half of the task on its own.',
  questions: [
    'When annotators disagree, is it about which aspect was mentioned, or about how the viewer felt?',
    'How far can a few-shot language model carry the labelling before people need to step in?',
    'Which aspects stay hard, even for a model pre-trained on Vietnamese?',
  ],
  method: [
    { title: 'A language model labels first', body: 'A few-shot prompt with gemma-4-31b labels every comment. Labels below 0.75 confidence are dropped.' },
    { title: 'People verify', body: 'Five trained native speakers annotate and verify 913 comments.' },
    { title: 'Agreement is split in two', body: 'On a 97-comment gold set, Krippendorff’s alpha is 0.657 for spotting an aspect and 0.724 for judging its sentiment.' },
    { title: 'Four baselines are scored', body: 'Logistic regression, BiLSTM, SVM with TF-IDF, and multi-task PhoBERT, all with controls for class imbalance.' },
  ],
};
