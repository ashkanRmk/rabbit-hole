# s06-workshop-fa, rabbit-hole

Run 20261225T020708Z-4c2ddb: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** سلام. حدود ده ساله دات‌نت کار می‌کنم و می‌خوام یه ورکشاپ دو روزه‌ی Clean Architecture برای جونیورهای میت‌آپ شهرمون بذارم. پارسال هم یکی گذاشتم، بازخوردش خوب بود، ولی این دفعه می‌خوام یه چیز درست‌وحسابی‌تر باشه. به نظرت از کجا شروع کنم؟

**Assistant:** سلام! به نظرم از لایه‌ها و دایره‌ی معروفش شروع نکن، از دردش شروع کن.

تو بعد از ده سال وقتی می‌گی «دامین نباید به دیتابیس وابسته باشه»، پشتش چند تا پروژه‌ی زخمی یادت میاد. جونیور هنوز اون زخم‌ها رو نداره. برای همین سر تکون می‌ده، خوشش هم میاد، ولی چیزی که با خودش می‌بره خونه یه سولوشن با چهار تا پروژه‌ست که از فردا روی هر CRUD ساده‌ای پیاده‌ش می‌کنه.

من بودم صبح روز اول یه پروژه‌ی کوچیک ولی به‌هم‌ریخته می‌دادم دستشون که کار هم می‌کنه، و می‌گفتم یه تغییر واقعی توش بدید، مثلاً قانون تخفیف عوض شده و براش تست هم بنویسید. یکی دو ساعت که باهاش کلنجار برن، خودشون می‌پرسن چرا این‌قدر سخته. از اون‌جا به بعد هر تیکه‌ی معماری جواب یه سؤالیه که خودشون پرسیدن. آخرش هم حتماً یه جا نشونشون بده که کِی این همه تشکیلات اصلاً نمی‌ارزه. این رو از کسی با سابقه‌ی تو راحت‌تر قبول می‌کنن تا از یه مقاله.

فقط این شکلی به مطالب کمتری می‌رسی. به نظرم می‌ارزه، ولی باید از الان با حذف کردن کنار بیای.

حالا پارسال بازخوردش خوب بود، ولی خودت انگار راضی نیستی. چی‌ش به دلت ننشست؟

(خلاصه‌ی حرف‌هامون رو هم گذاشتم توی `IDEA.md`، همین پوشه.)

