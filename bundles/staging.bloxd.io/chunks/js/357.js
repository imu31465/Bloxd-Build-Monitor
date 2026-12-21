export const id = 357;
export const ids = [357];
export const modules = {
  44292: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      iconPackKib: () => Ck,
      loadIconPack: () => ck,
      packedBlockTexture: () => Uk,
      packedItemSprite: () => Ak
    });
    let rk = null,
      Yk = null,
      Qk = null;
    const wk = new Map,
      Tk = new Set;

    function ck() {
      const kk = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return Qk ??= (async () => {
        const Rk = await fetch(`${jk.p}${kk}`, {
          priority: "low"
        });
        if (!Rk.ok) throw new Error(`HTTP ${Rk.status}`);
        const Qk = await Rk.blob(),
          wk = new DataView(await Qk.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Tk = JSON.parse(await Qk.slice(4, 4 + wk).text());
        let ck = 4 + wk;
        const yk = kk => {
            const Rk = new Map;
            for (const [jk, rk] of kk) Rk.set(jk, {
              start: ck,
              end: ck + rk
            }), ck += rk;
            return Rk
          },
          Uk = yk(Tk.blocks),
          Ak = yk(Tk.items);
        if (ck !== Qk.size) throw new Error(`its header lists ${ck} bytes of its ${Qk.size}`);
        return rk = Qk, Yk = {
          blocks: Uk,
          items: Ak
        }, !0
      })().catch((kk => (Qk = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", kk), !1))), Qk
    }

    function yk(kk, Rk, jk) {
      if (null === jk) return null;
      const Qk = `${kk}/${Rk}`;
      if (null === rk || null === Yk) return Tk.add(Qk), jk;
      const ck = wk.get(Qk);
      if (void 0 !== ck) return ck;
      const yk = Yk[kk].get(Rk);
      if (void 0 === yk || Tk.has(Qk)) return jk;
      const Uk = URL.createObjectURL(rk.slice(yk.start, yk.end, "image/png"));
      return wk.set(Qk, Uk), Uk
    }

    function Uk(kk, Rk) {
      return yk("blocks", kk, Rk)
    }

    function Ak(kk, Rk) {
      return yk("items", kk, Rk)
    }

    function Ck() {
      return null === rk ? 0 : Math.round(rk.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);