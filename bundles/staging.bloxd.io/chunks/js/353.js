export const id = 353;
export const ids = [353];
export const modules = {
  44597: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      iconPackKib: () => kI,
      loadIconPack: () => wI,
      packedBlockTexture: () => uI,
      packedItemSprite: () => xI
    });
    let pI = null,
      rI = null,
      mI = null;
    const EI = new Map,
      gI = new Set;

    function wI() {
      const II = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return mI ??= (async () => {
        const JI = await fetch(`${iI.p}${II}`, {
          priority: "low"
        });
        if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
        const mI = await JI.blob(),
          EI = new DataView(await mI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          gI = JSON.parse(await mI.slice(4, 4 + EI).text());
        let wI = 4 + EI;
        const MI = II => {
            const JI = new Map;
            for (const [iI, pI] of II) JI.set(iI, {
              start: wI,
              end: wI + pI
            }), wI += pI;
            return JI
          },
          uI = MI(gI.blocks),
          xI = MI(gI.items);
        if (wI !== mI.size) throw new Error(`its header lists ${wI} bytes of its ${mI.size}`);
        return pI = mI, rI = {
          blocks: uI,
          items: xI
        }, !0
      })().catch((II => (mI = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", II), !1))), mI
    }

    function MI(II, JI, iI) {
      if (null === iI) return null;
      const mI = `${II}/${JI}`;
      if (null === pI || null === rI) return gI.add(mI), iI;
      const wI = EI.get(mI);
      if (void 0 !== wI) return wI;
      const MI = rI[II].get(JI);
      if (void 0 === MI || gI.has(mI)) return iI;
      const uI = URL.createObjectURL(pI.slice(MI.start, MI.end, "image/png"));
      return EI.set(mI, uI), uI
    }

    function uI(II, JI) {
      return MI("blocks", II, JI)
    }

    function xI(II, JI) {
      return MI("items", II, JI)
    }

    function kI() {
      return null === pI ? 0 : Math.round(pI.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);