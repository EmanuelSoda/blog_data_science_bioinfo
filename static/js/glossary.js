// Glossary: the first time a post uses one of these words, it gets a dotted underline and a one-line meaning.
// Each entry: [English pattern, English meaning, Italian pattern, Italian meaning]. To add a word, add a line.
(function () {
  // entries ending in MIL only apply to posts that talk about multiple instance learning
  var MIL = /multiple instance learning|\bMIL\b|pineapple police|polizia dell.ananas|inspector attention|ispettor[e] attenzione/i;
  var XMAS = /christmas tree|albero di natale/i;
  var DINO = /datasaur/i;
  var PAL = /colou?r[- ]blind|daltonic|daltonism/i;
  var SOCKS = /\bsocks?\b|calzin/i;
  var DATES = /speed dat/i;
  var G = [
    // before plain 'regression', so the two words are explained together
    ['logistic regression', 'A formula that turns measurements into a number from 0 to 1: how likely something is to belong to one group.', 'regressione logistica', 'Una formula che trasforma delle misure in un numero da 0 a 1: quanto è probabile che qualcosa appartenga a un gruppo.'],
    ['simulations?|simulate[ds]?', 'Replaying a situation many times on a computer and counting what happens.', 'simulazion[ei]|simuliamo', 'Ripetere molte volte una situazione al computer e contare che cosa succede.', SOCKS],
    ['probability', 'A number from 0% to 100% saying how likely something is.', 'probabilità', 'Un numero da 0% a 100% che dice quanto è verosimile un evento.', SOCKS],
    ['working backwards', 'Solving the easy final situations first, then using them to solve the earlier ones.', 'ragionare all.indietro', 'Risolvere prima le situazioni finali, facili, e usarle per risolvere quelle precedenti.', SOCKS],
    ['multiple instance learning|MIL', 'Learning from labelled groups of examples, when the single examples have no label.', 'multiple instance learning|MIL', 'Imparare da gruppi di esempi etichettati, quando i singoli esempi non hanno etichetta.', MIL],
    ['weak(?:ly)?[- ]supervis\\w*', 'Training with labels that are coarser than the thing you want to find.', 'supervisione debole|debolmente supervisionat\\p{L}*', 'Addestrare con etichette più grossolane di ciò che si vuole trovare.', MIL],
    ['bags?', 'In MIL, a group of examples that gets a single label: here, one pizza or one slide.', 'bust[ae]', 'Nel MIL, un gruppo di esempi con una sola etichetta: qui una pizza o un vetrino.', MIL],
    ['instances?', 'One member of a bag, such as a topping or a patch. It has no label of its own.', 'istanz[ae]', 'Un elemento di una busta, come un ingrediente o una tessera. Non ha un’etichetta propria.', MIL],
    ['pooling', 'Squeezing many values into one, for example by taking the average or the largest.', 'pooling', 'Riassumere molti valori in uno solo, per esempio con la media o con il massimo.', MIL],
    ['attention', 'Weights a model learns to decide how much each instance counts.', 'attenzione', 'Pesi che il modello impara per decidere quanto conta ogni istanza.', MIL],
    ['softmax', 'A function that turns any scores into positive weights that add up to 1.', 'softmax', 'Una funzione che trasforma dei punteggi in pesi positivi con somma 1.', MIL],
    ['(?:binary )?cross[- ]entropy', 'A training penalty that grows when the model is confident and wrong.', '(?:binary )?cross[- ]entropy|entropia incrociata(?: binaria)?', 'Una penalità di addestramento che cresce quando il modello è sicuro e sbaglia.', MIL],
    ['AUC', 'The chance that a random positive case scores higher than a random negative one.', 'AUC', 'La probabilità che un caso positivo a caso abbia un punteggio più alto di uno negativo a caso.', MIL],
    ['epochs?', 'One full pass of the model through the training data.', 'epoch[ae]?|epochs', 'Un passaggio completo del modello sui dati di addestramento.', MIL],
    ['shortcut(?: learning)?s?', 'When a model solves the task with an easy clue that will not hold elsewhere.', 'shortcut learning|apprendimento (?:per|delle) scorciatoi[ae]|scorciatoi[ae]', 'Quando un modello risolve il compito con un indizio facile che altrove non vale.', MIL],
    ['foundation models?', 'A large model trained once on huge amounts of data, then reused for many tasks.', 'foundation model|modell[oi] fondazional[ei]', 'Un grande modello addestrato una volta su moltissimi dati e poi riusato per tanti compiti.', MIL],
    ['whole[- ]slide images?', 'A whole glass slide scanned at high resolution, billions of pixels wide.', 'whole[- ]slide images?|vetrin[oi] inter[oi]', 'Un intero vetrino scansionato ad alta risoluzione, fatto di miliardi di pixel.', MIL],
    ['pleiotrop\\w*', 'One gene variant affecting more than one trait.', 'pleiotrop\\p{L}*', 'Una sola variante genetica che influisce su più caratteri.'],
    ['confound(?:er|ers|ing)', 'A hidden common cause that makes two things look linked.', 'confondent[ei]|confondimento', 'Una causa comune nascosta che fa sembrare collegate due cose.'],
    ['reverse causation', 'The effect runs the other way round: the outcome changes the supposed cause.', 'causalità inversa', 'L\'effetto va al contrario: l\'esito cambia la presunta causa.'],
    ['instrumental variable', 'Something that shifts the exposure but reaches the outcome only through it.', 'variabile strumentale', 'Qualcosa che sposta l\'esposizione e raggiunge l\'esito solo attraverso di essa.'],
    ['Mendelian randomisation', 'Using gene variants, dealt at random at conception, to test whether something causes a disease.', 'randomizzazione mendeliana', 'Usare varianti genetiche, distribuite a caso al concepimento, per capire se qualcosa causa una malattia.'],
    ['genetic variants?', 'A spot in the DNA where people differ.', 'variant[ei] genetic(?:a|he)', 'Un punto del DNA in cui le persone differiscono.'],
    ['Wald ratio', 'A variant’s effect on the outcome divided by its effect on the exposure.', 'rapporto di Wald', 'L\'effetto di una variante sull\'esito diviso per il suo effetto sull\'esposizione.'],
    ['standard error', 'How much an estimate would wobble if the study were repeated.', 'errore standard', 'Quanto oscillerebbe una stima se si ripetesse lo studio.'],
    ['weighted median', 'The middle value once each value counts according to its weight.', 'mediana pesata', 'Il valore centrale quando ogni valore conta in base al suo peso.'],
    ['intercept', 'Where a fitted line sits when the horizontal value is zero.', 'intercetta', 'Il punto in cui sta la retta quando il valore orizzontale è zero.'],
    ['linear regression', 'Fitting the straight line that best predicts one quantity from another.', 'regressione lineare', 'Adattare la retta che meglio prevede una quantità a partire da un\'altra.'],
    ['SNPs?', 'Single nucleotide polymorphism: a spot in the DNA where people can carry different letters.', 'SNP', 'Polimorfismo a singolo nucleotide: un punto del DNA in cui le persone possono avere lettere diverse.'],
    ['minor allele frequency|MAF', 'How common the rarer version of a variant is in a population.', 'frequenza dell.allele minore|MAF', 'Quanto è comune in una popolazione la versione più rara di una variante.'],
    ['alleles?', 'One of the versions of a genetic variant, such as an A or a G.', 'allel[ei]', 'Una delle versioni di una variante genetica, per esempio una A o una G.'],
    ['genotype dosage', 'How many copies of an allele a person carries: 0, 1 or 2.', 'dosaggio genotipico', 'Quante copie di un allele porta una persona: 0, 1 o 2.'],
    ['polygenic (?:risk )?scores?', 'One number that adds up many genetic variants, each weighted by its estimated effect.', 'punteggi[oi] poligenic[oi](?: di rischio)?', 'Un solo numero che somma molte varianti genetiche, ciascuna pesata per il suo effetto stimato.'],
    ['polygenic', 'Shaped by many genes, each with a small effect.', 'poligenic\\p{L}*', 'Influenzato da molti geni, ciascuno con un piccolo effetto.'],
    ['heritability', 'The share of the differences between people in a population that comes from differences in their genes.', 'ereditabilità', 'La quota delle differenze tra le persone di una popolazione che viene da differenze nei loro geni.'],
    ['variance', 'A measure of spread: the average squared distance from the mean.', 'varianza', 'Una misura di dispersione: la distanza media al quadrato dalla media.'],
    ['GWAS', 'Genome-wide association study: testing many genetic variants, one by one, for a link with a trait.', 'GWAS', 'Studio di associazione genome-wide: si provano molte varianti genetiche, una per una, per un legame con un carattere.'],
    ['Bonferroni', 'Dividing the significance bar by the number of tests, to limit false alarms.', 'Bonferroni', 'Dividere la soglia di significatività per il numero di test, per limitare i falsi allarmi.'],
    ['statistical power', 'The chance that a study detects an effect that is really there.', 'potenza statistica', 'La probabilità che uno studio riveli un effetto che c\'è davvero.'],
    ['p-values?', 'How often a result at least this strong would turn up by chance if nothing were going on.', 'p-value|valor[ei] p', 'Quanto spesso un risultato almeno così forte uscirebbe per caso se non ci fosse nessun effetto.'],
    ['R²', 'The share of the differences in an outcome that a model explains, from 0 to 1.', 'R²', 'La quota delle differenze in un esito che un modello spiega, da 0 a 1.'],
    ['Manhattan plot', 'A GWAS chart: one dot per variant, higher dots for stronger evidence, like a city skyline.', 'Manhattan plot', 'Un grafico da GWAS: un punto per variante, più in alto se l\'evidenza è più forte, come lo skyline di una città.'],
    ['regression', 'Fitting a line or curve that predicts one quantity from others.', 'regressione', 'Adattare una retta o una curva che prevede una quantità a partire da altre.'],
    ['HDL', 'High-density lipoprotein, often called “good” cholesterol.', 'HDL', 'Lipoproteine ad alta densità, spesso chiamate colesterolo «buono».'],
    ['LDL', 'Low-density lipoprotein, often called “bad” cholesterol.', 'LDL', 'Lipoproteine a bassa densità, spesso chiamate colesterolo «cattivo».'],
    ['PCA', 'Principal component analysis: new axes that keep as much of the spread as possible.', 'PCA', 'Analisi delle componenti principali: nuovi assi che conservano il più possibile la dispersione.'],
    ['UMAP', 'A method that draws high-dimensional data in 2D, keeping neighbours close.', 'UMAP', 'Un metodo che disegna in 2D dati a molte dimensioni, tenendo vicini i punti vicini.'],
    ['MDS', 'Multidimensional scaling: a map where distances stay as close as possible to the original ones.', 'MDS', 'Scaling multidimensionale: una mappa con distanze il più possibile simili a quelle originali.'],
    ['NMF', 'Non-negative matrix factorisation: describes each item as a sum of a few positive ingredients.', 'NMF', 'Fattorizzazione non negativa: descrive ogni elemento come somma di pochi ingredienti positivi.'],
    ['archetyp(?:e|es|al)', 'An extreme, pure profile; every item is a mix of these.', 'archetip[oi]|archetipale', 'Un profilo estremo e puro; ogni elemento ne è una miscela.'],
    ['tf-idf', 'A word score: high when a word is frequent in one text and rare in the others.', 'tf-idf', 'Un punteggio per le parole: alto se la parola è frequente in un testo e rara negli altri.'],
    ['loadings?', 'How much an original variable counts in a new axis.', 'loading', 'Quanto pesa una variabile originale in un nuovo asse.'],
    ['dimensionality reduction', 'Describing data with fewer numbers while keeping what matters.', 'riduzione della dimensionalità', 'Descrivere i dati con meno numeri conservando ciò che conta.'],
    ['manifold', 'A curved surface that the data lie on, inside a space with many more dimensions.', 'manifold', 'Una superficie curva su cui stanno i dati, dentro uno spazio con molte più dimensioni.'],
    ['MNIST', 'A standard set of small images of handwritten digits.', 'MNIST', 'Una raccolta standard di piccole immagini di cifre scritte a mano.'],
    ['cross-validation', 'Testing a model on data it was not trained on, several times over.', 'cross-validation|validazione incrociata', 'Provare un modello più volte su dati non usati per addestrarlo.'],
    ['stop words?', 'Very common words, like “the”, dropped before analysing text.', 'stop word', 'Parole molto comuni, come «il», tolte prima di analizzare un testo.'],
    ['stemming', 'Cutting words to their root, so “running” and “runs” count as one.', 'stemming', 'Ridurre le parole alla radice, così «corro» e «correre» contano come una.'],
    ['MCMC', 'Markov chain Monte Carlo: sampling from a distribution by taking a random walk through it.', 'MCMC', 'Markov chain Monte Carlo: campionare una distribuzione percorrendola a passi casuali.'],
    ['Markov chain', 'A random sequence where the next step depends only on where you are now.', 'catena di Markov', 'Una successione casuale in cui il passo successivo dipende solo da dove sei ora.'],
    ['Monte Carlo', 'Getting an approximate answer from many random draws.', 'Monte Carlo', 'Ottenere una risposta approssimata da molte estrazioni casuali.'],
    ['Metropolis', 'A rule for a random walk: propose a move, then accept or reject it.', 'Metropolis', 'Una regola per una passeggiata casuale: si propone un passo, poi lo si accetta o rifiuta.'],
    ['optimal transport', 'The cheapest way to move one distribution of mass onto another.', 'trasporto ottimale', 'Il modo più economico di spostare una distribuzione di massa su un\'altra.'],
    ['Wasserstein', 'A distance between distributions: the cost of the cheapest way to move one onto the other.', 'Wasserstein', 'Una distanza tra distribuzioni: il costo del modo più economico di spostare l\'una sull\'altra.'],
    ['Sinkhorn', 'A fast method that solves a smoothed transport problem by rescaling rows and columns in turn.', 'Sinkhorn', 'Un metodo veloce che risolve un trasporto ammorbidito riscalando a turno righe e colonne.'],
    ['entropy', 'A measure of how spread out or uncertain a distribution is.', 'entropia', 'Una misura di quanto è sparpagliata o incerta una distribuzione.'],
    ['coupling', 'A table saying how much mass goes from each source to each target.', 'accoppiamento', 'Una tabella che dice quanta massa va da ogni origine a ogni destinazione.'],
    ['distribution', 'How often, or how much, each possible value occurs.', 'distribuzione', 'Quanto spesso, o quanto, compare ogni valore possibile.'],
    ['single[- ]cell', 'Measured one cell at a time, not averaged over a tissue.', 'singol[ae] cellul[ae]', 'Misurato una cellula alla volta, senza fare la media su un tessuto.'],
    ['transcriptome', 'All the RNA a cell is making at a given moment.', 'trascrittoma', 'Tutto l\'RNA presente in una cellula in un dato momento.'],
    ['standard deviation', 'How far the values usually sit from their average.', 'deviazione standard', 'Quanto i valori stanno di solito lontani dalla loro media.', DINO],
    ['correlation', 'A number from -1 to 1: how closely two things rise together along a straight line.', 'correlazion[ei]', 'Un numero da -1 a 1: quanto due cose crescono insieme lungo una retta.', DINO],
    ['(?:half )?(?:a )?violins?', 'A smooth outline of where values pile up: wide means many.', '(?:mezzo )?violin[oi]', 'Un profilo liscio che mostra dove si addensano i valori: largo vuol dire tanti.', DINO],
    ['colou?r[- ]blind(?:ness)?', 'Seeing some colours as alike, most often reds and greens.', 'daltonic[oi]|daltonismo', 'Vedere simili alcuni colori, più spesso rossi e verdi.', PAL],
    ['palettes?', 'The set of colours a picture draws from.', 'palette', 'L\'insieme dei colori da cui un disegno attinge.', PAL],
    ['hue', 'What we call the colour itself, such as red or blue, apart from how light it is.', 'tinta', 'Il colore in sé, come rosso o blu, a parte quanto è chiaro.', PAL],
    ['vibe coding', 'Saying in plain words what you want, and letting an AI write the code.', 'vibe coding', 'Dire a parole cosa vuoi e lasciare che un\'IA scriva il codice.', XMAS],
    ['layers?', 'One sheet of drawing in a ggplot. Each new one is painted on top of the others.', 'livell[oi]', 'Un foglio di disegno in ggplot. Ogni nuovo foglio si dipinge sopra gli altri.', XMAS],
    ['polygons?', 'A flat shape made by joining points with straight lines and closing the outline.', 'poligon[oi]', 'Una figura piatta: si uniscono dei punti con segmenti e si chiude il contorno.', XMAS],
    ['Bézier curves?', 'A smooth curve shaped by two end points and two handles that pull it.', 'curve? di Bézier', 'Una curva liscia definita da due estremi e due maniglie che la tirano.', XMAS],
    ['dpi', 'Dots per inch: how many pixels go into each inch of a picture.', 'dpi', 'Punti per pollice: quanti pixel stanno in ogni pollice di un\'immagine.', XMAS],
    ['optimal stopping', 'Choosing the best moment to stop looking and take what is in front of you.', 'arresto ottimo', 'Scegliere il momento migliore per smettere di cercare e prendere ciò che hai davanti.', DATES],
    ['secretary problem', 'A classic puzzle: candidates come one at a time, and you must say yes or no on the spot.', 'problema della segretaria', 'Un rompicapo classico: i candidati arrivano uno alla volta e bisogna dire sì o no subito.', DATES],
    ['noise', 'Whatever moves a measurement without telling you about the thing you want to measure.', 'rumore', 'Tutto ciò che sposta una misura senza dire nulla di quello che vuoi misurare.', DATES],
    ['confidence interval', 'A range that shows how far an average could move if the experiment were repeated.', 'intervallo di confidenza', 'Un intervallo che mostra di quanto potrebbe spostarsi una media ripetendo l\'esperimento.', DATES],
    ['shortlist', 'The few candidates kept after a first, quick selection.', 'rosa', 'I pochi candidati rimasti dopo una prima selezione veloce.', DATES],
    ['GIF', 'An image file that holds several pictures and plays them in a loop.', 'GIF', 'Un file immagine che contiene più disegni e li mostra a ciclo continuo.', XMAS],
  ];
  var it = document.documentElement.lang.indexOf('it') === 0;
  var text = document.querySelector('.article-content');
  if (!text) return;
  // not inside links, headings, code, maths or the interactive widgets
  var SKIP = 'a, code, pre, h1, h2, h3, h4, h5, h6, button, label, summary, svg, script, style, .math, mjx-container, .term, [class*="gt-"], [class*="kw-"], [class*="mr-"], [class*="pp-"], .defbox-title, .dataset, .series';
  var open = null, timer;
  function hide() { clearTimeout(timer); if (open) open.hidden = true; open = null; }
  function later() { clearTimeout(timer); timer = setTimeout(hide, 150); } // time to move onto the tooltip
  function show(term, tip) {
    hide();
    tip.hidden = false;
    var r = term.getClientRects()[0], width = document.documentElement.clientWidth;
    tip.style.left = Math.max(12, Math.min(r.left, width - tip.offsetWidth - 12)) + scrollX + 'px';
    tip.style.top = r.bottom + scrollY + 6 + 'px';
    open = tip;
  }

  G.forEach(function (g, n) {
    if (g[4] && !g[4].test(text.textContent)) return;
    var find = new RegExp('(?<![\\p{L}\\p{N}-])(?:' + g[it ? 2 : 0] + ')(?![\\p{L}\\p{N}])', 'iu');
    var walk = document.createTreeWalker(text, NodeFilter.SHOW_TEXT), node;
    while ((node = walk.nextNode())) {
      var m = node.data.match(find);
      if (!m || !node.parentElement.closest('p, li, td') || node.parentElement.closest(SKIP)) continue;
      var word = node.splitText(m.index);
      word.splitText(m[0].length);
      var term = document.createElement('span'), tip = document.createElement('span');
      term.className = 'term';
      term.tabIndex = 0;
      term.setAttribute('aria-describedby', tip.id = 'term-' + n);
      word.parentNode.replaceChild(term, word);
      term.appendChild(word);
      tip.className = 'tip';
      tip.setAttribute('role', 'tooltip');
      tip.textContent = g[it ? 3 : 1];
      tip.hidden = true;
      document.body.appendChild(tip);
      (function (term, tip) {
        term.addEventListener('mouseenter', function () { show(term, tip); });
        term.addEventListener('focus', function () { show(term, tip); });
        term.addEventListener('click', function () { show(term, tip); }); // touch screens
        term.addEventListener('mouseleave', later);
        term.addEventListener('blur', later);
        tip.addEventListener('mouseenter', function () { clearTimeout(timer); });
        tip.addEventListener('mouseleave', later);
      })(term, tip);
      break;
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.term, .tip')) hide(); });
})();
