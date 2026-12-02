export const id = 147;
export const ids = [147];
export const modules = {
  8055: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1338),
      IV = PV(1452);

    function SV(VV) {
      let {
        item: XV,
        className: PV
      } = VV;
      const {
        t: tV
      } = (0, fV.F)();
      return null === XV.renderId || XV.previewsOutdated ? (0, IV.jsx)("div", {
        className: pV()("ShaderPackPreviewsNotice", PV),
        children: (0, IV.jsx)("span", {
          children: tV(null === XV.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8064: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(8046),
      IV = PV(1338),
      SV = PV(8043),
      gV = PV(1452);

    function jV(VV) {
      let {
        selected: XV,
        onSelect: PV,
        imageUrl: tV
      } = VV;
      const {
        t: jV
      } = (0, IV.F)();
      return (0, gV.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: fV.F.map((VV => {
          const fV = tV(VV);
          return (0, gV.jsxs)("button", {
            type: "button",
            "aria-pressed": VV === XV,
            className: pV()("ShaderPackViewOption", {
              Selected: VV === XV
            }),
            onClick: () => {
              PV(VV)
            },
            children: [null !== fV && (0, gV.jsx)("img", {
              src: fV,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, gV.jsx)("span", {
              className: "SmallTextBold",
              children: jV(SV.db[VV])
            })]
          }, VV)
        }))
      })
    }
  },
  8060: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV,
      g: () => kV,
      j: () => cV,
      m: () => LV
    });
    var tV = PV(70),
      pV = PV(8046),
      fV = PV(1786),
      IV = PV(8043),
      SV = PV(8062),
      gV = PV(1270);
    const jV = "shaderPackListingView",
      ZV = "shaderPackListingFilterOpen";

    function cV() {
      var VV;
      const [XV, PV] = (0, SV.d)(jV, pV.F[0]);
      return [null !== (VV = pV.F.find((VV => VV === XV))) && void 0 !== VV ? VV : pV.F[0], PV]
    }

    function bV() {
      (0, tV.useEffect)((() => () => {
        window.location.pathname.startsWith(IV.R) || (0, IV.h)()
      }), [])
    }

    function kV() {
      return (0, SV.d)(ZV, !1)
    }

    function LV() {
      const {
        userContext: VV,
        isUserContextUpdating: XV
      } = (0, gV.d)(), [PV, pV] = (0, tV.useState)(null), IV = (0, tV.useRef)(new Set);

      function SV(VV, XV) {
        pV((PV => {
          const tV = new Set(PV);
          return XV ? tV.add(VV) : tV.delete(VV), tV
        }))
      }
      return (0, tV.useEffect)((() => {
        if (XV) return;
        let PV = !1;
        return fV.e.getFavouriteShaderPacks(VV).then((VV => {
          PV || pV(new Set(VV))
        })).catch((VV => {
          console.error("Failed to get favourite shader packs", VV), PV || pV(new Set)
        })), () => {
          PV = !0
        }
      }), [VV, XV]), {
        isFavourite: VV => null === PV ? null : PV.has(VV),
        toggle: function(XV) {
          if (null === PV || IV.current.has(XV)) return;
          IV.current.add(XV);
          const tV = !PV.has(XV);
          SV(XV, tV), (tV ? fV.e.favouriteShaderPack(VV, XV) : fV.e.unfavouriteShaderPack(VV, XV)).catch((VV => {
            console.error("Failed to change a favourite shader pack", VV), SV(XV, !tV)
          })).finally((() => {
            IV.current.delete(XV)
          }))
        }
      }
    }
  },
  8043: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => nV,
      D: () => KV,
      E: () => ZV,
      F: () => WV,
      I: () => TV,
      L: () => BV,
      P: () => vV,
      R: () => IV,
      S: () => DV,
      W: () => gV,
      Y: () => SV,
      ab: () => zV,
      db: () => uV,
      e: () => eV,
      f: () => OV,
      fb: () => sV,
      g: () => wV,
      h: () => bV,
      jb: () => rV,
      l: () => cV,
      n: () => dV,
      q: () => kV,
      t: () => aV,
      v: () => QV,
      y: () => LV
    });
    var tV = PV(8046),
      pV = PV(185),
      fV = PV(5878);
    const IV = "/shader-packs",
      SV = `${IV}/publish`;

    function gV(VV) {
      return `${IV}/${encodeURIComponent(VV)}`
    }
    let jV = null;

    function ZV(VV) {
      jV = VV
    }

    function cV() {
      return jV
    }

    function bV() {
      jV = null
    }

    function kV(VV) {
      return VV.playerHasRank("developer") || VV.playerHasRank("admin")
    }
    const LV = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      TV = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function wV(VV, XV) {
      return VV.withFeatures.includes(XV) ? "with" : VV.withoutFeatures.includes(XV) ? "without" : null
    }

    function nV(VV) {
      return null === VV ? "with" : "with" === VV ? "without" : null
    }

    function eV(VV) {
      return "with" === VV ? "only" : null === VV ? "include" : void 0
    }

    function sV(VV, XV) {
      const PV = wV(VV, XV),
        tV = VV => VV.filter((VV => VV !== XV));
      return {
        withFeatures: null === PV ? [...VV.withFeatures, XV] : tV(VV.withFeatures),
        withoutFeatures: "with" === PV ? [...VV.withoutFeatures, XV] : tV(VV.withoutFeatures)
      }
    }
    const YV = "section",
      UV = "sort",
      CV = "filters",
      lV = "q",
      EV = "banned",
      OV = "popular",
      FV = "strict";

    function KV(VV) {
      var XV, PV, pV;
      const IV = VV.get(YV),
        SV = (null !== (XV = VV.get(CV)) && void 0 !== XV ? XV : FV).split(","),
        gV = VV.get(EV);
      return {
        section: "favourites" === IV || "mine" === IV ? IV : "explore",
        sort: null !== (PV = tV.B.find((XV => XV === VV.get(UV)))) && void 0 !== PV ? PV : OV,
        withFeatures: LV.filter((VV => SV.includes(VV) && !SV.includes(`-${VV}`))),
        withoutFeatures: LV.filter((VV => SV.includes(`-${VV}`))),
        searchQuery: (null === (pV = VV.get(lV)) || void 0 === pV ? void 0 : pV.slice(0, tV.N)) || null,
        pageNumber: (0, fV.d)(VV.get(fV.b)),
        banned: "only" === gV ? "with" : "include" === gV ? null : "without"
      }
    }

    function rV(VV, XV) {
      var PV;
      const tV = iV(XV);
      (0, fV.f)(VV, YV, "explore" === XV.section ? null : XV.section), (0, fV.f)(VV, UV, XV.sort === OV ? null : XV.sort), (0, fV.f)(VV, CV, tV === FV ? null : tV), (0, fV.f)(VV, lV, XV.searchQuery), (0, fV.f)(VV, EV, null !== (PV = eV(XV.banned)) && void 0 !== PV ? PV : null), (0, fV.g)(VV, XV.pageNumber)
    }

    function WV(VV) {
      const XV = new URLSearchParams;
      return rV(XV, {
        section: "explore",
        sort: OV,
        withFeatures: "strict" === VV ? [VV] : [VV, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${IV}?${XV.toString()}`
    }

    function dV(VV) {
      return iV(VV) === FV
    }

    function aV(VV) {
      return null !== VV.searchQuery || "with" === VV.banned || iV(VV) !== FV
    }

    function iV(VV) {
      return LV.flatMap((XV => {
        const PV = wV(VV, XV);
        return "with" === PV ? [XV] : "without" === PV ? [`-${XV}`] : []
      })).join(",")
    }
    const zV = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      uV = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function vV(VV) {
      return Math.round(100 * Math.max(0, 1 - 1 / VV))
    }

    function DV(VV, XV, PV, pV) {
      const fV = [];
      VV.isBanned && fV.push({
        tone: "warning",
        text: pV("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: IV
      } = VV;
      if (null === VV.brokenError || IV && !IV.error || fV.push({
          tone: "warning",
          text: pV("shaderPackListing:ownerBroken"),
          detail: VV.brokenError
        }), null !== IV && void 0 !== IV && IV.error) fV.push({
        tone: "warning",
        text: pV(XV ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, tV.m)(IV.error) ? null : IV.error
      });
      else if (IV) {
        const VV = null === IV.renderNotBefore ? 0 : IV.renderNotBefore - PV,
          tV = String(Math.ceil(VV / 6e4)),
          SV = pV(XV ? VV > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : VV > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: tV
          });
        fV.push({
          tone: "info",
          text: SV,
          detail: null
        })
      }
      return VV.listed || fV.push({
        tone: "info",
        text: pV("shaderPackListing:ownerUnlisted"),
        detail: null
      }), fV
    }

    function BV(VV) {
      return Math.max(1, Math.round(VV / 1024))
    }

    function QV(VV, XV, PV) {
      return VV instanceof pV.e && VV.errorMessageForUser ? VV.errorMessageForUser : XV(PV)
    }
  },
  8062: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(70),
      pV = PV(42);

    function fV(VV, XV) {
      var PV;
      const [fV, IV] = (0, tV.useState)(null !== (PV = pV.l.getItem(VV)) && void 0 !== PV ? PV : XV);
      return [fV, XV => {
        pV.l.setItem(VV, XV), IV(XV)
      }]
    }
  },
  8046: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => fV,
      C: () => SV,
      E: () => IV,
      F: () => tV,
      J: () => bV,
      N: () => ZV,
      R: () => YV,
      U: () => cV,
      Y: () => jV,
      b: () => LV,
      f: () => wV,
      h: () => TV,
      i: () => kV,
      m: () => sV,
      o: () => CV,
      q: () => gV,
      u: () => pV,
      x: () => UV
    });
    const tV = ["forest", "desert", "water", "night", "cave"];
    const pV = {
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
      fV = ["popular", "updated", "newest"],
      IV = 3,
      SV = 32,
      gV = 300;

    function jV(VV, XV) {
      return VV.slice(0, XV).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ZV = 64,
      cV = 512,
      bV = 18e5;

    function kV(VV) {
      const XV = VV,
        PV = null === XV || void 0 === XV ? void 0 : XV.files;
      return "number" === typeof(null === XV || void 0 === XV ? void 0 : XV.apiVersion) && "string" === typeof XV.name && (null === XV.author || "string" === typeof XV.author) && (void 0 === XV.keepCircleShadows || "boolean" === typeof XV.keepCircleShadows) && "object" === typeof PV && null !== PV && Object.values(PV).every((VV => "string" === typeof VV))
    }
    const LV = "Bloxdhub",
      TV = "https://bloxdhub.com/shaders";

    function wV(VV) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
    }
    const nV = "Screenshot generation failed.",
      eV = "Its screenshots couldn't be generated:";

    function sV(VV) {
      var XV;
      return VV === nV || null !== (XV = null === VV || void 0 === VV ? void 0 : VV.startsWith(eV)) && void 0 !== XV && XV
    }

    function YV(VV, XV) {
      return `shaderPacks/${VV}/${XV}.json`
    }

    function UV(VV, XV, PV, tV) {
      return null === XV.renderId ? CV(VV, XV.baselineVersion, PV, tV) : `${VV}/${function(VV,XV,PV,tV){return`shaderPacks/${VV}/${XV}/${PV}-${tV}.webp`}(XV.packId,XV.renderId,PV,tV)}`
    }

    function CV(VV, XV, PV, tV) {
      return `${VV}/${function(VV,XV,PV){return`shaderPacks/baseline/${VV}/${XV}-${PV}.webp`}(XV,PV,tV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);