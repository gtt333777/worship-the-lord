// star.js
// List of Tamil song names marked as favorites

/*
window.star = [
  "அப்பா உம் பாதம் அமர்ந்துவிட்டேன் Appaa um paatham amarnthuvittaen",
  "அழகாய் திரள் திரளாய் Azhakaay thiral thiralaay",
  "உமதுமுகம் நோக்கி Umathu mugam nokki",
  "காக்கும் தெய்வம் இயேசு இருக்க Kakkum deivam yesu iruka"
];
*/

// star.js
//Here you define your song categories using the prefix symbols directly:
// ---------------------------------------
// Levels:
// *** → Green bold (highest)
// **  → Orange bold
// *   → Black bold
// #   → Grey bold
// ---------------------------------------

window.star = [
  "** அக்கினி மூண்டது அனல் கொண்டது Akkini Moondathu",
  "** அந்திய கால அபிஷேகம் Anthyakala Abhishekam",
  "** அப்பா உம் சமூகத்திலே Appaa um samoogathilae",
  "* அப்பா உம் பாதம் அமர்ந்துவிட்டேன் Appaa um paatham amarnthuvittaen",
  "*** அழகாய் திரள் திரளாய் Azhakaay thiral thiralaay",
  "*** அன்பு கூறுவேன் இன்னும் அதிகமாய் Anbu Kuruven Innum",
  "** ஆச்சரியமானவரே Aachariyamanavare",
  "* ஆட்டுக்குட்டி இரத்தத்த கையில் Aattukkutti Rathathai Kaiyil",
  "** ஆத்துமாவே நன்றி சொல்லு Aathumave Nandri Sollu",
  "** ஆராதனை நாயகன் நீரே Aaradhanai Nayagan Neere",
  "** ஆவியானவரே ஆவியானவரே பரிசுத்த Aaviyanavare Aaviyanavare",
  "# இம்மானுவேல் இம்மானுவேல் Immaanuvael Immaanuvael",
  "** இயேசப்பா உங்க நாமத்தில் Yesappa Unga Namathil",
  "** இயேசுவைப் போல் அழகுள்ளோர் Yesuvai Pol Azhagullore",
  "** இரத்தத்தினாலே கழுவப்பட்டேன் Rathathinale Kazhuvappatten",
  "*** இன்ப இயேசு ராஜாவை நான் Inba Yesu Raja Vai Naan",
  "** உந்தன் ஆவி எந்தன் உள்ளம் unthan Aavi Enthan Ullam",
  "** உந்தன் நாமம் மகிமை பெற Unthan naamam magimai pera",
  "*** உமதுமுகம் நோக்கி Umathu mugam nokki",
  "** உம் நாமம் பாடணுமே Um Naamam Paadanume",
  "*** உம்முன்னே எனக்கு நிறைவான Ummunnae enakku niraivaana",
  "*** உம்மை நம்பும் நான் Ummai nambum naan",
  "** உம்மை புகழ்ந்து பாடுவது நல்லது Ummai pukalnthu paaduvathu",
  "* உம்மை போல மாறனுமே Ummai Pola Maaranumae",
  "* உம்மையல்லாமல் எனக்கு யாருண்டு Ummaiyallaamal enakku yaarunndu",
  "* உலர்ந்த எலும்புகள் Ularntha Elumbugal",
  "** உன்னத தேவனே Unnatha Devane",
  "* உன்னதத்தின் ஆவியை Unnathaththin aaviyai",
  "* உன்னதமானவரின் உயர் மறைவில் Unnathamanavarin Uyar",
  "# உன்னதரே என் நேசரே Unnathare en nesarae",
  "** உன்னை அதிசயம் காணச் Unnai athisayam kaanach",
  "*** எக்காள சத்தம் வானில் தொனித்திடவே Ekkala Satham Vaanil",
  "*** எந்தன் இயேசு கைவிடமாட்டார் Enthan Yesu Kaivida Matar",
  "** எந்தன் இயேசு வல்லவர் Enthan Yesu vallavar",
  "** எப்படி நான் பாடுவேன் Eppadi naan paaduvaen",
  "** எல்லாம் இயேசுவே எனக்கெல்லா மேசுவே Yellam Yesuve Enakkellam",
  "** எல்ஷடாய் எந்தன் துணை Elshaddai Enthan Thunai",
  "** எல்ஷடாய் எந்தன் துணை நீரே Elshaddai Enthan Thunai Neere",
  "** எனது மணவாளனே Enathu Manavalane",
  "** என் உதடு உம்மை துதிக்கும் Yen Uthadu Ummai Thuthikkum",
  "* என் மீட்பர் உயிரோடிருக்கையிலே En Meetpar Uyirodirukkaiyile",
  "** என் வாழ்க்கையெல்லாம் உம் En vaalkkaiyellaam um",
  "** என் ஹக்கோர் En Hakkore",
  "* என்றும் ஆனந்தம் Endrum Anandham",
  "** ஐயா உம் திரு நாமம் Aiyaa um thirunaamam",
  "*** ஒரு நாளும் என்னை மறவா Oru naalum ennai marava",
  "* கர்த்தரை தேடின நாட்களெல்லாம் Kartharai Thedina",
  "*** காக்கும் தெய்வம் இயேசு இருக்க Kakkum deivam yesu iruka",
  "** கூடுமே எல்லாம் கூடுமே Koodume Ellam Koodume",
  "** சிங்கக் குட்டிகள் Singa Kuttigal",
  "*** சிலுவையில் நிழலில் அனுதினம் அடியான் Siluvaiyin Nizhalil",
  "* தளர்ந்து போன கைகளை திடப்படுத்துங்கள் Thalarnthu pona kaikalai",
  "* தனிமையின் பாதையில் Thanimaiyin Paathaiyil",
  "** திராட்சைச் செடியே Thiratchai Chediyae",
  "** திருப்பாதம் நம்பி வந்தேன் Thirupatham nambi vanthen",
  "** துதிக்கும் கனத்திற்கும் பாத்திரரே Thuthikum Kanathirkum Pathirarae",
  "*** தேவனுக்கே மகிமை Devanuke Magimai",
  "** தேவா என்னை ஆசீர்வதியும் Deva ennai aasirvathiyum",
  "*** நன்றி பலி, நன்றி பலி Nandri bali nandri bali",
  "* நன்றியால் பாடிடுவோம் Nandriyal padiduvom",
  "** நான் பாடும் போது என் உதடு Naan Padumbothu",
  "** நீர் திறந்தால் அடைப்பவன் இல்லை Neer thiranthal",
  "** பரம அழைப்பின் பந்தய Parama Alaipin Pandhaya",
  "** பாடுவேன் மகிழ்வேன் கொண்டாடுவேன் Paaduven Magizhven",
  "*** மகிழ்வோம் மகிழ்வோம் Magizhvom Magizhvom",
  "*** மறவாமல் நினைத்தீரையா Maravaamal Ninaitheeraiya",
  "*  மாறவே ஆசைப்படுகிறேன் Marave asaipadugiren",
  "** மாறிடா எம் மா நேசரே Maaridaa em maa naesarae",
  "** முழு இதயத்தோடு உம்மை துதிப்பேன் Muzhu Idhayathodu",
  "* யோசனையில் பெரியவரே Yosanaiyil Periyavare",
  "* ராஜா உம் மாளிகையில் Raja um maligaiyil",
  "* வாதை உந்தன் கூடாரத்தை Vaathai unthan koodaaraththai",
  "*** விண்ணக மேகம் இறங்கணும் Vinnaga megam iranganum",
  "* விண்ணப்பத்தைக் கேட்பவரே Vinnapathai ketpavare",
  "* விண்ணிலும் மண்ணிலும் உம்மைத்தவிர Vinnilum Mannilum",
  "* வேடரின் கண்ணிக்கு Vedarin kanniku",
  "* ஜெபம் கேட்டீரையா ஜெயம் Jebam Keteeraiya Jeyam",
  "* విన్నపాలు విను దైవమా Vinnapalu vinu Daivamaa",
  "* రాజా నీ భవనములో Raajaa Nee Bhavanamulo",
  "** స్తోత్రబలి స్తోత్రబలి – మంచిదేవా నీకేనయ్యా Sthothrabali Sthothrabali",

];



