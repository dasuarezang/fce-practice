(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  FCE.temas = FCE.temas || [];

  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // "base | past simple | past participle", in the order of the book page.
  const verbos = `
be|was/were|been
beat|beat|beaten
become|became|become
begin|began|begun
bend|bent|bent
bite|bit|bitten
blow|blew|blown
break|broke|broken
bring|brought|brought
build|built|built
buy|bought|bought
can|could|been able
catch|caught|caught
choose|chose|chosen
come|came|come
cost|cost|cost
cut|cut|cut
dig|dug|dug
do|did|done
draw|drew|drawn
dream|dreamed/dreamt|dreamed/dreamt
drink|drank|drunk
drive|drove|driven
eat|ate|eaten
fall|fell|fallen
feed|fed|fed
feel|felt|felt
fight|fought|fought
find|found|found
fit|fit|fit
fly|flew|flown
forget|forgot|forgotten
forgive|forgave|forgiven
freeze|froze|frozen
get|got|got
give|gave|given
go|went|been/gone
grow|grew|grown
hang|hanged/hung|hanged/hung
have|had|had
hear|heard|heard
hide|hid|hidden
hit|hit|hit
hold|held|held
hurt|hurt|hurt
keep|kept|kept
kneel|knelt|knelt
know|knew|known
lay|laid|laid
lead|led|led
learn|learned/learnt|learned/learnt
leave|left|left
lend|lent|lent
let|let|let
lie|lay|lain
light|lighted/lit|lighted/lit
lose|lost|lost
make|made|made
mean|meant|meant
meet|met|met
must|had to|had to
pay|paid|paid
put|put|put
read /riːd/|read /red/|read /red/
ride|rode|ridden
ring|rang|rung
rise|rose|risen
run|ran|run
say|said|said
see|saw|seen
sell|sold|sold
send|sent|sent
set|set|set
shake|shook|shaken
shine|shone|shone
shoot|shot|shot
show|showed|shown
shut|shut|shut
sing|sang|sung
sink|sank|sunk
sit|sat|sat
sleep|slept|slept
slide|slid|slid
speak|spoke|spoken
spend|spent|spent
spoil|spoiled/spoilt|spoiled/spoilt
spread|spread|spread
stand|stood|stood
steal|stole|stolen
stick|stuck|stuck
swim|swam|swum
take|took|taken
teach|taught|taught
tear|tore|torn
tell|told|told
think|thought|thought
throw|threw|thrown
understand|understood|understood
wake|woke|woken
wear|wore|worn
win|won|won
write|wrote|written
`.trim().split('\n').map((line) => {
    const [base, past, participle] = line.split('|');
    return { id: 't0-v-' + slug(base.split(' ')[0]), base, past, participle, fuente: 175 };
  });

  FCE.temas.push({
    id: 't0',
    titulo: '0. Basics',
    secciones: [{ id: 't0-irregular-verbs', titulo: 'Irregular verbs', grupo: 'gramatica', tipo: 'verbos', items: verbos }],
  });
})(globalThis);
