<svelte:head><title>Stuff I like — Elias Simojoki</title></svelte:head>

<div class="resources">
  <h1>Stuff I like</h1>
  <p>Stuff I've found useful or interesting and think you might as well.</p>

  <section aria-labelledby="blogs">
    <h2 id="blogs">Blogs</h2>
    <ul>
      <li>
        <h3><a href="https://matklad.github.io/">matklad</a></h3>
        <p>A great mix of insightful, useful and honest blogs about programming and life.</p>
      </li>
      <li>
        <h3><a href="https://near.blog/">near.blog</a></h3>
        <p>Good advice for life and other stuff. Particularly enjoyed <em>Unusual Holidays</em>.</p>
      </li>
    </ul>
  </section>

  <section aria-labelledby="books">
    <h2 id="books">Books</h2>
    <ul>
      <li>
        <h3>Brothers Karamazov <span>— Fyodor Dostoevsky</span></h3>
        <p>One of the best books I've read. I found the way Dostoevsky talked about children and their purity very touching.</p>
      </li>
      <li>
        <h3>The Beginning of Infinity <span>— David Deutsch</span></h3>
        <p>Probably the first book I've read on epistemology. Deutsch's ideas are so deep and beautiful that every page was a joyful journey of exploration. His approach is very much one of a theoretical physicist. I should re-read this soon.</p>
      </li>
    </ul>
    <p>For all the books I've read, check my <a href="https://app.thestorygraph.com/profile/mojolake">Storygraph account</a></p>
  </section>
</div>

<style>
  .resources { max-width: 72ch; }
  section { margin-top: 2.5rem; }
  h2 { padding-bottom: 0.75rem; border-bottom: 1px solid var(--rule-colour); }
  ul { list-style: none; padding: 0; }
  li { margin-bottom: 1.5rem; }
  h3 { margin-bottom: 0.25rem; font-weight: normal; }
  h3 span { color: var(--primary-text-colour); font-size: 0.85rem; }
  li p { margin-top: 0; }
</style>
