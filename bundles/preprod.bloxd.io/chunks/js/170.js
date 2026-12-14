export const id = 170;
export const ids = [170];
export const modules = {
  42383: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      ShaderPackCategory: () => Nw
    });
    var dT = NT(78),
      yT = NT(1828),
      rT = NT(1414),
      xT = NT(120),
      YT = NT(9037),
      GT = NT(997),
      oT = NT(5397),
      VT = NT(9068),
      hT = NT(9057),
      mT = NT(5418),
      WT = NT(9064),
      BT = NT(5427),
      FT = NT(8975),
      RT = NT(9088),
      ST = NT(4767),
      AT = NT(7462),
      DT = NT(5370);
    const MT = ["none", ...WT.SHADER_PACK_PRESETS, "custom"];

    function uT(TT) {
      return null === TT ? "none" : (0, WT.isShaderPackPreset)(TT.preset) ? TT.preset : "custom"
    }

    function fT(TT, wT) {
      return TT ? "checking" : !1 === wT ? "noWebGpu" : "unchecked"
    }

    function kT(TT, wT) {
      const NT = (0, VT.storedPackOutcome)(TT, wT);
      return "none" !== NT.kind || "noCompiler" === NT.reason || "presetOff" === NT.reason && null !== TT && null !== wT && (0, VT.shaderPackNeedsCheck)(TT, wT)
    }
    var XT = NT(1513);
    const UT = {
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

    function lT(TT) {
      let {
        value: wT,
        onChange: NT,
        busy: dT,
        presetsDisabled: yT,
        onlyNone: rT,
        ownPackName: xT,
        t: YT
      } = TT;
      const GT = MT.map((TT => {
        const wT = UT[TT];
        return {
          value: TT,
          label: (0, XT.jsxs)(XT.Fragment, {
            children: [(0, XT.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: YT(wT.title)
            }), (0, XT.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === TT && null !== xT ? (0, AT.l)(YT, "shaderPack:customSubtitlePack", {
                name: xT
              }) : YT(wT.subtitle)
            })]
          }),
          disabled: dT || rT && "none" !== TT || (0, WT.isShaderPackPreset)(TT) && yT
        }
      }));
      return (0, XT.jsx)(ST.e, {
        className: "ShaderPackChoices",
        options: GT,
        value: wT,
        onChange: NT,
        ariaLabel: YT("settingsMenu:shaderPack")
      })
    }
    var bT = NT(9023),
      gT = NT(1901),
      eT = NT(1891),
      LT = NT(26),
      ET = NT(2496),
      iT = NT(2026),
      cT = NT(129),
      KT = NT(37559);

    function jT() {
      const {
        gameState: TT
      } = (0, LT.i)(["gameState"]);
      return "landingPage" === TT || "studio" === TT ? "inPlace" : xT.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function PT() {
      const {
        pathname: TT,
        search: wT
      } = (0, gT.z)();
      return function() {
        let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${TT}${wT}`;
        (0, FT.G)(NT), (0, iT.i)()
      }
    }

    function qT(TT) {
      const wT = PT(),
        NT = (0, eT.useNavigatePreserveSearch)(),
        yT = (0, dT.useRef)(!1);
      return dT => {
        if ("newTab" !== TT) return "inPlace" === TT ? (wT(), void NT(dT)) : void(yT.current || (yT.current = !0, async function() {
          const TT = "shaderPackListing:leaveGameToBrowse";
          return ET.gameBridge.latest("connectedGame").replay ? (0, KT.b)(TT) : (0, KT.f)(TT)
        }().then((TT => {
          TT && (wT("/"), NT(dT))
        })).finally((() => {
          yT.current = !1
        }))));
        window.open(cT.currentUrl.mergeSearchParamsInto(dT), "_blank", "noopener")
      }
    }

    function zT(TT) {
      let {
        to: wT,
        className: NT,
        children: dT
      } = TT;
      const yT = jT(),
        rT = PT(),
        xT = qT(yT);
      return "leaveGame" === yT ? (0, XT.jsx)("a", {
        className: NT,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          xT(wT)
        },
        onKeyDown: TT => {
          "Enter" === TT.key && TT.target === TT.currentTarget && (TT.preventDefault(), xT(wT))
        },
        children: dT
      }) : (0, XT.jsx)(eT.LinkPreserveSearch, {
        to: wT,
        className: NT,
        target: "newTab" === yT ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === yT && rT()
        },
        children: dT
      })
    }
    var sT = NT(1318),
      aT = NT.n(sT),
      pT = NT(5405),
      nT = NT(1763),
      vT = NT(9017);
    const JT = {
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
      OT = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function CT(TT, wT, NT) {
      const dT = void 0 !== wT.preset ? OT[TT] : void 0;
      return void 0 !== dT ? dT : "failed" === TT && NT ? "shaderPack:notThisBrowser" : "failedRecheck" === TT && wT.listing ? "shaderPack:statusFailedRecheckListed" : JT[TT]
    }

    function ZT(TT) {
      var wT, NT;
      let {
        stored: dT,
        checking: yT,
        webGpuUsable: rT,
        changePending: xT,
        compiler: YT,
        t: GT
      } = TT;
      const oT = function(TT, wT, NT, dT, yT) {
          const rT = (0, VT.storedPackOutcome)(TT, yT);
          return "none" === rT.kind ? "noCompiler" === rT.reason ? wT ? "checking" : "noCompiler" : "presetOff" === rT.reason ? (0, VT.shaderPackNeedsCheck)(TT, yT) ? fT(wT, NT) : "failedRecheck" : "otherApiVersion" === rT.reason ? "wrongApiVersion" : "failed" : (0, DT.g)() ? "harnessBuild" : "blocked" === rT.kind ? (0, VT.shaderPackNeedsCheck)(TT, yT) ? fT(wT, NT) : "failedRecheck" : !1 === NT ? "offNoWebGpu" : dT ? "readyAfterReload" : "ready"
        }(dT, yT, rT, xT, YT),
        mT = "failed" === oT || "failedRecheck" === oT,
        WT = mT || "wrongApiVersion" === oT || "noCompiler" === oT,
        BT = "ready" === oT || "readyAfterReload" === oT,
        FT = BT ? dT.validation.offInStrict : [],
        RT = mT ? (0, hT.c)(dT.validation) : null,
        ST = null !== (wT = null === RT || void 0 === RT ? void 0 : RT.warnings) && void 0 !== wT ? wT : BT && null !== (NT = dT.validation.warnings) && void 0 !== NT ? NT : [];
      return (0, XT.jsxs)(XT.Fragment, {
        children: [(0, XT.jsxs)("div", {
          className: aT()("ShaderPackStatus", {
            Ready: "ready" === oT,
            Failed: WT
          }),
          children: ["ready" === oT && (0, XT.jsx)(nT.d, {
            name: "circle-check"
          }), WT && (0, XT.jsx)(nT.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === oT ? (0, DT.e)() : GT(CT(oT, dT, !0 === (null === RT || void 0 === RT ? void 0 : RT.forWarnings)), {
            packVersion: String(dT.manifest.apiVersion),
            version: String(pT.d)
          })]
        }), RT && (0, XT.jsx)(vT.d, {
          diagnostics: RT.errors,
          more: dT.validation.moreErrors,
          t: GT
        }), (0, XT.jsx)(vT.e, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: FT,
          t: GT
        }), (0, XT.jsx)(vT.e, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: ST,
          t: GT
        })]
      })
    }
    var IT = NT(1860),
      tT = NT(1065);

    function QT(TT) {
      let {
        pack: wT,
        keptAside: NT,
        removeDisabled: dT,
        iJ: rT,
        paused: xT,
        t: YT,
        ...GT
      } = TT;
      const {
        name: oT,
        author: VT,
        description: hT
      } = wT.manifest;
      return (0, XT.jsxs)("div", {
        className: aT()("SettingBox ShaderPackSummary", {
          KeptAside: NT
        }),
        children: [(0, XT.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, XT.jsxs)("div", {
            children: [(0, XT.jsx)("div", {
              className: "ShaderPackName",
              children: oT
            }), VT && (0, XT.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, AT.l)(YT, "shaderPack:byAuthor", {
                author: VT
              })
            }), hT && (0, XT.jsx)("div", {
              className: "ShaderPackDescription",
              children: hT
            }), wT.listing && (0, XT.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, XT.jsx)(zT, {
                to: (0, FT.X)(wT.listing.packId),
                className: "ShaderPackListingLink",
                children: YT("shaderPackListing:openPackPage")
              })
            })]
          }), (0, XT.jsx)(yT.R, {
            disabled: dT,
            onClick: rT,
            children: YT("shaderPack:removePack")
          })]
        }), !NT && !xT && (0, XT.jsx)(ZT, {
          stored: wT,
          t: YT,
          ...GT
        })]
      })
    }
    var HT = NT(37282);
    const Tw = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function ww(TT) {
      return null !== TT && void 0 === TT.preset ? TT : null
    }

    function Nw(TT) {
      var wT;
      let {
        setApplySettingsCallback: NT
      } = TT;
      const {
        t: ST
      } = (0, rT.G)(), AT = qT(jT()), [DT, MT] = (0, dT.useState)(null), [fT, UT] = (0, dT.useState)(null), [gT, eT] = (0, dT.useState)(null), [LT, ET] = (0, dT.useState)(null), [iT] = (0, dT.useState)(GT.n), [cT, KT] = (0, dT.useState)(!1), [PT, sT] = (0, dT.useState)(!0), [aT, pT] = (0, dT.useState)(!1), nT = (0, tT.b)(), [vT, JT] = (0, dT.useState)(null), {
        loading: OT,
        error: CT,
        setError: Nw,
        onFiles: dw
      } = (0, bT.f)((async TT => {
        const wT = await (0, YT.loadPageShaderPackCompiler)();
        if (!wT) return void Nw(ST("shaderPack:compilerUnavailable"));
        eT(wT);
        const NT = (0, VT.toStoredShaderPack)(TT, await (0, hT.h)(wT, TT.files));
        (0, BT.noteShaderPackChosen)(), await (0, VT.saveShaderPack)(NT, wT) ? (UT(null), MT(NT), yw(DT, NT, wT)) : Nw(ST("shaderPack:saveFailed"))
      }));

      function yw(TT, wT, dT) {
        (function(TT, wT, NT, dT) {
          return NT || kT(TT, dT) || kT(wT, dT)
        })(TT, wT, (0, oT.d)(), dT) && ((0, oT.g)(), NT((() => RT.j)))
      }
      async function rw(TT, wT) {
        sT(!0), JT(TT), Nw(null), (0, BT.noteShaderPackChosen)();
        try {
          await wT()
        } catch (NT) {
          console.error("Failed to change the shader pack", NT), Nw(ST("shaderPack:unexpectedError"))
        } finally {
          sT(!1), JT(null)
        }
      }(0, dT.useEffect)((() => {
        let TT = !1;
        return async function() {
          const wT = (0, xT.hasUsableWebGpuAdapter)(),
            [NT, dT] = await Promise.all([(0, mT.g)(), (0, VT.loadOwnShaderPack)()]);
          if (TT) return;
          MT(NT), UT(dT), pT(!0), sT(!1);
          const yT = null !== NT ? (0, YT.loadPageShaderPackCompiler)() : null,
            rT = await wT;
          if (TT) return;
          ET(rT), rT || (0, HT.f)().then((wT => {
            TT || KT(wT)
          }));
          const GT = await yT;
          if (TT) return;
          if (eT(GT), null === NT || null === GT) return;
          const oT = await (0, WT.withCurrentPreset)(NT, GT),
            BT = rT && !(0, tT.b)() && (0, VT.shaderPackNeedsCheck)(oT, GT) ? await (0, hT.d)(oT, GT) : oT;
          TT || BT === NT || MT((TT => TT === NT ? BT : TT))
        }().catch((wT => {
          console.error("Failed to load the stored shader pack", wT), TT || Nw(ST("shaderPack:unexpectedError"))
        })).finally((() => {
          TT || (sT(!1), pT(!1))
        })), () => {
          TT = !0
        }
      }), []);
      const xw = null !== vT && void 0 !== vT ? vT : PT ? null : uT(DT),
        Yw = ww(DT),
        Gw = null !== Yw && void 0 !== Yw ? Yw : fT,
        ow = {
          checking: aT,
          webGpuUsable: LT,
          changePending: (0, oT.d)(),
          compiler: gT,
          t: ST
        };
      return (0, XT.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, XT.jsx)("div", {
          className: "ShaderPackIntro",
          children: ST("shaderPack:intro")
        }), (0, XT.jsx)(lT, {
          value: xw,
          onChange: function(TT) {
            const wT = uT(DT);
            TT !== wT && ("custom" === TT && null === fT || (0, IT.reportAnalyticsClick)({
              id: Tw[TT],
              value: wT
            }), "custom" !== TT ? function(TT) {
              rw(TT, (async () => {
                let wT = gT,
                  NT = null;
                if ("none" !== TT) {
                  if (wT = await (0, YT.loadPageShaderPackCompiler)(), !wT) return void Nw(ST("shaderPack:compilerUnavailable"));
                  eT(wT);
                  const dT = await (0, WT.loadShaderPackPreset)(TT);
                  NT = (0, WT.toStoredPreset)(dT, await (0, hT.h)(wT, dT.files, TT), TT)
                }
                if (!await (0, VT.switchShaderPack)(NT, wT)) return void Nw(ST("shaderPack:saveFailed"));
                "low" === TT && (0, BT.noteLowPresetChosen)();
                const dT = ww(DT);
                null !== dT && UT(dT), MT(NT), yw(nT ? null : DT, NT, wT)
              }))
            }(TT) : null !== fT ? rw("custom", (async () => {
              const TT = null !== gT && void 0 !== gT ? gT : await (0, YT.loadPageShaderPackCompiler)();
              eT(TT);
              const wT = await (0, VT.restoreOwnShaderPack)(TT);
              if (null !== wT) {
                if (UT(null), MT(wT), yw(DT, wT, TT), LT && null !== TT && (0, VT.shaderPackNeedsCheck)(wT, TT)) {
                  pT(!0);
                  try {
                    const NT = await (0, hT.d)(wT, TT);
                    MT((TT => TT === wT ? NT : TT))
                  } finally {
                    pT(!1)
                  }
                }
              } else Nw(ST("shaderPack:saveFailed"))
            })) : AT(FT.R))
          },
          busy: PT || OT,
          presetsDisabled: aT || !0 !== LT,
          onlyNone: nT,
          ownPackName: null !== (wT = null === Gw || void 0 === Gw ? void 0 : Gw.manifest.name) && void 0 !== wT ? wT : null,
          t: ST
        }), nT ? (0, XT.jsx)("div", {
          className: "SettingsBoxWarning",
          children: ST(null !== DT ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === LT && (0, XT.jsx)("div", {
          className: "SettingsBoxWarning",
          children: ST(iT ? "shaderPack:needsWebGpuDisabledUntilRestart" : cT ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== CT && (0, XT.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [ST("general:error"), ": ", CT]
        }), (0, WT.isShaderPackPreset)(xw) && !nT && (0, XT.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === DT || void 0 === DT ? void 0 : DT.preset) === xw && null === vT ? (0, XT.jsx)(ZT, {
            stored: DT,
            ...ow
          }) : (0, XT.jsx)("div", {
            className: "ShaderPackStatus",
            children: ST("shaderPack:statusChecking")
          })
        }), (0, XT.jsx)(zT, {
          to: FT.R,
          className: "ShaderPackBrowseLink",
          children: (0, XT.jsx)(yT.m, {
            className: "ShaderPackBrowseButton",
            children: ST("shaderPackListing:browse")
          })
        }), Gw && (0, XT.jsx)(QT, {
          pack: Gw,
          keptAside: null === Yw,
          removeDisabled: PT || OT,
          iJ: function() {
            return rw(null, (async () => {
              if (null === ww(DT)) return await (0, VT.forgetOwnShaderPack)(), void UT(null);
              await (0, VT.removeShaderPack)(), MT(null), yw(nT ? null : DT, null, gT)
            }))
          },
          paused: nT,
          ...ow
        }), (0, XT.jsx)(bT.d, {
          busy: PT || OT || aT,
          disabled: PT || OT || aT || !0 !== LT || nT,
          onFiles: dw
        })]
      })
    }
  },
  9017: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      e: () => GT
    });
    var dT = NT(1763),
      yT = NT(7462),
      rT = NT(1513);
    const xT = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function YT(TT) {
      let {
        diagnostics: wT,
        more: NT = 0,
        t: dT
      } = TT;
      return (0, rT.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [wT.map(((TT, wT) => {
          const NT = (0, yT.i)(TT),
            YT = function(TT, wT) {
              const NT = (0, yT.e)(null !== TT && void 0 !== TT ? TT : []);
              if (0 === NT.length) return null;
              return NT.map((TT => TT.map((TT => wT(xT[TT]))).join(", "))).join("; ")
            }(TT.variants, dT);
          return (0, rT.jsxs)("li", {
            children: [NT && (0, rT.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: NT
            }), TT.message, YT && (0, rT.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: dT("shaderPack:onlyIn", {
                variants: YT
              })
            })]
          }, wT)
        })), NT > 0 && (0, rT.jsx)("li", {
          children: dT("shaderPack:moreErrors", {
            count: String(NT)
          })
        })]
      })
    }

    function GT(TT) {
      let {
        className: wT,
        label: NT,
        diagnostics: yT,
        t: xT
      } = TT;
      return 0 === yT.length ? null : (0, rT.jsxs)(rT.Fragment, {
        children: [(0, rT.jsxs)("div", {
          className: wT,
          children: [(0, rT.jsx)(dT.d, {
            name: "triangle-exclamation"
          }), " ", xT(NT)]
        }), (0, rT.jsx)(YT, {
          diagnostics: yT,
          t: xT
        })]
      })
    }
  },
  9023: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => FT,
      f: () => RT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(7414),
      YT = NT(1842),
      GT = NT(1763),
      oT = NT(1414),
      VT = NT(9031),
      hT = NT(5707),
      mT = NT(7462),
      WT = NT(7465),
      BT = NT(1513);

    function FT(TT) {
      let {
        busy: wT,
        disabled: NT,
        onFiles: dT
      } = TT;
      const {
        t: yT
      } = (0, oT.G)(), {
        getRootProps: VT,
        getInputProps: hT,
        isDragActive: mT,
        open: FT
      } = (0, xT.b)({
        onDrop: dT,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: NT
      });
      return (0, BT.jsxs)("div", {
        ...VT({
          className: rT()("ShaderPackDropZone", {
            ActiveDrag: mT,
            Disabled: NT
          })
        }),
        children: [(0, BT.jsx)("input", {
          ...hT({
            webkitdirectory: "true"
          })
        }), wT && (0, BT.jsx)(YT.b, {}), !wT && (0, BT.jsxs)(BT.Fragment, {
          children: [(0, BT.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, BT.jsx)(GT.d, {
              name: "up-from-bracket"
            })
          }), (0, BT.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: yT((0, WT.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, BT.jsx)(WT.b, {
            disabled: NT,
            openFolderPicker: FT,
            onFiles: dT
          })]
        })]
      })
    }

    function RT(TT) {
      const {
        t: wT
      } = (0, oT.G)(), [NT, yT] = (0, dT.useState)(!1), [rT, xT] = (0, dT.useState)(null), YT = (0, dT.useRef)(!1);
      return {
        loading: NT,
        error: rT,
        setError: xT,
        onFiles: async function(NT) {
          if (!YT.current) {
            YT.current = !0, yT(!0), xT(null);
            try {
              await TT(await (0, VT.c)(NT))
            } catch (dT) {
              dT instanceof hT.e ? xT((0, mT.l)(wT, dT.translationKey, dT.params)) : (console.error("Failed to load the shader pack", dT), xT(wT("shaderPack:unexpectedError")))
            } finally {
              YT.current = !1, yT(!1)
            }
          }
        }
      }
    }
  },
  8975: (TT, wT, NT) => {
    NT.d(wT, {
      $: () => YT,
      B: () => ST,
      E: () => bT,
      G: () => VT,
      J: () => eT,
      L: () => FT,
      N: () => qT,
      O: () => jT,
      R: () => xT,
      V: () => PT,
      X: () => GT,
      db: () => cT,
      e: () => AT,
      f: () => UT,
      fb: () => KT,
      ib: () => DT,
      j: () => RT,
      jb: () => gT,
      n: () => mT,
      o: () => hT,
      p: () => LT,
      r: () => WT,
      t: () => ET,
      u: () => zT,
      y: () => BT
    });
    var dT = NT(8980),
      yT = NT(714),
      rT = NT(6527);
    const xT = "/shader-packs",
      YT = `${xT}/publish`;

    function GT(TT) {
      return `${xT}/${encodeURIComponent(TT)}`
    }
    let oT = null;

    function VT(TT) {
      oT = TT
    }

    function hT() {
      return oT
    }

    function mT() {
      oT = null
    }

    function WT(TT) {
      return TT.playerHasRank("developer") || TT.playerHasRank("admin")
    }
    const BT = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      FT = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function RT(TT, wT) {
      return TT.withFeatures.includes(wT) ? "with" : TT.withoutFeatures.includes(wT) ? "without" : null
    }

    function ST(TT) {
      return null === TT ? "with" : "with" === TT ? "without" : null
    }

    function AT(TT) {
      return "with" === TT ? "only" : null === TT ? "include" : void 0
    }

    function DT(TT, wT) {
      const NT = RT(TT, wT),
        dT = TT => TT.filter((TT => TT !== wT));
      return {
        withFeatures: null === NT ? [...TT.withFeatures, wT] : dT(TT.withFeatures),
        withoutFeatures: "with" === NT ? [...TT.withoutFeatures, wT] : dT(TT.withoutFeatures)
      }
    }
    const MT = "section",
      uT = "sort",
      fT = "filters",
      kT = "q",
      XT = "banned",
      UT = "popular",
      lT = "strict";

    function bT(TT) {
      var wT, NT, yT;
      const xT = TT.get(MT),
        YT = (null !== (wT = TT.get(fT)) && void 0 !== wT ? wT : lT).split(","),
        GT = TT.get(XT);
      return {
        section: "favourites" === xT || "mine" === xT ? xT : "explore",
        sort: null !== (NT = dT.B.find((wT => wT === TT.get(uT)))) && void 0 !== NT ? NT : UT,
        withFeatures: BT.filter((TT => YT.includes(TT) && !YT.includes(`-${TT}`))),
        withoutFeatures: BT.filter((TT => YT.includes(`-${TT}`))),
        searchQuery: (null === (yT = TT.get(kT)) || void 0 === yT ? void 0 : yT.slice(0, dT.J)) || null,
        pageNumber: (0, rT.g)(TT.get(rT.d)),
        banned: "only" === GT ? "with" : "include" === GT ? null : "without"
      }
    }

    function gT(TT, wT) {
      var NT;
      const dT = iT(wT);
      (0, rT.i)(TT, MT, "explore" === wT.section ? null : wT.section), (0, rT.i)(TT, uT, wT.sort === UT ? null : wT.sort), (0, rT.i)(TT, fT, dT === lT ? null : dT), (0, rT.i)(TT, kT, wT.searchQuery), (0, rT.i)(TT, XT, null !== (NT = AT(wT.banned)) && void 0 !== NT ? NT : null), (0, rT.k)(TT, wT.pageNumber)
    }

    function eT(TT) {
      const wT = new URLSearchParams;
      return gT(wT, {
        section: "explore",
        sort: UT,
        withFeatures: "strict" === TT ? [TT] : [TT, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${xT}?${wT.toString()}`
    }

    function LT(TT) {
      return iT(TT) === lT
    }

    function ET(TT) {
      return null !== TT.searchQuery || "with" === TT.banned || iT(TT) !== lT
    }

    function iT(TT) {
      return BT.flatMap((wT => {
        const NT = RT(TT, wT);
        return "with" === NT ? [wT] : "without" === NT ? [`-${wT}`] : []
      })).join(",")
    }
    const cT = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      KT = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function jT(TT) {
      return Math.round(100 * Math.max(0, 1 - 1 / TT))
    }

    function PT(TT, wT, NT, yT) {
      const rT = [];
      TT.isBanned && rT.push({
        tone: "warning",
        text: yT("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: xT
      } = TT;
      if (null === TT.brokenError || xT && !xT.error || rT.push({
          tone: "warning",
          text: yT("shaderPackListing:ownerBroken"),
          detail: TT.brokenError
        }), null !== xT && void 0 !== xT && xT.error) rT.push({
        tone: "warning",
        text: yT(wT ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, dT.m)(xT.error) ? null : xT.error
      });
      else if (xT) {
        const TT = null === xT.renderNotBefore ? 0 : xT.renderNotBefore - NT,
          dT = String(Math.ceil(TT / 6e4)),
          YT = yT(wT ? TT > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : TT > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: dT
          });
        rT.push({
          tone: "info",
          text: YT,
          detail: null
        })
      }
      return TT.listed || rT.push({
        tone: "info",
        text: yT("shaderPackListing:ownerUnlisted"),
        detail: null
      }), rT
    }

    function qT(TT) {
      return Math.max(1, Math.round(TT / 1024))
    }

    function zT(TT, wT, NT) {
      return TT instanceof yT.e && TT.errorMessageForUser ? TT.errorMessageForUser : wT(NT)
    }
  },
  9057: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      d: () => WT,
      h: () => hT
    });
    var dT = NT(5374),
      yT = NT(9064),
      rT = NT(9068),
      xT = NT(5436),
      YT = NT(774);
    const GT = 100,
      oT = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function VT(TT) {
      var wT;
      const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
        dT = TT.errors.length > 0 && 0 === TT.moreErrors && TT.errors.every((TT => null !== TT.file && oT.some((wT => TT.message.includes(wT))) && NT.some((wT => wT.file === TT.file && wT.line === TT.line))));
      return dT ? {
        forWarnings: dT,
        errors: NT,
        warnings: []
      } : {
        forWarnings: dT,
        errors: TT.errors,
        warnings: NT
      }
    }

    function hT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.y)();
      return mT(TT, TT.VZ(wT, (0, xT.shaderPackTextures)()), NT, dT)
    }
    async function mT(TT, wT, NT, yT) {
      if (wT.errors.length > 0) return BT(TT, wT.errors, wT);
      const rT = await
      function(TT) {
        return (0, YT.d)(TT, "validate the shader pack")
      }(yT);
      if (!rT) return null;
      if (void 0 !== NT && (0, dT.k)(NT)) return BT(TT, [], wT);
      const xT = await async function(TT) {
        try {
          return await TT.requestDevice()
        } catch (wT) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", wT), null
        }
      }(rT);
      if (!xT) return null;
      let GT = !1;
      xT.lost.then((() => {
        GT = !0
      }));
      try {
        const NT = await Promise.all(wT.validationModules.map((wT => async function(TT, wT, NT) {
          wT.pushErrorScope("validation");
          const dT = wT.createShaderModule({
              code: NT.code
            }),
            yT = wT.popErrorScope(),
            {
              messages: rT
            } = await dT.getCompilationInfo(),
            xT = rT.filter((TT => "error" === TT.type)).map((wT => TT.mapValidationMessage(NT, wT))),
            YT = await yT;
          YT && 0 === xT.length && xT.push({
            file: null,
            line: 0,
            message: YT.message,
            variants: [NT.key]
          });
          return xT
        }(TT, xT, wT))));
        return GT ? null : BT(TT, TT.uZ(NT.flat()), wT)
      } catch (oT) {
        return console.error("Couldn't validate the shader pack on WebGPU.", oT), null
      } finally {
        xT.destroy()
      }
    }
    async function WT(TT, wT) {
      var NT, dT;
      let GT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wT.VZ((0, rT.storedShaderPackFiles)(TT), (0, xT.shaderPackTextures)());
      if (!(0, rT.shaderPackNeedsCheck)(TT, wT) || (0, rT.isOtherApiVersion)(TT) || null !== (NT = TT.validation) && void 0 !== NT && NT.failedInGame) return TT;
      const oT = await mT(wT, GT(), (0, yT.shippedPresetOf)(TT), (0, YT.y)());
      if (!oT) return TT;
      const VT = !1 === (null === (dT = TT.validation) || void 0 === dT ? void 0 : dT.ok) && !TT.validation.fromRecheck,
        hT = {
          ...TT,
          validation: VT ? oT : {
            ...oT,
            fromRecheck: !0
          }
        };
      return await (0, rT.replaceShaderPack)(TT, hT, wT) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hT
    }

    function BT(TT, wT, NT) {
      return {
        headerVersion: (0, rT.pageShaderPackValidationVersion)(TT),
        ok: 0 === wT.length,
        errors: wT.slice(0, GT),
        moreErrors: Math.max(0, wT.length - GT),
        offInStrict: NT.offInStrict,
        warnings: NT.warnings
      }
    }
  },
  8980: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => fT,
      B: () => rT,
      C: () => YT,
      D: () => xT,
      E: () => dT,
      I: () => mT,
      J: () => VT,
      N: () => uT,
      R: () => hT,
      S: () => oT,
      d: () => FT,
      e: () => ST,
      h: () => RT,
      j: () => WT,
      m: () => MT,
      n: () => BT,
      q: () => kT,
      u: () => GT,
      w: () => yT
    });
    const dT = ["forest", "desert", "water", "night", "cave"];
    const yT = {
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
      rT = ["popular", "updated", "newest"],
      xT = 3,
      YT = 32,
      GT = 300;

    function oT(TT, wT) {
      return TT.slice(0, wT).replace(/[\uD800-\uDBFF]$/, "")
    }
    const VT = 64,
      hT = 512,
      mT = 18e5;

    function WT(TT) {
      const wT = TT,
        NT = null === wT || void 0 === wT ? void 0 : wT.files;
      return "number" === typeof(null === wT || void 0 === wT ? void 0 : wT.apiVersion) && "string" === typeof wT.name && (null === wT.author || "string" === typeof wT.author) && (void 0 === wT.keepCircleShadows || "boolean" === typeof wT.keepCircleShadows) && "object" === typeof NT && null !== NT && Object.values(NT).every((TT => "string" === typeof TT))
    }

    function BT(TT, wT) {
      return {
        apiVersion: wT.apiVersion,
        name: TT.name,
        author: TT.ownerName,
        description: TT.description || null,
        keepCircleShadows: !0 === wT.keepCircleShadows
      }
    }
    const FT = "Bloxdhub",
      RT = "https://bloxdhub.com/shaders";

    function ST(TT) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(TT)}`
    }
    const AT = "Screenshot generation failed.",
      DT = "Its screenshots couldn't be generated:";

    function MT(TT) {
      var wT;
      return TT === AT || null !== (wT = null === TT || void 0 === TT ? void 0 : TT.startsWith(DT)) && void 0 !== wT && wT
    }

    function uT(TT, wT) {
      return `shaderPacks/${TT}/${wT}.json`
    }

    function fT(TT, wT, NT, dT) {
      return null === wT.renderId ? kT(TT, wT.baselineVersion, NT, dT) : `${TT}/${function(TT,wT,NT,dT){return`shaderPacks/${TT}/${wT}/${NT}-${dT}.webp`}(wT.packId,wT.renderId,NT,dT)}`
    }

    function kT(TT, wT, NT, dT) {
      return `${TT}/${function(TT,wT,NT){return`shaderPacks/baseline/${TT}/${wT}-${NT}.webp`}(wT,NT,dT)}`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);