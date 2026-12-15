export const id = 347;
export const ids = [347];
export const modules = {
  44217: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      iconPackKib: () => tD,
      loadIconPack: () => uD,
      packedBlockTexture: () => zD,
      packedItemSprite: () => jD
    });
    let kD = null,
      sD = null,
      UD = null;
    const xD = new Map,
      dD = new Set;

    function uD() {
      const DD = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return UD ??= (async () => {
        const JD = await fetch(`${FD.p}${DD}`, {
          priority: "low"
        });
        if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
        const UD = await JD.blob(),
          xD = new DataView(await UD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          dD = JSON.parse(await UD.slice(4, 4 + xD).text());
        let uD = 4 + xD;
        const pD = DD => {
            const JD = new Map;
            for (const [FD, kD] of DD) JD.set(FD, {
              start: uD,
              end: uD + kD
            }), uD += kD;
            return JD
          },
          zD = pD(dD.blocks),
          jD = pD(dD.items);
        if (uD !== UD.size) throw new Error(`its header lists ${uD} bytes of its ${UD.size}`);
        return kD = UD, sD = {
          blocks: zD,
          items: jD
        }, !0
      })().catch((DD => (UD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), UD
    }

    function pD(DD, JD, FD) {
      if (null === FD) return null;
      const UD = `${DD}/${JD}`;
      if (null === kD || null === sD) return dD.add(UD), FD;
      const uD = xD.get(UD);
      if (void 0 !== uD) return uD;
      const pD = sD[DD].get(JD);
      if (void 0 === pD || dD.has(UD)) return FD;
      const zD = URL.createObjectURL(kD.slice(pD.start, pD.end, "image/png"));
      return xD.set(UD, zD), zD
    }

    function zD(DD, JD) {
      return pD("blocks", DD, JD)
    }

    function jD(DD, JD) {
      return pD("items", DD, JD)
    }

    function tD() {
      return null === kD ? 0 : Math.round(kD.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);