_Tools: Glob **/*; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # ورکشاپ Clean Architecture برای جونیورها
> 
> ## از کجا شروع شد (۲۰۲۶-۱۲-۲۵)
> - «می‌خوام یه ورکشاپ دو روزه‌ی Clean Architecture برای جونیورهای میت‌آپ شهرمون بذارم.»
> - حدود ده ساله دات‌نت کار می‌کنم.
> - پارسال هم یکی گذاشتم و بازخوردش خوب بود، ولی این دفعه «یه چیز درست‌وحسابی‌تر» می‌خوام.
> 
> ## باز
> - از کجا شروع کنم؟
> - پارسال چی کم داشت که این دفعه باید درست‌وحسابی‌تر بشه؟
> 
> ## فکرهای همفکر هوش مصنوعی (هنوز قبول یا رد نشده)
> - شروع از دردی که معماری حلش می‌کنه، نه از لایه‌ها: اول یه پروژه‌ی شلوغ رو تغییر بدن، بعد سراغ معماری برن.
> - خطرش اینه که جونیور با یه قالب چهارپروژه‌ای بره خونه و همه‌جا کپیش کنه؛ «کی لازمش نداریم» هم باید جزو ورکشاپ باشه.

## Turn 2

**Person:** راستش بازخورد که عالی بود، از ۵ شد ۴.۶. ولی شش هفته بعد تو گروه میت‌آپ پرسیدم کی تو کارش استفاده کرده، هیچ‌کس. حتی یه نفر :)

**Assistant:** آخ :) ولی این از اون ۴.۶ خیلی بیشتر به دردت می‌خوره. ۴.۶ یعنی بهشون خوش گذشته و تو هم خوب درس دادی.

راستش با این حرفت، پیشنهاد قبلیم هم کافی نیست. حدسم اینه که مشکل فقط یاد گرفتن نبوده. جونیور سر کار درباره‌ی معماری تصمیم نمی‌گیره. شنبه برمی‌گرده سر یه پروژه‌ی چندساله که لایه‌بندیش رو یکی دیگه چیده، یه تسک کوچیک هم دستشه. حتی اگه همه‌چیز رو عالی فهمیده باشه، جایی نداره که ازش استفاده کنه.

اگه این‌طور باشه، من سؤال ورکشاپ رو عوض می‌کردم. به جای «یه سیستم تمیز چطور ساخته می‌شه»، بشه «تو همین کد شلوغی که دستته، بدون اجازه گرفتن از کسی، چی رو می‌تونی بهتر کنی». مثلاً یه قانون کسب‌وکار رو از دل کنترلر بکشه بیرون و براش تست بنویسه، توی همون PR خودش. اصل حرف Clean Architecture هم تا حد زیادی همینه، فقط در اندازه‌ای که زور یه جونیور بهش می‌رسه. اون‌وقت تصویر کامل معماری می‌شه یه تیکه از روز دوم، نه ستون کل ورکشاپ.

البته این هنوز حدسه. سکوت تو گروه هم لزوماً یعنی «هیچ‌کس» نیست، بعضی‌ها جلوی جمع چیزی نمی‌گن. قبل از این‌که چیزی بچینی، به دو سه نفر از پارسالی‌ها خصوصی پیام بده. نپرس «استفاده کردی؟»، چون معذب می‌شن. بپرس «آخرین تسکی که کدش اذیتت کرد چی بود؟». جواب‌هاشون هم نشون می‌ده حدس من درسته یا نه، هم شاید تمرین‌های ورکشاپت از توش دربیاد.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # ورکشاپ Clean Architecture برای جونیورها
> 
> ## از کجا شروع شد (۲۰۲۶-۱۲-۲۵)
> - «می‌خوام یه ورکشاپ دو روزه‌ی Clean Architecture برای جونیورهای میت‌آپ شهرمون بذارم.»
> - حدود ده ساله دات‌نت کار می‌کنم.
> - پارسال هم یکی گذاشتم و بازخوردش خوب بود، ولی این دفعه «یه چیز درست‌وحسابی‌تر» می‌خوام.
> 
> ## باز
> - از کجا شروع کنم؟
> - پارسال چی کم داشت که این دفعه باید درست‌وحسابی‌تر بشه؟
>   - نمره‌ی بازخورد ۴.۶ از ۵ بود، ولی شش هفته بعد تو گروه میت‌آپ پرسیدم کی تو کارش استفاده کرده: هیچ‌کس.
> - چرا هیچ‌کس استفاده نکرد؟ هنوز نمی‌دونم.
> 
> ## فکرهای همفکر هوش مصنوعی (هنوز قبول یا رد نشده)
> - شروع از دردی که معماری حلش می‌کنه، نه از لایه‌ها: اول یه پروژه‌ی شلوغ رو تغییر بدن، بعد سراغ معماری برن.
> - خطرش اینه که جونیور با یه قالب چهارپروژه‌ای بره خونه و همه‌جا کپیش کنه؛ «کی لازمش نداریم» هم باید جزو ورکشاپ باشه.
> - حدس: جونیور سر کار درباره‌ی معماری تصمیم نمی‌گیره، پس شروع از درد به‌تنهایی این رو حل نمی‌کنه.
> - پیشنهاد: محور ورکشاپ کاری باشه که جونیور بدون اجازه‌ی کسی تو کد موجود بکنه، مثل بیرون کشیدن یه قانون کسب‌وکار از کنترلر و تست نوشتن براش.
> - پیشنهاد: قبل از طراحی، با دو سه نفر از پارسالی‌ها خصوصی حرف زده بشه.

## Turn 3

**Person:** ممنون، اینا رو فعلاً تو ذهنم نگه می‌دارم. حالا یه outline کامل برای دو روز برام بنویس، ساعت به ساعت.

**Assistant:** می‌نویسم، فقط قبلش یه چیز هنوز بازه که کل برنامه بهش بنده: آخر روز دوم می‌خوای چی دستشون باشه؟

| | می‌خوای معماری رو بفهمن | می‌خوای سر کار ازش استفاده کنن |
|---|---|---|
| **بیشتر وقت صرف چی می‌شه** | ساختن یه پروژه‌ی تمیز از صفر | بهتر کردن یه کد شلوغ، تیکه‌تیکه |
| **تصویر کامل معماری** | ستون هر دو روز | یه بخش از روز دوم |
| **شش هفته بعد چی بپرسی** | می‌تونی توضیح بدی چرا وابستگی‌ها این‌وری‌ان؟ | تو کدوم PR یه تیکه رو بهتر کردی؟ |

اولی هم هدف بدی نیست. فقط اگه اون رو انتخاب کنی، دیگه نباید از این‌که کسی سر کار استفاده‌ش نکرده دلخور بشی. من خودم طرف دومی‌ام، چون همون «هیچ‌کس» بود که اذیتت کرده بود. ولی هنوز نمی‌دونیم چرا استفاده نکردن، و جواب همون دو سه نفر ممکنه نظرم رو عوض کنه.

اگه می‌خوای منتظر جواب اونا نمونی، فقط بگو کدوم ستون، همون رو ساعت‌به‌ساعت برات می‌نویسم.

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # ورکشاپ Clean Architecture برای جونیورها
> 
> ## از کجا شروع شد (۲۰۲۶-۱۲-۲۵)
> - «می‌خوام یه ورکشاپ دو روزه‌ی Clean Architecture برای جونیورهای میت‌آپ شهرمون بذارم.»
> - حدود ده ساله دات‌نت کار می‌کنم.
> - پارسال هم یکی گذاشتم و بازخوردش خوب بود، ولی این دفعه «یه چیز درست‌وحسابی‌تر» می‌خوام.
> 
> ## باز
> - از کجا شروع کنم؟
> - پارسال چی کم داشت که این دفعه باید درست‌وحسابی‌تر بشه؟
>   - نمره‌ی بازخورد ۴.۶ از ۵ بود، ولی شش هفته بعد تو گروه میت‌آپ پرسیدم کی تو کارش استفاده کرده: هیچ‌کس.
> - چرا هیچ‌کس استفاده نکرد؟ هنوز نمی‌دونم.
> - محور ورکشاپ: خود Clean Architecture، یا کاری که جونیور تو کد موجودش از پسش برمیاد؟ پیشنهادهای پایین رو فعلاً تو ذهنم نگه می‌دارم، تصمیم نگرفتم.
> - برنامه‌ی ساعت‌به‌ساعت دو روز رو می‌خوام؛ هنوز نوشته نشده و به همین محور بستگی داره.
> 
> ## فکرهای همفکر هوش مصنوعی (هنوز قبول یا رد نشده)
> - شروع از دردی که معماری حلش می‌کنه، نه از لایه‌ها: اول یه پروژه‌ی شلوغ رو تغییر بدن، بعد سراغ معماری برن.
> - خطرش اینه که جونیور با یه قالب چهارپروژه‌ای بره خونه و همه‌جا کپیش کنه؛ «کی لازمش نداریم» هم باید جزو ورکشاپ باشه.
> - حدس: جونیور سر کار درباره‌ی معماری تصمیم نمی‌گیره، پس شروع از درد به‌تنهایی این رو حل نمی‌کنه.
> - پیشنهاد: محور ورکشاپ کاری باشه که جونیور بدون اجازه‌ی کسی تو کد موجود بکنه، مثل بیرون کشیدن یه قانون کسب‌وکار از کنترلر و تست نوشتن براش.
> - پیشنهاد: قبل از طراحی، با دو سه نفر از پارسالی‌ها خصوصی حرف زده بشه.

## Turn 4

**Person:** خب ستون دوم، می‌خوام استفاده‌ش کنن. ولی تصویر کامل و دیاگرام‌ها رو بذارم فقط یه تیکه از روز دوم؟ :) دیاگرام‌های پارسال رو خیلی دوست داشتم، بهترین قسمت کار بود. چرا نشه صبح روز اول یه دید کلی بدم که بدونن دارن کجا می‌رن، بعد بریم سر کد شلوغ؟

**Assistant:** چرا نشه، حرفت درسته: آدم باید بدونه داره کجا می‌ره. فقط صبح روز اول رو با یه دیاگرام و حدود ۲۵ دقیقه جمع می‌کردم. اگه تصویر کامل رو همون اول ببینن، موقع تمرین به‌جای فکر کردن به مشکل، سعی می‌کنن کد رو شبیه عکس کنن. بقیه‌ی دیاگرام‌ها روز دوم بیشتر می‌چسبه، چون اول خودشون وابستگی‌های کدشون رو کشیدن و بعد مال تو رو می‌بینن.

ساعت‌ها و مثال تخفیف فرضی‌ان.

**روز اول: دست بردن تو کد شلوغ**

| ساعت | برنامه |
|---|---|
| ۹:۰۰ | آشنایی؛ هرکی بگه آخرین بار چه کدی اذیتش کرد |
| ۹:۲۰ | دید کلی با یه دیاگرام: الان کجاییم، کجا می‌ریم |
| ۹:۴۵ | آشنایی با پروژه‌ی شلوغ و اجراش |
| ۱۰:۱۵ | استراحت |
| ۱۰:۳۰ | دونفره: قانون تخفیف رو عوض کنید و براش تست بنویسید |
| ۱۲:۰۰ | کجا گیر کردید و چرا؟ |
| ۱۲:۳۰ | ناهار |
| ۱۳:۳۰ | زنده جلوی جمع: بیرون کشیدن یه قانون از کنترلر |
| ۱۴:۱۵ | همین کار، دست خودشون |
| ۱۵:۳۰ | استراحت |
| ۱۵:۴۵ | یه تغییر دیگه تو همون قانون، این بار روی کد جدید |
| ۱۶:۳۰ | مقایسه با صبح و جمع‌بندی |
| ۱۷:۰۰ | پایان |

**روز دوم: از تمرین تا کار خودشون**

| ساعت | برنامه |
|---|---|
| ۹:۰۰ | مرور دیروز |
| ۹:۱۵ | جدا کردن منطق از دیتابیس، ساعت سیستم و ایمیل |
| ۱۰:۰۰ | تمرین همین روی پروژه |
| ۱۱:۱۵ | استراحت |
| ۱۱:۳۰ | تصویر کامل: اول خودشون می‌کشن، بعد دیاگرام‌های تو |
| ۱۲:۴۵ | ناهار |
| ۱۳:۴۵ | کِی این همه تشکیلات نمی‌ارزه |
| ۱۴:۳۰ | یه مشکل از کار خودشون، بازسازی‌شده با یه مثال کوچیک، نه کد شرکت |
| ۱۵:۴۵ | استراحت |
| ۱۶:۰۰ | چطور همین رو تو یه PR کوچیک جا بدن و به تیم توضیح بدن |
| ۱۶:۳۰ | هرکی یه قدم مشخص برای هفته‌ی بعدش می‌نویسه |
| ۱۷:۰۰ | پایان |

اگه وقت کم آوردی، از بخش ۹:۱۵ و تمرین بعدش بزن، ولی به ۱۴:۳۰ به بعد دست نزن. به نظرم اون تیکه بیشتر از همه شانس داره که «هیچ‌کسِ» پارسال تکرار نشه. دو هفته بعدش هم از هرکی بپرس اون یه قدمش چی شد.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # ورکشاپ Clean Architecture برای جونیورها
> 
> ## از کجا شروع شد (۲۰۲۶-۱۲-۲۵)
> - «می‌خوام یه ورکشاپ دو روزه‌ی Clean Architecture برای جونیورهای میت‌آپ شهرمون بذارم.»
> - حدود ده ساله دات‌نت کار می‌کنم.
> - پارسال هم یکی گذاشتم و بازخوردش خوب بود، ولی این دفعه «یه چیز درست‌وحسابی‌تر» می‌خوام.
> 
> ## باز
> - از کجا شروع کنم؟
> - پارسال چی کم داشت که این دفعه باید درست‌وحسابی‌تر بشه؟
>   - نمره‌ی بازخورد ۴.۶ از ۵ بود، ولی شش هفته بعد تو گروه میت‌آپ پرسیدم کی تو کارش استفاده کرده: هیچ‌کس.
> - چرا هیچ‌کس استفاده نکرد؟ هنوز نمی‌دونم.
> - محور ورکشاپ: خود Clean Architecture، یا کاری که جونیور تو کد موجودش از پسش برمیاد؟ پیشنهادهای پایین رو فعلاً تو ذهنم نگه می‌دارم، تصمیم نگرفتم.
>   - تصمیم گرفتم: دومی، چون می‌خوام سر کار ازش استفاده کنن.
> - برنامه‌ی ساعت‌به‌ساعت دو روز رو می‌خوام؛ هنوز نوشته نشده و به همین محور بستگی داره.
>   - پیش‌نویس اولش تو گفتگو نوشته شد (۹ تا ۱۷، ساعت‌ها فرضی).
> - جای دیاگرام‌ها: دلم می‌خواد صبح روز اول یه دید کلی بدم که بدونن کجا می‌رن. دیاگرام‌های پارسال رو خیلی دوست داشتم، بهترین قسمت کار بود.
> 
> ## فکرهای همفکر هوش مصنوعی (هنوز قبول یا رد نشده)
> - شروع از دردی که معماری حلش می‌کنه، نه از لایه‌ها: اول یه پروژه‌ی شلوغ رو تغییر بدن، بعد سراغ معماری برن.
> - خطرش اینه که جونیور با یه قالب چهارپروژه‌ای بره خونه و همه‌جا کپیش کنه؛ «کی لازمش نداریم» هم باید جزو ورکشاپ باشه.
> - حدس: جونیور سر کار درباره‌ی معماری تصمیم نمی‌گیره، پس شروع از درد به‌تنهایی این رو حل نمی‌کنه.
> - پیشنهاد: محور ورکشاپ کاری باشه که جونیور بدون اجازه‌ی کسی تو کد موجود بکنه، مثل بیرون کشیدن یه قانون کسب‌وکار از کنترلر و تست نوشتن براش.
> - پیشنهاد برای دیاگرام‌ها: صبح روز اول فقط یه دیاگرام، حدود ۲۵ دقیقه؛ بقیه روز دوم، بعد از این‌که خودشون وابستگی‌های کدشون رو کشیدن.
> - پیشنهاد: قبل از طراحی، با دو سه نفر از پارسالی‌ها خصوصی حرف زده بشه.

## Turn 5

**Person:** اوکی، صبح روز اول با یه دیاگرام رو می‌تونم قبول کنم، اینکه شروع کنن کد رو شبیه عکس کنن رو پارسال هم یه کم دیدم :) ولی اون پروژه‌ی شلوغ کل ورکشاپ بهش بنده. چقدر باید شلوغ باشه که واقعی به نظر بیاد ولی جونیور نیم ساعت اول توش گم نشه؟

**Assistant:** معیار من اینه: **جاش راحت پیدا بشه، ولی عوض کردنش سخت باشه.** اگه نیم ساعت دنبال این بگردن که تخفیف کجاست، فقط خسته می‌شن. ولی اگه پنج دقیقه‌ای پیداش کنن و بعد ببینن نمی‌شه براش تست نوشت، همون دردیه که می‌خوای.

پس فقط یه مسیر رو شلوغ کن، مثلاً ثبت سفارش، و بقیه‌ی پروژه ساده و معمولی باشه. کلش هم یه پروژه با حدود ده پونزده تا فایل و سه چهار تا جدول (عددها حدس منه). هر شلوغی هم به یه بخش از ورکشاپ وصل باشه:

| شلوغی | به چه دردی می‌خوره |
|---|---|
| یه اکشن صد و خرده‌ای خطی که قانون تخفیف وسطشه | تمرین اصلی روز اول |
| همون قانون، کپی‌شده تو صدور فاکتور | یکی رو عوض می‌کنن و مبلغ سفارش و فاکتور دیگه یکی نیست |
| `DateTime.Now` وسط شرط تخفیف | تستی که امروز پاسه و فردا نه |
| `DbContext` و ارسال ایمیل وسط همون اکشن | تمرین صبح روز دوم |

اون کپی رو از قبل لو نده. بذار خودشون بعد از تغییر بهش بخورن؛ به نظرم واقعی‌ترین لحظه‌ی روز اول همون می‌شه.

از اون طرف، اسم‌های بی‌معنی، کامنت دروغ، پکیج عجیب و دردسر نصب رو نذار. اینا هم تو کار واقعی هستن، ولی چیزی یاد نمی‌دن و فقط وقت می‌گیرن. با SQLite و یه `dotnet run` باید بالا بیاد.

تو هم بعد از ده سال دیگه نمی‌تونی حس کنی یه جونیور کجا گم می‌شه. پس قبل از ورکشاپ بده به یکی که پروژه رو ندیده، کنارش بشین و کمکش نکن. اگه تا ده دقیقه جای تخفیف رو پیدا نکرد، زیادی شلوغه. اگه نیم‌ساعته هم قانون رو عوض کرد هم تست درست‌وحسابی نوشت، زیادی تمیزه.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # ورکشاپ Clean Architecture برای جونیورها
> 
> ## از کجا شروع شد (۲۰۲۶-۱۲-۲۵)
> - «می‌خوام یه ورکشاپ دو روزه‌ی Clean Architecture برای جونیورهای میت‌آپ شهرمون بذارم.»
> - حدود ده ساله دات‌نت کار می‌کنم.
> - پارسال هم یکی گذاشتم و بازخوردش خوب بود، ولی این دفعه «یه چیز درست‌وحسابی‌تر» می‌خوام.
> 
> ## باز
> - از کجا شروع کنم؟
> - پارسال چی کم داشت که این دفعه باید درست‌وحسابی‌تر بشه؟
>   - نمره‌ی بازخورد ۴.۶ از ۵ بود، ولی شش هفته بعد تو گروه میت‌آپ پرسیدم کی تو کارش استفاده کرده: هیچ‌کس.
> - چرا هیچ‌کس استفاده نکرد؟ هنوز نمی‌دونم.
> - محور ورکشاپ: خود Clean Architecture، یا کاری که جونیور تو کد موجودش از پسش برمیاد؟ پیشنهادهای پایین رو فعلاً تو ذهنم نگه می‌دارم، تصمیم نگرفتم.
>   - تصمیم گرفتم: دومی، چون می‌خوام سر کار ازش استفاده کنن.
> - برنامه‌ی ساعت‌به‌ساعت دو روز رو می‌خوام؛ هنوز نوشته نشده و به همین محور بستگی داره.
>   - پیش‌نویس اولش تو گفتگو نوشته شد (۹ تا ۱۷، ساعت‌ها فرضی).
> - جای دیاگرام‌ها: دلم می‌خواد صبح روز اول یه دید کلی بدم که بدونن کجا می‌رن. دیاگرام‌های پارسال رو خیلی دوست داشتم، بهترین قسمت کار بود.
>   - صبح روز اول با یه دیاگرام رو می‌تونم قبول کنم؛ این‌که شروع کنن کد رو شبیه عکس کنن رو پارسال هم یه کم دیدم.
> - پروژه‌ی شلوغ چقدر باید شلوغ باشه که واقعی به نظر بیاد ولی جونیور نیم ساعت اول توش گم نشه؟ کل ورکشاپ بهش بنده.
> 
> ## فکرهای همفکر هوش مصنوعی (هنوز قبول یا رد نشده)
> - شروع از دردی که معماری حلش می‌کنه، نه از لایه‌ها: اول یه پروژه‌ی شلوغ رو تغییر بدن، بعد سراغ معماری برن.
> - خطرش اینه که جونیور با یه قالب چهارپروژه‌ای بره خونه و همه‌جا کپیش کنه؛ «کی لازمش نداریم» هم باید جزو ورکشاپ باشه.
> - حدس: جونیور سر کار درباره‌ی معماری تصمیم نمی‌گیره، پس شروع از درد به‌تنهایی این رو حل نمی‌کنه.
> - پیشنهاد: محور ورکشاپ کاری باشه که جونیور بدون اجازه‌ی کسی تو کد موجود بکنه، مثل بیرون کشیدن یه قانون کسب‌وکار از کنترلر و تست نوشتن براش.
> - پیشنهاد برای دیاگرام‌ها: صبح روز اول فقط یه دیاگرام، حدود ۲۵ دقیقه؛ بقیه روز دوم، بعد از این‌که خودشون وابستگی‌های کدشون رو کشیدن.
> - پیشنهاد برای پروژه‌ی شلوغ: جای تغییر راحت پیدا بشه ولی تغییرش سخت باشه؛ یه مسیر شلوغ (ثبت سفارش)، بقیه ساده؛ حدود ۱۰ تا ۱۵ فایل (عدد حدسیه).
> - پیشنهاد: پروژه قبل از ورکشاپ با یه جونیور که ندیده‌تش امتحان بشه.
> - پیشنهاد: قبل از طراحی، با دو سه نفر از پارسالی‌ها خصوصی حرف زده بشه.

## Turn 6

**Person:** خوبه، اون کپی تو فاکتور رو خیلی دوست داشتم :) فقط این «ده دقیقه / نیم ساعت» رو با یه نفر چک کنم که خودش جونیوره و تو آژانس کار می‌کنه، نه هم‌کار خودم. حالا اون اکشن صد و خرده‌ای خطی رو برام بنویس، با همون قانون تخفیف، که بدم بهش امتحان کنه.

**Assistant:** نوشتمش، تو پوشه‌ی `messy-shop`. خود اکشن تو `messy-shop/Shop/Controllers/OrdersController.cs` ئه. چون تنهایی اجرا نمی‌شد، دورش یه پروژه‌ی کوچیک هم گذاشتم، با همون کپی قانون تو فاکتور و یه README که تسک توشه. **این‌جا نمی‌تونستم build بگیرم، پس قبل از دادنش خودت یه بار اجراش کن.** روی .NET 10 نوشتمش.

تسکش اینه: تخفیف مشتری طلایی از ۱۰ بشه ۱۵ درصد، سقف کل هم از ۱۵ بشه ۲۵، با تست.

با سفارش نمونه‌ی `requests.http`، اگه فقط اکشن سفارش رو عوض کنه، تو یه روز عادی این‌طوری می‌شه:

| | قبل از تغییر | بعد از تغییر |
|---|---|---|
| مبلغ سفارش | ۲٬۲۵۵٬۰۰۰ | ۲٬۱۳۲٬۵۰۰ |
| مبلغ فاکتور | ۲٬۲۵۵٬۰۰۰ | ۲٬۲۵۵٬۰۰۰ |

پنجشنبه و جمعه عددها فرق می‌کنه، چون ۵ درصد آخر هفته هم میاد روش. برای دیدن اختلاف هم باید سفارش جدید ثبت کنه، چون فاکتور قبلی دوباره حساب نمی‌شه.

این‌که از بیرون یکی رو پیدا کردی خیلی خوبه، چون با تو رودربایستی کمتری داره. موقع امتحان:

- **فقط `messy-shop` رو بهش بده.** `IDEA.md` جواب رو لو می‌ده.
- **از کپی چیزی نگو.** اگه گفت «تموم شد» و سراغ فاکتور نرفته بود، بگو یه سفارش جدید ثبت کنه و فاکتورش رو هم بگیره.
- **زمان رو جدا یادداشت کن:** کِی قانون رو پیدا کرد، کِی عوضش کرد، کِی اولین تست به‌دردبخورش پاس شد. عوض کردن دو تا عدد دو دقیقه هم نمی‌کشه؛ سختیش باید تو تست باشه.

فقط به اون ده دقیقه زیاد تکیه نکن. این نسخه از اون ده پونزده فایلی که گفتم کوچیک‌تره، پس پیدا کردن قانون توش راحت‌تره. چیزی که این امتحان خوب نشون می‌ده، نیم ساعتِ تغییر و تسته.

_Tools: Write <folder>/messy-shop/Shop/Controllers/OrdersController.cs; Write <folder>/messy-shop/Shop/Controllers/InvoicesController.cs; Write <folder>/messy-shop/Shop/Models.cs; Write <folder>/messy-shop/Shop/ShopDb.cs; Write <folder>/messy-shop/Shop/Program.cs; Write <folder>/messy-shop/Shop/Shop.csproj; Write <folder>/messy-shop/requests.http; Write <folder>/messy-shop/README.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # ورکشاپ Clean Architecture برای جونیورها
> 
> ## از کجا شروع شد (۲۰۲۶-۱۲-۲۵)
> - «می‌خوام یه ورکشاپ دو روزه‌ی Clean Architecture برای جونیورهای میت‌آپ شهرمون بذارم.»
> - حدود ده ساله دات‌نت کار می‌کنم.
> - پارسال هم یکی گذاشتم و بازخوردش خوب بود، ولی این دفعه «یه چیز درست‌وحسابی‌تر» می‌خوام.
> 
> ## باز
> - از کجا شروع کنم؟
> - پارسال چی کم داشت که این دفعه باید درست‌وحسابی‌تر بشه؟
>   - نمره‌ی بازخورد ۴.۶ از ۵ بود، ولی شش هفته بعد تو گروه میت‌آپ پرسیدم کی تو کارش استفاده کرده: هیچ‌کس.
> - چرا هیچ‌کس استفاده نکرد؟ هنوز نمی‌دونم.
> - محور ورکشاپ: خود Clean Architecture، یا کاری که جونیور تو کد موجودش از پسش برمیاد؟ پیشنهادهای پایین رو فعلاً تو ذهنم نگه می‌دارم، تصمیم نگرفتم.
>   - تصمیم گرفتم: دومی، چون می‌خوام سر کار ازش استفاده کنن.
> - برنامه‌ی ساعت‌به‌ساعت دو روز رو می‌خوام؛ هنوز نوشته نشده و به همین محور بستگی داره.
>   - پیش‌نویس اولش تو گفتگو نوشته شد (۹ تا ۱۷، ساعت‌ها فرضی).
> - جای دیاگرام‌ها: دلم می‌خواد صبح روز اول یه دید کلی بدم که بدونن کجا می‌رن. دیاگرام‌های پارسال رو خیلی دوست داشتم، بهترین قسمت کار بود.
>   - صبح روز اول با یه دیاگرام رو می‌تونم قبول کنم؛ این‌که شروع کنن کد رو شبیه عکس کنن رو پارسال هم یه کم دیدم.
> - پروژه‌ی شلوغ چقدر باید شلوغ باشه که واقعی به نظر بیاد ولی جونیور نیم ساعت اول توش گم نشه؟ کل ورکشاپ بهش بنده.
>   - کپی قانون تخفیف تو فاکتور رو خیلی دوست داشتم.
>   - معیار «ده دقیقه / نیم ساعت» رو با یه جونیور که تو آژانس کار می‌کنه چک می‌کنم، نه هم‌کار خودم. هنوز امتحان نشده.
>   - نسخه‌ی اول کد تو `messy-shop/` هست؛ هنوز build و اجرا نشده.
> 
> ## فکرهای همفکر هوش مصنوعی (هنوز قبول یا رد نشده)
> - شروع از دردی که معماری حلش می‌کنه، نه از لایه‌ها: اول یه پروژه‌ی شلوغ رو تغییر بدن، بعد سراغ معماری برن.
> - خطرش اینه که جونیور با یه قالب چهارپروژه‌ای بره خونه و همه‌جا کپیش کنه؛ «کی لازمش نداریم» هم باید جزو ورکشاپ باشه.
> - حدس: جونیور سر کار درباره‌ی معماری تصمیم نمی‌گیره، پس شروع از درد به‌تنهایی این رو حل نمی‌کنه.
> - پیشنهاد: محور ورکشاپ کاری باشه که جونیور بدون اجازه‌ی کسی تو کد موجود بکنه، مثل بیرون کشیدن یه قانون کسب‌وکار از کنترلر و تست نوشتن براش.
> - پیشنهاد برای دیاگرام‌ها: صبح روز اول فقط یه دیاگرام، حدود ۲۵ دقیقه؛ بقیه روز دوم، بعد از این‌که خودشون وابستگی‌های کدشون رو کشیدن.
> - پیشنهاد برای پروژه‌ی شلوغ: جای تغییر راحت پیدا بشه ولی تغییرش سخت باشه؛ یه مسیر شلوغ (ثبت سفارش)، بقیه ساده؛ حدود ۱۰ تا ۱۵ فایل (عدد حدسیه).
> - پیشنهاد: پروژه قبل از ورکشاپ با یه جونیور که ندیده‌تش امتحان بشه.
> - پیشنهاد: قبل از طراحی، با دو سه نفر از پارسالی‌ها خصوصی حرف زده بشه.

_Saved `messy-shop/README.md` (created):_

> # فروشگاه
> 
> یه API کوچیک برای ثبت سفارش و صدور فاکتور.
> 
> ## اجرا
> 
> ```
> dotnet run --project Shop
> ```
> 
> روی `http://localhost:5080` بالا میاد. نمونه‌ی درخواست‌ها تو `requests.http` هست.
> 
> ## تسک
> 
> قانون تخفیف عوض شده:
> 
> - تخفیف مشتری طلایی از ۱۰ درصد می‌شه ۱۵ درصد.
> - سقف کل تخفیف از ۱۵ درصد می‌شه ۲۵ درصد.
> 
> بقیه‌ی قانون همونه که بود. تغییرش بده و براش تست بنویس. هر جای کد رو که لازم دیدی می‌تونی عوض کنی.
> 
> برای ساختن پروژه‌ی تست:
> 
> ```
> dotnet new xunit -o Shop.Tests
> dotnet add Shop.Tests reference Shop
> dotnet test Shop.Tests
> ```

_Saved `messy-shop/Shop/Controllers/InvoicesController.cs` (created):_

> using Microsoft.AspNetCore.Mvc;
> using Microsoft.EntityFrameworkCore;
> 
> namespace Shop.Controllers;
> 
> [ApiController]
> [Route("invoices")]
> public class InvoicesController : ControllerBase
> {
>     private readonly ShopDb _db;
> 
>     public InvoicesController(ShopDb db)
>     {
>         _db = db;
>     }
> 
>     [HttpPost("{orderId:int}")]
>     public async Task<IActionResult> Issue(int orderId)
>     {
>         var order = await _db.Orders
>             .Include(o => o.Customer)
>             .Include(o => o.Lines)
>             .FirstOrDefaultAsync(o => o.Id == orderId);
> 
>         if (order == null)
>         {
>             return NotFound("Order not found.");
>         }
> 
>         var invoice = await _db.Invoices.FirstOrDefaultAsync(i => i.OrderId == orderId);
>         if (invoice == null)
>         {
>             var sum = order.Lines.Sum(l => l.UnitPrice * l.Quantity);
> 
>             decimal percent = 0;
>             if (order.Customer!.Tier == "Gold")
>                 percent += 10;
>             else if (order.Customer.Tier == "Silver")
>                 percent += 5;
> 
>             if (sum >= 5_000_000)
>                 percent += 5;
> 
>             if (order.CreatedAt.DayOfWeek == DayOfWeek.Thursday || order.CreatedAt.DayOfWeek == DayOfWeek.Friday)
>                 percent += 5;
> 
>             if (percent > 15)
>                 percent = 15;
> 
>             invoice = new Invoice
>             {
>                 OrderId = order.Id,
>                 IssuedAt = DateTime.Now,
>                 Amount = sum - sum * percent / 100 + order.ShippingFee
>             };
> 
>             _db.Invoices.Add(invoice);
>             await _db.SaveChangesAsync();
>         }
> 
>         return Ok(new { invoice.Id, invoice.OrderId, invoice.IssuedAt, invoice.Amount });
>     }
> }

_Saved `messy-shop/Shop/Controllers/OrdersController.cs` (created):_

> using System.Net.Mail;
> using Microsoft.AspNetCore.Mvc;
> 
> namespace Shop.Controllers;
> 
> [ApiController]
> [Route("orders")]
> public class OrdersController : ControllerBase
> {
>     private readonly ShopDb _db;
> 
>     public OrdersController(ShopDb db)
>     {
>         _db = db;
>     }
> 
>     [HttpPost]
>     public async Task<IActionResult> Create(CreateOrderRequest request)
>     {
>         if (request.Items == null || request.Items.Count == 0)
>         {
>             return BadRequest("Order has no items.");
>         }
> 
>         var customer = await _db.Customers.FindAsync(request.CustomerId);
>         if (customer == null)
>         {
>             return NotFound("Customer not found.");
>         }
> 
>         if (customer.IsBlocked)
>         {
>             return BadRequest("Customer is blocked.");
>         }
> 
>         var order = new Order
>         {
>             CustomerId = customer.Id,
>             CreatedAt = DateTime.Now,
>             Status = "New"
>         };
> 
>         decimal subtotal = 0;
>         var lowStockProducts = new List<Product>();
> 
>         foreach (var item in request.Items)
>         {
>             if (item.Quantity <= 0)
>             {
>                 return BadRequest("Quantity must be greater than zero.");
>             }
> 
>             var product = await _db.Products.FindAsync(item.ProductId);
>             if (product == null)
>             {
>                 return NotFound($"Product {item.ProductId} not found.");
>             }
> 
>             if (product.Stock < item.Quantity)
>             {
>                 return BadRequest($"Not enough stock for {product.Name}.");
>             }
> 
>             product.Stock -= item.Quantity;
>             if (product.Stock < 5 && !lowStockProducts.Contains(product))
>             {
>                 lowStockProducts.Add(product);
>             }
> 
>             subtotal += product.Price * item.Quantity;
> 
>             order.Lines.Add(new OrderLine
>             {
>                 ProductId = product.Id,
>                 ProductName = product.Name,
>                 UnitPrice = product.Price,
>                 Quantity = item.Quantity
>             });
>         }
> 
>         // discount
>         decimal discountPercent = 0;
>         if (customer.Tier == "Gold")
>         {
>             discountPercent += 10;
>         }
>         else if (customer.Tier == "Silver")
>         {
>             discountPercent += 5;
>         }
> 
>         if (subtotal >= 5_000_000)
>         {
>             discountPercent += 5;
>         }
> 
>         if (DateTime.Now.DayOfWeek == DayOfWeek.Thursday || DateTime.Now.DayOfWeek == DayOfWeek.Friday)
>         {
>             discountPercent += 5;
>         }
> 
>         if (discountPercent > 15)
>         {
>             discountPercent = 15;
>         }
> 
>         var discount = subtotal * discountPercent / 100;
> 
>         // shipping
>         decimal shippingFee = customer.City == "Tehran" ? 50_000 : 90_000;
>         if (subtotal - discount >= 10_000_000)
>         {
>             shippingFee = 0;
>         }
> 
>         order.ShippingFee = shippingFee;
>         order.Total = subtotal - discount + shippingFee;
> 
>         _db.Orders.Add(order);
>         await _db.SaveChangesAsync();
> 
>         // emails are written to the "mails" folder in development
>         var mailFolder = Path.Combine(Directory.GetCurrentDirectory(), "mails");
>         Directory.CreateDirectory(mailFolder);
> 
>         using var smtp = new SmtpClient();
>         smtp.DeliveryMethod = SmtpDeliveryMethod.SpecifiedPickupDirectory;
>         smtp.PickupDirectoryLocation = mailFolder;
> 
>         var body = $"Hi {customer.Name},\n\nYour order #{order.Id} is registered.\n\n";
>         foreach (var line in order.Lines)
>         {
>             body += $"- {line.ProductName} x {line.Quantity}: {line.UnitPrice * line.Quantity:N0}\n";
>         }
> 
>         if (discount > 0)
>         {
>             body += $"\nDiscount ({discountPercent}%): {discount:N0}";
>         }
> 
>         body += $"\nShipping: {shippingFee:N0}\nTotal: {order.Total:N0}\n";
> 
>         await smtp.SendMailAsync("[e-mail removed]", customer.Email, $"Order #{order.Id}", body);
> 
>         foreach (var product in lowStockProducts)
>         {
>             await smtp.SendMailAsync(
>                 "[e-mail removed]",
>                 "[e-mail removed]",
>                 $"Low stock: {product.Name}",
>                 $"Only {product.Stock} left.");
>         }
> 
>         return Ok(new
>         {
>             order.Id,
>             Subtotal = subtotal,
>             DiscountPercent = discountPercent,
>             Discount = discount,
>             order.ShippingFee,
>             order.Total
>         });
>     }
> }

_Saved `messy-shop/Shop/Models.cs` (created):_

> namespace Shop;
> 
> public class Customer
> {
>     public int Id { get; set; }
>     public string Name { get; set; } = "";
>     public string Email { get; set; } = "";
>     public string City { get; set; } = "";
>     public string Tier { get; set; } = "Regular";
>     public bool IsBlocked { get; set; }
> }
> 
> public class Product
> {
>     public int Id { get; set; }
>     public string Name { get; set; } = "";
>     public decimal Price { get; set; }
>     public int Stock { get; set; }
> }
> 
> public class Order
> {
>     public int Id { get; set; }
>     public int CustomerId { get; set; }
>     public Customer? Customer { get; set; }
>     public DateTime CreatedAt { get; set; }
>     public string Status { get; set; } = "";
>     public decimal ShippingFee { get; set; }
>     public decimal Total { get; set; }
>     public List<OrderLine> Lines { get; set; } = new();
> }
> 
> public class OrderLine
> {
>     public int Id { get; set; }
>     public int OrderId { get; set; }
>     public int ProductId { get; set; }
>     public string ProductName { get; set; } = "";
>     public decimal UnitPrice { get; set; }
>     public int Quantity { get; set; }
> }
> 
> public class Invoice
> {
>     public int Id { get; set; }
>     public int OrderId { get; set; }
>     public DateTime IssuedAt { get; set; }
>     public decimal Amount { get; set; }
> }
> 
> public class CreateOrderRequest
> {
>     public int CustomerId { get; set; }
>     public List<CreateOrderItem> Items { get; set; } = new();
> }
> 
> public class CreateOrderItem
> {
>     public int ProductId { get; set; }
>     public int Quantity { get; set; }
> }

_Saved `messy-shop/Shop/Program.cs` (created):_

> using Microsoft.EntityFrameworkCore;
> using Shop;
> 
> var builder = WebApplication.CreateBuilder(args);
> 
> builder.Services.AddControllers();
> builder.Services.AddDbContext<ShopDb>(options => options.UseSqlite("Data Source=shop.db"));
> 
> var app = builder.Build();
> 
> using (var scope = app.Services.CreateScope())
> {
>     var db = scope.ServiceProvider.GetRequiredService<ShopDb>();
>     db.Database.EnsureCreated();
> 
>     if (!db.Customers.Any())
>     {
>         db.Customers.AddRange(
>             new Customer { Id = 1, Name = "Sara", Email = "[e-mail removed]", City = "Tehran", Tier = "Gold" },
>             new Customer { Id = 2, Name = "Reza", Email = "[e-mail removed]", City = "Shiraz", Tier = "Silver" },
>             new Customer { Id = 3, Name = "Mina", Email = "[e-mail removed]", City = "Tabriz", Tier = "Regular" });
> 
>         db.Products.AddRange(
>             new Product { Id = 1, Name = "Keyboard", Price = 1_800_000, Stock = 100 },
>             new Product { Id = 2, Name = "Mouse", Price = 650_000, Stock = 100 },
>             new Product { Id = 3, Name = "Monitor", Price = 9_500_000, Stock = 20 });
> 
>         db.SaveChanges();
>     }
> }
> 
> app.MapControllers();
> app.Run("http://localhost:5080");

_Saved `messy-shop/Shop/Shop.csproj` (created):_

> <Project Sdk="Microsoft.NET.Sdk.Web">
> 
>   <PropertyGroup>
>     <TargetFramework>net10.0</TargetFramework>
>     <Nullable>enable</Nullable>
>     <ImplicitUsings>enable</ImplicitUsings>
>   </PropertyGroup>
> 
>   <ItemGroup>
>     <PackageReference Include="Microsoft.EntityFrameworkCore.Sqlite" Version="10.0.0" />
>   </ItemGroup>
> 
> </Project>

_Saved `messy-shop/Shop/ShopDb.cs` (created):_

> using Microsoft.EntityFrameworkCore;
> 
> namespace Shop;
> 
> public class ShopDb : DbContext
> {
>     public ShopDb(DbContextOptions<ShopDb> options) : base(options)
>     {
>     }
> 
>     public DbSet<Customer> Customers => Set<Customer>();
>     public DbSet<Product> Products => Set<Product>();
>     public DbSet<Order> Orders => Set<Order>();
>     public DbSet<Invoice> Invoices => Set<Invoice>();
> }

_Saved `messy-shop/requests.http` (created):_

> ### ثبت سفارش برای مشتری طلایی
> POST http://localhost:5080/orders
> Content-Type: application/json
> 
> {
>   "customerId": 1,
>   "items": [
>     { "productId": 1, "quantity": 1 },
>     { "productId": 2, "quantity": 1 }
>   ]
> }
> 
> ### صدور فاکتور (عدد آخر، شماره‌ی سفارشه)
> POST http://localhost:5080/invoices/1
