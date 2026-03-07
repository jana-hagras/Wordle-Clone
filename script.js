const FALLBACK_WORDS = [
    'ABOUT', 'ABUSE', 'ADMIT', 'ADOPT', 'ADULT', 'AFTER', 'AGAIN', 'AGENT',
    'AGREE', 'AHEAD', 'ALARM', 'ALBUM', 'ALERT', 'ALIEN', 'ALIGN', 'ALIVE',
    'ALLOW', 'ALONE', 'ALONG', 'ALTER', 'ANGEL', 'ANGER', 'ANGLE', 'ANGRY',
    'APART', 'APPLE', 'APPLY', 'ARENA', 'ARGUE', 'ARISE', 'ARRAY', 'ARROW',
    'ASIDE', 'ASSET', 'AVOID', 'AWAKE', 'AWARD', 'AWARE', 'BEACH', 'BEGAN',
    'BEGIN', 'BEING', 'BELOW', 'BENCH', 'BILLY', 'BIRTH', 'BLACK', 'BLADE',
    'BLAME', 'BLANK', 'BLAST', 'BLEED', 'BLEND', 'BLESS', 'BLIND', 'BLINK',
    'BLOCK', 'BLOOD', 'BLOWN', 'BOARD', 'BOOST', 'BOOTH', 'BOUND', 'BRAIN',
    'BRAND', 'BRAVE', 'BREAD', 'BREAK', 'BREED', 'BRIEF', 'BRING', 'BROAD',
    'BROKE', 'BROWN', 'BUILD', 'BUYER', 'CABLE', 'CALIF', 'CARRY', 'CATCH',
    'CAUSE', 'CHAIN', 'CHAIR', 'CHALK', 'CHAMP', 'CHANT', 'CHAOS', 'CHARM',
    'CHART', 'CHASE', 'CHEAP', 'CHEAT', 'CHECK', 'CHEEK', 'CHEER', 'CHESS',
    'CHEST', 'CHIEF', 'CHILD', 'CHINA', 'CHOSE', 'CIVIL', 'CLAIM', 'CLAMP',
    'CLASH', 'CLASS', 'CLEAN', 'CLEAR', 'CLICK', 'CLIFF', 'CLIMB', 'CLOCK',
    'CLOSE', 'CLOTH', 'CLOUD', 'CLOWN', 'COACH', 'COAST', 'COLON', 'COLOR',
    'COUCH', 'COULD', 'COUNT', 'COURT', 'COVER', 'CRACK', 'CRAFT', 'CRASH',
    'CRAZY', 'CREAM', 'CRIME', 'CRISP', 'CROSS', 'CROWD', 'CROWN', 'CRUEL',
    'CRUSH', 'CURVE', 'CYCLE', 'DAILY', 'DANCE', 'DEALT', 'DEATH', 'DEBUT',
    'DECAL', 'DECAY', 'DECOR', 'DELAY', 'DELTA', 'DENSE', 'DEPTH', 'DERBY',
    'DETER', 'DOUBT', 'DOZEN', 'DRAFT', 'DRAIN', 'DRANK', 'DRAPE', 'DRAWN',
    'DREAM', 'DRESS', 'DRIED', 'DRIFT', 'DRILL', 'DRINK', 'DRIVE', 'DROWN',
    'DWELL', 'EAGER', 'EAGLE', 'EARLY', 'EARTH', 'EASEL', 'EASED', 'EATER',
    'EIGHT', 'ELBOW', 'ELDER', 'ELECT', 'ELITE', 'EMAIL', 'EMPTY', 'ENEMY',
    'ENJOY', 'ENTER', 'ENTRY', 'EPOCH', 'EQUAL', 'EQUIP', 'ERASE', 'ERECT',
    'ERROR', 'ERUPT', 'ESSAY', 'ETHER', 'EVENT', 'EVERY', 'EVICT', 'EXACT',
    'EXALT', 'EXCEL', 'EXERT', 'EXILE', 'EXIST', 'EXTRA', 'EXUDE', 'FABLE',
    'FACED', 'FACET', 'FADED', 'FAITH', 'FAKER', 'FALSE', 'FAMED', 'FANCY',
    'FATAL', 'FAULT', 'FAVOR', 'FEAST', 'FEATS', 'FIBER', 'FIELD', 'FIEND',
    'FIERY', 'FIFTH', 'FIFTY', 'FIGHT', 'FINAL', 'FINCH', 'FIRED', 'FIRST',
    'FIXED', 'FIZZY', 'FLACK', 'FLAIL', 'FLAIR', 'FLAKE', 'FLAME', 'FLANK',
    'FLARE', 'FLASH', 'FLASK', 'FLESH', 'FLICK', 'FLIED', 'FLIER', 'FLING',
    'FLINT', 'FLOAT', 'FLOCK', 'FLOOD', 'FLOOR', 'FLORA', 'FLOUR', 'FLOUT',
    'FLOWN', 'FLUID', 'FLUKE', 'FLUNG', 'FLUSH', 'FLUTE', 'FOAMY', 'FOCAL',
    'FOCUS', 'FOGGY', 'FORCE', 'FORGE', 'FORTH', 'FORTY', 'FORUM', 'FOUND',
    'FOYER', 'FRAIL', 'FRAME', 'FRANK', 'FRAUD', 'FREAK', 'FREED', 'FRESH',
    'FRIED', 'FRILL', 'FRISK', 'FRITZ', 'FROCK', 'FROND', 'FRONT', 'FROST',
    'FROWN', 'FROZE', 'FRUIT', 'FULLY', 'FUNGI', 'FUNKY', 'FUNNY', 'FURRY',
    'FUSSY', 'FUZZY', 'GABLE', 'GAILY', 'GAINS', 'GAMES', 'GAMMA', 'GANGS',
    'GAPED', 'GAPES', 'GATES', 'GAUGE', 'GAUNT', 'GAUZE', 'GAVEL', 'GAWKS',
    'GAWKY', 'GAYLY', 'GAZED', 'GAZER', 'GAZES', 'GEARS', 'GEESE', 'GELID',
    'GENES', 'GENRE', 'GENTS', 'GENUS', 'GERMS', 'GHOST', 'GIANT', 'GIFTS',
    'GIGGLE', 'GILLS', 'GILTS', 'GINGER', 'GIRDER', 'GIRLS', 'GIRTH', 'GISTS',
    'GIVEN', 'GIVER', 'GIVES', 'GIZMO', 'GLAND', 'GLARE', 'GLASS', 'GLAZE',
    'GLEAM', 'GLEAN', 'GLIDE', 'GLINT', 'GLITZ', 'GLOAT', 'GLOBE', 'GLOOM',
    'GLORY', 'GLOSS', 'GLOVE', 'GLUED', 'GLYPH', 'GNASH', 'GNATS', 'GNAWS',
    'GNOME', 'GOALS', 'GOATS', 'GOING', 'GOLDS', 'GOLFS', 'GONAD', 'GONER',
    'GONGS', 'GOODS', 'GOOFS', 'GOOFY', 'GOONS', 'GOOSE', 'GORED', 'GORGE',
    'GORSE', 'GOSPEL', 'GOUGE', 'GOURD', 'GOUTS', 'GOWNS', 'GRACE', 'GRADE',
    'GRADS', 'GRAFT', 'GRAIN', 'GRAND', 'GRANGE', 'GRANT', 'GRAPE', 'GRAPH',
    'GRASP', 'GRASS', 'GRATE', 'GRAVE', 'GRAVY', 'GRAZE', 'GREAT', 'GREED',
    'GREEK', 'GREEN', 'GREET', 'GRIEF', 'GRILL', 'GRIME', 'GRIMY', 'GRIND',
    'GRINS', 'GRIPE', 'GRIST', 'GRITS', 'GROAN', 'GROOM', 'GROPE', 'GROSS',
    'GROUP', 'GROUT', 'GROVE', 'GROWL', 'GROWN', 'GROWS', 'GRUBS', 'GRUEL',
    'GRUFF', 'GRUNT', 'GUARD', 'GUESS', 'GUEST', 'GUIDE', 'GUILD', 'GUILT',
    'GUISE', 'GULCH', 'GULFS', 'GULLS', 'GULPS', 'GUMMY', 'GUNKY', 'GUPPY',
    'GURUS', 'GUSHY', 'GUSTS', 'GUSTY', 'GUTSY', 'GUYED', 'GYPSY', 'GYROS',
    'HABIT', 'HACKS', 'HADES', 'HAFTS', 'HAIKU', 'HAILS', 'HALED', 'HALER',
    'HALES', 'HALTS', 'HALVE', 'HANDS', 'HANDY', 'HANGS', 'HANKY', 'HAREM',
    'HARKS', 'HARMS', 'HARPS', 'HARSH', 'HASPS', 'HASTE', 'HASTY', 'HATCH',
    'HATED', 'HATER', 'HATES', 'HAULS', 'HAUNT', 'HAVEN', 'HAWKS', 'HAZED',
    'HAZEL', 'HAZES', 'HEADS', 'HEALS', 'HEAPS', 'HEARD', 'HEARS', 'HEART',
    'HEATH', 'HEATS', 'HEAVE', 'HEAVY', 'HEDGE', 'HEEDS', 'HEELS', 'HEFTS',
    'HEFTY', 'HEIRS', 'HEIST', 'HELIX', 'HELLO', 'HELMS', 'HELPS', 'HENCE',
    'HERDS', 'HERON', 'HEROS', 'HINGE', 'HINTS', 'HIRED', 'HIRES', 'HIVES',
    'HOARD', 'HOARY', 'HOBBY', 'HOCKS', 'HOIST', 'HOLDS', 'HOLES', 'HOLLY',
    'HOMES', 'HONEY', 'HONOR', 'HOOKS', 'HOOPS', 'HOOTS', 'HOPED', 'HOPES',
    'HORDE', 'HORNS', 'HORNY', 'HORSE', 'HOSES', 'HOSTS', 'HOTEL', 'HOUND',
    'HOURS', 'HOUSE', 'HOVEL', 'HOVER', 'HOWDY', 'HOWLS', 'HUBBY', 'HUFFS',
    'HUFFY', 'HULKS', 'HULLS', 'HUMAN', 'HUMID', 'HUMPS', 'HUMUS', 'HUNKS',
    'HUNKY', 'HUNTS', 'HURLS', 'HURRY', 'HURTS', 'HUSKS', 'HUSKY', 'HYDRA',
    'HYMNS', 'HYPED', 'HYPER', 'ICHOR', 'ICING', 'ICONS', 'IDEAL', 'IDEAS',
    'IDIOM', 'IDIOT', 'IDLED', 'IDLES', 'IDYLL', 'IGLOO', 'IMAGE', 'IMBUE',
    'IMPLY', 'IMAGO', 'IMPEL', 'INCUR', 'INDEX', 'INDIA', 'INDIE', 'INERT',
    'INFER', 'INGLE', 'INGOT', 'INKED', 'INKER', 'INLAY', 'INLET', 'INNER',
    'INPUT', 'INSET', 'INTER', 'INTRO', 'INUIT', 'INURE', 'IONIC', 'IRATE',
    'IRKED', 'IRONS', 'IRONY', 'ISSUE', 'ITEMS', 'IVORY', 'JACKS', 'JACOB',
    'JADED', 'JADES', 'JAILS', 'JAKES', 'JAMES', 'JAMPS', 'JANGLE', 'JANKY',
    'JARRED', 'JARS', 'JAUNT', 'JAWED', 'JAWS', 'JAZZY', 'JEANS', 'JEEPS',
    'JEERS', 'JELLY', 'JERKS', 'JERKY', 'JERRY', 'JESSE', 'JESTS', 'JETTY',
    'JEWEL', 'JIBED', 'JIBES', 'JIFFS', 'JIFFY', 'JIHAD', 'JILTS', 'JIMMY',
    'JINGO', 'JINKS', 'JIVED', 'JIVES', 'JOANS', 'JOCKS', 'JOEYS', 'JOHNS',
    'JOINS', 'JOINT', 'JOIST', 'JOKED', 'JOKER', 'JOKES', 'JOLLY', 'JOLTS',
    'JOUST', 'JOWLS', 'JOWLY', 'JOYFUL', 'JOYS', 'JUDGE', 'JUICE', 'JUICY',
    'JULEP', 'JUMBO', 'JUMPS', 'JUMPY', 'JUNCO', 'JUNKS', 'JUNKY', 'JUROR',
    'KAPUT', 'KARMA', 'KAYAK', 'KEELS', 'KEEPS', 'KENDO', 'KENTS', 'KEYED',
    'KHAKI', 'KHANS', 'KICKS', 'KILLS', 'KILNS', 'KINKS', 'KINKY', 'KIOSK',
    'KITES', 'KITTY', 'KNACK', 'KNAVE', 'KNEAD', 'KNEED', 'KNEEL', 'KNEES',
    'KNELT', 'KNIFE', 'KNITS', 'KNOBS', 'KNOCK', 'KNOLL', 'KNOTS', 'KNOWN',
    'KNOWS', 'KOALA', 'KORAN', 'KUDOS', 'LABEL', 'LABOR', 'LACED', 'LACES',
    'LACKS', 'LADED', 'LADES', 'LAGER', 'LAIRS', 'LAITY', 'LAKES', 'LAMAS',
    'LAMBS', 'LAMED', 'LAMES', 'LAMPS', 'LANCE', 'LANDS', 'LANES', 'LANKY',
    'LAPSE', 'LARKS', 'LARVA', 'LASED', 'LASER', 'LASES', 'LASSO', 'LASTS',
    'LATCH', 'LATES', 'LATEX', 'LATHS', 'LATTE', 'LAUGH', 'LAUDE', 'LAUDS',
    'LAVED', 'LAVES', 'LAWNS', 'LAWNY', 'LAWS', 'LAXER', 'LAXES', 'LAXLY',
    'LAXLY', 'LAYED', 'LAYER', 'LAYIN', 'LAYOR', 'LAZE', 'LAZED', 'LAZES',
    'LAZIED', 'LAZIER', 'LAZILY', 'LAZY', 'LEACH', 'LEADS', 'LEAFED', 'LEAFS',
    'LEAFY', 'LEAGUE', 'LEAKS', 'LEAKY', 'LEANS', 'LEANT', 'LEAPS', 'LEARN',
    'LEASE', 'LEASH', 'LEAST', 'LEAVED', 'LEAVEN', 'LEAVES', 'LECHS', 'LECHER',
    'LEDGE', 'LEDGER', 'LEECH', 'LEEKS', 'LEER', 'LEERED', 'LEERS', 'LEERY',
    'LEES', 'LEET', 'LEFT', 'LEFTS', 'LEFTY', 'LEGAL', 'LEGEND', 'LEGGED',
    'LEGGY', 'LEGIBLE', 'LEGION', 'LEGS', 'LEGUME', 'LEIS', 'LEISURE', 'LEMON',
    'LEMONS', 'LEND', 'LENDS', 'LENGTH', 'LENS', 'LENSES', 'LENT', 'LENTEN',
    'LENTS', 'LEOPARD', 'LEPER', 'LEPROSY', 'LESBIAN', 'LESION', 'LESS', 'LESSEN',
    'LESSER', 'LESSON', 'LEST', 'LETHAL', 'LETHARGY', 'LETS', 'LETTER', 'LETTERS',
    'LETTICE', 'LETTUCE', 'LETUP', 'LETUPS', 'LEVEE', 'LEVEL', 'LEVELS', 'LEVER',
    'LEVERS', 'LEVY', 'LEWD', 'LEWDER', 'LEWDEST', 'LEWDLY', 'LEXICON', 'LIABLE',
    'LIAISON', 'LIAR', 'LIARS', 'LIBATION', 'LIBEL', 'LIBELED', 'LIBELING', 'LIBELS',
    'LIBERAL', 'LIBERATE', 'LIBERATED', 'LIBERATES', 'LIBERTY', 'LIBIDO', 'LICE',
    'LICENSE', 'LICENSED', 'LICENSES', 'LICHEN', 'LICHENS', 'LICK', 'LICKED',
    'LICKING', 'LICKS', 'LICORICE', 'LID', 'LIDS', 'LIED', 'LIEF', 'LIEGE',
    'LIEGEMAN', 'LIEGES', 'LIEN', 'LIENS', 'LIES', 'LIEU', 'LIEUTENANT', 'LIFE',
    'LIFEGUARD', 'LIFELESS', 'LIFELIKE', 'LIFELINE', 'LIFELONG', 'LIFESPAN',
    'LIFESTYLE', 'LIFETIME', 'LIFT', 'LIFTED', 'LIFTER', 'LIFTING', 'LIFTS',
    'LIGAMENT', 'LIGAND', 'LIGATION', 'LIGATURE', 'LIGHT', 'LIGHTED', 'LIGHTEN',
    'LIGHTER', 'LIGHTEST', 'LIGHTING', 'LIGHTLY', 'LIGHTNING', 'LIGHTS', 'LIGNIN',
    'LIKABLE', 'LIKEABLE', 'LIKE', 'LIKED', 'LIKENESS', 'LIKEWISE', 'LIKEN',
    'LIKENED', 'LIKENS', 'LIKER', 'LIKERS', 'LIKES', 'LIKING', 'LILAC', 'LILACS',
    'LILIED', 'LILIES', 'LILT', 'LILTED', 'LILTING', 'LILTS', 'LILY', 'LILYING',
    'LIMB', 'LIMBED', 'LIMBER', 'LIMBERS', 'LIMBLESS', 'LIMBS', 'LIMBUS', 'LIME',
    'LIMED', 'LIMEN', 'LIMES', 'LIMEY', 'LIMINAL', 'LIMING', 'LIMIT', 'LIMITED',
    'LIMITER', 'LIMITING', 'LIMITLESS', 'LIMITS', 'LIMN', 'LIMNED', 'LIMNING',
    'LIMNS', 'LIMO', 'LIMOUSINE', 'LIMOUSINES', 'LIMOS', 'LIMP', 'LIMPED', 'LIMPER',
    'LIMPEST', 'LIMPID', 'LIMPING', 'LIMPLY', 'LIMPNESS', 'LIMPS', 'LIMY', 'LINAC',
    'LINDEN', 'LINDENS', 'LINE', 'LINEAGE', 'LINEAGES', 'LINEAL', 'LINEALLY',
    'LINEAMENT', 'LINEAMENTS', 'LINEAR', 'LINEARITY', 'LINEARLY', 'LINEBACKER',
    'LINED', 'LINEMAN', 'LINEN', 'LINENS', 'LINER', 'LINERS', 'LINES', 'LINEUP',
    'LINEUPS', 'LINGER', 'LINGERED', 'LINGERIE', 'LINGERING', 'LINGERS', 'LINGO',
    'LINGOES', 'LINGOS', 'LINGUA', 'LINGUAL', 'LINGUINE', 'LINGUINI', 'LINGUIST',
    'LINGUISTIC', 'LINGUISTICS', 'LINGUISTS', 'LINIMENT', 'LINIMENTS', 'LINING',
    'LININGS', 'LINK', 'LINKAGE', 'LINKAGES', 'LINKED', 'LINKING', 'LINKS', 'LINKY',
    'LINNY', 'LINOTYPE', 'LINS', 'LINSEED', 'LINSEY', 'LINSTOCK', 'LINT', 'LINTEL',
    'LINTELS', 'LINTIER', 'LINTIEST', 'LINTING', 'LINTS', 'LINTY', 'LINUS', 'LINY',
    'LION', 'LIONESS', 'LIONESSES', 'LIONHEART', 'LIONHEARTED', 'LIONIZATION',
    'LIONIZE', 'LIONIZED', 'LIONIZER', 'LIONIZERS', 'LIONIZES', 'LIONIZING', 'LIONS'
];
let WORDS = [...FALLBACK_WORDS]; // mutable copy used by the game
const WORDS_API_URL = 'https://random-word-api.herokuapp.com/word?length=5'; 

