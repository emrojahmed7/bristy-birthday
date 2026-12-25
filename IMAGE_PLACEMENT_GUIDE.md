# Bristy Birthday Experience — Image Placement & Review Guide

এই build-এ মূল HTML/CSS/JavaScript structure অপরিবর্তিত রাখা হয়েছে। শুধু বিদ্যমান image path-গুলোতে তোমার `Bristy_photo.zip` থেকে বেছে নেওয়া আসল ছবিগুলো বসানো হয়েছে এবং portrait ছবির জন্য Memories-এর কিছু card layout `tall` করা হয়েছে, যাতে মুখ/বিষয়বস্তু অতিরিক্ত crop না হয়।

## গুরুত্বপূর্ণ: Face preservation
- কোনো AI face generation, face swap, beauty filter, skin retouch, বা facial feature পরিবর্তন করা হয়নি।
- `assets/images/`-এর ১৪টি ছবি web-এর জন্য optimize করা হয়েছে: সর্বোচ্চ ১৬০০px (long side), JPEG quality ৮২। ছবির রং, মুখ ও composition অপরিবর্তিত; শুধু আকার ছোট করা হয়েছে।
- Camera-র EXIF orientation আগে প্রয়োগ করা হয়েছে, তারপর metadata সরানো হয়েছে। এতে ছবি কাত হয় না, আর ছবির location (GPS) বা camera তথ্য আর থাকে না।
- `wishes-photo.png` এখন `wishes-photo.jpg` (ছোট আকারের জন্য), আর `js/data.js`-এ path সেই অনুযায়ী বদলানো হয়েছে।
- CSS-এর `object-fit: cover` কেবল display-এর সময় frame অনুযায়ী crop করে। মূল image file অক্ষত থাকে।
- মুখের অবস্থান বদলানো, মুখ reconstruct করা, বা AI দিয়ে upscale করার দরকার নেই। Low-resolution ছবির ক্ষেত্রে original resolution বজায় রাখাই নিরাপদ।

## Final image placement

| Website location | Final website filename | তোমার ZIP-এর original full filename | Original size | Website frame / recommended display |
|---|---|---|---:|---|
| Home → Hero portrait | `friend-hero.jpg` | `FB_IMG_1798173008665.jpg` | 1536 × 2048 | 4:5; 440 × 550 px desktop, বড় screen-এ সর্বোচ্চ 470 × 588 px; source 1200 × 1500 px বা বেশি ভালো |
| Memories → 01 Where It All Began | `memory-01.jpg` | `IMG_20260920_143356.jpg` | 3648 × 2736 | Feature 16:10; আনুমানিক 720 × 450 px display; source 1600 × 1000 px বা বেশি |
| Memories → 02 The Little Things We Share | `memory-02.jpg` | `FB_IMG_1798123623924.jpg` | 1512 × 2016 | Tall 4:4.4; আনুমানিক 460 × 506 px; source 1000 × 1100 px বা বেশি |
| Memories → 03 Conversations That Brought Us Closer | `memory-03.jpg` | `IMG_20260920_143053.jpg` | 2736 × 3648 | Tall 4:4.4; আনুমানিক 460 × 506 px; source 1000 × 1100 px বা বেশি |
| Memories → 04 The Paksey Trip We Laughed Through | `memory-04.jpg` | `IMG-20261126-WA1041.jpg` | 3024 × 4032 | Tall 4:4.4; আনুমানিক 460 × 506 px; source 1000 × 1100 px বা বেশি |
| Memories → 05 An Ordinary Day Worth Remembering | `memory-05.jpg` | `IMG-20261126-WA0751.jpg` | 3024 × 4032 | Tall 4:4.4; আনুমানিক 460 × 506 px; source 1000 × 1100 px বা বেশি |
| Memories → 06 Your Smile and a Little Handmade Surprise | `memory-06.jpg` | `Screenshot_2026_1225_103454.jpg` | 706 × 618 | Editorial 4:3; আনুমানিক 560 × 420 px; source 706 × 530 px-এর বেশি হলে ভালো, তবে original-ই রাখা হয়েছে |
| Memories → 07 The Friend Who Helps Me Grow | `memory-07.jpg` | `PXL_20260913_104142151.jpg` | 3072 × 4080 | Tall 4:4.4; আনুমানিক 460 × 506 px; source 1000 × 1100 px বা বেশি |
| Memories → 08 The Sugarcane Adventure | `memory-08.jpg` | `IMG-20261126-WA0702.jpg` | 3024 × 4032 | Tall 4:4.4; আনুমানিক 460 × 506 px; source 1000 × 1100 px বা বেশি |
| Memories → 09 A Birthday Surprise Before the Birthday | `memory-09.jpg` | `IMG_20261221_190801.jpg` | 2736 × 3648 | Tall 4:4.4; আনুমানিক 460 × 506 px; source 1000 × 1100 px বা বেশি |
| Memories → 10 A Friendship I Hope Lasts Forever | `memory-10.jpg` | `image.jpg` | 3441 × 2391 | Feature 16:10; আনুমানিক 720 × 450 px; source 1600 × 1000 px বা বেশি |
| Reasons → top banner | `reasons-photo.jpg` | `FB_IMG_1798174454960.jpg` | 2048 × 1150 | 4:3; আনুমানিক 460 × 345 px; source 1200 × 900 px বা বেশি |
| Wishes → circular letter keepsake | `wishes-photo.png` | `file_00000000ef188211bbc0cc217fc1bd4d.png` | 1254 × 1254 | 1:1; 66 × 66 px desktop / 56 × 56 px mobile; source 500 × 500 px যথেষ্ট |
| Surprise → intro portrait | `surprise-photo.jpg` | `IMG_20261221_185307.jpg` | 2736 × 3648 | 1:1 circular; 172 × 172 px desktop / 138 × 138 px mobile; source 700 × 700 px বা বেশি |

