export const id = 151;
export const ids = [151];
export const modules = {
  8384: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      i: () => QF,
      k: () => GF,
      l: () => YF
    });
    var KF = IF(83),
      sF = IF(8377),
      AF = IF(1756),
      uF = IF(8373),
      iF = IF(8393),
      bF = IF(1316);
    const oF = "shaderPackListingView",
      rF = "shaderPackListingFilterOpen";

    function GF() {
      var FF;
      const [cF, IF] = (0, iF.c)(oF, sF.L[0]);
      return [null !== (FF = sF.L.find((FF => FF === cF))) && void 0 !== FF ? FF : sF.L[0], IF]
    }

    function kF() {
      (0, KF.useEffect)((() => () => {
        window.location.pathname.startsWith(uF.P) || (0, uF.j)()
      }), [])
    }

    function QF() {
      return (0, iF.c)(rF, !1)
    }

    function YF() {
      const {
        userContext: FF,
        isUserContextUpdating: cF
      } = (0, bF.e)(), [IF, sF] = (0, KF.useState)(null), uF = (0, KF.useRef)(new Set);

      function iF(FF, cF) {
        sF((IF => {
          const KF = new Set(IF);
          return cF ? KF.add(FF) : KF.delete(FF), KF
        }))
      }
      return (0, KF.useEffect)((() => {
        if (cF) return;
        let IF = !1;
        return AF.d.getFavouriteShaderPacks(FF).then((FF => {
          IF || sF(new Set(FF))
        })).catch((FF => {
          console.error("Failed to get favourite shader packs", FF), IF || sF(new Set)
        })), () => {
          IF = !0
        }
      }), [FF, cF]), {
        isFavourite: FF => null === IF ? null : IF.has(FF),
        toggle: function(cF) {
          if (null === IF || uF.current.has(cF)) return;
          uF.current.add(cF);
          const KF = !IF.has(cF);
          iF(cF, KF), (KF ? AF.d.favouriteShaderPack(FF, cF) : AF.d.unfavouriteShaderPack(FF, cF)).catch((FF => {
            console.error("Failed to change a favourite shader pack", FF), iF(cF, !KF)
          })).finally((() => {
            uF.current.delete(cF)
          }))
        }
      }
    }
  },
  8373: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => JF,
      D: () => LF,
      E: () => rF,
      G: () => xF,
      H: () => zF,
      K: () => lF,
      M: () => XF,
      P: () => uF,
      R: () => yF,
      S: () => bF,
      W: () => iF,
      X: () => TF,
      Y: () => dF,
      ab: () => VF,
      d: () => SF,
      db: () => CF,
      f: () => eF,
      i: () => BF,
      j: () => kF,
      l: () => GF,
      o: () => aF,
      r: () => QF,
      s: () => qF,
      v: () => HF,
      y: () => YF
    });
    var KF = IF(8377),
      sF = IF(727),
      AF = IF(5886);
    const uF = "/shader-packs",
      iF = `${uF}/publish`;

    function bF(FF) {
      return `${uF}/${encodeURIComponent(FF)}`
    }
    let oF = null;

    function rF(FF) {
      oF = FF
    }

    function GF() {
      return oF
    }

    function kF() {
      oF = null
    }

    function QF(FF) {
      return FF.playerHasRank("developer") || FF.playerHasRank("admin")
    }
    const YF = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      zF = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function BF(FF, cF) {
      return FF.withFeatures.includes(cF) ? "with" : FF.withoutFeatures.includes(cF) ? "without" : null
    }

    function JF(FF) {
      return null === FF ? "with" : "with" === FF ? "without" : null
    }

    function SF(FF) {
      return "with" === FF ? "only" : null === FF ? "include" : void 0
    }

    function VF(FF, cF) {
      const IF = BF(FF, cF),
        KF = FF => FF.filter((FF => FF !== cF));
      return {
        withFeatures: null === IF ? [...FF.withFeatures, cF] : KF(FF.withFeatures),
        withoutFeatures: "with" === IF ? [...FF.withoutFeatures, cF] : KF(FF.withoutFeatures)
      }
    }
    const tF = "section",
      RF = "sort",
      pF = "filters",
      fF = "q",
      MF = "banned",
      eF = "popular",
      DF = "strict";

    function LF(FF) {
      var cF, IF, sF;
      const uF = FF.get(tF),
        iF = (null !== (cF = FF.get(pF)) && void 0 !== cF ? cF : DF).split(","),
        bF = FF.get(MF);
      return {
        section: "favourites" === uF || "mine" === uF ? uF : "explore",
        sort: null !== (IF = KF.B.find((cF => cF === FF.get(RF)))) && void 0 !== IF ? IF : eF,
        withFeatures: YF.filter((FF => iF.includes(FF) && !iF.includes(`-${FF}`))),
        withoutFeatures: YF.filter((FF => iF.includes(`-${FF}`))),
        searchQuery: (null === (sF = FF.get(fF)) || void 0 === sF ? void 0 : sF.slice(0, KF.Q)) || null,
        pageNumber: (0, AF.f)(FF.get(AF.e)),
        banned: "only" === bF ? "with" : "include" === bF ? null : "without"
      }
    }

    function CF(FF, cF) {
      var IF;
      const KF = PF(cF);
      (0, AF.j)(FF, tF, "explore" === cF.section ? null : cF.section), (0, AF.j)(FF, RF, cF.sort === eF ? null : cF.sort), (0, AF.j)(FF, pF, KF === DF ? null : KF), (0, AF.j)(FF, fF, cF.searchQuery), (0, AF.j)(FF, MF, null !== (IF = SF(cF.banned)) && void 0 !== IF ? IF : null), (0, AF.l)(FF, cF.pageNumber)
    }

    function xF(FF) {
      const cF = new URLSearchParams;
      return CF(cF, {
        section: "explore",
        sort: eF,
        withFeatures: "strict" === FF ? [FF] : [FF, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${uF}?${cF.toString()}`
    }

    function aF(FF) {
      return PF(FF) === DF
    }

    function qF(FF) {
      return null !== FF.searchQuery || "with" === FF.banned || PF(FF) !== DF
    }

    function PF(FF) {
      return YF.flatMap((cF => {
        const IF = BF(FF, cF);
        return "with" === IF ? [cF] : "without" === IF ? [`-${cF}`] : []
      })).join(",")
    }
    const TF = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      dF = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function XF(FF) {
      return Math.round(100 * Math.max(0, 1 - 1 / FF))
    }

    function yF(FF, cF, IF, sF) {
      const AF = [];
      FF.isBanned && AF.push({
        tone: "warning",
        text: sF("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: uF
      } = FF;
      if (null === FF.brokenError || uF && !uF.error || AF.push({
          tone: "warning",
          text: sF("shaderPackListing:ownerBroken"),
          detail: FF.brokenError
        }), null !== uF && void 0 !== uF && uF.error) AF.push({
        tone: "warning",
        text: sF(cF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, KF.o)(uF.error) ? null : uF.error
      });
      else if (uF) {
        const FF = null === uF.renderNotBefore ? 0 : uF.renderNotBefore - IF,
          KF = String(Math.ceil(FF / 6e4)),
          iF = sF(cF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: KF
          });
        AF.push({
          tone: "info",
          text: iF,
          detail: null
        })
      }
      return FF.listed || AF.push({
        tone: "info",
        text: sF("shaderPackListing:ownerUnlisted"),
        detail: null
      }), AF
    }

    function lF(FF) {
      return Math.max(1, Math.round(FF / 1024))
    }

    function HF(FF, cF, IF) {
      return FF instanceof sF.d && FF.errorMessageForUser ? FF.errorMessageForUser : cF(IF)
    }
  },
  8393: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(83),
      sF = IF(49);

    function AF(FF, cF) {
      var IF;
      const [AF, uF] = (0, KF.useState)(null !== (IF = sF.g.getItem(FF)) && void 0 !== IF ? IF : cF);
      return [AF, cF => {
        sF.g.setItem(FF, cF), uF(cF)
      }]
    }
  },
  8377: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => AF,
      F: () => iF,
      I: () => uF,
      L: () => KF,
      P: () => kF,
      Q: () => rF,
      S: () => RF,
      V: () => GF,
      Z: () => oF,
      d: () => zF,
      h: () => JF,
      j: () => BF,
      l: () => QF,
      o: () => tF,
      p: () => YF,
      q: () => fF,
      t: () => bF,
      w: () => sF,
      z: () => pF
    });
    const KF = ["forest", "desert", "water", "night", "cave"];
    const sF = {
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
      AF = ["popular", "updated", "newest"],
      uF = 3,
      iF = 32,
      bF = 300;

    function oF(FF, cF) {
      return FF.slice(0, cF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const rF = 64,
      GF = 512,
      kF = 18e5;

    function QF(FF) {
      const cF = FF,
        IF = null === cF || void 0 === cF ? void 0 : cF.files;
      return "number" === typeof(null === cF || void 0 === cF ? void 0 : cF.apiVersion) && "string" === typeof cF.name && (null === cF.author || "string" === typeof cF.author) && (void 0 === cF.keepCircleShadows || "boolean" === typeof cF.keepCircleShadows) && "object" === typeof IF && null !== IF && Object.values(IF).every((FF => "string" === typeof FF))
    }

    function YF(FF, cF) {
      return {
        apiVersion: cF.apiVersion,
        name: FF.name,
        author: FF.ownerName,
        description: FF.description || null,
        keepCircleShadows: !0 === cF.keepCircleShadows
      }
    }
    const zF = "Bloxdhub",
      BF = "https://bloxdhub.com/shaders";

    function JF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const SF = "Screenshot generation failed.",
      VF = "Its screenshots couldn't be generated:";

    function tF(FF) {
      var cF;
      return FF === SF || null !== (cF = null === FF || void 0 === FF ? void 0 : FF.startsWith(VF)) && void 0 !== cF && cF
    }

    function RF(FF, cF) {
      return `shaderPacks/${FF}/${cF}.json`
    }

    function pF(FF, cF, IF, KF) {
      return null === cF.renderId ? fF(FF, cF.baselineVersion, IF, KF) : `${FF}/${function(FF,cF,IF,KF){return`shaderPacks/${FF}/${cF}/${IF}-${KF}.webp`}(cF.packId,cF.renderId,IF,KF)}`
    }

    function fF(FF, cF, IF, KF) {
      return `${FF}/${function(FF,cF,IF){return`shaderPacks/baseline/${FF}/${cF}-${IF}.webp`}(cF,IF,KF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);