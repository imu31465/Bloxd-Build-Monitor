export const id = 355;
export const ids = [355];
export const modules = {
  44514: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      iconPackKib: () => AU,
      loadIconPack: () => TU,
      packedBlockTexture: () => qU,
      packedItemSprite: () => uU
    });
    let nU = null,
      FU = null,
      OU = null;
    const pU = new Map,
      KU = new Set;

    function TU() {
      const UU = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return OU ??= (async () => {
        const jU = await fetch(`${eU.p}${UU}`, {
          priority: "low"
        });
        if (!jU.ok) throw new Error(`HTTP ${jU.status}`);
        const OU = await jU.blob(),
          pU = new DataView(await OU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          KU = JSON.parse(await OU.slice(4, 4 + pU).text());
        let TU = 4 + pU;
        const wU = UU => {
            const jU = new Map;
            for (const [eU, nU] of UU) jU.set(eU, {
              start: TU,
              end: TU + nU
            }), TU += nU;
            return jU
          },
          qU = wU(KU.blocks),
          uU = wU(KU.items);
        if (TU !== OU.size) throw new Error(`its header lists ${TU} bytes of its ${OU.size}`);
        return nU = OU, FU = {
          blocks: qU,
          items: uU
        }, !0
      })().catch((UU => (OU = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", UU), !1))), OU
    }

    function wU(UU, jU, eU) {
      if (null === eU) return null;
      const OU = `${UU}/${jU}`;
      if (null === nU || null === FU) return KU.add(OU), eU;
      const TU = pU.get(OU);
      if (void 0 !== TU) return TU;
      const wU = FU[UU].get(jU);
      if (void 0 === wU || KU.has(OU)) return eU;
      const qU = URL.createObjectURL(nU.slice(wU.start, wU.end, "image/png"));
      return pU.set(OU, qU), qU
    }

    function qU(UU, jU) {
      return wU("blocks", UU, jU)
    }

    function uU(UU, jU) {
      return wU("items", UU, jU)
    }

    function AU() {
      return null === nU ? 0 : Math.round(nU.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);