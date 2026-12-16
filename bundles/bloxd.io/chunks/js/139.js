export const id = 139;
export const ids = [139];
export const modules = {
  9824: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI,
      i: () => eI,
      l: () => xI,
      n: () => PI
    });
    var pI = iI(66),
      rI = iI(7943),
      mI = iI(2066),
      EI = iI(7938),
      gI = iI(9826),
      wI = iI(1481);
    const MI = "shaderPackListingView",
      uI = "shaderPackListingFilterOpen";

    function xI() {
      var II;
      const [JI, iI] = (0, gI.b)(MI, rI.G[0]);
      return [null !== (II = rI.G.find((II => II === JI))) && void 0 !== II ? II : rI.G[0], iI]
    }

    function kI() {
      (0, pI.useEffect)((() => () => {
        window.location.pathname.startsWith(EI.Y) || (0, EI.m)()
      }), [])
    }

    function eI() {
      return (0, gI.b)(uI, !1)
    }

    function PI() {
      const {
        userContext: II,
        isUserContextUpdating: JI
      } = (0, wI.b)(), [iI, rI] = (0, pI.useState)(null), EI = (0, pI.useRef)(new Set);

      function gI(II, JI) {
        rI((iI => {
          const pI = new Set(iI);
          return JI ? pI.add(II) : pI.delete(II), pI
        }))
      }
      return (0, pI.useEffect)((() => {
        if (JI) return;
        let iI = !1;
        return mI.e.getFavouriteShaderPacks(II).then((II => {
          iI || rI(new Set(II))
        })).catch((II => {
          console.error("Failed to get favourite shader packs", II), iI || rI(new Set)
        })), () => {
          iI = !0
        }
      }), [II, JI]), {
        isFavourite: II => null === iI ? null : iI.has(II),
        toggle: function(JI) {
          if (null === iI || EI.current.has(JI)) return;
          EI.current.add(JI);
          const pI = !iI.has(JI);
          gI(JI, pI), (pI ? mI.e.favouriteShaderPack(II, JI) : mI.e.unfavouriteShaderPack(II, JI)).catch((II => {
            console.error("Failed to change a favourite shader pack", II), gI(JI, !pI)
          })).finally((() => {
            EI.current.delete(JI)
          }))
        }
      }
    }
  },
  7938: (II, JI, iI) => {
    iI.d(JI, {
      A: () => WI,
      B: () => SI,
      C: () => DI,
      E: () => HI,
      H: () => NI,
      K: () => xI,
      O: () => VI,
      S: () => LI,
      T: () => tI,
      U: () => fI,
      Y: () => EI,
      _: () => sI,
      bb: () => MI,
      c: () => wI,
      d: () => qI,
      db: () => gI,
      fb: () => jI,
      h: () => CI,
      ib: () => oI,
      j: () => XI,
      jb: () => hI,
      kb: () => AI,
      m: () => eI,
      p: () => kI,
      t: () => bI,
      w: () => PI
    });
    var pI = iI(7943),
      rI = iI(765),
      mI = iI(7121);
    const EI = "/shader-packs",
      gI = `${EI}/publish`,
      wI = "/docs/shaders";

    function MI(II) {
      return `${EI}/${encodeURIComponent(II)}`
    }
    let uI = null;

    function xI(II) {
      uI = II
    }

    function kI() {
      return uI
    }

    function eI() {
      uI = null
    }

    function PI(II) {
      return II.playerHasRank("developer") || II.playerHasRank("admin")
    }
    const DI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      LI = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function XI(II, JI) {
      return II.withFeatures.includes(JI) ? "with" : II.withoutFeatures.includes(JI) ? "without" : null
    }

    function HI(II) {
      return null === II ? "with" : "with" === II ? "without" : null
    }

    function qI(II) {
      return "with" === II ? "only" : null === II ? "include" : void 0
    }

    function hI(II, JI) {
      const iI = XI(II, JI),
        pI = II => II.filter((II => II !== JI));
      return {
        withFeatures: null === iI ? [...II.withFeatures, JI] : pI(II.withFeatures),
        withoutFeatures: "with" === iI ? [...II.withoutFeatures, JI] : pI(II.withoutFeatures)
      }
    }
    const ZI = "section",
      KI = "sort",
      yI = "filters",
      cI = "q",
      nI = "banned",
      CI = "popular",
      FI = "strict";

    function NI(II) {
      var JI, iI, rI;
      const EI = II.get(ZI),
        gI = (null !== (JI = II.get(yI)) && void 0 !== JI ? JI : FI).split(","),
        wI = II.get(nI);
      return {
        section: "favourites" === EI || "mine" === EI ? EI : "explore",
        sort: null !== (iI = pI.B.find((JI => JI === II.get(KI)))) && void 0 !== iI ? iI : CI,
        withFeatures: DI.filter((II => gI.includes(II) && !gI.includes(`-${II}`))),
        withoutFeatures: DI.filter((II => gI.includes(`-${II}`))),
        searchQuery: (null === (rI = II.get(cI)) || void 0 === rI ? void 0 : rI.slice(0, pI.K)) || null,
        pageNumber: (0, mI.f)(II.get(mI.d)),
        banned: "only" === wI ? "with" : "include" === wI ? null : "without"
      }
    }

    function AI(II, JI) {
      var iI;
      const pI = GI(JI);
      (0, mI.i)(II, ZI, "explore" === JI.section ? null : JI.section), (0, mI.i)(II, KI, JI.sort === CI ? null : JI.sort), (0, mI.i)(II, yI, pI === FI ? null : pI), (0, mI.i)(II, cI, JI.searchQuery), (0, mI.i)(II, nI, null !== (iI = qI(JI.banned)) && void 0 !== iI ? iI : null), (0, mI.j)(II, JI.pageNumber)
    }

    function VI(II) {
      const JI = new URLSearchParams;
      return AI(JI, {
        section: "explore",
        sort: CI,
        withFeatures: "strict" === II ? [II] : [II, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${EI}?${JI.toString()}`
    }

    function bI(II) {
      return GI(II) === FI
    }

    function WI(II) {
      return null !== II.searchQuery || "with" === II.banned || GI(II) !== FI
    }

    function GI(II) {
      return DI.flatMap((JI => {
        const iI = XI(II, JI);
        return "with" === iI ? [JI] : "without" === iI ? [`-${JI}`] : []
      })).join(",")
    }
    const jI = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      oI = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function fI(II) {
      return Math.round(100 * Math.max(0, 1 - 1 / II))
    }

    function sI(II, JI, iI, rI) {
      const mI = [];
      II.isBanned && mI.push({
        tone: "warning",
        text: rI("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: EI
      } = II;
      if (null === II.brokenError || EI && !EI.error || mI.push({
          tone: "warning",
          text: rI("shaderPackListing:ownerBroken"),
          detail: II.brokenError
        }), null !== EI && void 0 !== EI && EI.error) mI.push({
        tone: "warning",
        text: rI(JI ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, pI.i)(EI.error) ? null : EI.error
      });
      else if (EI) {
        const II = null === EI.renderNotBefore ? 0 : EI.renderNotBefore - iI,
          pI = String(Math.ceil(II / 6e4)),
          gI = rI(JI ? II > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : II > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: pI
          });
        mI.push({
          tone: "info",
          text: gI,
          detail: null
        })
      }
      return II.listed || mI.push({
        tone: "info",
        text: rI("shaderPackListing:ownerUnlisted"),
        detail: null
      }), mI
    }

    function tI(II) {
      return Math.max(1, Math.round(II / 1024))
    }

    function SI(II, JI, iI) {
      return II instanceof rI.b && II.errorMessageForUser ? II.errorMessageForUser : JI(iI)
    }
  },
  9826: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    var pI = iI(66),
      rI = iI(32);

    function mI(II, JI) {
      var iI;
      const [mI, EI] = (0, pI.useState)(null !== (iI = rI.g.getItem(II)) && void 0 !== iI ? iI : JI);
      return [mI, JI => {
        rI.g.setItem(II, JI), EI(JI)
      }]
    }
  },
  7943: (II, JI, iI) => {
    iI.d(JI, {
      B: () => mI,
      C: () => gI,
      E: () => EI,
      G: () => pI,
      H: () => kI,
      K: () => uI,
      L: () => ZI,
      P: () => xI,
      S: () => MI,
      c: () => DI,
      e: () => XI,
      f: () => LI,
      h: () => eI,
      i: () => hI,
      m: () => PI,
      n: () => yI,
      q: () => wI,
      u: () => rI,
      y: () => KI
    });
    const pI = ["forest", "desert", "water", "night", "cave"];
    const rI = {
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
      mI = ["popular", "updated", "newest"],
      EI = 3,
      gI = 32,
      wI = 300;

    function MI(II, JI) {
      return II.slice(0, JI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const uI = 64,
      xI = 512,
      kI = 18e5;

    function eI(II) {
      const JI = II,
        iI = null === JI || void 0 === JI ? void 0 : JI.files;
      return "number" === typeof(null === JI || void 0 === JI ? void 0 : JI.apiVersion) && "string" === typeof JI.name && (null === JI.author || "string" === typeof JI.author) && (void 0 === JI.keepCircleShadows || "boolean" === typeof JI.keepCircleShadows) && "object" === typeof iI && null !== iI && Object.values(iI).every((II => "string" === typeof II))
    }

    function PI(II, JI) {
      return {
        apiVersion: JI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === JI.keepCircleShadows
      }
    }
    const DI = "Bloxdhub",
      LI = "https://bloxdhub.com/shaders";

    function XI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const HI = "Screenshot generation failed.",
      qI = "Its screenshots couldn't be generated:";

    function hI(II) {
      var JI;
      return II === HI || null !== (JI = null === II || void 0 === II ? void 0 : II.startsWith(qI)) && void 0 !== JI && JI
    }

    function ZI(II, JI) {
      return `shaderPacks/${II}/${JI}.json`
    }

    function KI(II, JI, iI, pI) {
      return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
    }

    function yI(II, JI, iI, pI) {
      return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);