const vm = require('node:vm');

class IteratorPolyfill {
  [Symbol.iterator]() {
    return this;
  }
  find(predicate) {
    for (const item of this) {
      if (predicate(item)) return item;
    }
    return undefined;
  }
  filter(predicate) {
    const self = this;
    const it = (function* () {
      for (const item of self) {
        if (predicate(item)) yield item;
      }
    })();
    Object.setPrototypeOf(it, IteratorPolyfill.prototype);
    return it;
  }
  map(fn) {
    const self = this;
    const it = (function* () {
      for (const item of self) {
        yield fn(item);
      }
    })();
    Object.setPrototypeOf(it, IteratorPolyfill.prototype);
    return it;
  }
  some(predicate) {
    for (const item of this) {
      if (predicate(item)) return true;
    }
    return false;
  }
  every(predicate) {
    for (const item of this) {
      if (!predicate(item)) return false;
    }
    return true;
  }
  toArray() {
    return Array.from(this);
  }
  forEach(fn) {
    for (const item of this) {
      fn(item);
    }
  }
}

function ensurePolyfills(target) {
  if (typeof target.Iterator === 'undefined') {
    target.Iterator = IteratorPolyfill;
  }
  if (typeof target.Promise !== 'undefined' && typeof target.Promise.withResolvers === 'undefined') {
    target.Promise.withResolvers = function () {
      let resolve, reject;
      const promise = new target.Promise((res, rej) => {
        resolve = res;
        reject = rej;
      });
      return { promise, resolve, reject };
    };
  }
}

ensurePolyfills(globalThis);

const origCreateContext = vm.createContext;
vm.createContext = function (contextObject = {}, options) {
  ensurePolyfills(contextObject);
  const ctx = origCreateContext.call(this, contextObject, options);
  try {
    vm.runInContext(`
      if (typeof Iterator === "undefined") {
        class IteratorPolyfill {
          [Symbol.iterator]() { return this; }
          find(p) { for (const x of this) { if (p(x)) return x; } return undefined; }
          filter(p) {
            const self = this;
            const it = (function* () { for (const x of self) { if (p(x)) yield x; } })();
            Object.setPrototypeOf(it, IteratorPolyfill.prototype);
            return it;
          }
          map(f) {
            const self = this;
            const it = (function* () { for (const x of self) { yield f(x); } })();
            Object.setPrototypeOf(it, IteratorPolyfill.prototype);
            return it;
          }
          some(p) { for (const x of this) { if (p(x)) return true; } return false; }
          every(p) { for (const x of this) { if (!p(x)) return false; } return true; }
          toArray() { return Array.from(this); }
          forEach(f) { for (const x of this) { f(x); } }
        }
        globalThis.Iterator = IteratorPolyfill;
      }
      if (typeof Promise.withResolvers === "undefined") {
        Promise.withResolvers = function () {
          let resolve, reject;
          const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
          return { promise, resolve, reject };
        };
      }
    `, ctx);
  } catch (e) {}
  return ctx;
};