const KEYBOARD_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];

function generateRandomWord() {
    const list = (WORDS && WORDS.length) ? WORDS : FALLBACK_WORDS;
    return list[Math.floor(Math.random() * list.length)];
}

let secretWord = ''; 
let attempts = 0;
let maxAttempts = 6;
let gameOver = false;
let keyStates = {};
let currentRowLetters = [];

function initializeGame() {
    if (WORDS_API_URL) {
        loadWordsAndStart(WORDS_API_URL);
    } else {
        startGame();
    }
}

function renderBoard() {
    const board = document.getElementById('gameBoard');
    board.innerHTML = '';
    for (let i = 0; i < maxAttempts * 5; i++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.id = `tile-${i}`;
        board.appendChild(tile);
    }
}

function renderKeyboard() {
    const keyboard = document.getElementById('keyboard');
    keyboard.innerHTML = '';
    KEYBOARD_ROWS.forEach(row => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'keyboard-row';
        row.forEach(letter => {
            const btn = document.createElement('button');
            btn.textContent = letter;
            btn.className = 'key';
            btn.id = `key-${letter}`;
            btn.onclick = () => handleKeyClick(letter);
            rowDiv.appendChild(btn);
        });
        keyboard.appendChild(rowDiv);
    });
}

function setupKeyboardListeners() {
    document.addEventListener('keydown', (e) => {
        const letter = e.key.toUpperCase();
        if (/^[A-Z]$/.test(letter)) handleKeyClick(letter);
        if (letter === 'ENTER') submitGuess();
        if (letter === 'BACKSPACE') deleteLetter();
    });
}

