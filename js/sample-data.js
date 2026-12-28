/* Made-up data for the demo. Nobody here is real. All dates are worked out from today. */
(() => {
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const plus = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const month = n => { const d = new Date(); return iso(new Date(d.getFullYear(), d.getMonth() + n, 1)).slice(0, 7); };
  // The same "random" numbers every time, so the demo always looks right.
  const random = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  window.sampleData = () => {
    const T = iso(new Date()), at = Date.now(), R = random(2027), money = {}, days = {}, rates = {};
    const months = [-3, -2, -1, 0].map(month), start = months[0] + '-01';

    const spend = (date, cat, n, a) => { if (date <= T) money['m' + Object.keys(money).length] = { k: 'exp', a, cat, n, date, at: at - 864e5 + Object.keys(money).length }; };
    for (const m of months) {
      spend(m + '-01', 'Home & rent', 'Rent', 9500);
      spend(m + '-02', 'Bills & phone', 'Electricity and water', 1100 + Math.round(R() * 30) * 10);
      spend(m + '-03', 'Bills & phone', 'Phone and internet', 799);
      spend(m + '-06', 'Cat care', 'Cat food and litter', 1250);
      spend(m + '-14', 'Shopping', ['New shoes', 'Books', 'Desk lamp', 'Rain jacket'][months.indexOf(m)], [1890, 640, 790, 1200][months.indexOf(m)]);
      spend(m + '-18', 'Health', 'Yoga class', 900);
      spend(m + '-20', 'Cat care', 'Treats and toys', 320);
    }
    const food = ['Lunch', 'Groceries', 'Noodles', 'Coffee', 'Dinner with friends', 'Fruit market'];
    for (let d = start, i = 0; d <= T; d = plus(d, 1), i++) {
      if (R() < .8) spend(d, 'Food', food[Math.floor(R() * 6)], 60 + Math.round(R() * 30) * 10);
      if (R() < .45) spend(d, 'Transport', R() < .6 ? 'Train' : 'Taxi', 40 + Math.round(R() * 12) * 10);
      if (d < T) {
        const habits = {};
        for (let h = 0; h < 6; h++) if (R() < .55) habits['h' + h] = true;
        days[d] = { sleep: 6 + Math.round(R() * 5) / 2, habits, rep: R() < .9 ? { standup: true, plan: true } : {}, note: '' };
      }
    }
    days[T] = { sleep: 7.5, habits: { h0: true, h2: true }, rep: { standup: true }, note: '' };

    let g = 52400, s = 25.4;
    for (let n = 365; n >= 0; n--) {
      g += (R() - .485) * 420; s += (R() - .49) * .06;
      if (n < 45 || n % 7 === 0) rates[plus(T, -n)] = s.toFixed(3) + ',' + Math.round(g);
    }

    const moves = (a, day = '05') => months.map(m => ({ d: `${m}-${day}`, a })).filter(x => x.d <= T);
    const done = date => ({ [date]: true });
    const li = (id, t, ok = false, a) => ({ id, t, ok, ...(a && { a }) });
    return {
      config: {
        main: { name: 'Mia', mainJar: 'rainy', bfrom: months[0], goldGoal: 5, calv: 'week', plans: { [months[0]]: { income: 42000, save: 8000 } }, budgets: { Food: 7000, Transport: 2500, 'Cat care': 2000, Shopping: 2500, Health: 1500, Other: 1500 } },
        big: { t: 'Run my first 10K', y: T.slice(0, 4) },
        brace: { total: 20, before: 7, cleans: 2, from: '', to: '', fee: 0, paid: 11900 },
      },
      repeats: {
        standup: { text: 'Team stand-up', time: '09:30', end: '09:45', at: 1, from: start, skip: [], days: [1, 2, 3, 4, 5] },
        plan: { text: 'Plan the week', time: '10:00', end: '10:30', at: 2, from: start, skip: [], days: [1] },
        plants: { text: 'Look after the plants', time: '', home: 1, at: 3, from: start, skip: [], days: [0, 3, 6] },
      },
      tasks: {
        t1: { text: 'Finish the landing page', time: '13:00', end: '14:30', date: T, done: false, at: 1 },
        t2: { text: 'Send the survey results', time: '', date: T, done: true, at: 2 },
        t3: { text: 'Buy cat litter', time: '', home: 1, date: T, done: false, at: 3 },
        t4: { text: 'Book train tickets', time: '', home: 1, date: T, done: true, at: 4 },
        t5: { text: 'Portfolio review', time: '15:00', end: '16:00', date: plus(T, 2), done: false, imp: true, at: 5, note: 'Bring the case studies' },
        t6: { text: 'Update the style guide', time: '', date: plus(T, 1), done: false, at: 6 },
        t7: { text: 'Test the new sign-up form', time: '11:00', end: '12:00', date: plus(T, -1), done: true, at: 7 },
        t8: { text: 'Write the release notes', time: '', date: plus(T, -2), done: true, at: 8 },
      },
      reminders: {
        call: { text: 'Call Grandma', date: T, time: '19:30', rep: 'Every week', done: {} },
        bday: { text: "Leo's birthday", date: plus(T, 9), time: '', rep: 'Every year', done: {} },
        vet: { text: 'Vet check for Max and Milo', date: plus(T, 5), time: '10:30', rep: 'Once', done: {} },
        s1: { text: 'Buy running shoes', date: plus(T, -30), time: '', rep: 'Once', goal: 1, at: 1, done: done(plus(T, -30)) },
        s2: { text: 'Run 3 km without stopping', date: plus(T, -12), time: '', rep: 'Once', goal: 1, at: 2, done: done(plus(T, -12)) },
        s3: { text: 'Run 5 km', date: plus(T, 20), time: '', rep: 'Once', goal: 1, at: 3, done: {} },
        s4: { text: 'Sign up for the race', date: 'any', time: '', rep: 'Once', goal: 1, at: 4, done: {} },
        b1: { text: 'Braces check-up', date: plus(T, -18), time: '14:00', rep: 'Once', brace: 1, a: 1500, note: '', done: done(plus(T, -18)), at: 1 },
        b2: { text: 'Braces check-up', date: plus(T, 12), time: '14:00', rep: 'Once', brace: 1, a: 1500, note: 'Ask about the new wire', done: {}, at: 2 },
      },
      jars: {
        rainy: { n: 'Rainy day fund', goal: 80000, by: plus(T, 200), open: 21000, moves: moves(5000, '01'), at: 1 },
        tokyo: { n: 'Tokyo trip', goal: 45000, by: plus(T, 150), open: 3000, moves: moves(3000, '01'), at: 2 },
        goldbar: { n: 'Gold bar', goal: 60000, by: plus(T, 330), open: 4000, moves: moves(1500, '01'), at: 3 },
        sgd: { n: 'Singapore dollars', cur: 'SGD', goal: 0, open: 150, moves: [], at: 4 },
      },
      gold: {
        g1: { n: 'Necklace', t: 'j', w: 1, g: 15.16, a: 0, had: true, date: start, at: 1 },
        g2: { n: 'Small gold bar', t: 'b', w: 1, g: 15.16, a: 0, had: true, date: start, at: 2 },
        g3: { n: 'Ring', t: 'j', w: .5, g: 7.58, a: 0, had: true, date: start, at: 3 },
      },
      wish: {
        w1: { n: 'Camera', a: 18900, pri: 1, when: month(4), note: 'Small and light for travel', jar: '', got: '', paid: 0, pic: '', at: 1 },
        w2: { n: 'Hair dryer', a: 4500, pri: 2, when: '', note: '', jar: '', got: '', paid: 0, pic: '', at: 2 },
      },
      trips: {
        tokyo: { place: 'Tokyo', from: '', to: '', when: month(5), jar: 'tokyo', a: 45000, n: 'Tea house, cat cafe, day trip to Kamakura', pic: '' },
        beach: { place: 'Beach weekend', from: plus(T, 24), to: plus(T, 26), when: '', jar: '', a: 5000, n: 'Sunscreen and a good book', pic: '' },
      },
      notes: {
        n1: { t: 'Gift ideas', b: 'Leo: board game\nGrandma: flower seeds', c: 0, pin: true, up: at - 36e5 },
        n2: { t: 'Easy dinners', b: 'Basil stir fry\nTomato soup\nRice bowl with egg', c: 1, pin: false, up: at - 864e5 },
        n3: { t: 'Blog post idea', b: 'How a small habit garden keeps me going', c: 2, pin: false, up: at - 2 * 864e5 },
      },
      pages: {
        reading: {
          n: 'Reading list', i: '📚', at: 1, b: [
            { id: 'c1', t: 'count', h: 'Books this year', v: 7, goal: 12, u: 'books' },
            { id: 'l1', t: 'list', h: 'Up next', L: [li('i1', 'A mystery by the sea', true), li('i2', 'The quiet garden'), li('i3', 'Design for everyone')] },
            { id: 'x1', t: 'text', h: 'Notes', x: 'Read 20 pages before bed.' },
          ],
        },
        party: {
          n: 'Housewarming', i: '🎉', at: 2, b: [
            { id: 'd1', t: 'date', h: 'The day', d: plus(T, 16) },
            { id: 'k1', t: 'money', h: 'Costs', L: [li('i4', 'Snacks', false, 900), li('i5', 'Flowers', false, 350), li('i6', 'Drinks', false, 700)] },
            { id: 'l2', t: 'list', h: 'To prepare', L: [li('i7', 'Send invites', true), li('i8', 'Make a playlist'), li('i9', 'Hide the cat toys')] },
          ],
        },
      },
      money, days, rates: { main: { days: rates } },
    };
  };

  /* Sample work calendar: day of week, title, start, end */
  const WEEK = [
    [1, 'Sprint planning', '11:00', '12:00'], [1, 'Design review', '16:00', '16:45'],
    [2, 'Coffee chat with Sam', '10:30', '11:00'], [2, 'User interview', '15:00', '16:00'],
    [3, 'Design review', '11:00', '11:45'], [3, 'One-to-one with Nina', '16:00', '16:30'],
    [4, 'Roadmap workshop', '10:30', '12:00'], [4, 'Accessibility check', '15:30', '16:00'],
    [5, 'Sprint demo', '11:00', '11:45'], [5, 'Team lunch', '12:00', '13:00'],
    [6, 'Online course', '10:00', '11:30'],
  ];
  window.sampleMeetings = (from, to) => {
    const out = [];
    for (let d = from; d < to; d = plus(d, 1)) for (const [w, subject, a, b] of WEEK) if (parse(d).getDay() === w) out.push({
      id: d + a, subject, start: { dateTime: `${d}T${a}:00`, timeZone: 'local' }, end: { dateTime: `${d}T${b}:00`, timeZone: 'local' },
      location: subject === 'Team lunch' ? 'Garden cafe' : 'Online', isAllDay: false, isCancelled: false, calendarOwnerResponse: 'accepted',
    });
    return out;
  };
  window.sampleEmails = () => [
    ['e1', 'Feedback on the landing page', 'Nina Park', false, 1], ['e2', 'Interview notes to read', 'Sam Rivera', false, 3],
    ['e3', 'Friday demo: who wants to present?', 'Ola Berg', true, 20], ['e4', 'New icons are ready', 'Kit Lane', true, 27],
  ].map(([id, subject, senderName, isRead, hours]) => ({ id, subject, senderName, isRead, receivedDateTime: new Date(Date.now() - hours * 36e5).toISOString() }));
})();
