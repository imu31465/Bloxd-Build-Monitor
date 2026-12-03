export const id = 151;
export const ids = [151];
export const modules = {
  8253: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      g: () => KU,
      h: () => oU,
      l: () => xU
    });
    var tU = FU(55),
      aU = FU(8242),
      gU = FU(1849),
      pU = FU(8237),
      nU = FU(8262),
      NU = FU(1342);
    const dU = "shaderPackListingView",
      AU = "shaderPackListingFilterOpen";

    function oU() {
      var UU;
      const [uU, FU] = (0, nU.b)(dU, aU.F[0]);
      return [null !== (UU = aU.F.find((UU => UU === uU))) && void 0 !== UU ? UU : aU.F[0], FU]
    }

    function WU() {
      (0, tU.useEffect)((() => () => {
        window.location.pathname.startsWith(pU.eb) || (0, pU.n)()
      }), [])
    }

    function KU() {
      return (0, nU.b)(AU, !1)
    }

    function xU() {
      const {
        userContext: UU,
        isUserContextUpdating: uU
      } = (0, NU.b)(), [FU, aU] = (0, tU.useState)(null), pU = (0, tU.useRef)(new Set);

      function nU(UU, uU) {
        aU((FU => {
          const tU = new Set(FU);
          return uU ? tU.add(UU) : tU.delete(UU), tU
        }))
      }
      return (0, tU.useEffect)((() => {
        if (uU) return;
        let FU = !1;
        return gU.e.getFavouriteShaderPacks(UU).then((UU => {
          FU || aU(new Set(UU))
        })).catch((UU => {
          console.error("Failed to get favourite shader packs", UU), FU || aU(new Set)
        })), () => {
          FU = !0
        }
      }), [UU, uU]), {
        isFavourite: UU => null === FU ? null : FU.has(UU),
        toggle: function(uU) {
          if (null === FU || pU.current.has(uU)) return;
          pU.current.add(uU);
          const tU = !FU.has(uU);
          nU(uU, tU), (tU ? gU.e.favouriteShaderPack(UU, uU) : gU.e.unfavouriteShaderPack(UU, uU)).catch((UU => {
            console.error("Failed to change a favourite shader pack", UU), nU(uU, !tU)
          })).finally((() => {
            pU.current.delete(uU)
          }))
        }
      }
    }
  },
  8237: (UU, uU, FU) => {
    FU.d(uU, {
      D: () => BU,
      H: () => xU,
      J: () => bU,
      N: () => yU,
      R: () => AU,
      V: () => zU,
      Z: () => LU,
      bb: () => kU,
      cb: () => rU,
      e: () => qU,
      eb: () => pU,
      fb: () => IU,
      h: () => hU,
      j: () => eU,
      jb: () => NU,
      lb: () => nU,
      n: () => WU,
      pb: () => jU,
      q: () => oU,
      qb: () => QU,
      tb: () => CU,
      u: () => JU,
      vb: () => cU,
      w: () => KU,
      z: () => SU
    });
    var tU = FU(8242),
      aU = FU(177),
      gU = FU(6072);
    const pU = "/shader-packs",
      nU = `${pU}/publish`;

    function NU(UU) {
      return `${pU}/${encodeURIComponent(UU)}`
    }
    let dU = null;

    function AU(UU) {
      dU = UU
    }

    function oU() {
      return dU
    }

    function WU() {
      dU = null
    }

    function KU(UU) {
      return UU.playerHasRank("developer") || UU.playerHasRank("admin")
    }
    const xU = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      LU = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function eU(UU, uU) {
      return UU.withFeatures.includes(uU) ? "with" : UU.withoutFeatures.includes(uU) ? "without" : null
    }

    function bU(UU) {
      return null === UU ? "with" : "with" === UU ? "without" : null
    }

    function qU(UU) {
      return "with" === UU ? "only" : null === UU ? "include" : void 0
    }

    function CU(UU, uU) {
      const FU = eU(UU, uU),
        tU = UU => UU.filter((UU => UU !== uU));
      return {
        withFeatures: null === FU ? [...UU.withFeatures, uU] : tU(UU.withFeatures),
        withoutFeatures: "with" === FU ? [...UU.withoutFeatures, uU] : tU(UU.withoutFeatures)
      }
    }
    const vU = "section",
      iU = "sort",
      sU = "filters",
      GU = "q",
      PU = "banned",
      hU = "popular",
      EU = "strict";

    function yU(UU) {
      var uU, FU, aU;
      const pU = UU.get(vU),
        nU = (null !== (uU = UU.get(sU)) && void 0 !== uU ? uU : EU).split(","),
        NU = UU.get(PU);
      return {
        section: "favourites" === pU || "mine" === pU ? pU : "explore",
        sort: null !== (FU = tU.C.find((uU => uU === UU.get(iU)))) && void 0 !== FU ? FU : hU,
        withFeatures: xU.filter((UU => nU.includes(UU) && !nU.includes(`-${UU}`))),
        withoutFeatures: xU.filter((UU => nU.includes(`-${UU}`))),
        searchQuery: (null === (aU = UU.get(GU)) || void 0 === aU ? void 0 : aU.slice(0, tU.L)) || null,
        pageNumber: (0, gU.f)(UU.get(gU.b)),
        banned: "only" === NU ? "with" : "include" === NU ? null : "without"
      }
    }

    function cU(UU, uU) {
      var FU;
      const tU = ZU(uU);
      (0, gU.i)(UU, vU, "explore" === uU.section ? null : uU.section), (0, gU.i)(UU, iU, uU.sort === hU ? null : uU.sort), (0, gU.i)(UU, sU, tU === EU ? null : tU), (0, gU.i)(UU, GU, uU.searchQuery), (0, gU.i)(UU, PU, null !== (FU = qU(uU.banned)) && void 0 !== FU ? FU : null), (0, gU.m)(UU, uU.pageNumber)
    }

    function zU(UU) {
      const uU = new URLSearchParams;
      return cU(uU, {
        section: "explore",
        sort: hU,
        withFeatures: "strict" === UU ? [UU] : [UU, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${pU}?${uU.toString()}`
    }

    function JU(UU) {
      return ZU(UU) === EU
    }

    function SU(UU) {
      return null !== UU.searchQuery || "with" === UU.banned || ZU(UU) !== EU
    }

    function ZU(UU) {
      return xU.flatMap((uU => {
        const FU = eU(UU, uU);
        return "with" === FU ? [uU] : "without" === FU ? [`-${uU}`] : []
      })).join(",")
    }
    const jU = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      QU = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function rU(UU) {
      return Math.round(100 * Math.max(0, 1 - 1 / UU))
    }

    function IU(UU, uU, FU, aU) {
      const gU = [];
      UU.isBanned && gU.push({
        tone: "warning",
        text: aU("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: pU
      } = UU;
      if (null === UU.brokenError || pU && !pU.error || gU.push({
          tone: "warning",
          text: aU("shaderPackListing:ownerBroken"),
          detail: UU.brokenError
        }), null !== pU && void 0 !== pU && pU.error) gU.push({
        tone: "warning",
        text: aU(uU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, tU.o)(pU.error) ? null : pU.error
      });
      else if (pU) {
        const UU = null === pU.renderNotBefore ? 0 : pU.renderNotBefore - FU,
          tU = String(Math.ceil(UU / 6e4)),
          nU = aU(uU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: tU
          });
        gU.push({
          tone: "info",
          text: nU,
          detail: null
        })
      }
      return UU.listed || gU.push({
        tone: "info",
        text: aU("shaderPackListing:ownerUnlisted"),
        detail: null
      }), gU
    }

    function kU(UU) {
      return Math.max(1, Math.round(UU / 1024))
    }

    function BU(UU, uU, FU) {
      return UU instanceof aU.c && UU.errorMessageForUser ? UU.errorMessageForUser : uU(FU)
    }
  },
  8262: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(55),
      aU = FU(34);

    function gU(UU, uU) {
      var FU;
      const [gU, pU] = (0, tU.useState)(null !== (FU = aU.g.getItem(UU)) && void 0 !== FU ? FU : uU);
      return [gU, uU => {
        aU.g.setItem(UU, uU), pU(uU)
      }]
    }
  },
  8242: (UU, uU, FU) => {
    FU.d(uU, {
      C: () => gU,
      D: () => nU,
      E: () => pU,
      F: () => tU,
      J: () => WU,
      L: () => AU,
      O: () => iU,
      R: () => oU,
      S: () => dU,
      e: () => LU,
      h: () => bU,
      k: () => eU,
      l: () => KU,
      o: () => vU,
      q: () => xU,
      s: () => GU,
      v: () => NU,
      y: () => aU,
      z: () => sU
    });
    const tU = ["forest", "desert", "water", "night", "cave"];
    const aU = {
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
      gU = ["popular", "updated", "newest"],
      pU = 3,
      nU = 32,
      NU = 300;

    function dU(UU, uU) {
      return UU.slice(0, uU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const AU = 64,
      oU = 512,
      WU = 18e5;

    function KU(UU) {
      const uU = UU,
        FU = null === uU || void 0 === uU ? void 0 : uU.files;
      return "number" === typeof(null === uU || void 0 === uU ? void 0 : uU.apiVersion) && "string" === typeof uU.name && (null === uU.author || "string" === typeof uU.author) && (void 0 === uU.keepCircleShadows || "boolean" === typeof uU.keepCircleShadows) && "object" === typeof FU && null !== FU && Object.values(FU).every((UU => "string" === typeof UU))
    }

    function xU(UU, uU) {
      return {
        apiVersion: uU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === uU.keepCircleShadows
      }
    }
    const LU = "Bloxdhub",
      eU = "https://bloxdhub.com/shaders";

    function bU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const qU = "Screenshot generation failed.",
      CU = "Its screenshots couldn't be generated:";

    function vU(UU) {
      var uU;
      return UU === qU || null !== (uU = null === UU || void 0 === UU ? void 0 : UU.startsWith(CU)) && void 0 !== uU && uU
    }

    function iU(UU, uU) {
      return `shaderPacks/${UU}/${uU}.json`
    }

    function sU(UU, uU, FU, tU) {
      return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
    }

    function GU(UU, uU, FU, tU) {
      return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);