function handleKeyClick(letter) {
    if (gameOver) return;
    if (currentRowLetters.length >= 5) return;
    
    currentRowLetters.push(letter);
    const rowStart = attempts * 5;
    const tileIndex = rowStart + currentRowLetters.length - 1;
    const tile = document.getElementById(`tile-${tileIndex}`);
    tile.textContent = letter;
    tile.classList.add('filled');
}

function deleteLetter() {
    if (gameOver) return;
    if (currentRowLetters.length === 0) return;
    
    currentRowLetters.pop();
    const rowStart = attempts * 5;
    const tileIndex = rowStart + currentRowLetters.length;
    const tile = document.getElementById(`tile-${tileIndex}`);
    tile.textContent = '';
    tile.className = 'tile';
}

function submitGuess() {
    if (gameOver) return;
    const guess = currentRowLetters.join('');
    
    if (guess.length !== 5) {
        showMessage('Word must be 5 letters!', 'lose');
        return;
    }

    const rowStart = attempts * 5;
    const result = checkGuess(guess);
    
    result.forEach((status, i) => {
        const tile = document.getElementById(`tile-${rowStart + i}`);
        tile.classList.add(status);
        updateKeyState(guess[i], status);
    });

    attempts++;
    currentRowLetters = [];

    if (guess === secretWord) {
        gameOver = true;
        showMessage('🎉 You won! Guess the word!', 'win');
    } else if (attempts >= maxAttempts) {
        gameOver = true;
        showMessage(`Game Over! Word was: ${secretWord}`, 'lose');
    } else {
        showMessage('Keep guessing!');
    }
}

