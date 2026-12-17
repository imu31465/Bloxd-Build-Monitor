export const id = 355;
export const ids = [355];
export const modules = {
  44206: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      iconPackKib: () => gO,
      loadIconPack: () => kO,
      packedBlockTexture: () => QO,
      packedItemSprite: () => LO
    });
    let TO = null,
      SO = null,
      HO = null;
    const IO = new Map,
      uO = new Set;

    function kO() {
      const OO = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return HO ??= (async () => {
        const DO = await fetch(`${MO.p}${OO}`, {
          priority: "low"
        });
        if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
        const HO = await DO.blob(),
          IO = new DataView(await HO.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          uO = JSON.parse(await HO.slice(4, 4 + IO).text());
        let kO = 4 + IO;
        const aO = OO => {
            const DO = new Map;
            for (const [MO, TO] of OO) DO.set(MO, {
              start: kO,
              end: kO + TO
            }), kO += TO;
            return DO
          },
          QO = aO(uO.blocks),
          LO = aO(uO.items);
        if (kO !== HO.size) throw new Error(`its header lists ${kO} bytes of its ${HO.size}`);
        return TO = HO, SO = {
          blocks: QO,
          items: LO
        }, !0
      })().catch((OO => (HO = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", OO), !1))), HO
    }

    function aO(OO, DO, MO) {
      if (null === MO) return null;
      const HO = `${OO}/${DO}`;
      if (null === TO || null === SO) return uO.add(HO), MO;
      const kO = IO.get(HO);
      if (void 0 !== kO) return kO;
      const aO = SO[OO].get(DO);
      if (void 0 === aO || uO.has(HO)) return MO;
      const QO = URL.createObjectURL(TO.slice(aO.start, aO.end, "image/png"));
      return IO.set(HO, QO), QO
    }

    function QO(OO, DO) {
      return aO("blocks", OO, DO)
    }

    function LO(OO, DO) {
      return aO("items", OO, DO)
    }

    function gO() {
      return null === TO ? 0 : Math.round(TO.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);