> Display pixel মাপগুলো আনুমানিক layout target; viewport ও grid width অনুযায়ী card-এর প্রকৃত CSS pixel সামান্য পরিবর্তিত হবে। Source image resize করার প্রয়োজন নেই।

## কেন এই নির্বাচন

- **Home Hero:** সমুদ্রের ধারে portrait-টি শান্ত, elegant এবং cinematic। কালো-সোনালি design-এর সঙ্গে soft natural light ভালো balance তৈরি করে।
- **Memory 01:** বিশ্ববিদ্যালয়ের group selfie friendship-এর শুরু/ক্যাম্পাস অধ্যায়ের জন্য সবচেয়ে প্রাসঙ্গিক group image।
- **Memory 02:** leafy garden-এ red outfit-এর portraitটি personal, candid এবং scrapbook card-এ মানানসই।
- **Memory 03:** campus ও ID lanyard-এর ছবি university/study conversation-এর সঙ্গে সবচেয়ে ভালো মেলে।
- **Memory 04:** railway track-সহ portraitটি Paksey/train journey-এর গল্পের সবচেয়ে কাছের visual match।
- **Memory 05:** campus building-এর সামনে তোলা ছবিটি ordinary university day-এর সঙ্গে মানায়।
- **Memory 06:** pink outfit-এ হাসিমুখের ছবিটি smile-কেন্দ্রিক অংশে ভালো যায়। তবে ছবিটি screenshot এবং এই archive-এর মধ্যে কম resolution-এর একটি; original resolution-এর বেশি বড় করে export কোরো না।
- **Memory 07:** campus walkway-তে হাঁটার ছবিটি growth, encouragement ও এগিয়ে যাওয়ার ভাবের সঙ্গে যায়।
- **Memory 08:** green lawn-এ বসা ছবিটি relaxed outdoor outing-এর জন্য ব্যবহার করা হয়েছে। Archive-এ sugarcane হাতে/খাওয়ার কোনো স্পষ্ট ছবি পাওয়া যায়নি—তাই এটি exact documentary match নয়, শুধু সবচেয়ে কাছের outdoor memory visual।
- **Memory 09:** bouquet হাতে indoor portraitটি early birthday celebration ও roses-এর গল্পের সবচেয়ে সরাসরি match।
- **Memory 10:** একসঙ্গে তোলা indoor photographটি friendship-এর closing memory হিসেবে সবচেয়ে উপযুক্ত।
- **Reasons:** sunset silhouette ছবির golden light black-and-gold theme-এর সঙ্গে সুন্দরভাবে মেলে এবং text/card interaction-এর সঙ্গে প্রতিযোগিতা করে না।
- **Wishes:** square portraitটি খুব ছোট circular keepsake, তাই ছোট জায়গায় face crop পরিষ্কার থাকে।
- **Surprise:** warm indoor bouquet portraitটি finale-এর celebratory mood তৈরি করে।

## AI edit / manual edit করলে কী করবে

