export const id = 150;
export const ids = [150];
export const modules = {
  7919: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1314),
      WF = pF(1429);

    function tF(FF) {
      let {
        item: jF,
        className: pF
      } = FF;
      const {
        t: HF
      } = (0, vF.C)();
      return null === jF.renderId || jF.previewsOutdated ? (0, WF.jsx)("div", {
        className: oF()("ShaderPackPreviewsNotice", pF),
        children: (0, WF.jsx)("span", {
          children: HF(null === jF.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  7931: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(7917),
      WF = pF(1314),
      tF = pF(7911),
      KF = pF(1429);

    function zF(FF) {
      let {
        selected: jF,
        onSelect: pF,
        imageUrl: HF
      } = FF;
      const {
        t: zF
      } = (0, WF.C)();
      return (0, KF.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: vF.I.map((FF => {
          const vF = HF(FF);
          return (0, KF.jsxs)("button", {
            type: "button",
            "aria-pressed": FF === jF,
            className: oF()("ShaderPackViewOption", {
              Selected: FF === jF
            }),
            onClick: () => {
              pF(FF)
            },
            children: [null !== vF && (0, KF.jsx)("img", {
              src: vF,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, KF.jsx)("span", {
              className: "SmallTextBold",
              children: zF(tF.db[FF])
            })]
          }, FF)
        }))
      })
    }
  },
  7925: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      i: () => iF,
      l: () => qF,
      p: () => lF
    });
    var HF = pF(51),
      oF = pF(7917),
      vF = pF(1712),
      WF = pF(7911),
      tF = pF(7928),
      KF = pF(1247);
    const zF = "shaderPackListingView",
      CF = "shaderPackListingFilterOpen";

    function qF() {
      var FF;
      const [jF, pF] = (0, tF.e)(zF, oF.I[0]);
      return [null !== (FF = oF.I.find((FF => FF === jF))) && void 0 !== FF ? FF : oF.I[0], pF]
    }

    function gF() {
      (0, HF.useEffect)((() => () => {
        window.location.pathname.startsWith(WF.P) || (0, WF.j)()
      }), [])
    }

    function iF() {
      return (0, tF.e)(CF, !1)
    }

    function lF() {
      const {
        userContext: FF,
        isUserContextUpdating: jF
      } = (0, KF.c)(), [pF, oF] = (0, HF.useState)(null), WF = (0, HF.useRef)(new Set);

      function tF(FF, jF) {
        oF((pF => {
          const HF = new Set(pF);
          return jF ? HF.add(FF) : HF.delete(FF), HF
        }))
      }
      return (0, HF.useEffect)((() => {
        if (jF) return;
        let pF = !1;
        return vF.e.getFavouriteShaderPacks(FF).then((FF => {
          pF || oF(new Set(FF))
        })).catch((FF => {
          console.error("Failed to get favourite shader packs", FF), pF || oF(new Set)
        })), () => {
          pF = !0
        }
      }), [FF, jF]), {
        isFavourite: FF => null === pF ? null : pF.has(FF),
        toggle: function(jF) {
          if (null === pF || WF.current.has(jF)) return;
          WF.current.add(jF);
          const HF = !pF.has(jF);
          tF(jF, HF), (HF ? vF.e.favouriteShaderPack(FF, jF) : vF.e.unfavouriteShaderPack(FF, jF)).catch((FF => {
            console.error("Failed to change a favourite shader pack", FF), tF(jF, !HF)
          })).finally((() => {
            WF.current.delete(jF)
          }))
        }
      }
    }
  },
  7911: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => fF,
      A: () => mF,
      B: () => CF,
      F: () => MF,
      J: () => sF,
      M: () => dF,
      N: () => VF,
      P: () => WF,
      S: () => EF,
      U: () => KF,
      X: () => tF,
      d: () => JF,
      db: () => aF,
      h: () => XF,
      hb: () => RF,
      i: () => ZF,
      j: () => gF,
      k: () => qF,
      kb: () => IF,
      n: () => TF,
      p: () => iF,
      q: () => LF,
      t: () => nF,
      w: () => lF,
      z: () => yF
    });
    var HF = pF(7917),
      oF = pF(147),
      vF = pF(5716);
    const WF = "/shader-packs",
      tF = `${WF}/publish`;

    function KF(FF) {
      return `${WF}/${encodeURIComponent(FF)}`
    }
    let zF = null;

    function CF(FF) {
      zF = FF
    }

    function qF() {
      return zF
    }

    function gF() {
      zF = null
    }

    function iF(FF) {
      return FF.playerHasRank("developer") || FF.playerHasRank("admin")
    }
    const lF = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      sF = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function ZF(FF, jF) {
      return FF.withFeatures.includes(jF) ? "with" : FF.withoutFeatures.includes(jF) ? "without" : null
    }

    function yF(FF) {
      return null === FF ? "with" : "with" === FF ? "without" : null
    }

    function JF(FF) {
      return "with" === FF ? "only" : null === FF ? "include" : void 0
    }

    function RF(FF, jF) {
      const pF = ZF(FF, jF),
        HF = FF => FF.filter((FF => FF !== jF));
      return {
        withFeatures: null === pF ? [...FF.withFeatures, jF] : HF(FF.withFeatures),
        withoutFeatures: "with" === pF ? [...FF.withoutFeatures, jF] : HF(FF.withoutFeatures)
      }
    }
    const DF = "section",
      hF = "sort",
      bF = "filters",
      OF = "q",
      YF = "banned",
      XF = "popular",
      QF = "strict";

    function mF(FF) {
      var jF, pF, oF;
      const WF = FF.get(DF),
        tF = (null !== (jF = FF.get(bF)) && void 0 !== jF ? jF : QF).split(","),
        KF = FF.get(YF);
      return {
        section: "favourites" === WF || "mine" === WF ? WF : "explore",
        sort: null !== (pF = HF.x.find((jF => jF === FF.get(hF)))) && void 0 !== pF ? pF : XF,
        withFeatures: lF.filter((FF => tF.includes(FF) && !tF.includes(`-${FF}`))),
        withoutFeatures: lF.filter((FF => tF.includes(`-${FF}`))),
        searchQuery: (null === (oF = FF.get(OF)) || void 0 === oF ? void 0 : oF.slice(0, HF.L)) || null,
        pageNumber: (0, vF.d)(FF.get(vF.c)),
        banned: "only" === KF ? "with" : "include" === KF ? null : "without"
      }
    }

    function IF(FF, jF) {
      var pF;
      const HF = xF(jF);
      (0, vF.h)(FF, DF, "explore" === jF.section ? null : jF.section), (0, vF.h)(FF, hF, jF.sort === XF ? null : jF.sort), (0, vF.h)(FF, bF, HF === QF ? null : HF), (0, vF.h)(FF, OF, jF.searchQuery), (0, vF.h)(FF, YF, null !== (pF = JF(jF.banned)) && void 0 !== pF ? pF : null), (0, vF.k)(FF, jF.pageNumber)
    }

    function MF(FF) {
      const jF = new URLSearchParams;
      return IF(jF, {
        section: "explore",
        sort: XF,
        withFeatures: "strict" === FF ? [FF] : [FF, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${WF}?${jF.toString()}`
    }

    function TF(FF) {
      return xF(FF) === QF
    }

    function LF(FF) {
      return null !== FF.searchQuery || "with" === FF.banned || xF(FF) !== QF
    }

    function xF(FF) {
      return lF.flatMap((jF => {
        const pF = ZF(FF, jF);
        return "with" === pF ? [jF] : "without" === pF ? [`-${jF}`] : []
      })).join(",")
    }
    const fF = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      aF = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function VF(FF) {
      return Math.round(100 * Math.max(0, 1 - 1 / FF))
    }

    function EF(FF, jF, pF, oF) {
      const vF = [];
      FF.isBanned && vF.push({
        tone: "warning",
        text: oF("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: WF
      } = FF;
      if (null === FF.brokenError || WF && !WF.error || vF.push({
          tone: "warning",
          text: oF("shaderPackListing:ownerBroken"),
          detail: FF.brokenError
        }), null !== WF && void 0 !== WF && WF.error) vF.push({
        tone: "warning",
        text: oF(jF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, HF.m)(WF.error) ? null : WF.error
      });
      else if (WF) {
        const FF = null === WF.renderNotBefore ? 0 : WF.renderNotBefore - pF,
          HF = String(Math.ceil(FF / 6e4)),
          tF = oF(jF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: HF
          });
        vF.push({
          tone: "info",
          text: tF,
          detail: null
        })
      }
      return FF.listed || vF.push({
        tone: "info",
        text: oF("shaderPackListing:ownerUnlisted"),
        detail: null
      }), vF
    }

    function dF(FF) {
      return Math.max(1, Math.round(FF / 1024))
    }

    function nF(FF, jF, pF) {
      return FF instanceof oF.e && FF.errorMessageForUser ? FF.errorMessageForUser : jF(pF)
    }
  },
  7928: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF
    });
    var HF = pF(51),
      oF = pF(29);

    function vF(FF, jF) {
      var pF;
      const [vF, WF] = (0, HF.useState)(null !== (pF = oF.j.getItem(FF)) && void 0 !== pF ? pF : jF);
      return [vF, jF => {
        oF.j.setItem(FF, jF), WF(jF)
      }]
    }
  },
  7917: (FF, jF, pF) => {
    pF.d(jF, {
      B: () => tF,
      F: () => WF,
      I: () => HF,
      K: () => gF,
      L: () => CF,
      M: () => DF,
      Q: () => qF,
      R: () => zF,
      c: () => lF,
      f: () => ZF,
      i: () => sF,
      j: () => iF,
      m: () => RF,
      q: () => bF,
      s: () => KF,
      t: () => oF,
      v: () => hF,
      x: () => vF
    });
    const HF = ["forest", "desert", "water", "night", "cave"];
    const oF = {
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
      vF = ["popular", "updated", "newest"],
      WF = 3,
      tF = 32,
      KF = 300;

    function zF(FF, jF) {
      return FF.slice(0, jF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const CF = 64,
      qF = 512,
      gF = 18e5;

    function iF(FF) {
      const jF = FF,
        pF = null === jF || void 0 === jF ? void 0 : jF.files;
      return "number" === typeof(null === jF || void 0 === jF ? void 0 : jF.apiVersion) && "string" === typeof jF.name && (null === jF.author || "string" === typeof jF.author) && (void 0 === jF.keepCircleShadows || "boolean" === typeof jF.keepCircleShadows) && "object" === typeof pF && null !== pF && Object.values(pF).every((FF => "string" === typeof FF))
    }
    const lF = "Bloxdhub",
      sF = "https://bloxdhub.com/shaders";

    function ZF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const yF = "Screenshot generation failed.",
      JF = "Its screenshots couldn't be generated:";

    function RF(FF) {
      var jF;
      return FF === yF || null !== (jF = null === FF || void 0 === FF ? void 0 : FF.startsWith(JF)) && void 0 !== jF && jF
    }

    function DF(FF, jF) {
      return `shaderPacks/${FF}/${jF}.json`
    }

    function hF(FF, jF, pF, HF) {
      return null === jF.renderId ? bF(FF, jF.baselineVersion, pF, HF) : `${FF}/${function(FF,jF,pF,HF){return`shaderPacks/${FF}/${jF}/${pF}-${HF}.webp`}(jF.packId,jF.renderId,pF,HF)}`
    }

    function bF(FF, jF, pF, HF) {
      return `${FF}/${function(FF,jF,pF){return`shaderPacks/baseline/${FF}/${jF}-${pF}.webp`}(jF,pF,HF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);