// Built-in word list.
// One word per line:  english | hebrew translations (separated by /) | level 1-6 | related English words (comma separated)
// Levels: 1=A1, 2=A2, 3=B1, 4=B2, 5=C1, 6=C2
// To add more words later, just add lines here (or use "My words" inside the app).
export const RAW_WORDS = `
dog|כלב|1|cat,pet,puppy
cat|חתול|1|dog,kitten,pet
house|בית|1|home,building,room
water|מים|1|drink,river,sea
book|ספר|1|read,page,library
apple|תפוח|1|fruit,banana,orange
red|אדום|1|color,blue,green
big|גדול|1|large,huge,small
small|קטן|1|little,tiny,big
happy|שמח|1|glad,smile,sad
sad|עצוב|1|unhappy,cry,happy
eat|לאכול|1|food,drink,meal
drink|לשתות|1|water,eat,cup
run|לרוץ|1|walk,fast,race
sleep|לישון/שינה|1|bed,night,tired
car|מכונית/רכב|1|drive,bus,road
sun|שמש|1|sky,hot,moon
moon|ירח|1|night,star,sun
tree|עץ|1|leaf,forest,plant
door|דלת|1|window,open,room
window|חלון|1|glass,door,open
friend|חבר/חברה|1|buddy,pal,family
family|משפחה|1|parents,mother,home
mother|אמא/אם|1|father,parent,family
father|אבא/אב|1|mother,parent,dad
child|ילד/ילדה|1|kid,baby,boy
school|בית ספר|1|teacher,class,student
teacher|מורה|1|school,student,lesson
day|יום|1|night,week,morning
night|לילה|1|dark,moon,day
hot|חם|1|warm,sun,cold
cold|קר|1|cool,winter,hot
new|חדש|1|fresh,modern,old
old|ישן/זקן|1|ancient,aged,new
good|טוב|1|nice,great,bad
bad|רע|1|poor,awful,good
city|עיר|1|town,village,street
street|רחוב|1|road,city,house
table|שולחן|1|chair,desk,kitchen
chair|כיסא|1|seat,table,sit
bread|לחם|1|butter,bakery,food
milk|חלב|1|cow,cheese,drink
money|כסף|1|cash,pay,bank
work|לעבוד/עבודה|1|job,office,worker
play|לשחק|1|game,fun,toy
write|לכתוב|1|pen,letter,read
read|לקרוא|1|book,write,text
open|לפתוח/פתוח|1|close,door,start
bird|ציפור|1|fly,wing,nest
fish|דג|1|sea,swim,water
flower|פרח|1|garden,rose,plant
rain|גשם|1|cloud,wet,umbrella
help|לעזור/עזרה|1|assist,support,aid
kitchen|מטבח|2|cook,oven,room
breakfast|ארוחת בוקר|2|morning,meal,lunch
dinner|ארוחת ערב|2|supper,meal,evening
weather|מזג אוויר|2|rain,sun,forecast
travel|לנסוע/לטייל|2|trip,journey,tour
airport|שדה תעופה|2|plane,flight,terminal
ticket|כרטיס|2|pass,train,concert
hospital|בית חולים|2|doctor,nurse,sick
doctor|רופא|2|nurse,hospital,medicine
healthy|בריא|2|fit,well,strong
tired|עייף|2|sleepy,exhausted,rest
hungry|רעב|2|starving,eat,food
angry|כועס|2|mad,upset,furious
afraid|מפחד/פוחד|2|scared,fear,frightened
beautiful|יפה|2|pretty,lovely,attractive
ugly|מכוער|2|unattractive,plain,beautiful
expensive|יקר|2|costly,price,cheap
cheap|זול|2|inexpensive,price,expensive
busy|עסוק|2|occupied,working,free
empty|ריק|2|vacant,hollow,full
full|מלא|2|filled,complete,empty
quiet|שקט|2|silent,calm,noisy
loud|רועש/חזק|2|noisy,sound,quiet
easy|קל|2|simple,effortless,hard
difficult|קשה|2|hard,tough,easy
remember|לזכור|2|recall,memory,forget
forget|לשכוח|2|lose,memory,remember
understand|להבין|2|know,grasp,learn
answer|תשובה/לענות|2|reply,response,question
question|שאלה|2|ask,query,answer
choose|לבחור|2|pick,select,choice
buy|לקנות|2|purchase,shop,sell
sell|למכור|2|trade,shop,buy
borrow|לשאול/ללוות|2|lend,loan,return
build|לבנות|2|construct,make,building
clean|נקי/לנקות|2|wash,tidy,dirty
dirty|מלוכלך|2|filthy,messy,clean
wait|לחכות|2|stay,pause,patience
visit|לבקר/ביקור|2|guest,trip,see
invite|להזמין|2|invitation,guest,party
neighbor|שכן|2|nearby,street,friend
island|אי|2|sea,beach,ocean
mountain|הר|2|hill,peak,climb
river|נהר|2|stream,water,bank
forest|יער|2|woods,trees,jungle
village|כפר|2|town,rural,farm
library|ספרייה|2|books,read,borrow
dream|חלום/לחלום|2|sleep,wish,night
gift|מתנה|2|present,birthday,give
holiday|חג/חופשה|2|vacation,festival,break
price|מחיר|2|cost,pay,value
shirt|חולצה|2|clothes,pants,button
shoes|נעליים|2|boots,feet,socks
umbrella|מטרייה|2|rain,shade,wet
key|מפתח|2|lock,door,open
pocket|כיס|2|pants,coat,wallet
wallet|ארנק|2|money,purse,cards
bridge|גשר|2|river,cross,road
noise|רעש|2|sound,loud,quiet
enough|מספיק|2|sufficient,plenty,more
already|כבר|2|before,yet,now
always|תמיד|2|forever,never,usually
never|אף פעם/לעולם לא|2|always,ever,no
together|ביחד/יחד|2|with,group,alone
alone|לבד|2|lonely,single,together
achieve|להשיג|3|accomplish,reach,goal
advice|עצה|3|tip,suggestion,guidance
agree|להסכים|3|accept,consent,disagree
allow|להרשות/לאפשר|3|permit,let,forbid
argue|להתווכח|3|dispute,fight,debate
attempt|ניסיון/לנסות|3|try,effort,trial
avoid|להימנע|3|escape,dodge,evade
behave|להתנהג|3|act,manners,conduct
believe|להאמין|3|trust,faith,think
boring|משעמם|3|dull,tedious,interesting
career|קריירה|3|profession,job,work
celebrate|לחגוג|3|party,festival,honor
complain|להתלונן|3|protest,grumble,objection
confident|בטוח בעצמו/בטוח|3|sure,certain,self-assured
consider|לשקול|3|think,ponder,regard
customer|לקוח|3|client,buyer,shop
damage|נזק/להזיק|3|harm,injury,destroy
decide|להחליט|3|choose,determine,decision
deliver|למסור/לספק|3|bring,send,shipping
describe|לתאר|3|explain,depict,detail
destroy|להרוס|3|ruin,wreck,damage
develop|לפתח|3|grow,evolve,build
disappear|להיעלם|3|vanish,fade,appear
discover|לגלות|3|find,explore,reveal
effort|מאמץ|3|attempt,work,energy
environment|סביבה|3|nature,surroundings,climate
equipment|ציוד|3|tools,gear,apparatus
escape|לברוח/בריחה|3|flee,run,avoid
exhibition|תערוכה|3|show,display,museum
experience|ניסיון/חוויה|3|knowledge,event,practice
explain|להסביר|3|describe,clarify,teach
fail|להיכשל|3|lose,flop,succeed
familiar|מוכר|3|known,common,strange
fear|פחד|3|terror,dread,afraid
furniture|רהיטים|3|table,chair,sofa
government|ממשלה|3|state,politics,minister
guess|לנחש/ניחוש|3|estimate,suppose,predict
improve|לשפר|3|better,enhance,progress
include|לכלול|3|contain,involve,exclude
increase|להגדיל/עלייה|3|grow,rise,decrease
influence|השפעה/להשפיע|3|effect,impact,affect
injury|פציעה|3|wound,hurt,damage
knowledge|ידע|3|learning,wisdom,facts
lazy|עצלן/עצל|3|idle,slow,inactive
manage|לנהל/להסתדר|3|run,handle,control
mention|להזכיר|3|refer,say,note
neighborhood|שכונה|3|area,district,community
obvious|ברור|3|clear,evident,apparent
opinion|דעה|3|view,belief,thought
opportunity|הזדמנות|3|chance,opening,occasion
patient|סבלני/מטופל|3|calm,tolerant,hospital
permission|רשות/אישור|3|consent,approval,allow
polite|מנומס|3|courteous,respectful,rude
prefer|להעדיף|3|favor,choose,like
prepare|להכין|3|ready,arrange,plan
prevent|למנוע|3|stop,avoid,block
protect|להגן|3|defend,guard,shield
proud|גאה|3|pleased,honored,ashamed
purpose|מטרה/תכלית|3|goal,aim,reason
recognize|לזהות|3|identify,know,remember
reduce|להפחית/לצמצם|3|lower,decrease,cut
refuse|לסרב|3|reject,decline,deny
relationship|מערכת יחסים/קשר|3|connection,bond,partner
reliable|אמין|3|trustworthy,dependable,steady
rude|גס רוח/חצוף|3|impolite,offensive,polite
safe|בטוח|3|secure,protected,dangerous
satisfied|מרוצה|3|content,pleased,happy
schedule|לוח זמנים|3|timetable,plan,calendar
shy|ביישן|3|timid,reserved,bashful
skill|מיומנות/כישור|3|ability,talent,expertise
solution|פתרון|3|answer,fix,problem
strange|מוזר|3|odd,weird,unusual
succeed|להצליח|3|achieve,win,fail
suggest|להציע|3|propose,recommend,advise
surprise|הפתעה/להפתיע|3|shock,unexpected,amaze
temperature|טמפרטורה/חום|3|heat,degrees,weather
throw|לזרוק|3|toss,cast,catch
traffic|תנועה/פקקים|3|cars,jam,road
whisper|ללחוש/לחישה|3|murmur,quiet,shout
worried|מודאג|3|anxious,nervous,concerned
abandon|לנטוש|4|desert,leave,forsake
accurate|מדויק|4|precise,exact,correct
acknowledge|להכיר ב/להודות|4|admit,accept,recognize
adequate|מספק/הולם|4|sufficient,enough,suitable
admire|להעריץ/להעריך|4|respect,esteem,praise
affordable|במחיר סביר/זול|4|cheap,reasonable,inexpensive
anxiety|חרדה|4|worry,stress,fear
apparent|נראה/גלוי|4|obvious,evident,seeming
approach|לגשת/גישה|4|method,way,near
assume|להניח|4|suppose,presume,believe
attitude|גישה/יחס|4|outlook,approach,mindset
aware|מודע|4|conscious,informed,alert
bargain|מציאה/להתמקח|4|deal,discount,negotiate
benefit|תועלת/יתרון|4|advantage,gain,profit
blame|להאשים/אשמה|4|accuse,fault,guilt
brave|אמיץ|4|courageous,bold,fearless
breathe|לנשום|4|inhale,air,lungs
budget|תקציב|4|money,plan,expenses
burden|נטל/עול|4|load,weight,responsibility
cautious|זהיר|4|careful,wary,prudent
challenge|אתגר|4|test,difficulty,dare
claim|לטעון/טענה|4|assert,state,demand
colleague|עמית/עמיתה|4|coworker,partner,associate
commitment|מחויבות|4|dedication,promise,loyalty
compromise|פשרה|4|agreement,deal,concession
conclusion|מסקנה/סיום|4|result,ending,decision
confess|להתוודות/להודות|4|admit,reveal,acknowledge
consequence|תוצאה/השלכה|4|result,effect,outcome
contribute|לתרום|4|give,donate,add
convince|לשכנע|4|persuade,assure,sway
crucial|מכריע/חיוני|4|vital,critical,essential
curious|סקרן|4|inquisitive,interested,nosy
decline|לדחות/ירידה|4|refuse,decrease,drop
deny|להכחיש|4|reject,refuse,contradict
deserve|להיות ראוי/מגיע|4|merit,earn,worthy
desperate|נואש|4|hopeless,urgent,frantic
determined|נחוש|4|resolute,decided,firm
efficient|יעיל|4|effective,productive,capable
embarrassed|נבוך|4|ashamed,awkward,uncomfortable
emerge|לצוץ/להופיע|4|appear,arise,surface
emphasize|להדגיש|4|stress,highlight,underline
encourage|לעודד|4|support,motivate,inspire
enormous|עצום|4|huge,vast,gigantic
estimate|להעריך/הערכה|4|guess,calculate,approximate
evidence|ראיה/הוכחה|4|proof,sign,testimony
exaggerate|להגזים|4|overstate,inflate,overdo
fierce|עז/אכזרי|4|intense,violent,ferocious
flexible|גמיש|4|adaptable,bendable,versatile
frustrated|מתוסכל|4|annoyed,disappointed,upset
generous|נדיב|4|giving,kind,charitable
genuine|אמיתי/כן|4|real,authentic,sincere
gradually|בהדרגה|4|slowly,steadily,progressively
grateful|אסיר תודה/מכיר תודה|4|thankful,appreciative,obliged
guilty|אשם|4|responsible,culpable,innocent
hesitate|להסס|4|pause,waver,doubt
humble|צנוע/עניו|4|modest,meek,proud
ignore|להתעלם|4|disregard,neglect,overlook
impact|השפעה/פגיעה|4|effect,influence,collision
inevitable|בלתי נמנע|4|unavoidable,certain,destined
insist|להתעקש|4|demand,persist,urge
investigate|לחקור|4|examine,inquire,research
issue|נושא/בעיה|4|problem,topic,matter
justify|להצדיק|4|defend,explain,excuse
loyal|נאמן|4|faithful,devoted,true
maintain|לתחזק/לשמור|4|keep,preserve,sustain
mature|בוגר|4|adult,grown,developed
negotiate|לנהל משא ומתן|4|bargain,discuss,deal
neglect|להזניח/הזנחה|4|ignore,abandon,overlook
obstacle|מכשול|4|barrier,hurdle,obstruction
occasionally|מדי פעם/לפעמים|4|sometimes,rarely,periodically
outcome|תוצאה|4|result,consequence,end
persuade|לשכנע|4|convince,influence,coax
precise|מדויק|4|exact,accurate,specific
pretend|להעמיד פנים|4|fake,act,feign
priority|עדיפות|4|preference,importance,first
pursue|לרדוף/לחתור|4|chase,follow,seek
reluctant|מסויג/מהסס|4|unwilling,hesitant,averse
remarkable|מרשים/יוצא דופן|4|extraordinary,notable,amazing
rely|לסמוך|4|depend,trust,count
resign|להתפטר|4|quit,leave,retire
resist|להתנגד|4|oppose,withstand,fight
retire|לפרוש|4|resign,stop,pension
reveal|לחשוף/לגלות|4|disclose,expose,show
rough|מחוספס/גס|4|coarse,harsh,smooth
scarce|נדיר/מועט|4|rare,limited,insufficient
sensitive|רגיש|4|delicate,tender,emotional
severe|חמור|4|serious,harsh,intense
shallow|רדוד|4|superficial,surface,deep
significant|משמעותי|4|important,major,meaningful
sincere|כן/ישר|4|honest,genuine,frank
stubborn|עקשן|4|obstinate,headstrong,inflexible
subtle|עדין/מעודן|4|delicate,slight,understated
sufficient|מספיק|4|enough,adequate,ample
suspicious|חשדן/חשוד|4|doubtful,distrustful,wary
sustain|לקיים/לשמר|4|maintain,support,continue
tendency|נטייה|4|inclination,trend,habit
threat|איום|4|danger,menace,warning
tolerate|לסבול/להשלים עם|4|endure,accept,bear
transform|לשנות/להפוך|4|change,convert,alter
tremendous|אדיר|4|huge,enormous,immense
urgent|דחוף|4|pressing,critical,immediate
vague|מעורפל|4|unclear,hazy,ambiguous
vast|נרחב/עצום|4|huge,immense,wide
vulnerable|פגיע|4|exposed,weak,defenseless
weird|מוזר|4|strange,odd,bizarre
wisdom|חוכמה|4|knowledge,insight,judgment
witness|עד/לחזות|4|observer,testify,see
yield|להניב/להיכנע|4|produce,give,surrender
abundant|שופע/בשפע|5|plentiful,ample,rich
accountable|אחראי|5|responsible,answerable,liable
acquire|לרכוש|5|obtain,gain,get
adverse|שלילי/מזיק|5|harmful,negative,unfavorable
advocate|לתמוך/תומך|5|supporter,champion,promote
aggravate|להחמיר/לעצבן|5|worsen,annoy,irritate
allegedly|לכאורה|5|supposedly,reportedly,apparently
ambiguous|דו משמעי|5|unclear,vague,equivocal
anticipate|לצפות|5|expect,foresee,predict
arbitrary|שרירותי|5|random,unreasoned,capricious
articulate|רהוט/לנסח|5|eloquent,express,fluent
assert|לטעון|5|claim,declare,state
attain|להשיג|5|achieve,reach,obtain
bias|הטיה/משוא פנים|5|prejudice,partiality,slant
bizarre|משונה/מוזר|5|strange,weird,odd
bluntly|בבוטות/בגלוי|5|directly,frankly,candidly
coherent|קוהרנטי/עקבי|5|logical,consistent,clear
coincidence|צירוף מקרים|5|chance,accident,fluke
compelling|משכנע/מרתק|5|convincing,persuasive,gripping
comprehensive|מקיף|5|complete,thorough,inclusive
concede|להודות/לוותר|5|admit,yield,surrender
conceive|להגות/להעלות על הדעת|5|imagine,devise,envision
condemn|לגנות|5|denounce,criticize,censure
conscientious|מצפוני/חרוץ|5|diligent,careful,thorough
consensus|הסכמה/קונצנזוס|5|agreement,accord,unanimity
contempt|בוז|5|scorn,disdain,disrespect
controversial|שנוי במחלוקת|5|disputed,debatable,contentious
cynical|ציני|5|skeptical,distrustful,pessimistic
deceive|לרמות|5|trick,mislead,fool
deliberately|בכוונה|5|intentionally,purposely,consciously
dilemma|דילמה|5|predicament,quandary,choice
diminish|להקטין/לפחות|5|decrease,lessen,reduce
discreet|דיסקרטי/זהיר|5|tactful,careful,private
dismiss|לבטל/לפטר|5|reject,discharge,disregard
disrupt|לשבש|5|interrupt,disturb,upset
distinguish|להבחין|5|differentiate,discern,separate
elaborate|מפורט/להרחיב|5|detailed,complex,expand
eloquent|רהוט|5|articulate,fluent,expressive
endeavor|מאמץ/להשתדל|5|attempt,effort,strive
endorse|לתמוך/לאשר|5|approve,support,back
enhance|לשפר/להעצים|5|improve,boost,augment
entitled|זכאי|5|eligible,qualified,deserving
explicit|מפורש|5|clear,direct,specific
exploit|לנצל|5|use,abuse,misuse
feasible|אפשרי/בר ביצוע|5|possible,practical,viable
flaw|פגם|5|defect,fault,weakness
fluctuate|להשתנות/לתנוד|5|vary,change,swing
foster|לטפח|5|nurture,encourage,promote
fragile|שביר|5|delicate,breakable,weak
frugal|חסכן|5|thrifty,economical,careful
grievance|תלונה/טענה|5|complaint,grudge,injustice
hinder|לעכב/להפריע|5|obstruct,impede,hamper
hostile|עוין|5|unfriendly,aggressive,antagonistic
hypocrisy|צביעות|5|insincerity,deceit,pretense
implicit|מרומז/משתמע|5|implied,unspoken,tacit
impose|לכפות/להטיל|5|force,enforce,inflict
incentive|תמריץ|5|motivation,reward,encouragement
indifferent|אדיש|5|apathetic,unconcerned,uninterested
indulge|להתפנק/לפנק|5|pamper,satisfy,spoil
inherent|מובנה/טבוע|5|intrinsic,built-in,natural
integrity|יושרה|5|honesty,morality,principle
intimidate|להפחיד/לאיים|5|frighten,threaten,bully
intricate|מורכב/מסובך|5|complex,complicated,detailed
irony|אירוניה|5|sarcasm,paradox,twist
legitimate|לגיטימי/חוקי|5|lawful,valid,legal
meticulous|קפדני|5|careful,precise,thorough
mitigate|למתן/להקל|5|alleviate,ease,reduce
naive|תמים/נאיבי|5|innocent,gullible,inexperienced
notorious|ידוע לשמצה|5|infamous,disreputable,famous
obsolete|מיושן|5|outdated,antiquated,old
overwhelm|להציף/להכריע|5|swamp,overpower,flood
perceive|לתפוס/להבחין|5|notice,see,sense
persistent|עיקש/מתמיד|5|persevering,tenacious,constant
plausible|סביר/מתקבל על הדעת|5|believable,credible,likely
precaution|אמצעי זהירות|5|safeguard,care,prevention
prejudice|דעה קדומה|5|bias,bigotry,discrimination
profound|עמוק|5|deep,intense,meaningful
prominent|בולט|5|notable,famous,leading
provoke|לעורר/להתגרות|5|incite,trigger,annoy
reconcile|ליישב/להתפייס|5|settle,resolve,harmonize
redundant|מיותר|5|unnecessary,superfluous,surplus
refrain|להימנע/פזמון|5|abstain,avoid,chorus
reinforce|לחזק|5|strengthen,support,bolster
rejoice|לשמוח/לעלוז|5|celebrate,delight,exult
resilient|עמיד/חסין|5|tough,flexible,strong
resent|לנטור טינה/להתרעם|5|begrudge,dislike,grudge
retain|לשמור/לשמר|5|keep,hold,preserve
rigorous|קפדני/מחמיר|5|strict,thorough,meticulous
scrutiny|בדיקה מדוקדקת|5|examination,inspection,analysis
skeptical|ספקן/סקפטי|5|doubtful,dubious,cynical
spontaneous|ספונטני|5|impulsive,unplanned,natural
stagnant|עומד/קפוא|5|still,inactive,static
subsequent|שלאחר מכן/הבא|5|following,later,next
substantial|ניכר/משמעותי|5|considerable,large,significant
superficial|שטחי|5|shallow,surface,cursory
susceptible|רגיש/חשוף|5|vulnerable,prone,liable
tedious|מייגע/משעמם|5|boring,dull,monotonous
tentative|זמני/מהוסס|5|provisional,hesitant,uncertain
thrive|לשגשג|5|flourish,prosper,grow
transparent|שקוף|5|clear,see-through,open
trivial|טריוויאלי/שולי|5|unimportant,minor,petty
undermine|לערער/לחתור תחת|5|weaken,sabotage,subvert
unprecedented|חסר תקדים|5|unparalleled,new,extraordinary
versatile|רב גוני/רב תכליתי|5|adaptable,flexible,multipurpose
viable|בר קיימא/ישים|5|feasible,workable,practical
vivid|חי/תוסס|5|bright,intense,colorful
wary|זהיר/חשדן|5|cautious,careful,suspicious
whereas|בעוד/ואילו|5|while,although,but
zealous|נלהב/קנאי|5|passionate,fervent,eager
aberration|סטייה|6|anomaly,deviation,irregularity
abhor|לתעב|6|detest,loathe,hate
acquiesce|להסכים בשתיקה/להשלים|6|comply,accept,consent
acrimonious|מר/חריף|6|bitter,hostile,angry
admonish|לנזוף/להזהיר|6|reprimand,scold,warn
alleviate|להקל|6|ease,relieve,mitigate
ambivalent|אמביוולנטי/דו ערכי|6|uncertain,conflicted,torn
ameliorate|לשפר|6|improve,better,enhance
anachronism|אנכרוניזם|6|outdated,misplaced,relic
apathy|אדישות|6|indifference,unconcern,lethargy
appease|לפייס|6|pacify,calm,placate
arduous|מפרך/קשה|6|difficult,strenuous,tough
ascertain|לוודא/לברר|6|determine,discover,verify
audacious|נועז/חצוף|6|bold,daring,reckless
belligerent|לוחמני/תוקפני|6|hostile,aggressive,combative
benevolent|נדיב/רחום|6|kind,generous,charitable
cajole|לשדל|6|coax,persuade,wheedle
candid|גלוי לב/כן|6|frank,honest,open
capricious|הפכפך/גחמני|6|fickle,unpredictable,erratic
castigate|להוקיע/לנזוף|6|rebuke,criticize,punish
circumvent|לעקוף|6|bypass,avoid,evade
clandestine|חשאי|6|secret,covert,hidden
complacent|שאנן|6|smug,self-satisfied,unconcerned
conundrum|חידה/בעיה סבוכה|6|puzzle,riddle,dilemma
corroborate|לאשש|6|confirm,support,verify
culpable|אשם|6|guilty,blameworthy,responsible
cursory|שטחי/חפוז|6|hasty,brief,superficial
debilitating|מתיש/משתק|6|weakening,exhausting,crippling
deference|כבוד/התחשבות|6|respect,regard,submission
delineate|לשרטט/לתאר|6|outline,describe,define
deride|ללעוג|6|mock,ridicule,scorn
didactic|דידקטי/חינוכי|6|instructive,educational,preachy
disparage|לזלזל/להשמיץ|6|belittle,criticize,denigrate
disseminate|להפיץ|6|spread,distribute,circulate
ebullient|נלהב/שופע חיים|6|exuberant,cheerful,enthusiastic
egregious|מחפיר/בולט לרעה|6|shocking,outrageous,flagrant
emulate|לחקות|6|imitate,copy,match
enigmatic|מסתורי/חידתי|6|mysterious,puzzling,cryptic
ephemeral|חולף/בן חלוף|6|fleeting,brief,transient
equivocal|דו משמעי/מעורפל|6|ambiguous,vague,uncertain
erudite|מלומד|6|learned,scholarly,knowledgeable
exacerbate|להחמיר|6|worsen,aggravate,intensify
exonerate|לזכות/לנקות מאשמה|6|acquit,clear,absolve
fastidious|קפדן/בררן|6|meticulous,fussy,picky
fortuitous|מקרי/בר מזל|6|accidental,lucky,chance
gregarious|חברותי|6|sociable,outgoing,friendly
hackneyed|נדוש/שחוק|6|cliched,stale,overused
idiosyncrasy|ייחודיות/מוזרות אישית|6|quirk,peculiarity,trait
impetuous|פזיז/נמהר|6|rash,hasty,impulsive
incessant|בלתי פוסק|6|constant,endless,continuous
inconspicuous|לא בולט|6|unnoticeable,discreet,hidden
indolent|עצלני/בטלן|6|lazy,idle,sluggish
ineffable|שאין לתאר במילים|6|indescribable,inexpressible,unspeakable
innocuous|לא מזיק/תמים|6|harmless,inoffensive,safe
insidious|ערמומי/מזיק בסתר|6|sneaky,treacherous,stealthy
intransigent|בלתי מתפשר/עקשן|6|uncompromising,stubborn,rigid
juxtapose|להעמיד זה לצד זה/להשוות|6|compare,contrast,place
laconic|לקוני/תמציתי|6|brief,terse,concise
lethargic|רדום/חסר אנרגיה|6|sluggish,tired,listless
loquacious|פטפטן|6|talkative,chatty,verbose
magnanimous|נדיב/רחב לב|6|generous,forgiving,noble
malevolent|זדוני|6|evil,malicious,hostile
meander|להתפתל/לשוטט|6|wander,wind,roam
mundane|יומיומי/שגרתי|6|ordinary,dull,everyday
nefarious|נפשע/מרושע|6|wicked,evil,villainous
obfuscate|לטשטש/לערפל|6|confuse,obscure,cloud
obsequious|חנפן/מתרפס|6|servile,fawning,sycophantic
ostentatious|ראוותני|6|showy,flashy,pretentious
paradigm|פרדיגמה/דגם|6|model,pattern,framework
paucity|מחסור/מיעוט|6|scarcity,lack,shortage
pernicious|הרסני/מזיק|6|harmful,destructive,damaging
perfunctory|כלאחר יד/שטחי|6|cursory,careless,routine
pragmatic|מעשי/פרגמטי|6|practical,realistic,sensible
precarious|רעוע/מסוכן|6|unstable,risky,shaky
proclivity|נטייה|6|tendency,inclination,propensity
prudent|נבון/זהיר|6|wise,careful,sensible
quintessential|מובהק/מושלם|6|typical,classic,ideal
recalcitrant|סרבן/עיקש|6|defiant,stubborn,unruly
reprehensible|פסול/ראוי לגינוי|6|shameful,disgraceful,blameworthy
resilience|חוסן/עמידות|6|toughness,strength,recovery
reticent|שתקן/מאופק|6|reserved,quiet,shy
sanguine|אופטימי|6|optimistic,hopeful,confident
scrupulous|קפדני/בעל מצפון|6|careful,honest,meticulous
serendipity|מזל מקרי/צירוף מקרים מבורך|6|luck,chance,fortune
spurious|מזויף/מופרך|6|false,fake,bogus
superfluous|מיותר|6|unnecessary,redundant,excess
surreptitious|חשאי/בגניבה|6|secret,sneaky,stealthy
tenacious|עיקש/נחוש|6|persistent,determined,stubborn
ubiquitous|נמצא בכל מקום|6|everywhere,omnipresent,common
vehement|נלהב/נחרץ|6|passionate,forceful,intense
venerable|נכבד/מכובד|6|respected,revered,honored
vindicate|לזכות/להצדיק|6|justify,clear,exonerate
volatile|הפכפך/נדיף|6|unstable,unpredictable,explosive
wane|לדעוך|6|decline,fade,decrease
zenith|שיא/פסגה|6|peak,summit,top
`;
