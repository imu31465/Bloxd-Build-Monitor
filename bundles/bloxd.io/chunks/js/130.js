export const id = 130;
export const ids = [130, 716];
export const modules = {
  5976: (JJ, ZJ, cJ) => {
    var eJ = cJ(5980);

    function sJ() {}

    function nJ() {}
    nJ.resetWarningCache = sJ, JJ.exports = function() {
      function JJ(JJ, ZJ, cJ, sJ, nJ, WJ) {
        if (WJ !== eJ) {
          var PJ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw PJ.name = "Invariant Violation", PJ
        }
      }

      function ZJ() {
        return JJ
      }
      JJ.isRequired = JJ;
      var cJ = {
        array: JJ,
        bigint: JJ,
        bool: JJ,
        func: JJ,
        number: JJ,
        object: JJ,
        string: JJ,
        symbol: JJ,
        any: JJ,
        arrayOf: ZJ,
        element: JJ,
        elementType: JJ,
        instanceOf: ZJ,
        node: JJ,
        objectOf: ZJ,
        oneOf: ZJ,
        oneOfType: ZJ,
        shape: ZJ,
        exact: ZJ,
        checkPropTypes: nJ,
        resetWarningCache: sJ
      };
      return cJ.PropTypes = cJ, cJ
    }
  },
  5974: (JJ, ZJ, cJ) => {
    JJ.exports = cJ(5976)()
  },
  5980: JJ => {
    JJ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7663: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => iJ
    });
    var eJ = cJ(1610),
      sJ = cJ(1536),
      nJ = cJ(1201),
      WJ = cJ(7668),
      PJ = cJ(7650),
      xJ = cJ(7630),
      FJ = cJ(1317);

    function iJ() {
      const {
        t: JJ
      } = (0, nJ.y)(), ZJ = (0, eJ.useNavigatePreserveSearch)();
      return (0, PJ.b)(), (0, FJ.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, FJ.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, FJ.jsx)(sJ.c, {
            onClick: () => {
              ZJ(xJ.W)
            },
            children: JJ("shaderPackListing:backToPacks")
          })
        }), (0, FJ.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: JJ("shaderPackListing:publishTitle")
        }), (0, FJ.jsx)(WJ.ShaderPackPublishForm, {
          existing: null,
          onPublished: JJ => {
            ZJ((0, xJ.$)(JJ.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7650: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => SJ,
      c: () => RJ,
      e: () => hJ,
      h: () => CJ
    });
    var eJ = cJ(45),
      sJ = cJ(7638),
      nJ = cJ(1591),
      WJ = cJ(7630),
      PJ = cJ(7652),
      xJ = cJ(1138);
    const FJ = "shaderPackListingView",
      iJ = "shaderPackListingFilterOpen";

    function hJ() {
      var JJ;
      const [ZJ, cJ] = (0, PJ.d)(FJ, sJ.D[0]);
      return [null !== (JJ = sJ.D.find((JJ => JJ === ZJ))) && void 0 !== JJ ? JJ : sJ.D[0], cJ]
    }

    function SJ() {
      (0, eJ.useEffect)((() => () => {
        window.location.pathname.startsWith(WJ.W) || (0, WJ.m)()
      }), [])
    }

    function RJ() {
      return (0, PJ.d)(iJ, !1)
    }

    function CJ() {
      const {
        userContext: JJ,
        isUserContextUpdating: ZJ
      } = (0, xJ.b)(), [cJ, sJ] = (0, eJ.useState)(null), WJ = (0, eJ.useRef)(new Set);

      function PJ(JJ, ZJ) {
        sJ((cJ => {
          const eJ = new Set(cJ);
          return ZJ ? eJ.add(JJ) : eJ.delete(JJ), eJ
        }))
      }
      return (0, eJ.useEffect)((() => {
        if (ZJ) return;
        let cJ = !1;
        return nJ.b.getFavouriteShaderPacks(JJ).then((JJ => {
          cJ || sJ(new Set(JJ))
        })).catch((JJ => {
          console.error("Failed to get favourite shader packs", JJ), cJ || sJ(new Set)
        })), () => {
          cJ = !0
        }
      }), [JJ, ZJ]), {
        isFavourite: JJ => null === cJ ? null : cJ.has(JJ),
        toggle: function(ZJ) {
          if (null === cJ || WJ.current.has(ZJ)) return;
          WJ.current.add(ZJ);
          const eJ = !cJ.has(ZJ);
          PJ(ZJ, eJ), (eJ ? nJ.b.favouriteShaderPack(JJ, ZJ) : nJ.b.unfavouriteShaderPack(JJ, ZJ)).catch((JJ => {
            console.error("Failed to change a favourite shader pack", JJ), PJ(ZJ, !eJ)
          })).finally((() => {
            WJ.current.delete(ZJ)
          }))
        }
      }
    }
  },
  7630: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      $: () => xJ,
      A: () => OJ,
      D: () => CJ,
      G: () => pJ,
      K: () => aJ,
      L: () => iJ,
      O: () => zJ,
      P: () => tJ,
      S: () => uJ,
      U: () => MJ,
      W: () => WJ,
      _: () => YJ,
      ab: () => PJ,
      db: () => kJ,
      e: () => qJ,
      f: () => EJ,
      gb: () => dJ,
      i: () => gJ,
      ib: () => jJ,
      m: () => SJ,
      mb: () => vJ,
      n: () => hJ,
      r: () => QJ,
      v: () => RJ,
      w: () => VJ
    });
    var eJ = cJ(7638),
      sJ = cJ(150),
      nJ = cJ(5375);
    const WJ = "/shader-packs",
      PJ = `${WJ}/publish`;

    function xJ(JJ) {
      return `${WJ}/${encodeURIComponent(JJ)}`
    }
    let FJ = null;

    function iJ(JJ) {
      FJ = JJ
    }

    function hJ() {
      return FJ
    }

    function SJ() {
      FJ = null
    }

    function RJ(JJ) {
      return JJ.playerHasRank("developer") || JJ.playerHasRank("admin")
    }
    const CJ = ["terrain", "water", "models", "sunShadows", "strict"],
      tJ = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function gJ(JJ, ZJ) {
      return JJ.withFeatures.includes(ZJ) ? "with" : JJ.withoutFeatures.includes(ZJ) ? "without" : null
    }

    function pJ(JJ) {
      return null === JJ ? "with" : "with" === JJ ? "without" : null
    }

    function qJ(JJ) {
      return "with" === JJ ? "only" : null === JJ ? "include" : void 0
    }

    function jJ(JJ, ZJ) {
      const cJ = gJ(JJ, ZJ),
        eJ = JJ => JJ.filter((JJ => JJ !== ZJ));
      return {
        withFeatures: null === cJ ? [...JJ.withFeatures, ZJ] : eJ(JJ.withFeatures),
        withoutFeatures: "with" === cJ ? [...JJ.withoutFeatures, ZJ] : eJ(JJ.withoutFeatures)
      }
    }
    const IJ = "section",
      wJ = "sort",
      LJ = "filters",
      AJ = "q",
      bJ = "banned",
      EJ = "popular",
      HJ = "strict";

    function aJ(JJ) {
      var ZJ, cJ, sJ;
      const WJ = JJ.get(IJ),
        PJ = (null !== (ZJ = JJ.get(LJ)) && void 0 !== ZJ ? ZJ : HJ).split(","),
        xJ = JJ.get(bJ);
      return {
        section: "favourites" === WJ || "mine" === WJ ? WJ : "explore",
        sort: null !== (cJ = eJ.y.find((ZJ => ZJ === JJ.get(wJ)))) && void 0 !== cJ ? cJ : EJ,
        withFeatures: CJ.filter((JJ => PJ.includes(JJ) && !PJ.includes(`-${JJ}`))),
        withoutFeatures: CJ.filter((JJ => PJ.includes(`-${JJ}`))),
        searchQuery: (null === (sJ = JJ.get(AJ)) || void 0 === sJ ? void 0 : sJ.slice(0, eJ.I)) || null,
        pageNumber: (0, nJ.f)(JJ.get(nJ.d)),
        banned: "only" === xJ ? "with" : "include" === xJ ? null : "without"
      }
    }

    function vJ(JJ, ZJ) {
      var cJ;
      const eJ = GJ(ZJ);
      (0, nJ.g)(JJ, IJ, "explore" === ZJ.section ? null : ZJ.section), (0, nJ.g)(JJ, wJ, ZJ.sort === EJ ? null : ZJ.sort), (0, nJ.g)(JJ, LJ, eJ === HJ ? null : eJ), (0, nJ.g)(JJ, AJ, ZJ.searchQuery), (0, nJ.g)(JJ, bJ, null !== (cJ = qJ(ZJ.banned)) && void 0 !== cJ ? cJ : null), (0, nJ.h)(JJ, ZJ.pageNumber)
    }

    function zJ(JJ) {
      const ZJ = new URLSearchParams;
      return vJ(ZJ, {
        section: "explore",
        sort: EJ,
        withFeatures: "strict" === JJ ? [JJ] : [JJ, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${WJ}?${ZJ.toString()}`
    }

    function QJ(JJ) {
      return GJ(JJ) === HJ
    }

    function VJ(JJ) {
      return null !== JJ.searchQuery || "with" === JJ.banned || GJ(JJ) !== HJ
    }

    function GJ(JJ) {
      return CJ.flatMap((ZJ => {
        const cJ = gJ(JJ, ZJ);
        return "with" === cJ ? [ZJ] : "without" === cJ ? [`-${ZJ}`] : []
      })).join(",")
    }
    const kJ = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      dJ = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function MJ(JJ) {
      return Math.round(100 * Math.max(0, 1 - 1 / JJ))
    }

    function YJ(JJ, ZJ, cJ, sJ) {
      const nJ = [];
      JJ.isBanned && nJ.push({
        tone: "warning",
        text: sJ("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: WJ
      } = JJ;
      if (null === JJ.brokenError || WJ && !WJ.error || nJ.push({
          tone: "warning",
          text: sJ("shaderPackListing:ownerBroken"),
          detail: JJ.brokenError
        }), null !== WJ && void 0 !== WJ && WJ.error) nJ.push({
        tone: "warning",
        text: sJ(ZJ ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, eJ.j)(WJ.error) ? null : WJ.error
      });
      else if (WJ) {
        const JJ = null === WJ.renderNotBefore ? 0 : WJ.renderNotBefore - cJ,
          eJ = String(Math.ceil(JJ / 6e4)),
          PJ = sJ(ZJ ? JJ > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : JJ > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: eJ
          });
        nJ.push({
          tone: "info",
          text: PJ,
          detail: null
        })
      }
      return JJ.listed || nJ.push({
        tone: "info",
        text: sJ("shaderPackListing:ownerUnlisted"),
        detail: null
      }), nJ
    }

    function uJ(JJ) {
      return Math.max(1, Math.round(JJ / 1024))
    }

    function OJ(JJ, ZJ, cJ) {
      return JJ instanceof sJ.b && JJ.errorMessageForUser ? JJ.errorMessageForUser : ZJ(cJ)
    }
  },
  7652: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(31);

    function nJ(JJ, ZJ) {
      var cJ;
      const [nJ, WJ] = (0, eJ.useState)(null !== (cJ = sJ.k.getItem(JJ)) && void 0 !== cJ ? cJ : ZJ);
      return [nJ, ZJ => {
        sJ.k.setItem(JJ, ZJ), WJ(ZJ)
      }]
    }
  },
  7729: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    var eJ = cJ(31);
    const sJ = "shaderPack";
    async function nJ() {
      var JJ;
      let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (JJ = await eJ.h.getItem(sJ, ZJ)) && void 0 !== JJ ? JJ : null
    }
  },
  7638: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => WJ,
      D: () => eJ,
      G: () => SJ,
      I: () => iJ,
      J: () => IJ,
      K: () => hJ,
      N: () => FJ,
      c: () => CJ,
      g: () => gJ,
      h: () => tJ,
      i: () => RJ,
      j: () => jJ,
      l: () => LJ,
      p: () => xJ,
      s: () => sJ,
      w: () => wJ,
      y: () => nJ,
      z: () => PJ
    });
    const eJ = ["forest", "desert", "water", "night", "cave"];
    const sJ = {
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
      nJ = ["popular", "updated", "newest"],
      WJ = 3,
      PJ = 32,
      xJ = 300;

    function FJ(JJ, ZJ) {
      return JJ.slice(0, ZJ).replace(/[\uD800-\uDBFF]$/, "")
    }
    const iJ = 64,
      hJ = 512,
      SJ = 18e5;

    function RJ(JJ) {
      const ZJ = JJ,
        cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.files;
      return "number" === typeof(null === ZJ || void 0 === ZJ ? void 0 : ZJ.apiVersion) && "string" === typeof ZJ.name && (null === ZJ.author || "string" === typeof ZJ.author) && (void 0 === ZJ.keepCircleShadows || "boolean" === typeof ZJ.keepCircleShadows) && "object" === typeof cJ && null !== cJ && Object.values(cJ).every((JJ => "string" === typeof JJ))
    }
    const CJ = "Bloxdhub",
      tJ = "https://bloxdhub.com/shaders";

    function gJ(JJ) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(JJ)}`
    }
    const pJ = "Screenshot generation failed.",
      qJ = "Its screenshots couldn't be generated:";

    function jJ(JJ) {
      var ZJ;
      return JJ === pJ || null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.startsWith(qJ)) && void 0 !== ZJ && ZJ
    }

    function IJ(JJ, ZJ) {
      return `shaderPacks/${JJ}/${ZJ}.json`
    }

    function wJ(JJ, ZJ, cJ, eJ) {
      return null === ZJ.renderId ? LJ(JJ, ZJ.baselineVersion, cJ, eJ) : `${JJ}/${function(JJ,ZJ,cJ,eJ){return`shaderPacks/${JJ}/${ZJ}/${cJ}-${eJ}.webp`}(ZJ.packId,ZJ.renderId,cJ,eJ)}`
    }

    function LJ(JJ, ZJ, cJ, eJ) {
      return `${JJ}/${function(JJ,ZJ,cJ){return`shaderPacks/baseline/${JJ}/${ZJ}-${cJ}.webp`}(ZJ,cJ,eJ)}`
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);