function checkGuess(guess) {
    const result = ['absent', 'absent', 'absent', 'absent', 'absent'];
    const secretArr = secretWord.split('');

    for (let i = 0; i < 5; i++) {
        if (guess[i] === secretArr[i]) {
            result[i] = 'correct';
            secretArr[i] = null;
        }
    }

    for (let i = 0; i < 5; i++) {
        if (result[i] === 'absent' && secretArr.includes(guess[i])) {
            result[i] = 'present';
            secretArr[secretArr.indexOf(guess[i])] = null;
        }
    }

    return result;
}

async function fetchWordsFromAPI(url) {
    console.info(`[Wordly] Attempting to fetch words from API: ${url}`);
    try {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error('API did not return an array');

        const validWords = data
            .map(w => String(w).toUpperCase())
            .filter(w => /^[A-Z]{5}$/.test(w));

        if (validWords.length === 0) throw new Error('No valid 5-letter words from API');

        WORDS = [...new Set(validWords)]; // unique
        console.info(`[Wordly] Successfully fetched ${WORDS.length} valid words from API: ${url}`);
        return { ok: true, count: WORDS.length, error: null, url };
    } catch (err) {
        console.error(`[Wordly] Failed to fetch words from API: ${url} — ${err.message || err}`);
        return { ok: false, count: 0, error: err.message || String(err), url };
    }
}

