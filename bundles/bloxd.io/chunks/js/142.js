export const id = 142;
export const ids = [142];
export const modules = {
  45055: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      ShaderPackCategory: () => Tj
    });
    var nU = eU(70),
      FU = eU(1979),
      OU = eU(1527),
      pU = eU(113),
      KU = eU(10387),
      TU = eU(1032),
      wU = eU(5852),
      qU = eU(10423),
      uU = eU(10410),
      AU = eU(5877),
      lU = eU(10417),
      JU = eU(5881),
      WU = eU(5894),
      aU = eU(8070),
      zU = eU(10432),
      fU = eU(10450),
      tU = eU(5158),
      HU = eU(8219),
      DU = eU(5829),
      RU = eU(5835);
    const LU = ["none", ...lU.SHADER_PACK_PRESETS, "custom"];

    function SU(UU, jU) {
      return null === UU && jU ? "low" : function(UU) {
        return null === UU ? "none" : (0, lU.isShaderPackPreset)(UU.preset) ? UU.preset : "custom"
      }(UU)
    }

    function cU(UU, jU, eU) {
      return "low" === UU && RU.d && (eU || null !== jU && (0, RU.f)(jU))
    }

    function NU(UU, jU) {
      return UU ? "checking" : !1 === jU ? "noWebGpu" : "unchecked"
    }

    function XU(UU, jU) {
      const eU = (0, qU.storedPackOutcome)(UU, jU);
      return "none" !== eU.kind || "noCompiler" === eU.reason || "presetOff" === eU.reason && null !== UU && null !== jU && (0, qU.shaderPackNeedsCheck)(UU, jU)
    }
    var oU = eU(1435);
    const EU = {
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

    function BU(UU) {
      let {
        value: jU,
        onChange: eU,
        busy: nU,
        presetsDisabled: FU,
        lowOffered: OU = !1,
        onlyNone: pU,
        ownPackName: KU,
        t: TU
      } = UU;
      const wU = LU.map((UU => {
        const jU = EU[UU];
        return {
          value: UU,
          label: (0, oU.jsxs)(oU.Fragment, {
            children: [(0, oU.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: TU(jU.title)
            }), (0, oU.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === UU && null !== KU ? (0, HU.f)(TU, "shaderPack:customSubtitlePack", {
                name: KU
              }) : TU(jU.subtitle)
            })]
          }),
          disabled: nU || pU && "none" !== UU || (0, lU.isShaderPackPreset)(UU) && FU && !("low" === UU && OU)
        }
      }));
      return (0, oU.jsx)(tU.b, {
        className: "ShaderPackChoices",
        options: wU,
        value: jU,
        onChange: eU,
        ariaLabel: TU("settingsMenu:shaderPack")
      })
    }
    var ZU = eU(10374),
      rU = eU(2051),
      YU = eU(2037),
      IU = eU(15),
      GU = eU(2690),
      hU = eU(2228),
      VU = eU(123),
      yU = eU(39628);

    function iU() {
      const {
        gameState: UU
      } = (0, IU.p)(["gameState"]);
      return "landingPage" === UU || "studio" === UU ? "inPlace" : pU.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function gU() {
      const {
        pathname: UU,
        search: jU
      } = (0, rU.u)();
      return function() {
        let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${UU}${jU}`;
        (0, aU.H)(eU), (0, hU.h)()
      }
    }

    function QU(UU) {
      const jU = gU(),
        eU = (0, YU.useNavigatePreserveSearch)(),
        FU = (0, nU.useRef)(!1);
      return nU => {
        if ("newTab" !== UU) return "inPlace" === UU ? (jU(), void eU(nU)) : void(FU.current || (FU.current = !0, async function() {
          const UU = "shaderPackListing:leaveGameToBrowse";
          return GU.gameBridge.latest("connectedGame").replay ? (0, yU.e)(UU) : (0, yU.h)(UU)
        }().then((UU => {
          UU && (jU("/"), eU(nU))
        })).finally((() => {
          FU.current = !1
        }))));
        window.open(VU.currentUrl.mergeSearchParamsInto(nU), "_blank", "noopener")
      }
    }

    function CU(UU) {
      let {
        to: jU,
        className: eU,
        children: nU
      } = UU;
      const FU = iU(),
        OU = gU(),
        pU = QU(FU);
      return "leaveGame" === FU ? (0, oU.jsx)("a", {
        className: eU,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          pU(jU)
        },
        onKeyDown: UU => {
          "Enter" === UU.key && UU.target === UU.currentTarget && (UU.preventDefault(), pU(jU))
        },
        children: nU
      }) : (0, oU.jsx)(YU.LinkPreserveSearch, {
        to: jU,
        className: eU,
        target: "newTab" === FU ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === FU && OU()
        },
        children: nU
      })
    }
    var mU = eU(1406),
      kU = eU.n(mU),
      sU = eU(5860),
      bU = eU(1899),
      MU = eU(10365);
    const xU = {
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
      vU = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function PU(UU, jU, eU) {
      const nU = void 0 !== jU.preset ? vU[UU] : void 0;
      return void 0 !== nU ? nU : "failed" === UU && eU ? "shaderPack:notThisBrowser" : "failedRecheck" === UU && jU.listing ? "shaderPack:statusFailedRecheckListed" : xU[UU]
    }

    function dU(UU) {
      var jU, eU;
      let {
        stored: nU,
        checking: FU,
        webGpuUsable: OU,
        changePending: pU,
        compiler: KU,
        t: TU
      } = UU;
      const wU = function(UU, jU, eU, nU, FU) {
          const OU = (0, qU.storedPackOutcome)(UU, FU);
          return "none" === OU.kind ? "noCompiler" === OU.reason ? jU ? "checking" : "noCompiler" : "presetOff" === OU.reason ? (0, qU.shaderPackNeedsCheck)(UU, FU) ? NU(jU, eU) : "failedRecheck" : "otherApiVersion" === OU.reason ? "wrongApiVersion" : "failed" : (0, DU.k)() ? "harnessBuild" : "blocked" === OU.kind ? (0, qU.shaderPackNeedsCheck)(UU, FU) ? NU(jU, eU) : "failedRecheck" : !1 !== eU || RU.d && (0, RU.f)(UU) ? nU ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(nU, FU, OU, pU, KU),
        AU = "failed" === wU || "failedRecheck" === wU,
        lU = AU || "wrongApiVersion" === wU || "noCompiler" === wU,
        JU = "ready" === wU || "readyAfterReload" === wU,
        WU = JU ? nU.validation.offInStrict : [],
        aU = AU ? (0, uU.b)(nU.validation) : null,
        zU = null !== (jU = null === aU || void 0 === aU ? void 0 : aU.warnings) && void 0 !== jU ? jU : JU && null !== (eU = nU.validation.warnings) && void 0 !== eU ? eU : [];
      return (0, oU.jsxs)(oU.Fragment, {
        children: [(0, oU.jsxs)("div", {
          className: kU()("ShaderPackStatus", {
            Ready: "ready" === wU,
            Failed: lU
          }),
          children: ["ready" === wU && (0, oU.jsx)(bU.c, {
            name: "circle-check"
          }), lU && (0, oU.jsx)(bU.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === wU ? (0, DU.e)() : TU(PU(wU, nU, !0 === (null === aU || void 0 === aU ? void 0 : aU.forWarnings)), {
            packVersion: String(nU.manifest.apiVersion),
            version: String(sU.c)
          })]
        }), aU && (0, oU.jsx)(MU.b, {
          diagnostics: aU.errors,
          more: nU.validation.moreErrors,
          t: TU
        }), (0, oU.jsx)(MU.c, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: WU,
          t: TU
        }), (0, oU.jsx)(MU.c, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: zU,
          t: TU
        })]
      })
    }

    function Uj(UU) {
      let {
        webGpuUsable: jU,
        changePending: eU,
        t: nU
      } = UU;
      const FU = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== UU || RU.d ? jU ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(jU, eU);
      return (0, oU.jsxs)("div", {
        className: kU()("ShaderPackStatus", {
          Ready: "ready" === FU
        }),
        children: ["ready" === FU && (0, oU.jsx)(bU.c, {
          name: "circle-check"
        }), nU(xU[FU])]
      })
    }
    var jj = eU(2004),
      ej = eU(1109);

    function nj(UU) {
      let {
        pack: jU,
        keptAside: eU,
        removeDisabled: nU,
        rY: OU,
        paused: pU,
        t: KU,
        ...TU
      } = UU;
      const {
        name: wU,
        author: qU,
        description: uU
      } = jU.manifest;
      return (0, oU.jsxs)("div", {
        className: kU()("SettingBox ShaderPackSummary", {
          KeptAside: eU
        }),
        children: [(0, oU.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, oU.jsxs)("div", {
            children: [(0, oU.jsx)("div", {
              className: "ShaderPackName",
              children: wU
            }), qU && (0, oU.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, HU.f)(KU, "shaderPack:byAuthor", {
                author: qU
              })
            }), uU && (0, oU.jsx)("div", {
              className: "ShaderPackDescription",
              children: uU
            }), jU.listing && (0, oU.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, oU.jsx)(CU, {
                to: (0, aU.X)(jU.listing.packId),
                className: "ShaderPackListingLink",
                children: KU("shaderPackListing:openPackPage")
              })
            })]
          }), (0, oU.jsx)(FU.V, {
            disabled: nU,
            onClick: OU,
            children: KU("shaderPack:removePack")
          })]
        }), !eU && !pU && (0, oU.jsx)(dU, {
          stored: jU,
          t: KU,
          ...TU
        })]
      })
    }
    var Fj = eU(39315);
    const Oj = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function pj(UU) {
      const [jU, eU] = (0, nU.useState)(UU);
      return (0, nU.useEffect)((() => {
        function jU() {
          eU(UU())
        }
        return jU(), (0, WU.subscribeShaderPackPresetV2)(jU)
      }), [UU]), jU
    }

    function Kj(UU) {
      return null !== UU && void 0 === UU.preset ? UU : null
    }

    function Tj(UU) {
      var jU;
      let {
        setApplySettingsCallback: eU
      } = UU;
      const {
        t: tU
      } = (0, OU.P)(), HU = QU(iU()), [DU, RU] = (0, nU.useState)(null), LU = pj(WU.shaderPackPresetV2ShowsLow) && null === DU, NU = pj(WU.shaderPackPresetV2OffersLow), EU = (0, nU.useRef)(!1);
      (0, nU.useEffect)((() => {
        LU && (EU.current = !0)
      }), [LU]);
      const [rU, YU] = (0, nU.useState)(null), [IU, GU] = (0, nU.useState)(null), [hU, VU] = (0, nU.useState)(null), [yU] = (0, nU.useState)(TU.k), [gU, mU] = (0, nU.useState)(!1), [kU, sU] = (0, nU.useState)(!0), [bU, MU] = (0, nU.useState)(!1), xU = (0, ej.c)(), [vU, PU] = (0, nU.useState)(null), {
        loading: Tj,
        error: wj,
        setError: qj,
        onFiles: uj
      } = (0, ZU.d)((async UU => {
        const jU = await (0, KU.loadPageShaderPackCompiler)();
        if (!jU) return void qj(tU("shaderPack:compilerUnavailable"));
        GU(jU);
        const eU = (0, qU.toStoredShaderPack)(UU, await (0, uU.f)(jU, UU.files));
        await (0, qU.saveShaderPack)(eU, jU) ? (YU(null), RU(eU), Aj(DU, eU, jU)) : qj(tU("shaderPack:saveFailed"))
      }));

      function Aj(UU, jU, nU) {
        (0, WU.noteShaderPackPresetV2Changed)(),
        function(UU, jU, eU, nU) {
          return eU || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || XU(UU, nU) || XU(jU, nU)
        }(UU, jU, (0, wU.e)(), nU, EU.current) && ((0, wU.i)(), eU(fU.l))
      }
      async function lj(UU, jU) {
        sU(!0), PU(UU), qj(null);
        try {
          await jU()
        } catch (eU) {
          console.error("Failed to change the shader pack", eU), qj(tU("shaderPack:unexpectedError"))
        } finally {
          sU(!1), PU(null)
        }
      }(0, nU.useEffect)((() => {
        let UU = !1;
        return async function() {
          const jU = (0, pU.hasUsableWebGpuAdapter)(),
            [eU, nU] = await Promise.all([(0, AU.e)(), (0, qU.loadOwnShaderPack)()]);
          if (UU) return;
          RU(eU), YU(nU), MU(!0), sU(!1);
          const FU = null !== eU ? (0, KU.loadPageShaderPackCompiler)() : null,
            OU = await jU;
          if (UU) return;
          VU(OU), OU || (0, Fj.f)().then((jU => {
            UU || mU(jU)
          }));
          const TU = await FU;
          if (UU) return;
          if (GU(TU), null === eU || null === TU) return;
          const wU = await (0, lU.withCurrentPreset)(eU, TU),
            JU = OU && !(0, ej.c)() && (0, qU.shaderPackNeedsCheck)(wU, TU) ? await (0, uU.d)(wU, TU) : wU;
          UU || JU === eU || RU((UU => UU === eU ? JU : UU))
        }().catch((jU => {
          console.error("Failed to load the stored shader pack", jU), UU || qj(tU("shaderPack:unexpectedError"))
        })).finally((() => {
          UU || (sU(!1), MU(!1))
        })), () => {
          UU = !0
        }
      }), []);
      const Jj = null !== vU && void 0 !== vU ? vU : kU ? null : SU(DU, LU),
        Wj = Kj(DU),
        aj = null !== Wj && void 0 !== Wj ? Wj : rU,
        zj = {
          checking: bU,
          webGpuUsable: hU,
          changePending: (0, wU.e)(),
          compiler: IU,
          t: tU
        };
      return (0, oU.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, oU.jsx)("div", {
          className: "ShaderPackIntro",
          children: tU("shaderPack:intro")
        }), (0, oU.jsx)(BU, {
          value: Jj,
          onChange: function(UU) {
            const jU = SU(DU, LU);
            UU !== jU && ("custom" === UU && null === rU || (0, jj.reportAnalyticsClick)({
              id: Oj[UU],
              value: jU
            }), "custom" !== UU ? function(UU) {
              if ("low" === UU && NU) return lj("low", (async () => {
                if (!await (0, qU.switchShaderPack)(null, IU)) return void qj(tU("shaderPack:saveFailed"));
                (0, WU.noteShaderPackPresetV2BackToArm)();
                const UU = Kj(DU);
                null !== UU && YU(UU), RU(null), (0, wU.i)(), eU(fU.l)
              }));
              lj(UU, (async () => {
                let jU = IU,
                  eU = null;
                if ("none" !== UU) {
                  if (jU = await (0, KU.loadPageShaderPackCompiler)(), !jU) return void qj(tU("shaderPack:compilerUnavailable"));
                  GU(jU);
                  const nU = await (0, lU.loadShaderPackPreset)(UU);
                  eU = (0, lU.toStoredPreset)(nU, await (0, uU.f)(jU, nU.files, UU), UU)
                }
                if (!await (0, qU.switchShaderPack)(eU, jU)) return void qj(tU("shaderPack:saveFailed"));
                "low" === UU && (0, JU.noteLowPresetChosen)();
                const nU = Kj(DU);
                null !== nU && YU(nU), RU(eU), Aj(xU ? null : DU, eU, jU)
              }))
            }(UU) : null !== rU ? lj("custom", (async () => {
              const UU = null !== IU && void 0 !== IU ? IU : await (0, KU.loadPageShaderPackCompiler)();
              GU(UU);
              const jU = await (0, qU.restoreOwnShaderPack)(UU);
              if (null !== jU) {
                if (YU(null), RU(jU), Aj(DU, jU, UU), hU && null !== UU && (0, qU.shaderPackNeedsCheck)(jU, UU)) {
                  MU(!0);
                  try {
                    const eU = await (0, uU.d)(jU, UU);
                    RU((UU => UU === jU ? eU : UU))
                  } finally {
                    MU(!1)
                  }
                }
              } else qj(tU("shaderPack:saveFailed"))
            })) : HU(aU.T))
          },
          busy: kU || Tj,
          presetsDisabled: bU || !0 !== hU,
          lowOffered: NU,
          onlyNone: xU,
          ownPackName: null !== (jU = null === aj || void 0 === aj ? void 0 : aj.manifest.name) && void 0 !== jU ? jU : null,
          t: tU
        }), xU ? (0, oU.jsx)("div", {
          className: "SettingsBoxWarning",
          children: tU(null !== DU ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === hU && !cU(Jj, DU, NU) && (0, oU.jsx)("div", {
          className: "SettingsBoxWarning",
          children: tU(yU ? "shaderPack:needsWebGpuDisabledUntilRestart" : gU ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== wj && (0, oU.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [tU("general:error"), ": ", wj]
        }), (0, lU.isShaderPackPreset)(Jj) && !xU && (0, oU.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === DU || void 0 === DU ? void 0 : DU.preset) === Jj && null === vU ? (0, oU.jsx)(dU, {
            stored: DU,
            ...zj
          }) : LU && null === vU ? (0, oU.jsx)(Uj, {
            webGpuUsable: hU,
            changePending: (0, wU.e)(),
            t: tU
          }) : (0, oU.jsx)("div", {
            className: "ShaderPackStatus",
            children: tU("shaderPack:statusChecking")
          })
        }), (0, oU.jsx)(CU, {
          to: aU.T,
          className: "ShaderPackBrowseLink",
          children: (0, oU.jsx)(FU.o, {
            className: "ShaderPackBrowseButton",
            children: tU("shaderPackListing:browse")
          })
        }), aj && (0, oU.jsx)(nj, {
          pack: aj,
          keptAside: null === Wj,
          removeDisabled: kU || Tj,
          rY: function() {
            return lj(null, (async () => {
              if (null === Kj(DU)) return await (0, qU.forgetOwnShaderPack)(), void YU(null);
              await (0, qU.removeShaderPack)(), RU(null), Aj(xU ? null : DU, null, IU)
            }))
          },
          paused: xU,
          ...zj
        }), (0, oU.jsx)(ZU.b, {
          busy: kU || Tj || bU,
          disabled: kU || Tj || bU || !0 !== hU || xU,
          onFiles: uj,
          footer: pU.featureFlags.isOwnTopLevelSite && (0, oU.jsx)(zU.d, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10365: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      c: () => TU
    });
    var nU = eU(1899),
      FU = eU(8219),
      OU = eU(1435);
    const pU = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function KU(UU) {
      let {
        diagnostics: jU,
        more: eU = 0,
        t: nU
      } = UU;
      return (0, OU.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [jU.map(((UU, jU) => {
          const eU = (0, FU.c)(UU),
            KU = function(UU, jU) {
              const eU = (0, FU.b)(null !== UU && void 0 !== UU ? UU : []);
              if (0 === eU.length) return null;
              return eU.map((UU => UU.map((UU => jU(pU[UU]))).join(", "))).join("; ")
            }(UU.variants, nU);
          return (0, OU.jsxs)("li", {
            children: [eU && (0, OU.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: eU
            }), UU.message, KU && (0, OU.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: nU("shaderPack:onlyIn", {
                variants: KU
              })
            })]
          }, jU)
        })), eU > 0 && (0, OU.jsx)("li", {
          children: nU("shaderPack:moreErrors", {
            count: String(eU)
          })
        })]
      })
    }

    function TU(UU) {
      let {
        className: jU,
        label: eU,
        diagnostics: FU,
        t: pU
      } = UU;
      return 0 === FU.length ? null : (0, OU.jsxs)(OU.Fragment, {
        children: [(0, OU.jsxs)("div", {
          className: jU,
          children: [(0, OU.jsx)(nU.c, {
            name: "triangle-exclamation"
          }), " ", pU(eU)]
        }), (0, OU.jsx)(KU, {
          diagnostics: FU,
          t: pU
        })]
      })
    }
  },
  10374: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => WU,
      d: () => aU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(8174),
      KU = eU(1985),
      TU = eU(1899),
      wU = eU(1527),
      qU = eU(10383),
      uU = eU(6262),
      AU = eU(8219),
      lU = eU(8228),
      JU = eU(1435);

    function WU(UU) {
      let {
        busy: jU,
        disabled: eU,
        onFiles: nU,
        footer: FU
      } = UU;
      const {
        t: qU
      } = (0, wU.P)(), {
        getRootProps: uU,
        getInputProps: AU,
        isDragActive: WU,
        open: aU
      } = (0, pU.d)({
        onDrop: nU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eU
      });
      return (0, JU.jsxs)("div", {
        ...uU({
          className: OU()("ShaderPackDropZone", {
            ActiveDrag: WU,
            Disabled: eU
          })
        }),
        children: [(0, JU.jsx)("input", {
          ...AU({
            webkitdirectory: "true"
          })
        }), (0, JU.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [jU && (0, JU.jsx)(KU.e, {}), !jU && (0, JU.jsxs)(JU.Fragment, {
            children: [(0, JU.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, JU.jsx)(TU.c, {
                name: "up-from-bracket"
              })
            }), (0, JU.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: qU((0, lU.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, JU.jsx)(lU.b, {
              disabled: eU,
              openFolderPicker: aU,
              onFiles: nU
            })]
          })]
        }), FU && (0, JU.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: UU => {
            UU.preventDefault()
          },
          children: FU
        })]
      })
    }

    function aU(UU) {
      const {
        t: jU
      } = (0, wU.P)(), [eU, FU] = (0, nU.useState)(!1), [OU, pU] = (0, nU.useState)(null), KU = (0, nU.useRef)(!1);
      return {
        loading: eU,
        error: OU,
        setError: pU,
        onFiles: async function(eU) {
          if (!KU.current) {
            KU.current = !0, FU(!0), pU(null);
            try {
              await UU(await (0, qU.d)(eU))
            } catch (nU) {
              nU instanceof uU.b ? pU((0, AU.f)(jU, nU.translationKey, nU.params)) : (console.error("Failed to load the shader pack", nU), pU(jU("shaderPack:unexpectedError")))
            } finally {
              KU.current = !1, FU(!1)
            }
          }
        }
      }
    }
  },
  10432: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(70),
      FU = eU(8079),
      OU = eU(1527),
      pU = eU(8070),
      KU = eU(1435);
    const TU = "\ue000",
      wU = "\ue001",
      qU = new RegExp(`([${TU}${wU}])`);

    function uU(UU) {
      let {
        href: jU,
        text: eU
      } = UU;
      return (0, KU.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: jU,
        target: "_blank",
        rel: "noopener noreferrer",
        children: eU
      })
    }

    function AU(UU) {
      let {
        className: jU
      } = UU;
      const {
        t: eU
      } = (0, OU.P)(), AU = eU("shaderPackListing:bloxdhubHelp", {
        site: TU,
        docs: wU
      }).split(qU);
      return (0, KU.jsx)("p", {
        className: jU,
        children: AU.map(((UU, jU) => UU === TU ? (0, KU.jsx)(uU, {
          href: FU.e,
          text: FU.b
        }, jU) : UU === wU ? (0, KU.jsx)(uU, {
          href: pU.c,
          text: eU("shaderPackListing:docsLinkText")
        }, jU) : (0, KU.jsx)(nU.Fragment, {
          children: UU
        }, jU)))
      })
    }
  },
  8070: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => WU,
      C: () => fU,
      F: () => oU,
      H: () => uU,
      J: () => BU,
      N: () => aU,
      Q: () => yU,
      S: () => hU,
      T: () => pU,
      U: () => VU,
      X: () => wU,
      _: () => KU,
      ab: () => IU,
      c: () => TU,
      cb: () => GU,
      e: () => tU,
      gb: () => HU,
      h: () => NU,
      ib: () => EU,
      k: () => zU,
      n: () => lU,
      o: () => AU,
      q: () => ZU,
      r: () => JU,
      v: () => rU,
      z: () => iU
    });
    var nU = eU(8079),
      FU = eU(769),
      OU = eU(7179);
    const pU = "/shader-packs",
      KU = `${pU}/publish`,
      TU = "/docs/shaders";

    function wU(UU) {
      return `${pU}/${encodeURIComponent(UU)}`
    }
    let qU = null;

    function uU(UU) {
      qU = UU
    }

    function AU() {
      return qU
    }

    function lU() {
      qU = null
    }

    function JU(UU) {
      return UU.playerHasRank("developer") || UU.playerHasRank("admin")
    }
    const WU = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      aU = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function zU(UU, jU) {
      return UU.withFeatures.includes(jU) ? "with" : UU.withoutFeatures.includes(jU) ? "without" : null
    }

    function fU(UU) {
      return null === UU ? "with" : "with" === UU ? "without" : null
    }

    function tU(UU) {
      return "with" === UU ? "only" : null === UU ? "include" : void 0
    }

    function HU(UU, jU) {
      const eU = zU(UU, jU),
        nU = UU => UU.filter((UU => UU !== jU));
      return {
        withFeatures: null === eU ? [...UU.withFeatures, jU] : nU(UU.withFeatures),
        withoutFeatures: "with" === eU ? [...UU.withoutFeatures, jU] : nU(UU.withoutFeatures)
      }
    }
    const DU = "section",
      RU = "sort",
      LU = "filters",
      SU = "q",
      cU = "banned",
      NU = "popular",
      XU = "strict";

    function oU(UU) {
      var jU, eU, FU;
      const pU = UU.get(DU),
        KU = (null !== (jU = UU.get(LU)) && void 0 !== jU ? jU : XU).split(","),
        TU = UU.get(cU);
      return {
        section: "favourites" === pU || "mine" === pU ? pU : "explore",
        sort: null !== (eU = nU.w.find((jU => jU === UU.get(RU)))) && void 0 !== eU ? eU : NU,
        withFeatures: WU.filter((UU => KU.includes(UU) && !KU.includes(`-${UU}`))),
        withoutFeatures: WU.filter((UU => KU.includes(`-${UU}`))),
        searchQuery: (null === (FU = UU.get(SU)) || void 0 === FU ? void 0 : FU.slice(0, nU.K)) || null,
        pageNumber: (0, OU.f)(UU.get(OU.c)),
        banned: "only" === TU ? "with" : "include" === TU ? null : "without"
      }
    }

    function EU(UU, jU) {
      var eU;
      const nU = YU(jU);
      (0, OU.j)(UU, DU, "explore" === jU.section ? null : jU.section), (0, OU.j)(UU, RU, jU.sort === NU ? null : jU.sort), (0, OU.j)(UU, LU, nU === XU ? null : nU), (0, OU.j)(UU, SU, jU.searchQuery), (0, OU.j)(UU, cU, null !== (eU = tU(jU.banned)) && void 0 !== eU ? eU : null), (0, OU.n)(UU, jU.pageNumber)
    }

    function BU(UU) {
      const jU = new URLSearchParams;
      return EU(jU, {
        section: "explore",
        sort: NU,
        withFeatures: "strict" === UU ? [UU] : [UU, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${pU}?${jU.toString()}`
    }

    function ZU(UU) {
      return YU(UU) === XU
    }

    function rU(UU) {
      return null !== UU.searchQuery || "with" === UU.banned || YU(UU) !== XU
    }

    function YU(UU) {
      return WU.flatMap((jU => {
        const eU = zU(UU, jU);
        return "with" === eU ? [jU] : "without" === eU ? [`-${jU}`] : []
      })).join(",")
    }
    const IU = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      GU = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function hU(UU) {
      return Math.round(100 * Math.max(0, 1 - 1 / UU))
    }

    function VU(UU, jU, eU, FU) {
      const OU = [];
      UU.isBanned && OU.push({
        tone: "warning",
        text: FU("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: pU
      } = UU;
      if (null === UU.brokenError || pU && !pU.error || OU.push({
          tone: "warning",
          text: FU("shaderPackListing:ownerBroken"),
          detail: UU.brokenError
        }), null !== pU && void 0 !== pU && pU.error) OU.push({
        tone: "warning",
        text: FU(jU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, nU.i)(pU.error) ? null : pU.error
      });
      else if (pU) {
        const UU = null === pU.renderNotBefore ? 0 : pU.renderNotBefore - eU,
          nU = String(Math.ceil(UU / 6e4)),
          KU = FU(jU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: nU
          });
        OU.push({
          tone: "info",
          text: KU,
          detail: null
        })
      }
      return UU.listed || OU.push({
        tone: "info",
        text: FU("shaderPackListing:ownerUnlisted"),
        detail: null
      }), OU
    }

    function yU(UU) {
      return Math.max(1, Math.round(UU / 1024))
    }

    function iU(UU, jU, eU) {
      return UU instanceof FU.e && UU.errorMessageForUser ? UU.errorMessageForUser : jU(eU)
    }
  },
  10410: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      d: () => lU,
      f: () => uU
    });
    var nU = eU(5835),
      FU = eU(10417),
      OU = eU(10423),
      pU = eU(5899),
      KU = eU(823);
    const TU = 100,
      wU = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function qU(UU) {
      var jU;
      const eU = null !== (jU = UU.warnings) && void 0 !== jU ? jU : [],
        nU = UU.errors.length > 0 && 0 === UU.moreErrors && UU.errors.every((UU => null !== UU.file && wU.some((jU => UU.message.includes(jU))) && eU.some((jU => jU.file === UU.file && jU.line === UU.line))));
      return nU ? {
        forWarnings: nU,
        errors: eU,
        warnings: []
      } : {
        forWarnings: nU,
        errors: UU.errors,
        warnings: eU
      }
    }

    function uU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KU.C)();
      return AU(UU, UU.IG(jU, (0, pU.shaderPackTextures)()), eU, nU)
    }
    async function AU(UU, jU, eU, FU) {
      if (jU.errors.length > 0) return JU(UU, jU.errors, jU);
      const OU = await
      function(UU) {
        return (0, KU.d)(UU, "validate the shader pack")
      }(FU);
      if (!OU) return null;
      if (void 0 !== eU && (0, nU.r)(eU)) return JU(UU, [], jU);
      const pU = await async function(UU) {
        try {
          return await UU.requestDevice()
        } catch (jU) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", jU), null
        }
      }(OU);
      if (!pU) return null;
      let TU = !1;
      pU.lost.then((() => {
        TU = !0
      }));
      try {
        const eU = await Promise.all(jU.validationModules.map((jU => async function(UU, jU, eU) {
          jU.pushErrorScope("validation");
          const nU = jU.createShaderModule({
              code: eU.code
            }),
            FU = jU.popErrorScope(),
            {
              messages: OU
            } = await nU.getCompilationInfo(),
            pU = OU.filter((UU => "error" === UU.type)).map((jU => UU.mapValidationMessage(eU, jU))),
            KU = await FU;
          KU && 0 === pU.length && pU.push({
            file: null,
            line: 0,
            message: KU.message,
            variants: [eU.key]
          });
          return pU
        }(UU, pU, jU))));
        return TU ? null : JU(UU, UU.iG(eU.flat()), jU)
      } catch (wU) {
        return console.error("Couldn't validate the shader pack on WebGPU.", wU), null
      } finally {
        pU.destroy()
      }
    }
    async function lU(UU, jU) {
      var eU, nU;
      let TU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => jU.IG((0, OU.storedShaderPackFiles)(UU), (0, pU.shaderPackTextures)());
      if (!(0, OU.shaderPackNeedsCheck)(UU, jU) || (0, OU.isOtherApiVersion)(UU) || null !== (eU = UU.validation) && void 0 !== eU && eU.failedInGame) return UU;
      const wU = await AU(jU, TU(), (0, FU.shippedPresetOf)(UU), (0, KU.C)());
      if (!wU) return UU;
      const qU = !1 === (null === (nU = UU.validation) || void 0 === nU ? void 0 : nU.ok) && !UU.validation.fromRecheck,
        uU = {
          ...UU,
          validation: qU ? wU : {
            ...wU,
            fromRecheck: !0
          }
        };
      return await (0, OU.replaceShaderPack)(UU, uU, jU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), uU
    }

    function JU(UU, jU, eU) {
      return {
        headerVersion: (0, OU.pageShaderPackValidationVersion)(UU),
        ok: 0 === jU.length,
        errors: jU.slice(0, TU),
        moreErrors: Math.max(0, jU.length - TU),
        offInStrict: eU.offInStrict,
        warnings: eU.warnings
      }
    }
  },
  8079: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => pU,
      D: () => nU,
      G: () => AU,
      K: () => qU,
      L: () => DU,
      O: () => uU,
      S: () => wU,
      b: () => WU,
      d: () => zU,
      e: () => aU,
      f: () => lU,
      i: () => HU,
      k: () => JU,
      n: () => LU,
      p: () => TU,
      s: () => FU,
      u: () => RU,
      w: () => OU,
      x: () => KU
    });
    const nU = ["forest", "desert", "water", "night", "cave"];
    const FU = {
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
      OU = ["popular", "updated", "newest"],
      pU = 3,
      KU = 32,
      TU = 300;

    function wU(UU, jU) {
      return UU.slice(0, jU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const qU = 64,
      uU = 512,
      AU = 18e5;

    function lU(UU) {
      const jU = UU,
        eU = null === jU || void 0 === jU ? void 0 : jU.files;
      return "number" === typeof(null === jU || void 0 === jU ? void 0 : jU.apiVersion) && "string" === typeof jU.name && (null === jU.author || "string" === typeof jU.author) && (void 0 === jU.keepCircleShadows || "boolean" === typeof jU.keepCircleShadows) && "object" === typeof eU && null !== eU && Object.values(eU).every((UU => "string" === typeof UU))
    }

    function JU(UU, jU) {
      return {
        apiVersion: jU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === jU.keepCircleShadows
      }
    }
    const WU = "Bloxdhub",
      aU = "https://bloxdhub.com/shaders";

    function zU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const fU = "Screenshot generation failed.",
      tU = "Its screenshots couldn't be generated:";

    function HU(UU) {
      var jU;
      return UU === fU || null !== (jU = null === UU || void 0 === UU ? void 0 : UU.startsWith(tU)) && void 0 !== jU && jU
    }

    function DU(UU, jU) {
      return `shaderPacks/${UU}/${jU}.json`
    }

    function RU(UU, jU, eU, nU) {
      return null === jU.renderId ? LU(UU, jU.baselineVersion, eU, nU) : `${UU}/${function(UU,jU,eU,nU){return`shaderPacks/${UU}/${jU}/${eU}-${nU}.webp`}(jU.packId,jU.renderId,eU,nU)}`
    }

    function LU(UU, jU, eU, nU) {
      return `${UU}/${function(UU,jU,eU){return`shaderPacks/baseline/${UU}/${jU}-${eU}.webp`}(jU,eU,nU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);