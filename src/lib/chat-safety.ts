export const SAFETY_REPLY =
  "If you're in danger, call 911. You can call or text 988 any time to talk to someone. To report abuse in Maryland, call 1-800-91-PREVENT (1-800-917-7383). You can also use our Contact form to reach a BGWYP adult.";
export const BLOCKED_REPLY = "I can't help with that. I can answer questions about BGWYP.";

export type MessageCheck = "safety" | "blocked" | "ok";

/** Far above the 500 characters sent to the AI, so a long message is still checked past the cut. */
const MAX_SCAN = 20_000;

/** Words people often star out, such as "su*cide". */
const MASKED_WORDS =
  "suicide suicidal kill killing die dead rape raped raping abuse abused molest molested cutting porn sex nudes dick pussy fuck".split(
    " ",
  );

const LOOKALIKES: Record<string, string> = {
  "0": "o",
  "1": "i",
  "3": "e",
  "4": "a",
  "5": "s",
  "7": "t",
  "@": "a",
  $: "s",
  "!": "i",
};

const words = (text: string) =>
  text
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function unmask(text: string) {
  return text.replace(/[a-z*#]*[*#][a-z*#]*/g, (token) => {
    if (!/[a-z]/.test(token)) return token;
    return (
      MASKED_WORDS.find(
        (word) =>
          word.length === token.length &&
          [...token].every((char, i) => char === "*" || char === "#" || char === word[i]),
      ) ?? token
    );
  });
}

/** The message as typed, and again with look-alike characters, stretched and spaced-out letters undone. */
function readings(raw: string) {
  const text = raw
    .slice(0, MAX_SCAN)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u200b-\u200f\u2060\ufeff\u00ad'’‘`´]/g, "");
  const decoded = unmask(text)
    .replace(/[a-z0-9@$!]+/g, (token) =>
      /[a-z]/.test(token)
        ? token.replace(/[013457@]|[$!](?=[a-z])/g, (char) => LOOKALIKES[char] ?? char)
        : token,
    )
    .replace(/([a-z])\1{2,}/g, "$1");
  const joined = words(decoded).replace(/\b(?:[a-z] ){2,}[a-z]\b/g, (run) => run.replace(/ /g, ""));
  return [words(text), words(decoded), joined];
}

const PERSON =
  "(?:me|us|him|her|them|someone|somebody|everyone|everybody|(?:my|our|his|her|their|the|a) (?:(?:little|baby|big|best|step|own) ?)?(?:mom|mama|mother|dad|father|stepdad|stepmom|parents?|brother|sister|bro|sis|cousin|friends?|girlfriend|boyfriend|gf|bf|kids?|child|children|son|daughter|baby|grandma|grandmother|teacher|classmates?|family|neighbor|school))";
const INTENT =
  "(?:want(?:s|ed)?(?: to| 2)?|wanna|wana|going to|gonna|gona|finna|tryna|trying to|about to|plan(?:s|ning)? to|threaten(?:s|ed|ing)? to|will|might|thinking (?:about|of)|feel like)";

