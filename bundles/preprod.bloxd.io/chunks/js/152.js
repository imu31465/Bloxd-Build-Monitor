export const id = 152;
export const ids = [152];
export const modules = {
  44663: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      ShaderPackCategory: () => yI
    });
    var WI = sI(73),
      QI = sI(1829),
      TI = sI(1468),
      eI = sI(117),
      gI = sI(8387),
      MI = sI(397),
      OI = sI(4520),
      lI = sI(8425),
      AI = sI(8413),
      cI = sI(4544),
      zI = sI(8421),
      JI = sI(4553),
      qI = sI(8318),
      XI = sI(6658),
      wI = sI(4885),
      EI = sI(6691),
      kI = sI(4512);
    const bI = ["none", ...zI.SHADER_PACK_PRESETS, "custom"];

    function xI(II) {
      return null === II ? "none" : (0, zI.isShaderPackPreset)(II.preset) ? II.preset : "custom"
    }

    function SI(II, RI) {
      return II ? "checking" : !1 === RI ? "noWebGpu" : "unchecked"
    }

    function HI(II, RI) {
      const sI = (0, lI.storedPackOutcome)(II, RI);
      return "none" !== sI.kind || "noCompiler" === sI.reason || "presetOff" === sI.reason && null !== II && null !== RI && (0, lI.shaderPackNeedsCheck)(II, RI)
    }
    var pI = sI(1575);
    const vI = {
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

    function KI(II) {
      let {
        value: RI,
        onChange: sI,
        busy: WI,
        presetsDisabled: QI,
        onlyNone: TI,
        ownPackName: eI,
        t: gI
      } = II;
      const MI = bI.map((II => {
        const RI = vI[II];
        return {
          value: II,
          label: (0, pI.jsxs)(pI.Fragment, {
            children: [(0, pI.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: gI(RI.title)
            }), (0, pI.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === II && null !== eI ? (0, EI.l)(gI, "shaderPack:customSubtitlePack", {
                name: eI
              }) : gI(RI.subtitle)
            })]
          }),
          disabled: WI || TI && "none" !== II || (0, zI.isShaderPackPreset)(II) && QI
        }
      }));
      return (0, pI.jsx)(wI.c, {
        className: "ShaderPackChoices",
        options: MI,
        value: RI,
        onChange: sI,
        ariaLabel: gI("settingsMenu:shaderPack")
      })
    }
    var rI = sI(8377),
      dI = sI(1934),
      jI = sI(1918),
      nI = sI(30),
      ZI = sI(2068),
      LI = sI(133);

    function CI() {
      const {
        gameState: II
      } = (0, nI.n)(["gameState"]);
      return "landingPage" !== II && "studio" !== II
    }

    function FI() {
      const {
        pathname: II,
        search: RI
      } = (0, dI.w)();
      return () => {
        (0, qI.D)(`${II}${RI}`), (0, ZI.c)()
      }
    }

    function iI(II) {
      let {
        to: RI,
        className: sI,
        children: WI
      } = II;
      const QI = CI(),
        TI = FI();
      return (0, pI.jsx)(jI.LinkPreserveSearch, {
        to: RI,
        className: sI,
        target: QI ? "_blank" : void 0,
        onClick: () => {
          QI || TI()
        },
        children: WI
      })
    }
    var mI = sI(1368),
      VI = sI.n(mI),
      DI = sI(4527),
      BI = sI(1747),
      tI = sI(8372);
    const fI = {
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
      YI = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function UI(II, RI) {
      const sI = void 0 !== RI.preset ? YI[II] : void 0;
      return void 0 !== sI ? sI : "failedRecheck" === II && RI.listing ? "shaderPack:statusFailedRecheckListed" : fI[II]
    }

    function GI(II) {
      let {
        stored: RI,
        checking: sI,
        webGpuUsable: WI,
        changePending: QI,
        compiler: TI,
        t: eI
      } = II;
      const gI = function(II, RI, sI, WI, QI) {
          const TI = (0, lI.storedPackOutcome)(II, QI);
          return "none" === TI.kind ? "noCompiler" === TI.reason ? RI ? "checking" : "noCompiler" : "presetOff" === TI.reason ? (0, lI.shaderPackNeedsCheck)(II, QI) ? SI(RI, sI) : "failedRecheck" : "otherApiVersion" === TI.reason ? "wrongApiVersion" : "failed" : (0, kI.f)() ? "harnessBuild" : "blocked" === TI.kind ? (0, lI.shaderPackNeedsCheck)(II, QI) ? SI(RI, sI) : "failedRecheck" : !1 === sI ? "offNoWebGpu" : WI ? "readyAfterReload" : "ready"
        }(RI, sI, WI, QI, TI),
        MI = "failed" === gI || "failedRecheck" === gI,
        OI = MI || "wrongApiVersion" === gI || "noCompiler" === gI,
        AI = "ready" === gI || "readyAfterReload" === gI ? RI.validation.offInStrict : [];
      return (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsxs)("div", {
          className: VI()("ShaderPackStatus", {
            Ready: "ready" === gI,
            Failed: OI
          }),
          children: ["ready" === gI && (0, pI.jsx)(BI.b, {
            name: "circle-check"
          }), OI && (0, pI.jsx)(BI.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === gI ? (0, kI.b)() : eI(UI(gI, RI), {
            packVersion: String(RI.manifest.apiVersion),
            version: String(DI.b)
          })]
        }), MI && (0, pI.jsx)(tI.b, {
          diagnostics: RI.validation.errors,
          more: RI.validation.moreErrors,
          t: eI
        }), AI.length > 0 && (0, pI.jsxs)(pI.Fragment, {
          children: [(0, pI.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, pI.jsx)(BI.b, {
              name: "triangle-exclamation"
            }), eI("shaderPack:offInStrict")]
          }), (0, pI.jsx)(tI.b, {
            diagnostics: AI,
            t: eI
          })]
        })]
      })
    }
    var uI = sI(1872),
      NI = sI(882);

    function aI(II) {
      let {
        pack: RI,
        keptAside: sI,
        removeDisabled: WI,
        lB: TI,
        paused: eI,
        t: gI,
        ...MI
      } = II;
      const {
        name: OI,
        author: lI,
        description: AI
      } = RI.manifest;
      return (0, pI.jsxs)("div", {
        className: VI()("SettingBox ShaderPackSummary", {
          KeptAside: sI
        }),
        children: [(0, pI.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, pI.jsxs)("div", {
            children: [(0, pI.jsx)("div", {
              className: "ShaderPackName",
              children: OI
            }), lI && (0, pI.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, EI.l)(gI, "shaderPack:byAuthor", {
                author: lI
              })
            }), AI && (0, pI.jsx)("div", {
              className: "ShaderPackDescription",
              children: AI
            }), RI.listing && (0, pI.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, pI.jsx)(iI, {
                to: (0, qI.V)(RI.listing.packId),
                className: "ShaderPackListingLink",
                children: gI("shaderPackListing:openPackPage")
              })
            })]
          }), (0, pI.jsx)(QI.S, {
            disabled: WI,
            onClick: TI,
            children: gI("shaderPack:removePack")
          })]
        }), !sI && !eI && (0, pI.jsx)(GI, {
          stored: RI,
          t: gI,
          ...MI
        })]
      })
    }
    const oI = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function PI(II) {
      return null !== II && void 0 === II.preset ? II : null
    }

    function yI(II) {
      var RI;
      let {
        setApplySettingsCallback: sI
      } = II;
      const {
        t: wI
      } = (0, TI.H)(), EI = function() {
        const II = CI(),
          RI = FI(),
          sI = (0, jI.useNavigatePreserveSearch)();
        return WI => {
          II ? window.open(LI.currentUrl.mergeSearchParamsInto(WI), "_blank", "noopener") : (RI(), sI(WI))
        }
      }(), [kI, bI] = (0, WI.useState)(null), [SI, vI] = (0, WI.useState)(null), [dI, nI] = (0, WI.useState)(null), [ZI, mI] = (0, WI.useState)(null), [VI] = (0, WI.useState)(MI.i), [DI, BI] = (0, WI.useState)(!0), [tI, fI] = (0, WI.useState)(!1), YI = (0, NI.d)(), [UI, yI] = (0, WI.useState)(null), {
        loading: hI,
        error: IR,
        setError: RR,
        onFiles: sR
      } = (0, rI.f)((async II => {
        const RI = await (0, gI.loadPageShaderPackCompiler)();
        if (!RI) return void RR(wI("shaderPack:compilerUnavailable"));
        nI(RI);
        const sI = (0, lI.toStoredShaderPack)(II, await (0, AI.i)(RI, II.files, !1));
        (0, JI.noteShaderPackChosen)(), await (0, lI.saveShaderPack)(sI, RI) ? (vI(null), bI(sI), WR(kI, sI, RI)) : RR(wI("shaderPack:saveFailed"))
      }));

      function WR(II, RI, WI) {
        (function(II, RI, sI, WI) {
          return sI || HI(II, WI) || HI(RI, WI)
        })(II, RI, (0, OI.e)(), WI) && ((0, OI.f)(), sI((() => XI.m)))
      }
      async function QR(II, RI) {
        BI(!0), yI(II), RR(null), (0, JI.noteShaderPackChosen)();
        try {
          await RI()
        } catch (sI) {
          console.error("Failed to change the shader pack", sI), RR(wI("shaderPack:unexpectedError"))
        } finally {
          BI(!1), yI(null)
        }
      }(0, WI.useEffect)((() => {
        let II = !1;
        return async function() {
          const RI = (0, eI.hasUsableWebGpuAdapter)(),
            [sI, WI] = await Promise.all([(0, cI.h)(), (0, lI.loadOwnShaderPack)()]);
          if (II) return;
          bI(sI), vI(WI), fI(!0), BI(!1);
          const QI = null !== sI ? (0, gI.loadPageShaderPackCompiler)() : null,
            TI = await RI;
          if (II) return;
          mI(TI);
          const MI = await QI;
          if (II) return;
          if (nI(MI), null === sI || null === MI) return;
          const OI = await (0, zI.withCurrentPreset)(sI, MI),
            JI = TI && !(0, NI.d)() && (0, lI.shaderPackNeedsCheck)(OI, MI) ? await (0, AI.e)(OI, MI) : OI;
          II || JI === sI || bI((II => II === sI ? JI : II))
        }().catch((RI => {
          console.error("Failed to load the stored shader pack", RI), II || RR(wI("shaderPack:unexpectedError"))
        })).finally((() => {
          II || (BI(!1), fI(!1))
        })), () => {
          II = !0
        }
      }), []);
      const TR = null !== UI && void 0 !== UI ? UI : DI ? null : xI(kI),
        eR = PI(kI),
        gR = null !== eR && void 0 !== eR ? eR : SI,
        MR = {
          checking: tI,
          webGpuUsable: ZI,
          changePending: (0, OI.e)(),
          compiler: dI,
          t: wI
        };
      return (0, pI.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, pI.jsx)("div", {
          className: "ShaderPackIntro",
          children: wI("shaderPack:intro")
        }), (0, pI.jsx)(KI, {
          value: TR,
          onChange: function(II) {
            const RI = xI(kI);
            II !== RI && ("custom" === II && null === SI || (0, uI.reportAnalyticsClick)({
              id: oI[II],
              value: RI
            }), "custom" !== II ? function(II) {
              QR(II, (async () => {
                let RI = dI,
                  sI = null;
                if ("none" !== II) {
                  if (RI = await (0, gI.loadPageShaderPackCompiler)(), !RI) return void RR(wI("shaderPack:compilerUnavailable"));
                  nI(RI);
                  const WI = await (0, zI.loadShaderPackPreset)(II);
                  sI = (0, zI.toStoredPreset)(WI, await (0, AI.i)(RI, WI.files, !0), II)
                }
                if (!await (0, lI.switchShaderPack)(sI, RI)) return void RR(wI("shaderPack:saveFailed"));
                const WI = PI(kI);
                null !== WI && vI(WI), bI(sI), WR(YI ? null : kI, sI, RI)
              }))
            }(II) : null !== SI ? QR("custom", (async () => {
              const II = null !== dI && void 0 !== dI ? dI : await (0, gI.loadPageShaderPackCompiler)();
              nI(II);
              const RI = await (0, lI.restoreOwnShaderPack)(II);
              if (null !== RI) {
                if (vI(null), bI(RI), WR(kI, RI, II), ZI && null !== II && (0, lI.shaderPackNeedsCheck)(RI, II)) {
                  fI(!0);
                  try {
                    const sI = await (0, AI.e)(RI, II);
                    bI((II => II === RI ? sI : II))
                  } finally {
                    fI(!1)
                  }
                }
              } else RR(wI("shaderPack:saveFailed"))
            })) : EI(qI.P))
          },
          busy: DI || hI,
          presetsDisabled: tI || !0 !== ZI,
          onlyNone: YI,
          ownPackName: null !== (RI = null === gR || void 0 === gR ? void 0 : gR.manifest.name) && void 0 !== RI ? RI : null,
          t: wI
        }), YI ? (0, pI.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wI(null !== kI ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === ZI && (0, pI.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wI(VI ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== IR && (0, pI.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [wI("general:error"), ": ", IR]
        }), (0, zI.isShaderPackPreset)(TR) && !YI && (0, pI.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === kI || void 0 === kI ? void 0 : kI.preset) === TR && null === UI ? (0, pI.jsx)(GI, {
            stored: kI,
            ...MR
          }) : (0, pI.jsx)("div", {
            className: "ShaderPackStatus",
            children: wI("shaderPack:statusChecking")
          })
        }), (0, pI.jsx)(iI, {
          to: qI.P,
          className: "ShaderPackBrowseLink",
          children: (0, pI.jsx)(QI.s, {
            className: "ShaderPackBrowseButton",
            children: wI("shaderPackListing:browse")
          })
        }), gR && (0, pI.jsx)(aI, {
          pack: gR,
          keptAside: null === eR,
          removeDisabled: DI || hI,
          lB: function() {
            return QR(null, (async () => {
              if (null === PI(kI)) return await (0, lI.forgetOwnShaderPack)(), void vI(null);
              await (0, lI.removeShaderPack)(), bI(null), WR(YI ? null : kI, null, dI)
            }))
          },
          paused: YI,
          ...MR
        }), (0, pI.jsx)(rI.c, {
          busy: DI || hI || tI,
          disabled: DI || hI || tI || !0 !== ZI || YI,
          onFiles: sR
        })]
      })
    }
  },
  8372: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(6691),
      QI = sI(1575);
    const TI = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function eI(II) {
      let {
        diagnostics: RI,
        more: sI = 0,
        t: eI
      } = II;
      return (0, QI.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [RI.map(((II, RI) => {
          const sI = (0, WI.i)(II),
            gI = function(II, RI) {
              const sI = (0, WI.e)(null !== II && void 0 !== II ? II : []);
              if (0 === sI.length) return null;
              return sI.map((II => II.map((II => RI(TI[II]))).join(", "))).join("; ")
            }(II.variants, eI);
          return (0, QI.jsxs)("li", {
            children: [sI && (0, QI.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: sI
            }), II.message, gI && (0, QI.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: eI("shaderPack:onlyIn", {
                variants: gI
              })
            })]
          }, RI)
        })), sI > 0 && (0, QI.jsx)("li", {
          children: eI("shaderPack:moreErrors", {
            count: String(sI)
          })
        })]
      })
    }
  },
  8377: (II, RI, sI) => {
    sI.d(RI, {
      c: () => qI,
      f: () => XI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(6615),
      gI = sI(1845),
      MI = sI(1747),
      OI = sI(1468),
      lI = sI(8384),
      AI = sI(5116),
      cI = sI(6691),
      zI = sI(6698),
      JI = sI(1575);

    function qI(II) {
      let {
        busy: RI,
        disabled: sI,
        onFiles: WI
      } = II;
      const {
        t: QI
      } = (0, OI.H)(), {
        getRootProps: lI,
        getInputProps: AI,
        isDragActive: cI,
        open: qI
      } = (0, eI.d)({
        onDrop: WI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: sI
      });
      return (0, JI.jsxs)("div", {
        ...lI({
          className: TI()("ShaderPackDropZone", {
            ActiveDrag: cI,
            Disabled: sI
          })
        }),
        children: [(0, JI.jsx)("input", {
          ...AI({
            webkitdirectory: "true"
          })
        }), RI && (0, JI.jsx)(gI.b, {}), !RI && (0, JI.jsxs)(JI.Fragment, {
          children: [(0, JI.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, JI.jsx)(MI.b, {
              name: "up-from-bracket"
            })
          }), (0, JI.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: QI((0, zI.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, JI.jsx)(zI.e, {
            disabled: sI,
            openFolderPicker: qI,
            onFiles: WI
          })]
        })]
      })
    }

    function XI(II) {
      const {
        t: RI
      } = (0, OI.H)(), [sI, QI] = (0, WI.useState)(!1), [TI, eI] = (0, WI.useState)(null), gI = (0, WI.useRef)(!1);
      return {
        loading: sI,
        error: TI,
        setError: eI,
        onFiles: async function(sI) {
          if (!gI.current) {
            gI.current = !0, QI(!0), eI(null);
            try {
              await II(await (0, lI.c)(sI))
            } catch (WI) {
              WI instanceof AI.e ? eI((0, cI.l)(RI, WI.translationKey, WI.params)) : (console.error("Failed to load the shader pack", WI), eI(RI("shaderPack:unexpectedError")))
            } finally {
              gI.current = !1, QI(!1)
            }
          }
        }
      }
    }
  },
  8318: (II, RI, sI) => {
    sI.d(RI, {
      D: () => lI,
      G: () => jI,
      I: () => qI,
      K: () => VI,
      O: () => iI,
      P: () => eI,
      T: () => mI,
      V: () => MI,
      Z: () => gI,
      bb: () => CI,
      c: () => EI,
      cb: () => FI,
      d: () => vI,
      db: () => kI,
      f: () => XI,
      h: () => cI,
      hb: () => dI,
      i: () => AI,
      j: () => nI,
      n: () => zI,
      q: () => ZI,
      r: () => DI,
      t: () => JI,
      v: () => wI,
      z: () => rI
    });
    var WI = sI(8325),
      QI = sI(197),
      TI = sI(6051);
    const eI = "/shader-packs",
      gI = `${eI}/publish`;

    function MI(II) {
      return `${eI}/${encodeURIComponent(II)}`
    }
    let OI = null;

    function lI(II) {
      OI = II
    }

    function AI() {
      return OI
    }

    function cI() {
      OI = null
    }

    function zI(II) {
      return II.playerHasRank("developer") || II.playerHasRank("admin")
    }
    const JI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      qI = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function XI(II, RI) {
      return II.withFeatures.includes(RI) ? "with" : II.withoutFeatures.includes(RI) ? "without" : null
    }

    function wI(II) {
      return null === II ? "with" : "with" === II ? "without" : null
    }

    function EI(II) {
      return "with" === II ? "only" : null === II ? "include" : void 0
    }

    function kI(II, RI) {
      const sI = XI(II, RI),
        WI = II => II.filter((II => II !== RI));
      return {
        withFeatures: null === sI ? [...II.withFeatures, RI] : WI(II.withFeatures),
        withoutFeatures: "with" === sI ? [...II.withoutFeatures, RI] : WI(II.withoutFeatures)
      }
    }
    const bI = "section",
      xI = "sort",
      SI = "filters",
      HI = "q",
      pI = "banned",
      vI = "popular",
      KI = "strict";

    function rI(II) {
      var RI, sI, QI;
      const eI = II.get(bI),
        gI = (null !== (RI = II.get(SI)) && void 0 !== RI ? RI : KI).split(","),
        MI = II.get(pI);
      return {
        section: "favourites" === eI || "mine" === eI ? eI : "explore",
        sort: null !== (sI = WI.C.find((RI => RI === II.get(xI)))) && void 0 !== sI ? sI : vI,
        withFeatures: JI.filter((II => gI.includes(II) && !gI.includes(`-${II}`))),
        withoutFeatures: JI.filter((II => gI.includes(`-${II}`))),
        searchQuery: (null === (QI = II.get(HI)) || void 0 === QI ? void 0 : QI.slice(0, WI.O)) || null,
        pageNumber: (0, TI.f)(II.get(TI.d)),
        banned: "only" === MI ? "with" : "include" === MI ? null : "without"
      }
    }

    function dI(II, RI) {
      var sI;
      const WI = LI(RI);
      (0, TI.h)(II, bI, "explore" === RI.section ? null : RI.section), (0, TI.h)(II, xI, RI.sort === vI ? null : RI.sort), (0, TI.h)(II, SI, WI === KI ? null : WI), (0, TI.h)(II, HI, RI.searchQuery), (0, TI.h)(II, pI, null !== (sI = EI(RI.banned)) && void 0 !== sI ? sI : null), (0, TI.l)(II, RI.pageNumber)
    }

    function jI(II) {
      const RI = new URLSearchParams;
      return dI(RI, {
        section: "explore",
        sort: vI,
        withFeatures: "strict" === II ? [II] : [II, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${eI}?${RI.toString()}`
    }

    function nI(II) {
      return LI(II) === KI
    }

    function ZI(II) {
      return null !== II.searchQuery || "with" === II.banned || LI(II) !== KI
    }

    function LI(II) {
      return JI.flatMap((RI => {
        const sI = XI(II, RI);
        return "with" === sI ? [RI] : "without" === sI ? [`-${RI}`] : []
      })).join(",")
    }
    const CI = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      FI = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function iI(II) {
      return Math.round(100 * Math.max(0, 1 - 1 / II))
    }

    function mI(II, RI, sI, QI) {
      const TI = [];
      II.isBanned && TI.push({
        tone: "warning",
        text: QI("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: eI
      } = II;
      if (null === II.brokenError || eI && !eI.error || TI.push({
          tone: "warning",
          text: QI("shaderPackListing:ownerBroken"),
          detail: II.brokenError
        }), null !== eI && void 0 !== eI && eI.error) TI.push({
        tone: "warning",
        text: QI(RI ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, WI.o)(eI.error) ? null : eI.error
      });
      else if (eI) {
        const II = null === eI.renderNotBefore ? 0 : eI.renderNotBefore - sI,
          WI = String(Math.ceil(II / 6e4)),
          gI = QI(RI ? II > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : II > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: WI
          });
        TI.push({
          tone: "info",
          text: gI,
          detail: null
        })
      }
      return II.listed || TI.push({
        tone: "info",
        text: QI("shaderPackListing:ownerUnlisted"),
        detail: null
      }), TI
    }

    function VI(II) {
      return Math.max(1, Math.round(II / 1024))
    }

    function DI(II, RI, sI) {
      return II instanceof QI.c && II.errorMessageForUser ? II.errorMessageForUser : RI(sI)
    }
  },
  8325: (II, RI, sI) => {
    sI.d(RI, {
      A: () => SI,
      C: () => TI,
      D: () => gI,
      G: () => eI,
      J: () => WI,
      L: () => cI,
      O: () => lI,
      Q: () => xI,
      S: () => AI,
      W: () => OI,
      c: () => qI,
      g: () => wI,
      i: () => XI,
      m: () => zI,
      o: () => bI,
      r: () => JI,
      v: () => HI,
      x: () => MI,
      y: () => QI
    });
    const WI = ["forest", "desert", "water", "night", "cave"];
    const QI = {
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
      TI = ["popular", "updated", "newest"],
      eI = 3,
      gI = 32,
      MI = 300;

    function OI(II, RI) {
      return II.slice(0, RI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const lI = 64,
      AI = 512,
      cI = 18e5;

    function zI(II) {
      const RI = II,
        sI = null === RI || void 0 === RI ? void 0 : RI.files;
      return "number" === typeof(null === RI || void 0 === RI ? void 0 : RI.apiVersion) && "string" === typeof RI.name && (null === RI.author || "string" === typeof RI.author) && (void 0 === RI.keepCircleShadows || "boolean" === typeof RI.keepCircleShadows) && "object" === typeof sI && null !== sI && Object.values(sI).every((II => "string" === typeof II))
    }

    function JI(II, RI) {
      return {
        apiVersion: RI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === RI.keepCircleShadows
      }
    }
    const qI = "Bloxdhub",
      XI = "https://bloxdhub.com/shaders";

    function wI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const EI = "Screenshot generation failed.",
      kI = "Its screenshots couldn't be generated:";

    function bI(II) {
      var RI;
      return II === EI || null !== (RI = null === II || void 0 === II ? void 0 : II.startsWith(kI)) && void 0 !== RI && RI
    }

    function xI(II, RI) {
      return `shaderPacks/${II}/${RI}.json`
    }

    function SI(II, RI, sI, WI) {
      return null === RI.renderId ? HI(II, RI.baselineVersion, sI, WI) : `${II}/${function(II,RI,sI,WI){return`shaderPacks/${II}/${RI}/${sI}-${WI}.webp`}(RI.packId,RI.renderId,sI,WI)}`
    }

    function HI(II, RI, sI, WI) {
      return `${II}/${function(II,RI,sI){return`shaderPacks/baseline/${II}/${RI}-${sI}.webp`}(RI,sI,WI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);