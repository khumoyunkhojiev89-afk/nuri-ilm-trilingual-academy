import { useState } from 'react';
import { Page, SubTabs } from './ui';
import ArabicAlphabet from './ArabicAlphabet';
import TajweedLab from './TajweedLab';
import QuranVocabView from './QuranVocabView';
import SurahLab from './SurahLab';

type M = 'a' | 'b' | 'c' | 'd';

export default function QuranHub() {
  const [m, setM] = useState<M>('a');
  return (
    <Page title="Qur'on arab tili" sub="Noldan boshlab, Qur'onni tushunib o'qishgacha.">
      <SubTabs<M> value={m} onChange={setM} items={[['a', 'A · Alifbo va harakatlar'], ['b', 'B · Tajvid'], ['c', "C · Qur'on lug'ati"], ['d', 'D · Suralar tahlili']]} />
      {m === 'a' && <ArabicAlphabet />}
      {m === 'b' && <TajweedLab />}
      {m === 'c' && <QuranVocabView />}
      {m === 'd' && <SurahLab />}
    </Page>
  );
}
