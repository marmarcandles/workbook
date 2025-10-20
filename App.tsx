import React, { useState, useEffect, useCallback } from 'react';
import Section from './components/Section';
import InputField from './components/InputField';
import TextAreaField from './components/TextAreaField';
import ColorTheoryCard from './components/ColorTheoryCard';
import RuleOfThirdsDiagram from './components/RuleOfThirdsDiagram';
import PrintButton from './components/PrintButton';
import ImageUploadField from './components/ImageUploadField';

// Helper to convert file to Base64
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const WORKBOOK_STORAGE_KEY = 'candlemakerWorkbookData';

const App: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    startDate: '',
    brandName: '',
    productService: '',
    targetAudience: '',
    usp: '',
    color1: '',
    color1Reason: '',
    color2: '',
    color2Reason: '',
    color3: '',
    color3Reason: '',
    color4: '',
    color4Reason: '',
    color5: '',
    color5Reason: '',
    moodboardLink: '',
    moodboardNotes: '',
    profileName: '',
    profileDescription: '',
    profileCta: '',
    photo1: null as File | null,
    photo1Preview: '',
    photo1Comment: '',
    photo2: null as File | null,
    photo2Preview: '',
    photo2Comment: '',
    photo3: null as File | null,
    photo3Preview: '',
    photo3Comment: '',
    packagingMaterials: '',
    packagingColorPalette: '',
    packagingDesign: '',
    packagingExtraElements: '',
    packagingEmotion: '',
    packagingExample1: '',
    packagingExample1Reason: '',
    packagingExample2: '',
    packagingExample2Reason: '',
    packagingExample3: '',
    packagingExample3Reason: '',
    scent1Name: '',
    scent1Notes: '',
    scent1Mood: '',
    scent2Name: '',
    scent2Notes: '',
    scent2Mood: '',
    scent3Name: '',
    scent3Notes: '',
    scent3Mood: '',
  });

  // Load data from localStorage on initial render
  useEffect(() => {
    try {
        const savedData = localStorage.getItem(WORKBOOK_STORAGE_KEY);
        if (savedData) {
            const parsedData = JSON.parse(savedData);
            // We don't restore the file objects, but we do restore their previews
            setFormData(prev => ({ ...prev, ...parsedData, photo1: null, photo2: null, photo3: null }));
        }
    } catch (error) {
        console.error("Failed to load data from localStorage", error);
    }
  }, []);

  const saveData = useCallback(async (dataToSave: typeof formData) => {
    try {
        const serializableData: any = { ...dataToSave };
        
        // Handle file to base64 conversion for persistence
        if (dataToSave.photo1) serializableData.photo1Preview = await fileToBase64(dataToSave.photo1);
        if (dataToSave.photo2) serializableData.photo2Preview = await fileToBase64(dataToSave.photo2);
        if (dataToSave.photo3) serializableData.photo3Preview = await fileToBase64(dataToSave.photo3);
        
        // Remove non-serializable file objects before saving
        delete serializableData.photo1;
        delete serializableData.photo2;
        delete serializableData.photo3;

        localStorage.setItem(WORKBOOK_STORAGE_KEY, JSON.stringify(serializableData));
    } catch (error) {
        console.error("Failed to save data to localStorage", error);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, type } = e.target;

    if (type === 'file') {
        const fileInput = e.target as HTMLInputElement;
        const file = fileInput.files?.[0] || null;

        // Clean up the previous object URL to avoid memory leaks
        const previewKey = `${name}Preview` as keyof typeof formData;
        // FIX: Added a type guard to ensure the value is a string before calling .startsWith()
        const currentPreview = formData[previewKey];
        if (typeof currentPreview === 'string' && currentPreview.startsWith('blob:')) {
            URL.revokeObjectURL(currentPreview);
        }

        const newPreview = file ? URL.createObjectURL(file) : '';
        
        setFormData(prev => {
            const newState = {
                ...prev,
                [name]: file,
                [`${name}Preview`]: newPreview,
            };
            saveData(newState);
            return newState;
        });
    } else {
        const { value } = e.target;
        setFormData(prev => {
            const newState = { ...prev, [name]: value };
            saveData(newState); // Save on every text change
            return newState;
        });
    }
  };

  return (
    <div className="min-h-screen text-stone-800 p-4 sm:p-8 md:p-12 font-raleway relative">
        <PrintButton />
        <main className="max-w-4xl mx-auto bg-white shadow-2xl shadow-stone-300/50 rounded-lg p-8 sm:p-12 md:p-16 border border-stone-200">
            <header className="text-center border-b-2 border-amber-800/20 pb-8 mb-12">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-amber-900 tracking-wider">РАБОЧАЯ ТЕТРАДЬ</h1>
                <p className="text-xl sm:text-2xl text-stone-600 mt-2 font-cormorant">БРЕНД-МАГНИТ ОТ ИДЕИ ДО ЗАПУСКА</p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-lg mx-auto">
                    <InputField label="Имя студента:" name="studentName" value={formData.studentName} onChange={handleChange} placeholder="Твоё имя..." />
                    <InputField label="Дата начала:" name="startDate" value={formData.startDate} onChange={handleChange} placeholder="ДД.ММ.ГГГГ" />
                </div>
            </header>

            <section className="mb-12 p-6 bg-amber-50/50 border-l-4 border-amber-800 rounded-r-lg">
                <h3 className="text-2xl font-bold text-amber-900 font-cormorant">Приветствие от автора:</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">Дорогой студент!</p>
                <p className="mt-2 text-stone-700 leading-relaxed">Добро пожаловать в мир, где твоя страсть превращается в узнаваемый и любимый бренд. Эта рабочая тетрадь — твой личный навигатор и практический помощник на пути к созданию "Бренда-Магнита". Здесь ты найдешь не только ключевые теоретические знания, но и увлекательные домашние задания, которые помогут тебе шаг за шагом воплотить твою идею в жизнь.</p>
                <p className="mt-2 text-stone-700 leading-relaxed">Помни, что каждый великий бренд начинался с идеи и смелости воплотить её. Я верю в твой потенциал и готова поддержать тебя на каждом этапе!</p>
                <p className="mt-4 text-right font-semibold text-amber-900">С наилучшими пожеланиями, [Твоё Имя]</p>
            </section>

            <Section title="Раздел 1: Фундамент Бренда" subtitle="Кто ты и для кого?">
                <p className="mb-6 text-stone-600">Прежде чем говорить о визуале, давай поймем суть твоего бренда. Кто ты? Какую проблему решаешь? Чем отличаешься? Это основа, на которой строится всё остальное.</p>
                <h4 className="text-xl font-semibold text-stone-800 mb-4 font-cormorant">Задание 1.1: ДНК моего бренда</h4>
                <div className="space-y-6">
                    <InputField label="Название бренда:" name="brandName" value={formData.brandName} onChange={handleChange} />
                    <InputField label="Мой продукт/услуга:" name="productService" value={formData.productService} onChange={handleChange} />
                    <TextAreaField label="Моя ЦЕЛЕВАЯ АУДИТОРИЯ:" description="Опиши 1-2 идеальных клиента. Кто они? Чем увлекаются? Какие у них боли и желания, связанные с твоим продуктом?" name="targetAudience" value={formData.targetAudience} onChange={handleChange} rows={5} />
                    <TextAreaField label="Моё УНИКАЛЬНОЕ ТОРГОВОЕ ПРЕДЛОЖЕНИЕ (УТП):" description="Что делает меня особенным? Почему клиент должен выбрать меня, а не конкурента? (До 1-2 предложений)." name="usp" value={formData.usp} onChange={handleChange} rows={3} />
                </div>
            </Section>

            <Section title="Раздел 2: Визуальный язык бренда" subtitle="Цвет, эмоции и восприятие.">
                <h4 className="text-xl font-semibold text-stone-800 mb-2 font-cormorant">Теория цвета: Как цвет влияет на восприятие бренда?</h4>
                <p className="mb-6 text-stone-600">Цвет – это не просто оттенок, это мощный инструмент воздействия на эмоции, настроение и решения твоей аудитории. Он может передать характер бренда, его ценности и даже подсознательно формировать отношение к продукту.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    <ColorTheoryCard color="#EF4444" name="Красный" description="Энергия, страсть, срочность, смелость, любовь." examples="Coca-Cola, Netflix" />
                    <ColorTheoryCard color="#F97316" name="Оранжевый" description="Энтузиазм, креативность, дружелюбие, тепло." examples="Fanta, Amazon" />
                    <ColorTheoryCard color="#EAB308" name="Желтый" description="Оптимизм, радость, ясность, тепло, солнечность." examples="McDonald's, National Geographic" />
                    <ColorTheoryCard color="#22C55E" name="Зеленый" description="Природа, свежесть, рост, гармония, здоровье." examples="Starbucks, Whole Foods" />
                    <ColorTheoryCard color="#3B82F6" name="Синий" description="Доверие, надежность, спокойствие, профессионализм." examples="Facebook, Samsung" />
                    <ColorTheoryCard color="#8B5CF6" name="Фиолетовый" description="Роскошь, креативность, мудрость, магия." examples="Hallmark, Cadbury" />
                    <ColorTheoryCard color="#EC4899" name="Розовый" description="Нежность, игривость, романтика, женственность." examples="Barbie, T-Mobile" />
                    <ColorTheoryCard color="#78350F" name="Коричневый" description="Земля, натуральность, простота, надежность." examples="UPS, Hershey's" />
                    <ColorTheoryCard color="#F9FAFB" name="Белый" description="Чистота, простота, минимализм, совершенство." examples="Apple, Adidas" textColor="text-black" />
                    <ColorTheoryCard color="#1F2937" name="Черный" description="Элегантность, роскошь, власть, изысканность." examples="Chanel, Nike" />
                </div>
                 <h4 className="text-xl font-semibold text-stone-800 mb-4 font-cormorant mt-12">Задание 2.1: Мой цвет, моя история</h4>
                 <p className="mb-6 text-stone-600">Выбери 3-5 ключевых цвета для твоего бренда и опиши, какие эмоции они вызывают.</p>
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label="Цвет 1 (название или HEX):" name="color1" value={formData.color1} onChange={handleChange} />
                        <InputField label="Почему этот цвет? Какие эмоции он вызывает?" name="color1Reason" value={formData.color1Reason} onChange={handleChange} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label="Цвет 2:" name="color2" value={formData.color2} onChange={handleChange} />
                        <InputField label="Почему этот цвет?" name="color2Reason" value={formData.color2Reason} onChange={handleChange} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label="Цвет 3:" name="color3" value={formData.color3} onChange={handleChange} />
                        <InputField label="Почему этот цвет?" name="color3Reason" value={formData.color3Reason} onChange={handleChange} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label="Цвет 4:" name="color4" value={formData.color4} onChange={handleChange} />
                        <InputField label="Почему этот цвет?" name="color4Reason" value={formData.color4Reason} onChange={handleChange} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label="Цвет 5:" name="color5" value={formData.color5} onChange={handleChange} />
                        <InputField label="Почему этот цвет?" name="color5Reason" value={formData.color5Reason} onChange={handleChange} />
                    </div>
                </div>
                 <h4 className="text-xl font-semibold text-stone-800 mb-4 font-cormorant mt-12">Создай мудборд своего бренда</h4>
                 <p className="mb-6 text-stone-600">Визуализируй ключевые элементы твоего будущего бренда. Собери вдохновляющие изображения (цвета, шрифты, упаковка, логотипы, атмосфера, текстуры) на Pinterest, в Canva или Figma. </p>
                 <div className="space-y-6">
                    <InputField label="Место для ссылки на мудборд:" name="moodboardLink" value={formData.moodboardLink} onChange={handleChange} />
                    <TextAreaField label="Место для твоих заметок и выводов по мудборду:" name="moodboardNotes" value={formData.moodboardNotes} onChange={handleChange} rows={4} />
                 </div>
            </Section>

            <Section title="Раздел 3: Твоё лицо в соцсетях" subtitle="Идеальная 'Шапка Профиля'">
                 <p className="mb-6 text-stone-600">Твоя шапка профиля – это твоя визитная карточка. У тебя есть всего несколько секунд, чтобы произвести впечатление и убедить потенциального клиента остаться.</p>
                 <h4 className="text-xl font-semibold text-stone-800 mb-4 font-cormorant">Задание 3.1: Создаем идеальную шапку профиля</h4>
                 <p className="mb-6 text-stone-600">Напиши черновик своей идеальной шапки профиля (для Instagram или другой соцсети):</p>
                 <div className="p-6 bg-stone-100 rounded-lg border border-stone-200 space-y-4">
                    <InputField label="Имя (жирная строка):" name="profileName" value={formData.profileName} onChange={handleChange} placeholder="Бренд X | Ароматические свечи ручной работы" />
                    <TextAreaField label="Описание:" name="profileDescription" value={formData.profileDescription} onChange={handleChange} rows={5} placeholder="Кто ты/что ты делаешь?&#10;Для кого ты?&#10;Какую проблему решаешь/какой результат даешь?"/>
                    <InputField label="Призыв к действию и Ссылка:" name="profileCta" value={formData.profileCta} onChange={handleChange} placeholder="Заказать 👇&#10;[Ссылка на каталог]" />
                 </div>
                 <div className="mt-6 text-stone-600">
                    <h5 className="font-semibold text-stone-800">Проанализируй:</h5>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Насколько четко понятно, чем ты занимаешься?</li>
                        <li>Видна ли ценность для клиента?</li>
                        <li>Есть ли четкий призыв к действию?</li>
                        <li>Не перегружена ли информация?</li>
                    </ul>
                 </div>
            </Section>

            <Section title="Раздел 4: Сила визуала" subtitle="Основы композиции в фотографии.">
                <p className="mb-6 text-stone-600">Композиция – это способ расположения элементов в кадре, который делает снимок гармоничным, интересным и понятным. Даже при использовании мобильного телефона, знание этих принципов позволит создавать "продающие" и красивые фото.</p>
                <div className="p-6 bg-amber-50/50 rounded-lg border-l-4 border-amber-800 flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1">
                        <h4 className="text-xl font-semibold text-amber-900 mb-2 font-cormorant">Правило третей</h4>
                        <p className="text-stone-700 leading-relaxed">Раздели кадр на 9 равных частей двумя горизонтальными и двумя вертикальными линиями. Размещай ключевые объекты вдоль этих линий или на их пересечениях. Это создает динамичный и естественный кадр.</p>
                    </div>
                    <div className="w-full md:w-1/3 h-40">
                       <RuleOfThirdsDiagram />
                    </div>
                </div>
                 <h4 className="text-xl font-semibold text-stone-800 mb-4 font-cormorant mt-12">Практическое задание: Применяем композицию</h4>
                 <p className="mb-6 text-stone-600">Посмотри на примеры ниже. Попробуй повторить эти фотографии со своими продуктами или предметами, максимально стараясь передать композицию, свет и настроение. Используй телефон или камеру.</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    <img src="https://images.unsplash.com/photo-1594313013444-321614b15655?q=80&w=400&h=500&fit=crop" alt="A single candle in a minimalist setting" className="rounded-lg object-cover w-full h-full shadow-md" />
                    <img src="https://images.unsplash.com/photo-1614228728231-9b54ce05c2a8?q=80&w=400&h=500&fit=crop" alt="Multiple candles creating a cozy atmosphere" className="rounded-lg object-cover w-full h-full shadow-md" />
                    <img src="https://images.unsplash.com/photo-1588673336968-386d3b3815cb?q=80&w=400&h=500&fit=crop" alt="Candle with decorative elements like flowers or spices" className="rounded-lg object-cover w-full h-full shadow-md" />
                    <img src="https://images.unsplash.com/photo-1617826509518-b35c78a6364a?q=80&w=400&h=500&fit=crop" alt="Lifestyle shot with a candle, book, and cup of tea" className="rounded-lg object-cover w-full h-full shadow-md" />
                    <img src="https://images.unsplash.com/photo-1555252837-0104a3544342?q=80&w=400&h=500&fit=crop" alt="Close-up shot focusing on the texture of the candle and flame" className="rounded-lg object-cover w-full h-full shadow-md" />
                    <img src="https://images.unsplash.com/photo-1628185567588-cfc815c325e6?q=80&w=400&h=500&fit=crop" alt="Candle being held to show scale and human element" className="rounded-lg object-cover w-full h-full shadow-md" />
                </div>
                 <p className="mb-6 text-stone-600">Прикрепи свои фотографии и объясни, какой принцип композиции ты пытался применить, что было сложным, а что – самым легким, и какой эффект ты хотел достичь.</p>
                 <div className="space-y-8">
                    <div>
                        <ImageUploadField label="Фото 1:" name="photo1" onChange={handleChange} previewUrl={formData.photo1Preview} />
                        <TextAreaField label="Комментарий:" name="photo1Comment" value={formData.photo1Comment} onChange={handleChange} rows={3} />
                    </div>
                     <div>
                        <ImageUploadField label="Фото 2:" name="photo2" onChange={handleChange} previewUrl={formData.photo2Preview} />
                        <TextAreaField label="Комментарий:" name="photo2Comment" value={formData.photo2Comment} onChange={handleChange} rows={3} />
                    </div>
                     <div>
                        <ImageUploadField label="Фото 3:" name="photo3" onChange={handleChange} previewUrl={formData.photo3Preview} />
                        <TextAreaField label="Комментарий:" name="photo3Comment" value={formData.photo3Comment} onChange={handleChange} rows={3} />
                    </div>
                 </div>
            </Section>

            <Section title="Раздел 5: Упаковка, Ароматы и Твоя Уникальность" subtitle="Создание сенсорного опыта">
                <p className="mb-6 text-stone-600">Упаковка – это первое, что видит твой клиент после визуала в соцсетях. Она должна быть продолжением твоей истории, вызывать нужные эмоции и подчеркивать ценность продукта. А для свечей, конечно же, аромат – это сердце твоего бренда!</p>
                <h4 className="text-xl font-semibold text-stone-800 mb-4 font-cormorant">Задание 5.1: Моя идеальная упаковка</h4>
                <p className="mb-6 text-stone-600">Вспомни мудборд твоего бренда. Какие материалы, цвета и стили там преобладали? Опиши идеальную упаковку для твоего продукта.</p>
                <div className="space-y-6">
                    <TextAreaField label="Материалы:" name="packagingMaterials" value={formData.packagingMaterials} onChange={handleChange} placeholder="Стекло, керамика, крафт-картон, металл, дерево..." rows={2}/>
                    <InputField label="Цветовая гамма:" name="packagingColorPalette" value={formData.packagingColorPalette} onChange={handleChange} placeholder="Исходя из твоего мудборда" />
                    <TextAreaField label="Форма/Дизайн:" name="packagingDesign" value={formData.packagingDesign} onChange={handleChange} placeholder="Минималистичная круглая баночка, квадратная коробка..." rows={2}/>
                    <TextAreaField label="Дополнительные элементы:" name="packagingExtraElements" value={formData.packagingExtraElements} onChange={handleChange} placeholder="Этикетки, бирки, ленты, наклейки, восковые печати..." rows={2}/>
                    <TextAreaField label="Общее впечатление/Эмоция:" name="packagingEmotion" value={formData.packagingEmotion} onChange={handleChange} placeholder="Какое чувство должна вызывать упаковка? Радость, удивление..." rows={2}/>
                </div>
                 <h5 className="text-lg font-semibold text-stone-800 mb-2 font-cormorant mt-8">Примеры для вдохновения:</h5>
                 <p className="mb-4 text-stone-600">Найди 3 примера упаковки, которые тебе нравятся и соответствуют твоей идее. Прикрепи ссылки или опиши их.</p>
                 <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <InputField label="Пример 1 (ссылка или описание):" name="packagingExample1" value={formData.packagingExample1} onChange={handleChange} />
                         <InputField label="Почему нравится?" name="packagingExample1Reason" value={formData.packagingExample1Reason} onChange={handleChange} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <InputField label="Пример 2 (ссылка или описание):" name="packagingExample2" value={formData.packagingExample2} onChange={handleChange} />
                         <InputField label="Почему нравится?" name="packagingExample2Reason" value={formData.packagingExample2Reason} onChange={handleChange} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <InputField label="Пример 3 (ссылка или описание):" name="packagingExample3" value={formData.packagingExample3} onChange={handleChange} />
                         <InputField label="Почему нравится?" name="packagingExample3Reason" value={formData.packagingExample3Reason} onChange={handleChange} />
                    </div>
                 </div>
                 <h4 className="text-xl font-semibold text-stone-800 mb-4 font-cormorant mt-12">Задание 5.2: Мой фирменный аромат</h4>
                 <p className="mb-6 text-stone-600">Придумай 3 уникальных аромата или композиции, которые будут соответствовать твоему бренду и настроению. Как названия и описания помогают передать ценности и образ твоего бренда?</p>
                 <div className="space-y-8">
                    <div className="p-6 bg-stone-50 rounded-lg border border-stone-200 space-y-4">
                        <InputField label="Название аромата 1:" name="scent1Name" value={formData.scent1Name} onChange={handleChange} />
                        <TextAreaField label="Описание и ключевые ноты:" name="scent1Notes" value={formData.scent1Notes} onChange={handleChange} rows={2} />
                        <InputField label="Какое настроение он создает?" name="scent1Mood" value={formData.scent1Mood} onChange={handleChange} />
                    </div>
                    <div className="p-6 bg-stone-50 rounded-lg border border-stone-200 space-y-4">
                        <InputField label="Название аромата 2:" name="scent2Name" value={formData.scent2Name} onChange={handleChange} />
                        <TextAreaField label="Описание и ключевые ноты:" name="scent2Notes" value={formData.scent2Notes} onChange={handleChange} rows={2} />
                        <InputField label="Какое настроение он создает?" name="scent2Mood" value={formData.scent2Mood} onChange={handleChange} />
                    </div>
                    <div className="p-6 bg-stone-50 rounded-lg border border-stone-200 space-y-4">
                        <InputField label="Название аромата 3:" name="scent3Name" value={formData.scent3Name} onChange={handleChange} />
                        <TextAreaField label="Описание и ключевые ноты:" name="scent3Notes" value={formData.scent3Notes} onChange={handleChange} rows={2} />
                        <InputField label="Какое настроение он создает?" name="scent3Mood" value={formData.scent3Mood} onChange={handleChange} />
                    </div>
                 </div>
            </Section>
            
            <section className="my-12 p-6 bg-amber-50/50 border-l-4 border-amber-800 rounded-r-lg">
                <h3 className="text-2xl font-bold text-amber-900 font-cormorant">Что дальше? Как сохранить твою работу</h3>
                <p className="mt-4 text-stone-700 leading-relaxed font-semibold">1. Твоя работа сохраняется автоматически!</p>
                <p className="mt-1 text-stone-700 leading-relaxed">Весь твой прогресс, включая текст и загруженные фото, автоматически сохраняется в твоем браузере. Ты можешь спокойно закрыть эту страницу и вернуться к работе в любое время, не боясь потерять данные.</p>
                
                <p className="mt-4 text-stone-700 leading-relaxed font-semibold">2. Как сохранить готовую тетрадь в PDF:</p>
                <p className="mt-1 text-stone-700 leading-relaxed">Когда ты полностью закончишь, нажми на иконку принтера 🖨️ в правом верхнем углу. В открывшемся окне в поле "Принтер" (Destination) выбери опцию <strong>"Сохранить как PDF"</strong> (Save as PDF) и сохрани файл на свой компьютер.</p>
                
                <p className="mt-4 text-stone-700 leading-relaxed font-semibold">3. Отправка домашнего задания:</p>
                <p className="mt-1 text-stone-700 leading-relaxed">Готовый PDF-файл отправь своему куратору способом, указанным на учебной платформе. Пожалуйста, обрати внимание, что на <strong>базовом тарифе</strong> проверка домашних заданий не предусмотрена. Ты выполняешь эту работу для себя, чтобы закрепить знания и создать прочный фундамент для твоего бренда.</p>
            </section>

            <section className="my-12 py-8 border-t border-stone-200 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-amber-900 font-cormorant">Поздравляем с завершением!</h2>
                <p className="mt-4 text-stone-700 leading-relaxed max-w-2xl mx-auto">Ты проделал большую работу над своим брендом. Используй эту тетрадь как ценный ресурс, применяй знания на практике и не стесняйся экспериментировать. Помните, что бренд – это живой организм, который требует постоянного внимания и любви.</p>
                <p className="mt-6 text-right font-semibold text-amber-900 max-w-2xl mx-auto">Спасибо за твоё усердие и доверие!<br/>С любовью, [Твоё Имя]</p>
            </section>

        </main>
    </div>
  );
};

export default App;