export const id = 351;
export const ids = [351];
export const modules = {
  45105: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      iconPackKib: () => uk,
      loadIconPack: () => Gk,
      packedBlockTexture: () => Yk,
      packedItemSprite: () => dk
    });
    let Xk = null,
      Sk = null,
      Tk = null;
    const wk = new Map,
      ik = new Set;

    function Gk() {
      const kk = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Tk ??= (async () => {
        const ek = await fetch(`${Ck.p}${kk}`, {
          priority: "low"
        });
        if (!ek.ok) throw new Error(`HTTP ${ek.status}`);
        const Tk = await ek.blob(),
          wk = new DataView(await Tk.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          ik = JSON.parse(await Tk.slice(4, 4 + wk).text());
        let Gk = 4 + wk;
        const Vk = kk => {
            const ek = new Map;
            for (const [Ck, Xk] of kk) ek.set(Ck, {
              start: Gk,
              end: Gk + Xk
            }), Gk += Xk;
            return ek
          },
          Yk = Vk(ik.blocks),
          dk = Vk(ik.items);
        if (Gk !== Tk.size) throw new Error(`its header lists ${Gk} bytes of its ${Tk.size}`);
        return Xk = Tk, Sk = {
          blocks: Yk,
          items: dk
        }, !0
      })().catch((kk => (Tk = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", kk), !1))), Tk
    }

    function Vk(kk, ek, Ck) {
      if (null === Ck) return null;
      const Tk = `${kk}/${ek}`;
      if (null === Xk || null === Sk) return ik.add(Tk), Ck;
      const Gk = wk.get(Tk);
      if (void 0 !== Gk) return Gk;
      const Vk = Sk[kk].get(ek);
      if (void 0 === Vk || ik.has(Tk)) return Ck;
      const Yk = URL.createObjectURL(Xk.slice(Vk.start, Vk.end, "image/png"));
      return wk.set(Tk, Yk), Yk
    }

    function Yk(kk, ek) {
      return Vk("blocks", kk, ek)
    }

    function dk(kk, ek) {
      return Vk("items", kk, ek)
    }

    function uk() {
      return null === Xk ? 0 : Math.round(Xk.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);