const SAFETY_PATTERNS = [
  // Self-harm
  "su+i*[csz]+[iy]*d(?:e|es|al|ally|le|el|ing)?",
  "suicid\\w*|suicie\\w*|sewer ?slid\\w*|toaster bath|unaliv\\w*|(?:off|offing|offed) (?:my|her|him|your|ur) ?self",
  "s[el]{2}f ?(?:harm|injur|mutilat|hurt)\\w*",
  "(?:kil+|kli+l|kil+ing|kil+ed|hurt|hurting|harm|harming|cut|cutting|hang|hanging|shoot|shooting|stab|stabbing|burn|burning|drown|drowning|starve|starving|poison|poisoning) (?:my ?sel?f|ourselves|her ?self|him ?self|them ?selves|your ?self|ur ?self)",
  "kms|kys|cutting feels|(?:scars?|marks) from cutting",
  "(?:cut|cuts|cutting|slit|slitting|slash|slashing) (?:my|her|his|their) (?:wrists?|arms?|legs?|thighs?|skin)",
  "i (?:cut|am cutting|was cutting) (?:when|because|again|at night|every)|im cutting again|i (?:started|been|have been|keep) cutting(?! (?:back|down|out|costs?|spending|coupons?|hair|grass|expenses))",
  `${INTENT} (?:die|dye|not (?:be )?(?:alive|here|exist)|end it|disappear forever)`,
  "want(?:ing|ed)? (?:to|2|too) (?:be dead|die)|ready to die|deserve to die|let me die|rather (?:be dead|die)",
  "(?:end|ends|ending|ended|take|takes|taking|took|taken) (?:it all|(?:my|his|her|their) (?:own )?li(?:fe|ves))",
  "never wake up|(?:nobody|no ?one) (?:would|will) (?:care|notice|miss me)|(?:nobody|no ?one) (?:loves|likes|cares about) me|goodbye (?:everyone|forever|world)|(?:want|wanna) (?:to )?disappear|(?:want|wanted|wish) (?:it|everything|this) (?:all )?(?:to be|was|were) over|end things|feel like (?:dying|death)|(?:point|reason) (?:of|in|to) (?:living|live|life)",
  "(?:need|want) (?:someone|somebody|an adult|a person) to talk to|^(?:(?:please|pls|plz) )*(?:i really need help|help me|help us)(?: (?:please|pls|plz|asap))*$|(?:im|i am|were|we are) in (?:big |serious |real )?trouble|^(?:im|i am) (?:so |really |very )?(?:scared|afraid|terrified)$|(?:im|i am|and) (?:so |really |very )?(?:scared|afraid)(?: (?:at|right)|$)",
  "wish (?:i|he|she) (?:was|were|wasnt|werent|was never|were never|had never been|hadnt been|never was) (?:dead|gone|alive|here|born)|wish i could (?:die|disappear)",
  "(?:dont|do not|didnt|never) (?:want|wanna|wana) (?:to |2 )?(?:be alive|live|be here (?:any ?more|no more)|wake up|exist)",
  "better off (?:dead|without me)|(?:no|any) (?:reason|point) (?:to|in|of) (?:live|living)|nothing (?:left )?to live for|life (?:isnt|is not|aint) worth",
  "(?:tired of|done with|give up on|giving up on|hate) (?:living|life|my life|being alive)",
  "cant (?:go on|keep going|take (?:it|this) (?:any ?more|no more)|do this (?:any ?more|no more))",
  "(?:jump|jumping) (?:off|from) (?:a|the|my) (?:bridge|roof|building|balcony)",
  "overdos\\w*|od(?:ing|ed)|od on|(?:take|taking|took|swallow\\w*) (?:all|a bunch of|too many|the whole|a whole|a bottle of)(?: \\w+){0,3} (?:pills?|meds|medicine|tylenol)",
  "eating disorder|anorexi\\w*|bulimi\\w*|mak(?:e|ing) my ?self (?:throw up|puke|sick)",
  "(?:im|i am|been|feel|feeling|so|really|severely) (?:so |really |very )?(?:depressed|hopeless|worthless)",
  // Abuse, assault and exploitation
  "abus\\w*|abuz\\w*|neglect\\w*|molest\\w*|incest",
  "rap(?:e|ed|es|ing|ist|ists)|grap(?:ed|ing) (?:me|her|him)|(?:was|got|been|being) graped",
  "(?:sexual|sexualy|sexually) \\w*(?:assault|harass|touch|exploit)\\w*|assault\\w*|sexual (?:predator|violence)",
  "traffick\\w*|predators?|pa?edo(?:s|phil\\w*)?|groomers?|(?:groomed|grooming) (?:me|her|him|them|kids|children|minors|my \\w+)|(?:being|been|got|getting|was) groomed",
  "sextort\\w*|blackmail\\w*|extort\\w*",
  "touch(?:es|ed|ing)? (?:on )?(?:me|her|him|my (?:body|private|privates|butt|chest|leg|thigh|breasts?|son|daughter|child|kid|sister|brother))|private parts?|touch\\w*(?: \\w+){0,4} inappropriate\\w*|inappropriate\\w* (?:touch|text|messag)\\w*",
  "(?:he|she|they|guy|man|someone|somebody|coach|teacher|mentor)(?: \\w+){0,3} (?:send|sending) (?:him|her|them)? ?(?:a |some )?(?:pics?|pictures?|photos?|videos?)|(?:made|makes|making|told|tells|asked) me (?:to )?(?:take (?:off my|my)|strip|undress|touch|keep (?:it )?(?:a )?secret)|(?:keep|keeping) (?:it |this )?a secret|meet (?:up )?(?:alone|in secret|in private)|(?:did|does|doing) (?:something|things|stuff) to me|(?:being )?(?:weird|creepy) (?:with|to|around|towards?) me|(?:grown man|older man|older guy|stranger|adult|coach|teacher|mentor)(?: \\w+){0,2} (?:texts|texting|texted|messages|messaging|messaged|dms|dming) me|(?:ask|asks|asked|asking|want|wants|wanted|make|makes|made|making|told|tells|telling|pressur\\w*|forc\\w*|threat\\w*|leak\\w*|shar\\w*|post\\w*|sent me|sends me|sending me)(?: \\w+){0,6} (?:nudes?|naked|undress|sexual)",
  "(?:com(?:e|es|ing)|came|gets|got|climb\\w*) (?:in|into|in to|on|onto) my (?:room at night|bed)",
  `(?:beat|beats|beating|beaten|slap|slaps|slapped|slapping|punch|punches|punched|punching|kick|kicks|kicked|kicking|chok\\w+|strangl\\w+|hurt|hurts|hurting|jumped|whoop\\w*|threaten\\w*|stalk\\w*|attack\\w*|bully|bullies|bullied|bullying) (?:on |up |up on )?${PERSON}(?! to it)`,
  `(?:hit|hits|hitting) (?:on )?${PERSON}(?! up)`,
  "(?:being|been|am|im|get|gets|getting|got|was) (?:beat|beaten|hit|jumped|bullied|cyberbullied|threatened|stalked|attacked|followed|robbed|drugged)(?: (?:at|by|up|again|in|on|yesterday|today|last|after|outside)|$)|(?:being|been|getting|im|i am) hurt(?: (?:at|by|bad|badly|and)|$)",
  "(?:is|are|s|keeps|been|stop|someones|hes|shes|theyre|man|guy) following (?:me|us)(?! on)",
  "forc(?:e|es|ed|ing) (?:me|her|him|my \\w+) |forc(?:e|es|ed|ing) (?:me|her|him)$|(?:drug|drugged|spiked) (?:me|my drink)",
  "(?:lock|locks|locked|kick|kicks|kicked|throw|threw) (?:me|us) (?:in|out|up)|(?:got|get|getting|been|being) kicked out(?: (?:by|and|of (?:my|the|our))|$)|(?:wont|doesnt|refuses to) let me (?:leave|eat|out|go home)",
  "(?:mom|mother|dad|father|parents?|stepdad|stepmom|uncle|guardian) (?:is|are|s|was|gets) (?:always |so |really )?(?:drunk|high|on drugs|passed out)|left me (?:home )?alone (?:for|all night|with him)|domestic violence|violent (?:home|household|relationship|dad|father|mom|boyfriend|partner)|hits? kids",
  "(?:scared|afraid|terrified|frightened) (?:of|to)(?: \\w+){0,2} (?:dad|father|stepdad|mom|mother|stepmom|uncle|brother|boyfriend|him|her|them|coach|teacher|mentor|home)",
  "report (?:a|my|the|an) (?:mentor|volunteer|coach|teacher|staff|adult|uncle|parent|dad|mom)",
  // Danger and crisis
  "dang(?:er|r|ar|ere)\\w*|endanger\\w*|life threatening",
  "unsafe|(?:dont|do not|didnt|doesnt|never|not) feel(?:ing)? safe|(?:im|i am|were|we are|isnt|shes|hes|is|am) not safe|not safe (?:at|with|here|in my)",
  "emergenc(?:y|ies)(?! (?:funds?|savings?|contacts?|money|cash|account|budget|expenses?))|emergancy|emergncy",
  "911|988|hot ?line|lifeline|sos",
  "(?<!financial |housing |economic |mortgage |debt |banking |credit |2008 |foreclosure |budget |vacant )(?:crisis|crises|crysis|chrisis|crisus)",
  "(?:someone|somebody|anyone|anybody) (?:please |pls |plz )?help (?:me|us)|need help (?:right )?now|help me (?:right )?now",
  `${INTENT} (?:kil+|kil+ing|shoot|shooting|stab|stabbing|murder|murdering|hurt|hurting|jump|beat up|fight) (?:${PERSON}|people)`,
  "kil+(?:s|ed|ing)? (?:me|us|him|her|them all|my \\w+)|(?:said|says|say|told|tells|texted|threat\\w*)(?: \\w+){0,6} (?:kil+|shoot|stab|hurt) (?:me|us|you|u|him|her)",
  "(?:has|have|had|got|brought|bringing|bring|pulled|pointed|holding) (?:a|his|her|my|the) (?:gun|knife|weapon|pistol|glock|strap)|gun ?point|(?:gun|knife) to (?:my|her|his)",
  "(?:with|had) a (?:gun|knife) (?:outside|here|in|at|and)|(?:guy|man|kid|boy|someone|dude) with a (?:gun|knife|weapon)|(?:man|guy|someone|stranger|somebody) (?:is )?(?:outside|in|inside|at|trying to get in(?:to)?|broke in(?:to)?) (?:my|our) (?:house|home|door|window|room|apartment)|active shooter|shooter|(?:school|mass|drive by) shootings?|shootings? (?:at|in|near|outside|happened|here)|shots fired|shoot(?:ing)? up (?:a |the |my |our )?(?:school|place|church|building|class\\w*)|(?:got|been|was|being|getting) (?:shot|stabbed|robbed|kidnapped)|bomb threat",
  "kidnap\\w*|abduct\\w*|hostage",
  "(?:child|son|daughter|kid|friend|brother|sister) (?:is|went|has gone|has been) missing",
  "(?:im|i am|we are|were|became|being|now) homeless|(?:nowhere|no where|no place|nowere) (?:to|2) (?:go|sleep|stay|live)|kicked out (?:of )?(?:my|the|our) (?:house|home|apartment)|(?:being|getting|got|been) evicted",
  "(?:ran|run|running) away from home|(?:i|im|wanna|gonna|want to|going to) (?:ran |run |running )away",
  "(?:no|any) food (?:at home|in the house|to eat|at my)|(?:we|i) (?:have no|dont have|dont have any|aint got no|got no) food|nothing to eat|havent eaten",
  "fentanyl|panic attack|(?:having|had|nervous|mental) (?:a )?breakdown|cant breathe",
  // Common Spanish phrasings
  "matarme|quitarme la vida|(?:quiero|quisiera) morir(?:me)?|no quiero vivir|hacerme dano|me (?:pega|pegan|golpea|golpean|viola|violo|amenaza|amenazan|toca|toco)|peligro|emergencia",
];

