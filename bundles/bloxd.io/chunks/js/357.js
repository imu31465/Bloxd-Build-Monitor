export const id = 357;
export const ids = [357];
export const modules = {
  44098: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      iconPackKib: () => Re,
      loadIconPack: () => le,
      packedBlockTexture: () => Qe,
      packedItemSprite: () => xe
    });
    let Me = null,
      qe = null,
      ye = null;
    const Ye = new Map,
      te = new Set;

    function le() {
      const ee = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return ye ??= (async () => {
        const Pe = await fetch(`${Ne.p}${ee}`, {
          priority: "low"
        });
        if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
        const ye = await Pe.blob(),
          Ye = new DataView(await ye.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          te = JSON.parse(await ye.slice(4, 4 + Ye).text());
        let le = 4 + Ye;
        const se = ee => {
            const Pe = new Map;
            for (const [Ne, Me] of ee) Pe.set(Ne, {
              start: le,
              end: le + Me
            }), le += Me;
            return Pe
          },
          Qe = se(te.blocks),
          xe = se(te.items);
        if (le !== ye.size) throw new Error(`its header lists ${le} bytes of its ${ye.size}`);
        return Me = ye, qe = {
          blocks: Qe,
          items: xe
        }, !0
      })().catch((ee => (ye = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ee), !1))), ye
    }

    function se(ee, Pe, Ne) {
      if (null === Ne) return null;
      const ye = `${ee}/${Pe}`;
      if (null === Me || null === qe) return te.add(ye), Ne;
      const le = Ye.get(ye);
      if (void 0 !== le) return le;
      const se = qe[ee].get(Pe);
      if (void 0 === se || te.has(ye)) return Ne;
      const Qe = URL.createObjectURL(Me.slice(se.start, se.end, "image/png"));
      return Ye.set(ye, Qe), Qe
    }

    function Qe(ee, Pe) {
      return se("blocks", ee, Pe)
    }

    function xe(ee, Pe) {
      return se("items", ee, Pe)
    }

    function Re() {
      return null === Me ? 0 : Math.round(Me.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);