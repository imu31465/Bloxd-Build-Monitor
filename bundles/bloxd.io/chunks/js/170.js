export const id = 170;
export const ids = [170];
export const modules = {
  9123: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => VO,
      h: () => tO,
      j: () => hO,
      k: () => gO
    });
    var kO = EO(58),
      LO = EO(9106),
      zO = EO(1812),
      nO = EO(9098),
      dO = EO(9128),
      BO = EO(1284);
    const HO = "shaderPackListingView",
      QO = "shaderPackListingFilterOpen";

    function hO() {
      var OO;
      const [yO, EO] = (0, dO.c)(HO, LO.L[0]);
      return [null !== (OO = LO.L.find((OO => OO === yO))) && void 0 !== OO ? OO : LO.L[0], EO]
    }

    function VO() {
      (0, kO.useEffect)((() => () => {
        window.location.pathname.startsWith(nO.V) || (0, nO.l)()
      }), [])
    }

    function tO() {
      return (0, dO.c)(QO, !1)
    }

    function gO() {
      const {
        userContext: OO,
        isUserContextUpdating: yO
      } = (0, BO.d)(), [EO, LO] = (0, kO.useState)(null), nO = (0, kO.useRef)(new Set);

      function dO(OO, yO) {
        LO((EO => {
          const kO = new Set(EO);
          return yO ? kO.add(OO) : kO.delete(OO), kO
        }))
      }
      return (0, kO.useEffect)((() => {
        if (yO) return;
        let EO = !1;
        return zO.d.getFavouriteShaderPacks(OO).then((OO => {
          EO || LO(new Set(OO))
        })).catch((OO => {
          console.error("Failed to get favourite shader packs", OO), EO || LO(new Set)
        })), () => {
          EO = !0
        }
      }), [OO, yO]), {
        isFavourite: OO => null === EO ? null : EO.has(OO),
        toggle: function(yO) {
          if (null === EO || nO.current.has(yO)) return;
          nO.current.add(yO);
          const kO = !EO.has(yO);
          dO(yO, kO), (kO ? zO.d.favouriteShaderPack(OO, yO) : zO.d.unfavouriteShaderPack(OO, yO)).catch((OO => {
            console.error("Failed to change a favourite shader pack", OO), dO(yO, !kO)
          })).finally((() => {
            nO.current.delete(yO)
          }))
        }
      }
    }
  },
  9098: (OO, yO, EO) => {
    EO.d(yO, {
      $: () => dO,
      D: () => gO,
      F: () => DO,
      G: () => JO,
      H: () => QO,
      J: () => mO,
      K: () => wO,
      N: () => qO,
      R: () => TO,
      V: () => nO,
      Y: () => uO,
      _: () => BO,
      d: () => UO,
      db: () => iO,
      fb: () => lO,
      g: () => ZO,
      i: () => bO,
      jb: () => RO,
      l: () => VO,
      n: () => hO,
      nb: () => pO,
      r: () => jO,
      s: () => tO,
      v: () => sO,
      z: () => xO
    });
    var kO = EO(9106),
      LO = EO(685),
      zO = EO(6539);
    const nO = "/shader-packs",
      dO = `${nO}/publish`;

    function BO(OO) {
      return `${nO}/${encodeURIComponent(OO)}`
    }
    let HO = null;

    function QO(OO) {
      HO = OO
    }

    function hO() {
      return HO
    }

    function VO() {
      HO = null
    }

    function tO(OO) {
      return OO.playerHasRank("developer") || OO.playerHasRank("admin")
    }
    const gO = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      wO = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function bO(OO, yO) {
      return OO.withFeatures.includes(yO) ? "with" : OO.withoutFeatures.includes(yO) ? "without" : null
    }

    function DO(OO) {
      return null === OO ? "with" : "with" === OO ? "without" : null
    }

    function UO(OO) {
      return "with" === OO ? "only" : null === OO ? "include" : void 0
    }

    function RO(OO, yO) {
      const EO = bO(OO, yO),
        kO = OO => OO.filter((OO => OO !== yO));
      return {
        withFeatures: null === EO ? [...OO.withFeatures, yO] : kO(OO.withFeatures),
        withoutFeatures: "with" === EO ? [...OO.withoutFeatures, yO] : kO(OO.withoutFeatures)
      }
    }
    const KO = "section",
      cO = "sort",
      FO = "filters",
      fO = "q",
      GO = "banned",
      ZO = "popular",
      vO = "strict";

    function JO(OO) {
      var yO, EO, LO;
      const nO = OO.get(KO),
        dO = (null !== (yO = OO.get(FO)) && void 0 !== yO ? yO : vO).split(","),
        BO = OO.get(GO);
      return {
        section: "favourites" === nO || "mine" === nO ? nO : "explore",
        sort: null !== (EO = kO.E.find((yO => yO === OO.get(cO)))) && void 0 !== EO ? EO : ZO,
        withFeatures: gO.filter((OO => dO.includes(OO) && !dO.includes(`-${OO}`))),
        withoutFeatures: gO.filter((OO => dO.includes(`-${OO}`))),
        searchQuery: (null === (LO = OO.get(fO)) || void 0 === LO ? void 0 : LO.slice(0, kO.O)) || null,
        pageNumber: (0, zO.g)(OO.get(zO.e)),
        banned: "only" === BO ? "with" : "include" === BO ? null : "without"
      }
    }

    function pO(OO, yO) {
      var EO;
      const kO = oO(yO);
      (0, zO.h)(OO, KO, "explore" === yO.section ? null : yO.section), (0, zO.h)(OO, cO, yO.sort === ZO ? null : yO.sort), (0, zO.h)(OO, FO, kO === vO ? null : kO), (0, zO.h)(OO, fO, yO.searchQuery), (0, zO.h)(OO, GO, null !== (EO = UO(yO.banned)) && void 0 !== EO ? EO : null), (0, zO.k)(OO, yO.pageNumber)
    }

    function mO(OO) {
      const yO = new URLSearchParams;
      return pO(yO, {
        section: "explore",
        sort: ZO,
        withFeatures: "strict" === OO ? [OO] : [OO, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${nO}?${yO.toString()}`
    }

    function jO(OO) {
      return oO(OO) === vO
    }

    function sO(OO) {
      return null !== OO.searchQuery || "with" === OO.banned || oO(OO) !== vO
    }

    function oO(OO) {
      return gO.flatMap((yO => {
        const EO = bO(OO, yO);
        return "with" === EO ? [yO] : "without" === EO ? [`-${yO}`] : []
      })).join(",")
    }
    const iO = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      lO = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function TO(OO) {
      return Math.round(100 * Math.max(0, 1 - 1 / OO))
    }

    function uO(OO, yO, EO, LO) {
      const zO = [];
      OO.isBanned && zO.push({
        tone: "warning",
        text: LO("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: nO
      } = OO;
      if (null === OO.brokenError || nO && !nO.error || zO.push({
          tone: "warning",
          text: LO("shaderPackListing:ownerBroken"),
          detail: OO.brokenError
        }), null !== nO && void 0 !== nO && nO.error) zO.push({
        tone: "warning",
        text: LO(yO ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, kO.o)(nO.error) ? null : nO.error
      });
      else if (nO) {
        const OO = null === nO.renderNotBefore ? 0 : nO.renderNotBefore - EO,
          kO = String(Math.ceil(OO / 6e4)),
          dO = LO(yO ? OO > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : OO > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: kO
          });
        zO.push({
          tone: "info",
          text: dO,
          detail: null
        })
      }
      return OO.listed || zO.push({
        tone: "info",
        text: LO("shaderPackListing:ownerUnlisted"),
        detail: null
      }), zO
    }

    function qO(OO) {
      return Math.max(1, Math.round(OO / 1024))
    }

    function xO(OO, yO, EO) {
      return OO instanceof LO.b && OO.errorMessageForUser ? OO.errorMessageForUser : yO(EO)
    }
  },
  9128: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(58),
      LO = EO(32);

    function zO(OO, yO) {
      var EO;
      const [zO, nO] = (0, kO.useState)(null !== (EO = LO.i.getItem(OO)) && void 0 !== EO ? EO : yO);
      return [zO, yO => {
        LO.i.setItem(OO, yO), nO(yO)
      }]
    }
  },
  9106: (OO, yO, EO) => {
    EO.d(yO, {
      D: () => FO,
      E: () => zO,
      G: () => dO,
      I: () => nO,
      L: () => kO,
      N: () => VO,
      O: () => QO,
      R: () => cO,
      S: () => hO,
      W: () => HO,
      c: () => wO,
      f: () => DO,
      g: () => bO,
      k: () => tO,
      o: () => KO,
      s: () => gO,
      v: () => fO,
      w: () => BO,
      z: () => LO
    });
    const kO = ["forest", "desert", "water", "night", "cave"];
    const LO = {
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
      zO = ["popular", "updated", "newest"],
      nO = 3,
      dO = 32,
      BO = 300;

    function HO(OO, yO) {
      return OO.slice(0, yO).replace(/[\uD800-\uDBFF]$/, "")
    }
    const QO = 64,
      hO = 512,
      VO = 18e5;

    function tO(OO) {
      const yO = OO,
        EO = null === yO || void 0 === yO ? void 0 : yO.files;
      return "number" === typeof(null === yO || void 0 === yO ? void 0 : yO.apiVersion) && "string" === typeof yO.name && (null === yO.author || "string" === typeof yO.author) && (void 0 === yO.keepCircleShadows || "boolean" === typeof yO.keepCircleShadows) && "object" === typeof EO && null !== EO && Object.values(EO).every((OO => "string" === typeof OO))
    }

    function gO(OO, yO) {
      return {
        apiVersion: yO.apiVersion,
        name: OO.name,
        author: OO.ownerName,
        description: OO.description || null,
        keepCircleShadows: !0 === yO.keepCircleShadows
      }
    }
    const wO = "Bloxdhub",
      bO = "https://bloxdhub.com/shaders";

    function DO(OO) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
    }
    const UO = "Screenshot generation failed.",
      RO = "Its screenshots couldn't be generated:";

    function KO(OO) {
      var yO;
      return OO === UO || null !== (yO = null === OO || void 0 === OO ? void 0 : OO.startsWith(RO)) && void 0 !== yO && yO
    }

    function cO(OO, yO) {
      return `shaderPacks/${OO}/${yO}.json`
    }

    function FO(OO, yO, EO, kO) {
      return null === yO.renderId ? fO(OO, yO.baselineVersion, EO, kO) : `${OO}/${function(OO,yO,EO,kO){return`shaderPacks/${OO}/${yO}/${EO}-${kO}.webp`}(yO.packId,yO.renderId,EO,kO)}`
    }

    function fO(OO, yO, EO, kO) {
      return `${OO}/${function(OO,yO,EO){return`shaderPacks/baseline/${OO}/${yO}-${EO}.webp`}(yO,EO,kO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);