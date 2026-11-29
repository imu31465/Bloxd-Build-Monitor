export const id = 130;
export const ids = [130, 716];
export const modules = {
  5836: (XX, RX, CX) => {
    var fX = CX(5843);

    function aX() {}

    function nX() {}
    nX.resetWarningCache = aX, XX.exports = function() {
      function XX(XX, RX, CX, aX, nX, AX) {
        if (AX !== fX) {
          var oX = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw oX.name = "Invariant Violation", oX
        }
      }

      function RX() {
        return XX
      }
      XX.isRequired = XX;
      var CX = {
        array: XX,
        bigint: XX,
        bool: XX,
        func: XX,
        number: XX,
        object: XX,
        string: XX,
        symbol: XX,
        any: XX,
        arrayOf: RX,
        element: XX,
        elementType: XX,
        instanceOf: RX,
        node: XX,
        objectOf: RX,
        oneOf: RX,
        oneOfType: RX,
        shape: RX,
        exact: RX,
        checkPropTypes: nX,
        resetWarningCache: aX
      };
      return CX.PropTypes = CX, CX
    }
  },
  5827: (XX, RX, CX) => {
    XX.exports = CX(5836)()
  },
  5843: XX => {
    XX.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7564: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => cX
    });
    var fX = CX(1665),
      aX = CX(1590),
      nX = CX(1275),
      AX = CX(7566),
      oX = CX(7553),
      iX = CX(7529),
      LX = CX(1373);

    function cX() {
      const {
        t: XX
      } = (0, nX.E)(), RX = (0, fX.useNavigatePreserveSearch)();
      return (0, oX.b)(), (0, LX.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, LX.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, LX.jsx)(aX.b, {
            onClick: () => {
              RX(iX.L)
            },
            children: XX("shaderPackListing:backToPacks")
          })
        }), (0, LX.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: XX("shaderPackListing:publishTitle")
        }), (0, LX.jsx)(AX.ShaderPackPublishForm, {
          existing: null,
          onPublished: XX => {
            RX((0, iX.N)(XX.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7553: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX,
      e: () => PX,
      h: () => dX,
      l: () => GX
    });
    var fX = CX(58),
      aX = CX(7536),
      nX = CX(1649),
      AX = CX(7529),
      oX = CX(7558),
      iX = CX(1213);
    const LX = "shaderPackListingView",
      cX = "shaderPackListingFilterOpen";

    function dX() {
      var XX;
      const [RX, CX] = (0, oX.b)(LX, aX.I[0]);
      return [null !== (XX = aX.I.find((XX => XX === RX))) && void 0 !== XX ? XX : aX.I[0], CX]
    }

    function hX() {
      (0, fX.useEffect)((() => () => {
        window.location.pathname.startsWith(AX.L) || (0, AX.h)()
      }), [])
    }

    function PX() {
      return (0, oX.b)(cX, !1)
    }

    function GX() {
      const {
        userContext: XX,
        isUserContextUpdating: RX
      } = (0, iX.e)(), [CX, aX] = (0, fX.useState)(null), AX = (0, fX.useRef)(new Set);

      function oX(XX, RX) {
        aX((CX => {
          const fX = new Set(CX);
          return RX ? fX.add(XX) : fX.delete(XX), fX
        }))
      }
      return (0, fX.useEffect)((() => {
        if (RX) return;
        let CX = !1;
        return nX.b.getFavouriteShaderPacks(XX).then((XX => {
          CX || aX(new Set(XX))
        })).catch((XX => {
          console.error("Failed to get favourite shader packs", XX), CX || aX(new Set)
        })), () => {
          CX = !0
        }
      }), [XX, RX]), {
        isFavourite: XX => null === CX ? null : CX.has(XX),
        toggle: function(RX) {
          if (null === CX || AX.current.has(RX)) return;
          AX.current.add(RX);
          const fX = !CX.has(RX);
          oX(RX, fX), (fX ? nX.b.favouriteShaderPack(XX, RX) : nX.b.unfavouriteShaderPack(XX, RX)).catch((XX => {
            console.error("Failed to change a favourite shader pack", XX), oX(RX, !fX)
          })).finally((() => {
            AX.current.delete(RX)
          }))
        }
      }
    }
  },
  7529: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => pX,
      C: () => cX,
      D: () => VX,
      G: () => NX,
      I: () => vX,
      J: () => kX,
      L: () => AX,
      M: () => mX,
      N: () => iX,
      P: () => oX,
      Q: () => xX,
      T: () => yX,
      X: () => TX,
      _: () => BX,
      c: () => QX,
      e: () => ZX,
      g: () => eX,
      h: () => hX,
      i: () => dX,
      k: () => MX,
      l: () => PX,
      p: () => UX,
      q: () => KX,
      t: () => GX,
      x: () => bX
    });
    var fX = CX(7536),
      aX = CX(177),
      nX = CX(5251);
    const AX = "/shader-packs",
      oX = `${AX}/publish`;

    function iX(XX) {
      return `${AX}/${encodeURIComponent(XX)}`
    }
    let LX = null;

    function cX(XX) {
      LX = XX
    }

    function dX() {
      return LX
    }

    function hX() {
      LX = null
    }

    function PX(XX) {
      return XX.playerHasRank("developer") || XX.playerHasRank("admin")
    }
    const GX = ["terrain", "water", "models", "sunShadows", "strict"],
      NX = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function eX(XX, RX) {
      return XX.withFeatures.includes(RX) ? "with" : XX.withoutFeatures.includes(RX) ? "without" : null
    }

    function bX(XX) {
      return null === XX ? "with" : "with" === XX ? "without" : null
    }

    function QX(XX) {
      return "with" === XX ? "only" : null === XX ? "include" : void 0
    }

    function TX(XX, RX) {
      const CX = eX(XX, RX),
        fX = XX => XX.filter((XX => XX !== RX));
      return {
        withFeatures: null === CX ? [...XX.withFeatures, RX] : fX(XX.withFeatures),
        withoutFeatures: "with" === CX ? [...XX.withoutFeatures, RX] : fX(XX.withoutFeatures)
      }
    }
    const uX = "section",
      jX = "sort",
      SX = "filters",
      zX = "q",
      WX = "banned",
      ZX = "popular",
      JX = "strict";

    function pX(XX) {
      var RX, CX, aX;
      const AX = XX.get(uX),
        oX = (null !== (RX = XX.get(SX)) && void 0 !== RX ? RX : JX).split(","),
        iX = XX.get(WX);
      return {
        section: "favourites" === AX || "mine" === AX ? AX : "explore",
        sort: null !== (CX = fX.B.find((RX => RX === XX.get(jX)))) && void 0 !== CX ? CX : ZX,
        withFeatures: GX.filter((XX => oX.includes(XX) && !oX.includes(`-${XX}`))),
        withoutFeatures: GX.filter((XX => oX.includes(`-${XX}`))),
        searchQuery: (null === (aX = XX.get(zX)) || void 0 === aX ? void 0 : aX.slice(0, fX.N)) || null,
        pageNumber: (0, nX.g)(XX.get(nX.d)),
        banned: "only" === iX ? "with" : "include" === iX ? null : "without"
      }
    }

    function BX(XX, RX) {
      var CX;
      const fX = FX(RX);
      (0, nX.h)(XX, uX, "explore" === RX.section ? null : RX.section), (0, nX.h)(XX, jX, RX.sort === ZX ? null : RX.sort), (0, nX.h)(XX, SX, fX === JX ? null : fX), (0, nX.h)(XX, zX, RX.searchQuery), (0, nX.h)(XX, WX, null !== (CX = QX(RX.banned)) && void 0 !== CX ? CX : null), (0, nX.j)(XX, RX.pageNumber)
    }

    function VX(XX) {
      const RX = new URLSearchParams;
      return BX(RX, {
        section: "explore",
        sort: ZX,
        withFeatures: "strict" === XX ? [XX] : [XX, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${AX}?${RX.toString()}`
    }

    function MX(XX) {
      return FX(XX) === JX
    }

    function UX(XX) {
      return null !== XX.searchQuery || "with" === XX.banned || FX(XX) !== JX
    }

    function FX(XX) {
      return GX.flatMap((RX => {
        const CX = eX(XX, RX);
        return "with" === CX ? [RX] : "without" === CX ? [`-${RX}`] : []
      })).join(",")
    }
    const xX = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      yX = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function kX(XX) {
      return Math.round(100 * Math.max(0, 1 - 1 / XX))
    }

    function mX(XX, RX, CX, aX) {
      const nX = [];
      XX.isBanned && nX.push({
        tone: "warning",
        text: aX("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: AX
      } = XX;
      if (null === XX.brokenError || AX && !AX.error || nX.push({
          tone: "warning",
          text: aX("shaderPackListing:ownerBroken"),
          detail: XX.brokenError
        }), null !== AX && void 0 !== AX && AX.error) nX.push({
        tone: "warning",
        text: aX(RX ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, fX.o)(AX.error) ? null : AX.error
      });
      else if (AX) {
        const XX = null === AX.renderNotBefore ? 0 : AX.renderNotBefore - CX,
          fX = String(Math.ceil(XX / 6e4)),
          oX = aX(RX ? XX > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : XX > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: fX
          });
        nX.push({
          tone: "info",
          text: oX,
          detail: null
        })
      }
      return XX.listed || nX.push({
        tone: "info",
        text: aX("shaderPackListing:ownerUnlisted"),
        detail: null
      }), nX
    }

    function vX(XX) {
      return Math.max(1, Math.round(XX / 1024))
    }

    function KX(XX, RX, CX) {
      return XX instanceof aX.e && XX.errorMessageForUser ? XX.errorMessageForUser : RX(CX)
    }
  },
  7558: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(58),
      aX = CX(34);

    function nX(XX, RX) {
      var CX;
      const [nX, AX] = (0, fX.useState)(null !== (CX = aX.k.getItem(XX)) && void 0 !== CX ? CX : RX);
      return [nX, RX => {
        aX.k.setItem(XX, RX), AX(RX)
      }]
    }
  },
  7642: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX
    });
    var fX = CX(34);
    const aX = "shaderPack";
    async function nX() {
      var XX;
      let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (XX = await fX.g.getItem(aX, RX)) && void 0 !== XX ? XX : null
    }
  },
  7536: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => jX,
      B: () => nX,
      D: () => oX,
      H: () => AX,
      I: () => fX,
      J: () => hX,
      N: () => cX,
      P: () => uX,
      R: () => dX,
      T: () => LX,
      d: () => GX,
      h: () => eX,
      k: () => NX,
      m: () => PX,
      o: () => TX,
      q: () => SX,
      t: () => iX,
      w: () => aX
    });
    const fX = ["forest", "desert", "water", "night", "cave"];
    const aX = {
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
      nX = ["popular", "updated", "newest"],
      AX = 3,
      oX = 32,
      iX = 300;

    function LX(XX, RX) {
      return XX.slice(0, RX).replace(/[\uD800-\uDBFF]$/, "")
    }
    const cX = 64,
      dX = 512,
      hX = 18e5;

    function PX(XX) {
      const RX = XX,
        CX = null === RX || void 0 === RX ? void 0 : RX.files;
      return "number" === typeof(null === RX || void 0 === RX ? void 0 : RX.apiVersion) && "string" === typeof RX.name && (null === RX.author || "string" === typeof RX.author) && (void 0 === RX.keepCircleShadows || "boolean" === typeof RX.keepCircleShadows) && "object" === typeof CX && null !== CX && Object.values(CX).every((XX => "string" === typeof XX))
    }
    const GX = "Bloxdhub",
      NX = "https://bloxdhub.com/shaders";

    function eX(XX) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(XX)}`
    }
    const bX = "Screenshot generation failed.",
      QX = "Its screenshots couldn't be generated:";

    function TX(XX) {
      var RX;
      return XX === bX || null !== (RX = null === XX || void 0 === XX ? void 0 : XX.startsWith(QX)) && void 0 !== RX && RX
    }

    function uX(XX, RX) {
      return `shaderPacks/${XX}/${RX}.json`
    }

    function jX(XX, RX, CX, fX) {
      return null === RX.renderId ? SX(XX, RX.baselineVersion, CX, fX) : `${XX}/${function(XX,RX,CX,fX){return`shaderPacks/${XX}/${RX}/${CX}-${fX}.webp`}(RX.packId,RX.renderId,CX,fX)}`
    }

    function SX(XX, RX, CX, fX) {
      return `${XX}/${function(XX,RX,CX){return`shaderPacks/baseline/${XX}/${RX}-${CX}.webp`}(RX,CX,fX)}`
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);