// Data loader. In the browser, index.html loads each data file with its own <script>
// (same order as below). In Node (tests, tools/check.js) this file requires them.
(function (root) {
  if (typeof require === 'function' && typeof module !== 'undefined') {
    require('./tema0-basics.js');
    require('./tema1-family-affair.js');
    require('./tema2-leisure-pleasure.js');
    require('./tema3-happy-holidays.js');
    require('./extra-t1.js');
    require('./extra-t2.js');
    require('./extra-t3.js');
    require('./extra-more.js');
    require('./tenses-present-perfect.js');
    require('./tenses-past.js');
    require('./tenses-past-perfect.js');
    require('./extra-vocab-a.js');
    require('./extra-vocab-b.js');
    require('./extra-vocab-c.js');
    require('./extra-vocab-d.js');
    require('./extra-reorder.js');
  }
})(globalThis);
