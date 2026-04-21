export type Difficulty = "rookie" | "pro" | "legend" | "goat";

export interface Question {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  fact?: string;
}

export const questions: Record<Difficulty, Question[]> = {
  rookie: [
    {
      id: "r1",
      question: "Which country won the 2022 FIFA World Cup?",
      options: ["France", "Brazil", "Argentina", "Germany"],
      correctIndex: 2,
      explanation: "Argentina beat France in the final on penalties, giving Lionel Messi his first World Cup trophy.",
      fact: "The final ended 3-3 after extra time."
    },
    {
      id: "r2",
      question: "Who is famously known as 'CR7'?",
      options: ["Cristiano Ronaldo", "Lionel Messi", "Neymar Jr", "Kylian Mbappé"],
      correctIndex: 0,
      explanation: "Cristiano Ronaldo wears the number 7 shirt and his initials are CR."
    },
    {
      id: "r3",
      question: "What is the maximum number of players a team can have on the pitch at one time?",
      options: ["10", "11", "12", "9"],
      correctIndex: 1,
      explanation: "A standard football team consists of 11 players including the goalkeeper."
    },
    {
      id: "r4",
      question: "Which club is known as 'The Red Devils'?",
      options: ["Liverpool", "Arsenal", "AC Milan", "Manchester United"],
      correctIndex: 3,
      explanation: "Manchester United is famously nicknamed 'The Red Devils'."
    },
    {
      id: "r5",
      question: "What shape is a traditional football?",
      options: ["Sphere", "Cube", "Truncated Icosahedron", "Cylinder"],
      correctIndex: 2,
      explanation: "A classic black-and-white football is a truncated icosahedron made of hexagons and pentagons."
    },
    {
      id: "r6",
      question: "Which player has won the most Ballon d'Or awards?",
      options: ["Pelé", "Cristiano Ronaldo", "Johan Cruyff", "Lionel Messi"],
      correctIndex: 3,
      explanation: "Lionel Messi has won 8 Ballon d'Or awards, the most in history."
    },
    {
      id: "r7",
      question: "What color card is shown for a severe foul, resulting in an ejection?",
      options: ["Yellow", "Red", "Green", "Blue"],
      correctIndex: 1,
      explanation: "A red card means the player is sent off the pitch."
    },
    {
      id: "r8",
      question: "Which league is the top tier of English football?",
      options: ["La Liga", "Serie A", "Premier League", "Bundesliga"],
      correctIndex: 2,
      explanation: "The Premier League is England's highest football division."
    },
    {
      id: "r9",
      question: "Who won the FIFA Women's World Cup in 2023?",
      options: ["USA", "England", "Spain", "Germany"],
      correctIndex: 2,
      explanation: "Spain won their first Women's World Cup in 2023 by defeating England."
    },
    {
      id: "r10",
      question: "In what city is the club Real Madrid based?",
      options: ["Barcelona", "Madrid", "Seville", "Valencia"],
      correctIndex: 1,
      explanation: "Real Madrid is located in the capital of Spain, Madrid."
    },
    {
      id: "r11",
      question: "How long is a standard football match (without extra time)?",
      options: ["60 minutes", "80 minutes", "90 minutes", "100 minutes"],
      correctIndex: 2,
      explanation: "A match is 90 minutes long, split into two 45-minute halves."
    },
    {
      id: "r12",
      question: "What is the name of Barcelona's famous stadium?",
      options: ["Santiago Bernabéu", "Camp Nou", "Old Trafford", "Anfield"],
      correctIndex: 1,
      explanation: "Camp Nou (or Spotify Camp Nou) is the home stadium of FC Barcelona."
    },
    {
      id: "r13",
      question: "Which player transferred to Al Nassr in 2023, starting a wave of Saudi Pro League signings?",
      options: ["Neymar", "Karim Benzema", "Cristiano Ronaldo", "Sadio Mané"],
      correctIndex: 2,
      explanation: "Cristiano Ronaldo joined Al Nassr in January 2023."
    },
    {
      id: "r14",
      question: "What is it called when a player scores three goals in a single match?",
      options: ["Triple Crown", "Hat-trick", "Super Strike", "Grand Slam"],
      correctIndex: 1,
      explanation: "Scoring three goals is famously called a hat-trick."
    },
    {
      id: "r15",
      question: "Which country has won the most FIFA World Cups?",
      options: ["Germany", "Italy", "Argentina", "Brazil"],
      correctIndex: 3,
      explanation: "Brazil has won 5 World Cup titles."
    },
    {
      id: "r16",
      question: "Which national team is nicknamed 'La Albiceleste'?",
      options: ["Spain", "Argentina", "Uruguay", "Chile"],
      correctIndex: 1,
      explanation: "Argentina's blue and white striped shirt gives them the name 'La Albiceleste'."
    },
    {
      id: "r17",
      question: "Who is the captain of the Portugal national team known for his number 7 shirt?",
      options: ["Bernardo Silva", "Bruno Fernandes", "Cristiano Ronaldo", "João Félix"],
      correctIndex: 2,
      explanation: "Cristiano Ronaldo has captained Portugal for years and wears number 7."
    },
    {
      id: "r18",
      question: "Which French striker won the Golden Boot at the 2022 World Cup?",
      options: ["Olivier Giroud", "Karim Benzema", "Antoine Griezmann", "Kylian Mbappé"],
      correctIndex: 3,
      explanation: "Mbappé scored 8 goals, including a hat-trick in the final."
    },
    {
      id: "r19",
      question: "What is the name of the trophy given to the winner of the UEFA Champions League?",
      options: ["The Jules Rimet", "The Big Ears", "The Henri Delaunay", "The Copa del Rey"],
      correctIndex: 1,
      explanation: "The trophy is officially the European Champion Clubs' Cup, but fans call it 'Big Ears'."
    },
    {
      id: "r20",
      question: "Which club does Erling Haaland play for as of 2024?",
      options: ["Borussia Dortmund", "Real Madrid", "Manchester City", "Bayern Munich"],
      correctIndex: 2,
      explanation: "Haaland joined Manchester City from Borussia Dortmund in 2022."
    }
  ],
  pro: [
    {
      id: "p1",
      question: "Which club did Zinedine Zidane join from Juventus in 2001?",
      options: ["Manchester United", "Real Madrid", "Bayern Munich", "AC Milan"],
      correctIndex: 1,
      explanation: "Zidane joined Real Madrid for a then-world record fee."
    },
    {
      id: "p2",
      question: "Who won the 2010 Ballon d'Or?",
      options: ["Andrés Iniesta", "Xavi", "Wesley Sneijder", "Lionel Messi"],
      correctIndex: 3,
      explanation: "Messi won the 2010 Ballon d'Or, beating his Barcelona teammates Iniesta and Xavi."
    },
    {
      id: "p3",
      question: "Which team completed 'The Invincibles' season in the Premier League (2003-04)?",
      options: ["Chelsea", "Manchester United", "Arsenal", "Manchester City"],
      correctIndex: 2,
      explanation: "Arsenal went 38 games unbeaten in the 03-04 Premier League season."
    },
    {
      id: "p4",
      question: "Who is the all-time top scorer in the UEFA Champions League?",
      options: ["Lionel Messi", "Robert Lewandowski", "Cristiano Ronaldo", "Raúl"],
      correctIndex: 2,
      explanation: "Cristiano Ronaldo holds the record for most UCL goals."
    },
    {
      id: "p5",
      question: "Which country hosted the first ever FIFA World Cup in 1930?",
      options: ["Brazil", "Uruguay", "Italy", "France"],
      correctIndex: 1,
      explanation: "Uruguay hosted and won the inaugural 1930 World Cup."
    },
    {
      id: "p6",
      question: "What was the score in the famous 'Agüerooooo' match where Man City won the league in 2012?",
      options: ["2-1", "3-2", "1-0", "4-3"],
      correctIndex: 1,
      explanation: "City beat QPR 3-2 with a 94th-minute winner from Sergio Agüero."
    },
    {
      id: "p7",
      question: "Which African country was the first to reach a World Cup Semi-Final?",
      options: ["Ghana", "Senegal", "Cameroon", "Morocco"],
      correctIndex: 3,
      explanation: "Morocco achieved this historic feat in the 2022 World Cup."
    },
    {
      id: "p8",
      question: "Who took over as Liverpool FC manager for the 2024-2025 season?",
      options: ["Jürgen Klopp", "Arne Slot", "Xabi Alonso", "Pep Guardiola"],
      correctIndex: 1,
      explanation: "Arne Slot took over from Jürgen Klopp in 2024."
    },
    {
      id: "p9",
      question: "Which player scored the famous 'Hand of God' goal?",
      options: ["Pelé", "Diego Maradona", "Roberto Baggio", "Thierry Henry"],
      correctIndex: 1,
      explanation: "Maradona used his hand to score against England in 1986."
    },
    {
      id: "p10",
      question: "Which two clubs share the San Siro stadium?",
      options: ["Juventus & Torino", "Roma & Lazio", "AC Milan & Inter Milan", "Napoli & Salernitana"],
      correctIndex: 2,
      explanation: "AC Milan and Inter Milan both play their home games at the San Siro."
    },
    {
      id: "p11",
      question: "Who won the Golden Boot at the 2018 World Cup?",
      options: ["Harry Kane", "Kylian Mbappé", "Luka Modrić", "Antoine Griezmann"],
      correctIndex: 0,
      explanation: "Harry Kane won the Golden Boot with 6 goals."
    },
    {
      id: "p12",
      question: "What is the nickname of the Italian national team?",
      options: ["La Roja", "Gli Azzurri", "Die Mannschaft", "Les Bleus"],
      correctIndex: 1,
      explanation: "Gli Azzurri translates to 'The Blues', matching their home kit."
    },
    {
      id: "p13",
      question: "Which English player transferred to Real Madrid in 2023 for over €100m?",
      options: ["Declan Rice", "Jude Bellingham", "Phil Foden", "Harry Kane"],
      correctIndex: 1,
      explanation: "Jude Bellingham joined Real Madrid from Borussia Dortmund."
    },
    {
      id: "p14",
      question: "Who is the only goalkeeper to win the Ballon d'Or?",
      options: ["Lev Yashin", "Oliver Kahn", "Gianluigi Buffon", "Manuel Neuer"],
      correctIndex: 0,
      explanation: "Soviet goalkeeper Lev Yashin won it in 1963."
    },
    {
      id: "p15",
      question: "Which club won the Treble (League, Cup, Champions League) in the 1998-99 season?",
      options: ["Bayern Munich", "Barcelona", "Manchester United", "Juventus"],
      correctIndex: 2,
      explanation: "Manchester United achieved the historic treble under Sir Alex Ferguson."
    },
    {
      id: "p16",
      question: "Who scored the winning header in the 2014 Champions League final between Real Madrid and Atlético Madrid?",
      options: ["Gareth Bale", "Sergio Ramos", "Cristiano Ronaldo", "Karim Benzema"],
      correctIndex: 1,
      explanation: "Ramos scored a 93rd-minute equaliser; Real then won 4-1 in extra time."
    },
    {
      id: "p17",
      question: "Which country knocked Brazil out of the 2014 World Cup with a 7-1 semi-final win?",
      options: ["Netherlands", "Argentina", "Germany", "France"],
      correctIndex: 2,
      explanation: "Germany shocked the host nation 7-1 in Belo Horizonte."
    },
    {
      id: "p18",
      question: "Which striker became the all-time top scorer of the Bundesliga?",
      options: ["Robert Lewandowski", "Gerd Müller", "Klaus Fischer", "Miroslav Klose"],
      correctIndex: 1,
      explanation: "Gerd Müller scored 365 Bundesliga goals, a record Lewandowski has yet to match."
    },
    {
      id: "p19",
      question: "Who managed Spain to the 2010 World Cup title?",
      options: ["Luis Aragonés", "Vicente del Bosque", "Julen Lopetegui", "Luis Enrique"],
      correctIndex: 1,
      explanation: "Vicente del Bosque led Spain to their first ever World Cup victory."
    },
    {
      id: "p20",
      question: "Which Brazilian forward was nicknamed 'O Fenômeno'?",
      options: ["Ronaldinho", "Ronaldo Nazário", "Romário", "Adriano"],
      correctIndex: 1,
      explanation: "Ronaldo Nazário, the original 'R9', earned the nickname for his explosive talent."
    }
  ],
  legend: [
    {
      id: "l1",
      question: "How many European Cup / Champions League titles did Paco Gento win?",
      options: ["4", "5", "6", "7"],
      correctIndex: 2,
      explanation: "Paco Gento won 6 titles with Real Madrid, a record."
    },
    {
      id: "l2",
      question: "Which player scored a hat-trick in the 1966 World Cup final?",
      options: ["Bobby Charlton", "Geoff Hurst", "Pelé", "Eusébio"],
      correctIndex: 1,
      explanation: "Geoff Hurst is the only player to score a hat-trick in a men's World Cup final."
    },
    {
      id: "l3",
      question: "Which country won the European Championship in 1992?",
      options: ["Germany", "Denmark", "Netherlands", "France"],
      correctIndex: 1,
      explanation: "Denmark famously won Euro 92 after being called up as late replacements for Yugoslavia."
    },
    {
      id: "l4",
      question: "Who scored the fastest goal in Premier League history?",
      options: ["Shane Long", "Christian Eriksen", "Ledley King", "Alan Shearer"],
      correctIndex: 0,
      explanation: "Shane Long scored after 7.69 seconds for Southampton against Watford in 2019."
    },
    {
      id: "l5",
      question: "Which club holds the record for most Serie A titles?",
      options: ["AC Milan", "Inter Milan", "Juventus", "AS Roma"],
      correctIndex: 2,
      explanation: "Juventus has won the most Scudetti, dominating Italian football history."
    },
    {
      id: "l6",
      question: "Who was the top scorer of the 1958 World Cup?",
      options: ["Pelé", "Just Fontaine", "Ferenc Puskás", "Garrincha"],
      correctIndex: 1,
      explanation: "Just Fontaine scored 13 goals for France, a record for a single tournament."
    },
    {
      id: "l7",
      question: "Which club won the first ever European Cup in 1956?",
      options: ["Benfica", "Real Madrid", "AC Milan", "Stade de Reims"],
      correctIndex: 1,
      explanation: "Real Madrid beat Stade de Reims 4-3 in the first final."
    },
    {
      id: "l8",
      question: "What team did Diego Maradona play for before joining Napoli in 1984?",
      options: ["Boca Juniors", "Barcelona", "Sevilla", "Argentinos Juniors"],
      correctIndex: 1,
      explanation: "Maradona spent two seasons at Barcelona before his legendary move to Napoli."
    },
    {
      id: "l9",
      question: "Who is the all-time top scorer for the French men's national team?",
      options: ["Thierry Henry", "Michel Platini", "Olivier Giroud", "Kylian Mbappé"],
      correctIndex: 2,
      explanation: "Olivier Giroud surpassed Thierry Henry's record during the 2022 World Cup."
    },
    {
      id: "l10",
      question: "Which manager has won the most Champions League titles?",
      options: ["Pep Guardiola", "Bob Paisley", "Zinedine Zidane", "Carlo Ancelotti"],
      correctIndex: 3,
      explanation: "Carlo Ancelotti has won 5 Champions League titles as a manager."
    },
    {
      id: "l11",
      question: "What year was the back-pass rule introduced?",
      options: ["1990", "1992", "1994", "1988"],
      correctIndex: 1,
      explanation: "The rule forbidding goalkeepers from handling deliberate back-passes was introduced in 1992."
    },
    {
      id: "l12",
      question: "Who scored the winning goal in the 2014 World Cup Final?",
      options: ["Thomas Müller", "Mario Götze", "André Schürrle", "Toni Kroos"],
      correctIndex: 1,
      explanation: "Mario Götze scored the winning volley in extra time, assisted by Schürrle."
    },
    {
      id: "l13",
      question: "Who won the Ballon d'Or in 1995 and remains the only African player to do so?",
      options: ["George Weah", "Samuel Eto'o", "Didier Drogba", "Yaya Touré"],
      correctIndex: 0,
      explanation: "George Weah won it while playing for PSG and AC Milan."
    },
    {
      id: "l14",
      question: "Which stadium is known as 'The Theatre of Dreams'?",
      options: ["Anfield", "Stamford Bridge", "Old Trafford", "Emirates Stadium"],
      correctIndex: 2,
      explanation: "Sir Bobby Charlton coined the phrase for Manchester United's stadium."
    },
    {
      id: "l15",
      question: "Which player captained Italy to the 2006 World Cup victory?",
      options: ["Paolo Maldini", "Fabio Cannavaro", "Andrea Pirlo", "Francesco Totti"],
      correctIndex: 1,
      explanation: "Fabio Cannavaro lifted the trophy and won the Ballon d'Or that year."
    },
    {
      id: "l16",
      question: "Which Brazilian striker won back-to-back Ballon d'Or awards in 1997 and 2002?",
      options: ["Romário", "Rivaldo", "Ronaldo Nazário", "Kaká"],
      correctIndex: 2,
      explanation: "Ronaldo Nazário won in 1997 and again in 2002 after his World Cup triumph."
    },
    {
      id: "l17",
      question: "Which club did Johan Cruyff lead to three consecutive European Cups in the 1970s?",
      options: ["Barcelona", "Ajax", "Feyenoord", "PSV Eindhoven"],
      correctIndex: 1,
      explanation: "Ajax won the European Cup in 1971, 1972, and 1973 with Cruyff at the heart of Total Football."
    },
    {
      id: "l18",
      question: "Who scored the famous 'Goal of the Century' against England in 1986?",
      options: ["Jorge Valdano", "Diego Maradona", "Jorge Burruchaga", "Mario Kempes"],
      correctIndex: 1,
      explanation: "Maradona dribbled past five England players before scoring at the 1986 World Cup."
    },
    {
      id: "l19",
      question: "Which goalkeeper captained Germany to victory at the 2014 World Cup?",
      options: ["Oliver Kahn", "Manuel Neuer", "Jens Lehmann", "Philipp Lahm"],
      correctIndex: 3,
      explanation: "Philipp Lahm, a defender, was the captain. Manuel Neuer was the goalkeeper."
    },
    {
      id: "l20",
      question: "Which Italian club is nicknamed 'La Vecchia Signora' (The Old Lady)?",
      options: ["AC Milan", "Inter Milan", "Juventus", "Roma"],
      correctIndex: 2,
      explanation: "Juventus has been called 'The Old Lady' since the 1930s."
    }
  ],
  goat: [
    {
      id: "g1",
      question: "Who holds the record for the most goals in a calendar year?",
      options: ["Gerd Müller", "Pelé", "Lionel Messi", "Dixie Dean"],
      correctIndex: 2,
      explanation: "Messi scored 91 goals in 2012, breaking Gerd Müller's record of 85."
    },
    {
      id: "g2",
      question: "Which goalkeeper has appeared in the most FIFA World Cup tournaments (5)?",
      options: ["Gianluigi Buffon", "Lothar Matthäus", "Antonio Carbajal", "Both Carbajal and Rafael Márquez"],
      correctIndex: 3,
      explanation: "Mexican players Antonio Carbajal and Rafael Márquez are tied for appearing at five World Cups each."
    },
    {
      id: "g3",
      question: "What is the highest scoring game in World Cup history?",
      options: ["Austria 7-5 Switzerland", "Hungary 10-1 El Salvador", "Brazil 7-1 Germany", "Portugal 6-5 North Korea"],
      correctIndex: 0,
      explanation: "Austria 7-5 Switzerland in 1954 is the highest scoring World Cup match."
    },
    {
      id: "g4",
      question: "Who was the first ever £1 million player in British football?",
      options: ["Trevor Francis", "Kevin Keegan", "Bryan Robson", "Kenny Dalglish"],
      correctIndex: 0,
      explanation: "Trevor Francis moved from Birmingham City to Nottingham Forest for £1m in 1979."
    },
    {
      id: "g5",
      question: "Which manager famously coined the phrase 'squeaky bum time'?",
      options: ["Jose Mourinho", "Brian Clough", "Sir Alex Ferguson", "Arsène Wenger"],
      correctIndex: 2,
      explanation: "Ferguson used it to describe the tense final stages of a league title race."
    },
    {
      id: "g6",
      question: "Which team holds the record for the longest unbeaten run in European top-flight league football?",
      options: ["Steaua Bucharest", "Celtic", "AC Milan", "Lincoln Red Imps"],
      correctIndex: 0,
      explanation: "Steaua Bucharest went 104 league matches unbeaten between 1986 and 1989."
    },
    {
      id: "g7",
      question: "Who is the youngest player to ever play in a men's World Cup final?",
      options: ["Kylian Mbappé", "Pelé", "Ronaldo Nazário", "Giuseppe Bergomi"],
      correctIndex: 1,
      explanation: "Pelé was 17 years and 249 days old in the 1958 final."
    },
    {
      id: "g8",
      question: "Which country is the only one to have qualified for every single FIFA World Cup tournament?",
      options: ["Germany", "Italy", "Argentina", "Brazil"],
      correctIndex: 3,
      explanation: "Brazil is the only nation to have played in every World Cup."
    },
    {
      id: "g9",
      question: "What was the original name of the FIFA World Cup Trophy?",
      options: ["Jules Rimet Trophy", "Stanley Rous Trophy", "Coupe du Monde", "Golden Globe"],
      correctIndex: 0,
      explanation: "It was named after the former FIFA President Jules Rimet."
    },
    {
      id: "g10",
      question: "Which player has the most assists in Premier League history?",
      options: ["Kevin De Bruyne", "Cesc Fàbregas", "Frank Lampard", "Ryan Giggs"],
      correctIndex: 3,
      explanation: "Ryan Giggs holds the record with 162 Premier League assists."
    },
    {
      id: "g11",
      question: "Which club was relegated from the Premier League with the lowest ever points total (11)?",
      options: ["Sunderland", "Derby County", "Sheffield United", "Huddersfield Town"],
      correctIndex: 1,
      explanation: "Derby County managed only 11 points in the 2007-08 season."
    },
    {
      id: "g12",
      question: "Who is the only player to score in a Champions League final, FA Cup final, UEFA Cup final, and League Cup final?",
      options: ["Didier Drogba", "Steven Gerrard", "Wayne Rooney", "Cristiano Ronaldo"],
      correctIndex: 1,
      explanation: "Steven Gerrard scored in all four of these major finals for Liverpool."
    },
    {
      id: "g13",
      question: "In what year did the offside rule change so that an attacker level with the second-last defender is onside?",
      options: ["1988", "1990", "1992", "1995"],
      correctIndex: 1,
      explanation: "The rule was tweaked in 1990 to favour attackers."
    },
    {
      id: "g14",
      question: "Which player famously won the Champions League with three different clubs?",
      options: ["Clarence Seedorf", "Cristiano Ronaldo", "Samuel Eto'o", "Xabi Alonso"],
      correctIndex: 0,
      explanation: "Seedorf won it with Ajax, Real Madrid, and AC Milan (twice)."
    },
    {
      id: "g15",
      question: "Which Welshman holds the record for scoring a hat-trick in all four English professional divisions, plus the FA Cup, League Cup, and at international level?",
      options: ["Rickie Lambert", "Robert Earnshaw", "Jamie Vardy", "Marcus Stewart"],
      correctIndex: 1,
      explanation: "Robert Earnshaw is famous for this unique feat."
    },
    {
      id: "g16",
      question: "Who is the all-time top scorer in the history of the FIFA World Cup (men's)?",
      options: ["Ronaldo Nazário", "Gerd Müller", "Miroslav Klose", "Just Fontaine"],
      correctIndex: 2,
      explanation: "Miroslav Klose scored 16 goals across four World Cups for Germany."
    },
    {
      id: "g17",
      question: "Which Hungarian striker scored 84 international goals in 85 caps and led the 'Mighty Magyars'?",
      options: ["Sándor Kocsis", "Ferenc Puskás", "Nándor Hidegkuti", "Flórián Albert"],
      correctIndex: 1,
      explanation: "Ferenc Puskás was one of the greatest scorers in football history."
    },
    {
      id: "g18",
      question: "What is the largest official victory in international football history?",
      options: ["Australia 31-0 American Samoa", "Germany 16-0 USSR", "Spain 13-0 Bulgaria", "Iran 19-0 Guam"],
      correctIndex: 0,
      explanation: "Australia beat American Samoa 31-0 in a 2002 World Cup qualifier."
    },
    {
      id: "g19",
      question: "Who scored the 'Maracanazo' winning goal that shocked Brazil in the 1950 World Cup?",
      options: ["Obdulio Varela", "Juan Alberto Schiaffino", "Alcides Ghiggia", "Óscar Míguez"],
      correctIndex: 2,
      explanation: "Alcides Ghiggia scored Uruguay's winner at the Maracanã, silencing 200,000 fans."
    },
    {
      id: "g20",
      question: "Which player holds the record for the most goals scored at a single FIFA World Cup tournament?",
      options: ["Pelé (1970)", "Just Fontaine (1958)", "Gerd Müller (1970)", "Sándor Kocsis (1954)"],
      correctIndex: 1,
      explanation: "Just Fontaine scored 13 goals at the 1958 World Cup, a record that still stands."
    }
  ]
};
