export const id = 153;
export const ids = [153];
export const modules = {
  43077: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ShaderPackCategory: () => UX
    });
    var fX = CX(58),
      aX = CX(1676),
      nX = CX(1590),
      AX = CX(1665),
      oX = CX(1275),
      iX = CX(104),
      LX = CX(23),
      cX = CX(1803),
      dX = CX(7582),
      hX = CX(369),
      PX = CX(7633),
      GX = CX(7625),
      NX = CX(7642),
      eX = CX(7529),
      bX = CX(5869),
      QX = CX(5915),
      TX = CX(7580),
      uX = CX(4699);

    function jX(XX, RX) {
      const CX = (0, PX.storedPackOutcome)(XX, RX);
      return "none" !== CX.kind || "noCompiler" === CX.reason
    }
    var SX = CX(1189),
      zX = CX.n(SX),
      WX = CX(5922),
      ZX = CX(1482),
      JX = CX(7571),
      pX = CX(1373);
    const BX = {
      ready: "shaderPack:statusReady",
      readyAfterReload: "shaderPack:statusReadyAfterReload",
      noWebGpu: "shaderPack:statusNoWebGpu",
      offNoWebGpu: "shaderPack:statusOffNoWebGpu",
      failed: "shaderPack:statusFailed",
      failedRecheck: "shaderPack:statusFailedRecheck",
      wrongApiVersion: "shaderPack:statusWrongApiVersion",
      checking: "shaderPack:statusChecking",
      unchecked: "shaderPack:statusUnchecked",
      noCompiler: "shaderPack:statusNoCompiler"
    };

    function VX(XX, RX) {
      return "failedRecheck" === XX && RX.listing ? "shaderPack:statusFailedRecheckListed" : BX[XX]
    }

    function MX(XX) {
      let {
        stored: RX,
        checking: CX,
        webGpuUsable: fX,
        changePending: aX,
        compiler: nX,
        t: AX
      } = XX;
      const oX = function(XX, RX, CX, fX, aX) {
          const nX = (0, PX.storedPackOutcome)(XX, aX);
          return "none" === nX.kind ? "noCompiler" === nX.reason ? RX ? "checking" : "noCompiler" : "otherApiVersion" === nX.reason ? "wrongApiVersion" : "failed" : (0, uX.g)() ? "harnessBuild" : "blocked" === nX.kind ? (0, PX.shaderPackNeedsCheck)(XX, aX) ? RX ? "checking" : !1 === CX ? "noWebGpu" : "unchecked" : "failedRecheck" : !1 === CX ? "offNoWebGpu" : fX ? "readyAfterReload" : "ready"
        }(RX, CX, fX, aX, nX),
        iX = "failed" === oX || "failedRecheck" === oX,
        LX = iX || "wrongApiVersion" === oX || "noCompiler" === oX,
        cX = "ready" === oX || "readyAfterReload" === oX ? RX.validation.offInStrict : [];
      return (0, pX.jsxs)(pX.Fragment, {
        children: [(0, pX.jsxs)("div", {
          className: zX()("ShaderPackStatus", {
            Ready: "ready" === oX,
            Failed: LX
          }),
          children: ["ready" === oX && (0, pX.jsx)(ZX.c, {
            name: "circle-check"
          }), LX && (0, pX.jsx)(ZX.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === oX ? (0, uX.d)() : AX(VX(oX, RX), {
            packVersion: String(RX.manifest.apiVersion),
            version: String(WX.b)
          })]
        }), iX && (0, pX.jsx)(JX.c, {
          diagnostics: RX.validation.errors,
          more: RX.validation.moreErrors,
          t: AX
        }), cX.length > 0 && (0, pX.jsxs)(pX.Fragment, {
          children: [(0, pX.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, pX.jsx)(ZX.c, {
              name: "triangle-exclamation"
            }), AX("shaderPack:offInStrict")]
          }), (0, pX.jsx)(JX.c, {
            diagnostics: cX,
            t: AX
          })]
        })]
      })
    }

    function UX(XX) {
      let {
        setApplySettingsCallback: RX
      } = XX;
      const {
        t: CX
      } = (0, oX.E)(), [aX, AX] = (0, fX.useState)(null), [LX, cX] = (0, fX.useState)(null), [uX, SX] = (0, fX.useState)(null), [zX] = (0, fX.useState)(hX.h), [WX, ZX] = (0, fX.useState)(!0), [JX, BX] = (0, fX.useState)(!1), {
        loading: VX,
        error: UX,
        setError: xX,
        onFiles: yX
      } = (0, TX.g)((async XX => {
        const RX = await (0, dX.loadPageShaderPackCompiler)();
        if (!RX) return void xX(CX("shaderPack:compilerUnavailable"));
        cX(RX);
        const fX = (0, PX.toStoredShaderPack)(XX, await (0, GX.f)(RX, XX.files));
        await (0, PX.saveShaderPack)(fX, RX) ? (AX(fX), kX(aX, fX, RX)) : xX(CX("shaderPack:saveFailed"))
      }));

      function kX(XX, CX, fX) {
        (function(XX, RX, CX, fX) {
          return CX || jX(XX, fX) || jX(RX, fX)
        })(XX, CX, (0, PX.isShaderPackChangePending)(), fX) && ((0, PX.markShaderPackChangePending)(), RX((() => bX.l)))
      }
      return (0, fX.useEffect)((() => {
        let XX = !1;
        return async function() {
          const RX = (0, iX.hasUsableWebGpuAdapter)(),
            CX = await (0, NX.f)();
          if (XX) return;
          AX(CX), BX(!0), ZX(!1);
          const fX = null !== CX ? (0, dX.loadPageShaderPackCompiler)() : null,
            aX = await RX;
          if (XX) return;
          SX(aX);
          const nX = await fX;
          if (!XX && (cX(nX), null !== CX && aX && null !== nX && (0, PX.shaderPackNeedsCheck)(CX, nX))) {
            const RX = await (0, GX.d)(CX, nX);
            XX || AX((XX => XX === CX ? RX : XX))
          }
        }().catch((RX => {
          console.error("Failed to load the stored shader pack", RX), XX || xX(CX("shaderPack:unexpectedError"))
        })).finally((() => {
          XX || (ZX(!1), BX(!1))
        })), () => {
          XX = !0
        }
      }), []), (0, pX.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, pX.jsx)("div", {
          className: "ShaderPackIntro",
          children: CX("shaderPack:intro")
        }), (0, pX.jsx)(FX, {
          to: eX.L,
          className: "ShaderPackBrowseLink",
          children: (0, pX.jsx)(nX.n, {
            className: "ShaderPackBrowseButton",
            children: CX("shaderPackListing:browse")
          })
        }), !1 === uX && (0, pX.jsx)("div", {
          className: "SettingsBoxWarning",
          children: CX(zX ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== UX && (0, pX.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [CX("general:error"), ": ", UX]
        }), aX && (0, pX.jsxs)("div", {
          className: "SettingBox ShaderPackSummary",
          children: [(0, pX.jsxs)("div", {
            className: "ShaderPackSummaryHeader",
            children: [(0, pX.jsxs)("div", {
              children: [(0, pX.jsx)("div", {
                className: "ShaderPackName",
                children: aX.manifest.name
              }), aX.manifest.author && (0, pX.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, QX.g)(CX, "shaderPack:byAuthor", {
                  author: aX.manifest.author
                })
              }), aX.manifest.description && (0, pX.jsx)("div", {
                className: "ShaderPackDescription",
                children: aX.manifest.description
              }), aX.listing && (0, pX.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, pX.jsx)(FX, {
                  to: (0, eX.N)(aX.listing.packId),
                  className: "ShaderPackListingLink",
                  children: CX("shaderPackListing:openPackPage")
                })
              })]
            }), (0, pX.jsx)(nX.K, {
              disabled: WX || VX,
              onClick: async function() {
                ZX(!0), xX(null), await (0, PX.removeShaderPack)(), AX(null), ZX(!1), kX(aX, null, LX)
              },
              children: CX("shaderPack:removePack")
            })]
          }), (0, pX.jsx)(MX, {
            stored: aX,
            checking: JX,
            webGpuUsable: uX,
            changePending: (0, PX.isShaderPackChangePending)(),
            compiler: LX,
            t: CX
          })]
        }), (0, pX.jsx)(TX.c, {
          busy: WX || VX || JX,
          disabled: WX || VX || JX || !0 !== uX,
          onFiles: yX
        })]
      })
    }

    function FX(XX) {
      let {
        to: RX,
        className: CX,
        children: fX
      } = XX;
      const {
        gameState: nX
      } = (0, LX.n)(["gameState"]), {
        pathname: oX,
        search: iX
      } = (0, aX.r)(), dX = "landingPage" !== nX && "studio" !== nX;
      return (0, pX.jsx)(AX.LinkPreserveSearch, {
        to: RX,
        className: CX,
        target: dX ? "_blank" : void 0,
        onClick: () => {
          dX || ((0, eX.C)(`${oX}${iX}`), (0, cX.f)())
        },
        children: fX
      })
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