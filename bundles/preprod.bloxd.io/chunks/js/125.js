export const id = 125;
export const ids = [125, 721];
export const modules = {
  6131: (CC, DC, lC) => {
    var oC = lC(6135);

    function aC() {}

    function PC() {}
    PC.resetWarningCache = aC, CC.exports = function() {
      function CC(CC, DC, lC, aC, PC, AC) {
        if (AC !== oC) {
          var KC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KC.name = "Invariant Violation", KC
        }
      }

      function DC() {
        return CC
      }
      CC.isRequired = CC;
      var lC = {
        array: CC,
        bigint: CC,
        bool: CC,
        func: CC,
        number: CC,
        object: CC,
        string: CC,
        symbol: CC,
        any: CC,
        arrayOf: DC,
        element: CC,
        elementType: CC,
        instanceOf: DC,
        node: CC,
        objectOf: DC,
        oneOf: DC,
        oneOfType: DC,
        shape: DC,
        exact: DC,
        checkPropTypes: PC,
        resetWarningCache: aC
      };
      return lC.PropTypes = lC, lC
    }
  },
  6128: (CC, DC, lC) => {
    CC.exports = lC(6131)()
  },
  6135: CC => {
    CC.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7824: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => bC
    });
    var oC = lC(1763),
      aC = lC(1700),
      PC = lC(1312),
      AC = lC(7832),
      KC = lC(7808),
      LC = lC(7792),
      vC = lC(1431);

    function bC() {
      const {
        t: CC
      } = (0, PC.E)(), DC = (0, oC.useNavigatePreserveSearch)();
      return (0, KC.e)(), (0, vC.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, vC.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, vC.jsx)(aC.c, {
            onClick: () => {
              DC(LC.P)
            },
            children: CC("shaderPackListing:backToPacks")
          })
        }), (0, vC.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: CC("shaderPackListing:publishTitle")
        }), (0, vC.jsx)(AC.ShaderPackPublishForm, {
          existing: null,
          onPublished: CC => {
            DC((0, LC.U)(CC.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7808: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => hC,
      f: () => kC,
      i: () => cC,
      j: () => QC
    });
    var oC = lC(81),
      aC = lC(7801),
      PC = lC(1750),
      AC = lC(7792),
      KC = lC(7811),
      LC = lC(1228);
    const vC = "shaderPackListingView",
      bC = "shaderPackListingFilterOpen";

    function cC() {
      var CC;
      const [DC, lC] = (0, KC.e)(vC, aC.F[0]);
      return [null !== (CC = aC.F.find((CC => CC === DC))) && void 0 !== CC ? CC : aC.F[0], lC]
    }

    function hC() {
      (0, oC.useEffect)((() => () => {
        window.location.pathname.startsWith(AC.P) || (0, AC.i)()
      }), [])
    }

    function kC() {
      return (0, KC.e)(bC, !1)
    }

    function QC() {
      const {
        userContext: CC,
        isUserContextUpdating: DC
      } = (0, LC.b)(), [lC, aC] = (0, oC.useState)(null), AC = (0, oC.useRef)(new Set);

      function KC(CC, DC) {
        aC((lC => {
          const oC = new Set(lC);
          return DC ? oC.add(CC) : oC.delete(CC), oC
        }))
      }
      return (0, oC.useEffect)((() => {
        if (DC) return;
        let lC = !1;
        return PC.e.getFavouriteShaderPacks(CC).then((CC => {
          lC || aC(new Set(CC))
        })).catch((CC => {
          console.error("Failed to get favourite shader packs", CC), lC || aC(new Set)
        })), () => {
          lC = !0
        }
      }), [CC, DC]), {
        isFavourite: CC => null === lC ? null : lC.has(CC),
        toggle: function(DC) {
          if (null === lC || AC.current.has(DC)) return;
          AC.current.add(DC);
          const oC = !lC.has(DC);
          KC(DC, oC), (oC ? PC.e.favouriteShaderPack(CC, DC) : PC.e.unfavouriteShaderPack(CC, DC)).catch((CC => {
            console.error("Failed to change a favourite shader pack", CC), KC(DC, !oC)
          })).finally((() => {
            AC.current.delete(DC)
          }))
        }
      }
    }
  },
  7792: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => QC,
      B: () => iC,
      D: () => BC,
      E: () => bC,
      H: () => ZC,
      I: () => rC,
      K: () => tC,
      L: () => eC,
      P: () => AC,
      T: () => qC,
      U: () => LC,
      Y: () => KC,
      ab: () => MC,
      d: () => XC,
      db: () => IC,
      e: () => jC,
      g: () => yC,
      gb: () => RC,
      i: () => hC,
      ib: () => sC,
      j: () => cC,
      n: () => UC,
      r: () => kC,
      t: () => TC,
      w: () => FC
    });
    var oC = lC(7801),
      aC = lC(191),
      PC = lC(5614);
    const AC = "/shader-packs",
      KC = `${AC}/publish`;

    function LC(CC) {
      return `${AC}/${encodeURIComponent(CC)}`
    }
    let vC = null;

    function bC(CC) {
      vC = CC
    }

    function cC() {
      return vC
    }

    function hC() {
      vC = null
    }

    function kC(CC) {
      return CC.playerHasRank("developer") || CC.playerHasRank("admin")
    }
    const QC = ["terrain", "water", "models", "sunShadows", "strict"],
      rC = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function yC(CC, DC) {
      return CC.withFeatures.includes(DC) ? "with" : CC.withoutFeatures.includes(DC) ? "without" : null
    }

    function iC(CC) {
      return null === CC ? "with" : "with" === CC ? "without" : null
    }

    function XC(CC) {
      return "with" === CC ? "only" : null === CC ? "include" : void 0
    }

    function RC(CC, DC) {
      const lC = yC(CC, DC),
        oC = CC => CC.filter((CC => CC !== DC));
      return {
        withFeatures: null === lC ? [...CC.withFeatures, DC] : oC(CC.withFeatures),
        withoutFeatures: "with" === lC ? [...CC.withoutFeatures, DC] : oC(CC.withoutFeatures)
      }
    }
    const EC = "section",
      xC = "sort",
      nC = "filters",
      wC = "q",
      uC = "banned",
      jC = "popular",
      SC = "strict";

    function BC(CC) {
      var DC, lC, aC;
      const AC = CC.get(EC),
        KC = (null !== (DC = CC.get(nC)) && void 0 !== DC ? DC : SC).split(","),
        LC = CC.get(uC);
      return {
        section: "favourites" === AC || "mine" === AC ? AC : "explore",
        sort: null !== (lC = oC.z.find((DC => DC === CC.get(xC)))) && void 0 !== lC ? lC : jC,
        withFeatures: QC.filter((CC => KC.includes(CC) && !KC.includes(`-${CC}`))),
        withoutFeatures: QC.filter((CC => KC.includes(`-${CC}`))),
        searchQuery: (null === (aC = CC.get(wC)) || void 0 === aC ? void 0 : aC.slice(0, oC.J)) || null,
        pageNumber: (0, PC.e)(CC.get(PC.c)),
        banned: "only" === LC ? "with" : "include" === LC ? null : "without"
      }
    }

    function sC(CC, DC) {
      var lC;
      const oC = dC(DC);
      (0, PC.h)(CC, EC, "explore" === DC.section ? null : DC.section), (0, PC.h)(CC, xC, DC.sort === jC ? null : DC.sort), (0, PC.h)(CC, nC, oC === SC ? null : oC), (0, PC.h)(CC, wC, DC.searchQuery), (0, PC.h)(CC, uC, null !== (lC = XC(DC.banned)) && void 0 !== lC ? lC : null), (0, PC.l)(CC, DC.pageNumber)
    }

    function ZC(CC) {
      const DC = new URLSearchParams;
      return sC(DC, {
        section: "explore",
        sort: jC,
        withFeatures: "strict" === CC ? [CC] : [CC, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${AC}?${DC.toString()}`
    }

    function UC(CC) {
      return dC(CC) === SC
    }

    function TC(CC) {
      return null !== CC.searchQuery || "with" === CC.banned || dC(CC) !== SC
    }

    function dC(CC) {
      return QC.flatMap((DC => {
        const lC = yC(CC, DC);
        return "with" === lC ? [DC] : "without" === lC ? [`-${DC}`] : []
      })).join(",")
    }
    const MC = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      IC = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function eC(CC) {
      return Math.round(100 * Math.max(0, 1 - 1 / CC))
    }

    function qC(CC, DC, lC, aC) {
      const PC = [];
      CC.isBanned && PC.push({
        tone: "warning",
        text: aC("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: AC
      } = CC;
      if (null === CC.brokenError || AC && !AC.error || PC.push({
          tone: "warning",
          text: aC("shaderPackListing:ownerBroken"),
          detail: CC.brokenError
        }), null !== AC && void 0 !== AC && AC.error) PC.push({
        tone: "warning",
        text: aC(DC ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, oC.o)(AC.error) ? null : AC.error
      });
      else if (AC) {
        const CC = null === AC.renderNotBefore ? 0 : AC.renderNotBefore - lC,
          oC = String(Math.ceil(CC / 6e4)),
          KC = aC(DC ? CC > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : CC > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: oC
          });
        PC.push({
          tone: "info",
          text: KC,
          detail: null
        })
      }
      return CC.listed || PC.push({
        tone: "info",
        text: aC("shaderPackListing:ownerUnlisted"),
        detail: null
      }), PC
    }

    function tC(CC) {
      return Math.max(1, Math.round(CC / 1024))
    }

    function FC(CC, DC, lC) {
      return CC instanceof aC.e && CC.errorMessageForUser ? CC.errorMessageForUser : DC(lC)
    }
  },
  7811: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(81),
      aC = lC(46);

    function PC(CC, DC) {
      var lC;
      const [PC, AC] = (0, oC.useState)(null !== (lC = aC.i.getItem(CC)) && void 0 !== lC ? lC : DC);
      return [PC, DC => {
        aC.i.setItem(CC, DC), AC(DC)
      }]
    }
  },
  7893: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      h: () => PC
    });
    var oC = lC(46);
    const aC = "shaderPack";
    async function PC() {
      var CC;
      let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
    }
  },
  7801: (CC, DC, lC) => {
    lC.d(DC, {
      C: () => KC,
      D: () => AC,
      F: () => oC,
      I: () => hC,
      J: () => bC,
      M: () => EC,
      Q: () => cC,
      R: () => vC,
      b: () => QC,
      f: () => yC,
      g: () => rC,
      k: () => kC,
      o: () => RC,
      q: () => nC,
      s: () => LC,
      t: () => aC,
      v: () => xC,
      z: () => PC
    });
    const oC = ["forest", "desert", "water", "night", "cave"];
    const aC = {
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
      PC = ["popular", "updated", "newest"],
      AC = 3,
      KC = 32,
      LC = 300;

    function vC(CC, DC) {
      return CC.slice(0, DC).replace(/[\uD800-\uDBFF]$/, "")
    }
    const bC = 64,
      cC = 512,
      hC = 18e5;

    function kC(CC) {
      const DC = CC,
        lC = null === DC || void 0 === DC ? void 0 : DC.files;
      return "number" === typeof(null === DC || void 0 === DC ? void 0 : DC.apiVersion) && "string" === typeof DC.name && (null === DC.author || "string" === typeof DC.author) && (void 0 === DC.keepCircleShadows || "boolean" === typeof DC.keepCircleShadows) && "object" === typeof lC && null !== lC && Object.values(lC).every((CC => "string" === typeof CC))
    }
    const QC = "Bloxdhub",
      rC = "https://bloxdhub.com/shaders";

    function yC(CC) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(CC)}`
    }
    const iC = "Screenshot generation failed.",
      XC = "Its screenshots couldn't be generated:";

    function RC(CC) {
      var DC;
      return CC === iC || null !== (DC = null === CC || void 0 === CC ? void 0 : CC.startsWith(XC)) && void 0 !== DC && DC
    }

    function EC(CC, DC) {
      return `shaderPacks/${CC}/${DC}.json`
    }

    function xC(CC, DC, lC, oC) {
      return null === DC.renderId ? nC(CC, DC.baselineVersion, lC, oC) : `${CC}/${function(CC,DC,lC,oC){return`shaderPacks/${CC}/${DC}/${lC}-${oC}.webp`}(DC.packId,DC.renderId,lC,oC)}`
    }

    function nC(CC, DC, lC, oC) {
      return `${CC}/${function(CC,DC,lC){return`shaderPacks/baseline/${CC}/${DC}-${lC}.webp`}(DC,lC,oC)}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);