export const id = 151;
export const ids = [151];
export const modules = {
  43683: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      ShaderPackCategory: () => NF
    });
    var HF = pF(51),
      oF = pF(1665),
      vF = pF(1314),
      WF = pF(84),
      tF = pF(7960),
      KF = pF(332),
      zF = pF(7993),
      CF = pF(7989),
      qF = pF(4123),
      gF = pF(35804),
      iF = pF(4127),
      lF = pF(7911),
      sF = pF(6274),
      ZF = pF(4474),
      yF = pF(6312),
      JF = pF(4094);
    const RF = ["none", ...gF.SHADER_PACK_PRESETS, "custom"];

    function DF(FF) {
      return null === FF ? "none" : (0, gF.isShaderPackPreset)(FF.preset) ? FF.preset : "custom"
    }

    function hF(FF, jF) {
      return FF ? "checking" : !1 === jF ? "noWebGpu" : "unchecked"
    }

    function bF(FF, jF) {
      const pF = (0, zF.storedPackOutcome)(FF, jF);
      return "none" !== pF.kind || "noCompiler" === pF.reason
    }
    var OF = pF(1429);
    const YF = {
      none: {
        title: "shaderPack:choiceNone",
        subtitle: "shaderPack:noneSubtitle"
      },
      low: {
        title: "shaderPack:choiceLow",
        subtitle: "shaderPack:lowSubtitle"
      },
      high: {
        title: "shaderPack:choiceHigh",
        subtitle: "shaderPack:highSubtitle"
      },
      ultra: {
        title: "shaderPack:choiceUltra",
        subtitle: "shaderPack:ultraSubtitle"
      },
      custom: {
        title: "shaderPack:choiceCustom",
        subtitle: "shaderPack:customSubtitle"
      }
    };

    function XF(FF) {
      let {
        value: jF,
        onChange: pF,
        busy: HF,
        presetsDisabled: oF,
        ownPackName: vF,
        t: WF
      } = FF;
      const tF = RF.map((FF => {
        const jF = YF[FF];
        return {
          value: FF,
          label: (0, OF.jsxs)(OF.Fragment, {
            children: [(0, OF.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: WF(jF.title)
            }), (0, OF.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === FF && null !== vF ? (0, yF.g)(WF, "shaderPack:customSubtitlePack", {
                name: vF
              }) : WF(jF.subtitle)
            })]
          }),
          disabled: HF || (0, gF.isShaderPackPreset)(FF) && oF
        }
      }));
      return (0, OF.jsx)(ZF.c, {
        className: "ShaderPackChoices",
        options: tF,
        value: jF,
        onChange: pF,
        ariaLabel: WF("settingsMenu:shaderPack")
      })
    }
    var QF = pF(7947),
      mF = pF(1742),
      IF = pF(1730),
      MF = pF(20),
      TF = pF(1866),
      LF = pF(95);

    function xF() {
      const {
        gameState: FF
      } = (0, MF.p)(["gameState"]);
      return "landingPage" !== FF && "studio" !== FF
    }

    function fF() {
      const {
        pathname: FF,
        search: jF
      } = (0, mF.q)();
      return () => {
        (0, lF.B)(`${FF}${jF}`), (0, TF.c)()
      }
    }

    function aF(FF) {
      let {
        to: jF,
        className: pF,
        children: HF
      } = FF;
      const oF = xF(),
        vF = fF();
      return (0, OF.jsx)(IF.LinkPreserveSearch, {
        to: jF,
        className: pF,
        target: oF ? "_blank" : void 0,
        onClick: () => {
          oF || vF()
        },
        children: HF
      })
    }
    var VF = pF(1233),
      EF = pF.n(VF),
      dF = pF(4103),
      nF = pF(1550),
      BF = pF(7943);
    const AF = {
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
      },
      UF = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function eF(FF, jF) {
      const pF = void 0 !== jF.preset ? UF[FF] : void 0;
      return void 0 !== pF ? pF : "failedRecheck" === FF && jF.listing ? "shaderPack:statusFailedRecheckListed" : AF[FF]
    }

    function GF(FF) {
      let {
        stored: jF,
        checking: pF,
        webGpuUsable: HF,
        changePending: oF,
        compiler: vF,
        t: WF
      } = FF;
      const tF = function(FF, jF, pF, HF, oF) {
          const vF = (0, zF.storedPackOutcome)(FF, oF);
          return "none" === vF.kind ? "noCompiler" === vF.reason ? jF ? "checking" : "noCompiler" : "presetOff" === vF.reason ? (0, zF.shaderPackNeedsCheck)(FF, oF) ? hF(jF, pF) : "failedRecheck" : "otherApiVersion" === vF.reason ? "wrongApiVersion" : "failed" : (0, JF.d)() ? "harnessBuild" : "blocked" === vF.kind ? (0, zF.shaderPackNeedsCheck)(FF, oF) ? hF(jF, pF) : "failedRecheck" : !1 === pF ? "offNoWebGpu" : HF ? "readyAfterReload" : "ready"
        }(jF, pF, HF, oF, vF),
        KF = "failed" === tF || "failedRecheck" === tF,
        CF = KF || "wrongApiVersion" === tF || "noCompiler" === tF,
        qF = "ready" === tF || "readyAfterReload" === tF ? jF.validation.offInStrict : [];
      return (0, OF.jsxs)(OF.Fragment, {
        children: [(0, OF.jsxs)("div", {
          className: EF()("ShaderPackStatus", {
            Ready: "ready" === tF,
            Failed: CF
          }),
          children: ["ready" === tF && (0, OF.jsx)(nF.e, {
            name: "circle-check"
          }), CF && (0, OF.jsx)(nF.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === tF ? (0, JF.b)() : WF(eF(tF, jF), {
            packVersion: String(jF.manifest.apiVersion),
            version: String(dF.b)
          })]
        }), KF && (0, OF.jsx)(BF.d, {
          diagnostics: jF.validation.errors,
          more: jF.validation.moreErrors,
          t: WF
        }), qF.length > 0 && (0, OF.jsxs)(OF.Fragment, {
          children: [(0, OF.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, OF.jsx)(nF.e, {
              name: "triangle-exclamation"
            }), WF("shaderPack:offInStrict")]
          }), (0, OF.jsx)(BF.d, {
            diagnostics: qF,
            t: WF
          })]
        })]
      })
    }
    var SF = pF(1692),
      wF = pF(796),
      cF = pF(807);

    function uF(FF) {
      let {
        onResume: jF,
        t: pF
      } = FF;
      return (0, OF.jsxs)("div", {
        className: "ShaderPackPaused",
        children: [(0, OF.jsx)("div", {
          className: "ShaderPackStatus",
          children: pF("shaderPack:pausedOnIos")
        }), (0, OF.jsx)(oF.l, {
          onClick: jF,
          children: pF("shaderPack:turnBackOn")
        })]
      })
    }

    function rF(FF) {
      let {
        pack: jF,
        keptAside: pF,
        removeDisabled: HF,
        tV: vF,
        onResume: WF,
        t: tF,
        ...KF
      } = FF;
      const {
        name: zF,
        author: CF,
        description: qF
      } = jF.manifest;
      return (0, OF.jsxs)("div", {
        className: EF()("SettingBox ShaderPackSummary", {
          KeptAside: pF
        }),
        children: [(0, OF.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, OF.jsxs)("div", {
            children: [(0, OF.jsx)("div", {
              className: "ShaderPackName",
              children: zF
            }), CF && (0, OF.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, yF.g)(tF, "shaderPack:byAuthor", {
                author: CF
              })
            }), qF && (0, OF.jsx)("div", {
              className: "ShaderPackDescription",
              children: qF
            }), jF.listing && (0, OF.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, OF.jsx)(aF, {
                to: (0, lF.U)(jF.listing.packId),
                className: "ShaderPackListingLink",
                children: tF("shaderPackListing:openPackPage")
              })
            })]
          }), (0, OF.jsx)(oF.L, {
            disabled: HF,
            onClick: vF,
            children: tF("shaderPack:removePack")
          })]
        }), !pF && void 0 !== WF && (0, OF.jsx)(uF, {
          onResume: WF,
          t: tF
        }), !pF && void 0 === WF && (0, OF.jsx)(GF, {
          stored: jF,
          t: tF,
          ...KF
        })]
      })
    }
    const kF = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function PF(FF) {
      return null !== FF && void 0 === FF.preset ? FF : null
    }

    function NF(FF) {
      var jF;
      let {
        setApplySettingsCallback: pF
      } = FF;
      const {
        t: ZF
      } = (0, vF.C)(), yF = function() {
        const FF = xF(),
          jF = fF(),
          pF = (0, IF.useNavigatePreserveSearch)();
        return HF => {
          FF ? window.open(LF.currentUrl.mergeSearchParamsInto(HF), "_blank", "noopener") : (jF(), pF(HF))
        }
      }(), [JF, RF] = (0, HF.useState)(null), [hF, YF] = (0, HF.useState)(null), [mF, MF] = (0, HF.useState)(null), [TF, VF] = (0, HF.useState)(null), [EF] = (0, HF.useState)(KF.l), [dF, nF] = (0, HF.useState)(!0), [BF, AF] = (0, HF.useState)(!1), [UF, eF] = (0, HF.useState)(cF.j), [NF, Fj] = (0, HF.useState)(null), {
        loading: jj,
        error: pj,
        setError: Hj,
        onFiles: oj
      } = (0, QF.f)((async FF => {
        const jF = await (0, tF.loadPageShaderPackCompiler)();
        if (!jF) return void Hj(ZF("shaderPack:compilerUnavailable"));
        MF(jF);
        const pF = (0, zF.toStoredShaderPack)(FF, await (0, CF.f)(jF, FF.files));
        (0, iF.noteShaderPackChosen)(), await (0, zF.saveShaderPack)(pF, jF) ? (YF(null), RF(pF), eF(!1), vj(UF ? null : JF, pF, jF)) : Hj(ZF("shaderPack:saveFailed"))
      }));

      function vj(FF, jF, HF) {
        (function(FF, jF, pF, HF) {
          return pF || bF(FF, HF) || bF(jF, HF)
        })(FF, jF, (0, zF.isShaderPackChangePending)(), HF) && ((0, zF.markShaderPackChangePending)(), pF((() => sF.j)))
      }

      function Wj() {
        (0, SF.reportAnalyticsClick)({
          id: "settings.shader_pack_resume",
          value: (0, wF.b)()
        }), (0, cF.p)(), eF(!1), (0, zF.markShaderPackChangePending)(), pF((() => sF.j))
      }
      async function tj(FF, jF) {
        nF(!0), Fj(FF), Hj(null), (0, iF.noteShaderPackChosen)();
        try {
          await jF()
        } catch (pF) {
          console.error("Failed to change the shader pack", pF), Hj(ZF("shaderPack:unexpectedError"))
        } finally {
          nF(!1), Fj(null)
        }
      }(0, HF.useEffect)((() => {
        let FF = !1;
        return async function() {
          const jF = (0, WF.hasUsableWebGpuAdapter)(),
            [pF, HF] = await Promise.all([(0, qF.f)(), (0, zF.loadOwnShaderPack)()]);
          if (FF) return;
          RF(pF), YF(HF), AF(!0), nF(!1);
          const oF = null !== pF ? (0, tF.loadPageShaderPackCompiler)() : null,
            vF = await jF;
          if (FF) return;
          VF(vF);
          const KF = await oF;
          if (FF) return;
          if (MF(KF), null === pF || null === KF) return;
          const iF = await (0, gF.withCurrentPreset)(pF, KF),
            lF = vF && (0, zF.shaderPackNeedsCheck)(iF, KF) ? await (0, CF.c)(iF, KF) : iF;
          FF || lF === pF || RF((FF => FF === pF ? lF : FF))
        }().catch((jF => {
          console.error("Failed to load the stored shader pack", jF), FF || Hj(ZF("shaderPack:unexpectedError"))
        })).finally((() => {
          FF || (nF(!1), AF(!1))
        })), () => {
          FF = !0
        }
      }), []);
      const Kj = null !== NF && void 0 !== NF ? NF : dF ? null : DF(JF),
        zj = PF(JF),
        Cj = null !== zj && void 0 !== zj ? zj : hF,
        qj = {
          checking: BF,
          webGpuUsable: TF,
          changePending: (0, zF.isShaderPackChangePending)() || (0, cF.d)(),
          compiler: mF,
          t: ZF
        };
      return (0, OF.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, OF.jsx)("div", {
          className: "ShaderPackIntro",
          children: ZF("shaderPack:intro")
        }), (0, OF.jsx)(XF, {
          value: Kj,
          onChange: function(FF) {
            const jF = DF(JF);
            FF !== jF && ("custom" === FF && null === hF || (0, SF.reportAnalyticsClick)({
              id: kF[FF],
              value: jF
            }), "custom" !== FF ? function(FF) {
              tj(FF, (async () => {
                let jF = mF,
                  pF = null;
                if ("none" !== FF) {
                  if (jF = await (0, tF.loadPageShaderPackCompiler)(), !jF) return void Hj(ZF("shaderPack:compilerUnavailable"));
                  MF(jF);
                  const HF = await (0, gF.loadShaderPackPreset)(FF);
                  pF = (0, gF.toStoredPreset)(HF, await (0, CF.f)(jF, HF.files), FF)
                }
                if (!await (0, zF.switchShaderPack)(pF, jF)) return void Hj(ZF("shaderPack:saveFailed"));
                const HF = PF(JF);
                null !== HF && YF(HF), RF(pF), null !== pF && eF(!1), vj(UF ? null : JF, pF, jF)
              }))
            }(FF) : null !== hF ? tj("custom", (async () => {
              const FF = null !== mF && void 0 !== mF ? mF : await (0, tF.loadPageShaderPackCompiler)();
              MF(FF);
              const jF = await (0, zF.restoreOwnShaderPack)(FF);
              if (null !== jF) {
                if (YF(null), RF(jF), eF(!1), vj(UF ? null : JF, jF, FF), TF && null !== FF && (0, zF.shaderPackNeedsCheck)(jF, FF)) {
                  AF(!0);
                  try {
                    const pF = await (0, CF.c)(jF, FF);
                    RF((FF => FF === jF ? pF : FF))
                  } finally {
                    AF(!1)
                  }
                }
              } else Hj(ZF("shaderPack:saveFailed"))
            })) : yF(lF.P))
          },
          busy: dF || jj,
          presetsDisabled: BF || !0 !== TF,
          ownPackName: null !== (jF = null === Cj || void 0 === Cj ? void 0 : Cj.manifest.name) && void 0 !== jF ? jF : null,
          t: ZF
        }), !1 === TF && (0, OF.jsx)("div", {
          className: "SettingsBoxWarning",
          children: ZF(EF ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== pj && (0, OF.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [ZF("general:error"), ": ", pj]
        }), (0, gF.isShaderPackPreset)(Kj) && (0, OF.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: UF && null === NF ? (0, OF.jsx)(uF, {
            onResume: Wj,
            t: ZF
          }) : (null === JF || void 0 === JF ? void 0 : JF.preset) === Kj && null === NF ? (0, OF.jsx)(GF, {
            stored: JF,
            ...qj
          }) : (0, OF.jsx)("div", {
            className: "ShaderPackStatus",
            children: ZF("shaderPack:statusChecking")
          })
        }), (0, OF.jsx)(aF, {
          to: lF.P,
          className: "ShaderPackBrowseLink",
          children: (0, OF.jsx)(oF.l, {
            className: "ShaderPackBrowseButton",
            children: ZF("shaderPackListing:browse")
          })
        }), Cj && (0, OF.jsx)(rF, {
          pack: Cj,
          keptAside: null === zj,
          removeDisabled: dF || jj,
          tV: function() {
            return tj(null, (async () => {
              if (null === PF(JF)) return await (0, zF.forgetOwnShaderPack)(), void YF(null);
              await (0, zF.removeShaderPack)(), RF(null), vj(UF ? null : JF, null, mF)
            }))
          },
          onResume: UF ? Wj : void 0,
          ...qj
        }), (0, OF.jsx)(QF.e, {
          busy: dF || jj || BF,
          disabled: dF || jj || BF || !0 !== TF,
          onFiles: oj
        })]
      })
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
  35804: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      SHADER_PACK_PRESETS: () => vF,
      isShaderPackPreset: () => WF,
      loadShaderPackPreset: () => tF,
      toStoredPreset: () => KF,
      withCurrentPreset: () => zF
    });
    var HF = pF(7956),
      oF = pF(7993);
    const vF = ["low", "high", "ultra"];

    function WF(FF) {
      return vF.includes(FF)
    }
    async function tF(FF) {
      const {
        PRESET_SOURCES: jF
      } = await pF.e(227).then((() => pF(35812)));
      return (0, HF.e)(jF[FF])
    }

    function KF(FF, jF, pF) {
      return {
        ...(0, oF.toStoredShaderPack)(FF, jF),
        preset: pF
      }
    }
    async function zF(FF, jF) {
      if (!WF(FF.preset)) return FF;
      let pF;
      try {
        pF = KF(await tF(FF.preset), null, FF.preset)
      } catch (HF) {
        return console.error(`Failed to load shader pack preset ${FF.preset}`, HF), FF
      }
      return function(FF, jF) {
        const pF = Object.keys(FF.files);
        return JSON.stringify(FF.manifest) === JSON.stringify(jF.manifest) && pF.length === Object.keys(jF.files).length && pF.every((pF => Object.hasOwn(jF.files, pF) && FF.files[pF] === jF.files[pF]))
      }(FF, pF) ? FF : await (0, oF.replaceShaderPack)(FF, pF, jF) ? pF : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), FF)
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