export const id = 157;
export const ids = [157];
export const modules = {
  8664: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => jP,
      g: () => vP,
      j: () => gP,
      k: () => yP
    });
    var AP = RP(71),
      fP = RP(8653),
      sP = RP(1843),
      SP = RP(8646),
      GP = RP(8666),
      lP = RP(1357);
    const wP = "shaderPackListingView",
      IP = "shaderPackListingFilterOpen";

    function gP() {
      var PP;
      const [JP, RP] = (0, GP.d)(wP, fP.K[0]);
      return [null !== (PP = fP.K.find((PP => PP === JP))) && void 0 !== PP ? PP : fP.K[0], RP]
    }

    function jP() {
      (0, AP.useEffect)((() => () => {
        window.location.pathname.startsWith(SP.V) || (0, SP.f)()
      }), [])
    }

    function vP() {
      return (0, GP.d)(IP, !1)
    }

    function yP() {
      const {
        userContext: PP,
        isUserContextUpdating: JP
      } = (0, lP.e)(), [RP, fP] = (0, AP.useState)(null), SP = (0, AP.useRef)(new Set);

      function GP(PP, JP) {
        fP((RP => {
          const AP = new Set(RP);
          return JP ? AP.add(PP) : AP.delete(PP), AP
        }))
      }
      return (0, AP.useEffect)((() => {
        if (JP) return;
        let RP = !1;
        return sP.e.getFavouriteShaderPacks(PP).then((PP => {
          RP || fP(new Set(PP))
        })).catch((PP => {
          console.error("Failed to get favourite shader packs", PP), RP || fP(new Set)
        })), () => {
          RP = !0
        }
      }), [PP, JP]), {
        isFavourite: PP => null === RP ? null : RP.has(PP),
        toggle: function(JP) {
          if (null === RP || SP.current.has(JP)) return;
          SP.current.add(JP);
          const AP = !RP.has(JP);
          GP(JP, AP), (AP ? sP.e.favouriteShaderPack(PP, JP) : sP.e.unfavouriteShaderPack(PP, JP)).catch((PP => {
            console.error("Failed to change a favourite shader pack", PP), GP(JP, !AP)
          })).finally((() => {
            SP.current.delete(JP)
          }))
        }
      }
    }
  },
  8646: (PP, JP, RP) => {
    RP.d(JP, {
      $: () => oP,
      A: () => iP,
      E: () => IP,
      I: () => mP,
      L: () => zP,
      N: () => kP,
      R: () => cP,
      V: () => SP,
      W: () => FP,
      X: () => lP,
      Z: () => GP,
      ab: () => NP,
      bb: () => HP,
      c: () => LP,
      cb: () => WP,
      d: () => aP,
      e: () => pP,
      f: () => jP,
      i: () => gP,
      l: () => OP,
      n: () => vP,
      p: () => rP,
      s: () => qP,
      v: () => yP,
      z: () => xP
    });
    var AP = RP(8653),
      fP = RP(756),
      sP = RP(6212);
    const SP = "/shader-packs",
      GP = `${SP}/publish`;

    function lP(PP) {
      return `${SP}/${encodeURIComponent(PP)}`
    }
    let wP = null;

    function IP(PP) {
      wP = PP
    }

    function gP() {
      return wP
    }

    function jP() {
      wP = null
    }

    function vP(PP) {
      return PP.playerHasRank("developer") || PP.playerHasRank("admin")
    }
    const yP = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      zP = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function pP(PP, JP) {
      return PP.withFeatures.includes(JP) ? "with" : PP.withoutFeatures.includes(JP) ? "without" : null
    }

    function xP(PP) {
      return null === PP ? "with" : "with" === PP ? "without" : null
    }

    function LP(PP) {
      return "with" === PP ? "only" : null === PP ? "include" : void 0
    }

    function HP(PP, JP) {
      const RP = pP(PP, JP),
        AP = PP => PP.filter((PP => PP !== JP));
      return {
        withFeatures: null === RP ? [...PP.withFeatures, JP] : AP(PP.withFeatures),
        withoutFeatures: "with" === RP ? [...PP.withoutFeatures, JP] : AP(PP.withoutFeatures)
      }
    }
    const ZP = "section",
      nP = "sort",
      DP = "filters",
      TP = "q",
      hP = "banned",
      aP = "popular",
      YP = "strict";

    function iP(PP) {
      var JP, RP, fP;
      const SP = PP.get(ZP),
        GP = (null !== (JP = PP.get(DP)) && void 0 !== JP ? JP : YP).split(","),
        lP = PP.get(hP);
      return {
        section: "favourites" === SP || "mine" === SP ? SP : "explore",
        sort: null !== (RP = AP.B.find((JP => JP === PP.get(nP)))) && void 0 !== RP ? RP : aP,
        withFeatures: yP.filter((PP => GP.includes(PP) && !GP.includes(`-${PP}`))),
        withoutFeatures: yP.filter((PP => GP.includes(`-${PP}`))),
        searchQuery: (null === (fP = PP.get(TP)) || void 0 === fP ? void 0 : fP.slice(0, AP.R)) || null,
        pageNumber: (0, sP.h)(PP.get(sP.e)),
        banned: "only" === lP ? "with" : "include" === lP ? null : "without"
      }
    }

    function WP(PP, JP) {
      var RP;
      const AP = XP(JP);
      (0, sP.i)(PP, ZP, "explore" === JP.section ? null : JP.section), (0, sP.i)(PP, nP, JP.sort === aP ? null : JP.sort), (0, sP.i)(PP, DP, AP === YP ? null : AP), (0, sP.i)(PP, TP, JP.searchQuery), (0, sP.i)(PP, hP, null !== (RP = LP(JP.banned)) && void 0 !== RP ? RP : null), (0, sP.m)(PP, JP.pageNumber)
    }

    function mP(PP) {
      const JP = new URLSearchParams;
      return WP(JP, {
        section: "explore",
        sort: aP,
        withFeatures: "strict" === PP ? [PP] : [PP, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${SP}?${JP.toString()}`
    }

    function OP(PP) {
      return XP(PP) === YP
    }

    function rP(PP) {
      return null !== PP.searchQuery || "with" === PP.banned || XP(PP) !== YP
    }

    function XP(PP) {
      return yP.flatMap((JP => {
        const RP = pP(PP, JP);
        return "with" === RP ? [JP] : "without" === RP ? [`-${JP}`] : []
      })).join(",")
    }
    const oP = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      NP = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function cP(PP) {
      return Math.round(100 * Math.max(0, 1 - 1 / PP))
    }

    function FP(PP, JP, RP, fP) {
      const sP = [];
      PP.isBanned && sP.push({
        tone: "warning",
        text: fP("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: SP
      } = PP;
      if (null === PP.brokenError || SP && !SP.error || sP.push({
          tone: "warning",
          text: fP("shaderPackListing:ownerBroken"),
          detail: PP.brokenError
        }), null !== SP && void 0 !== SP && SP.error) sP.push({
        tone: "warning",
        text: fP(JP ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, AP.k)(SP.error) ? null : SP.error
      });
      else if (SP) {
        const PP = null === SP.renderNotBefore ? 0 : SP.renderNotBefore - RP,
          AP = String(Math.ceil(PP / 6e4)),
          GP = fP(JP ? PP > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : PP > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: AP
          });
        sP.push({
          tone: "info",
          text: GP,
          detail: null
        })
      }
      return PP.listed || sP.push({
        tone: "info",
        text: fP("shaderPackListing:ownerUnlisted"),
        detail: null
      }), sP
    }

    function kP(PP) {
      return Math.max(1, Math.round(PP / 1024))
    }

    function qP(PP, JP, RP) {
      return PP instanceof fP.d && PP.errorMessageForUser ? PP.errorMessageForUser : JP(RP)
    }
  },
  8666: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(71),
      fP = RP(36);

    function sP(PP, JP) {
      var RP;
      const [sP, SP] = (0, AP.useState)(null !== (RP = fP.h.getItem(PP)) && void 0 !== RP ? RP : JP);
      return [sP, JP => {
        fP.h.setItem(PP, JP), SP(JP)
      }]
    }
  },
  8653: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => sP,
      E: () => GP,
      H: () => SP,
      K: () => AP,
      N: () => jP,
      R: () => IP,
      U: () => nP,
      Y: () => gP,
      _: () => wP,
      b: () => zP,
      d: () => xP,
      f: () => pP,
      h: () => vP,
      k: () => ZP,
      o: () => yP,
      p: () => TP,
      t: () => lP,
      v: () => fP,
      x: () => DP
    });
    const AP = ["forest", "desert", "water", "night", "cave"];
    const fP = {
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
      sP = ["popular", "updated", "newest"],
      SP = 3,
      GP = 32,
      lP = 300;

    function wP(PP, JP) {
      return PP.slice(0, JP).replace(/[\uD800-\uDBFF]$/, "")
    }
    const IP = 64,
      gP = 512,
      jP = 18e5;

    function vP(PP) {
      const JP = PP,
        RP = null === JP || void 0 === JP ? void 0 : JP.files;
      return "number" === typeof(null === JP || void 0 === JP ? void 0 : JP.apiVersion) && "string" === typeof JP.name && (null === JP.author || "string" === typeof JP.author) && (void 0 === JP.keepCircleShadows || "boolean" === typeof JP.keepCircleShadows) && "object" === typeof RP && null !== RP && Object.values(RP).every((PP => "string" === typeof PP))
    }

    function yP(PP, JP) {
      return {
        apiVersion: JP.apiVersion,
        name: PP.name,
        author: PP.ownerName,
        description: PP.description || null,
        keepCircleShadows: !0 === JP.keepCircleShadows
      }
    }
    const zP = "Bloxdhub",
      pP = "https://bloxdhub.com/shaders";

    function xP(PP) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
    }
    const LP = "Screenshot generation failed.",
      HP = "Its screenshots couldn't be generated:";

    function ZP(PP) {
      var JP;
      return PP === LP || null !== (JP = null === PP || void 0 === PP ? void 0 : PP.startsWith(HP)) && void 0 !== JP && JP
    }

    function nP(PP, JP) {
      return `shaderPacks/${PP}/${JP}.json`
    }

    function DP(PP, JP, RP, AP) {
      return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
    }

    function TP(PP, JP, RP, AP) {
      return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);