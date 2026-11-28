export const id = 153;
export const ids = [153];
export const modules = {
  43041: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ShaderPackCategory: () => VJ
    });
    var eJ = cJ(45),
      sJ = cJ(1623),
      nJ = cJ(1536),
      WJ = cJ(1610),
      PJ = cJ(1201),
      xJ = cJ(80),
      FJ = cJ(16),
      iJ = cJ(1748),
      hJ = cJ(7683),
      SJ = cJ(351),
      RJ = cJ(7726),
      CJ = cJ(7717),
      tJ = cJ(7729),
      gJ = cJ(7630),
      pJ = cJ(6009),
      qJ = cJ(6036),
      jJ = cJ(7678),
      IJ = cJ(4783);

    function wJ(JJ, ZJ) {
      const cJ = (0, RJ.storedPackOutcome)(JJ, ZJ);
      return "none" !== cJ.kind || "noCompiler" === cJ.reason
    }
    var LJ = cJ(1116),
      AJ = cJ.n(LJ),
      bJ = cJ(6039),
      EJ = cJ(1409),
      HJ = cJ(7674),
      aJ = cJ(1317);
    const vJ = {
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

    function zJ(JJ, ZJ) {
      return "failedRecheck" === JJ && ZJ.listing ? "shaderPack:statusFailedRecheckListed" : vJ[JJ]
    }

    function QJ(JJ) {
      let {
        stored: ZJ,
        checking: cJ,
        webGpuUsable: eJ,
        changePending: sJ,
        compiler: nJ,
        t: WJ
      } = JJ;
      const PJ = function(JJ, ZJ, cJ, eJ, sJ) {
          const nJ = (0, RJ.storedPackOutcome)(JJ, sJ);
          return "none" === nJ.kind ? "noCompiler" === nJ.reason ? ZJ ? "checking" : "noCompiler" : "otherApiVersion" === nJ.reason ? "wrongApiVersion" : "failed" : (0, IJ.g)() ? "harnessBuild" : "blocked" === nJ.kind ? (0, RJ.shaderPackNeedsCheck)(JJ, sJ) ? ZJ ? "checking" : !1 === cJ ? "noWebGpu" : "unchecked" : "failedRecheck" : !1 === cJ ? "offNoWebGpu" : eJ ? "readyAfterReload" : "ready"
        }(ZJ, cJ, eJ, sJ, nJ),
        xJ = "failed" === PJ || "failedRecheck" === PJ,
        FJ = xJ || "wrongApiVersion" === PJ || "noCompiler" === PJ,
        iJ = "ready" === PJ || "readyAfterReload" === PJ ? ZJ.validation.offInStrict : [];
      return (0, aJ.jsxs)(aJ.Fragment, {
        children: [(0, aJ.jsxs)("div", {
          className: AJ()("ShaderPackStatus", {
            Ready: "ready" === PJ,
            Failed: FJ
          }),
          children: ["ready" === PJ && (0, aJ.jsx)(EJ.e, {
            name: "circle-check"
          }), FJ && (0, aJ.jsx)(EJ.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === PJ ? (0, IJ.d)() : WJ(zJ(PJ, ZJ), {
            packVersion: String(ZJ.manifest.apiVersion),
            version: String(bJ.d)
          })]
        }), xJ && (0, aJ.jsx)(HJ.d, {
          diagnostics: ZJ.validation.errors,
          more: ZJ.validation.moreErrors,
          t: WJ
        }), iJ.length > 0 && (0, aJ.jsxs)(aJ.Fragment, {
          children: [(0, aJ.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, aJ.jsx)(EJ.e, {
              name: "triangle-exclamation"
            }), WJ("shaderPack:offInStrict")]
          }), (0, aJ.jsx)(HJ.d, {
            diagnostics: iJ,
            t: WJ
          })]
        })]
      })
    }

    function VJ(JJ) {
      let {
        setApplySettingsCallback: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, PJ.y)(), [sJ, WJ] = (0, eJ.useState)(null), [FJ, iJ] = (0, eJ.useState)(null), [IJ, LJ] = (0, eJ.useState)(null), [AJ] = (0, eJ.useState)(SJ.o), [bJ, EJ] = (0, eJ.useState)(!0), [HJ, vJ] = (0, eJ.useState)(!1), {
        loading: zJ,
        error: VJ,
        setError: kJ,
        onFiles: dJ
      } = (0, jJ.f)((async JJ => {
        const ZJ = await (0, hJ.loadPageShaderPackCompiler)();
        if (!ZJ) return void kJ(cJ("shaderPack:compilerUnavailable"));
        iJ(ZJ);
        const eJ = (0, RJ.toStoredShaderPack)(JJ, await (0, CJ.g)(ZJ, JJ.files));
        await (0, RJ.saveShaderPack)(eJ, ZJ) ? (WJ(eJ), MJ(sJ, eJ, ZJ)) : kJ(cJ("shaderPack:saveFailed"))
      }));

      function MJ(JJ, cJ, eJ) {
        (function(JJ, ZJ, cJ, eJ) {
          return cJ || wJ(JJ, eJ) || wJ(ZJ, eJ)
        })(JJ, cJ, (0, RJ.isShaderPackChangePending)(), eJ) && ((0, RJ.markShaderPackChangePending)(), ZJ((() => pJ.h)))
      }
      return (0, eJ.useEffect)((() => {
        let JJ = !1;
        return async function() {
          const ZJ = (0, xJ.hasUsableWebGpuAdapter)(),
            cJ = await (0, tJ.f)();
          if (JJ) return;
          WJ(cJ), vJ(!0), EJ(!1);
          const eJ = null !== cJ ? (0, hJ.loadPageShaderPackCompiler)() : null,
            sJ = await ZJ;
          if (JJ) return;
          LJ(sJ);
          const nJ = await eJ;
          if (!JJ && (iJ(nJ), null !== cJ && sJ && null !== nJ && (0, RJ.shaderPackNeedsCheck)(cJ, nJ))) {
            const ZJ = await (0, CJ.c)(cJ, nJ);
            JJ || WJ((JJ => JJ === cJ ? ZJ : JJ))
          }
        }().catch((ZJ => {
          console.error("Failed to load the stored shader pack", ZJ), JJ || kJ(cJ("shaderPack:unexpectedError"))
        })).finally((() => {
          JJ || (EJ(!1), vJ(!1))
        })), () => {
          JJ = !0
        }
      }), []), (0, aJ.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, aJ.jsx)("div", {
          className: "ShaderPackIntro",
          children: cJ("shaderPack:intro")
        }), (0, aJ.jsx)(GJ, {
          to: gJ.W,
          className: "ShaderPackBrowseLink",
          children: (0, aJ.jsx)(nJ.o, {
            className: "ShaderPackBrowseButton",
            children: cJ("shaderPackListing:browse")
          })
        }), !1 === IJ && (0, aJ.jsx)("div", {
          className: "SettingsBoxWarning",
          children: cJ(AJ ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== VJ && (0, aJ.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [cJ("general:error"), ": ", VJ]
        }), sJ && (0, aJ.jsxs)("div", {
          className: "SettingBox ShaderPackSummary",
          children: [(0, aJ.jsxs)("div", {
            className: "ShaderPackSummaryHeader",
            children: [(0, aJ.jsxs)("div", {
              children: [(0, aJ.jsx)("div", {
                className: "ShaderPackName",
                children: sJ.manifest.name
              }), sJ.manifest.author && (0, aJ.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, qJ.g)(cJ, "shaderPack:byAuthor", {
                  author: sJ.manifest.author
                })
              }), sJ.manifest.description && (0, aJ.jsx)("div", {
                className: "ShaderPackDescription",
                children: sJ.manifest.description
              }), sJ.listing && (0, aJ.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, aJ.jsx)(GJ, {
                  to: (0, gJ.$)(sJ.listing.packId),
                  className: "ShaderPackListingLink",
                  children: cJ("shaderPackListing:openPackPage")
                })
              })]
            }), (0, aJ.jsx)(nJ.S, {
              disabled: bJ || zJ,
              onClick: async function() {
                EJ(!0), kJ(null), await (0, RJ.removeShaderPack)(), WJ(null), EJ(!1), MJ(sJ, null, FJ)
              },
              children: cJ("shaderPack:removePack")
            })]
          }), (0, aJ.jsx)(QJ, {
            stored: sJ,
            checking: HJ,
            webGpuUsable: IJ,
            changePending: (0, RJ.isShaderPackChangePending)(),
            compiler: FJ,
            t: cJ
          })]
        }), (0, aJ.jsx)(jJ.b, {
          busy: bJ || zJ || HJ,
          disabled: bJ || zJ || HJ || !0 !== IJ,
          onFiles: dJ
        })]
      })
    }

    function GJ(JJ) {
      let {
        to: ZJ,
        className: cJ,
        children: eJ
      } = JJ;
      const {
        gameState: nJ
      } = (0, FJ.n)(["gameState"]), {
        pathname: PJ,
        search: xJ
      } = (0, sJ.q)(), hJ = "landingPage" !== nJ && "studio" !== nJ;
      return (0, aJ.jsx)(WJ.LinkPreserveSearch, {
        to: ZJ,
        className: cJ,
        target: hJ ? "_blank" : void 0,
        onClick: () => {
          hJ || ((0, gJ.L)(`${PJ}${xJ}`), (0, iJ.f)())
        },
        children: eJ
      })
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