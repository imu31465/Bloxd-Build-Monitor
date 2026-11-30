export const id = 148;
export const ids = [148];
export const modules = {
  43405: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ShaderPackCategory: () => TC
    });
    var oC = lC(81),
      aC = lC(1767),
      PC = lC(1700),
      AC = lC(1763),
      KC = lC(1312),
      LC = lC(125),
      vC = lC(22),
      bC = lC(1885),
      cC = lC(7851),
      hC = lC(359),
      kC = lC(7886),
      QC = lC(7882),
      rC = lC(7893),
      yC = lC(7792),
      iC = lC(6157),
      XC = lC(6189),
      RC = lC(7849),
      EC = lC(4968);

    function xC(CC, DC) {
      const lC = (0, kC.storedPackOutcome)(CC, DC);
      return "none" !== lC.kind || "noCompiler" === lC.reason
    }
    var nC = lC(1214),
      wC = lC.n(nC),
      uC = lC(6198),
      jC = lC(1581),
      SC = lC(7841),
      BC = lC(1431);
    const sC = {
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

    function ZC(CC, DC) {
      return "failedRecheck" === CC && DC.listing ? "shaderPack:statusFailedRecheckListed" : sC[CC]
    }

    function UC(CC) {
      let {
        stored: DC,
        checking: lC,
        webGpuUsable: oC,
        changePending: aC,
        compiler: PC,
        t: AC
      } = CC;
      const KC = function(CC, DC, lC, oC, aC) {
          const PC = (0, kC.storedPackOutcome)(CC, aC);
          return "none" === PC.kind ? "noCompiler" === PC.reason ? DC ? "checking" : "noCompiler" : "otherApiVersion" === PC.reason ? "wrongApiVersion" : "failed" : (0, EC.g)() ? "harnessBuild" : "blocked" === PC.kind ? (0, kC.shaderPackNeedsCheck)(CC, aC) ? DC ? "checking" : !1 === lC ? "noWebGpu" : "unchecked" : "failedRecheck" : !1 === lC ? "offNoWebGpu" : oC ? "readyAfterReload" : "ready"
        }(DC, lC, oC, aC, PC),
        LC = "failed" === KC || "failedRecheck" === KC,
        vC = LC || "wrongApiVersion" === KC || "noCompiler" === KC,
        bC = "ready" === KC || "readyAfterReload" === KC ? DC.validation.offInStrict : [];
      return (0, BC.jsxs)(BC.Fragment, {
        children: [(0, BC.jsxs)("div", {
          className: wC()("ShaderPackStatus", {
            Ready: "ready" === KC,
            Failed: vC
          }),
          children: ["ready" === KC && (0, BC.jsx)(jC.b, {
            name: "circle-check"
          }), vC && (0, BC.jsx)(jC.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === KC ? (0, EC.c)() : AC(ZC(KC, DC), {
            packVersion: String(DC.manifest.apiVersion),
            version: String(uC.d)
          })]
        }), LC && (0, BC.jsx)(SC.e, {
          diagnostics: DC.validation.errors,
          more: DC.validation.moreErrors,
          t: AC
        }), bC.length > 0 && (0, BC.jsxs)(BC.Fragment, {
          children: [(0, BC.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, BC.jsx)(jC.b, {
              name: "triangle-exclamation"
            }), AC("shaderPack:offInStrict")]
          }), (0, BC.jsx)(SC.e, {
            diagnostics: bC,
            t: AC
          })]
        })]
      })
    }

    function TC(CC) {
      let {
        setApplySettingsCallback: DC
      } = CC;
      const {
        t: lC
      } = (0, KC.E)(), [aC, AC] = (0, oC.useState)(null), [vC, bC] = (0, oC.useState)(null), [EC, nC] = (0, oC.useState)(null), [wC] = (0, oC.useState)(hC.o), [uC, jC] = (0, oC.useState)(!0), [SC, sC] = (0, oC.useState)(!1), {
        loading: ZC,
        error: TC,
        setError: MC,
        onFiles: IC
      } = (0, RC.f)((async CC => {
        const DC = await (0, cC.loadPageShaderPackCompiler)();
        if (!DC) return void MC(lC("shaderPack:compilerUnavailable"));
        bC(DC);
        const oC = (0, kC.toStoredShaderPack)(CC, await (0, QC.i)(DC, CC.files));
        await (0, kC.saveShaderPack)(oC, DC) ? (AC(oC), eC(aC, oC, DC)) : MC(lC("shaderPack:saveFailed"))
      }));

      function eC(CC, lC, oC) {
        (function(CC, DC, lC, oC) {
          return lC || xC(CC, oC) || xC(DC, oC)
        })(CC, lC, (0, kC.isShaderPackChangePending)(), oC) && ((0, kC.markShaderPackChangePending)(), DC((() => iC.g)))
      }
      return (0, oC.useEffect)((() => {
        let CC = !1;
        return async function() {
          const DC = (0, LC.hasUsableWebGpuAdapter)(),
            lC = await (0, rC.h)();
          if (CC) return;
          AC(lC), sC(!0), jC(!1);
          const oC = null !== lC ? (0, cC.loadPageShaderPackCompiler)() : null,
            aC = await DC;
          if (CC) return;
          nC(aC);
          const PC = await oC;
          if (!CC && (bC(PC), null !== lC && aC && null !== PC && (0, kC.shaderPackNeedsCheck)(lC, PC))) {
            const DC = await (0, QC.e)(lC, PC);
            CC || AC((CC => CC === lC ? DC : CC))
          }
        }().catch((DC => {
          console.error("Failed to load the stored shader pack", DC), CC || MC(lC("shaderPack:unexpectedError"))
        })).finally((() => {
          CC || (jC(!1), sC(!1))
        })), () => {
          CC = !0
        }
      }), []), (0, BC.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, BC.jsx)("div", {
          className: "ShaderPackIntro",
          children: lC("shaderPack:intro")
        }), (0, BC.jsx)(dC, {
          to: yC.P,
          className: "ShaderPackBrowseLink",
          children: (0, BC.jsx)(PC.k, {
            className: "ShaderPackBrowseButton",
            children: lC("shaderPackListing:browse")
          })
        }), !1 === EC && (0, BC.jsx)("div", {
          className: "SettingsBoxWarning",
          children: lC(wC ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== TC && (0, BC.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [lC("general:error"), ": ", TC]
        }), aC && (0, BC.jsxs)("div", {
          className: "SettingBox ShaderPackSummary",
          children: [(0, BC.jsxs)("div", {
            className: "ShaderPackSummaryHeader",
            children: [(0, BC.jsxs)("div", {
              children: [(0, BC.jsx)("div", {
                className: "ShaderPackName",
                children: aC.manifest.name
              }), aC.manifest.author && (0, BC.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, XC.k)(lC, "shaderPack:byAuthor", {
                  author: aC.manifest.author
                })
              }), aC.manifest.description && (0, BC.jsx)("div", {
                className: "ShaderPackDescription",
                children: aC.manifest.description
              }), aC.listing && (0, BC.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, BC.jsx)(dC, {
                  to: (0, yC.U)(aC.listing.packId),
                  className: "ShaderPackListingLink",
                  children: lC("shaderPackListing:openPackPage")
                })
              })]
            }), (0, BC.jsx)(PC.M, {
              disabled: uC || ZC,
              onClick: async function() {
                jC(!0), MC(null), await (0, kC.removeShaderPack)(), AC(null), jC(!1), eC(aC, null, vC)
              },
              children: lC("shaderPack:removePack")
            })]
          }), (0, BC.jsx)(UC, {
            stored: aC,
            checking: SC,
            webGpuUsable: EC,
            changePending: (0, kC.isShaderPackChangePending)(),
            compiler: vC,
            t: lC
          })]
        }), (0, BC.jsx)(RC.b, {
          busy: uC || ZC || SC,
          disabled: uC || ZC || SC || !0 !== EC,
          onFiles: IC
        })]
      })
    }

    function dC(CC) {
      let {
        to: DC,
        className: lC,
        children: oC
      } = CC;
      const {
        gameState: PC
      } = (0, vC.n)(["gameState"]), {
        pathname: KC,
        search: LC
      } = (0, aC.r)(), cC = "landingPage" !== PC && "studio" !== PC;
      return (0, BC.jsx)(AC.LinkPreserveSearch, {
        to: DC,
        className: lC,
        target: cC ? "_blank" : void 0,
        onClick: () => {
          cC || ((0, yC.E)(`${KC}${LC}`), (0, bC.e)())
        },
        children: oC
      })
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