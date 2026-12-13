// Glossary: the first time a post uses one of these words, it gets a dotted underline and a one-line meaning.
// Each entry: [English pattern, English meaning, Italian pattern, Italian meaning]. To add a word, add a line.
(function () {
  var G = [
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
    ['transcriptome', 'All the RNA a cell is making at a given moment.', 'trascrittoma', 'Tutto l\'RNA presente in una cellula in un dato momento.']
  ];
  var it = document.documentElement.lang.indexOf('it') === 0;
  var text = document.querySelector('.article-content');
  if (!text) return;
  // not inside links, headings, code, maths or the interactive widgets
  var SKIP = 'a, code, pre, h1, h2, h3, h4, h5, h6, button, label, summary, svg, script, style, .math, mjx-container, .term, [class*="gt-"], [class*="kw-"], [class*="mr-"]';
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
