/**
 * Extensible UK Music Release Year & Trivia Packs.
 * Designed so new genres/eras (e.g. 80s Pop, 90s Britpop, UK #1s) can be added cleanly
 * as extra entries in window.CHART_PACKS.
 */
window.CHART_PACKS = [
  {
    id: 'uk-christmas',
    name: 'UK Christmas Classics',
    shortName: 'Christmas',
    badge: 'Active Pack',
    icon: '🎄',
    description:
      'Complete archive of every UK Official Christmas #1 (1952–2026) plus festive classics, John Lewis ad covers, and sneaky UK vs US release-year traps.',
    yearRange: [1942, 2026],
    accent: '#c83e4d',
    available: true,
    songs: [
      {
        id: 'white-christmas-bing',
        title: 'White Christmas',
        artist: 'Bing Crosby',
        year: 1942,
        altYear: 1977,
        altYearNote: 'First official UK Singles Chart run peaked at #5 in 1977.',
        ukPeak: 5,
        xmasNo1: false,
        tags: ['vintage', 'uk-us-trap'],
        trivia:
          'Originally introduced in the 1942 film Holiday Inn, Bing Crosby’s recording became the best-selling physical single of all time worldwide. It didn’t register its first official UK Singles Chart entry until December 1977.',
        memoryHook: '1942 = wartime classic; UK chart debut waited 35 years until 1977.',
        hint: 'Introduced in the wartime film Holiday Inn; took decades to hit the UK Singles Chart.'
      },
      {
        id: 'christmas-song-nat-king-cole',
        title: 'The Christmas Song (Chestnuts Roasting on an Open Fire)',
        artist: 'Nat King Cole',
        year: 1946,
        altYear: 1961,
        altYearNote: 'Most-played stereo orchestral version was recorded in 1961.',
        ukPeak: 13,
        xmasNo1: false,
        tags: ['vintage', 'uk-us-trap'],
        trivia:
          'Co-written by Mel Tormé and Robert Wells during a blistering July heatwave in 1945 to “stay cool by thinking cool.” Nat King Cole’s Trio first released it in 1946, before he re-recorded it with a full orchestra in 1953 and again in stereo in 1961.',
        memoryHook: 'Written in a 1945 heatwave, released the very next year in 1946.',
        hint: 'Written in a summer heatwave; the famous stereo version came 15 years later.'
      },
      {
        id: 'santa-baby-eartha-kitt',
        title: 'Santa Baby',
        artist: 'Eartha Kitt',
        year: 1954,
        altYear: 1953,
        altYearNote: 'US RCA Victor release was October 1953; UK HMV single arrived in 1954.',
        ukPeak: 36,
        xmasNo1: false,
        tags: ['vintage', 'uk-us-trap'],
        trivia:
          'Issued in the US in late 1953, Eartha Kitt’s sultry wishlist was licensed and released in the UK on His Master’s Voice (HMV) in 1954, backed with “Under the Bridges of Paris.”',
        memoryHook: 'US 1953, UK HMV 1954 — one year across the Atlantic.',
        hint: 'Arrived in the UK via HMV one year after its US release.'
      },
      {
        id: 'marys-boy-child-belafonte',
        title: "Mary's Boy Child",
        artist: 'Harry Belafonte',
        year: 1957,
        altYear: 1956,
        altYearNote: 'Recorded in the US in July 1956; released as a UK single in November 1957.',
        ukPeak: 1,
        xmasNo1: true,
        tags: ['vintage', 'xmas-no1', 'uk-us-trap'],
        trivia:
          'Spent seven weeks at #1 and became the very first single ever to sell over one million copies in the UK. Boney M later took their disco medley of the song to Christmas #1 in 1978.',
        memoryHook: '1957 = Britain’s very first million-selling single.',
        hint: 'First single ever to pass 1 million sales in the UK; also a 1978 disco #1.'
      },
      {
        id: 'jingle-bell-rock-helms',
        title: 'Jingle Bell Rock',
        artist: 'Bobby Helms',
        year: 1958,
        altYear: 1957,
        altYearNote: 'US Decca release was November 1957; international/UK release hit in 1958.',
        ukPeak: 5,
        xmasNo1: false,
        tags: ['vintage', 'uk-us-trap'],
        trivia:
          'Released on Decca in late November 1957 in the US and reaching UK channels heading into the 1958 festive season. Helms originally thought the song was poorly written when first pitched it.',
        memoryHook: 'US late ’57, UK ’58 — right at the dawn of rock ’n’ roll Christmases.',
        hint: 'Early rock ’n’ roll Christmas classic released in the UK the year after its US debut.'
      },
      {
        id: 'let-it-snow-dean-martin',
        title: 'Let It Snow! Let It Snow! Let It Snow!',
        artist: 'Dean Martin',
        year: 1959,
        altYear: 1945,
        altYearNote: 'Song was originally written & first recorded by Vaughn Monroe in 1945.',
        ukPeak: 20,
        xmasNo1: false,
        tags: ['vintage', 'uk-us-trap'],
        trivia:
          'Dean Martin’s definitive version appeared on his album A Winter Romance in November 1959 — remarkably, like “The Christmas Song,” it was first written in July 1945 during a heatwave and never actually mentions Christmas.',
        memoryHook: '1959 closes the 50s with Dean Martin’s A Winter Romance.',
        hint: 'From the album A Winter Romance; never mentions the word Christmas.'
      },
      {
        id: 'rockin-around-brenda-lee',
        title: "Rockin' Around the Christmas Tree",
        artist: 'Brenda Lee',
        year: 1962,
        altYear: 1958,
        altYearNote: 'US release was 1958 (when Brenda Lee was just 13!); UK single dropped December 1962.',
        ukPeak: 4,
        xmasNo1: false,
        tags: ['vintage', 'uk-us-trap'],
        trivia:
          'Brenda Lee recorded the vocal in 1958 aged just 13, but the single took off slowly and wasn’t officially released in the UK until December 1962, where it immediately cracked the Top 10 (peaking at #6 originally).',
        memoryHook: 'Recorded at age 13 in ’58, reached UK shops in ’62 — a 4-year gap!',
        hint: 'Massive UK/US trap: released in the UK four years after its 1958 US recording.'
      },
      {
        id: 'most-wonderful-time-andy-williams',
        title: "It's the Most Wonderful Time of the Year",
        artist: 'Andy Williams',
        year: 1963,
        altYear: null,
        ukPeak: 9,
        xmasNo1: false,
        tags: ['vintage'],
        trivia:
          'First appeared on The Andy Williams Christmas Album in October 1963. It references spooky holiday folklore (“there’ll be scary ghost stories”), echoing the Victorian British tradition of telling ghost stories on Christmas Eve.',
        memoryHook: '1963 = the golden year for US Christmas LPs (Andy Williams & Phil Spector).',
        hint: 'Same legendary Christmas-album year as Phil Spector’s compilation.'
      },
      {
        id: 'christmas-baby-please-darlene-love',
        title: 'Christmas (Baby Please Come Home)',
        artist: 'Darlene Love',
        year: 1963,
        altYear: 2016,
        altYearNote: 'Didn’t make its first appearance on the UK Singles Chart until 2016!',
        ukPeak: 22,
        xmasNo1: false,
        tags: ['vintage', 'uk-us-trap'],
        trivia:
          'Originally released on Phil Spector’s iconic 1963 compilation A Christmas Gift for You. Remarkably, the song didn’t enter the UK Singles Chart for the first time until the streaming era in 2016.',
        memoryHook: '1963 Wall of Sound — Darlene Love & The Ronettes share the exact same LP year.',
        hint: 'From Phil Spector’s famous 1960s Wall of Sound Christmas LP.'
      },
      {
        id: 'sleigh-ride-ronettes',
        title: 'Sleigh Ride',
        artist: 'The Ronettes',
        year: 1963,
        altYear: null,
        ukPeak: 31,
        xmasNo1: false,
        tags: ['vintage'],
        trivia:
          'Recorded for the same 1963 Phil Spector Christmas album as Darlene Love’s “Christmas (Baby Please Come Home).” That famous “ring-a-ling-a-ding-dong-ding” refrain was added specifically for The Ronettes’ pop arrangement.',
        memoryHook: 'Both Spector classics — Sleigh Ride & Baby Please Come Home — dropped in 1963.',
        hint: 'Shares its album and release year with Darlene Love’s festive anthem.'
      },
      {
        id: 'feliz-navidad-jose-feliciano',
        title: 'Feliz Navidad',
        artist: 'José Feliciano',
        year: 1970,
        altYear: null,
        ukPeak: 17,
        xmasNo1: false,
        tags: ['70s'],
        trivia:
          'Written and recorded in November 1970 in just about 10 minutes because José Feliciano wanted a bilingual song that crossed cultural lines. The chorus repeats only 19 words across Spanish and English.',
        memoryHook: '1970 kicks off the 70s with bilingual simplicity — written in ~10 minutes.',
        hint: 'The very first year of the 1970s; famously bilingual and ultra-catchy.'
      },
      {
        id: 'happy-xmas-lennon',
        title: 'Happy Xmas (War Is Over)',
        artist: 'John Lennon & Yoko Ono',
        year: 1972,
        altYear: 1971,
        altYearNote: 'US single came out in December 1971, but a publishing dispute delayed the UK release to November 1972!',
        ukPeak: 2,
        xmasNo1: false,
        tags: ['70s', 'uk-us-trap'],
        trivia:
          'A classic UK quiz trap! Released in the US in 1971, it was held back in Britain until 1972 because of a publishing dispute between Lennon and Northern Songs. It peaked at #4 in 1972, then hit #2 in December 1980 following Lennon’s death.',
        memoryHook: 'US 1971, UK 1972 — publishing dispute pushed Britain a full year later.',
        hint: 'Famous trap: delayed a year in the UK by a publishing dispute.'
      },
      {
        id: 'gaudete-steeleye-span',
        title: 'Gaudete',
        artist: 'Steeleye Span',
        year: 1972,
        altYear: 1973,
        altYearNote: 'Re-released and charted at #14 in December 1973.',
        ukPeak: 14,
        xmasNo1: false,
        tags: ['70s', 'uk-us-trap'],
        trivia:
          'One of the strangest hits in UK chart history: an a cappella 16th-century medieval carol sung entirely in Latin. First released in 1972, it became a Top 15 festive hit on re-release in December 1973.',
        memoryHook: 'Medieval Latin carol: released ’72, charted in the glam year of ’73.',
        hint: 'An a cappella Latin carol that crashed the UK Top 15 during the glam rock era.'
      },
      {
        id: 'merry-xmas-everybody-slade',
        title: 'Merry Xmas Everybody',
        artist: 'Slade',
        year: 1973,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'The undisputed heavyweight of the legendary 1973 glam-rock Christmas battle. Straight in at #1 for five weeks, selling over a million copies. Noddy Holder’s booming “IT’S CHRIIIISTMAS!” was recorded at the end of a long summer session in New York.',
        memoryHook: '1973 = the Ultimate Glam Trinity: Slade (#1), Wizzard (#4), Elton (#24 initially).',
        hint: 'Won the iconic 1970s glam-rock Christmas #1 battle against Wizzard.'
      },
      {
        id: 'i-wish-it-could-be-wizzard',
        title: 'I Wish It Could Be Christmas Everyday',
        artist: 'Wizzard',
        year: 1973,
        altYear: null,
        ukPeak: 4,
        xmasNo1: false,
        tags: ['70s'],
        trivia:
          'Roy Wood’s Phil Spector-inspired wall of sleigh bells lost the 1973 Christmas #1 battle to fellow Birmingham act Slade, peaking at #4. It was also re-issued in December 1984, charting again at #23.',
        memoryHook: '1973 = Slade beat Wizzard (#1 vs #4) in a Birmingham glam showdown.',
        hint: 'Finished at #4 behind Slade in Britain’s most famous glam-rock chart battle.'
      },
      {
        id: 'step-into-christmas-elton',
        title: 'Step Into Christmas',
        artist: 'Elton John',
        year: 1973,
        altYear: 2026,
        altYearNote: 'Originally peaked at #24 in 1973; hit #1 in Dec 2026 with a CMAT rework!',
        ukPeak: 1,
        xmasNo1: false,
        tags: ['70s'],
        trivia:
          'Recorded in the very same session as his B-side “Ho! Ho! Ho! (Who’d Be a Turkey at Christmas)” in November 1973. Originally a modest #24 peak, it grew into a festive staple and even climbed to #1 in December 2026 following a reworked version with CMAT.',
        memoryHook: 'Slade + Wizzard + Elton all dropped their biggest Xmas tracks in 1973!',
        hint: 'Completes the 1973 British trio alongside Slade and Wizzard.'
      },
      {
        id: 'lonely-this-christmas-mud',
        title: 'Lonely This Christmas',
        artist: 'Mud',
        year: 1974,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'Written by hitmakers Nicky Chinn and Mike Chapman as an affectionate Elvis Presley pastiche. Les Gray sang it straight-faced while cradling a ventriloquist’s dummy on Top of the Pops — and beat “Streets of London” to the 1974 Christmas #1.',
        memoryHook: '1974 = the year after Slade, glam kept the #1 with Elvis-style Mud.',
        hint: 'An Elvis pastiche that made it back-to-back glam Christmas #1s after Slade.'
      },
      {
        id: 'i-believe-in-father-christmas-greg-lake',
        title: 'I Believe in Father Christmas',
        artist: 'Greg Lake',
        year: 1975,
        altYear: null,
        ukPeak: 2,
        xmasNo1: false,
        tags: ['70s'],
        trivia:
          'Despite sounding triumphant, Greg Lake wrote it as a protest against the commercialization of Christmas. The famous instrumental riff quotes Sergei Prokofiev’s Lieutenant Kijé suite. It reached #2 behind Queen’s “Bohemian Rhapsody”!',
        memoryHook: '1975 = blocked from #1 by Queen’s Bohemian Rhapsody.',
        hint: 'Held at #2 by Queen’s “Bohemian Rhapsody” during Christmas 1975.'
      },
      {
        id: 'in-dulci-jubilo-mike-oldfield',
        title: 'In Dulci Jubilo',
        artist: 'Mike Oldfield',
        year: 1975,
        altYear: null,
        ukPeak: 4,
        xmasNo1: false,
        tags: ['70s'],
        trivia:
          'An instrumental rock version of a 14th-century German carol by the Tubular Bells mastermind. It raced to #4 in the UK charts in the same festive season as Greg Lake’s hit.',
        memoryHook: '1975 = prog-rock Christmas! Both Greg Lake (#2) and Mike Oldfield (#4).',
        hint: 'Prog-rock instrumental carol from the same year as Greg Lake’s festive hit.'
      },
      {
        id: 'when-a-child-is-born-johnny-mathis',
        title: 'When a Child Is Born',
        artist: 'Johnny Mathis',
        year: 1976,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'Based on the Italian instrumental “Soleado” (1972). It became Johnny Mathis’s only UK #1 single and claimed the 1976 Christmas #1 spot, holding off Showaddywaddy’s “Under the Moon of Love.”',
        memoryHook: '1976 = Johnny Mathis’s sole UK #1, sandwiched between Queen (’75) & Mull of Kintyre (’77).',
        hint: 'Johnny Mathis’s only UK #1 single, set to the tune of “Soleado.”'
      },
      {
        id: 'marys-boy-child-boney-m',
        title: "Mary's Boy Child / Oh My Lord",
        artist: 'Boney M.',
        year: 1978,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'Revived Harry Belafonte’s 1957 hit as a booming Euro-disco medley. Released in November 1978, it stayed at #1 for four weeks and sold nearly 1.8 million copies in the UK — becoming one of the UK’s biggest-selling singles ever.',
        memoryHook: '1978 = Disco Christmas! Boney M’s medley dropped 21 years after Belafonte (’57).',
        hint: 'A mega-selling disco remake of Harry Belafonte’s 1957 Christmas #1.'
      },
      {
        id: 'wonderful-christmastime-mccartney',
        title: 'Wonderful Christmastime',
        artist: 'Paul McCartney',
        year: 1979,
        altYear: null,
        ukPeak: 6,
        xmasNo1: false,
        tags: ['70s'],
        trivia:
          'Recorded entirely solo by Paul McCartney during his McCartney II synth-pop sessions — he played every instrument, famously leaning heavily on a Sequential Circuits Prophet-5 synthesizer. It’s reportedly still one of the highest-earning songs in royalties every December.',
        memoryHook: '1979 closes the 70s with Macca’s bouncy Prophet-5 synth classic.',
        hint: 'Solo Beatle synth-pop earworm closing out the final year of the 1970s.'
      },
      {
        id: 'stop-the-cavalry-jona-lewie',
        title: 'Stop the Cavalry',
        artist: 'Jona Lewie',
        year: 1980,
        altYear: null,
        ukPeak: 3,
        xmasNo1: false,
        tags: ['80s'],
        trivia:
          'Not actually intended as a Christmas song — it’s an anti-war protest song written about a soldier trapped in trenches from the Napoleonic era to WWI. The line “Wish I was at home for Christmas” and its brass-band chorus turned it into a permanent UK festive fixture.',
        memoryHook: '1980 = “Dub-a-dub-a-dum-dum” kicked off the 80s (same winter Lennon passed).',
        hint: 'An anti-war song whose single festive lyric made it a UK Christmas staple.'
      },
      {
        id: 'christmas-wrapping-waitresses',
        title: 'Christmas Wrapping',
        artist: 'The Waitresses',
        year: 1981,
        altYear: 1982,
        altYearNote: 'Originally released in late 1981; peaked at #45 in the UK chart in December 1982.',
        ukPeak: 45,
        xmasNo1: false,
        tags: ['80s', 'uk-us-trap'],
        trivia:
          'Singer Patty Donahue hated the lyrics at first because they were a tongue-twisting monologue about forgetting cranberries. Issued as a UK single in late 1981, it made its UK chart debut at #45 in December 1982.',
        memoryHook: '1981 release (’82 UK chart) — remember “Forgot cranberries too!”',
        hint: 'Post-punk monologue about a supermarket romance; charted in the UK in late 1982.'
      },
      {
        id: 'peace-on-earth-bowie-crosby',
        title: 'Peace on Earth / Little Drummer Boy',
        artist: 'David Bowie & Bing Crosby',
        year: 1982,
        altYear: 1977,
        altYearNote: 'Actually filmed for TV in September 1977 — just 5 weeks before Bing Crosby died!',
        ukPeak: 3,
        xmasNo1: false,
        tags: ['80s', 'uk-us-trap'],
        trivia:
          'Recorded for Bing Crosby’s TV special in September 1977 (shortly before Crosby’s passing), Bowie initially refused to sing “Little Drummer Boy” — so the writers scribbled the counter-melody “Peace on Earth” in about an hour. It wasn’t released as a UK single until November 1982!',
        memoryHook: 'Filmed ’77, UK single ’82 — five years sitting in the vault!',
        hint: 'Filmed five years earlier for TV, then issued as a UK single alongside David Essex.'
      },
      {
        id: 'a-winters-tale-david-essex',
        title: "A Winter's Tale",
        artist: 'David Essex',
        year: 1982,
        altYear: null,
        ukPeak: 2,
        xmasNo1: false,
        tags: ['80s'],
        trivia:
          'Co-written by Mike Batt (of Wombles fame) and Tim Rice. David Essex’s sweeping orchestral ballad peaked at #2 in December 1982 — keeping company with Bowie & Crosby at #3 in the very same festive week.',
        memoryHook: '1982 = Bowie/Crosby (#3) & David Essex (#2) — double winter ballads.',
        hint: 'Reached #2 in the same festive chart as Bowie & Bing Crosby (#3).'
      },
      {
        id: '2000-miles-pretenders',
        title: '2000 Miles',
        artist: 'Pretenders',
        year: 1983,
        altYear: null,
        ukPeak: 15,
        xmasNo1: false,
        tags: ['80s'],
        trivia:
          'Written by Chrissie Hynde as a heartfelt tribute to Pretenders guitarist James Honeyman-Scott, who had died the previous year in 1982. The twinkling guitar riff and winter imagery made it a beloved bittersweet UK Christmas classic.',
        memoryHook: '1983 = Pretenders’ 2000 Miles + Paul McCartney’s Pipes of Peace.',
        hint: 'Tribute to guitarist James Honeyman-Scott, released the year before Band Aid.'
      },
      {
        id: 'pipes-of-peace-mccartney',
        title: 'Pipes of Peace',
        artist: 'Paul McCartney',
        year: 1983,
        altYear: null,
        ukPeak: 1,
        xmasNo1: false,
        tags: ['80s'],
        trivia:
          'Reached UK #1 just after Christmas (January 1984 chart, behind The Flying Pickets’ “Only You” at Xmas #1), famous for its moving music video recreating the WWI Christmas Truce of 1914.',
        memoryHook: '1983 = Macca’s WWI Christmas Truce video (four years after Wonderful Christmastime).',
        hint: 'Famous WWI Christmas Truce video; dropped in late 1983.'
      },
      {
        id: 'do-they-know-band-aid',
        title: "Do They Know It's Christmas?",
        artist: 'Band Aid',
        year: 1984,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['80s', 'xmas-no1'],
        trivia:
          'Assembled by Bob Geldof and Midge Ure in a single whirlwind day (25 November 1984) at Sarm West Studios in Notting Hill to raise money for Ethiopian famine relief. It sold over a million copies in its first week and beat Wham!’s “Last Christmas” to #1.',
        memoryHook: '1984 = THE Titan Clash: Band Aid (#1), Wham! (#2), Frankie (#2/#1).',
        hint: 'The fastest-selling charity single that kept Wham! off the #1 spot.'
      },
      {
        id: 'last-christmas-wham',
        title: 'Last Christmas',
        artist: 'Wham!',
        year: 1984,
        altYear: 2021,
        altYearNote: 'Waited 36 years to hit UK #1 (Jan 2021), then won Xmas #1 in 2023, 2024 & 2026!',
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: '2023/24/26',
        tags: ['80s', 'xmas-no1'],
        trivia:
          'George Michael wrote it in his childhood bedroom while visiting his parents. Held at #2 by Band Aid in 1984 — with Wham! donating all royalties to the famine relief fund — it waited 36 years to reach UK #1 (January 2021) and later made Official Chart history as the first recording to win Christmas #1 three times (2023, 2024, and 2026).',
        memoryHook: '1984 = Band Aid (#1) beat Wham! (#2) — George Michael famously donated the royalties.',
        hint: 'Kept at #2 by Band Aid originally; waited until the 2020s to claim Xmas #1.'
      },
      {
        id: 'power-of-love-fgth',
        title: 'The Power of Love',
        artist: 'Frankie Goes to Hollywood',
        year: 1984,
        altYear: null,
        ukPeak: 1,
        xmasNo1: false,
        tags: ['80s'],
        trivia:
          'Not written as a Christmas song at all, but its Nativity-themed video (featuring the Three Wise Men) turned it into an iconic UK festive anthem. It hit #1 in early December 1984 right before Band Aid bumped it off the top spot!',
        memoryHook: '1984 = Frankie held #1 right before Band Aid & Wham! arrived.',
        hint: 'Its Nativity music video turned this 1984 smash into a festive classic.'
      },
      {
        id: 'merry-christmas-everyone-shaky',
        title: 'Merry Christmas Everyone',
        artist: "Shakin' Stevens",
        year: 1985,
        altYear: 1984,
        altYearNote: 'Recorded & scheduled for 1984, then held back a full year to avoid Band Aid!',
        ukPeak: 1,
        xmasNo1: true,
        tags: ['80s', 'xmas-no1', 'uk-us-trap'],
        trivia:
          'Shakin’ Stevens smartly held this single back from 1984 so it wouldn’t clash with Band Aid’s charity juggernaut — releasing it in late 1985 instead, where it sailed straight to Christmas #1!',
        memoryHook: '1985 = Shaky dodged Band Aid (’84) and grabbed Xmas #1 the next year.',
        hint: 'Delayed by a year on purpose to dodge the Band Aid juggernaut.'
      },
      {
        id: 'walking-in-the-air-aled-jones',
        title: 'Walking in the Air',
        artist: 'Aled Jones',
        year: 1985,
        altYear: 1982,
        altYearNote: 'The animated film The Snowman (sung by Peter Auty) first aired on Channel 4 in 1982.',
        ukPeak: 5,
        xmasNo1: false,
        tags: ['80s', 'uk-us-trap'],
        trivia:
          'Crucial UK distinction: Channel 4’s animated film The Snowman premiered in 1982 (with chorister Peter Auty singing the soundtrack), but Welsh teenager Aled Jones’s famous single release came three years later in November 1985, peaking at #5.',
        memoryHook: 'Film ’82, Aled Jones single ’85 (same year as Shakin’ Stevens!).',
        hint: 'Released three years after The Snowman first aired on Channel 4.'
      },
      {
        id: 'spaceman-came-travelling-de-burgh',
        title: 'A Spaceman Came Travelling',
        artist: 'Chris de Burgh',
        year: 1986,
        altYear: 1975,
        altYearNote: 'Originally an album track in 1975; released as a UK festive single in 1986.',
        ukPeak: 40,
        xmasNo1: false,
        tags: ['80s', 'uk-us-trap'],
        trivia:
          'A sci-fi retelling of the Nativity! Chris de Burgh originally included it on his 1975 album Spanish Train and Other Stories, but its UK single release came in December 1986 (peaking at #40), shortly after “The Lady in Red.”',
        memoryHook: 'Album ’75, UK single ’86 — riding the wave of “The Lady in Red.”',
        hint: 'Started as a 1975 album cut; issued as a UK single in the mid-80s.'
      },
      {
        id: 'fairytale-of-new-york-pogues',
        title: 'Fairytale of New York',
        artist: 'The Pogues feat. Kirsty MacColl',
        year: 1987,
        altYear: null,
        ukPeak: 2,
        xmasNo1: false,
        tags: ['80s'],
        trivia:
          'Frequently voted Britain’s favourite Christmas song, yet it famously NEVER reached #1! In December 1987 it was kept off the top spot by Pet Shop Boys’ “Always on My Mind.” Shane MacGowan reportedly wrote it partly as a bet with Elvis Costello.',
        memoryHook: '1987 = Pet Shop Boys (#1) blocked Fairytale of New York (#2).',
        hint: 'Voted Britain’s favourite festive song, yet blocked at #2 by Pet Shop Boys.'
      },
      {
        id: 'always-on-my-mind-psb',
        title: 'Always on My Mind',
        artist: 'Pet Shop Boys',
        year: 1987,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['80s', 'xmas-no1'],
        trivia:
          'Originally performed for an ITV Elvis Presley tribute special, audience demand forced its single release — and this hi-NRG synth cover went on to snatch the 1987 Christmas #1 away from The Pogues’ “Fairytale of New York.”',
        memoryHook: '1987 = The infamous #1 that kept Fairytale of New York at #2.',
        hint: 'Hi-NRG Elvis cover that famously beat The Pogues to Christmas #1.'
      },
      {
        id: 'driving-home-for-christmas-chris-rea',
        title: 'Driving Home for Christmas',
        artist: 'Chris Rea',
        year: 1988,
        altYear: 1986,
        altYearNote: 'Originally released as a low-key B-side in 1986; re-recorded & issued as a single in 1988.',
        ukPeak: 10,
        xmasNo1: false,
        tags: ['80s', 'uk-us-trap'],
        trivia:
          'Chris Rea dreamed up the lyrics while stuck in bumper-to-bumper traffic on the M4 in a Morris Mini with his wife driving him home to Middlesbrough because his driving licence was suspended! First a 1986 B-side, the re-recorded UK single arrived in 1988 (#53 originally, finally hitting #10 in 2021).',
        memoryHook: '1988 = Driving Home + Mistletoe & Wine (B-side was ’86).',
        hint: 'Re-recorded as a UK single two years after debuting as a 1986 B-side.'
      },
      {
        id: 'mistletoe-and-wine-cliff',
        title: 'Mistletoe and Wine',
        artist: 'Cliff Richard',
        year: 1988,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['80s', 'xmas-no1'],
        trivia:
          'Originally written for a 1976 musical about Hans Christian Andersen (where it was actually an ironic song sung by cynical townfolk). Cliff rewrote a couple of lines, turned it earnest, and bagged the 1988 Christmas #1 — Britain’s biggest-selling single of the year.',
        memoryHook: '1988 = Cliff’s Mistletoe & Wine (+ Driving Home for Christmas single).',
        hint: 'Cliff’s earnest smash from the same year as Chris Rea’s single release.'
      },
      {
        id: 'band-aid-ii',
        title: "Do They Know It's Christmas? (Band Aid II)",
        artist: 'Band Aid II',
        year: 1989,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['80s', 'xmas-no1'],
        trivia:
          'Produced by Stock Aitken Waterman and featuring Kylie Minogue, Jason Donovan, Bananarama, and Cliff Richard, Band Aid II closed out the 1980s at Christmas #1 — exactly five years after the 1984 original.',
        memoryHook: '1989 = 5 years after 1984! Stock Aitken Waterman closed the decade.',
        hint: 'Stock Aitken Waterman’s charity remake, five years after the original.'
      },
      {
        id: 'saviours-day-cliff',
        title: "Saviour's Day",
        artist: 'Cliff Richard',
        year: 1990,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'Just two years after “Mistletoe and Wine,” Cliff Richard scored his fourth (counting “The Young Ones”/“Mary’s Boy Child”/etc. — his third solo) Christmas #1 in December 1990, kicking off the 1990s.',
        memoryHook: '1990 = Cliff opened the 90s right after Band Aid II (’89).',
        hint: 'Cliff Richard’s follow-up Christmas #1 right at the start of the 1990s.'
      },
      {
        id: 'all-i-want-mariah',
        title: 'All I Want for Christmas Is You',
        artist: 'Mariah Carey',
        year: 1994,
        altYear: 2020,
        altYearNote: 'Peaked at #2 behind East 17 in 1994 — waited 26 years to hit UK #1 in Dec 2020!',
        ukPeak: 1,
        xmasNo1: false,
        tags: ['90s'],
        trivia:
          'Co-written by Mariah Carey and Walter Afanasieff in around 15 minutes during the summer of 1994. In Britain it was held at #2 by East 17’s “Stay Another Day” and didn’t reach UK #1 until December 2020 — 26 years after release!',
        memoryHook: '1994 = East 17 (#1) vs Mariah Carey (#2) — an unforgettable 90s duel.',
        hint: 'Kept at #2 by East 17; took 26 years to finally top the UK chart.'
      },
      {
        id: 'stay-another-day-east-17',
        title: 'Stay Another Day',
        artist: 'East 17',
        year: 1994,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'Not actually about Christmas — Tony Mortimer wrote it about his brother’s passing — so they simply added tubular bells and snow-filled white parkas to the video! That touch beat Mariah Carey to the 1994 UK Christmas #1.',
        memoryHook: '1994 = White parkas + tubular bells kept Mariah at #2.',
        hint: 'Added bells and white parkas to pip Mariah Carey to Christmas #1.'
      },
      {
        id: '2-become-1-spice-girls',
        title: '2 Become 1',
        artist: 'Spice Girls',
        year: 1996,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'Kicked off the Spice Girls’ legendary hat-trick of three consecutive UK Christmas #1s: “2 Become 1” (1996), “Too Much” (1997), and “Goodbye” (1998) — matching The Beatles’ 1960s record!',
        memoryHook: 'Spice Girls hat-trick: ’96 (2 Become 1), ’97 (Too Much), ’98 (Goodbye).',
        hint: 'The first of the Spice Girls’ three consecutive UK Christmas #1s.'
      },
      {
        id: 'millennium-prayer-cliff',
        title: 'The Millennium Prayer',
        artist: 'Cliff Richard',
        year: 1999,
        altYear: null,
        ukPeak: 1,
        xmasNo1: false,
        tags: ['90s'],
        trivia:
          'Set the words of the Lord’s Prayer to the tune of “Auld Lang Syne.” Despite many UK radio stations refusing to playlist it, it spent three weeks at UK #1 in late 1999 — before Westlife’s “I Have a Dream / Seasons in the Sun” beat it to the official Christmas #1 spot!',
        memoryHook: '1999 = Cliff hit #1 for 3 weeks, then Westlife pipped him to Xmas #1!',
        hint: 'Hit #1 for 3 weeks in late 1999 before Westlife took Xmas #1.'
      },
      {
        id: 'can-we-fix-it-bob',
        title: 'Can We Fix It?',
        artist: 'Bob the Builder',
        year: 2000,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['00s', 'xmas-no1'],
        trivia:
          'Sold over a million copies in the UK and defeated Westlife’s “What Makes a Man” to grab the very first Christmas #1 of the 2000s (and stayed #1 into January 2001).',
        memoryHook: '2000 = Bob the Builder kicked off the Noughties at #1.',
        hint: 'Children’s TV mascot who beat Westlife to the year-2000 Christmas #1.'
      },
      {
        id: 'christmas-time-darkness',
        title: "Christmas Time (Don't Let the Bells End)",
        artist: 'The Darkness',
        year: 2003,
        altYear: null,
        ukPeak: 2,
        xmasNo1: false,
        tags: ['00s'],
        trivia:
          'Lost out on the 2003 Christmas #1 to Gary Jules & Michael Andrews’ haunting “Mad World” — creating one of the starkest tonal contrasts in UK chart battle history: falsetto glam-rock bells vs melancholy Donnie Darko piano.',
        memoryHook: '2003 = Mad World (#1) beat The Darkness (#2) — joy vs gloom!',
        hint: 'Narrowly lost the 2003 Christmas #1 to Gary Jules’ “Mad World.”'
      },
      {
        id: 'mad-world-gary-jules',
        title: 'Mad World',
        artist: 'Michael Andrews feat. Gary Jules',
        year: 2003,
        altYear: 2001,
        altYearNote: 'Originally recorded for the film Donnie Darko in 2001; UK single pushed to Xmas 2003.',
        ukPeak: 1,
        xmasNo1: true,
        tags: ['00s', 'xmas-no1', 'uk-us-trap'],
        trivia:
          'A stripped-back cover of Tears for Fears’ 1982 hit recorded for the 2001 cult film Donnie Darko. Released as a UK single two years later, it became an unlikely, quietly devastating 2003 Christmas #1.',
        memoryHook: 'Film ’01, UK Xmas #1 ’03 (beating The Darkness).',
        hint: 'Donnie Darko cover that beat The Darkness’s bells to Christmas #1.'
      },
      {
        id: 'band-aid-20',
        title: "Do They Know It's Christmas? (Band Aid 20)",
        artist: 'Band Aid 20',
        year: 2004,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['00s', 'xmas-no1'],
        trivia:
          'Marking 20 years since 1984 (easy maths: 1984 + 20 = 2004!), featuring Chris Martin, Dizzee Rascal, Thom Yorke, and Busted — giving the song its third UK Christmas #1.',
        memoryHook: '1984 + 20 = 2004! The title literally tells you the year.',
        hint: 'Easy clue: released 20 years after the 1984 original.'
      },
      {
        id: 'hallelujah-alexandra-burke',
        title: 'Hallelujah',
        artist: 'Alexandra Burke',
        year: 2008,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['00s', 'xmas-no1'],
        trivia:
          'The X Factor winner’s cover of Leonard Cohen’s song became the fastest-selling single by a female solo artist in Europe at the time — and helped spark the grassroots Facebook rebellion against X Factor dominance the very next year.',
        memoryHook: '2008 = Alexandra Burke; 2009 = RATM rebellion against X Factor.',
        hint: 'X Factor Christmas #1 the year before Rage Against the Machine struck back.'
      },
      {
        id: 'killing-in-the-name-ratm',
        title: 'Killing in the Name',
        artist: 'Rage Against the Machine',
        year: 2009,
        altYear: 1992,
        altYearNote: 'Originally released in 1992 — campaigned to UK Christmas #1 in December 2009!',
        ukPeak: 1,
        xmasNo1: true,
        tags: ['00s', 'xmas-no1', 'uk-us-trap'],
        trivia:
          'A grassroots Facebook campaign by Jon and Tracy Morter rallied half a million buyers to stop The X Factor winning five consecutive Christmas #1s. Originally from 1992, this 2009 chart coup became the first download-only UK Christmas #1.',
        memoryHook: '1992 rock classic turned into the 2009 Facebook anti-X Factor Xmas #1.',
        hint: '1992 track propelled to the 2009 Xmas #1 by a famous Facebook campaign.'
      },
      {
        id: 'christmas-lights-coldplay',
        title: 'Christmas Lights',
        artist: 'Coldplay',
        year: 2010,
        altYear: null,
        ukPeak: 13,
        xmasNo1: false,
        tags: ['10s'],
        trivia:
          'Released as a digital download on 1 December 2010, its single-take music video was filmed along London’s South Bank near the Thames featuring three violin-playing Elvis impersonators and fireworks.',
        memoryHook: '2010 opens the 2010s on London’s South Bank with Coldplay.',
        hint: 'First year of the 2010s; video features violin-playing Elvises on the South Bank.'
      },
      {
        id: 'its-beginning-buble',
        title: "It's Beginning to Look a Lot Like Christmas",
        artist: 'Michael Bublé',
        year: 2011,
        altYear: null,
        ukPeak: 7,
        xmasNo1: false,
        tags: ['10s'],
        trivia:
          'Released on Michael Bublé’s blockbuster 2011 album Christmas, which went on to become one of the best-selling albums of the 21st century in the UK. The song itself was written back in 1951 by Meredith Willson.',
        memoryHook: '2011 = Bublé’s Christmas LP took over every UK supermarket forever.',
        hint: 'From Bublé’s monster 2010s festive LP (song originally written in 1951).'
      },
      {
        id: 'one-more-sleep-leona',
        title: 'One More Sleep',
        artist: 'Leona Lewis',
        year: 2013,
        altYear: null,
        ukPeak: 3,
        xmasNo1: false,
        tags: ['10s'],
        trivia:
          'Released on the exact same day (5 November 2013) as Kelly Clarkson’s “Underneath the Tree”! Leona Lewis’s Phil Spector-styled track became the highest-charting solo British female Christmas song since the 1980s.',
        memoryHook: '5 Nov 2013 = Modern Pop Double-Header: Leona Lewis AND Kelly Clarkson!',
        hint: 'Released on the exact same day as Kelly Clarkson’s “Underneath the Tree.”'
      },
      {
        id: 'underneath-the-tree-kelly',
        title: 'Underneath the Tree',
        artist: 'Kelly Clarkson',
        year: 2013,
        altYear: null,
        ukPeak: 12,
        xmasNo1: false,
        tags: ['10s'],
        trivia:
          'Dropped on the exact same November day in 2013 as Leona Lewis’s “One More Sleep” and Lily Allen’s John Lewis cover “Somewhere Only We Know” (five days later). Regularly rivals Mariah in modern festive streaming charts.',
        memoryHook: '2013 = Modern Classics Trio: Leona, Kelly & Lily Allen’s John Lewis bear!',
        hint: 'Shares its exact release date with Leona Lewis’s “One More Sleep.”'
      },
      {
        id: 'somewhere-only-we-know-lily',
        title: 'Somewhere Only We Know',
        artist: 'Lily Allen',
        year: 2013,
        altYear: null,
        ukPeak: 1,
        xmasNo1: false,
        tags: ['10s'],
        trivia:
          'A gentle piano cover of Keane’s 2004 hit recorded for John Lewis’s famous animated ad “The Bear and the Hare.” It spent three non-consecutive weeks at UK #1 in late 2013.',
        memoryHook: '2013 = The Bear and the Hare John Lewis ad (same year as Leona & Kelly).',
        hint: 'John Lewis’s “The Bear and the Hare” Christmas advert soundtrack.'
      },
      {
        id: 'santa-tell-me-ariana',
        title: 'Santa Tell Me',
        artist: 'Ariana Grande',
        year: 2014,
        altYear: null,
        ukPeak: 11,
        xmasNo1: false,
        tags: ['10s'],
        trivia:
          'Released on 24 November 2014, this breezily cynical R&B-pop tune grew into one of the biggest modern holiday streaming tracks of the 2020s — released the same month as Tom Odell’s “Real Love” (Monty the Penguin ad).',
        memoryHook: '2014 = Ariana + Monty the Penguin (Tom Odell) — right after 2013’s trio.',
        hint: 'Released in the same month as John Lewis’s Monty the Penguin advert.'
      },
      {
        id: 'real-love-tom-odell',
        title: 'Real Love',
        artist: 'Tom Odell',
        year: 2014,
        altYear: null,
        ukPeak: 7,
        xmasNo1: false,
        tags: ['10s'],
        trivia:
          'Cover of John Lennon’s late demo song for John Lewis’s heartwarming 2014 advert starring Monty the Penguin. Peaked at #7 in the UK Singles Chart.',
        memoryHook: '2014 = Monty the Penguin (following 2013’s Bear & the Hare).',
        hint: 'Soundtrack to John Lewis’s “Monty the Penguin” Christmas advert.'
      },
      {
        id: 'snowman-sia',
        title: 'Snowman',
        artist: 'Sia',
        year: 2017,
        altYear: null,
        ukPeak: 18,
        xmasNo1: false,
        tags: ['10s'],
        trivia:
          'Released on 9 November 2017 from her festive album Everyday Is Christmas. Initially a slow sleeper, a viral TikTok breath-holding singing challenge turned it into a huge recurring UK holiday hit years later.',
        memoryHook: '2017 = Everyday Is Christmas LP (same year Ed Sheeran’s Perfect took Xmas #1).',
        hint: 'Sleeper hit from Everyday Is Christmas that exploded later via TikTok.'
      },
      {
        id: 'i-love-sausage-rolls-ladbaby',
        title: 'I Love Sausage Rolls',
        artist: 'LadBaby',
        year: 2019,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Parody of “I Love Rock ’n’ Roll” raising funds for The Trussell Trust. It was the second of LadBaby’s record-breaking FIVE consecutive UK Christmas #1s from 2018 to 2022!',
        memoryHook: 'LadBaby run: 2018 (City), 2019 (Sausage Rolls), 2020, 2021, 2022.',
        hint: 'The second of LadBaby’s five consecutive UK Christmas #1s (2018–2022).'
      },
      {
        id: 'merry-christmas-ed-elton',
        title: 'Merry Christmas',
        artist: 'Ed Sheeran & Elton John',
        year: 2021,
        altYear: null,
        ukPeak: 1,
        xmasNo1: false,
        tags: ['20s'],
        trivia:
          'Released on 3 December 2021, the music video lovingly parodies classic British Christmas videos including “Last Christmas,” “Stay Another Day,” “Walking in the Air,” and “Merry Christmas Everyone.” It hit #1 for two weeks before LadBaby’s “Sausage Rolls for Everyone” (also featuring Ed & Elton!) grabbed Xmas #1.',
        memoryHook: '2021 = Ed & Elton hit #1, then featured on LadBaby’s Xmas #1 too.',
        hint: 'Hit #1 before the same duo joined LadBaby for the 2021 Xmas #1.'
      },
      {
        id: 'youre-christmas-to-me-sam-ryder',
        title: "You're Christmas to Me",
        artist: 'Sam Ryder',
        year: 2023,
        altYear: null,
        ukPeak: 2,
        xmasNo1: false,
        tags: ['20s'],
        trivia:
          'Recorded for the Amazon Prime film Your Christmas or Mine 2. Eurovision hero Sam Ryder pushed Wham!’s “Last Christmas” hard in the 2023 festive chart race, finishing at #2 behind Wham!’s historic first Christmas #1.',
        memoryHook: '2023 = Same race where Wham! finally grabbed their first Xmas #1 (plus Cher!).',
        hint: 'Eurovision star who finished runner-up to Wham! in the 2023 Xmas #1 race.'
      },
      {
        id: 'dj-play-a-christmas-song-cher',
        title: 'DJ Play a Christmas Song',
        artist: 'Cher',
        year: 2023,
        altYear: null,
        ukPeak: 18,
        xmasNo1: false,
        tags: ['20s'],
        trivia:
          'Released in October 2023 from Cher’s first Christmas album, this euphoric dance anthem made Cher the first solo artist to achieve a Top 40 hit in the US across seven consecutive decades — and climbed into the UK Top 20.',
        memoryHook: '2023 = Cher & Sam Ryder brought disco and Eurovision energy to Xmas.',
        hint: 'Dance anthem from Cher’s first-ever Christmas album in the 2020s.'
      },
      {
        id: 'xmas-kylie',
        title: 'XMAS',
        artist: 'Kylie Minogue',
        year: 2025,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2025,
        tags: ['20s', 'xmas-no1'],
        trivia:
          'Released via Amazon Music in 2025, Kylie Minogue held off Wham!’s “Last Christmas” (#2) to capture her very first UK Christmas #1 — making her the first female solo artist to score UK #1 singles across four different decades.',
        memoryHook: '2025 = Kylie broke Wham!’s streak between ’23/’24 and ’26!',
        hint: 'Made Kylie the first female solo artist with UK #1s in four different decades.'
      },
      /* -------- Complete UK Official Christmas #1s (1952–2026) -------- */
      {
        id: 'here-in-my-heart-al-martino',
        title: 'Here in My Heart',
        artist: 'Al Martino',
        year: 1952,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1952,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'The very first UK Singles Chart #1 AND the very first UK Official Christmas #1 ever! It topped the debut NME chart published on 14 November 1952 and stayed there for nine consecutive weeks.',
        memoryHook: '1952 = Genesis of the UK Singles Chart — Al Martino started it all.',
        hint: 'The very first UK #1 AND the first UK Christmas #1 ever.'
      },
      {
        id: 'answer-me-frankie-laine',
        title: 'Answer Me',
        artist: 'Frankie Laine',
        year: 1953,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1953,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'Originally banned by the BBC for its religious lyric (“Answer me, Lord above”), it was re-recorded with amended words (“Answer me, O my love”) and went on to spend eight weeks at #1, including Christmas 1953.',
        memoryHook: '1953 = Coronation year! Frankie Laine re-recorded a lyric to pass the BBC.',
        hint: 'Second-ever UK Christmas #1; originally had lyrics changed for the BBC.'
      },
      {
        id: 'lets-have-another-party-winifred',
        title: "Let's Have Another Party",
        artist: 'Winifred Atwell',
        year: 1954,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1954,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'Trinidadian pianist Winifred Atwell made history as the first Black artist to top the UK Singles Chart — and the first female instrumentalist to score a UK Christmas #1, playing a honky-tonk medley on her battered “other piano.”',
        memoryHook: '1954 = Winifred Atwell’s honky-tonk piano party.',
        hint: 'Historic piano medley by the first Black artist to hit UK #1.'
      },
      {
        id: 'christmas-alphabet-dickie',
        title: 'Christmas Alphabet',
        artist: 'Dickie Valentine',
        year: 1955,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1955,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'Remarkably, this was the very FIRST Christmas-themed song to claim the UK Official Christmas #1 spot (the first three winners weren’t actually festive songs!).',
        memoryHook: '1955 = C-H-R-I-S-T-M-A-S! First genuinely Christmassy Xmas #1.',
        hint: 'The very first actually Christmas-themed song to win UK Xmas #1.'
      },
      {
        id: 'just-walkin-in-the-rain-johnnie-ray',
        title: "Just Walkin' in the Rain",
        artist: 'Johnnie Ray',
        year: 1956,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1956,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'Originally written by inmates at Tennessee State Prison, Johnnie Ray’s booming rendition spent seven weeks at #1 in late 1956 — including Christmas week — before Harry Belafonte arrived the next year.',
        memoryHook: '1956 = Pre-Belafonte crooner hit written in a US prison.',
        hint: '1950s Christmas #1 famously written by inmates in Tennessee.'
      },
      {
        id: 'its-only-make-believe-conway',
        title: "It's Only Make Believe",
        artist: 'Conway Twitty',
        year: 1958,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1958,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'The dramatic ballad topped both the US Billboard Hot 100 and the UK Singles Chart in late 1958. Many listeners initially assumed the husky-voiced singer was Elvis Presley.',
        memoryHook: '1958 = Between Belafonte (’57) and Emile Ford (’59) — sounded like Elvis.',
        hint: 'Dramatic late-50s Xmas #1 often mistaken for Elvis Presley.'
      },
      {
        id: 'what-do-you-want-emile-ford',
        title: 'What Do You Want to Make Those Eyes at Me For',
        artist: 'Emile Ford & The Checkmates',
        year: 1959,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1959,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'A revival of a 1916 song featuring a pioneering home-recorded echo sound. Emile Ford closed out the 1950s at Christmas #1 and spent six weeks at the top.',
        memoryHook: '1959 = Closed the 1950s Xmas #1s with British rock ’n’ roll echo.',
        hint: 'Revival of a 1916 tune that closed the 1950s at UK Christmas #1.'
      },
      {
        id: 'i-love-you-cliff-shadows',
        title: 'I Love You',
        artist: 'Cliff Richard & The Shadows',
        year: 1960,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1960,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'Cliff Richard’s first-ever UK Christmas #1 (long before “Mistletoe and Wine” in 1988!). Written by The Shadows’ Bruce Welch, it opened the 1960s festive chart.',
        memoryHook: '1960 = Cliff’s VERY first Christmas #1 opened the 60s.',
        hint: 'Cliff Richard’s very first UK Christmas #1 (with The Shadows).'
      },
      {
        id: 'moon-river-danny-williams',
        title: 'Moon River',
        artist: 'Danny Williams',
        year: 1961,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1961,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'South African singer Danny Williams beat the original Breakfast at Tiffany’s version in Britain with his lush orchestral cover — becoming the second Black artist to achieve a UK #1 after Winifred Atwell.',
        memoryHook: '1961 = Breakfast at Tiffany’s theme claimed Christmas #1.',
        hint: 'Theme from Breakfast at Tiffany’s — won Xmas #1 between Cliff and Elvis.'
      },
      {
        id: 'return-to-sender-elvis',
        title: 'Return to Sender',
        artist: 'Elvis Presley',
        year: 1962,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1962,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'From the film Girls! Girls! Girls!, this postal-themed rock ’n’ roll classic became Elvis Presley’s sole UK Official Christmas #1 during his lifetime.',
        memoryHook: '1962 = Elvis’s only Xmas #1 — right before The Beatles took over (’63–’65).',
        hint: 'Elvis Presley’s sole UK Christmas #1, right before Beatlemania struck.'
      },
      {
        id: 'i-want-to-hold-your-hand-beatles',
        title: 'I Want to Hold Your Hand',
        artist: 'The Beatles',
        year: 1963,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1963,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'The first of The Beatles’ three consecutive UK Christmas #1s (1963, 1964, 1965) — and their fourth overall including 1967! It racked up over a million advance UK orders before release.',
        memoryHook: 'Beatles Xmas run: ’63 (Hold Your Hand), ’64 (I Feel Fine), ’65 (Day Tripper), ’67 (Hello, Goodbye).',
        hint: 'First of The Beatles’ three consecutive UK Christmas #1s.'
      },
      {
        id: 'i-feel-fine-beatles',
        title: 'I Feel Fine',
        artist: 'The Beatles',
        year: 1964,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1964,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'Famous for opening with one of the earliest deliberate uses of guitar feedback on a pop record — John Lennon leaning his Gibson J-160E against a Vox amplifier. It gave The Beatles back-to-back Christmas #1s.',
        memoryHook: '1964 = Beatles Xmas #1 #2 (guitar feedback opening!).',
        hint: 'Middle entry in The Beatles’ 1963–65 Xmas #1 hat-trick.'
      },
      {
        id: 'day-tripper-we-can-work-it-out-beatles',
        title: 'Day Tripper / We Can Work It Out',
        artist: 'The Beatles',
        year: 1965,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1965,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'The very first double A-side single to reach UK #1! It completed The Beatles’ historic three-peat of consecutive Christmas #1s (1963–1965) and spent five weeks on top.',
        memoryHook: '1965 = Britain’s first double A-side #1 completed The Beatles’ hat-trick.',
        hint: 'The first double A-side UK #1; completed The Beatles’ 63–65 hat-trick.'
      },
      {
        id: 'green-green-grass-tom-jones',
        title: 'Green, Green Grass of Home',
        artist: 'Tom Jones',
        year: 1966,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1966,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'Broke The Beatles’ festive streak in 1966 with a dramatic twist ending about a prisoner dreaming of home on death row. It sold over a million copies in Britain and spent seven weeks at #1.',
        memoryHook: '1966 = Tom Jones broke up The Beatles’ Xmas streak (between ’65 and ’67).',
        hint: 'Welsh powerhouse who interrupted The Beatles’ run of Xmas #1s.'
      },
      {
        id: 'hello-goodbye-beatles',
        title: 'Hello, Goodbye',
        artist: 'The Beatles',
        year: 1967,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1967,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'The Beatles’ fourth and final UK Christmas #1 — staying at the top for seven weeks across the Summer of Love’s festive aftermath (with “I Am the Walrus” as the legendary B-side!).',
        memoryHook: '1967 = Beatles’ 4th & final Xmas #1 (B-side: I Am the Walrus).',
        hint: 'The Beatles’ fourth and final UK Christmas #1.'
      },
      {
        id: 'lily-the-pink-scaffold',
        title: 'Lily the Pink',
        artist: 'The Scaffold',
        year: 1968,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1968,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'Comedy-poetry trio featuring Mike McGear (Paul McCartney’s brother!) and Roger McGough. Their “medicinal compound” drinking song featured uncredited backing vocals from Elton John and Graham Nash!',
        memoryHook: '1968 = Paul McCartney’s brother’s group with Elton John on backing vocals!',
        hint: 'Novelty “medicinal compound” #1 featuring Paul McCartney’s brother.'
      },
      {
        id: 'two-little-boys-rolf',
        title: 'Two Little Boys',
        artist: 'Rolf Harris',
        year: 1969,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1969,
        tags: ['vintage', 'xmas-no1'],
        trivia:
          'A revival of a 1902 American Civil War ballad that closed out the 1960s at UK Christmas #1 and topped the chart for six weeks into 1970.',
        memoryHook: '1969 = Closed out the 1960s UK Xmas #1s (1902 song revival).',
        hint: 'Revival of a 1902 ballad that closed out the 1960s Xmas #1s.'
      },
      {
        id: 'i-hear-you-knocking-dave-edmunds',
        title: 'I Hear You Knocking',
        artist: 'Dave Edmunds',
        year: 1970,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1970,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'Welsh rocker Dave Edmunds recorded this punchy remake of Smiley Lewis’s 1955 R&B track almost single-handedly at Rockfield Studios — giving him the very first Christmas #1 of the 1970s (six weeks at #1).',
        memoryHook: '1970 = Opened the 70s with Rockfield rock ’n’ roll!',
        hint: 'Remake of a 1955 R&B song that kicked off the 1970s Xmas #1s.'
      },
      {
        id: 'ernie-benny-hill',
        title: 'Ernie (The Fastest Milkman in the West)',
        artist: 'Benny Hill',
        year: 1971,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1971,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'Benny Hill’s comedy Western about a love triangle between Ernie, Sue, and Two-Ton Ted from Teddington topped the chart for four weeks over Christmas 1971 — with the sound of clinking milk bottles recorded in a pub garden!',
        memoryHook: '1971 = “Two-Ton Ted from Teddington” fought Ernie for Sue.',
        hint: 'Comedy milkman Western battling Two-Ton Ted from Teddington.'
      },
      {
        id: 'long-haired-lover-osmond',
        title: 'Long Haired Lover from Liverpool',
        artist: 'Little Jimmy Osmond',
        year: 1972,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1972,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'At just 9 years and 8 months old, Little Jimmy Osmond became the youngest solo artist ever to top the UK Singles Chart — a record that still stands! He kept Chuck Berry’s “My Ding-a-Ling” off the 1972 festive throne.',
        memoryHook: '1972 = Youngest-ever solo UK #1 (age 9), the year before Slade’s glam explosion.',
        hint: 'Sung by the youngest-ever solo artist to top the UK Singles Chart (age 9).'
      },
      {
        id: 'bohemian-rhapsody-queen-1975',
        title: 'Bohemian Rhapsody',
        artist: 'Queen',
        year: 1975,
        altYear: 1991,
        altYearNote: 'Won UK Christmas #1 twice — first in 1975 (9 weeks at #1), then again in 1991!',
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1975,
        tags: ['70s', 'xmas-no1', 'uk-us-trap'],
        trivia:
          'At nearly six minutes long, Freddie Mercury’s operatic epic smashed radio rules, spent nine weeks at UK #1, kept Greg Lake’s “I Believe in Father Christmas” at #2, and became the only single to win UK Christmas #1 twice (1975 & 1991)!',
        memoryHook: '1975 = Held Greg Lake at #2; later repeated Xmas #1 in 1991.',
        hint: 'Operatic rock masterpiece that held Greg Lake at #2 in 1975.'
      },
      {
        id: 'mull-of-kintyre-wings',
        title: 'Mull of Kintyre',
        artist: 'Wings',
        year: 1977,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1977,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'The Campbeltown Pipe Band joined Paul McCartney & Wings on this Scottish ode, turning it into the FIRST single to sell over 2 million copies in the UK — spending nine weeks at #1 over Christmas 1977.',
        memoryHook: '1977 = First UK single to smash 2 million sales (two years before Wonderful Christmastime).',
        hint: 'Bagpipe anthem that became Britain’s first 2-million-selling single.'
      },
      {
        id: 'another-brick-pink-floyd',
        title: 'Another Brick in the Wall (Part 2)',
        artist: 'Pink Floyd',
        year: 1979,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1979,
        tags: ['70s', 'xmas-no1'],
        trivia:
          'Featuring pupils from Islington Green School in North London chanting “We don’t need no education,” Pink Floyd’s sole UK #1 single closed out the 1970s at Christmas #1!',
        memoryHook: '1979 = Closed the 70s — same year as Paul McCartney’s Wonderful Christmastime.',
        hint: 'North London school choir anthem that closed out the 1970s Xmas #1s.'
      },
      {
        id: 'grandma-st-winifreds',
        title: "There's No One Quite Like Grandma",
        artist: "St Winifred's School Choir",
        year: 1980,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1980,
        tags: ['80s', 'xmas-no1'],
        trivia:
          'Recorded by Stockport schoolchildren originally for the Queen Mother’s 80th birthday. It knocked John Lennon’s “(Just Like) Starting Over” off #1 in December 1980, keeping both Lennon and Jona Lewie’s “Stop the Cavalry” off Xmas #1!',
        memoryHook: '1980 = Stockport school choir kept Jona Lewie off Xmas #1.',
        hint: 'Written for the Queen Mother’s 80th; beat Jona Lewie in 1980.'
      },
      {
        id: 'dont-you-want-me-human-league',
        title: "Don't You Want Me",
        artist: 'The Human League',
        year: 1981,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1981,
        tags: ['80s', 'xmas-no1'],
        trivia:
          'Philip Oakey nearly dropped this track from the album Dare and argued fiercely against making it a single — yet it became the biggest-selling single of 1981, Sheffield’s defining synth-pop Xmas #1!',
        memoryHook: '1981 = Synth-pop triumph from Dare (almost left off the single list!).',
        hint: 'Sheffield synth-pop smash that nearly wasn’t released as a single.'
      },
      {
        id: 'save-your-love-renee-renato',
        title: 'Save Your Love',
        artist: 'Renée and Renato',
        year: 1982,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1982,
        tags: ['80s', 'xmas-no1'],
        trivia:
          'Birmingham waitress Hilary Lester (“Renée”) and Italian waiter Renato Pagliari beat both David Essex (#2) and Bowie & Bing Crosby (#3) to win the 1982 UK Christmas #1 with this gloriously earnest operatic duet.',
        memoryHook: '1982 = Waiter + waitress beat Bowie/Crosby (#3) & David Essex (#2)!',
        hint: 'Operatic novelty duet that shocked Bowie & Bing Crosby in 1982.'
      },
      {
        id: 'only-you-flying-pickets',
        title: 'Only You',
        artist: 'The Flying Pickets',
        year: 1983,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1983,
        tags: ['80s', 'xmas-no1'],
        trivia:
          'An a cappella cover of Yazoo’s 1982 synth hit, making The Flying Pickets the first vocal-only group to reach UK Christmas #1 — staying at the top for five weeks.',
        memoryHook: '1983 = A cappella Yazoo cover, the year right before Band Aid.',
        hint: 'A cappella cover of Yazoo’s synth classic, one year before Band Aid.'
      },
      {
        id: 'reet-petite-jackie-wilson',
        title: 'Reet Petite',
        artist: 'Jackie Wilson',
        year: 1986,
        altYear: 1957,
        altYearNote: 'Originally released in 1957 (peaked #6 UK); claymation video sent it to Xmas #1 in 1986!',
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1986,
        tags: ['80s', 'xmas-no1', 'uk-us-trap'],
        trivia:
          'A brilliant 29-year chart trap! Originally a 1957 hit written by Berry Gordy (founder of Motown), a charming claymation music video shown on BBC2 propelled Jackie Wilson posthumously to the 1986 UK Christmas #1.',
        memoryHook: 'Original 1957, UK Xmas #1 1986 — thanks to a claymation BBC2 video!',
        hint: '1957 Motown-penned classic sent to 1980s Xmas #1 by a claymation video.'
      },
      {
        id: 'bohemian-rhapsody-queen-1991',
        title: 'Bohemian Rhapsody / These Are the Days of Our Lives',
        artist: 'Queen',
        year: 1991,
        altYear: 1975,
        altYearNote: 'First hit Xmas #1 in 1975; re-issued as a charity double A-side in Dec 1991!',
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1991,
        tags: ['90s', 'xmas-no1', 'uk-us-trap'],
        trivia:
          'Following Freddie Mercury’s death in November 1991, this charity double A-side raised over £1 million for the Terrence Higgins Trust and made “Bohemian Rhapsody” the only song to hold UK Christmas #1 in two separate decades (1975 & 1991).',
        memoryHook: '1991 = Charity reissue after Freddie Mercury’s passing (16 yrs after 1975).',
        hint: 'Double A-side charity reissue that made Queen two-time Xmas #1 winners.'
      },
      {
        id: 'i-will-always-love-you-whitney',
        title: 'I Will Always Love You',
        artist: 'Whitney Houston',
        year: 1992,
        altYear: 1974,
        altYearNote: 'Written and originally recorded by Dolly Parton in 1974.',
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1992,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'From The Bodyguard soundtrack, Whitney Houston’s soaring cover of Dolly Parton’s 1974 song spent 10 consecutive weeks at UK #1 — easily claiming the 1992 Christmas crown.',
        memoryHook: '1992 = The Bodyguard dominated Christmas for 10 weeks straight.',
        hint: 'The Bodyguard ballad that spent 10 straight weeks at UK #1.'
      },
      {
        id: 'mr-blobby',
        title: 'Mr Blobby',
        artist: 'Mr Blobby',
        year: 1993,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1993,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'Spinning off Noel’s House Party, the chaotic pink-and-yellow polka-dot mascot famously beat Take That’s “Babe” AND Meat Loaf’s “I’d Do Anything for Love” to become arguably Britain’s most notorious Christmas #1!',
        memoryHook: '1993 = Peak chaos! Blobby beat Take That & Meat Loaf.',
        hint: 'Noel’s House Party pink polka-dot mascot who stunned Take That.'
      },
      {
        id: 'earth-song-michael-jackson',
        title: 'Earth Song',
        artist: 'Michael Jackson',
        year: 1995,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1995,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'Michael Jackson’s biggest-ever selling single in the UK! It topped the chart for six weeks over Christmas 1995, defeating The Beatles’ comeback single “Free as a Bird.”',
        memoryHook: '1995 = MJ’s biggest UK seller (between East 17 ’94 and Spice Girls ’96).',
        hint: 'Michael Jackson’s biggest-ever UK seller; beat The Beatles’ “Free as a Bird.”'
      },
      {
        id: 'too-much-spice-girls',
        title: 'Too Much',
        artist: 'Spice Girls',
        year: 1997,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1997,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'Featured in their film Spice World, this doo-wop-infused ballad locked in the middle leg of the Spice Girls’ three consecutive UK Christmas #1s (1996, 1997, 1998).',
        memoryHook: 'Spice Girls hat-trick: ’96 (2 Become 1), ’97 (Too Much), ’98 (Goodbye).',
        hint: 'Middle song of the Spice Girls’ 1996–98 Xmas #1 hat-trick.'
      },
      {
        id: 'goodbye-spice-girls',
        title: 'Goodbye',
        artist: 'Spice Girls',
        year: 1998,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1998,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'Their first single released after Geri Halliwell’s departure, it completed their historic hat-trick of three consecutive UK Christmas #1s — matching The Beatles’ 1963–65 record!',
        memoryHook: '1998 = Completed Spice Girls’ 3-in-a-row matching The Beatles.',
        hint: 'Final entry of the Spice Girls’ 3-in-a-row Xmas #1 run.'
      },
      {
        id: 'i-have-a-dream-westlife',
        title: 'I Have a Dream / Seasons in the Sun',
        artist: 'Westlife',
        year: 1999,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 1999,
        tags: ['90s', 'xmas-no1'],
        trivia:
          'A sneaky quiz favourite: Cliff Richard’s “The Millennium Prayer” topped the chart for 3 weeks right beforehand, but Westlife’s double A-side cover of ABBA & Terry Jacks actually won the official 1999 UK Christmas #1!',
        memoryHook: '1999 = Westlife snatched the final Xmas #1 of the 20th century from Cliff!',
        hint: 'Double A-side ABBA cover that beat Cliff’s “Millennium Prayer” to Xmas #1.'
      },
      {
        id: 'somethin-stupid-robbie-nicole',
        title: "Somethin' Stupid",
        artist: 'Robbie Williams & Nicole Kidman',
        year: 2001,
        altYear: 1967,
        altYearNote: 'Frank & Nancy Sinatra’s original was a UK #1 back in 1967.',
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2001,
        tags: ['00s', 'xmas-no1'],
        trivia:
          'Remake of Frank and Nancy Sinatra’s 1967 chart-topper (the only father-daughter UK #1!). Robbie Williams and Nicole Kidman cruised to Christmas #1 right after Bob the Builder (2000).',
        memoryHook: '2001 = Swing era Robbie! Right after Bob (2000) & before Girls Aloud (2002).',
        hint: 'Swing duet remaking Frank & Nancy Sinatra’s 1967 #1.'
      },
      {
        id: 'sound-of-the-underground-girls-aloud',
        title: 'Sound of the Underground',
        artist: 'Girls Aloud',
        year: 2002,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2002,
        tags: ['00s', 'xmas-no1'],
        trivia:
          'Debut single from the winners of ITV’s Popstars: The Rivals — beating boyband rivals One True Voice to become one of the most critically acclaimed British pop singles of the 2000s.',
        memoryHook: '2002 = Popstars: The Rivals launch (between Robbie ’01 & Mad World ’03).',
        hint: 'Debut single from Popstars: The Rivals winners, beating One True Voice.'
      },
      {
        id: 'thats-my-goal-shayne-ward',
        title: "That's My Goal",
        artist: 'Shayne Ward',
        year: 2005,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2005,
        tags: ['00s', 'xmas-no1'],
        trivia:
          'The FIRST of The X Factor’s winner singles to claim UK Christmas #1 (starting a 2005–2008 streak), shifting over 313,000 copies on its opening Wednesday alone!',
        memoryHook: 'X Factor Xmas run: ’05 Shayne, ’06 Leona, ’07 Leon, ’08 Alexandra.',
        hint: 'Kicked off The X Factor’s four-year Christmas #1 streak in the mid-2000s.'
      },
      {
        id: 'a-moment-like-this-leona',
        title: 'A Moment Like This',
        artist: 'Leona Lewis',
        year: 2006,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2006,
        tags: ['00s', 'xmas-no1'],
        trivia:
          'Broke a world record at the time for over 50,000 downloads in just 30 minutes after Leona Lewis won Series 3 of The X Factor — giving the show its second straight Christmas #1.',
        memoryHook: '2006 = Second X Factor Xmas #1 (between Shayne ’05 & Leon ’07).',
        hint: 'Leona Lewis’s X Factor winner single (7 years before “One More Sleep”).'
      },
      {
        id: 'when-you-believe-leon-jackson',
        title: 'When You Believe',
        artist: 'Leon Jackson',
        year: 2007,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2007,
        tags: ['00s', 'xmas-no1'],
        trivia:
          'Cover of Mariah Carey & Whitney Houston’s Prince of Egypt ballad, securing Series 4 X Factor winner Leon Jackson the 2007 Christmas #1 (the third of four consecutive X Factor wins).',
        memoryHook: '2007 = Third X Factor Xmas #1 (right before Alexandra Burke ’08).',
        hint: 'Scottish X Factor winner’s cover of a Prince of Egypt duet.'
      },
      {
        id: 'when-we-collide-matt-cardle',
        title: 'When We Collide',
        artist: 'Matt Cardle',
        year: 2010,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2010,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Re-titled cover of Biffy Clyro’s “Many of Horror,” this X Factor winner single bounced back after RATM’s 2009 upset to reclaim Christmas #1 in 2010 and sell over a million UK copies.',
        memoryHook: '2010 = X Factor bounced back the year after Rage Against the Machine (’09).',
        hint: 'X Factor cover of Biffy Clyro’s “Many of Horror” right after RATM.'
      },
      {
        id: 'wherever-you-are-military-wives',
        title: 'Wherever You Are',
        artist: 'Military Wives with Gareth Malone',
        year: 2011,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2011,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Composed by Paul Mealor from letters written by wives and partners of British troops serving in Afghanistan. Featured on BBC Two’s The Choir, it outsold the rest of the Top 10 combined!',
        memoryHook: '2011 = Charity choir triumph (same year Bublé’s Christmas LP dropped).',
        hint: 'Gareth Malone’s charity choir that outsold the rest of the Top 10 combined.'
      },
      {
        id: 'he-aint-heavy-justice-collective',
        title: "He Ain't Heavy, He's My Brother",
        artist: 'The Justice Collective',
        year: 2012,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2012,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'All-star cover of The Hollies’ 1969 classic (featuring Paul McCartney, Robbie Williams, Paloma Faith & Melanie C) raising funds for Hillsborough justice charities — beating X Factor’s James Arthur to Xmas #1.',
        memoryHook: '2012 = Hillsborough charity #1 (followed Military Wives ’11).',
        hint: 'All-star Hollies cover raising funds for Hillsborough families.'
      },
      {
        id: 'skyscraper-sam-bailey',
        title: 'Skyscraper',
        artist: 'Sam Bailey',
        year: 2013,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2013,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Cover of Demi Lovato’s ballad by Series 10 X Factor winner (and former prison officer) Sam Bailey — the same year Leona Lewis, Kelly Clarkson & Lily Allen all released modern Christmas staples!',
        memoryHook: '2013 = Sam Bailey won Xmas #1 alongside Leona, Kelly & Lily Allen.',
        hint: 'Demi Lovato cover by X Factor’s prison-officer winner.'
      },
      {
        id: 'something-i-need-ben-haenow',
        title: 'Something I Need',
        artist: 'Ben Haenow',
        year: 2014,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2014,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Van driver turned X Factor Series 11 winner Ben Haenow covered OneRepublic’s song to take The X Factor’s final-ever UK Christmas #1 (defeating Mark Ronson & Bruno Mars’ “Uptown Funk”!).',
        memoryHook: '2014 = The X Factor’s very last Christmas #1 — beat “Uptown Funk”!',
        hint: 'The X Factor’s final Christmas #1; narrowly beat “Uptown Funk.”'
      },
      {
        id: 'a-bridge-over-you-nhs-choir',
        title: 'A Bridge Over You',
        artist: 'Lewisham and Greenwich NHS Choir',
        year: 2015,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2015,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Mash-up of “Bridge over Troubled Water” and Coldplay’s “Fix You” that famously won with help from Justin Bieber telling his own fans to buy the NHS Choir’s single instead of his own “Love Yourself”!',
        memoryHook: '2015 = Justin Bieber told his fans to vote the NHS Choir to #1!',
        hint: 'Mash-up of Simon & Garfunkel and Coldplay backed by Justin Bieber.'
      },
      {
        id: 'rockabye-clean-bandit',
        title: 'Rockabye',
        artist: 'Clean Bandit feat. Sean Paul & Anne-Marie',
        year: 2016,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2016,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Already in the middle of a nine-week run at UK #1, this dancehall-classical track became the first non-charity, non-TV-talent-show Christmas #1 since 2004’s charity smash (really since 2003’s Mad World)!',
        memoryHook: '2016 = Nine-week pop smash between NHS Choir (’15) and Ed Sheeran (’17).',
        hint: 'Dancehall-strings anthem that held #1 for nine weeks through Xmas 2016.'
      },
      {
        id: 'perfect-ed-sheeran',
        title: 'Perfect',
        artist: 'Ed Sheeran',
        year: 2017,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2017,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Boosted by duets with both Beyoncé and Andrea Bocelli, Ed Sheeran’s wedding classic dominated Christmas 2017 — earning him his first solo UK Christmas #1, the year before LadBaby’s five-year reign began.',
        memoryHook: '2017 = Ed’s solo Xmas #1 (right before LadBaby started in 2018).',
        hint: 'Duet-boosted wedding ballad the year before LadBaby’s 5-year streak.'
      },
      {
        id: 'we-built-this-city-ladbaby',
        title: 'We Built This City',
        artist: 'LadBaby',
        year: 2018,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2018,
        tags: ['10s', 'xmas-no1'],
        trivia:
          'Re-writing Starship’s 1985 anthem as “…on Sausage Rolls,” Nottingham blogger LadBaby (Mark & Roxanne Hoyle) beat Ariana Grande’s “thank u, next” to launch an unprecedented five-year Christmas #1 streak for The Trussell Trust!',
        memoryHook: 'LadBaby run: 2018 (City), 2019 (Love), 2020 (Eatin’), 2021 (Elton/Ed), 2022 (Food Aid).',
        hint: 'Starship sausage-roll parody that started LadBaby’s 5-year streak.'
      },
      {
        id: 'dont-stop-me-eatin-ladbaby',
        title: "Don't Stop Me Eatin'",
        artist: 'LadBaby',
        year: 2020,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2020,
        tags: ['20s', 'xmas-no1'],
        trivia:
          'Parody of Journey’s “Don’t Stop Believin’” — securing LadBaby’s third straight UK Christmas #1 during the 2020 pandemic winter (matching The Beatles and Spice Girls’ three-peats!).',
        memoryHook: '2020 = LadBaby #3 (matched The Beatles & Spice Girls at 3 in a row).',
        hint: 'Journey parody that gave LadBaby three consecutive Xmas #1s.'
      },
      {
        id: 'sausage-rolls-for-everyone-ladbaby',
        title: 'Sausage Rolls for Everyone',
        artist: 'LadBaby feat. Ed Sheeran & Elton John',
        year: 2021,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2021,
        tags: ['20s', 'xmas-no1'],
        trivia:
          'A cheeky festive rework of Ed & Elton’s own 2021 #1 “Merry Christmas” — pushing LadBaby to four straight Christmas #1s, tying The Beatles’ all-time total!',
        memoryHook: '2021 = LadBaby #4, joined by Ed Sheeran & Elton John.',
        hint: 'LadBaby’s 4th straight Xmas #1, reworked from Ed & Elton’s own hit.'
      },
      {
        id: 'food-aid-ladbaby',
        title: 'Food Aid',
        artist: 'LadBaby',
        year: 2022,
        altYear: null,
        ukPeak: 1,
        xmasNo1: true,
        xmasNo1Year: 2022,
        tags: ['20s', 'xmas-no1'],
        trivia:
          'Charity parody of Band Aid’s “Do They Know It’s Christmas?” featuring Martin Lewis! It sealed LadBaby’s record-breaking fifth consecutive UK Christmas #1 — surpassing The Beatles’ historic record of four overall.',
        memoryHook: '2022 = LadBaby #5 (with Martin Lewis!), breaking The Beatles’ record.',
        hint: 'Band Aid parody featuring Martin Lewis that broke The Beatles’ Xmas #1 record.'
      }
    ],
    extraTrivia: [
      {
        id: 'trivia-wham-three-peat',
        prompt: 'Which recording made Official Chart history in 2026 by becoming the first exact track to win UK Christmas #1 three times (2023, 2024 & 2026)?',
        options: [
          'Wham! — "Last Christmas"',
          'Slade — "Merry Xmas Everybody"',
          'Mariah Carey — "All I Want for Christmas Is You"',
          'Band Aid — "Do They Know It\'s Christmas?"'
        ],
        correct: 0,
        explanation: 'Wham!’s 1984 classic "Last Christmas" finally claimed Xmas #1 in 2023, repeated in 2024, and won a historic third time in 2026 (marking the 10th anniversary of George Michael’s passing).'
      },
      {
        id: 'trivia-ladbaby-streak',
        prompt: 'How many consecutive UK Christmas #1 singles did LadBaby achieve between 2018 and 2022?',
        options: ['3', '4', '5', '6'],
        correct: 2,
        explanation: 'LadBaby scored five consecutive UK Christmas #1s (2018–2022), breaking The Beatles’ record of four.'
      },
      {
        id: 'trivia-spice-girls-hattrick',
        prompt: 'Which British group scored three consecutive UK Christmas #1 singles in 1996, 1997, and 1998?',
        options: ['Take That', 'Spice Girls', 'All Saints', 'Westlife'],
        correct: 1,
        explanation: 'The Spice Girls topped the UK Christmas chart three years running with "2 Become 1" (1996), "Too Much" (1997), and "Goodbye" (1998).'
      },
      {
        id: 'trivia-fairytale-blocker',
        prompt: 'Which song famously kept The Pogues & Kirsty MacColl’s "Fairytale of New York" off UK Christmas #1 in December 1987?',
        options: [
          'Cliff Richard — "Mistletoe and Wine"',
          'Pet Shop Boys — "Always on My Mind"',
          'Band Aid — "Do They Know It\'s Christmas?"',
          'Wham! — "Last Christmas"'
        ],
        correct: 1,
        explanation: 'Pet Shop Boys’ hi-NRG cover of "Always on My Mind" claimed the 1987 Christmas #1, leaving "Fairytale of New York" stuck at #2.'
      },
      {
        id: 'trivia-greg-lake-blocker',
        prompt: 'Which non-Christmas rock masterpiece held Greg Lake’s "I Believe in Father Christmas" at #2 in December 1975?',
        options: [
          'Led Zeppelin — "Stairway to Heaven"',
          'David Bowie — "Space Oddity"',
          'Queen — "Bohemian Rhapsody"',
          'Pink Floyd — "Wish You Were Here"'
        ],
        correct: 2,
        explanation: 'Queen’s "Bohemian Rhapsody" dominated the UK chart in late 1975, keeping Greg Lake’s festive protest song at #2.'
      },
      {
        id: 'trivia-john-lewis-2013',
        prompt: 'Which artist sang the 2013 John Lewis "Bear and the Hare" Christmas advert cover of Keane’s "Somewhere Only We Know"?',
        options: ['Ellie Goulding', 'Lily Allen', 'Tom Odell', 'Gabrielle Aplin'],
        correct: 1,
        explanation: 'Lily Allen recorded "Somewhere Only We Know" in 2013 and spent three non-consecutive weeks at UK #1. Tom Odell sang "Real Love" the next year (2014).'
      },
      {
        id: 'trivia-mariah-blocker',
        prompt: 'Which song beat Mariah Carey’s "All I Want for Christmas Is You" to UK Christmas #1 in 1994?',
        options: [
          'East 17 — "Stay Another Day"',
          'Take That — "Babe"',
          'Spice Girls — "2 Become 1"',
          'Cliff Richard — "Saviour\'s Day"'
        ],
        correct: 0,
        explanation: 'East 17 added bells and white parkas to "Stay Another Day," keeping Mariah Carey at #2 for 26 years until December 2020!'
      },
      {
        id: 'trivia-glam-year',
        prompt: 'In which single legendary year were "Merry Xmas Everybody", "I Wish It Could Be Christmas Everyday", and "Step Into Christmas" ALL released in the UK?',
        options: ['1971', '1973', '1974', '1975'],
        correct: 1,
        explanation: '1973! Slade hit #1, Wizzard hit #4, and Elton John originally peaked at #24 (before climbing to #1 in December 2026).'
      },
      {
        id: 'trivia-belafonte-million',
        prompt: 'Which track became the very first single ever to sell over one million copies in the UK (in 1957)?',
        options: [
          'Bing Crosby — "White Christmas"',
          'Harry Belafonte — "Mary\'s Boy Child"',
          'Brenda Lee — "Rockin\' Around the Christmas Tree"',
          'Boney M. — "Mary\'s Boy Child / Oh My Lord"'
        ],
        correct: 1,
        explanation: 'Harry Belafonte’s "Mary’s Boy Child" spent seven weeks at #1 in late 1957 and became Britain’s first million-selling single.'
      },
      {
        id: 'trivia-shaky-delay',
        prompt: 'Why did Shakin’ Stevens hold back "Merry Christmas Everyone" from 1984 until late 1985?',
        options: [
          'A publishing lawsuit with RCA',
          'To avoid competing against Band Aid',
          'He lost the master tape in Wales',
          'It was recorded for a 1985 film'
        ],
        correct: 1,
        explanation: 'Shakin’ Stevens smartly avoided going head-to-head with Band Aid’s charity juggernaut in 1984, releasing it in 1985 and winning Christmas #1.'
      }
    ]
  },
  {
    id: 'uk-80s-pop',
    name: '80s UK Synth & Pop',
    shortName: '80s Pop',
    badge: 'Coming Soon',
    icon: '📼',
    description: 'New wave classics, Stock Aitken Waterman smashes, and iconic Top of the Pops #1s.',
    yearRange: [1980, 1989],
    accent: '#7c5cbf',
    available: false,
    songs: [],
    extraTrivia: []
  },
  {
    id: 'uk-90s-britpop',
    name: '90s Britpop & Indie',
    shortName: '90s Britpop',
    badge: 'Coming Soon',
    icon: '🎸',
    description: 'Cool Britannia chart battles, Oasis vs Blur, and unforgettable festival anthems.',
    yearRange: [1990, 1999],
    accent: '#2c7da0',
    available: false,
    songs: [],
    extraTrivia: []
  }
];
