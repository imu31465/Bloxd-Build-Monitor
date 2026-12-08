export const id = 158;
export const ids = [158];
export const modules = {
  45583: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      ShaderPackCategory: () => AJ
    });
    var AP = RP(71),
      fP = RP(1784),
      sP = RP(1442),
      SP = RP(115),
      GP = RP(8718),
      lP = RP(1029),
      wP = RP(4997),
      IP = RP(8754),
      gP = RP(8746),
      jP = RP(5023),
      vP = RP(8749),
      yP = RP(5030),
      zP = RP(8646),
      pP = RP(7075),
      xP = RP(4538),
      LP = RP(7114),
      HP = RP(4995);
    const ZP = ["none", ...vP.SHADER_PACK_PRESETS, "custom"];

    function nP(PP) {
      return null === PP ? "none" : (0, vP.isShaderPackPreset)(PP.preset) ? PP.preset : "custom"
    }

    function DP(PP, JP) {
      return PP ? "checking" : !1 === JP ? "noWebGpu" : "unchecked"
    }

    function TP(PP, JP) {
      const RP = (0, IP.storedPackOutcome)(PP, JP);
      return "none" !== RP.kind || "noCompiler" === RP.reason || "presetOff" === RP.reason && null !== PP && null !== JP && (0, IP.shaderPackNeedsCheck)(PP, JP)
    }
    var hP = RP(1536);
    const aP = {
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

    function YP(PP) {
      let {
        value: JP,
        onChange: RP,
        busy: AP,
        presetsDisabled: fP,
        onlyNone: sP,
        ownPackName: SP,
        t: GP
      } = PP;
      const lP = ZP.map((PP => {
        const JP = aP[PP];
        return {
          value: PP,
          label: (0, hP.jsxs)(hP.Fragment, {
            children: [(0, hP.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: GP(JP.title)
            }), (0, hP.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === PP && null !== SP ? (0, LP.j)(GP, "shaderPack:customSubtitlePack", {
                name: SP
              }) : GP(JP.subtitle)
            })]
          }),
          disabled: AP || sP && "none" !== PP || (0, vP.isShaderPackPreset)(PP) && fP
        }
      }));
      return (0, hP.jsx)(xP.b, {
        className: "ShaderPackChoices",
        options: lP,
        value: JP,
        onChange: RP,
        ariaLabel: GP("settingsMenu:shaderPack")
      })
    }
    var iP = RP(8700),
      WP = RP(1871),
      mP = RP(1857),
      OP = RP(16),
      rP = RP(2404),
      XP = RP(1993),
      oP = RP(127),
      NP = RP(37281);

    function cP() {
      const {
        gameState: PP
      } = (0, OP.q)(["gameState"]);
      return "landingPage" === PP || "studio" === PP ? "inPlace" : SP.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function FP() {
      const {
        pathname: PP,
        search: JP
      } = (0, WP.s)();
      return function() {
        let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${PP}${JP}`;
        (0, zP.E)(RP), (0, XP.f)()
      }
    }

    function kP(PP) {
      const JP = FP(),
        RP = (0, mP.useNavigatePreserveSearch)(),
        fP = (0, AP.useRef)(!1);
      return AP => {
        if ("newTab" !== PP) return "inPlace" === PP ? (JP(), void RP(AP)) : void(fP.current || (fP.current = !0, async function() {
          const PP = "shaderPackListing:leaveGameToBrowse";
          return rP.gameBridge.latest("connectedGame").replay ? (0, NP.d)(PP) : (0, NP.h)(PP)
        }().then((PP => {
          PP && (JP("/"), RP(AP))
        })).finally((() => {
          fP.current = !1
        }))));
        window.open(oP.currentUrl.mergeSearchParamsInto(AP), "_blank", "noopener")
      }
    }

    function qP(PP) {
      let {
        to: JP,
        className: RP,
        children: AP
      } = PP;
      const fP = cP(),
        sP = FP(),
        SP = kP(fP);
      return "leaveGame" === fP ? (0, hP.jsx)("a", {
        className: RP,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          SP(JP)
        },
        onKeyDown: PP => {
          "Enter" === PP.key && PP.target === PP.currentTarget && (PP.preventDefault(), SP(JP))
        },
        children: AP
      }) : (0, hP.jsx)(mP.LinkPreserveSearch, {
        to: JP,
        className: RP,
        target: "newTab" === fP ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === fP && sP()
        },
        children: AP
      })
    }
    var eP = RP(1337),
      dP = RP.n(eP),
      KP = RP(5002),
      BP = RP(1706),
      QP = RP(8696);
    const CP = {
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
      MP = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function UP(PP, JP, RP) {
      const AP = void 0 !== JP.preset ? MP[PP] : void 0;
      return void 0 !== AP ? AP : "failed" === PP && RP ? "shaderPack:notThisBrowser" : "failedRecheck" === PP && JP.listing ? "shaderPack:statusFailedRecheckListed" : CP[PP]
    }

    function tP(PP) {
      var JP, RP;
      let {
        stored: AP,
        checking: fP,
        webGpuUsable: sP,
        changePending: SP,
        compiler: GP,
        t: lP
      } = PP;
      const wP = function(PP, JP, RP, AP, fP) {
          const sP = (0, IP.storedPackOutcome)(PP, fP);
          return "none" === sP.kind ? "noCompiler" === sP.reason ? JP ? "checking" : "noCompiler" : "presetOff" === sP.reason ? (0, IP.shaderPackNeedsCheck)(PP, fP) ? DP(JP, RP) : "failedRecheck" : "otherApiVersion" === sP.reason ? "wrongApiVersion" : "failed" : (0, HP.d)() ? "harnessBuild" : "blocked" === sP.kind ? (0, IP.shaderPackNeedsCheck)(PP, fP) ? DP(JP, RP) : "failedRecheck" : !1 === RP ? "offNoWebGpu" : AP ? "readyAfterReload" : "ready"
        }(AP, fP, sP, SP, GP),
        jP = "failed" === wP || "failedRecheck" === wP,
        vP = jP || "wrongApiVersion" === wP || "noCompiler" === wP,
        yP = "ready" === wP || "readyAfterReload" === wP,
        zP = yP ? AP.validation.offInStrict : [],
        pP = jP ? (0, gP.c)(AP.validation) : null,
        xP = null !== (JP = null === pP || void 0 === pP ? void 0 : pP.warnings) && void 0 !== JP ? JP : yP && null !== (RP = AP.validation.warnings) && void 0 !== RP ? RP : [];
      return (0, hP.jsxs)(hP.Fragment, {
        children: [(0, hP.jsxs)("div", {
          className: dP()("ShaderPackStatus", {
            Ready: "ready" === wP,
            Failed: vP
          }),
          children: ["ready" === wP && (0, hP.jsx)(BP.b, {
            name: "circle-check"
          }), vP && (0, hP.jsx)(BP.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === wP ? (0, HP.c)() : lP(UP(wP, AP, !0 === (null === pP || void 0 === pP ? void 0 : pP.forWarnings)), {
            packVersion: String(AP.manifest.apiVersion),
            version: String(KP.b)
          })]
        }), pP && (0, hP.jsx)(QP.b, {
          diagnostics: pP.errors,
          more: AP.validation.moreErrors,
          t: lP
        }), (0, hP.jsx)(QP.e, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: zP,
          t: lP
        }), (0, hP.jsx)(QP.e, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: xP,
          t: lP
        })]
      })
    }
    var bP = RP(1826),
      VP = RP(1161);

    function EP(PP) {
      let {
        pack: JP,
        keptAside: RP,
        removeDisabled: AP,
        WK: sP,
        paused: SP,
        t: GP,
        ...lP
      } = PP;
      const {
        name: wP,
        author: IP,
        description: gP
      } = JP.manifest;
      return (0, hP.jsxs)("div", {
        className: dP()("SettingBox ShaderPackSummary", {
          KeptAside: RP
        }),
        children: [(0, hP.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, hP.jsxs)("div", {
            children: [(0, hP.jsx)("div", {
              className: "ShaderPackName",
              children: wP
            }), IP && (0, hP.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, LP.j)(GP, "shaderPack:byAuthor", {
                author: IP
              })
            }), gP && (0, hP.jsx)("div", {
              className: "ShaderPackDescription",
              children: gP
            }), JP.listing && (0, hP.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, hP.jsx)(qP, {
                to: (0, zP.X)(JP.listing.packId),
                className: "ShaderPackListingLink",
                children: GP("shaderPackListing:openPackPage")
              })
            })]
          }), (0, hP.jsx)(fP.M, {
            disabled: AP,
            onClick: sP,
            children: GP("shaderPack:removePack")
          })]
        }), !RP && !SP && (0, hP.jsx)(tP, {
          stored: JP,
          t: GP,
          ...lP
        })]
      })
    }
    var uP = RP(37030),
      PJ = RP(1054);
    const JJ = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function RJ(PP) {
      return null !== PP && void 0 === PP.preset ? PP : null
    }

    function AJ(PP) {
      var JP;
      let {
        setApplySettingsCallback: RP
      } = PP;
      const {
        t: xP
      } = (0, sP.A)(), LP = kP(cP()), [HP, ZP] = (0, AP.useState)(null), [DP, aP] = (0, AP.useState)(null), [WP, mP] = (0, AP.useState)(null), [OP, rP] = (0, AP.useState)(null), [XP] = (0, AP.useState)(lP.m), [oP, NP] = (0, AP.useState)(!1), [FP, eP] = (0, AP.useState)(!0), [dP, KP] = (0, AP.useState)(!1), BP = (0, VP.e)(), [QP, CP] = (0, AP.useState)(null), {
        loading: MP,
        error: UP,
        setError: AJ,
        onFiles: fJ
      } = (0, iP.d)((async PP => {
        const JP = await (0, GP.loadPageShaderPackCompiler)();
        if (!JP) return void AJ(xP("shaderPack:compilerUnavailable"));
        mP(JP);
        const RP = (0, IP.toStoredShaderPack)(PP, await (0, gP.f)(JP, PP.files, !1));
        (0, yP.noteShaderPackChosen)(), await (0, IP.saveShaderPack)(RP, JP) ? (aP(null), ZP(RP), sJ(HP, RP, JP)) : AJ(xP("shaderPack:saveFailed"))
      }));

      function sJ(PP, JP, AP) {
        (function(PP, JP, RP, AP) {
          return RP || TP(PP, AP) || TP(JP, AP)
        })(PP, JP, (0, wP.b)(), AP) && ((0, wP.d)(), RP((() => pP.i)))
      }
      async function SJ(PP, JP) {
        eP(!0), CP(PP), AJ(null), (0, yP.noteShaderPackChosen)();
        try {
          await JP()
        } catch (RP) {
          console.error("Failed to change the shader pack", RP), AJ(xP("shaderPack:unexpectedError"))
        } finally {
          eP(!1), CP(null)
        }
      }(0, AP.useEffect)((() => {
        let PP = !1;
        return async function() {
          const JP = (0, SP.hasUsableWebGpuAdapter)(),
            [RP, AP] = await Promise.all([(0, jP.c)(), (0, IP.loadOwnShaderPack)()]);
          if (PP) return;
          ZP(RP), aP(AP), KP(!0), eP(!1);
          const fP = null !== RP ? (0, GP.loadPageShaderPackCompiler)() : null,
            sP = await JP;
          if (PP) return;
          rP(sP), !sP && PJ.B && (0, uP.h)(!0).then((JP => {
            PP || NP(JP)
          }));
          const lP = await fP;
          if (PP) return;
          if (mP(lP), null === RP || null === lP) return;
          const wP = await (0, vP.withCurrentPreset)(RP, lP),
            yP = sP && !(0, VP.e)() && (0, IP.shaderPackNeedsCheck)(wP, lP) ? await (0, gP.e)(wP, lP) : wP;
          PP || yP === RP || ZP((PP => PP === RP ? yP : PP))
        }().catch((JP => {
          console.error("Failed to load the stored shader pack", JP), PP || AJ(xP("shaderPack:unexpectedError"))
        })).finally((() => {
          PP || (eP(!1), KP(!1))
        })), () => {
          PP = !0
        }
      }), []);
      const GJ = null !== QP && void 0 !== QP ? QP : FP ? null : nP(HP),
        lJ = RJ(HP),
        wJ = null !== lJ && void 0 !== lJ ? lJ : DP,
        IJ = {
          checking: dP,
          webGpuUsable: OP,
          changePending: (0, wP.b)(),
          compiler: WP,
          t: xP
        };
      return (0, hP.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, hP.jsx)("div", {
          className: "ShaderPackIntro",
          children: xP("shaderPack:intro")
        }), (0, hP.jsx)(YP, {
          value: GJ,
          onChange: function(PP) {
            const JP = nP(HP);
            PP !== JP && ("custom" === PP && null === DP || (0, bP.reportAnalyticsClick)({
              id: JJ[PP],
              value: JP
            }), "custom" !== PP ? function(PP) {
              SJ(PP, (async () => {
                let JP = WP,
                  RP = null;
                if ("none" !== PP) {
                  if (JP = await (0, GP.loadPageShaderPackCompiler)(), !JP) return void AJ(xP("shaderPack:compilerUnavailable"));
                  mP(JP);
                  const AP = await (0, vP.loadShaderPackPreset)(PP);
                  RP = (0, vP.toStoredPreset)(AP, await (0, gP.f)(JP, AP.files, !0), PP)
                }
                if (!await (0, IP.switchShaderPack)(RP, JP)) return void AJ(xP("shaderPack:saveFailed"));
                "low" === PP && (0, yP.noteLowPresetChosen)();
                const AP = RJ(HP);
                null !== AP && aP(AP), ZP(RP), sJ(BP ? null : HP, RP, JP)
              }))
            }(PP) : null !== DP ? SJ("custom", (async () => {
              const PP = null !== WP && void 0 !== WP ? WP : await (0, GP.loadPageShaderPackCompiler)();
              mP(PP);
              const JP = await (0, IP.restoreOwnShaderPack)(PP);
              if (null !== JP) {
                if (aP(null), ZP(JP), sJ(HP, JP, PP), OP && null !== PP && (0, IP.shaderPackNeedsCheck)(JP, PP)) {
                  KP(!0);
                  try {
                    const RP = await (0, gP.e)(JP, PP);
                    ZP((PP => PP === JP ? RP : PP))
                  } finally {
                    KP(!1)
                  }
                }
              } else AJ(xP("shaderPack:saveFailed"))
            })) : LP(zP.V))
          },
          busy: FP || MP,
          presetsDisabled: dP || !0 !== OP,
          onlyNone: BP,
          ownPackName: null !== (JP = null === wJ || void 0 === wJ ? void 0 : wJ.manifest.name) && void 0 !== JP ? JP : null,
          t: xP
        }), BP ? (0, hP.jsx)("div", {
          className: "SettingsBoxWarning",
          children: xP(null !== HP ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === OP && (0, hP.jsx)("div", {
          className: "SettingsBoxWarning",
          children: xP(XP ? "shaderPack:needsWebGpuDisabledUntilRestart" : oP ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== UP && (0, hP.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [xP("general:error"), ": ", UP]
        }), (0, vP.isShaderPackPreset)(GJ) && !BP && (0, hP.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === HP || void 0 === HP ? void 0 : HP.preset) === GJ && null === QP ? (0, hP.jsx)(tP, {
            stored: HP,
            ...IJ
          }) : (0, hP.jsx)("div", {
            className: "ShaderPackStatus",
            children: xP("shaderPack:statusChecking")
          })
        }), (0, hP.jsx)(qP, {
          to: zP.V,
          className: "ShaderPackBrowseLink",
          children: (0, hP.jsx)(fP.j, {
            className: "ShaderPackBrowseButton",
            children: xP("shaderPackListing:browse")
          })
        }), wJ && (0, hP.jsx)(EP, {
          pack: wJ,
          keptAside: null === lJ,
          removeDisabled: FP || MP,
          WK: function() {
            return SJ(null, (async () => {
              if (null === RJ(HP)) return await (0, IP.forgetOwnShaderPack)(), void aP(null);
              await (0, IP.removeShaderPack)(), ZP(null), sJ(BP ? null : HP, null, WP)
            }))
          },
          paused: BP,
          ...IJ
        }), (0, hP.jsx)(iP.c, {
          busy: FP || MP || dP,
          disabled: FP || MP || dP || !0 !== OP || BP,
          onFiles: fJ
        })]
      })
    }
  },
  8696: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      e: () => lP
    });
    var AP = RP(1706),
      fP = RP(7114),
      sP = RP(1536);
    const SP = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function GP(PP) {
      let {
        diagnostics: JP,
        more: RP = 0,
        t: AP
      } = PP;
      return (0, sP.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [JP.map(((PP, JP) => {
          const RP = (0, fP.g)(PP),
            GP = function(PP, JP) {
              const RP = (0, fP.c)(null !== PP && void 0 !== PP ? PP : []);
              if (0 === RP.length) return null;
              return RP.map((PP => PP.map((PP => JP(SP[PP]))).join(", "))).join("; ")
            }(PP.variants, AP);
          return (0, sP.jsxs)("li", {
            children: [RP && (0, sP.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: RP
            }), PP.message, GP && (0, sP.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: AP("shaderPack:onlyIn", {
                variants: GP
              })
            })]
          }, JP)
        })), RP > 0 && (0, sP.jsx)("li", {
          children: AP("shaderPack:moreErrors", {
            count: String(RP)
          })
        })]
      })
    }

    function lP(PP) {
      let {
        className: JP,
        label: RP,
        diagnostics: fP,
        t: SP
      } = PP;
      return 0 === fP.length ? null : (0, sP.jsxs)(sP.Fragment, {
        children: [(0, sP.jsxs)("div", {
          className: JP,
          children: [(0, sP.jsx)(AP.b, {
            name: "triangle-exclamation"
          }), " ", SP(RP)]
        }), (0, sP.jsx)(GP, {
          diagnostics: fP,
          t: SP
        })]
      })
    }
  },
  8700: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => zP,
      d: () => pP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(7038),
      GP = RP(1797),
      lP = RP(1706),
      wP = RP(1442),
      IP = RP(8709),
      gP = RP(5329),
      jP = RP(7114),
      vP = RP(7119),
      yP = RP(1536);

    function zP(PP) {
      let {
        busy: JP,
        disabled: RP,
        onFiles: AP
      } = PP;
      const {
        t: fP
      } = (0, wP.A)(), {
        getRootProps: IP,
        getInputProps: gP,
        isDragActive: jP,
        open: zP
      } = (0, SP.b)({
        onDrop: AP,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: RP
      });
      return (0, yP.jsxs)("div", {
        ...IP({
          className: sP()("ShaderPackDropZone", {
            ActiveDrag: jP,
            Disabled: RP
          })
        }),
        children: [(0, yP.jsx)("input", {
          ...gP({
            webkitdirectory: "true"
          })
        }), JP && (0, yP.jsx)(GP.b, {}), !JP && (0, yP.jsxs)(yP.Fragment, {
          children: [(0, yP.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, yP.jsx)(lP.b, {
              name: "up-from-bracket"
            })
          }), (0, yP.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: fP((0, vP.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, yP.jsx)(vP.c, {
            disabled: RP,
            openFolderPicker: zP,
            onFiles: AP
          })]
        })]
      })
    }

    function pP(PP) {
      const {
        t: JP
      } = (0, wP.A)(), [RP, fP] = (0, AP.useState)(!1), [sP, SP] = (0, AP.useState)(null), GP = (0, AP.useRef)(!1);
      return {
        loading: RP,
        error: sP,
        setError: SP,
        onFiles: async function(RP) {
          if (!GP.current) {
            GP.current = !0, fP(!0), SP(null);
            try {
              await PP(await (0, IP.e)(RP))
            } catch (AP) {
              AP instanceof gP.e ? SP((0, jP.j)(JP, AP.translationKey, AP.params)) : (console.error("Failed to load the shader pack", AP), SP(JP("shaderPack:unexpectedError")))
            } finally {
              GP.current = !1, fP(!1)
            }
          }
        }
      }
    }
  },
  8646: (PP, JP, RP) => {
    RP.d(JP, {
      $: () => oP,
      A: () => iP,
      E: () => IP,
      I: () => mP,
      L: () => zP,
      N: () => kP,
      R: () => cP,
      V: () => SP,
      W: () => FP,
      X: () => lP,
      Z: () => GP,
      ab: () => NP,
      bb: () => HP,
      c: () => LP,
      cb: () => WP,
      d: () => aP,
      e: () => pP,
      f: () => jP,
      i: () => gP,
      l: () => OP,
      n: () => vP,
      p: () => rP,
      s: () => qP,
      v: () => yP,
      z: () => xP
    });
    var AP = RP(8653),
      fP = RP(756),
      sP = RP(6212);
    const SP = "/shader-packs",
      GP = `${SP}/publish`;

    function lP(PP) {
      return `${SP}/${encodeURIComponent(PP)}`
    }
    let wP = null;

    function IP(PP) {
      wP = PP
    }

    function gP() {
      return wP
    }

    function jP() {
      wP = null
    }

    function vP(PP) {
      return PP.playerHasRank("developer") || PP.playerHasRank("admin")
    }
    const yP = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      zP = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function pP(PP, JP) {
      return PP.withFeatures.includes(JP) ? "with" : PP.withoutFeatures.includes(JP) ? "without" : null
    }

    function xP(PP) {
      return null === PP ? "with" : "with" === PP ? "without" : null
    }

    function LP(PP) {
      return "with" === PP ? "only" : null === PP ? "include" : void 0
    }

    function HP(PP, JP) {
      const RP = pP(PP, JP),
        AP = PP => PP.filter((PP => PP !== JP));
      return {
        withFeatures: null === RP ? [...PP.withFeatures, JP] : AP(PP.withFeatures),
        withoutFeatures: "with" === RP ? [...PP.withoutFeatures, JP] : AP(PP.withoutFeatures)
      }
    }
    const ZP = "section",
      nP = "sort",
      DP = "filters",
      TP = "q",
      hP = "banned",
      aP = "popular",
      YP = "strict";

    function iP(PP) {
      var JP, RP, fP;
      const SP = PP.get(ZP),
        GP = (null !== (JP = PP.get(DP)) && void 0 !== JP ? JP : YP).split(","),
        lP = PP.get(hP);
      return {
        section: "favourites" === SP || "mine" === SP ? SP : "explore",
        sort: null !== (RP = AP.B.find((JP => JP === PP.get(nP)))) && void 0 !== RP ? RP : aP,
        withFeatures: yP.filter((PP => GP.includes(PP) && !GP.includes(`-${PP}`))),
        withoutFeatures: yP.filter((PP => GP.includes(`-${PP}`))),
        searchQuery: (null === (fP = PP.get(TP)) || void 0 === fP ? void 0 : fP.slice(0, AP.R)) || null,
        pageNumber: (0, sP.h)(PP.get(sP.e)),
        banned: "only" === lP ? "with" : "include" === lP ? null : "without"
      }
    }

    function WP(PP, JP) {
      var RP;
      const AP = XP(JP);
      (0, sP.i)(PP, ZP, "explore" === JP.section ? null : JP.section), (0, sP.i)(PP, nP, JP.sort === aP ? null : JP.sort), (0, sP.i)(PP, DP, AP === YP ? null : AP), (0, sP.i)(PP, TP, JP.searchQuery), (0, sP.i)(PP, hP, null !== (RP = LP(JP.banned)) && void 0 !== RP ? RP : null), (0, sP.m)(PP, JP.pageNumber)
    }

    function mP(PP) {
      const JP = new URLSearchParams;
      return WP(JP, {
        section: "explore",
        sort: aP,
        withFeatures: "strict" === PP ? [PP] : [PP, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${SP}?${JP.toString()}`
    }

    function OP(PP) {
      return XP(PP) === YP
    }

    function rP(PP) {
      return null !== PP.searchQuery || "with" === PP.banned || XP(PP) !== YP
    }

    function XP(PP) {
      return yP.flatMap((JP => {
        const RP = pP(PP, JP);
        return "with" === RP ? [JP] : "without" === RP ? [`-${JP}`] : []
      })).join(",")
    }
    const oP = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      NP = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function cP(PP) {
      return Math.round(100 * Math.max(0, 1 - 1 / PP))
    }

    function FP(PP, JP, RP, fP) {
      const sP = [];
      PP.isBanned && sP.push({
        tone: "warning",
        text: fP("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: SP
      } = PP;
      if (null === PP.brokenError || SP && !SP.error || sP.push({
          tone: "warning",
          text: fP("shaderPackListing:ownerBroken"),
          detail: PP.brokenError
        }), null !== SP && void 0 !== SP && SP.error) sP.push({
        tone: "warning",
        text: fP(JP ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, AP.k)(SP.error) ? null : SP.error
      });
      else if (SP) {
        const PP = null === SP.renderNotBefore ? 0 : SP.renderNotBefore - RP,
          AP = String(Math.ceil(PP / 6e4)),
          GP = fP(JP ? PP > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : PP > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: AP
          });
        sP.push({
          tone: "info",
          text: GP,
          detail: null
        })
      }
      return PP.listed || sP.push({
        tone: "info",
        text: fP("shaderPackListing:ownerUnlisted"),
        detail: null
      }), sP
    }

    function kP(PP) {
      return Math.max(1, Math.round(PP / 1024))
    }

    function qP(PP, JP, RP) {
      return PP instanceof fP.d && PP.errorMessageForUser ? PP.errorMessageForUser : JP(RP)
    }
  },
  8653: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => sP,
      E: () => GP,
      H: () => SP,
      K: () => AP,
      N: () => jP,
      R: () => IP,
      U: () => nP,
      Y: () => gP,
      _: () => wP,
      b: () => zP,
      d: () => xP,
      f: () => pP,
      h: () => vP,
      k: () => ZP,
      o: () => yP,
      p: () => TP,
      t: () => lP,
      v: () => fP,
      x: () => DP
    });
    const AP = ["forest", "desert", "water", "night", "cave"];
    const fP = {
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
      sP = ["popular", "updated", "newest"],
      SP = 3,
      GP = 32,
      lP = 300;

    function wP(PP, JP) {
      return PP.slice(0, JP).replace(/[\uD800-\uDBFF]$/, "")
    }
    const IP = 64,
      gP = 512,
      jP = 18e5;

    function vP(PP) {
      const JP = PP,
        RP = null === JP || void 0 === JP ? void 0 : JP.files;
      return "number" === typeof(null === JP || void 0 === JP ? void 0 : JP.apiVersion) && "string" === typeof JP.name && (null === JP.author || "string" === typeof JP.author) && (void 0 === JP.keepCircleShadows || "boolean" === typeof JP.keepCircleShadows) && "object" === typeof RP && null !== RP && Object.values(RP).every((PP => "string" === typeof PP))
    }

    function yP(PP, JP) {
      return {
        apiVersion: JP.apiVersion,
        name: PP.name,
        author: PP.ownerName,
        description: PP.description || null,
        keepCircleShadows: !0 === JP.keepCircleShadows
      }
    }
    const zP = "Bloxdhub",
      pP = "https://bloxdhub.com/shaders";

    function xP(PP) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
    }
    const LP = "Screenshot generation failed.",
      HP = "Its screenshots couldn't be generated:";

    function ZP(PP) {
      var JP;
      return PP === LP || null !== (JP = null === PP || void 0 === PP ? void 0 : PP.startsWith(HP)) && void 0 !== JP && JP
    }

    function nP(PP, JP) {
      return `shaderPacks/${PP}/${JP}.json`
    }

    function DP(PP, JP, RP, AP) {
      return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
    }

    function TP(PP, JP, RP, AP) {
      return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);