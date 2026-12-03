export const id = 152;
export const ids = [152];
export const modules = {
  44838: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      ShaderPackCategory: () => VU
    });
    var tU = FU(55),
      aU = FU(1796),
      gU = FU(1424),
      pU = FU(101),
      nU = FU(8287),
      NU = FU(359),
      dU = FU(4596),
      AU = FU(8323),
      oU = FU(8314),
      WU = FU(4616),
      KU = FU(8318),
      xU = FU(4621),
      LU = FU(8237),
      eU = FU(6617),
      bU = FU(4961),
      qU = FU(6653),
      CU = FU(4587);
    const vU = ["none", ...KU.SHADER_PACK_PRESETS, "custom"];

    function iU(UU) {
      return null === UU ? "none" : (0, KU.isShaderPackPreset)(UU.preset) ? UU.preset : "custom"
    }

    function sU(UU, uU) {
      return UU ? "checking" : !1 === uU ? "noWebGpu" : "unchecked"
    }

    function GU(UU, uU) {
      const FU = (0, AU.storedPackOutcome)(UU, uU);
      return "none" !== FU.kind || "noCompiler" === FU.reason || "presetOff" === FU.reason && null !== UU && null !== uU && (0, AU.shaderPackNeedsCheck)(UU, uU)
    }
    var PU = FU(1548);
    const hU = {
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

    function EU(UU) {
      let {
        value: uU,
        onChange: FU,
        busy: tU,
        presetsDisabled: aU,
        onlyNone: gU,
        ownPackName: pU,
        t: nU
      } = UU;
      const NU = vU.map((UU => {
        const uU = hU[UU];
        return {
          value: UU,
          label: (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: nU(uU.title)
            }), (0, PU.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === UU && null !== pU ? (0, qU.j)(nU, "shaderPack:customSubtitlePack", {
                name: pU
              }) : nU(uU.subtitle)
            })]
          }),
          disabled: tU || gU && "none" !== UU || (0, KU.isShaderPackPreset)(UU) && aU
        }
      }));
      return (0, PU.jsx)(bU.b, {
        className: "ShaderPackChoices",
        options: NU,
        value: uU,
        onChange: FU,
        ariaLabel: nU("settingsMenu:shaderPack")
      })
    }
    var yU = FU(8278),
      cU = FU(1872),
      zU = FU(1862),
      JU = FU(22),
      SU = FU(1999),
      ZU = FU(112);

    function jU() {
      const {
        gameState: UU
      } = (0, JU.m)(["gameState"]);
      return "landingPage" !== UU && "studio" !== UU
    }

    function QU() {
      const {
        pathname: UU,
        search: uU
      } = (0, cU.u)();
      return () => {
        (0, LU.R)(`${UU}${uU}`), (0, SU.d)()
      }
    }

    function rU(UU) {
      let {
        to: uU,
        className: FU,
        children: tU
      } = UU;
      const aU = jU(),
        gU = QU();
      return (0, PU.jsx)(zU.LinkPreserveSearch, {
        to: uU,
        className: FU,
        target: aU ? "_blank" : void 0,
        onClick: () => {
          aU || gU()
        },
        children: tU
      })
    }
    var IU = FU(1331),
      kU = FU.n(IU),
      BU = FU(4600),
      MU = FU(1712),
      XU = FU(8276);
    const RU = {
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
      fU = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function lU(UU, uU) {
      const FU = void 0 !== uU.preset ? fU[UU] : void 0;
      return void 0 !== FU ? FU : "failedRecheck" === UU && uU.listing ? "shaderPack:statusFailedRecheckListed" : RU[UU]
    }

    function OU(UU) {
      let {
        stored: uU,
        checking: FU,
        webGpuUsable: tU,
        changePending: aU,
        compiler: gU,
        t: pU
      } = UU;
      const nU = function(UU, uU, FU, tU, aU) {
          const gU = (0, AU.storedPackOutcome)(UU, aU);
          return "none" === gU.kind ? "noCompiler" === gU.reason ? uU ? "checking" : "noCompiler" : "presetOff" === gU.reason ? (0, AU.shaderPackNeedsCheck)(UU, aU) ? sU(uU, FU) : "failedRecheck" : "otherApiVersion" === gU.reason ? "wrongApiVersion" : "failed" : (0, CU.h)() ? "harnessBuild" : "blocked" === gU.kind ? (0, AU.shaderPackNeedsCheck)(UU, aU) ? sU(uU, FU) : "failedRecheck" : !1 === FU ? "offNoWebGpu" : tU ? "readyAfterReload" : "ready"
        }(uU, FU, tU, aU, gU),
        NU = "failed" === nU || "failedRecheck" === nU,
        dU = NU || "wrongApiVersion" === nU || "noCompiler" === nU,
        oU = "ready" === nU || "readyAfterReload" === nU ? uU.validation.offInStrict : [];
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsxs)("div", {
          className: kU()("ShaderPackStatus", {
            Ready: "ready" === nU,
            Failed: dU
          }),
          children: ["ready" === nU && (0, PU.jsx)(MU.c, {
            name: "circle-check"
          }), dU && (0, PU.jsx)(MU.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === nU ? (0, CU.d)() : pU(lU(nU, uU), {
            packVersion: String(uU.manifest.apiVersion),
            version: String(BU.d)
          })]
        }), NU && (0, PU.jsx)(XU.b, {
          diagnostics: uU.validation.errors,
          more: uU.validation.moreErrors,
          t: pU
        }), oU.length > 0 && (0, PU.jsxs)(PU.Fragment, {
          children: [(0, PU.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, PU.jsx)(MU.c, {
              name: "triangle-exclamation"
            }), pU("shaderPack:offInStrict")]
          }), (0, PU.jsx)(XU.b, {
            diagnostics: oU,
            t: pU
          })]
        })]
      })
    }
    var TU = FU(1833),
      HU = FU(853);

    function mU(UU) {
      let {
        pack: uU,
        keptAside: FU,
        removeDisabled: tU,
        qT: gU,
        paused: pU,
        t: nU,
        ...NU
      } = UU;
      const {
        name: dU,
        author: AU,
        description: oU
      } = uU.manifest;
      return (0, PU.jsxs)("div", {
        className: kU()("SettingBox ShaderPackSummary", {
          KeptAside: FU
        }),
        children: [(0, PU.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, PU.jsxs)("div", {
            children: [(0, PU.jsx)("div", {
              className: "ShaderPackName",
              children: dU
            }), AU && (0, PU.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, qU.j)(nU, "shaderPack:byAuthor", {
                author: AU
              })
            }), oU && (0, PU.jsx)("div", {
              className: "ShaderPackDescription",
              children: oU
            }), uU.listing && (0, PU.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, PU.jsx)(rU, {
                to: (0, LU.jb)(uU.listing.packId),
                className: "ShaderPackListingLink",
                children: nU("shaderPackListing:openPackPage")
              })
            })]
          }), (0, PU.jsx)(aU.Y, {
            disabled: tU,
            onClick: gU,
            children: nU("shaderPack:removePack")
          })]
        }), !FU && !pU && (0, PU.jsx)(OU, {
          stored: uU,
          t: nU,
          ...NU
        })]
      })
    }
    const wU = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function YU(UU) {
      return null !== UU && void 0 === UU.preset ? UU : null
    }

    function VU(UU) {
      var uU;
      let {
        setApplySettingsCallback: FU
      } = UU;
      const {
        t: bU
      } = (0, gU.C)(), qU = function() {
        const UU = jU(),
          uU = QU(),
          FU = (0, zU.useNavigatePreserveSearch)();
        return tU => {
          UU ? window.open(ZU.currentUrl.mergeSearchParamsInto(tU), "_blank", "noopener") : (uU(), FU(tU))
        }
      }(), [CU, vU] = (0, tU.useState)(null), [sU, hU] = (0, tU.useState)(null), [cU, JU] = (0, tU.useState)(null), [SU, IU] = (0, tU.useState)(null), [kU] = (0, tU.useState)(NU.m), [BU, MU] = (0, tU.useState)(!0), [XU, RU] = (0, tU.useState)(!1), fU = (0, HU.d)(), [lU, VU] = (0, tU.useState)(null), {
        loading: DU,
        error: Uu,
        setError: uu,
        onFiles: Fu
      } = (0, yU.f)((async UU => {
        const uU = await (0, nU.loadPageShaderPackCompiler)();
        if (!uU) return void uu(bU("shaderPack:compilerUnavailable"));
        JU(uU);
        const FU = (0, AU.toStoredShaderPack)(UU, await (0, oU.g)(uU, UU.files, !1));
        (0, xU.noteShaderPackChosen)(), await (0, AU.saveShaderPack)(FU, uU) ? (hU(null), vU(FU), tu(CU, FU, uU)) : uu(bU("shaderPack:saveFailed"))
      }));

      function tu(UU, uU, tU) {
        (function(UU, uU, FU, tU) {
          return FU || GU(UU, tU) || GU(uU, tU)
        })(UU, uU, (0, dU.d)(), tU) && ((0, dU.e)(), FU((() => eU.k)))
      }
      async function au(UU, uU) {
        MU(!0), VU(UU), uu(null), (0, xU.noteShaderPackChosen)();
        try {
          await uU()
        } catch (FU) {
          console.error("Failed to change the shader pack", FU), uu(bU("shaderPack:unexpectedError"))
        } finally {
          MU(!1), VU(null)
        }
      }(0, tU.useEffect)((() => {
        let UU = !1;
        return async function() {
          const uU = (0, pU.hasUsableWebGpuAdapter)(),
            [FU, tU] = await Promise.all([(0, WU.g)(), (0, AU.loadOwnShaderPack)()]);
          if (UU) return;
          vU(FU), hU(tU), RU(!0), MU(!1);
          const aU = null !== FU ? (0, nU.loadPageShaderPackCompiler)() : null,
            gU = await uU;
          if (UU) return;
          IU(gU);
          const NU = await aU;
          if (UU) return;
          if (JU(NU), null === FU || null === NU) return;
          const dU = await (0, KU.withCurrentPreset)(FU, NU),
            xU = gU && !(0, HU.d)() && (0, AU.shaderPackNeedsCheck)(dU, NU) ? await (0, oU.e)(dU, NU) : dU;
          UU || xU === FU || vU((UU => UU === FU ? xU : UU))
        }().catch((uU => {
          console.error("Failed to load the stored shader pack", uU), UU || uu(bU("shaderPack:unexpectedError"))
        })).finally((() => {
          UU || (MU(!1), RU(!1))
        })), () => {
          UU = !0
        }
      }), []);
      const gu = null !== lU && void 0 !== lU ? lU : BU ? null : iU(CU),
        pu = YU(CU),
        nu = null !== pu && void 0 !== pu ? pu : sU,
        Nu = {
          checking: XU,
          webGpuUsable: SU,
          changePending: (0, dU.d)(),
          compiler: cU,
          t: bU
        };
      return (0, PU.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, PU.jsx)("div", {
          className: "ShaderPackIntro",
          children: bU("shaderPack:intro")
        }), (0, PU.jsx)(EU, {
          value: gu,
          onChange: function(UU) {
            const uU = iU(CU);
            UU !== uU && ("custom" === UU && null === sU || (0, TU.reportAnalyticsClick)({
              id: wU[UU],
              value: uU
            }), "custom" !== UU ? function(UU) {
              au(UU, (async () => {
                let uU = cU,
                  FU = null;
                if ("none" !== UU) {
                  if (uU = await (0, nU.loadPageShaderPackCompiler)(), !uU) return void uu(bU("shaderPack:compilerUnavailable"));
                  JU(uU);
                  const tU = await (0, KU.loadShaderPackPreset)(UU);
                  FU = (0, KU.toStoredPreset)(tU, await (0, oU.g)(uU, tU.files, !0), UU)
                }
                if (!await (0, AU.switchShaderPack)(FU, uU)) return void uu(bU("shaderPack:saveFailed"));
                const tU = YU(CU);
                null !== tU && hU(tU), vU(FU), tu(fU ? null : CU, FU, uU)
              }))
            }(UU) : null !== sU ? au("custom", (async () => {
              const UU = null !== cU && void 0 !== cU ? cU : await (0, nU.loadPageShaderPackCompiler)();
              JU(UU);
              const uU = await (0, AU.restoreOwnShaderPack)(UU);
              if (null !== uU) {
                if (hU(null), vU(uU), tu(CU, uU, UU), SU && null !== UU && (0, AU.shaderPackNeedsCheck)(uU, UU)) {
                  RU(!0);
                  try {
                    const FU = await (0, oU.e)(uU, UU);
                    vU((UU => UU === uU ? FU : UU))
                  } finally {
                    RU(!1)
                  }
                }
              } else uu(bU("shaderPack:saveFailed"))
            })) : qU(LU.eb))
          },
          busy: BU || DU,
          presetsDisabled: XU || !0 !== SU,
          onlyNone: fU,
          ownPackName: null !== (uU = null === nu || void 0 === nu ? void 0 : nu.manifest.name) && void 0 !== uU ? uU : null,
          t: bU
        }), fU ? (0, PU.jsx)("div", {
          className: "SettingsBoxWarning",
          children: bU(null !== CU ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === SU && (0, PU.jsx)("div", {
          className: "SettingsBoxWarning",
          children: bU(kU ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== Uu && (0, PU.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [bU("general:error"), ": ", Uu]
        }), (0, KU.isShaderPackPreset)(gu) && !fU && (0, PU.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === CU || void 0 === CU ? void 0 : CU.preset) === gu && null === lU ? (0, PU.jsx)(OU, {
            stored: CU,
            ...Nu
          }) : (0, PU.jsx)("div", {
            className: "ShaderPackStatus",
            children: bU("shaderPack:statusChecking")
          })
        }), (0, PU.jsx)(rU, {
          to: LU.eb,
          className: "ShaderPackBrowseLink",
          children: (0, PU.jsx)(aU.r, {
            className: "ShaderPackBrowseButton",
            children: bU("shaderPackListing:browse")
          })
        }), nu && (0, PU.jsx)(mU, {
          pack: nu,
          keptAside: null === pu,
          removeDisabled: BU || DU,
          qT: function() {
            return au(null, (async () => {
              if (null === YU(CU)) return await (0, AU.forgetOwnShaderPack)(), void hU(null);
              await (0, AU.removeShaderPack)(), vU(null), tu(fU ? null : CU, null, cU)
            }))
          },
          paused: fU,
          ...Nu
        }), (0, PU.jsx)(yU.d, {
          busy: BU || DU || XU,
          disabled: BU || DU || XU || !0 !== SU || fU,
          onFiles: Fu
        })]
      })
    }
  },
  8276: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(6653),
      aU = FU(1548);
    const gU = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function pU(UU) {
      let {
        diagnostics: uU,
        more: FU = 0,
        t: pU
      } = UU;
      return (0, aU.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [uU.map(((UU, uU) => {
          const FU = (0, tU.h)(UU),
            nU = function(UU, uU) {
              const FU = (0, tU.e)(null !== UU && void 0 !== UU ? UU : []);
              if (0 === FU.length) return null;
              return FU.map((UU => UU.map((UU => uU(gU[UU]))).join(", "))).join("; ")
            }(UU.variants, pU);
          return (0, aU.jsxs)("li", {
            children: [FU && (0, aU.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: FU
            }), UU.message, nU && (0, aU.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: pU("shaderPack:onlyIn", {
                variants: nU
              })
            })]
          }, uU)
        })), FU > 0 && (0, aU.jsx)("li", {
          children: pU("shaderPack:moreErrors", {
            count: String(FU)
          })
        })]
      })
    }
  },
  8278: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => LU,
      f: () => eU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(6583),
      nU = FU(1811),
      NU = FU(1712),
      dU = FU(1424),
      AU = FU(8281),
      oU = FU(5154),
      WU = FU(6653),
      KU = FU(6655),
      xU = FU(1548);

    function LU(UU) {
      let {
        busy: uU,
        disabled: FU,
        onFiles: tU
      } = UU;
      const {
        t: aU
      } = (0, dU.C)(), {
        getRootProps: AU,
        getInputProps: oU,
        isDragActive: WU,
        open: LU
      } = (0, pU.e)({
        onDrop: tU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: FU
      });
      return (0, xU.jsxs)("div", {
        ...AU({
          className: gU()("ShaderPackDropZone", {
            ActiveDrag: WU,
            Disabled: FU
          })
        }),
        children: [(0, xU.jsx)("input", {
          ...oU({
            webkitdirectory: "true"
          })
        }), uU && (0, xU.jsx)(nU.d, {}), !uU && (0, xU.jsxs)(xU.Fragment, {
          children: [(0, xU.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, xU.jsx)(NU.c, {
              name: "up-from-bracket"
            })
          }), (0, xU.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: aU((0, KU.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, xU.jsx)(KU.e, {
            disabled: FU,
            openFolderPicker: LU,
            onFiles: tU
          })]
        })]
      })
    }

    function eU(UU) {
      const {
        t: uU
      } = (0, dU.C)(), [FU, aU] = (0, tU.useState)(!1), [gU, pU] = (0, tU.useState)(null), nU = (0, tU.useRef)(!1);
      return {
        loading: FU,
        error: gU,
        setError: pU,
        onFiles: async function(FU) {
          if (!nU.current) {
            nU.current = !0, aU(!0), pU(null);
            try {
              await UU(await (0, AU.e)(FU))
            } catch (tU) {
              tU instanceof oU.d ? pU((0, WU.j)(uU, tU.translationKey, tU.params)) : (console.error("Failed to load the shader pack", tU), pU(uU("shaderPack:unexpectedError")))
            } finally {
              nU.current = !1, aU(!1)
            }
          }
        }
      }
    }
  },
  8237: (UU, uU, FU) => {
    FU.d(uU, {
      D: () => BU,
      H: () => xU,
      J: () => bU,
      N: () => yU,
      R: () => AU,
      V: () => zU,
      Z: () => LU,
      bb: () => kU,
      cb: () => rU,
      e: () => qU,
      eb: () => pU,
      fb: () => IU,
      h: () => hU,
      j: () => eU,
      jb: () => NU,
      lb: () => nU,
      n: () => WU,
      pb: () => jU,
      q: () => oU,
      qb: () => QU,
      tb: () => CU,
      u: () => JU,
      vb: () => cU,
      w: () => KU,
      z: () => SU
    });
    var tU = FU(8242),
      aU = FU(177),
      gU = FU(6072);
    const pU = "/shader-packs",
      nU = `${pU}/publish`;

    function NU(UU) {
      return `${pU}/${encodeURIComponent(UU)}`
    }
    let dU = null;

    function AU(UU) {
      dU = UU
    }

    function oU() {
      return dU
    }

    function WU() {
      dU = null
    }

    function KU(UU) {
      return UU.playerHasRank("developer") || UU.playerHasRank("admin")
    }
    const xU = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      LU = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function eU(UU, uU) {
      return UU.withFeatures.includes(uU) ? "with" : UU.withoutFeatures.includes(uU) ? "without" : null
    }

    function bU(UU) {
      return null === UU ? "with" : "with" === UU ? "without" : null
    }

    function qU(UU) {
      return "with" === UU ? "only" : null === UU ? "include" : void 0
    }

    function CU(UU, uU) {
      const FU = eU(UU, uU),
        tU = UU => UU.filter((UU => UU !== uU));
      return {
        withFeatures: null === FU ? [...UU.withFeatures, uU] : tU(UU.withFeatures),
        withoutFeatures: "with" === FU ? [...UU.withoutFeatures, uU] : tU(UU.withoutFeatures)
      }
    }
    const vU = "section",
      iU = "sort",
      sU = "filters",
      GU = "q",
      PU = "banned",
      hU = "popular",
      EU = "strict";

    function yU(UU) {
      var uU, FU, aU;
      const pU = UU.get(vU),
        nU = (null !== (uU = UU.get(sU)) && void 0 !== uU ? uU : EU).split(","),
        NU = UU.get(PU);
      return {
        section: "favourites" === pU || "mine" === pU ? pU : "explore",
        sort: null !== (FU = tU.C.find((uU => uU === UU.get(iU)))) && void 0 !== FU ? FU : hU,
        withFeatures: xU.filter((UU => nU.includes(UU) && !nU.includes(`-${UU}`))),
        withoutFeatures: xU.filter((UU => nU.includes(`-${UU}`))),
        searchQuery: (null === (aU = UU.get(GU)) || void 0 === aU ? void 0 : aU.slice(0, tU.L)) || null,
        pageNumber: (0, gU.f)(UU.get(gU.b)),
        banned: "only" === NU ? "with" : "include" === NU ? null : "without"
      }
    }

    function cU(UU, uU) {
      var FU;
      const tU = ZU(uU);
      (0, gU.i)(UU, vU, "explore" === uU.section ? null : uU.section), (0, gU.i)(UU, iU, uU.sort === hU ? null : uU.sort), (0, gU.i)(UU, sU, tU === EU ? null : tU), (0, gU.i)(UU, GU, uU.searchQuery), (0, gU.i)(UU, PU, null !== (FU = qU(uU.banned)) && void 0 !== FU ? FU : null), (0, gU.m)(UU, uU.pageNumber)
    }

    function zU(UU) {
      const uU = new URLSearchParams;
      return cU(uU, {
        section: "explore",
        sort: hU,
        withFeatures: "strict" === UU ? [UU] : [UU, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${pU}?${uU.toString()}`
    }

    function JU(UU) {
      return ZU(UU) === EU
    }

    function SU(UU) {
      return null !== UU.searchQuery || "with" === UU.banned || ZU(UU) !== EU
    }

    function ZU(UU) {
      return xU.flatMap((uU => {
        const FU = eU(UU, uU);
        return "with" === FU ? [uU] : "without" === FU ? [`-${uU}`] : []
      })).join(",")
    }
    const jU = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      QU = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function rU(UU) {
      return Math.round(100 * Math.max(0, 1 - 1 / UU))
    }

    function IU(UU, uU, FU, aU) {
      const gU = [];
      UU.isBanned && gU.push({
        tone: "warning",
        text: aU("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: pU
      } = UU;
      if (null === UU.brokenError || pU && !pU.error || gU.push({
          tone: "warning",
          text: aU("shaderPackListing:ownerBroken"),
          detail: UU.brokenError
        }), null !== pU && void 0 !== pU && pU.error) gU.push({
        tone: "warning",
        text: aU(uU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, tU.o)(pU.error) ? null : pU.error
      });
      else if (pU) {
        const UU = null === pU.renderNotBefore ? 0 : pU.renderNotBefore - FU,
          tU = String(Math.ceil(UU / 6e4)),
          nU = aU(uU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: tU
          });
        gU.push({
          tone: "info",
          text: nU,
          detail: null
        })
      }
      return UU.listed || gU.push({
        tone: "info",
        text: aU("shaderPackListing:ownerUnlisted"),
        detail: null
      }), gU
    }

    function kU(UU) {
      return Math.max(1, Math.round(UU / 1024))
    }

    function BU(UU, uU, FU) {
      return UU instanceof aU.c && UU.errorMessageForUser ? UU.errorMessageForUser : uU(FU)
    }
  },
  8242: (UU, uU, FU) => {
    FU.d(uU, {
      C: () => gU,
      D: () => nU,
      E: () => pU,
      F: () => tU,
      J: () => WU,
      L: () => AU,
      O: () => iU,
      R: () => oU,
      S: () => dU,
      e: () => LU,
      h: () => bU,
      k: () => eU,
      l: () => KU,
      o: () => vU,
      q: () => xU,
      s: () => GU,
      v: () => NU,
      y: () => aU,
      z: () => sU
    });
    const tU = ["forest", "desert", "water", "night", "cave"];
    const aU = {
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
      gU = ["popular", "updated", "newest"],
      pU = 3,
      nU = 32,
      NU = 300;

    function dU(UU, uU) {
      return UU.slice(0, uU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const AU = 64,
      oU = 512,
      WU = 18e5;

    function KU(UU) {
      const uU = UU,
        FU = null === uU || void 0 === uU ? void 0 : uU.files;
      return "number" === typeof(null === uU || void 0 === uU ? void 0 : uU.apiVersion) && "string" === typeof uU.name && (null === uU.author || "string" === typeof uU.author) && (void 0 === uU.keepCircleShadows || "boolean" === typeof uU.keepCircleShadows) && "object" === typeof FU && null !== FU && Object.values(FU).every((UU => "string" === typeof UU))
    }

    function xU(UU, uU) {
      return {
        apiVersion: uU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === uU.keepCircleShadows
      }
    }
    const LU = "Bloxdhub",
      eU = "https://bloxdhub.com/shaders";

    function bU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const qU = "Screenshot generation failed.",
      CU = "Its screenshots couldn't be generated:";

    function vU(UU) {
      var uU;
      return UU === qU || null !== (uU = null === UU || void 0 === UU ? void 0 : UU.startsWith(CU)) && void 0 !== uU && uU
    }

    function iU(UU, uU) {
      return `shaderPacks/${UU}/${uU}.json`
    }

    function sU(UU, uU, FU, tU) {
      return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
    }

    function GU(UU, uU, FU, tU) {
      return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);