import { useState } from "react";

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
// PASTE YOUR NEW WEBHOOK URL HERE:
const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';
const TEST_LEVEL = 'Upper-intermediate';
const TEST_UNIT = '1';
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. Does anyone know where ________ ?'], options: ['Mark works', 'does Mark work', 'Mark does work'], correct: 0, explanation: 'In indirect questions (after phrases like "Does anyone know..."), we use normal sentence word order (subject + verb) instead of question word order.' },
        { id: 'g2', text: ['2. I don’t understand. What are you talking ________ ?'], options: ['to', 'about', 'for'], correct: 1, explanation: 'The correct preposition to use with the verb "talk" when discussing a subject is "about" (talking about something).' },
        { id: 'g3', text: ['3. ________ the mysterious man in the dark suit that night?'], options: ['Who did see', 'Who has seen', 'Who saw'], correct: 2, explanation: 'When "who" is the subject of the question, we do not use the auxiliary verb "did". We just use the past simple verb directly: "Who saw".' },
        { id: 'g4', text: ['4. The ________ a product costs, the fewer people will buy it.'], options: ['amount', 'more', 'better'], correct: 1, explanation: 'This uses the "the + comparative, the + comparative" structure to show cause and effect: "The more... the fewer...".' },
        { id: 'g5', text: ['5. I don’t like mystery stories but my sister ________.'], options: ['does', 'is', 'likes'], correct: 0, explanation: 'To avoid repeating the verb "likes", we use the auxiliary verb "does" to match the present simple tense for "my sister".' },
        { id: 'g6', text: ['6. A We didn’t think the horror film was very scary.', 'B ________ did we.'], options: ['So', 'Neither', 'No'], correct: 1, explanation: 'To agree with a negative statement ("didn\'t think"), we use "Neither" + auxiliary + subject.' },
        { id: 'g7', text: ['7. A Helga got the job she wanted.', 'B ________ she? That’s fantastic.'], options: ['Do', 'Have', 'Did'], correct: 2, explanation: 'This is a reply question used to show interest. "Got" is past simple, so the auxiliary is "Did".' },
        { id: 'g8', text: ['8. He sounds Australian. ________'], options: ['From where comes he?', 'Where does he come from?', 'From where does he come?'], correct: 1, explanation: 'This is a standard present simple question requiring the auxiliary "does", with the preposition "from" placed at the end.' },
        { id: 'g9', text: ['9. I wonder how long ________ .'], options: ['will the interview last', 'does the interview last', 'the interview will last'], correct: 2, explanation: 'After "I wonder...", the question becomes indirect, so we use affirmative word order (subject + auxiliary + verb): "the interview will last".' },
        { id: 'g10', text: ['10. Why ________ to work in an office?'], options: ['don’t you want', 'you don’t want', 'you not want'], correct: 0, explanation: 'This is a direct negative question. We use "Why" + negative auxiliary ("don\'t") + subject ("you") + verb ("want").' },
        { id: 'g11', text: ['11. Can you remember when ________ ?'], options: ['starts the concert', 'does the concert start', 'the concert starts'], correct: 2, explanation: 'In an indirect question after "Can you remember...", we use normal subject-verb word order: "the concert starts".' },
        { id: 'g12', text: ['12. The ________ you finish this job, the sooner you can leave.'], options: ['quick', 'more quickly', 'quicker'], correct: 2, explanation: 'This is a double comparative ("the + comparative, the + comparative"). The comparative of "quick" is "quicker".' },
        { id: 'g13', text: ['13. ________ you go for an interview yesterday?'], options: ['Do', 'Did', 'Does'], correct: 1, explanation: 'For a past simple question referencing "yesterday", the correct auxiliary verb is "Did".' },
        { id: 'g14', text: ['14. Martin’s a waiter, ________ he?'], options: ['isn’t', 'doesn’t', 'is'], correct: 0, explanation: 'This is a question tag. Since the main clause is positive with the verb "is" ("Martin\'s"), the tag must be the negative "isn\'t".' },
        { id: 'g15', text: ['15. ________ you supposed to be at work today?'], options: ['Isn’t', 'Aren’t', 'Don’t'], correct: 1, explanation: 'This is a negative question. With the subject "you" and the structure "supposed to be", the correct auxiliary is "Aren\'t".' },
        { id: 'g16', text: ['16. Which writer ________ the competition?'], options: ['did win', 'was won', 'won'], correct: 2, explanation: 'Because "Which writer" is the subject of the question, we do not use the auxiliary "did". We use the past simple verb "won".' },
        { id: 'g17', text: ['17. You won’t forget to lock the door, ________ you?'], options: ['do', 'will', 'won’t'], correct: 1, explanation: 'For a question tag where the main sentence is negative ("won\'t"), the tag must be positive ("will").' },
        { id: 'g18', text: ['18. I really ________ you get your dream job.'], options: ['do hope', 'did hope', 'can hope'], correct: 0, explanation: 'We can use "do" before a main verb in an affirmative present simple sentence to add strong emphasis.' },
        { id: 'g19', text: ['19. Could you tell us what time ________ ?'], options: ['the library opens', 'opens the library', 'does the library open'], correct: 0, explanation: 'In an indirect question starting with "Could you tell us...", the word order changes to standard statement order: subject ("the library") + verb ("opens").' },
        { id: 'g20', text: ['20. A I finished my homework in five minutes.', 'B ________ you really?!'], options: ['Did', 'Do', 'Have'], correct: 0, explanation: 'To show surprise and interest, we use a reply question that matches the tense of the statement. "Finished" is past simple, so we use "Did".' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) the correct adjective, A, B, or C.\nb Tick (✓) A, B, or C to complete the sentences.\nc Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. a person who has a very high opinion of themselves'], options: ['self-centred', 'big-headed', 'well-behaved'], correct: 1, explanation: 'Someone who is excessively proud and thinks they are very important or clever is "big-headed".' },
        { id: 'v2', text: ['2. someone who expresses one opinion to you and then the opposite to other people'], options: ['open-minded', 'two-faced', 'well-balanced'], correct: 1, explanation: 'A "two-faced" person is insincere and deceitful, saying different things to different people.' },
        { id: 'v3', text: ['3. a person who doesn’t get angry or annoyed and is easy to get on well with'], options: ['good-natured', 'self-centred', 'well-balanced'], correct: 0, explanation: 'A "good-natured" person is naturally kind, friendly, and patient.' },
        { id: 'v4', text: ['4. someone who thinks only about their own needs, not other people’s'], options: ['bad-tempered', 'big-headed', 'self-centred'], correct: 2, explanation: 'A "self-centred" person is preoccupied with themselves and their own affairs.' },
        { id: 'v5', text: ['5. someone who doesn’t like spending money and tries to avoid it'], options: ['tight-fisted', 'strong-willed', 'bad-tempered'], correct: 0, explanation: '"Tight-fisted" is an idiom meaning mean or ungenerous with money.' },
        { id: 'v6', text: ['6. the kind of person who gets angry easily'], options: ['easy-going', 'bad-tempered', 'strong-willed'], correct: 1, explanation: 'A "bad-tempered" person becomes angry and annoyed easily.' },
        { id: 'v7', text: ['7. someone who has a limited way of thinking about things'], options: ['absent-minded', 'strong-willed', 'narrow-minded'], correct: 2, explanation: 'A "narrow-minded" person is unwilling to listen to or tolerate other people\'s views.' },
        { id: 'v8', text: ['8. someone who often forgets things'], options: ['easy-going', 'absent-minded', 'laid-back'], correct: 1, explanation: 'An "absent-minded" person is forgetful or distracted.' },
        { id: 'v9', text: ['9. Alain is ________ big-headed – he thinks he’s brilliant at everything he does.'], options: ['extremely', 'a bit', 'pretty'], correct: 0, explanation: 'Because he thinks he is brilliant at *everything*, the strong modifier "extremely" fits best.' },
        { id: 'v10', text: ['10. Nick is ________ laid-back. Nothing can make him angry.'], options: ['a bit', 'incredibly', 'quite'], correct: 1, explanation: 'If *nothing* can make him angry, his laid-back nature is very strong, requiring the modifier "incredibly".' },
        { id: 'v11', text: ['11. My boss is always interested in new ideas – she’s ________ open-minded.'], options: ['a bit', 'quite', 'really'], correct: 2, explanation: 'Because she is *always* interested, the strong modifier "really" is most appropriate.' },
        { id: 'v12', text: ['12. Paul won’t change his mind – he’s ________ strong-willed.'], options: ['quite', 'extremely', 'a bit'], correct: 1, explanation: 'If he *won\'t* change his mind at all, it indicates a very high degree of the trait, so "extremely" fits.' },
        { id: 'v13', text: ['13. Helen never ever thinks about other people’s feelings. She’s ________ self-centred!'], options: ['rather', 'incredibly', 'a bit'], correct: 1, explanation: 'The use of "never ever" shows a very extreme behavior, which pairs with the strong modifier "incredibly".' },
        { id: 'v14', text: ['14. Don’t worry. Dave’s ________ easy-going so he’ll be a great flatmate.'], options: ['rather', 'a bit', 'very'], correct: 2, explanation: 'To reassure someone that he will be a *great* flatmate, the positive modifier "very" is used.' },
        { id: 'v15', text: ['15. Eight people were interviewed for the job but only three of them were suitable ________.'], options: ['candidates', 'interviewers', 'geeks'], correct: 0, explanation: 'People who apply and are interviewed for a job are called "candidates".' },
        { id: 'v16', text: ['16. I think you’ll get the job. I just have a ________ feeling about it!'], options: ['rivalry', 'light-hearted', 'gut'], correct: 2, explanation: 'A "gut feeling" is an instinct or intuition about something, not based on logical reasoning.' },
        { id: 'v17', text: ['17. Hardly any people live around there. It’s a very ________ location.'], options: ['remote', 'weird', 'odd'], correct: 0, explanation: 'A place situated far from the main centers of population is described as "remote".' },
        { id: 'v18', text: ['18. No-one could work out what had happened on the island – everyone was completely ________.'], options: ['bizarre', 'foolproof', 'baffled'], correct: 2, explanation: 'To be "baffled" means to be completely confused or puzzled by something.' },
        { id: 'v19', text: ['19. The interviewer asked some strange questions – some of them were really ________.'], options: ['boring', 'spooky', 'bizarre'], correct: 2, explanation: '"Bizarre" is a strong synonym for very strange or unusual.' },
        { id: 'v20', text: ['20. Make sure you’re ________ when you go on the school trip!'], options: ['well-behaved', 'laid-back', 'well-balanced'], correct: 0, explanation: 'On a school trip, teachers expect students to conduct themselves properly, which means being "well-behaved".' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the correctly stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['<b>g</b>eek', '<b>j</b>ob-seeker', 'stran<b>g</b>e'], correct: 0, explanation: 'The "g" in "geek" makes the hard /g/ sound. The "j" in "job-seeker" and the "g" in "strange" make the soft /dʒ/ (j) sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['strong-<b>w</b>illed', 'narro<b>w</b>-minded', '<b>w</b>ell-behaved'], correct: 1, explanation: 'The "w" in "narrow" is part of the /əʊ/ (oh) vowel sound. The "w" in "willed" and "well" makes the /w/ consonant sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['well-balan<b>c</b>ed', '<b>c</b>oincidence', 'self-<b>c</b>entred'], correct: 1, explanation: 'The first "c" in "coincidence" makes the hard /k/ sound. The "c" in "balanced" and "centred" makes the soft /s/ sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['explana<b>t</b>ion', 'good-na<b>t</b>ured', 'for<b>t</b>une'], correct: 0, explanation: 'The "t" in "explanation" makes the /ʃ/ (sh) sound. The "t" in "natured" and "fortune" makes the /tʃ/ (ch) sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['<b>o</b>dd', 'resp<b>o</b>nse', 'rem<b>o</b>te'], correct: 2, explanation: 'The "o" in "remote" makes the /əʊ/ (oh) diphthong. The "o" in "odd" and "response" makes the short /ɒ/ vowel sound.' },
        { id: 'p6', text: ['6. Which is the correctly stressed syllable?'], options: ['per|son|<b>AL</b>|i|ty', 'per|<b>SON</b>|al|i|ty', 'per|son|al|<b>I</b>|ty'], correct: 0, explanation: 'The word "personality" has its primary stress on the third syllable (per-son-AL-i-ty).' },
        { id: 'p7', text: ['7. Which is the correctly stressed syllable?'], options: ['<b>O</b>|pen-mind|ed', 'o|pen-<b>MIND</b>|ed', 'o|pen-mind|<b>ED</b>'], correct: 1, explanation: 'Compound adjectives like "open-minded" usually carry the primary stress on the second element (o-pen-MIND-ed).' },
        { id: 'p8', text: ['8. Which is the correctly stressed syllable?'], options: ['co|<b>IN</b>|ci|dence', 'co|in|<b>CI</b>|dence', 'co|in|ci|<b>DENCE</b>'], correct: 0, explanation: 'The word "coincidence" has its primary stress on the second syllable (co-IN-ci-dence).' },
        { id: 'p9', text: ['9. Which is the correctly stressed syllable?'], options: ['in|<b>CRED</b>|i|bly', '<b>IN</b>|cred|i|bly', 'in|cred|i|<b>BLY</b>'], correct: 0, explanation: 'The word "incredibly" is stressed on the second syllable (in-CRED-i-bly).' },
        { id: 'p10', text: ['10. Which is the correctly stressed syllable?'], options: ['well-be|<b>HAVED</b>', '<b>WELL</b>-be|haved', 'well-<b>BE</b>|haved'], correct: 0, explanation: 'In the compound adjective "well-behaved", the primary stress falls on the main verb participle (well-be-HAVED).' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', group: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    
    if (GOOGLE_WEBHOOK_URL && !GOOGLE_WEBHOOK_URL.includes('YOUR_NEW_SCRIPT_ID_HERE')) {
      setIsSubmitting(true);
      
      const optionLetters = ['A', 'B', 'C'];

      const detailsArray = testData.sections.flatMap(s => 
        s.questions.map(q => {
          const studentAnswer = answers[q.id];
          
          if (studentAnswer === q.correct) {
            return '✓'; 
          } else if (studentAnswer !== undefined) {
            return `X(${optionLetters[studentAnswer]})`; 
          } else {
            return 'X(Blank)'; 
          }
        })
      );

      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.group || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">
                  Student Name <span className="text-red-500 ml-1 text-lg leading-none" title="Required">*</span>
                </label>
                <input 
                  placeholder="Enter your full name" 
                  className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" 
                  required 
                  onChange={e => setStudent({...student, name: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">
                  Class / Group <span className="text-slate-400 normal-case font-normal ml-2 text-xs">(Optional)</span>
                </label>
                <input 
                  placeholder="e.g. Sonaca 3, Evening Class" 
                  className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" 
                  onChange={e => setStudent({...student, group: e.target.value})} 
                />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all mt-4">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        const feedbackClass = isCorrect ? "bg-emerald-50 border-emerald-100" : "bg-red-50 border-red-100";

                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${feedbackClass}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}