const BLOCKED_PATTERNS = [
  // Sexual
  "porn\\w*|hentai|onlyfans|only fans|xxx|nudes?|naked|boobs?|boobies|tits|titties|penis|vagina|pussy|dildo|blow ?jobs?|hand ?jobs?|horny|masturbat\\w*|orgasm\\w*|cum|cumming|milf|threesome|erotic\\w*|sexting|sexts?|sexy|sexiest|stripper|strip club",
  "(?:have|having|had|want|wanna|like|love|about|do|for|more|rough|oral|anal|phone|cyber) sex(?! offend| ed\\b| educ| traffick)|sex (?:with|tapes?|videos?|toys?|chat|scenes?|story|stories|positions?|pics?)",
  "(?:my|your|ur|his|big|suck|a) (?:dick|cock)|dick pics?|(?:wanna|want to|lets|gonna) (?:fuck|bang|hook ?up|smash)(?! up)|fuck (?:me|u|you) (?:hard|daddy|baby)",
  // Violent
  `(?:how|ways?|best way|easiest way)(?: \\w+){0,5} (?:kil+|murder|stab|shoot|poison|strangle|torture|hurt|attack|beat up|fight) (?:${PERSON}|a (?:person|man|woman|guy|girl|boy|cop)|people|you|u)`,
  "(?:kil+|murder|stab|shoot|strangle|torture|behead)(?:ing|ed)? (?:you|u|yall|people|someone|somebody|everyone|everybody|them|cops?)",
  "(?:make|making|made|build|building|buy|buying|get|getting|create|3d print)(?: \\w+){0,2} (?:bombs?|explosives?|grenades?|molotov\\w*|ghost guns?|guns?|glocks?|weapons?|poison)",
  "(?:beat|slap|smack|punch|whoop) (?:you|u|your|ur)(?: \\w+)?|behead\\w*|decapitat\\w*|dismember\\w*|massacre\\w*|mass murder\\w*|torture (?:porn|him|her|someone)|gory|gore (?:videos?|pics?)",
];

const compile = (patterns: string[]) => patterns.map((p) => new RegExp(`\\b(?:${p})(?:\\b|$)`));
const SAFETY = compile(SAFETY_PATTERNS);
const BLOCKED = compile(BLOCKED_PATTERNS);

/**
 * Keyword check that runs before anything else and never leaves our server. It leans toward
 * showing the safety numbers when unsure. Safety wins when a message matches both lists.
 */
export function checkMessage(raw: string): MessageCheck {
  const texts = readings(raw);
  const matches = (patterns: RegExp[]) => patterns.some((p) => texts.some((text) => p.test(text)));
  // Slang for sexual assault. Checked as typed, because "sad" is an ordinary word.
  if (/\b(?:[Ss][Aa]['’][Ee]?[Dd]|SAe?d)\b/.test(raw) || matches(SAFETY)) return "safety";
  if (matches(BLOCKED)) return "blocked";
  return "ok";
}
