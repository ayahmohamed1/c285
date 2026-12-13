export interface GiftData {
  receiverName: string;
  envelopeImage: string;
  birthdayImage: string;
  birthdayTitle: string;
  birthdayText: string;
  birthdayWishesTitle: string;
  birthdayWishesMessage: string;
  musicCoverImage: string;
  musicUrl: string;
  songTitle: string;
}

const ahmedGift: GiftData = {
  receiverName: "Ahmed",
  envelopeImage: "/images/envelope-placeholder.png",
  birthdayImage: "/images/kid-placeholder.jpg",
  birthdayTitle: "To my favorite person,",
  birthdayText:
    ` أنا ما أقول بسنينك تهنى 
أنا أقول السنين أنت هناها 

تباشر بك لياليها وتسعد
تحمد الله على خيرًا عطاها`,
  birthdayWishesTitle: "",
  birthdayWishesMessage:
    `يوم غالي يساوي من زماني عمر يوم ميلادك الغالي وعيدك سعيد 🤍 
كل عام وأنت بخير يا أغلى البشر ، يا لذة وحنية كل أيامي أحبك،، ومهما أنقال بالمحبه أشوفه قليل بحق حبي لك ومشاعري لك ياحظ عمري وأيامي بوجودك بحياتي، عسى هالسنه تكون بداية لكل شيء حلو تتمناه وعسى أيامك ماتعرف إلا الفرح والسعاده وعسى هالسنه تكون مليانه بالأشياء اللي تحبها وتسعدك وتكون سنه مليانه لحظات حلوه وأحلى من اللي عشتها و الله يكتب لك الخير وين ماكنت هاليوم مميز بالنسبه لي وما أبي أقدم شيء بسيط وعادي أبي أعبر بكل مشاعري وكل أحساس لي معاك ولو أنه مهما تكلمت وعبرت اللي بقلبي أكثر وأكبر من أنه ينقال وينشرح أحب وقتي معاك وكل لحظه وثانيه معاك مختلفه وماتشبه أيّ شعور، شعور ما أحسه إلا معاك ووياك وكل شعور بسيط منك يسعدني يوم كامل وجودك بحياتي ياحياتي غيرتها خلت كل شيء فيها أستثنائي تفاصيل أيامنا وسوالفنا وضحكاتنا حتى الأيام العاديه وأنا معاك لها معنى ثاني وغير شعور السعاده وأني أكون ب أقصى مراحل السعاده شيء ماوصلت له وحسيت فيه إلا وأنت وياي وقريب مني مشاعر واجد ماحسيت فيها إلا بقربك حولي شعور الطمأنينه اللي يجي منك و يريحني عن كل شيء مضايقني ومأذيني وينسيني كل مشاعر مو حلوه تتبدل بأول ثانيه معاك من أجمل الأشياء اللي صارت لي بهالعمر، هو أنت محد ينافسك بالمحبه والغلا شكرًا لأن كنت أنت، ولأنك من أجمل تفاصيل العمر وعلى كل شيء يمكن ما أنتبهت أنك سويته بس يعني لي واجد، يمكن ما أقدر أوصف لك شكثر أنا أقدر وجودك بس يكفيني أنك تعرف إن معرفتك من الأشياء اللي أنا محظوظه فيها واجد
أحبك يا أحن شخص بدنيتي ويا النادر بحياتي وليت هالأحبك تكفي 
الحمدلله عليك مليون مره 🤍`,
  musicCoverImage: "/images/song-cover.jpg",
  musicUrl: "/music/our-song.mp3",
  songTitle: "Our Special Track",
};

const giftData: Record<string, GiftData> = {
  ahmed: ahmedGift,
  amir: ahmedGift,
  aya: ahmedGift,
};

export default giftData;