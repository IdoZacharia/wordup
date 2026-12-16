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
confident|בטוח בעצמו/בטוח|3|sure,certain,assured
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
implicit|מרומז/משתמע|5|unspoken,tacit
impose|לכפות/להטיל|5|force,enforce,inflict
incentive|תמריץ|5|motivation,reward,encouragement
indifferent|אדיש|5|apathetic,unconcerned,uninterested
indulge|להתפנק/לפנק|5|pamper,satisfy,spoil
inherent|מובנה/טבוע|5|intrinsic,natural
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
transparent|שקוף|5|clear,open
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
complacent|שאנן|6|smug,unconcerned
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
give up|לוותר|3|quit,surrender,stop
look after|לטפל ב|3|care,mind,watch
find out|לגלות/לברר|3|learn,discover,uncover
turn down|לדחות/להנמיך|3|refuse,reject,lower
put off|לדחות (במועד)|3|delay,postpone,defer
get along|להסתדר עם/להתקדם|3|befriend,harmony,cooperate
take off|להמריא/להוריד|3|depart,remove,launch
carry on|להמשיך|3|continue,proceed,persist
break down|להתקלקל/להתמוטט|3|collapse,fail,malfunction
set up|להקים/להגדיר|3|establish,arrange,found
bring up|לגדל/להעלות נושא|3|raise,mention,rear
call off|לבטל|3|cancel,abandon,scrap
come across|להיתקל ב|3|encounter,meet,stumble
cut down|לצמצם/לכרות|3|reduce,fell,trim
fill in|למלא/למלא מקום|3|complete,substitute,form
give in|להיכנע|3|yield,submit,concede
go through|לעבור/לסבול|3|endure,experience,examine
hold on|להמתין/להחזיק|3|wait,grip,persist
look forward to|לצפות ל|3|anticipate,await,expect
make up|להמציא/להתפייס|3|invent,reconcile,compose
pick up|להרים/לאסוף/ללמוד|3|lift,collect,acquire
run out|להיגמר|3|exhaust,deplete,finish
show up|להופיע|3|appear,arrive,turn
sort out|לסדר/לפתור|3|resolve,organize,settle
take over|להשתלט|3|seize,control,assume
turn out|להתברר|3|prove,result,happen
work out|להתאמן/לפתור|3|exercise,solve,succeed
get over|להתגבר על|3|recover,overcome,survive
let down|לאכזב|3|disappoint,fail,betray
point out|להצביע על|3|indicate,note,highlight
breeze|רוח קלה|3|wind,gust,draft
cozy|נעים/חמים|3|snug,comfortable,warm
ladder|סולם|2|climb,rung,steps
bucket|דלי|2|pail,water,mop
blanket|שמיכה|2|cover,bed,quilt
pillow|כרית|2|bed,sleep,cushion
towel|מגבת|2|dry,bath,shower
soap|סבון|2|wash,bath,clean
mirror|מראה|2|reflection,glass,bathroom
scissors|מספריים|2|cut,paper,blade
hammer|פטיש|2|nail,tool,knock
rope|חבל|2|string,tie,cord
shelf|מדף|2|rack,books,cupboard
stairs|מדרגות|2|steps,climb,floor
elevator|מעלית|2|lift,floor,building
roof|גג|2|top,house,tiles
ceiling|תקרה|2|roof,room,lamp
garbage|אשפה|2|trash,waste,bin
fridge|מקרר|2|cold,food,kitchen
oven|תנור|2|bake,cook,heat
spoon|כף|2|fork,soup,cutlery
bowl|קערה|2|dish,soup,cereal
bottle|בקבוק|2|cap,glass,liquid
valley|עמק|3|hills,low,canyon
cliff|צוק/מצוק|3|edge,rock,drop
desert|מדבר|3|sand,dry,dunes
cave|מערה|3|tunnel,dark,bats
lake|אגם|3|pond,water,swim
coast|חוף/קו חוף|3|shore,sea,beach
harbor|נמל|3|port,boats,dock
tourist|תייר|3|visitor,sightseeing,traveler
passport|דרכון|3|visa,border,identity
luggage|מזוודות/כבודה|3|baggage,suitcase,bags
crowd|קהל/המון|3|mob,people,gathering
queue|תור|3|line,wait,row
salary|משכורת|3|wage,pay,income
fare|מחיר נסיעה|3|ticket,cost,bus
tip|טיפ/עצה|3|hint,gratuity,advice
engine|מנוע|3|motor,machine,power
journey|מסע|3|trip,voyage,travel
plenty|שפע/הרבה|3|lots,abundance,enough
smooth|חלק|3|even,flat,silky
sharp|חד|3|pointed,keen,blade
thick|עבה|3|wide,dense,heavy
thin|דק/רזה|3|slim,narrow,skinny
tight|צמוד/הדוק|3|snug,firm,narrow
loose|רפוי/רופף|3|slack,baggy,free
heavy|כבד|2|weight,solid,light
wet|רטוב|2|damp,soaked,dry
lonely|בודד|3|alone,isolated,solitary
jealous|קנאי|3|envious,suspicious,covetous
nervous|עצבני/מתוח|3|anxious,tense,edgy
cheerful|עליז|3|merry,bright,jolly
silly|טיפשי/מטופש|3|foolish,goofy,daft
clever|חכם/פיקח|3|smart,bright,sharp
fair|הוגן|3|just,equal,honest
rarely|לעיתים נדירות|3|seldom,hardly,infrequently
suddenly|פתאום|3|abruptly,quickly,unexpectedly
nearly|כמעט|3|almost,close,practically
besides|מלבד זאת/חוץ מ|3|apart,also,moreover
although|למרות ש|3|despite,but
instead|במקום|3|alternatively,rather,substitute
indeed|אכן/באמת|3|truly,really,certainly
quarrel|ריב|3|argument,fight,dispute
rumor|שמועה|3|gossip,hearsay,talk
accident|תאונה|2|crash,injury,mishap
crash|להתרסק/התרסקות|3|collision,smash,wreck
lend|להשאיל|2|loan,give,borrow
earn|להרוויח|2|gain,make,wage
fix|לתקן|2|repair,mend,solve
carry|לשאת/לסחוב|2|bring,hold,transport
pour|לשפוך/לצקת|3|spill,flow,fill
wrap|לעטוף/לארוז|3|cover,gift,bundle
bend|להתכופף/לכופף|3|curve,twist,flex
shake|לנער/לרעוד|3|tremble,wobble,jolt
hide|להסתיר/להתחבא|2|conceal,cover,seek
shout|לצעוק|2|yell,scream,cry
kick|לבעוט|2|foot,football,strike
back down|לסגת/לוותר|4|retreat,yield,withdraw
back up|לגבות/לתמוך|4|support,reverse,copy
break out|לפרוץ/להימלט|4|escape,erupt,start
break up|להיפרד/להתפרק|4|split,separate,disperse
bring about|לגרום ל|4|cause,produce,trigger
call for|לדרוש/לקרוא ל|4|demand,require,need
catch up|להשלים פערים|4|reach,overtake,update
check out|לבדוק/לעזוב (מלון)|4|inspect,leave,examine
come up with|להעלות רעיון|4|devise,think,propose
cope with|להתמודד עם|4|handle,manage,deal
cut off|לנתק|4|sever,isolate,disconnect
deal with|לטפל ב/להתמודד עם|4|handle,cope,address
drop out|לנשור|4|quit,withdraw,leave
end up|להגיע בסוף ל|4|finish,result,land
fall apart|להתפרק|4|crumble,collapse,disintegrate
figure out|להבין/לפענח|4|solve,work,decipher
get away|לברוח/להתרחק|4|escape,flee,leave
get by|להסתדר/לשרוד|4|survive,manage,subsist
go ahead|להמשיך/ללכת קדימה|4|proceed,advance,continue
hand in|להגיש|4|submit,deliver,give
hang out|לבלות/להסתובב|4|socialize,relax,loiter
hold back|לעצור/להתאפק|4|restrain,withhold,refrain
keep up|לעמוד בקצב|4|maintain,match,continue
lay off|לפטר|4|dismiss,fire,sack
leave out|להשמיט|4|omit,exclude,skip
look into|לחקור/לבדוק|4|investigate,examine,explore
look up to|להעריץ|4|admire,respect,idolize
make out|להבחין/לפענח|4|discern,see,distinguish
pass away|לנפטר|4|die,expire,depart
pass out|להתעלף|4|faint,collapse,swoon
pay off|להשתלם/לפרוע|4|succeed,settle,clear
pull off|להצליח (בקושי)|4|achieve,accomplish,manage
put up with|לסבול/להשלים עם|4|tolerate,endure,bear
rule out|לשלול|4|exclude,eliminate,dismiss
run into|להיתקל|4|encounter,meet,bump
set off|לצאת לדרך/להפעיל|4|depart,trigger,ignite
settle down|להתייצב/להתמקם|4|calm,marry,establish
show off|להשוויץ|4|boast,flaunt,brag
sum up|לסכם|4|summarize,conclude,recap
take up|להתחיל (תחביב)/לתפוס|4|begin,occupy,adopt
tell off|לנזוף|4|scold,reprimand,rebuke
throw away|לזרוק|4|discard,dump,waste
try out|לנסות|4|test,sample,audition
turn up|להופיע/להגביר|4|arrive,appear,raise
wear out|לשחוק/להתבלות/להתיש|4|exhaust,erode,fatigue
wipe out|להשמיד/למחוק|4|destroy,erase,eliminate
wind up|להסתיים/לעצבן|4|finish,end,annoy
account for|להסביר/להוות|4|explain,represent,justify
abide|לסבול/לציית ל|5|tolerate,obey,comply
accomplish|להשיג/להשלים|4|achieve,complete,fulfill
accumulate|לצבור|4|gather,amass,collect
adapt|להסתגל/להתאים|4|adjust,modify,conform
adjacent|סמוך|4|neighboring,next,adjoining
adolescent|מתבגר|4|teenager,youth,juvenile
aftermath|תוצאות/השלכות|4|consequence,wake,result
alert|עירני/להתריע|4|watchful,warn,vigilant
allocate|להקצות|4|assign,distribute
alter|לשנות|4|change,modify,adjust
alternative|חלופה|4|option,substitute,choice
ancestor|אב קדמון|4|forefather,forebear,predecessor
annoy|לעצבן|4|irritate,bother,pester
appeal|ערעור/משיכה|4|attraction,plea,request
appoint|למנות|4|assign,name,designate
appreciate|להעריך/להיות אסיר תודה|4|value,thank,recognize
apparatus|מכשור/ציוד|4|device,equipment,machinery
assemble|להרכיב/להתכנס|4|gather,construct,build
assess|להעריך (לבחון)|4|evaluate,judge,measure
assign|להקצות/למנות|4|allot,delegate,give
associate|לקשר/עמית|4|link,connect,partner
assurance|הבטחה/ביטחון|4|promise,guarantee,confidence
astonish|להדהים|4|amaze,stun,startle
authority|סמכות/רשות|4|power,control,command
barely|בקושי|4|hardly,scarcely,narrowly
barrier|מחסום|4|obstacle,fence,wall
bother|להטריד/לטרוח|4|disturb,trouble,annoy
boundary|גבול|4|border,limit,edge
breakthrough|פריצת דרך|4|advance,discovery,leap
bump|להתנגש קלות/להיתקל/בליטה|4|knock,hit,lump
campaign|קמפיין/מסע|4|crusade,drive,movement
capable|מסוגל|4|competent,skilled
capacity|קיבולת/יכולת|4|volume,ability,size
casual|מזדמן/לא רשמי|4|informal,relaxed
cease|לחדול|4|stop,halt,end
charity|צדקה|4|donation,aid,giving
cheat|לרמות|4|deceive,swindle,trick
circumstance|נסיבה|4|situation,condition,context
cite|לצטט|4|quote,mention,reference
clarify|להבהיר|4|explain,clear,simplify
cling|להיאחז|4|grip,hold,stick
clue|רמז/ראיה|4|hint,evidence,sign
collapse|להתמוטט|4|fall,crumble,cave
combine|לשלב|4|merge,mix,unite
comfort|נחמה/לנחם|4|console,ease,solace
commit|להתחייב/לבצע|4|pledge,perpetrate,devote
compensate|לפצות|4|reimburse,repay,offset
compete|להתחרות|4|contend,rival,race
complicated|מסובך|4|complex,intricate,tangled
concentrate|להתרכז|4|focus,attend,think
concern|דאגה/להדאיג/לנגוע ל|4|worry,care,regard
conduct|לנהל/התנהגות|4|lead,behavior,carry
conflict|סכסוך|4|clash,dispute,struggle
consistent|עקבי|4|steady,constant,uniform
constant|קבוע/מתמיד|4|steady,continuous,stable
constraint|מגבלה|4|limit,restriction,restraint
contain|להכיל|4|hold,include,restrain
contrast|ניגוד|4|difference,opposition,compare
convenient|נוח|4|handy,suitable,easy
convey|להעביר (מסר)|4|communicate,transmit,carry
cooperate|לשתף פעולה|4|collaborate,work,assist
crave|להשתוקק/לחשוק|4|desire,long,hunger
crisis|משבר|4|emergency,catastrophe
critic|מבקר|4|reviewer,judge,commentator
cruel|אכזרי|3|brutal,harsh,heartless
dare|להעז|4|risk,challenge,venture
dawn|שחר|4|sunrise,daybreak,beginning
debate|דיון/לדון|4|argue,discuss,dispute
decade|עשור|3|ten,years,period
defeat|להביס/תבוסה|4|beat,conquer,loss
defend|להגן|4|protect,guard,shield
delay|לעכב/עיכוב|4|postpone,wait,stall
delicate|עדין/שביר|4|fragile,gentle,fine
demand|לדרוש/דרישה|4|require,insist,request
depict|לתאר/לצייר|4|portray,represent,illustrate
depress|לדכא|4|sadden,discourage,lower
derive|לנבוע/להפיק|4|originate,obtain,stem
detect|לזהות/לגלות|4|notice,spot,discover
dispute|מחלוקת|4|disagreement,argument,quarrel
distant|רחוק|3|far,remote,faraway
distribute|להפיץ/לחלק|4|spread,allocate,deal
disturb|להפריע|4|bother,interrupt,upset
dominate|לשלוט|4|control,rule,overshadow
doubt|ספק/לפקפק|4|uncertainty,suspect,question
drain|לנקז/לרוקן|4|empty,sap,pipe
drastic|דרסטי|4|extreme,radical,severe
dread|פחד/אימה|4|terror,fear,horror
durable|עמיד|4|lasting,tough,sturdy
dwell|לשכון/להתעכב|4|reside,live,linger
eager|להוט|4|keen,enthusiastic,impatient
elegant|אלגנטי|3|stylish,graceful,refined
eliminate|לחסל/לבטל|4|remove,eradicate,exclude
embrace|לחבק/לאמץ|4|hug,adopt,welcome
enable|לאפשר|4|allow,permit,empower
encounter|מפגש/להיתקל|4|meet,confront,experience
endure|לסבול/להחזיק מעמד|4|bear,tolerate,last
enforce|לאכוף|4|impose,apply,compel
engage|לערב/להעסיק|4|involve,occupy,hire
ensure|להבטיח|4|guarantee,secure,assure
entire|שלם/כולו|4|whole,complete,total
essential|חיוני|4|vital,necessary,crucial
establish|להקים/לבסס|4|found,create,set
evaluate|להעריך|4|assess,judge,appraise
evolve|להתפתח|4|develop,grow,progress
exceed|לעבור/לחרוג|4|surpass,outdo,top
exclude|להוציא/לא לכלול|4|omit,ban,leave
exhaust|להתיש/למצות|4|tire,drain,deplete
expand|להתרחב|4|grow,enlarge,extend
expose|לחשוף|4|reveal,uncover,disclose
extend|להאריך/להרחיב|4|stretch,lengthen,prolong
extreme|קיצוני|4|radical,severe,intense
faint|חלש/להתעלף|4|dim,weak,swoon
fascinate|להקסים/לרתק|4|captivate,enthrall,intrigue
fate|גורל|4|destiny,fortune,doom
fault|אשמה/פגם|4|blame,defect,error
favor|טובה/להעדיף|4|kindness,prefer,support
flee|לברוח|4|escape,run,bolt
fond|מחבב/אוהב|4|affectionate,keen,devoted
forbid|לאסור|4|ban,prohibit,veto
foresee|לחזות|4|predict,anticipate
fortune|הון/מזל|4|wealth,luck,riches
frequent|תכוף|4|regular,common,repeated
fulfill|להגשים/למלא|4|achieve,satisfy,complete
fundamental|בסיסי|4|basic,essential,core
gather|לאסוף/להתכנס|4|collect,assemble,meet
glance|מבט חטוף|4|peek,look,glimpse
glimpse|הצצה|4|glance,peek,sight
grab|לחטוף/לתפוס|4|seize,snatch,clutch
gratitude|הכרת תודה|4|thanks,appreciation,thankfulness
grief|אבל|4|sorrow,mourning,sadness
grin|חיוך רחב|4|smile,beam,smirk
grip|אחיזה|4|hold,clutch,grasp
handle|לטפל/ידית|4|manage,cope,knob
harsh|קשה/חמור|4|severe,rough,cruel
hazard|סכנה|4|danger,risk,peril
heal|לרפא|4|cure,recover,mend
hence|לכן/מכאן|4|therefore,thus,consequently
hobby|תחביב|2|pastime,interest,leisure
hurry|למהר|2|rush,hasten,dash
identical|זהה|4|same,alike,twin
illustrate|להמחיש|4|demonstrate,picture,show
imagine|לדמיין|3|picture,envision,suppose
imply|לרמוז|4|suggest,hint,insinuate
impress|להרשים|4|awe,influence,wow
inability|חוסר יכולת|4|incapacity,failure,weakness
indicate|להצביע על|4|show,point,signal
individual|פרט/אינדיבידואלי|4|person,single,separate
inquire|לברר|4|ask,investigate,question
insight|תובנה|4|understanding,perception,wisdom
inspect|לבדוק|4|examine,check,survey
inspire|להלהיב/לעורר השראה|4|motivate,stimulate,influence
instance|מקרה/דוגמה|4|example,case,occasion
intend|להתכוון/לייעד|4|mean,plan,aim
interrupt|להפריע/לקטוע|4|disturb,cut,break
isolate|לבודד|4|separate,quarantine,detach
jealousy|קנאה|4|envy,resentment,suspicion
journal|יומן/כתב עת|4|diary,magazine,log
judge|שופט/לשפוט|3|referee,assess,decide
knit|לסרוג|4|wool,sew,needle
lack|חוסר|4|shortage,absence,want
launch|להשיק/לשגר|4|start,fire,introduce
likely|סביר|4|probable,expected,apt
limit|גבול/הגבלה|4|restrict,boundary,cap
literally|פשוטו כמשמעו/ממש|4|actually,exactly,really
loan|הלוואה|4|borrowing,credit,debt
lure|לפתות|4|tempt,entice,attract
mass|המון/מסה|4|crowd,bulk,heap
massive|עצום|4|huge,enormous,gigantic
meanwhile|בינתיים|4|simultaneously,meantime
mess|בלגן|3|clutter,chaos,disorder
mild|מתון/קל|4|gentle,soft,moderate
minor|קטן/משני|4|small,slight,secondary
miserable|אומלל|4|wretched,unhappy,gloomy
moderate|מתון|4|reasonable,average,temperate
modest|צנוע|4|humble,unassuming,moderate
moreover|יתרה מזאת|4|furthermore,besides,also
motive|מניע|4|reason,cause,incentive
mumble|למלמל|4|mutter,murmur,whisper
mutual|הדדי|4|shared,reciprocal,joint
nasty|מגעיל/רע|4|unpleasant,vile,mean
nevertheless|עם זאת|4|however,still,nonetheless
nonetheless|בכל זאת|4|nevertheless,yet,anyway
notion|רעיון/תפיסה|4|idea,concept,belief
nowadays|בימינו|4|currently,today
oblige|לחייב/לעשות טובה|4|force,require,accommodate
observe|לצפות/לשים לב|4|watch,notice,see
obtain|להשיג|4|get,acquire,gain
occupy|לתפוס/לכבוש/להעסיק|4|fill,inhabit,busy
odd|מוזר/אי-זוגי|4|strange,peculiar,uneven
offend|להעליב|4|insult,upset,hurt
omit|להשמיט|4|skip,leave,exclude
oppose|להתנגד|4|resist,object,fight
orbit|מסלול|4|path,revolve,circle
ordinary|רגיל|3|usual,normal,common
outstanding|מצוין/בולט|4|excellent,exceptional,unpaid
overcome|להתגבר|4|conquer,defeat,surmount
overlook|להתעלם/להשקיף|4|miss,ignore,view
owe|להיות חייב/לחוב|4|debt,borrow,due
pace|קצב|4|speed,tempo,rate
parcel|חבילה|3|package,post,box
partial|חלקי|4|incomplete,biased,limited
particular|מסוים|4|specific,special,fussy
passion|תשוקה|4|love,enthusiasm,zeal
peculiar|מוזר|4|odd,unusual,curious
pension|פנסיה|4|retirement,income,benefit
permanent|קבוע|4|lasting,stable,eternal
pledge|התחייבות|4|promise,vow,oath
plot|עלילה/תכנית|4|story,scheme,conspiracy
poverty|עוני|4|hardship,need,destitution
pray|להתפלל|4|worship,beg,plead
precious|יקר ערך/יקר|4|valuable,dear,treasured
predict|לחזות|4|forecast,foretell,anticipate
presume|להניח|4|assume,suppose,expect
pressure|לחץ|4|stress,force,strain
primary|ראשוני/עיקרי|4|main,first,chief
principle|עיקרון|4|rule,belief,standard
prohibit|לאסור|4|ban,forbid,outlaw
promote|לקדם|4|advance,advertise,support
prompt|מיידי/לעורר|4|quick,immediate,induce
proof|הוכחה|4|evidence,verification,confirmation
propose|להציע|4|suggest,offer,advise
prospect|סיכוי/תקווה|4|chance,outlook,possibility
random|אקראי|4|arbitrary,chance,haphazard
rare|נדיר|4|scarce,uncommon,unusual
rate|שיעור/קצב|4|speed,ratio,price
reasonable|הגיוני/סביר|4|sensible,fair,rational
rebel|למרוד/מורד|4|revolt,defy,insurgent
recall|להיזכר|4|remember,recollect,summon
recover|להחלים/להשיב|4|heal,regain,retrieve
refer|להתייחס/להפנות|4|mention,direct,allude
reflect|לשקף/להרהר|4|mirror,ponder,consider
regret|חרטה/להצטער|4|remorse,sorrow,repent
reject|לדחות|4|refuse,decline,dismiss
relate|להתייחס/לספר|4|connect,tell,narrate
release|לשחרר|4|free,liberate,publish
relief|הקלה|4|comfort,ease,respite
relieve|להקל|4|ease,soothe,alleviate
remain|להישאר|4|stay,persist,linger
remedy|תרופה/פתרון|4|cure,treatment,solution
render|להפוך/לספק|4|make,provide,deliver
repair|לתקן|4|fix,mend,restore
replace|להחליף|4|substitute,swap,supersede
represent|לייצג|4|symbolize,depict,stand
reputation|מוניטין|4|name,standing,fame
require|לדרוש|4|need,demand,call
rescue|חילוץ/להציל|4|save,salvage,free
resemble|להידמות|4|look,match,echo
reserve|לשמור/להזמין|4|book,hold,keep
resolve|לפתור/להחליט|4|settle,decide,determination
resource|משאב|4|asset,supply,reserve
respond|להגיב|4|reply,react,answer
restore|לשחזר/להחזיר/לשקם|4|renew,repair,return
restrict|להגביל|4|limit,confine,curb
abate|לדעוך/להירגע|5|subside,lessen,ease
abolish|לבטל (חוק)|5|scrap,eliminate,end
abrupt|פתאומי/חד|5|sudden,curt,sharp
absurd|אבסורדי|4|ridiculous,silly,illogical
abstain|להימנע|5|refrain,decline,forgo
abundance|שפע|5|plenty,wealth,profusion
accelerate|להאיץ|5|speed,hasten,quicken
acclaim|שבחים/לשבח|5|praise,applause,celebrate
accommodate|להכיל/להתאים|5|house,oblige,adapt
accomplice|שותף לפשע|5|partner,collaborator,helper
accrue|להצטבר|5|accumulate,gather,build
acquit|לזכות (בדין)|5|clear,absolve,free
adamant|נחרץ/עקשן|5|firm,unyielding,determined
adept|מיומן|5|skilled,proficient,expert
adhere|להיצמד/לדבוק|5|stick,follow,cling
adjourn|לדחות/לסיים ישיבה|5|postpone,suspend,recess
advent|בוא/הופעה|5|arrival,onset,dawn
affiliate|לשייך/שותף|5|associate,member,link
affluent|עשיר/אמיד|5|wealthy,prosperous,rich
aggregate|סך הכול/לצבור|5|total,sum,combined
agile|זריז|5|nimble,quick,spry
alienate|להרחיק/לנכר|5|estrange,isolate,distance
allegiance|נאמנות|5|loyalty,devotion,fidelity
allude|לרמוז|5|hint,refer,suggest
aloof|מרוחק|5|distant,detached,reserved
amass|לצבור|5|accumulate,hoard,gather
amend|לתקן (חוק)|5|revise,change,correct
amiable|חביב|5|friendly,pleasant,affable
ample|שופע/נרחב/די והותר|5|plentiful,sufficient,generous
anecdote|אנקדוטה|4|story,tale,account
animosity|איבה|5|hostility,hatred,enmity
annex|לספח/נספח|5|attach,add,seize
anonymous|אנונימי|4|nameless,unknown,unidentified
antagonist|יריב/אנטגוניסט|5|enemy,opponent,villain
anticlimax|סיום מאכזב/אכזבה|5|letdown,disappointment,bathos
apprehensive|חושש/חרד|5|nervous,uneasy,worried
apt|הולם/נוטה|5|suitable,likely,fitting
arrogant|יהיר|4|haughty,conceited,proud
ascend|לעלות|5|climb,rise,mount
aspire|לשאוף|5|aim,hope,yearn
assail|לתקוף|5|attack,criticize,bombard
assent|הסכמה|5|agreement,consent,approval
atone|לכפר|5|amend,redeem,repent
attribute|לייחס/תכונה|5|credit,trait,ascribe
austere|חמור סבר/סגפני/פשוט|5|strict,severe,plain
authentic|אותנטי|4|genuine,real,true
avert|למנוע/להסיט|5|prevent,avoid,turn
backlash|תגובת נגד|5|reaction,repercussion,recoil
bankrupt|פושט רגל|4|insolvent,broke,ruined
barren|עקר/שומם|5|infertile,desolate,sterile
beckon|לסמן לבוא/לקרוא|5|signal,gesture,summon
befall|לקרות ל|5|happen,occur,afflict
bequeath|להוריש|5|leave,hand,will
bewilder|לבלבל|5|confuse,perplex,baffle
blatant|בוטה|5|obvious,flagrant,glaring
bleak|קודר/עגום|5|grim,dreary,desolate
blend|לערבב/תערובת|5|mix,combine,merge
blunder|שגיאה גסה|5|mistake,error,gaffe
bolster|לחזק|5|support,boost,strengthen
boost|להגביר/לחזק/דחיפה|4|raise,increase,lift
boycott|חרם|4|ban,refuse,shun
brisk|נמרץ/מהיר|5|quick,lively,energetic
bruise|חבורה|4|injury,mark,wound
bulk|נפח/רוב|5|mass,majority,volume
cease-fire|הפסקת אש|5|truce,armistice,peace
censor|לצנזר|5|ban,cut,suppress
chaos|תוהו ובוהו/כאוס|4|disorder,mayhem,confusion
cherish|לטפח/להוקיר|5|treasure,value,adore
coax|לשדל/לשכנע בעדינות|5|persuade,cajole,wheedle
cognitive|קוגניטיבי|5|mental,intellectual,thinking
collaborate|לשתף פעולה|5|cooperate,team,partner
commence|להתחיל|5|begin,start,open
commend|לשבח|5|praise,compliment,applaud
commodity|סחורה|5|goods,product,item
compassion|חמלה|5|pity,sympathy,mercy
compatible|תואם|5|suited,harmonious,consistent
compile|לקבץ/לערוך|5|collect,gather,assemble
complement|להשלים|5|complete,enhance,match
comply|לציית|5|obey,follow,conform
composure|קור רוח|5|calm,poise,serenity
conceal|להסתיר|5|hide,cover,mask
concise|תמציתי|5|brief,succinct,short
condone|להעלים עין/לסלוח|5|excuse,overlook,forgive
confer|להתייעץ/להעניק|5|consult,grant,bestow
confine|לכלוא/להגביל|5|restrict,imprison,limit
conform|להתאים את עצמו/להתיישר לפי|5|comply,adapt,follow
confront|להתעמת|5|face,challenge,oppose
conserve|לשמר|5|save,preserve,protect
consolidate|לאחד/לבסס|5|merge,strengthen,unify
conspicuous|בולט לעין|5|noticeable,obvious,prominent
conspire|לקשור קשר|5|plot,scheme,collude
constitute|להרכיב/להוות|5|form,make,compose
constrain|להגביל|5|restrict,compel,limit
contemplate|להרהר/לשקול|5|ponder,consider,meditate
contend|להתחרות/לטעון|5|compete,argue,claim
contradict|לסתור/להכחיש|5|deny,oppose,dispute
converge|להתכנס/להתלכד|5|meet,join,unite
convoluted|מסובך/מפותל|5|twisted,complex,tangled
cope|להתמודד|4|manage,survive,handle
cordial|לבבי|5|warm,friendly,genial
counterpart|מקבילה/עמית|5|equivalent,peer,match
cower|להתכווץ מפחד|5|cringe,flinch,quail
credible|אמין|5|believable,plausible,trustworthy
crumble|להתפורר|5|disintegrate,decay,collapse
cunning|ערמומי|5|sly,crafty,wily
curb|לרסן|5|restrain,limit,control
curtail|לקצץ/לצמצם|5|reduce,cut,shorten
dampen|להחליש/להרטיב/לצנן|5|moisten,discourage,reduce
dazzle|להסנוור/להקסים|5|blind,amaze,impress
decipher|לפענח|5|decode,crack,interpret
decisive|מכריע|5|conclusive,determined,crucial
decrepit|רעוע/מוזנח|5|dilapidated,feeble,worn
dedicate|להקדיש|5|devote,commit,pledge
deem|להחשיב/לראות כ|5|consider,judge,regard
defiance|התרסה|5|resistance,rebellion,disobedience
deficit|גירעון|5|shortfall,loss,debt
deflect|להסיט|5|divert,turn,avert
deplete|לדלדל|5|exhaust,drain,use
deplore|לגנות/להצר על|5|condemn,lament,regret
deploy|לפרוס|5|position,use,station
deprive|לשלול|5|strip,deny,rob
descend|לרדת|4|drop,fall,sink
despise|לבוז ל/לתעב|5|loathe,scorn,detest
destitute|חסר כול|5|poor,penniless,needy
detach|לנתק|5|separate,remove,unfasten
deter|להרתיע|5|discourage,prevent,dissuade
detrimental|מזיק|5|harmful,damaging,adverse
devise|להמציא/לתכנן|5|invent,plan,conceive
devout|אדוק|5|pious,religious,committed
diligent|חרוץ|5|hardworking,industrious,careful
disclose|לחשוף|5|reveal,divulge,expose
discord|מחלוקת/צלילים צורמים|5|conflict,strife,disharmony
disdain|בוז|5|scorn,contempt,disregard
dismal|עגום|5|gloomy,dreary,bleak
disperse|להתפזר|5|scatter,spread,dissolve
distort|לעוות|5|twist,warp,misrepresent
distress|מצוקה|5|anguish,suffering,pain
diverse|מגוון|4|varied,assorted,different
divulge|לגלות (סוד)|5|reveal,disclose,leak
dormant|רדום|5|inactive,sleeping,latent
drought|בצורת|4|dryness,shortage,aridity
dubious|מפוקפק|5|doubtful,suspect,questionable
eccentric|מוזר/אקסצנטרי|5|odd,quirky,unconventional
elapse|לחלוף (זמן)|5|pass,slip
elicit|לעורר/להפיק|5|evoke,draw,extract
eloquence|רהיטות|5|fluency,articulateness,persuasiveness
elude|לחמוק מ/להתחמק|5|evade,escape,dodge
embark|לצאת ל/לעלות על/להתחיל|5|begin,board,launch
embed|לשבץ/לשתול|5|implant,fix,insert
eminent|נכבד/דגול|5|distinguished,famous,notable
empathy|אמפתיה|4|understanding,compassion,sympathy
enact|לחוקק|5|legislate,pass,perform
encompass|לכלול|5|include,embrace,cover
enrich|להעשיר|5|improve,enhance,enlarge
ensue|לבוא בעקבות|5|follow,result,arise
entail|לגרור/להצריך|5|involve,require,imply
entice|לפתות|5|tempt,lure,attract
envision|לדמיין/לחזות|5|imagine,picture,foresee
epidemic|מגפה|4|outbreak,plague,pandemic
erode|לשחוק/לכרסם/לסחוף|5|wear,corrode,weaken
erratic|הפכפך/לא סדיר/לא יציב|5|unpredictable,irregular,inconsistent
erupt|לפרוץ|5|burst,explode,flare
evade|להתחמק|5|avoid,dodge,escape
evoke|לעורר (זיכרון)|5|summon,provoke,stir
exempt|פטור|5|excused,free,immune
exert|להפעיל (מאמץ)|5|apply,strain,wield
exhilarating|מרגש/מעורר התלהבות|5|thrilling,invigorating,stimulating
exodus|יציאה המונית|5|departure,flight,migration
expedite|להחיש|5|speed,hasten,accelerate
expel|לגרש|5|eject,banish,dismiss
exquisite|מעודן/יפהפה|5|beautiful,delicate,fine
extinct|נכחד|5|vanished,dead,gone
extravagant|מופרז/בזבזני|5|lavish,wasteful,excessive
fabricate|לפברק/לבדות/לייצר|5|invent,forge,manufacture
facade|חזית/מראית עין|5|front,face,exterior
famine|רעב (המוני)|5|hunger,starvation,scarcity
fatigue|עייפות|4|tiredness,exhaustion,weariness
feeble|חלש|5|weak,frail,puny
feign|להעמיד פנים|5|fake,pretend,simulate
fervent|נלהב|5|passionate,ardent,zealous
fiasco|כישלון חרוץ|5|disaster,flop,debacle
flourish|לשגשג|5|thrive,prosper,bloom
foil|לסכל|5|thwart,frustrate,block
forge|לזייף/לחשל/ליצור|5|fake,counterfeit,shape
forsake|לנטוש|5|abandon,desert,renounce
frantic|מבוהל/נסער/קדחתני|5|frenzied,hectic,desperate
frail|שברירי|5|weak,delicate,feeble
fraud|הונאה|5|scam,deception,swindle
fray|להיפרם/קטטה|5|unravel,wear,brawl
furious|זועם|4|enraged,livid,irate
futile|חסר תועלת|5|useless,pointless,vain
gaudy|צעקני/ראוותני|5|flashy,showy,garish
glaring|בוהק/בוטה|5|dazzling,obvious,blatant
gloomy|קודר|5|dark,depressing,somber
glum|מדוכדך/זעוף|5|sullen,morose,dejected
gorgeous|מהמם|4|stunning,beautiful,lovely
gracious|אדיב/נדיב|5|courteous,kind,polite
grasp|להבין/לאחוז|5|understand,seize,clutch
gratify|להשביע רצון/לשמח|5|please,satisfy,indulge
grim|קודר/עגום/קשה|5|stern,bleak,harsh
gruesome|מזעזע|5|horrific,grisly,ghastly
gullible|פתי/תמים|5|naive,credulous,trusting
haggle|להתמקח|5|bargain,negotiate,barter
haste|חיפזון|5|hurry,speed,rush
haughty|מתנשא|5|arrogant,snobbish,proud
havoc|הרס/תוהו ובוהו|5|chaos,devastation,mayhem
hazardous|מסוכן|5|dangerous,risky,perilous
hamper|להפריע|5|hinder,obstruct,impede
heed|לשעות ל/לשים לב ל|5|notice,obey,mind
hefty|כבד/גדול|5|heavy,sizable,substantial
heritage|מורשת|4|legacy,tradition,inheritance
hilarious|מצחיק מאוד|4|funny,hysterical,amusing
hoard|לאגור|5|stockpile,stash,save
humiliate|להשפיל|5|embarrass,degrade,shame
hurdle|משוכה/מכשול|5|obstacle,barrier,problem
hypothesis|השערה|4|theory,assumption,proposition
illuminate|להאיר|5|light,clarify,brighten
immerse|לטבול/לשקוע ב|5|dip,submerge,absorb
imminent|קרוב/ממשמש ובא|5|impending,looming,approaching
impair|לפגוע/להחליש|5|damage,weaken,harm
impartial|חסר פניות|5|neutral,unbiased,fair
impending|מתקרב/ממשמש ובא|5|looming,approaching,imminent
impetus|תנופה/מניע|5|momentum,drive,stimulus
implement|ליישם|4|execute,carry,apply
implore|להתחנן|5|beg,plead,beseech
impoverish|לרושש|5|bankrupt,deprive,ruin
inaugurate|לחנוך|5|launch,open,initiate
incline|לנטות/שיפוע/מדרון|5|tend,slope,tilt
incur|לספוג/להיגרר ל|5|suffer,sustain,bring
indignant|ממורמר/זועם|5|outraged,resentful,offended
induce|לגרום/לעורר|5|cause,persuade,provoke
inept|לא יוצלח/חסר יכולת|5|clumsy,incompetent,awkward
infamous|ידוע לשמצה/בעל שם רע|5|notorious,disreputable,scandalous
infer|להסיק|5|deduce,conclude,gather
infiltrate|לחדור|5|penetrate,sneak,permeate
ingenious|גאוני/מחוכם|5|clever,inventive,brilliant
inhabit|לגור ב|5|live,occupy,populate
inhibit|לעכב|5|restrain,hinder,suppress
initiate|ליזום|5|begin,start,launch
innate|מולד|5|inborn,natural,inherent
innovative|חדשני|4|original,creative,pioneering
insolent|חצוף|5|rude,impertinent,cheeky
instigate|להסית/ליזום|5|incite,provoke,spur
insulate|לבודד|5|protect,shield,isolate
intact|שלם/ללא פגע|5|whole,undamaged,unbroken
intervene|להתערב|5|interfere,step,mediate
intrigue|לסקרן/מזימה|5|fascinate,plot,scheme
intrude|לפלוש|5|trespass,interrupt,encroach
inundate|להציף|5|flood,overwhelm,swamp
invoke|להפעיל/להסתמך על/לקרוא ל|5|call,cite,summon
irrational|לא הגיוני|5|illogical,absurd,unreasonable
jeopardize|לסכן|5|endanger,risk,threaten
jubilant|צוהל|5|joyful,triumphant,elated
keen|להוט/חד|5|eager,enthusiastic,sharp
lament|להתאבל|5|mourn,grieve,bewail
latent|חבוי/סמוי|5|hidden,dormant,potential
lavish|מפואר/שופע|5|luxurious,extravagant,generous
leverage|מינוף/השפעה|5|influence,advantage,clout
liable|אחראי/עלול|5|responsible,prone,likely
linger|להתמהמה|5|remain,dawdle,loiter
lucrative|רווחי|5|profitable,rewarding,gainful
lurk|לארוב|5|prowl,skulk,hide
mandatory|חובה|4|compulsory,required,obligatory
manifest|להתבטא/גלוי|5|show,display,evident
marginal|שולי|5|minor,slight,peripheral
meager|דל/זעום|5|scanty,limited,sparse
mediate|לתווך|5|arbitrate,negotiate,intervene
mimic|לחקות|5|imitate,copy,mock
minimize|למזער|4|reduce,lessen,downplay
mock|ללעוג|5|ridicule,tease,sneer
momentum|תנופה|5|drive,impetus,speed
morale|מורל|4|spirit,confidence,mood
mourn|להתאבל|5|grieve,lament,sorrow
muddle|בלבול/לבלבל|5|mess,confuse,jumble
negligent|רשלן|5|careless,sloppy,remiss
nimble|זריז/קל תנועה|5|agile,quick,deft
nonchalant|אדיש|5|casual,unconcerned,indifferent
nuance|ניואנס|5|subtlety,shade,detail
oblivious|לא מודע|5|unaware,ignorant,heedless
obscure|לא ברור/לטשטש|5|unclear,hide,vague
obsess|להיות אובססיבי/להעסיק ללא הרף|5|fixate,haunt,preoccupy
ominous|מבשר רעות|5|threatening,sinister,menacing
oppress|לדכא|5|persecute,subjugate,burden
opt|לבחור|5|choose,select,decide
ordeal|ניסיון קשה|5|trial,hardship,suffering
ornate|מפואר/מקושט|5|decorative,elaborate,fancy
oust|להדיח/לגרש|5|expel,remove,topple
outrage|זעם/זעזוע|5|fury,anger,scandal
outwit|להערים על|5|outsmart,trick,overcome
overt|גלוי|5|open,obvious,public
pacify|להרגיע|5|calm,appease,soothe
paramount|עליון/בעל חשיבות עליונה|5|supreme,vital,foremost
partisan|מפלגתי/תומך|5|biased,supporter,devoted
peak|שיא|4|summit,top,climax
penalty|עונש/קנס|4|punishment,fine,sanction
perceptive|חד תפיסה|5|insightful,observant,astute
peril|סכנה|5|danger,risk,hazard
perish|לגווע/למות/לאבוד|5|die,vanish,decay
perplex|לבלבל|5|puzzle,confuse,baffle
pervade|לחלחל/להתפשט|5|permeate,fill,spread
pessimistic|פסימי|4|negative,gloomy,hopeless
pivotal|מרכזי|5|crucial,central,key
placid|שליו|5|calm,peaceful,tranquil
plea|תחינה/טענה|5|appeal,request,petition
plight|מצוקה|5|predicament,difficulty,trouble
plunge|לצלול/לצנוח|5|dive,drop,plummet
ponder|לשקול/להרהר|5|consider,reflect,mull
pose|להציב/להצטלם|5|present,model,position
potent|עוצמתי/חזק|5|powerful,strong,effective
preach|להטיף|5|sermon,lecture,advocate
precede|לבוא לפני/להקדים|5|lead,herald
predecessor|קודם/קודמן|5|forerunner,ancestor,former
preliminary|ראשוני|5|initial,preparatory,introductory
premise|הנחה|5|assumption,basis,proposition
prestige|יוקרה|5|status,esteem,renown
pristine|בתולי/נקי לגמרי/מושלם|5|untouched,spotless,original
probe|לחקור/בדיקה|5|investigate,explore,examine
prolific|פורה|5|productive,fertile,abundant
prone|נוטה|5|likely,inclined,susceptible
propel|להניע|5|drive,push,thrust
prosper|לשגשג|5|thrive,flourish,succeed
provision|אספקה/סעיף/הוראה|5|supply,clause,arrangement
prowess|מיומנות/גבורה|5|skill,expertise,valor
quaint|ציורי/מיושן וחמוד|5|charming,picturesque,odd
quest|מסע חיפוש|5|search,pursuit,mission
rampant|משתולל/מתפשט|5|unchecked,widespread,rife
rationale|הנמקה/רציונל|5|reasoning,logic,justification
reap|לקצור|5|harvest,gain,collect
rebuke|לנזוף|5|scold,reprimand,reproach
recede|לסגת|5|retreat,ebb,withdraw
reckless|פזיז|5|rash,careless,impulsive
refute|להפריך|5|disprove,deny,rebut
reign|שלטון/למלוך|5|rule,monarchy
relentless|בלתי פוסק/עיקש|5|unrelenting,persistent,merciless
relinquish|לוותר על|5|surrender,abandon,release
remnant|שריד|5|remainder,trace,leftover
renounce|לוותר על/להתנער מ|5|reject,abandon
renowned|מפורסם/נודע|5|famous,celebrated,eminent
repel|להדוף/להרתיע|5|repulse,disgust,drive
reprimand|נזיפה|5|scolding,rebuke
repudiate|להכחיש/לדחות|5|reject,disown,deny
reservoir|מאגר|5|supply,tank,store
resolute|נחוש|5|determined,firm,steadfast
restrain|לרסן|5|hold,curb,control
retaliate|להשיב מלחמה/לנקום|5|revenge,respond
retort|תשובה חדה|5|reply,rejoinder,comeback
retrieve|להחזיר/לשלוף/לאחזר|5|recover,fetch,regain
revere|להעריץ|5|worship,respect,honor
revoke|לבטל|5|cancel,withdraw,rescind
ridicule|ללעוג|5|mock,scorn,laugh
rigid|נוקשה|5|stiff,strict,inflexible
rue|להצטער|5|regret,lament,repent
ruthless|חסר רחמים|5|merciless,cruel,callous
abnegation|התנזרות/הקרבה עצמית|6|renunciation,sacrifice
abstruse|סתום/קשה להבנה|6|obscure,esoteric,complex
accolade|הוקרה/ציון לשבח|6|award,honor,praise
acerbic|חד ונוקב|6|sharp,biting,caustic
acumen|חריפות/תבונה|6|insight,shrewdness,judgment
adulation|הערצה/הלל מוגזם|6|worship,flattery,praise
adversary|יריב|5|opponent,enemy,rival
aesthetic|אסתטי|5|artistic,beautiful,visual
affable|אדיב ונעים|6|friendly,genial,amiable
alacrity|זריזות נלהבת|6|eagerness,promptness,readiness
altruism|אלטרואיזם|5|selflessness,generosity,charity
amalgamate|למזג|6|merge,combine,fuse
amenable|פתוח ל/נוח להשפעה|6|agreeable,receptive,compliant
anathema|תועבה/דבר מתועב|6|abhorrence,curse,taboo
animus|איבה/עוינות|6|hostility,hatred
antipathy|סלידה|6|aversion,dislike,hostility
aplomb|קור רוח/ביטחון עצמי|6|poise,composure,assurance
apocryphal|מפוקפק/כנראה בדוי|6|doubtful,fictitious,spurious
approbation|אישור/הסכמה|6|praise,consent
arcane|סתום/נסתר/מסתורי|6|mysterious,esoteric,secret
ardent|נלהב/לוהט|6|passionate,fervent,zealous
artifice|תחבולה|6|trickery,cunning,ruse
ascetic|סגפן/סגפני|6|austere,abstinent,monk
assuage|להרגיע/להקל|6|soothe,relieve,pacify
attenuate|להחליש|6|weaken,reduce,dilute
augment|להגדיל|5|increase,enlarge,boost
auspicious|מבשר טובות/מבטיח|6|promising,favorable,fortunate
avarice|חמדנות|6|greed,covetousness,miserliness
banal|נדוש|6|trite,ordinary,commonplace
beguile|לשבות לב/להונות|6|charm,deceive,captivate
belabor|להרחיב יתר על המידה|6|overdo,harp,overemphasize
beleaguer|לצור על/להציק|6|besiege,harass,plague
bellicose|מלחמתי|6|aggressive,warlike,hostile
bereft|חסר/משולל/שכול|6|deprived,lacking
blithe|קליל/חסר דאגות|6|carefree,cheerful,casual
bombastic|מנופח/רברבני|6|pompous,pretentious,inflated
bucolic|כפרי/פסטורלי|6|rural,pastoral,rustic
burgeon|לפרוח/לצמוח מהר|6|flourish,sprout,expand
cacophony|רעש צורם|6|noise,din,racket
callous|קשוח לב/חסר רגישות|6|heartless,insensitive,cold
candor|גילוי לב|6|honesty,frankness,openness
capitulate|להיכנע|6|surrender,yield,submit
catalyst|זרז/קטליזטור|6|spark,trigger,stimulus
caustic|צורב/עוקצני|6|corrosive,biting,sarcastic
censure|גינוי/להוקיע|6|condemn,criticize,blame
chicanery|תחבולות/הטעיה|6|trickery,deception,fraud
churlish|גס רוח|6|rude,boorish,surly
clemency|חנינה/רחמים|6|mercy,leniency,compassion
cogent|משכנע|6|convincing,compelling,persuasive
cognizant|מודע|6|aware,conscious,informed
commiserate|להשתתף בצער|6|sympathize,console,empathize
compunction|נקיפות מצפון|6|remorse,guilt,regret
conciliate|לפייס|6|appease,placate,soothe
concomitant|נלווה|6|accompanying,attendant,related
confluence|מפגש/התכנסות|6|junction,meeting,merging
connoisseur|מבין/אנין טעם/מומחה|6|expert,aficionado,judge
consternation|תדהמה/בהלה|6|dismay,alarm,anxiety
contrite|מלא חרטה|6|remorseful,sorry,penitent
copious|שופע|6|abundant,plentiful,profuse
cordon|טבעת חסימה/קורדון|6|barrier,line,ring
coterie|חוג סגור/קליקה|6|clique,circle,set
credulous|פתי|6|gullible,naive,trusting
culminate|להגיע לשיא|5|peak,climax,end
dearth|מחסור|6|shortage,scarcity,lack
debacle|כישלון חרוץ|6|disaster,fiasco,collapse
decorum|התנהגות הולמת/נימוסים|6|etiquette,propriety,manners
deleterious|מזיק|6|harmful,damaging,detrimental
demure|צנוע/מסויג|6|modest,reserved,shy
denigrate|להשמיץ|6|belittle,defame,disparage
depravity|שחיתות מוסרית|6|corruption,vice,wickedness
derelict|נטוש/רשלן|6|abandoned,neglectful,dilapidated
desiccate|לייבש|6|dry,dehydrate,parch
desultory|חסר שיטה/ללא התלהבות|6|aimless,random
diatribe|התקפה מילולית|6|tirade,rant,harangue
dichotomy|דיכוטומיה|6|division,split,contrast
diffident|ביישן/חסר ביטחון|6|shy,timid,hesitant
discern|להבחין|6|perceive,detect,recognize
discordant|צורם/לא מתיישב|6|clashing,inharmonious,conflicting
disingenuous|לא כן/צבוע|6|insincere,deceitful,devious
disquiet|אי שקט|6|unease,anxiety,worry
dissemble|להעמיד פנים/להסתיר|6|conceal,pretend,feign
dissent|התנגדות/לחלוק|6|disagreement,objection,protest
dissipate|להתפזר/לבזבז|6|disperse,squander,vanish
dissolute|מופקר|6|debauched,immoral,licentious
distend|להתנפח|6|swell,bloat,expand
divest|לשלול/למכור|6|strip,deprive,sell
docile|צייתן|6|obedient,tame,compliant
dogmatic|דוגמטי|6|rigid,opinionated,doctrinaire
droll|משעשע בעוקצנות|6|amusing,witty,quirky
duplicity|דו פרצופיות/רמאות|6|deceit,treachery
ebb|שפל/לדעוך|6|recede,decline,fade
eclectic|אקלקטי|6|diverse,varied,mixed
edify|לחנך/להעשיר|6|enlighten,instruct,uplift
efficacy|יעילות|6|effectiveness,potency,power
effrontery|חוצפה|6|audacity,cheek,nerve
effusive|משתפך/נלהב מדי|6|gushing,exuberant,demonstrative
egalitarian|שוויוני|6|equal,fair,democratic
elucidate|להבהיר|6|explain,clarify,illuminate
emaciated|כחוש|6|skeletal,gaunt,starved
embroil|לסבך|6|involve,entangle,implicate
eminence|הצטיינות/מעמד רם|6|distinction,prominence,fame
empirical|אמפירי|6|observed,practical,experimental
encumber|להכביד|6|burden,hamper,weigh
enervate|להתיש|6|weaken,exhaust,drain
engender|לגרום/להוליד|6|cause,produce,breed
enmity|איבה|6|hostility,hatred,animosity
ennui|שעמום|6|boredom,tedium,listlessness
epitome|התגלמות|6|embodiment,model,essence
equanimity|שלוות נפש/קור רוח|6|calm,composure,poise
equitable|הוגן|6|fair,just,impartial
eschew|להימנע|6|avoid,shun,abstain
esoteric|אזוטרי/מוכר למעטים|6|obscure,mysterious,specialized
espouse|לתמוך (ברעיון)|6|adopt,embrace,support
eulogy|הספד|6|tribute,speech,funeral
euphemism|לשון נקייה|6|polite,softening,expression
evanescent|חולף|6|vanishing,fleeting,transient
exacting|תובעני|6|demanding,strict,rigorous
exemplary|למופת|6|model,ideal,admirable
exhort|לדרבן/להפציר|6|urge,encourage,implore
exigent|דחוף/תובעני|6|urgent,pressing,demanding
expedient|כדאי/תכליתי|6|convenient,practical,advantageous
expiate|לכפר|6|atone,redeem,repent
extol|לשבח|6|praise,glorify,laud
extraneous|חיצוני/לא רלוונטי|6|irrelevant,external,unrelated
facetious|מתבדח/לא רציני|6|joking,flippant,playful
fallacy|כשל לוגי|6|error,misconception,illusion
fatuous|מטופש/אווילי|6|foolish,inane,silly
fawn|להתרפס/להחניף|6|flatter,grovel,toady
feckless|חסר אחריות/לא יוצלח|6|irresponsible,useless,hopeless
felicitous|הולם/מוצלח|6|apt,fitting
fervor|להט|5|passion,zeal,intensity
fetter|לכבול|6|chain,shackle,restrain
flagrant|בוטה|6|glaring,blatant,outrageous
florid|מסולסל/סמוק|6|ornate,flushed,elaborate
flout|להפר בגלוי/לזלזל ב|6|defy,disregard,scorn
foment|לחרחר/ללבות|6|incite,stir,provoke
forbearance|סבלנות/איפוק|6|patience,restraint,tolerance
forlorn|עזוב/אומלל|6|abandoned,hopeless,lonely
fortitude|עמידות נפשית|6|courage,resilience,strength
fractious|סורר/רגזן|6|unruly,irritable,quarrelsome
frenetic|קדחתני|6|frantic,feverish,hectic
furtive|חשאי|6|sly,secretive,sneaky
garrulous|פטפטן|6|talkative,chatty,verbose
genial|נעים הליכות|6|friendly,cheerful,warm
germane|רלוונטי|6|relevant,pertinent,applicable
glib|רהוט אך שטחי|6|slick,smooth,insincere
gluttony|זלילה/גרגרנות|6|greed,overeating,excess
grandiloquent|מליצי|6|pompous,flowery,bombastic
gratuitous|מיותר/בחינם|6|unnecessary,free,unwarranted
guile|ערמה|6|cunning,craftiness,deceit
halcyon|שליו/ימים טובים|6|peaceful,golden,calm
harangue|נאום תוקפני|6|rant,tirade,lecture
haphazard|אקראי/רשלני|6|random,careless,disorganized
harbinger|מבשר|6|herald,sign,omen
hegemony|הגמוניה|6|dominance,control,supremacy
heresy|כפירה|6|blasphemy,dissent,unorthodoxy
hubris|היבריס/גאוות יתר|6|arrogance,pride,conceit
iconoclast|מנפץ אלילים|6|rebel,dissenter,radical
ignominy|ביזיון|6|disgrace,shame,humiliation
immutable|בלתי משתנה|6|fixed,permanent,unchanging
impassive|חסר הבעה|6|expressionless,stoic,unmoved
impecunious|חסר פרוטה|6|poor,penniless,broke
imperious|שתלטני/מתנשא|6|domineering,bossy,commanding
impervious|חסין/אטום|6|immune,resistant,impenetrable
implacable|בלתי מתפייס|6|unforgiving,relentless,merciless
impugn|לערער על|6|challenge,question,attack
incipient|בראשיתי|6|beginning,emerging,nascent
incongruous|לא הולם|6|inappropriate,absurd,mismatched
indefatigable|בלתי נלאה|6|tireless,untiring,persistent
indigent|עני מרוד|6|poor,needy,destitute
indomitable|בלתי מנוצח|6|unconquerable,invincible,unyielding
inexorable|בלתי נמנע/בלתי מתפשר|6|relentless,unstoppable,inevitable
inimical|עוין/מזיק|6|hostile,harmful,unfriendly
inordinate|מופרז|6|excessive,extreme,undue
insipid|תפל|6|bland,dull,flavorless
insouciant|חסר דאגות|6|carefree,nonchalant,unconcerned
intractable|עקשן/קשה לטיפול|6|stubborn,unmanageable,obstinate
inure|להרגיל|6|accustom,harden,toughen
inveterate|מושבע/מושרש|6|habitual,chronic,ingrained
irascible|רגזן|6|irritable,testy
itinerant|נודד|6|wandering,traveling,nomadic
jingoism|לאומנות קיצונית|6|nationalism,chauvinism,patriotism
jocular|בדחני|6|joking,humorous,playful
languid|נינוח/חסר אנרגיה|6|slow,listless,relaxed
largesse|נדיבות|6|generosity,bounty,gift
lassitude|תשישות|6|weariness,fatigue,lethargy
lenient|סלחני/מקל|5|merciful,tolerant,easygoing
levity|קלות דעת|6|humor,frivolity,lightheartedness
licentious|מופקר|6|promiscuous,immoral,lewd
lucid|בהיר|5|clear,rational,coherent
lugubrious|קודר|6|mournful,gloomy,somber
malleable|ניתן לעיצוב/גמיש|6|pliable,flexible,adaptable
maudlin|רגשני יתר על המידה|6|sentimental,tearful,mawkish
mawkish|סנטימנטלי|6|sentimental,sappy,cloying
mellifluous|ערב לאוזן/מתוק|6|sweet,melodious,smooth
mendacious|שקרן/שקרי|6|lying,dishonest,untruthful
mercurial|הפכפך|6|fickle,changeable,volatile
misanthrope|שונא אדם|6|cynic,loner,pessimist
mollify|להרגיע|6|calm,pacify,soothe
morose|זעוף/קודר|6|gloomy,sullen,sulky
multifarious|רב גוני|6|diverse,varied,many
munificent|נדיב|6|generous,lavish,bountiful
myriad|אינספור|5|countless,many,numerous
nadir|שפל|6|bottom,lowest,depths
nascent|מתהווה/בראשית דרכו|6|emerging,budding,developing
nebulous|מעורפל|6|vague,hazy,unclear
nepotism|נפוטיזם|6|favoritism,bias,cronyism
nomenclature|מינוח|6|terminology,naming,vocabulary
nonplussed|מבולבל/נבוך|6|baffled,perplexed,confused
nostalgia|נוסטלגיה|4|longing,reminiscence,yearning
noxious|מזיק|6|harmful,toxic,poisonous
obdurate|עיקש|6|stubborn,hardened,unyielding
oblique|עקיף/משופע|6|indirect,slanting,evasive
obstreperous|רעשני/סורר|6|noisy,unruly,rowdy
odious|מתועב|6|hateful,repulsive,detestable
officious|מתערב|6|meddling,bossy,interfering
onerous|מכביד|6|burdensome,heavy,taxing
opprobrium|קלון|6|disgrace,scorn,shame
opulent|מפואר|6|luxurious,rich,lavish
ostracize|להחרים/להדיר|6|exclude,shun,banish
palatable|נעים לחיך|6|tasty,acceptable,pleasant
palpable|מוחשי|6|tangible,obvious,touchable
panacea|תרופת פלא|6|remedy,solution
paragon|מופת|6|model,ideal,exemplar
parsimonious|קמצן|6|stingy,miserly,frugal
pathos|פתוס|6|sadness,poignancy,emotion
pedantic|פדנטי|6|nitpicky,fussy,scholarly
penchant|נטייה|6|inclination,fondness,liking
perfidy|בגידה|6|treachery,betrayal,disloyalty
pertinent|רלוונטי|6|relevant,applicable,germane
petulant|נרגן/מתבכיין|6|sulky,peevish,childish
phlegmatic|קר רוח|6|calm,stoic,unemotional
pithy|תמציתי|6|concise,succinct,terse
placate|לפייס|6|appease,pacify,calm
platitude|קלישאה/אמירה נדושה|6|cliche,truism,banality
plethora|שפע|6|abundance,excess,glut
poignant|נוגע ללב|5|touching,moving,emotional
pompous|מנופח|6|arrogant,pretentious
portent|אות/סימן מבשר|6|omen,sign,warning
pragmatism|פרגמטיות|5|practicality,realism
precipitate|לזרז/לחולל/פזיז|6|hasten,hasty,rash
predilection|נטייה|6|preference,bias,fondness
preposterous|מגוחך|6|absurd,ridiculous,ludicrous
presumptuous|חצוף/יומרני|6|bold,arrogant,forward
probity|יושר|6|integrity,honesty,uprightness
prodigal|בזבזן/פזרן|6|wasteful,spendthrift,extravagant
profligate|פזרן|6|wasteful,squandering,reckless
propensity|נטייה|6|tendency,inclination,leaning
propitious|נוח/מבטיח|6|favorable,auspicious,timely
prosaic|פרוזאי/יומיומי|6|dull,mundane,unimaginative
protean|משתנה תדיר/רב פנים|6|versatile,changeable,adaptable
pugnacious|תוקפני|6|combative,argumentative,belligerent
punctilious|קפדן|6|meticulous,exacting,scrupulous
pusillanimous|פחדן|6|cowardly,timid,fearful
quagmire|ביצה/סבך|6|swamp,predicament,mess
querulous|מתלונן|6|complaining,whining,grumpy
quixotic|אידיאליסטי ולא מעשי|6|idealistic,impractical,romantic
rancor|טינה|6|bitterness,resentment,spite
rapacious|רודף בצע|6|greedy,predatory,grasping
recant|לחזור בו|6|retract,renounce,withdraw
recondite|סתום/עמוק|6|obscure,arcane,esoteric
rectitude|יושרה|6|righteousness,morality,integrity
redolent|מזכיר/ריחני|6|reminiscent,fragrant,evocative
remiss|רשלן|6|negligent,careless,lax
reproach|תוכחה|5|criticism,blame,rebuke
repose|מנוחה|6|rest,calm,tranquility
rescind|לבטל|6|revoke,cancel,repeal
reticence|שתקנות/איפוק|6|reserve,restraint,silence
reverent|מלא יראת כבוד|6|respectful,worshipful,solemn
rhetoric|רטוריקה|5|oratory,eloquence,speech
risible|מגוחך|6|laughable,absurd,ridiculous
rudimentary|בסיסי|6|basic,primitive,elementary
sagacious|נבון|6|wise,shrewd,astute
salient|בולט|6|prominent,noticeable,striking
salubrious|בריא|6|healthy,wholesome,beneficial
sardonic|לעגני|6|mocking,sarcastic,cynical
satiate|להשביע|6|satisfy,fill,sate
scrutinize|לבחון בדקדקנות|5|examine,inspect,analyze
sequester|לבודד|6|isolate,seclude,confiscate
servile|עבדותי|6|submissive,obsequious,slavish
solace|נחמה|6|comfort,consolation,relief
solicitous|דואג/מתחשב|6|concerned,attentive,caring
somnolent|מנומנם/רדום|6|sleepy,drowsy,dozy
sophistry|פלפול|6|fallacy,casuistry,quibble
soporific|משרה שינה|6|sedative,drowsy
sporadic|ספורדי|5|occasional,intermittent,scattered
squalid|מלוכלך/עלוב|6|filthy,wretched,sordid
staunch|נאמן/איתן|6|loyal,steadfast,firm
stoic|סטואי|5|impassive,calm,unflinching
strident|צורם|6|harsh,shrill,loud
sublime|נשגב|6|majestic,glorious,lofty
succinct|תמציתי|5|brief,concise,pithy
supercilious|מתנשא|6|haughty,condescending,arrogant
supplant|להחליף/לדחוק|6|replace,displace,oust
sycophant|חנפן|6|flatterer,toady
taciturn|שתקן|6|silent,reserved,quiet
tangential|משני/לא ממוקד|6|peripheral,irrelevant,divergent
temerity|חוצפה|6|audacity,boldness,nerve
tenuous|רופף/קלוש|6|weak,flimsy,slight
terse|קצר וחד/תמציתי|6|curt,brief,abrupt
torpid|רדום|6|sluggish,lethargic,inactive
tractable|צייתן|6|manageable,docile,compliant
transient|חולף|6|temporary,fleeting,passing
trenchant|חד/נוקב|6|incisive,sharp,penetrating
truculent|תוקפני|6|aggressive,defiant,belligerent
turbid|עכור|6|muddy,cloudy,murky
umbrage|עלבון/פגיעה|6|offense,resentment,annoyance
unctuous|מתחנף|6|oily,smarmy,ingratiating
untenable|בלתי ניתן להגנה|6|indefensible,unsustainable,unsound
upbraid|לגער|6|scold,reprimand,rebuke
vacillate|להסס/להתנדנד|6|waver,hesitate,dither
vapid|תפל|6|bland,dull,lifeless
veracity|אמיתות/כנות|6|truthfulness,honesty,accuracy
verbose|ארכני/רב מלל|6|wordy,rambling
vexation|רוגז|6|annoyance,irritation,frustration
vicissitude|תהפוכות|6|change,upheaval,fluctuation
vilify|להשמיץ|6|slander,defame,malign
vindictive|נקמני|6|vengeful,spiteful,revengeful
virulent|ארסי/חריף|6|toxic,venomous,hostile
vitriolic|צורב|6|bitter,caustic,scathing
vociferous|קולני|6|loud,vocal,clamorous
voracious|רעבתן|6|ravenous,insatiable,greedy
wanton|בלתי מרוסן/מופקר|6|reckless,gratuitous,unprovoked
winsome|מקסים|6|charming,engaging,appealing
wistful|מלא כמיהה/נוגה|6|longing,nostalgic,yearning
wrath|זעם|6|anger,fury,rage
zealot|קנאי|5|fanatic,extremist,enthusiast
`;
