export const id = 353;
export const ids = [353];
export const modules = {
  44086: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      iconPackKib: () => ew,
      loadIconPack: () => ow,
      packedBlockTexture: () => Kw,
      packedItemSprite: () => tw
    });
    let Fw = null,
      Dw = null,
      uw = null;
    const jw = new Map,
      pw = new Set;

    function ow() {
      const ww = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return uw ??= (async () => {
        const Pw = await fetch(`${Uw.p}${ww}`, {
          priority: "low"
        });
        if (!Pw.ok) throw new Error(`HTTP ${Pw.status}`);
        const uw = await Pw.blob(),
          jw = new DataView(await uw.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          pw = JSON.parse(await uw.slice(4, 4 + jw).text());
        let ow = 4 + jw;
        const Lw = ww => {
            const Pw = new Map;
            for (const [Uw, Fw] of ww) Pw.set(Uw, {
              start: ow,
              end: ow + Fw
            }), ow += Fw;
            return Pw
          },
          Kw = Lw(pw.blocks),
          tw = Lw(pw.items);
        if (ow !== uw.size) throw new Error(`its header lists ${ow} bytes of its ${uw.size}`);
        return Fw = uw, Dw = {
          blocks: Kw,
          items: tw
        }, !0
      })().catch((ww => (uw = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ww), !1))), uw
    }

    function Lw(ww, Pw, Uw) {
      if (null === Uw) return null;
      const uw = `${ww}/${Pw}`;
      if (null === Fw || null === Dw) return pw.add(uw), Uw;
      const ow = jw.get(uw);
      if (void 0 !== ow) return ow;
      const Lw = Dw[ww].get(Pw);
      if (void 0 === Lw || pw.has(uw)) return Uw;
      const Kw = URL.createObjectURL(Fw.slice(Lw.start, Lw.end, "image/png"));
      return jw.set(uw, Kw), Kw
    }

    function Kw(ww, Pw) {
      return Lw("blocks", ww, Pw)
    }

    function tw(ww, Pw) {
      return Lw("items", ww, Pw)
    }

    function ew() {
      return null === Fw ? 0 : Math.round(Fw.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);