1. **Face lock:** “Keep the original person's face, facial proportions, expression, skin texture and identity exactly unchanged. No face regeneration, beautification, retouching, or face swap.”
2. **শুধু crop/extend:** দরকার হলে background extend বা crop করা যাবে; subject-এর মুখ/চুল/শরীর redraw করা যাবে না।
3. **Hero:** 4:5 portrait crop, subject-এর মাথার ওপর সামান্য breathing room, face center-এর কাছাকাছি।
4. **Memory feature:** 16:10 landscape crop; group-এর কারও মাথা বা মুখ যেন frame-এর বাইরে না যায়।
5. **Memory tall:** 4:4.4 vertical crop; মাথা ও গুরুত্বপূর্ণ পোশাক/প্রপস অক্ষত রাখবে।
6. **Reasons:** 4:3 crop; sunset silhouette ও sun দুটোই frame-এর মধ্যে রাখবে।
7. **Wishes:** 1:1 square crop; মুখ center-এর কাছাকাছি।
8. **Surprise:** 1:1 square crop; মুখ এবং bouquet—দুটোই যতটা সম্ভব visible রাখবে।
9. AI editor-এ “change face”, “enhance face”, “beautify”, “portrait retouch” বা “make a new version” জাতীয় option ব্যবহার কোরো না।

## Archive review — যেসব ছবি final site-এ ব্যবহার করা হয়নি

এগুলো বাদ দেওয়ার কারণ ছবিগুলো খারাপ নয়; বরং selected layout-এ একই দৃশ্যের পুনরাবৃত্তি, মুখ আংশিক ঢাকা, low relevance, অথবা কম resolution-এর কারণে অন্য ছবি বেশি ভালো fit হয়েছে।

- `FB_IMG_1798172958691.jpg` — ভালো garden portrait; selected hero/memory ছবিগুলোর সঙ্গে visual repetition এড়াতে বাদ।
- `FB_IMG_1798173013767.jpg` — beach-এর দূরের full-body composition; hero-তে মুখ খুব ছোট হয়ে যেত।
- `FB_IMG_1798174392466.jpg` — face আংশিক ঢাকা, তাই primary portrait হিসেবে নয়।
- `file_00000000ef188211bbc0cc217fc1bd4d (1).png` — `file_00000000ef188211bbc0cc217fc1bd4d.png`-এর duplicate; একটি copy-ই ব্যবহার করা হয়েছে।
- `IMG-20261126-WA0122.jpg` — দুজনের portrait, কিন্তু selected friendship image-এর তুলনায় composition কম balanced।
- `IMG-20261126-WA0652.jpg` — সুন্দর outdoor pose; reasons banner-এর sunset image-এর তুলনায় text area-র সঙ্গে কম harmonious।
- `IMG-20261126-WA0763.jpg` — WA0751-এর কাছাকাছি একই outfit/location-এর আরেকটি pose; duplicate visual এড়ানো হয়েছে।
- `IMG_20260912_121734.jpg` — event/banner background prominent; memory card-এর জন্য কম suitable।
- `IMG_20260914_215654.jpg` — night portrait তুলনামূলক dark; primary memory image হিসেবে কম পরিষ্কার।
- `IMG_20261221_173321.jpg`, `IMG_20261221_174545.jpg`, `IMG_20261221_175040.jpg` — birthday bouquet set-এর অতিরিক্ত pose; final-এ বেশি পরিষ্কার/ভালো crop-যোগ্য pose রাখা হয়েছে।
- `Screenshot 2026-12-24 100355.png` — childhood/baby photograph; বর্তমান friendship timeline-এর সঙ্গে আলাদা context, তাই ব্যবহার করা হয়নি।
- `Screenshot_2026_1225_105722.jpg` — usable portrait, তবে selected images-এর তুলনায় কম resolution/less suitable framing।

## একটি বিষয় তোমার confirmation-এর জন্য
Memory 08-এর text-এ sugarcane outing-এর কথা আছে, কিন্তু archive-এ sugarcane-এর স্পষ্ট ছবি নেই। আপাতত green lawn portrait ব্যবহার করা হয়েছে। পরে sugarcane outing-এর আসল ছবি পেলে `memory-08.jpg` replace করলেই হবে—কোনো code change লাগবে না।

## Local preview
`index.html` Live Server দিয়ে চালাও। পাঁচটি page-ই খুলে দেখে নাও:
- `#home`
- `#memories`
- `#reasons`
- `#wishes`
- `#surprise`

Mobile-এও দেখে নেবে—বিশেষ করে Memories card এবং Surprise-এর circular portrait।
