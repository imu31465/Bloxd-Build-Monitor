export const id = 158;
export const ids = [158];
export const modules = {
  45788: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      ShaderPackCategory: () => tn
    });
    var tN = eN(77),
      ON = eN(1797),
      VN = eN(1441),
      uN = eN(125),
      KN = eN(9100),
      HN = eN(1010),
      FN = eN(5288),
      fN = eN(9140),
      rN = eN(9130),
      dN = eN(5300),
      LN = eN(9138),
      BN = eN(5303),
      jN = eN(9043),
      TN = eN(7421),
      hN = eN(4695),
      RN = eN(7456),
      XN = eN(5284);
    const YN = ["none", ...LN.SHADER_PACK_PRESETS, "custom"];

    function gN(NN) {
      return null === NN ? "none" : (0, LN.isShaderPackPreset)(NN.preset) ? NN.preset : "custom"
    }

    function JN(NN, nN) {
      return NN ? "checking" : !1 === nN ? "noWebGpu" : "unchecked"
    }

    function iN(NN, nN) {
      const eN = (0, fN.storedPackOutcome)(NN, nN);
      return "none" !== eN.kind || "noCompiler" === eN.reason || "presetOff" === eN.reason && null !== NN && null !== nN && (0, fN.shaderPackNeedsCheck)(NN, nN)
    }
    var wN = eN(1521);
    const ZN = {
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

    function bN(NN) {
      let {
        value: nN,
        onChange: eN,
        busy: tN,
        presetsDisabled: ON,
        onlyNone: VN,
        ownPackName: uN,
        t: KN
      } = NN;
      const HN = YN.map((NN => {
        const nN = ZN[NN];
        return {
          value: NN,
          label: (0, wN.jsxs)(wN.Fragment, {
            children: [(0, wN.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: KN(nN.title)
            }), (0, wN.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === NN && null !== uN ? (0, RN.g)(KN, "shaderPack:customSubtitlePack", {
                name: uN
              }) : KN(nN.subtitle)
            })]
          }),
          disabled: tN || VN && "none" !== NN || (0, LN.isShaderPackPreset)(NN) && ON
        }
      }));
      return (0, wN.jsx)(hN.b, {
        className: "ShaderPackChoices",
        options: HN,
        value: nN,
        onChange: eN,
        ariaLabel: KN("settingsMenu:shaderPack")
      })
    }
    var GN = eN(9095),
      sN = eN(1886),
      cN = eN(1875),
      oN = eN(21),
      yN = eN(2428),
      CN = eN(2004),
      MN = eN(133),
      DN = eN(37581);

    function pN() {
      const {
        gameState: NN
      } = (0, oN.s)(["gameState"]);
      return "landingPage" === NN || "studio" === NN ? "inPlace" : uN.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function vN() {
      const {
        pathname: NN,
        search: nN
      } = (0, sN.w)();
      return function() {
        let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${NN}${nN}`;
        (0, jN.H)(eN), (0, CN.g)()
      }
    }

    function IN(NN) {
      const nN = vN(),
        eN = (0, cN.useNavigatePreserveSearch)(),
        ON = (0, tN.useRef)(!1);
      return tN => {
        if ("newTab" !== NN) return "inPlace" === NN ? (nN(), void eN(tN)) : void(ON.current || (ON.current = !0, async function() {
          const NN = "shaderPackListing:leaveGameToBrowse";
          return yN.gameBridge.latest("connectedGame").replay ? (0, DN.b)(NN) : (0, DN.e)(NN)
        }().then((NN => {
          NN && (nN("/"), eN(tN))
        })).finally((() => {
          ON.current = !1
        }))));
        window.open(MN.currentUrl.mergeSearchParamsInto(tN), "_blank", "noopener")
      }
    }

    function SN(NN) {
      let {
        to: nN,
        className: eN,
        children: tN
      } = NN;
      const ON = pN(),
        VN = vN(),
        uN = IN(ON);
      return "leaveGame" === ON ? (0, wN.jsx)("a", {
        className: eN,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          uN(nN)
        },
        onKeyDown: NN => {
          "Enter" === NN.key && NN.target === NN.currentTarget && (NN.preventDefault(), uN(nN))
        },
        children: tN
      }) : (0, wN.jsx)(cN.LinkPreserveSearch, {
        to: nN,
        className: eN,
        target: "newTab" === ON ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === ON && VN()
        },
        children: tN
      })
    }
    var kN = eN(1354),
      UN = eN.n(kN),
      QN = eN(5290),
      lN = eN(1709),
      xN = eN(9088);
    const aN = {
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
      PN = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function EN(NN, nN, eN) {
      const tN = void 0 !== nN.preset ? PN[NN] : void 0;
      return void 0 !== tN ? tN : "failed" === NN && eN ? "shaderPack:notThisBrowser" : "failedRecheck" === NN && nN.listing ? "shaderPack:statusFailedRecheckListed" : aN[NN]
    }

    function mN(NN) {
      var nN, eN;
      let {
        stored: tN,
        checking: ON,
        webGpuUsable: VN,
        changePending: uN,
        compiler: KN,
        t: HN
      } = NN;
      const FN = function(NN, nN, eN, tN, ON) {
          const VN = (0, fN.storedPackOutcome)(NN, ON);
          return "none" === VN.kind ? "noCompiler" === VN.reason ? nN ? "checking" : "noCompiler" : "presetOff" === VN.reason ? (0, fN.shaderPackNeedsCheck)(NN, ON) ? JN(nN, eN) : "failedRecheck" : "otherApiVersion" === VN.reason ? "wrongApiVersion" : "failed" : (0, XN.e)() ? "harnessBuild" : "blocked" === VN.kind ? (0, fN.shaderPackNeedsCheck)(NN, ON) ? JN(nN, eN) : "failedRecheck" : !1 === eN ? "offNoWebGpu" : tN ? "readyAfterReload" : "ready"
        }(tN, ON, VN, uN, KN),
        dN = "failed" === FN || "failedRecheck" === FN,
        LN = dN || "wrongApiVersion" === FN || "noCompiler" === FN,
        BN = "ready" === FN || "readyAfterReload" === FN,
        jN = BN ? tN.validation.offInStrict : [],
        TN = dN ? (0, rN.e)(tN.validation) : null,
        hN = null !== (nN = null === TN || void 0 === TN ? void 0 : TN.warnings) && void 0 !== nN ? nN : BN && null !== (eN = tN.validation.warnings) && void 0 !== eN ? eN : [];
      return (0, wN.jsxs)(wN.Fragment, {
        children: [(0, wN.jsxs)("div", {
          className: UN()("ShaderPackStatus", {
            Ready: "ready" === FN,
            Failed: LN
          }),
          children: ["ready" === FN && (0, wN.jsx)(lN.d, {
            name: "circle-check"
          }), LN && (0, wN.jsx)(lN.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === FN ? (0, XN.b)() : HN(EN(FN, tN, !0 === (null === TN || void 0 === TN ? void 0 : TN.forWarnings)), {
            packVersion: String(tN.manifest.apiVersion),
            version: String(QN.b)
          })]
        }), TN && (0, wN.jsx)(xN.b, {
          diagnostics: TN.errors,
          more: tN.validation.moreErrors,
          t: HN
        }), (0, wN.jsx)(xN.f, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: jN,
          t: HN
        }), (0, wN.jsx)(xN.f, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: hN,
          t: HN
        })]
      })
    }
    var WN = eN(1842),
      zN = eN(1157);

    function qN(NN) {
      let {
        pack: nN,
        keptAside: eN,
        removeDisabled: tN,
        FQ: VN,
        paused: uN,
        t: KN,
        ...HN
      } = NN;
      const {
        name: FN,
        author: fN,
        description: rN
      } = nN.manifest;
      return (0, wN.jsxs)("div", {
        className: UN()("SettingBox ShaderPackSummary", {
          KeptAside: eN
        }),
        children: [(0, wN.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, wN.jsxs)("div", {
            children: [(0, wN.jsx)("div", {
              className: "ShaderPackName",
              children: FN
            }), fN && (0, wN.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, RN.g)(KN, "shaderPack:byAuthor", {
                author: fN
              })
            }), rN && (0, wN.jsx)("div", {
              className: "ShaderPackDescription",
              children: rN
            }), nN.listing && (0, wN.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, wN.jsx)(SN, {
                to: (0, jN._)(nN.listing.packId),
                className: "ShaderPackListingLink",
                children: KN("shaderPackListing:openPackPage")
              })
            })]
          }), (0, wN.jsx)(ON.W, {
            disabled: tN,
            onClick: VN,
            children: KN("shaderPack:removePack")
          })]
        }), !eN && !uN && (0, wN.jsx)(mN, {
          stored: nN,
          t: KN,
          ...HN
        })]
      })
    }
    var AN = eN(37339),
      Nn = eN(1060);
    const nn = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function en(NN) {
      return null !== NN && void 0 === NN.preset ? NN : null
    }

    function tn(NN) {
      var nN;
      let {
        setApplySettingsCallback: eN
      } = NN;
      const {
        t: hN
      } = (0, VN.D)(), RN = IN(pN()), [XN, YN] = (0, tN.useState)(null), [JN, ZN] = (0, tN.useState)(null), [sN, cN] = (0, tN.useState)(null), [oN, yN] = (0, tN.useState)(null), [CN] = (0, tN.useState)(HN.k), [MN, DN] = (0, tN.useState)(!1), [vN, kN] = (0, tN.useState)(!0), [UN, QN] = (0, tN.useState)(!1), lN = (0, zN.b)(), [xN, aN] = (0, tN.useState)(null), {
        loading: PN,
        error: EN,
        setError: tn,
        onFiles: On
      } = (0, GN.f)((async NN => {
        const nN = await (0, KN.loadPageShaderPackCompiler)();
        if (!nN) return void tn(hN("shaderPack:compilerUnavailable"));
        cN(nN);
        const eN = (0, fN.toStoredShaderPack)(NN, await (0, rN.i)(nN, NN.files, !1));
        (0, BN.noteShaderPackChosen)(), await (0, fN.saveShaderPack)(eN, nN) ? (ZN(null), YN(eN), Vn(XN, eN, nN)) : tn(hN("shaderPack:saveFailed"))
      }));

      function Vn(NN, nN, tN) {
        (function(NN, nN, eN, tN) {
          return eN || iN(NN, tN) || iN(nN, tN)
        })(NN, nN, (0, FN.b)(), tN) && ((0, FN.f)(), eN((() => TN.m)))
      }
      async function un(NN, nN) {
        kN(!0), aN(NN), tn(null), (0, BN.noteShaderPackChosen)();
        try {
          await nN()
        } catch (eN) {
          console.error("Failed to change the shader pack", eN), tn(hN("shaderPack:unexpectedError"))
        } finally {
          kN(!1), aN(null)
        }
      }(0, tN.useEffect)((() => {
        let NN = !1;
        return async function() {
          const nN = (0, uN.hasUsableWebGpuAdapter)(),
            [eN, tN] = await Promise.all([(0, dN.e)(), (0, fN.loadOwnShaderPack)()]);
          if (NN) return;
          YN(eN), ZN(tN), QN(!0), kN(!1);
          const ON = null !== eN ? (0, KN.loadPageShaderPackCompiler)() : null,
            VN = await nN;
          if (NN) return;
          yN(VN), !VN && Nn.F && (0, AN.g)(!0).then((nN => {
            NN || DN(nN)
          }));
          const HN = await ON;
          if (NN) return;
          if (cN(HN), null === eN || null === HN) return;
          const FN = await (0, LN.withCurrentPreset)(eN, HN),
            BN = VN && !(0, zN.b)() && (0, fN.shaderPackNeedsCheck)(FN, HN) ? await (0, rN.g)(FN, HN) : FN;
          NN || BN === eN || YN((NN => NN === eN ? BN : NN))
        }().catch((nN => {
          console.error("Failed to load the stored shader pack", nN), NN || tn(hN("shaderPack:unexpectedError"))
        })).finally((() => {
          NN || (kN(!1), QN(!1))
        })), () => {
          NN = !0
        }
      }), []);
      const Kn = null !== xN && void 0 !== xN ? xN : vN ? null : gN(XN),
        Hn = en(XN),
        Fn = null !== Hn && void 0 !== Hn ? Hn : JN,
        fn = {
          checking: UN,
          webGpuUsable: oN,
          changePending: (0, FN.b)(),
          compiler: sN,
          t: hN
        };
      return (0, wN.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, wN.jsx)("div", {
          className: "ShaderPackIntro",
          children: hN("shaderPack:intro")
        }), (0, wN.jsx)(bN, {
          value: Kn,
          onChange: function(NN) {
            const nN = gN(XN);
            NN !== nN && ("custom" === NN && null === JN || (0, WN.reportAnalyticsClick)({
              id: nn[NN],
              value: nN
            }), "custom" !== NN ? function(NN) {
              un(NN, (async () => {
                let nN = sN,
                  eN = null;
                if ("none" !== NN) {
                  if (nN = await (0, KN.loadPageShaderPackCompiler)(), !nN) return void tn(hN("shaderPack:compilerUnavailable"));
                  cN(nN);
                  const tN = await (0, LN.loadShaderPackPreset)(NN);
                  eN = (0, LN.toStoredPreset)(tN, await (0, rN.i)(nN, tN.files, !0), NN)
                }
                if (!await (0, fN.switchShaderPack)(eN, nN)) return void tn(hN("shaderPack:saveFailed"));
                "low" === NN && (0, BN.noteLowPresetChosen)();
                const tN = en(XN);
                null !== tN && ZN(tN), YN(eN), Vn(lN ? null : XN, eN, nN)
              }))
            }(NN) : null !== JN ? un("custom", (async () => {
              const NN = null !== sN && void 0 !== sN ? sN : await (0, KN.loadPageShaderPackCompiler)();
              cN(NN);
              const nN = await (0, fN.restoreOwnShaderPack)(NN);
              if (null !== nN) {
                if (ZN(null), YN(nN), Vn(XN, nN, NN), oN && null !== NN && (0, fN.shaderPackNeedsCheck)(nN, NN)) {
                  QN(!0);
                  try {
                    const eN = await (0, rN.g)(nN, NN);
                    YN((NN => NN === nN ? eN : NN))
                  } finally {
                    QN(!1)
                  }
                }
              } else tn(hN("shaderPack:saveFailed"))
            })) : RN(jN.S))
          },
          busy: vN || PN,
          presetsDisabled: UN || !0 !== oN,
          onlyNone: lN,
          ownPackName: null !== (nN = null === Fn || void 0 === Fn ? void 0 : Fn.manifest.name) && void 0 !== nN ? nN : null,
          t: hN
        }), lN ? (0, wN.jsx)("div", {
          className: "SettingsBoxWarning",
          children: hN(null !== XN ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === oN && (0, wN.jsx)("div", {
          className: "SettingsBoxWarning",
          children: hN(CN ? "shaderPack:needsWebGpuDisabledUntilRestart" : MN ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== EN && (0, wN.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [hN("general:error"), ": ", EN]
        }), (0, LN.isShaderPackPreset)(Kn) && !lN && (0, wN.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === XN || void 0 === XN ? void 0 : XN.preset) === Kn && null === xN ? (0, wN.jsx)(mN, {
            stored: XN,
            ...fn
          }) : (0, wN.jsx)("div", {
            className: "ShaderPackStatus",
            children: hN("shaderPack:statusChecking")
          })
        }), (0, wN.jsx)(SN, {
          to: jN.S,
          className: "ShaderPackBrowseLink",
          children: (0, wN.jsx)(ON.m, {
            className: "ShaderPackBrowseButton",
            children: hN("shaderPackListing:browse")
          })
        }), Fn && (0, wN.jsx)(qN, {
          pack: Fn,
          keptAside: null === Hn,
          removeDisabled: vN || PN,
          FQ: function() {
            return un(null, (async () => {
              if (null === en(XN)) return await (0, fN.forgetOwnShaderPack)(), void ZN(null);
              await (0, fN.removeShaderPack)(), YN(null), Vn(lN ? null : XN, null, sN)
            }))
          },
          paused: lN,
          ...fn
        }), (0, wN.jsx)(GN.b, {
          busy: vN || PN || UN,
          disabled: vN || PN || UN || !0 !== oN || lN,
          onFiles: On
        })]
      })
    }
  },
  9088: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      f: () => HN
    });
    var tN = eN(1709),
      ON = eN(7456),
      VN = eN(1521);
    const uN = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function KN(NN) {
      let {
        diagnostics: nN,
        more: eN = 0,
        t: tN
      } = NN;
      return (0, VN.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [nN.map(((NN, nN) => {
          const eN = (0, ON.e)(NN),
            KN = function(NN, nN) {
              const eN = (0, ON.d)(null !== NN && void 0 !== NN ? NN : []);
              if (0 === eN.length) return null;
              return eN.map((NN => NN.map((NN => nN(uN[NN]))).join(", "))).join("; ")
            }(NN.variants, tN);
          return (0, VN.jsxs)("li", {
            children: [eN && (0, VN.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: eN
            }), NN.message, KN && (0, VN.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: tN("shaderPack:onlyIn", {
                variants: KN
              })
            })]
          }, nN)
        })), eN > 0 && (0, VN.jsx)("li", {
          children: tN("shaderPack:moreErrors", {
            count: String(eN)
          })
        })]
      })
    }

    function HN(NN) {
      let {
        className: nN,
        label: eN,
        diagnostics: ON,
        t: uN
      } = NN;
      return 0 === ON.length ? null : (0, VN.jsxs)(VN.Fragment, {
        children: [(0, VN.jsxs)("div", {
          className: nN,
          children: [(0, VN.jsx)(tN.d, {
            name: "triangle-exclamation"
          }), " ", uN(eN)]
        }), (0, VN.jsx)(KN, {
          diagnostics: ON,
          t: uN
        })]
      })
    }
  },
  9095: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => jN,
      f: () => TN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(7380),
      KN = eN(1811),
      HN = eN(1709),
      FN = eN(1441),
      fN = eN(9097),
      rN = eN(5641),
      dN = eN(7456),
      LN = eN(7463),
      BN = eN(1521);

    function jN(NN) {
      let {
        busy: nN,
        disabled: eN,
        onFiles: tN
      } = NN;
      const {
        t: ON
      } = (0, FN.D)(), {
        getRootProps: fN,
        getInputProps: rN,
        isDragActive: dN,
        open: jN
      } = (0, uN.d)({
        onDrop: tN,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eN
      });
      return (0, BN.jsxs)("div", {
        ...fN({
          className: VN()("ShaderPackDropZone", {
            ActiveDrag: dN,
            Disabled: eN
          })
        }),
        children: [(0, BN.jsx)("input", {
          ...rN({
            webkitdirectory: "true"
          })
        }), nN && (0, BN.jsx)(KN.c, {}), !nN && (0, BN.jsxs)(BN.Fragment, {
          children: [(0, BN.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, BN.jsx)(HN.d, {
              name: "up-from-bracket"
            })
          }), (0, BN.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: ON((0, LN.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, BN.jsx)(LN.b, {
            disabled: eN,
            openFolderPicker: jN,
            onFiles: tN
          })]
        })]
      })
    }

    function TN(NN) {
      const {
        t: nN
      } = (0, FN.D)(), [eN, ON] = (0, tN.useState)(!1), [VN, uN] = (0, tN.useState)(null), KN = (0, tN.useRef)(!1);
      return {
        loading: eN,
        error: VN,
        setError: uN,
        onFiles: async function(eN) {
          if (!KN.current) {
            KN.current = !0, ON(!0), uN(null);
            try {
              await NN(await (0, fN.e)(eN))
            } catch (tN) {
              tN instanceof rN.b ? uN((0, dN.g)(nN, tN.translationKey, tN.params)) : (console.error("Failed to load the shader pack", tN), uN(nN("shaderPack:unexpectedError")))
            } finally {
              KN.current = !1, ON(!1)
            }
          }
        }
      }
    }
  },
  9043: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => hN,
      F: () => GN,
      H: () => fN,
      J: () => cN,
      L: () => jN,
      N: () => IN,
      P: () => pN,
      S: () => uN,
      W: () => vN,
      _: () => HN,
      b: () => RN,
      bb: () => KN,
      d: () => ZN,
      db: () => MN,
      eb: () => DN,
      fb: () => XN,
      g: () => TN,
      gb: () => sN,
      i: () => dN,
      j: () => rN,
      n: () => oN,
      p: () => LN,
      s: () => yN,
      u: () => SN,
      x: () => BN
    });
    var tN = eN(9051),
      ON = eN(730),
      VN = eN(6535);
    const uN = "/shader-packs",
      KN = `${uN}/publish`;

    function HN(NN) {
      return `${uN}/${encodeURIComponent(NN)}`
    }
    let FN = null;

    function fN(NN) {
      FN = NN
    }

    function rN() {
      return FN
    }

    function dN() {
      FN = null
    }

    function LN(NN) {
      return NN.playerHasRank("developer") || NN.playerHasRank("admin")
    }
    const BN = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      jN = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function TN(NN, nN) {
      return NN.withFeatures.includes(nN) ? "with" : NN.withoutFeatures.includes(nN) ? "without" : null
    }

    function hN(NN) {
      return null === NN ? "with" : "with" === NN ? "without" : null
    }

    function RN(NN) {
      return "with" === NN ? "only" : null === NN ? "include" : void 0
    }

    function XN(NN, nN) {
      const eN = TN(NN, nN),
        tN = NN => NN.filter((NN => NN !== nN));
      return {
        withFeatures: null === eN ? [...NN.withFeatures, nN] : tN(NN.withFeatures),
        withoutFeatures: "with" === eN ? [...NN.withoutFeatures, nN] : tN(NN.withoutFeatures)
      }
    }
    const YN = "section",
      gN = "sort",
      JN = "filters",
      iN = "q",
      wN = "banned",
      ZN = "popular",
      bN = "strict";

    function GN(NN) {
      var nN, eN, ON;
      const uN = NN.get(YN),
        KN = (null !== (nN = NN.get(JN)) && void 0 !== nN ? nN : bN).split(","),
        HN = NN.get(wN);
      return {
        section: "favourites" === uN || "mine" === uN ? uN : "explore",
        sort: null !== (eN = tN.z.find((nN => nN === NN.get(gN)))) && void 0 !== eN ? eN : ZN,
        withFeatures: BN.filter((NN => KN.includes(NN) && !KN.includes(`-${NN}`))),
        withoutFeatures: BN.filter((NN => KN.includes(`-${NN}`))),
        searchQuery: (null === (ON = NN.get(iN)) || void 0 === ON ? void 0 : ON.slice(0, tN.L)) || null,
        pageNumber: (0, VN.d)(NN.get(VN.b)),
        banned: "only" === HN ? "with" : "include" === HN ? null : "without"
      }
    }

    function sN(NN, nN) {
      var eN;
      const tN = CN(nN);
      (0, VN.g)(NN, YN, "explore" === nN.section ? null : nN.section), (0, VN.g)(NN, gN, nN.sort === ZN ? null : nN.sort), (0, VN.g)(NN, JN, tN === bN ? null : tN), (0, VN.g)(NN, iN, nN.searchQuery), (0, VN.g)(NN, wN, null !== (eN = RN(nN.banned)) && void 0 !== eN ? eN : null), (0, VN.h)(NN, nN.pageNumber)
    }

    function cN(NN) {
      const nN = new URLSearchParams;
      return sN(nN, {
        section: "explore",
        sort: ZN,
        withFeatures: "strict" === NN ? [NN] : [NN, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${uN}?${nN.toString()}`
    }

    function oN(NN) {
      return CN(NN) === bN
    }

    function yN(NN) {
      return null !== NN.searchQuery || "with" === NN.banned || CN(NN) !== bN
    }

    function CN(NN) {
      return BN.flatMap((nN => {
        const eN = TN(NN, nN);
        return "with" === eN ? [nN] : "without" === eN ? [`-${nN}`] : []
      })).join(",")
    }
    const MN = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      DN = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function pN(NN) {
      return Math.round(100 * Math.max(0, 1 - 1 / NN))
    }

    function vN(NN, nN, eN, ON) {
      const VN = [];
      NN.isBanned && VN.push({
        tone: "warning",
        text: ON("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: uN
      } = NN;
      if (null === NN.brokenError || uN && !uN.error || VN.push({
          tone: "warning",
          text: ON("shaderPackListing:ownerBroken"),
          detail: NN.brokenError
        }), null !== uN && void 0 !== uN && uN.error) VN.push({
        tone: "warning",
        text: ON(nN ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, tN.l)(uN.error) ? null : uN.error
      });
      else if (uN) {
        const NN = null === uN.renderNotBefore ? 0 : uN.renderNotBefore - eN,
          tN = String(Math.ceil(NN / 6e4)),
          KN = ON(nN ? NN > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : NN > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: tN
          });
        VN.push({
          tone: "info",
          text: KN,
          detail: null
        })
      }
      return NN.listed || VN.push({
        tone: "info",
        text: ON("shaderPackListing:ownerUnlisted"),
        detail: null
      }), VN
    }

    function IN(NN) {
      return Math.max(1, Math.round(NN / 1024))
    }

    function SN(NN, nN, eN) {
      return NN instanceof ON.e && NN.errorMessageForUser ? NN.errorMessageForUser : nN(eN)
    }
  },
  9051: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => KN,
      C: () => uN,
      F: () => tN,
      H: () => dN,
      L: () => fN,
      M: () => gN,
      O: () => rN,
      P: () => FN,
      b: () => jN,
      d: () => hN,
      f: () => TN,
      j: () => LN,
      l: () => YN,
      p: () => BN,
      t: () => iN,
      v: () => HN,
      w: () => ON,
      y: () => JN,
      z: () => VN
    });
    const tN = ["forest", "desert", "water", "night", "cave"];
    const ON = {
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
      VN = ["popular", "updated", "newest"],
      uN = 3,
      KN = 32,
      HN = 300;

    function FN(NN, nN) {
      return NN.slice(0, nN).replace(/[\uD800-\uDBFF]$/, "")
    }
    const fN = 64,
      rN = 512,
      dN = 18e5;

    function LN(NN) {
      const nN = NN,
        eN = null === nN || void 0 === nN ? void 0 : nN.files;
      return "number" === typeof(null === nN || void 0 === nN ? void 0 : nN.apiVersion) && "string" === typeof nN.name && (null === nN.author || "string" === typeof nN.author) && (void 0 === nN.keepCircleShadows || "boolean" === typeof nN.keepCircleShadows) && "object" === typeof eN && null !== eN && Object.values(eN).every((NN => "string" === typeof NN))
    }

    function BN(NN, nN) {
      return {
        apiVersion: nN.apiVersion,
        name: NN.name,
        author: NN.ownerName,
        description: NN.description || null,
        keepCircleShadows: !0 === nN.keepCircleShadows
      }
    }
    const jN = "Bloxdhub",
      TN = "https://bloxdhub.com/shaders";

    function hN(NN) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(NN)}`
    }
    const RN = "Screenshot generation failed.",
      XN = "Its screenshots couldn't be generated:";

    function YN(NN) {
      var nN;
      return NN === RN || null !== (nN = null === NN || void 0 === NN ? void 0 : NN.startsWith(XN)) && void 0 !== nN && nN
    }

    function gN(NN, nN) {
      return `shaderPacks/${NN}/${nN}.json`
    }

    function JN(NN, nN, eN, tN) {
      return null === nN.renderId ? iN(NN, nN.baselineVersion, eN, tN) : `${NN}/${function(NN,nN,eN,tN){return`shaderPacks/${NN}/${nN}/${eN}-${tN}.webp`}(nN.packId,nN.renderId,eN,tN)}`
    }

    function iN(NN, nN, eN, tN) {
      return `${NN}/${function(NN,nN,eN){return`shaderPacks/baseline/${NN}/${nN}-${eN}.webp`}(nN,eN,tN)}`
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);