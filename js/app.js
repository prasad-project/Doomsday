// Tiny template renderer: {{ }}, <sc-for>, <sc-if>, click handlers.
class DCLogic {
  props = {};
  state = {};
  setState(s) { Object.assign(this.state, s); this.forceUpdate(); this.componentDidUpdate?.(); }
  forceUpdate() { this._render?.(); }
}
function start(Component) {
  const app = document.getElementById('app'), tpl = document.getElementById('tpl'), c = new Component();
  const get = (scope, path) => path.trim().split('.').reduce((o, k) => o?.[k], scope);
  const fill = (text, scope) => text.replace(/{{(.*?)}}/g, (_, p) => get(scope, p) ?? '');
  const whole = (text) => text.match(/^\s*{{(.*?)}}\s*$/)?.[1];
  const build = (node, scope, parent) => {
    if (node.nodeType === 3) return parent.append(fill(node.data, scope));
    if (node.nodeType !== 1) return;
    const kids = (s, p) => node.childNodes.forEach((n) => build(n, s, p));
    if (node.localName === 'sc-if') { if (get(scope, whole(node.getAttribute('value')))) kids(scope, parent); return; }
    if (node.localName === 'sc-for') {
      (get(scope, whole(node.getAttribute('list'))) || []).forEach((item, i) => kids({ ...scope, [node.getAttribute('as')]: item, $index: i }, parent));
      return;
    }
    const el = node.cloneNode(false);
    for (const { name, value } of [...node.attributes]) {
      if (name === 'onclick') { el.removeAttribute(name); el._click = get(scope, whole(value)); }
      else if (value.includes('{{')) el.setAttribute(name, fill(value, scope));
    }
    kids(scope, el);
    parent.append(el);
  };
  // Patch the live page in place so scroll position and focus survive a re-render.
  const patch = (live, next) => {
    const a = [...live.childNodes], b = [...next.childNodes];
    b.forEach((n, i) => {
      const o = a[i];
      if (!o) return live.append(adopt(n));
      if (o.nodeName !== n.nodeName) return o.replaceWith(adopt(n));
      if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; return; }
      [...o.attributes].forEach((x) => n.hasAttribute(x.name) || o.removeAttribute(x.name));
      [...n.attributes].forEach((x) => o.getAttribute(x.name) !== x.value && o.setAttribute(x.name, x.value));
      o._click = n._click;
      patch(o, n);
    });
    a.slice(b.length).forEach((n) => n.remove());
  };
  const adopt = (n) => n;
  app.addEventListener('click', (e) => {
    for (let el = e.target; el && el !== app; el = el.parentNode) if (el._click) return el._click(e);
  });
  c._render = () => {
    const next = document.createElement('div');
    const scope = { ...c.renderVals() };
    tpl.content.childNodes.forEach((n) => build(n, scope, next));
    patch(app, next);
  };
  c._render();
  c.componentDidMount?.();
}
