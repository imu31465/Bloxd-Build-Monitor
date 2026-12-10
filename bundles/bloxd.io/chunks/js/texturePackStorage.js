export const id = 77;
export const ids = [77];
export const modules = {
  37584: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      announceStoredTexturePack: () => ef.d,
      takeOneShotTexturePack: () => bf.j
    });
    var bf = If(37593),
      ef = If(37597)
  },
  37597: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      f: () => Lf
    });
    var bf = If(5542);

    function ef() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ff = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const tf = new BroadcastChannel(bf.i);
        tf.postMessage({
          stored: ff
        }), tf.close()
      } catch {
        return null
      }
      return ff
    }

    function Lf(ff) {
      const tf = "object" === typeof ff && null !== ff ? ff.stored : null;
      return "string" === typeof tf ? tf : null
    }
  },
  37593: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      f: () => ef,
      j: () => Lf
    });
    var bf = If(5542);
    async function ef(ff, tf, If) {
      let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Lf = nf(await ff.getItem(bf.f, tf));
      if (null === Lf || ef()) return null;
      const Ef = await ff.getItem(bf.g, tf);
      return ef() ? null : (await async function(ff) {
        await Promise.all([ff.removeItem(bf.f), ff.removeItem(bf.g)])
      }(ff).catch(If), {
        pack: Lf,
        source: "string" === typeof Ef ? Ef : null
      })
    }

    function Lf(ff) {
      return (0, bf.p)() ? Promise.resolve(null) : ef(ff, !1, (ff => {
        console.error("Error removing temporary texture pack: ", ff)
      }), bf.p)
    }

    function nf(ff) {
      if ("object" !== typeof ff || null === ff) return null;
      const tf = ff.metaData;
      return "object" !== typeof tf || null === tf || "string" !== typeof tf.id ? null : ff
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);