function updateWordsSourceIndicator(url, ok, count, error) {
    const statsEl = document.getElementById('stats');
    if (!statsEl) return;
    if (ok) {
        statsEl.textContent = `Words source: API (${count} words) — ${url}`;
        statsEl.className = 'stats success';
    } else if (url) {
        statsEl.textContent = `API failed: ${error}. Using local fallback (${FALLBACK_WORDS.length} words).`;
        statsEl.className = 'stats fail';
    } else {
        statsEl.textContent = `Words source: Local fallback (${FALLBACK_WORDS.length} words)`;
        statsEl.className = 'stats';
    }
}

function startGame() {
    attempts = 0;
    gameOver = false;
    keyStates = {};
    currentRowLetters = [];
    secretWord = generateRandomWord();
    renderBoard();
    renderKeyboard();
    setupKeyboardListeners();
    showMessage('');
    console.info(`[Wordly] Game started. Words count: ${WORDS.length}. Using source: ${WORDS_API_URL ? 'API' : 'local fallback'}.`);
}

async function loadWordsAndStart(url = null) {
    if (url) {
        // console-only status for API load; no DOM changes for source info.
        console.info(`[Wordly] Loading words from API: ${url}`);
        const res = await fetchWordsFromAPI(url);
        if (!res.ok) {
            console.warn(`[Wordly] API load failed — falling back to local words. Reason: ${res.error}`);
            WORDS = [...FALLBACK_WORDS];
            console.info(`[Wordly] Using fallback local words (${FALLBACK_WORDS.length} words).`);
        } else {
            console.info(`[Wordly] Using API words (${res.count} words) from ${url}`);
        }
    } else {
        WORDS = [...FALLBACK_WORDS];
        console.info(`[Wordly] Using local fallback words (${FALLBACK_WORDS.length} words).`);
    }
    startGame();
}

function updateKeyState(letter, status) {
    const key = document.getElementById(`key-${letter}`);
    if (!keyStates[letter] || (status === 'correct')) {
        keyStates[letter] = status;
        if (key) key.className = `key ${status}`;
    }
}

function showMessage(text, className = '') {
    const msgEl = document.getElementById('message');
    msgEl.textContent = text;
    msgEl.className = `message ${className}`;
}

initializeGame();