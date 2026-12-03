export const id = 151;
export const ids = [151];
export const modules = {
  8340: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      d: () => zI,
      g: () => AI,
      h: () => JI
    });
    var WI = sI(73),
      QI = sI(8325),
      TI = sI(1895),
      eI = sI(8318),
      gI = sI(8346),
      MI = sI(1388);
    const OI = "shaderPackListingView",
      lI = "shaderPackListingFilterOpen";

    function AI() {
      var II;
      const [RI, sI] = (0, gI.d)(OI, QI.J[0]);
      return [null !== (II = QI.J.find((II => II === RI))) && void 0 !== II ? II : QI.J[0], sI]
    }

    function cI() {
      (0, WI.useEffect)((() => () => {
        window.location.pathname.startsWith(eI.P) || (0, eI.h)()
      }), [])
    }

    function zI() {
      return (0, gI.d)(lI, !1)
    }

    function JI() {
      const {
        userContext: II,
        isUserContextUpdating: RI
      } = (0, MI.b)(), [sI, QI] = (0, WI.useState)(null), eI = (0, WI.useRef)(new Set);

      function gI(II, RI) {
        QI((sI => {
          const WI = new Set(sI);
          return RI ? WI.add(II) : WI.delete(II), WI
        }))
      }
      return (0, WI.useEffect)((() => {
        if (RI) return;
        let sI = !1;
        return TI.c.getFavouriteShaderPacks(II).then((II => {
          sI || QI(new Set(II))
        })).catch((II => {
          console.error("Failed to get favourite shader packs", II), sI || QI(new Set)
        })), () => {
          sI = !0
        }
      }), [II, RI]), {
        isFavourite: II => null === sI ? null : sI.has(II),
        toggle: function(RI) {
          if (null === sI || eI.current.has(RI)) return;
          eI.current.add(RI);
          const WI = !sI.has(RI);
          gI(RI, WI), (WI ? TI.c.favouriteShaderPack(II, RI) : TI.c.unfavouriteShaderPack(II, RI)).catch((II => {
            console.error("Failed to change a favourite shader pack", II), gI(RI, !WI)
          })).finally((() => {
            eI.current.delete(RI)
          }))
        }
      }
    }
  },
  8318: (II, RI, sI) => {
    sI.d(RI, {
      D: () => lI,
      G: () => jI,
      I: () => qI,
      K: () => VI,
      O: () => iI,
      P: () => eI,
      T: () => mI,
      V: () => MI,
      Z: () => gI,
      bb: () => CI,
      c: () => EI,
      cb: () => FI,
      d: () => vI,
      db: () => kI,
      f: () => XI,
      h: () => cI,
      hb: () => dI,
      i: () => AI,
      j: () => nI,
      n: () => zI,
      q: () => ZI,
      r: () => DI,
      t: () => JI,
      v: () => wI,
      z: () => rI
    });
    var WI = sI(8325),
      QI = sI(197),
      TI = sI(6051);
    const eI = "/shader-packs",
      gI = `${eI}/publish`;

    function MI(II) {
      return `${eI}/${encodeURIComponent(II)}`
    }
    let OI = null;

    function lI(II) {
      OI = II
    }

    function AI() {
      return OI
    }

    function cI() {
      OI = null
    }

    function zI(II) {
      return II.playerHasRank("developer") || II.playerHasRank("admin")
    }
    const JI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      qI = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function XI(II, RI) {
      return II.withFeatures.includes(RI) ? "with" : II.withoutFeatures.includes(RI) ? "without" : null
    }

    function wI(II) {
      return null === II ? "with" : "with" === II ? "without" : null
    }

    function EI(II) {
      return "with" === II ? "only" : null === II ? "include" : void 0
    }

    function kI(II, RI) {
      const sI = XI(II, RI),
        WI = II => II.filter((II => II !== RI));
      return {
        withFeatures: null === sI ? [...II.withFeatures, RI] : WI(II.withFeatures),
        withoutFeatures: "with" === sI ? [...II.withoutFeatures, RI] : WI(II.withoutFeatures)
      }
    }
    const bI = "section",
      xI = "sort",
      SI = "filters",
      HI = "q",
      pI = "banned",
      vI = "popular",
      KI = "strict";

    function rI(II) {
      var RI, sI, QI;
      const eI = II.get(bI),
        gI = (null !== (RI = II.get(SI)) && void 0 !== RI ? RI : KI).split(","),
        MI = II.get(pI);
      return {
        section: "favourites" === eI || "mine" === eI ? eI : "explore",
        sort: null !== (sI = WI.C.find((RI => RI === II.get(xI)))) && void 0 !== sI ? sI : vI,
        withFeatures: JI.filter((II => gI.includes(II) && !gI.includes(`-${II}`))),
        withoutFeatures: JI.filter((II => gI.includes(`-${II}`))),
        searchQuery: (null === (QI = II.get(HI)) || void 0 === QI ? void 0 : QI.slice(0, WI.O)) || null,
        pageNumber: (0, TI.f)(II.get(TI.d)),
        banned: "only" === MI ? "with" : "include" === MI ? null : "without"
      }
    }

    function dI(II, RI) {
      var sI;
      const WI = LI(RI);
      (0, TI.h)(II, bI, "explore" === RI.section ? null : RI.section), (0, TI.h)(II, xI, RI.sort === vI ? null : RI.sort), (0, TI.h)(II, SI, WI === KI ? null : WI), (0, TI.h)(II, HI, RI.searchQuery), (0, TI.h)(II, pI, null !== (sI = EI(RI.banned)) && void 0 !== sI ? sI : null), (0, TI.l)(II, RI.pageNumber)
    }

    function jI(II) {
      const RI = new URLSearchParams;
      return dI(RI, {
        section: "explore",
        sort: vI,
        withFeatures: "strict" === II ? [II] : [II, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${eI}?${RI.toString()}`
    }

    function nI(II) {
      return LI(II) === KI
    }

    function ZI(II) {
      return null !== II.searchQuery || "with" === II.banned || LI(II) !== KI
    }

    function LI(II) {
      return JI.flatMap((RI => {
        const sI = XI(II, RI);
        return "with" === sI ? [RI] : "without" === sI ? [`-${RI}`] : []
      })).join(",")
    }
    const CI = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      FI = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function iI(II) {
      return Math.round(100 * Math.max(0, 1 - 1 / II))
    }

    function mI(II, RI, sI, QI) {
      const TI = [];
      II.isBanned && TI.push({
        tone: "warning",
        text: QI("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: eI
      } = II;
      if (null === II.brokenError || eI && !eI.error || TI.push({
          tone: "warning",
          text: QI("shaderPackListing:ownerBroken"),
          detail: II.brokenError
        }), null !== eI && void 0 !== eI && eI.error) TI.push({
        tone: "warning",
        text: QI(RI ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, WI.o)(eI.error) ? null : eI.error
      });
      else if (eI) {
        const II = null === eI.renderNotBefore ? 0 : eI.renderNotBefore - sI,
          WI = String(Math.ceil(II / 6e4)),
          gI = QI(RI ? II > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : II > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: WI
          });
        TI.push({
          tone: "info",
          text: gI,
          detail: null
        })
      }
      return II.listed || TI.push({
        tone: "info",
        text: QI("shaderPackListing:ownerUnlisted"),
        detail: null
      }), TI
    }

    function VI(II) {
      return Math.max(1, Math.round(II / 1024))
    }

    function DI(II, RI, sI) {
      return II instanceof QI.c && II.errorMessageForUser ? II.errorMessageForUser : RI(sI)
    }
  },
  8346: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(73),
      QI = sI(43);

    function TI(II, RI) {
      var sI;
      const [TI, eI] = (0, WI.useState)(null !== (sI = QI.j.getItem(II)) && void 0 !== sI ? sI : RI);
      return [TI, RI => {
        QI.j.setItem(II, RI), eI(RI)
      }]
    }
  },
  8325: (II, RI, sI) => {
    sI.d(RI, {
      A: () => SI,
      C: () => TI,
      D: () => gI,
      G: () => eI,
      J: () => WI,
      L: () => cI,
      O: () => lI,
      Q: () => xI,
      S: () => AI,
      W: () => OI,
      c: () => qI,
      g: () => wI,
      i: () => XI,
      m: () => zI,
      o: () => bI,
      r: () => JI,
      v: () => HI,
      x: () => MI,
      y: () => QI
    });
    const WI = ["forest", "desert", "water", "night", "cave"];
    const QI = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      TI = ["popular", "updated", "newest"],
      eI = 3,
      gI = 32,
      MI = 300;

    function OI(II, RI) {
      return II.slice(0, RI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const lI = 64,
      AI = 512,
      cI = 18e5;

    function zI(II) {
      const RI = II,
        sI = null === RI || void 0 === RI ? void 0 : RI.files;
      return "number" === typeof(null === RI || void 0 === RI ? void 0 : RI.apiVersion) && "string" === typeof RI.name && (null === RI.author || "string" === typeof RI.author) && (void 0 === RI.keepCircleShadows || "boolean" === typeof RI.keepCircleShadows) && "object" === typeof sI && null !== sI && Object.values(sI).every((II => "string" === typeof II))
    }

    function JI(II, RI) {
      return {
        apiVersion: RI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === RI.keepCircleShadows
      }
    }
    const qI = "Bloxdhub",
      XI = "https://bloxdhub.com/shaders";

    function wI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const EI = "Screenshot generation failed.",
      kI = "Its screenshots couldn't be generated:";

    function bI(II) {
      var RI;
      return II === EI || null !== (RI = null === II || void 0 === II ? void 0 : II.startsWith(kI)) && void 0 !== RI && RI
    }

    function xI(II, RI) {
      return `shaderPacks/${II}/${RI}.json`
    }

    function SI(II, RI, sI, WI) {
      return null === RI.renderId ? HI(II, RI.baselineVersion, sI, WI) : `${II}/${function(II,RI,sI,WI){return`shaderPacks/${II}/${RI}/${sI}-${WI}.webp`}(RI.packId,RI.renderId,sI,WI)}`
    }

    function HI(II, RI, sI, WI) {
      return `${II}/${function(II,RI,sI){return`shaderPacks/baseline/${II}/${RI}-${sI}.webp`}(RI,sI,WI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);