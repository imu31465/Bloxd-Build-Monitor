export const id = 152;
export const ids = [152];
export const modules = {
  44604: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      ShaderPackCategory: () => sC
    });
    var ks = ts(49),
      os = ts(1766),
      Es = ts(1428),
      Ps = ts(91),
      Os = ts(8550),
      zs = ts(955),
      hs = ts(4548),
      ps = ts(8592),
      xs = ts(8579),
      Ds = ts(4570),
      qs = ts(8587),
      fs = ts(4573),
      Hs = ts(8484),
      Ts = ts(6876),
      Ms = ts(4910),
      ws = ts(6917),
      Xs = ts(4539);
    const As = ["none", ...qs.SHADER_PACK_PRESETS, "custom"];

    function Ss(ss) {
      return null === ss ? "none" : (0, qs.isShaderPackPreset)(ss.preset) ? ss.preset : "custom"
    }

    function us(ss, Cs) {
      return ss ? "checking" : !1 === Cs ? "noWebGpu" : "unchecked"
    }

    function ns(ss, Cs) {
      const ts = (0, ps.storedPackOutcome)(ss, Cs);
      return "none" !== ts.kind || "noCompiler" === ts.reason || "presetOff" === ts.reason && null !== ss && null !== Cs && (0, ps.shaderPackNeedsCheck)(ss, Cs)
    }
    var vs = ts(1516);
    const ls = {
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

    function Vs(ss) {
      let {
        value: Cs,
        onChange: ts,
        busy: ks,
        presetsDisabled: os,
        onlyNone: Es,
        ownPackName: Ps,
        t: Os
      } = ss;
      const zs = As.map((ss => {
        const Cs = ls[ss];
        return {
          value: ss,
          label: (0, vs.jsxs)(vs.Fragment, {
            children: [(0, vs.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Os(Cs.title)
            }), (0, vs.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ss && null !== Ps ? (0, ws.g)(Os, "shaderPack:customSubtitlePack", {
                name: Ps
              }) : Os(Cs.subtitle)
            })]
          }),
          disabled: ks || Es && "none" !== ss || (0, qs.isShaderPackPreset)(ss) && os
        }
      }));
      return (0, vs.jsx)(Ms.c, {
        className: "ShaderPackChoices",
        options: zs,
        value: Cs,
        onChange: ts,
        ariaLabel: Os("settingsMenu:shaderPack")
      })
    }
    var Gs = ts(8537),
      as = ts(1853),
      Fs = ts(1839),
      Bs = ts(12),
      bs = ts(1974),
      cs = ts(100);

    function Ks() {
      const {
        gameState: ss
      } = (0, Bs.j)(["gameState"]);
      return "landingPage" !== ss && "studio" !== ss
    }

    function Rs() {
      const {
        pathname: ss,
        search: Cs
      } = (0, as.r)();
      return () => {
        (0, Hs.B)(`${ss}${Cs}`), (0, bs.e)()
      }
    }

    function Ls(ss) {
      let {
        to: Cs,
        className: ts,
        children: ks
      } = ss;
      const os = Ks(),
        Es = Rs();
      return (0, vs.jsx)(Fs.LinkPreserveSearch, {
        to: Cs,
        className: ts,
        target: os ? "_blank" : void 0,
        onClick: () => {
          os || Es()
        },
        children: ks
      })
    }
    var gs = ts(1325),
      Us = ts.n(gs),
      ys = ts(4557),
      Ws = ts(1679),
      is = ts(8529);
    const rs = {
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
      Zs = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Qs(ss, Cs, ts) {
      const ks = void 0 !== Cs.preset ? Zs[ss] : void 0;
      return void 0 !== ks ? ks : "failed" === ss && ts ? "shaderPack:notThisBrowser" : "failedRecheck" === ss && Cs.listing ? "shaderPack:statusFailedRecheckListed" : rs[ss]
    }

    function Is(ss) {
      var Cs, ts;
      let {
        stored: ks,
        checking: os,
        webGpuUsable: Es,
        changePending: Ps,
        compiler: Os,
        t: zs
      } = ss;
      const hs = function(ss, Cs, ts, ks, os) {
          const Es = (0, ps.storedPackOutcome)(ss, os);
          return "none" === Es.kind ? "noCompiler" === Es.reason ? Cs ? "checking" : "noCompiler" : "presetOff" === Es.reason ? (0, ps.shaderPackNeedsCheck)(ss, os) ? us(Cs, ts) : "failedRecheck" : "otherApiVersion" === Es.reason ? "wrongApiVersion" : "failed" : (0, Xs.e)() ? "harnessBuild" : "blocked" === Es.kind ? (0, ps.shaderPackNeedsCheck)(ss, os) ? us(Cs, ts) : "failedRecheck" : !1 === ts ? "offNoWebGpu" : ks ? "readyAfterReload" : "ready"
        }(ks, os, Es, Ps, Os),
        Ds = "failed" === hs || "failedRecheck" === hs,
        qs = Ds || "wrongApiVersion" === hs || "noCompiler" === hs,
        fs = "ready" === hs || "readyAfterReload" === hs,
        Hs = fs ? ks.validation.offInStrict : [],
        Ts = Ds ? (0, xs.d)(ks.validation) : null,
        Ms = null !== (Cs = null === Ts || void 0 === Ts ? void 0 : Ts.warnings) && void 0 !== Cs ? Cs : fs && null !== (ts = ks.validation.warnings) && void 0 !== ts ? ts : [];
      return (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsxs)("div", {
          className: Us()("ShaderPackStatus", {
            Ready: "ready" === hs,
            Failed: qs
          }),
          children: ["ready" === hs && (0, vs.jsx)(Ws.c, {
            name: "circle-check"
          }), qs && (0, vs.jsx)(Ws.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === hs ? (0, Xs.d)() : zs(Qs(hs, ks, !0 === (null === Ts || void 0 === Ts ? void 0 : Ts.forWarnings)), {
            packVersion: String(ks.manifest.apiVersion),
            version: String(ys.b)
          })]
        }), Ts && (0, vs.jsx)(is.c, {
          diagnostics: Ts.errors,
          more: ks.validation.moreErrors,
          t: zs
        }), (0, vs.jsx)(is.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Hs,
          t: zs
        }), (0, vs.jsx)(is.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Ms,
          t: zs
        })]
      })
    }
    var Ys = ts(1803),
      ds = ts(1116);

    function es(ss) {
      let {
        pack: Cs,
        keptAside: ts,
        removeDisabled: ks,
        bJ: Es,
        paused: Ps,
        t: Os,
        ...zs
      } = ss;
      const {
        name: hs,
        author: ps,
        description: xs
      } = Cs.manifest;
      return (0, vs.jsxs)("div", {
        className: Us()("SettingBox ShaderPackSummary", {
          KeptAside: ts
        }),
        children: [(0, vs.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, vs.jsxs)("div", {
            children: [(0, vs.jsx)("div", {
              className: "ShaderPackName",
              children: hs
            }), ps && (0, vs.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ws.g)(Os, "shaderPack:byAuthor", {
                author: ps
              })
            }), xs && (0, vs.jsx)("div", {
              className: "ShaderPackDescription",
              children: xs
            }), Cs.listing && (0, vs.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, vs.jsx)(Ls, {
                to: (0, Hs.S)(Cs.listing.packId),
                className: "ShaderPackListingLink",
                children: Os("shaderPackListing:openPackPage")
              })
            })]
          }), (0, vs.jsx)(os.K, {
            disabled: ks,
            onClick: Es,
            children: Os("shaderPack:removePack")
          })]
        }), !ts && !Ps && (0, vs.jsx)(Is, {
          stored: Cs,
          t: Os,
          ...zs
        })]
      })
    }
    const Ns = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function ms(ss) {
      return null !== ss && void 0 === ss.preset ? ss : null
    }

    function sC(ss) {
      var Cs;
      let {
        setApplySettingsCallback: ts
      } = ss;
      const {
        t: Ms
      } = (0, Es.F)(), ws = function() {
        const ss = Ks(),
          Cs = Rs(),
          ts = (0, Fs.useNavigatePreserveSearch)();
        return ks => {
          ss ? window.open(cs.currentUrl.mergeSearchParamsInto(ks), "_blank", "noopener") : (Cs(), ts(ks))
        }
      }(), [Xs, As] = (0, ks.useState)(null), [us, ls] = (0, ks.useState)(null), [as, Bs] = (0, ks.useState)(null), [bs, gs] = (0, ks.useState)(null), [Us] = (0, ks.useState)(zs.n), [ys, Ws] = (0, ks.useState)(!0), [is, rs] = (0, ks.useState)(!1), Zs = (0, ds.e)(), [Qs, sC] = (0, ks.useState)(null), {
        loading: CC,
        error: tC,
        setError: kC,
        onFiles: oC
      } = (0, Gs.h)((async ss => {
        const Cs = await (0, Os.loadPageShaderPackCompiler)();
        if (!Cs) return void kC(Ms("shaderPack:compilerUnavailable"));
        Bs(Cs);
        const ts = (0, ps.toStoredShaderPack)(ss, await (0, xs.g)(Cs, ss.files, !1));
        (0, fs.noteShaderPackChosen)(), await (0, ps.saveShaderPack)(ts, Cs) ? (ls(null), As(ts), EC(Xs, ts, Cs)) : kC(Ms("shaderPack:saveFailed"))
      }));

      function EC(ss, Cs, ks) {
        (function(ss, Cs, ts, ks) {
          return ts || ns(ss, ks) || ns(Cs, ks)
        })(ss, Cs, (0, hs.d)(), ks) && ((0, hs.h)(), ts((() => Ts.k)))
      }
      async function PC(ss, Cs) {
        Ws(!0), sC(ss), kC(null), (0, fs.noteShaderPackChosen)();
        try {
          await Cs()
        } catch (ts) {
          console.error("Failed to change the shader pack", ts), kC(Ms("shaderPack:unexpectedError"))
        } finally {
          Ws(!1), sC(null)
        }
      }(0, ks.useEffect)((() => {
        let ss = !1;
        return async function() {
          const Cs = (0, Ps.hasUsableWebGpuAdapter)(),
            [ts, ks] = await Promise.all([(0, Ds.g)(), (0, ps.loadOwnShaderPack)()]);
          if (ss) return;
          As(ts), ls(ks), rs(!0), Ws(!1);
          const os = null !== ts ? (0, Os.loadPageShaderPackCompiler)() : null,
            Es = await Cs;
          if (ss) return;
          gs(Es);
          const zs = await os;
          if (ss) return;
          if (Bs(zs), null === ts || null === zs) return;
          const hs = await (0, qs.withCurrentPreset)(ts, zs),
            fs = Es && !(0, ds.e)() && (0, ps.shaderPackNeedsCheck)(hs, zs) ? await (0, xs.f)(hs, zs) : hs;
          ss || fs === ts || As((ss => ss === ts ? fs : ss))
        }().catch((Cs => {
          console.error("Failed to load the stored shader pack", Cs), ss || kC(Ms("shaderPack:unexpectedError"))
        })).finally((() => {
          ss || (Ws(!1), rs(!1))
        })), () => {
          ss = !0
        }
      }), []);
      const OC = null !== Qs && void 0 !== Qs ? Qs : ys ? null : Ss(Xs),
        zC = ms(Xs),
        hC = null !== zC && void 0 !== zC ? zC : us,
        pC = {
          checking: is,
          webGpuUsable: bs,
          changePending: (0, hs.d)(),
          compiler: as,
          t: Ms
        };
      return (0, vs.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, vs.jsx)("div", {
          className: "ShaderPackIntro",
          children: Ms("shaderPack:intro")
        }), (0, vs.jsx)(Vs, {
          value: OC,
          onChange: function(ss) {
            const Cs = Ss(Xs);
            ss !== Cs && ("custom" === ss && null === us || (0, Ys.reportAnalyticsClick)({
              id: Ns[ss],
              value: Cs
            }), "custom" !== ss ? function(ss) {
              PC(ss, (async () => {
                let Cs = as,
                  ts = null;
                if ("none" !== ss) {
                  if (Cs = await (0, Os.loadPageShaderPackCompiler)(), !Cs) return void kC(Ms("shaderPack:compilerUnavailable"));
                  Bs(Cs);
                  const ks = await (0, qs.loadShaderPackPreset)(ss);
                  ts = (0, qs.toStoredPreset)(ks, await (0, xs.g)(Cs, ks.files, !0), ss)
                }
                if (!await (0, ps.switchShaderPack)(ts, Cs)) return void kC(Ms("shaderPack:saveFailed"));
                const ks = ms(Xs);
                null !== ks && ls(ks), As(ts), EC(Zs ? null : Xs, ts, Cs)
              }))
            }(ss) : null !== us ? PC("custom", (async () => {
              const ss = null !== as && void 0 !== as ? as : await (0, Os.loadPageShaderPackCompiler)();
              Bs(ss);
              const Cs = await (0, ps.restoreOwnShaderPack)(ss);
              if (null !== Cs) {
                if (ls(null), As(Cs), EC(Xs, Cs, ss), bs && null !== ss && (0, ps.shaderPackNeedsCheck)(Cs, ss)) {
                  rs(!0);
                  try {
                    const ts = await (0, xs.f)(Cs, ss);
                    As((ss => ss === Cs ? ts : ss))
                  } finally {
                    rs(!1)
                  }
                }
              } else kC(Ms("shaderPack:saveFailed"))
            })) : ws(Hs.L))
          },
          busy: ys || CC,
          presetsDisabled: is || !0 !== bs,
          onlyNone: Zs,
          ownPackName: null !== (Cs = null === hC || void 0 === hC ? void 0 : hC.manifest.name) && void 0 !== Cs ? Cs : null,
          t: Ms
        }), Zs ? (0, vs.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ms(null !== Xs ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === bs && (0, vs.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ms(Us ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== tC && (0, vs.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Ms("general:error"), ": ", tC]
        }), (0, qs.isShaderPackPreset)(OC) && !Zs && (0, vs.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Xs || void 0 === Xs ? void 0 : Xs.preset) === OC && null === Qs ? (0, vs.jsx)(Is, {
            stored: Xs,
            ...pC
          }) : (0, vs.jsx)("div", {
            className: "ShaderPackStatus",
            children: Ms("shaderPack:statusChecking")
          })
        }), (0, vs.jsx)(Ls, {
          to: Hs.L,
          className: "ShaderPackBrowseLink",
          children: (0, vs.jsx)(os.h, {
            className: "ShaderPackBrowseButton",
            children: Ms("shaderPackListing:browse")
          })
        }), hC && (0, vs.jsx)(es, {
          pack: hC,
          keptAside: null === zC,
          removeDisabled: ys || CC,
          bJ: function() {
            return PC(null, (async () => {
              if (null === ms(Xs)) return await (0, ps.forgetOwnShaderPack)(), void ls(null);
              await (0, ps.removeShaderPack)(), As(null), EC(Zs ? null : Xs, null, as)
            }))
          },
          paused: Zs,
          ...pC
        }), (0, vs.jsx)(Gs.e, {
          busy: ys || CC || is,
          disabled: ys || CC || is || !0 !== bs || Zs,
          onFiles: oC
        })]
      })
    }
  },
  8529: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      g: () => zs
    });
    var ks = ts(1679),
      os = ts(6917),
      Es = ts(1516);
    const Ps = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Os(ss) {
      let {
        diagnostics: Cs,
        more: ts = 0,
        t: ks
      } = ss;
      return (0, Es.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Cs.map(((ss, Cs) => {
          const ts = (0, os.f)(ss),
            Os = function(ss, Cs) {
              const ts = (0, os.b)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === ts.length) return null;
              return ts.map((ss => ss.map((ss => Cs(Ps[ss]))).join(", "))).join("; ")
            }(ss.variants, ks);
          return (0, Es.jsxs)("li", {
            children: [ts && (0, Es.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: ts
            }), ss.message, Os && (0, Es.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: ks("shaderPack:onlyIn", {
                variants: Os
              })
            })]
          }, Cs)
        })), ts > 0 && (0, Es.jsx)("li", {
          children: ks("shaderPack:moreErrors", {
            count: String(ts)
          })
        })]
      })
    }

    function zs(ss) {
      let {
        className: Cs,
        label: ts,
        diagnostics: os,
        t: Ps
      } = ss;
      return 0 === os.length ? null : (0, Es.jsxs)(Es.Fragment, {
        children: [(0, Es.jsxs)("div", {
          className: Cs,
          children: [(0, Es.jsx)(ks.c, {
            name: "triangle-exclamation"
          }), " ", Ps(ts)]
        }), (0, Es.jsx)(Os, {
          diagnostics: os,
          t: Ps
        })]
      })
    }
  },
  8537: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Hs,
      h: () => Ts
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(6828),
      Os = ts(1778),
      zs = ts(1679),
      hs = ts(1428),
      ps = ts(8542),
      xs = ts(5107),
      Ds = ts(6917),
      qs = ts(6920),
      fs = ts(1516);

    function Hs(ss) {
      let {
        busy: Cs,
        disabled: ts,
        onFiles: ks
      } = ss;
      const {
        t: os
      } = (0, hs.F)(), {
        getRootProps: ps,
        getInputProps: xs,
        isDragActive: Ds,
        open: Hs
      } = (0, Ps.b)({
        onDrop: ks,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ts
      });
      return (0, fs.jsxs)("div", {
        ...ps({
          className: Es()("ShaderPackDropZone", {
            ActiveDrag: Ds,
            Disabled: ts
          })
        }),
        children: [(0, fs.jsx)("input", {
          ...xs({
            webkitdirectory: "true"
          })
        }), Cs && (0, fs.jsx)(Os.b, {}), !Cs && (0, fs.jsxs)(fs.Fragment, {
          children: [(0, fs.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, fs.jsx)(zs.c, {
              name: "up-from-bracket"
            })
          }), (0, fs.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: os((0, qs.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, fs.jsx)(qs.d, {
            disabled: ts,
            openFolderPicker: Hs,
            onFiles: ks
          })]
        })]
      })
    }

    function Ts(ss) {
      const {
        t: Cs
      } = (0, hs.F)(), [ts, os] = (0, ks.useState)(!1), [Es, Ps] = (0, ks.useState)(null), Os = (0, ks.useRef)(!1);
      return {
        loading: ts,
        error: Es,
        setError: Ps,
        onFiles: async function(ts) {
          if (!Os.current) {
            Os.current = !0, os(!0), Ps(null);
            try {
              await ss(await (0, ps.b)(ts))
            } catch (ks) {
              ks instanceof xs.d ? Ps((0, Ds.g)(Cs, ks.translationKey, ks.params)) : (console.error("Failed to load the shader pack", ks), Ps(Cs("shaderPack:unexpectedError")))
            } finally {
              Os.current = !1, os(!1)
            }
          }
        }
      }
    }
  },
  8484: (ss, Cs, ts) => {
    ts.d(Cs, {
      $: () => as,
      B: () => ps,
      D: () => Fs,
      E: () => Hs,
      G: () => Us,
      J: () => Ls,
      L: () => Ps,
      P: () => gs,
      S: () => zs,
      T: () => Os,
      U: () => Ks,
      V: () => Rs,
      Z: () => Xs,
      b: () => ws,
      c: () => ls,
      e: () => Ts,
      i: () => Ds,
      m: () => xs,
      o: () => Bs,
      r: () => qs,
      t: () => bs,
      u: () => ys,
      v: () => fs,
      w: () => Ms,
      x: () => Gs
    });
    var ks = ts(8486),
      os = ts(692),
      Es = ts(6004);
    const Ps = "/shader-packs",
      Os = `${Ps}/publish`;

    function zs(ss) {
      return `${Ps}/${encodeURIComponent(ss)}`
    }
    let hs = null;

    function ps(ss) {
      hs = ss
    }

    function xs() {
      return hs
    }

    function Ds() {
      hs = null
    }

    function qs(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const fs = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Hs = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ts(ss, Cs) {
      return ss.withFeatures.includes(Cs) ? "with" : ss.withoutFeatures.includes(Cs) ? "without" : null
    }

    function Ms(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function ws(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function Xs(ss, Cs) {
      const ts = Ts(ss, Cs),
        ks = ss => ss.filter((ss => ss !== Cs));
      return {
        withFeatures: null === ts ? [...ss.withFeatures, Cs] : ks(ss.withFeatures),
        withoutFeatures: "with" === ts ? [...ss.withoutFeatures, Cs] : ks(ss.withoutFeatures)
      }
    }
    const As = "section",
      Ss = "sort",
      us = "filters",
      ns = "q",
      vs = "banned",
      ls = "popular",
      Vs = "strict";

    function Gs(ss) {
      var Cs, ts, os;
      const Ps = ss.get(As),
        Os = (null !== (Cs = ss.get(us)) && void 0 !== Cs ? Cs : Vs).split(","),
        zs = ss.get(vs);
      return {
        section: "favourites" === Ps || "mine" === Ps ? Ps : "explore",
        sort: null !== (ts = ks.D.find((Cs => Cs === ss.get(Ss)))) && void 0 !== ts ? ts : ls,
        withFeatures: fs.filter((ss => Os.includes(ss) && !Os.includes(`-${ss}`))),
        withoutFeatures: fs.filter((ss => Os.includes(`-${ss}`))),
        searchQuery: (null === (os = ss.get(ns)) || void 0 === os ? void 0 : os.slice(0, ks.M)) || null,
        pageNumber: (0, Es.e)(ss.get(Es.d)),
        banned: "only" === zs ? "with" : "include" === zs ? null : "without"
      }
    }

    function as(ss, Cs) {
      var ts;
      const ks = cs(Cs);
      (0, Es.g)(ss, As, "explore" === Cs.section ? null : Cs.section), (0, Es.g)(ss, Ss, Cs.sort === ls ? null : Cs.sort), (0, Es.g)(ss, us, ks === Vs ? null : ks), (0, Es.g)(ss, ns, Cs.searchQuery), (0, Es.g)(ss, vs, null !== (ts = ws(Cs.banned)) && void 0 !== ts ? ts : null), (0, Es.j)(ss, Cs.pageNumber)
    }

    function Fs(ss) {
      const Cs = new URLSearchParams;
      return as(Cs, {
        section: "explore",
        sort: ls,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ps}?${Cs.toString()}`
    }

    function Bs(ss) {
      return cs(ss) === Vs
    }

    function bs(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || cs(ss) !== Vs
    }

    function cs(ss) {
      return fs.flatMap((Cs => {
        const ts = Ts(ss, Cs);
        return "with" === ts ? [Cs] : "without" === ts ? [`-${Cs}`] : []
      })).join(",")
    }
    const Ks = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Rs = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ls(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function gs(ss, Cs, ts, os) {
      const Es = [];
      ss.isBanned && Es.push({
        tone: "warning",
        text: os("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ps
      } = ss;
      if (null === ss.brokenError || Ps && !Ps.error || Es.push({
          tone: "warning",
          text: os("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== Ps && void 0 !== Ps && Ps.error) Es.push({
        tone: "warning",
        text: os(Cs ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, ks.m)(Ps.error) ? null : Ps.error
      });
      else if (Ps) {
        const ss = null === Ps.renderNotBefore ? 0 : Ps.renderNotBefore - ts,
          ks = String(Math.ceil(ss / 6e4)),
          Os = os(Cs ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: ks
          });
        Es.push({
          tone: "info",
          text: Os,
          detail: null
        })
      }
      return ss.listed || Es.push({
        tone: "info",
        text: os("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Es
    }

    function Us(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function ys(ss, Cs, ts) {
      return ss instanceof os.b && ss.errorMessageForUser ? ss.errorMessageForUser : Cs(ts)
    }
  },
  8486: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => us,
      D: () => Es,
      F: () => Os,
      G: () => Ps,
      I: () => ks,
      L: () => Ds,
      M: () => ps,
      O: () => Ss,
      R: () => xs,
      S: () => hs,
      c: () => Hs,
      e: () => Ms,
      h: () => Ts,
      i: () => qs,
      m: () => As,
      q: () => fs,
      s: () => ns,
      t: () => zs,
      x: () => os
    });
    const ks = ["forest", "desert", "water", "night", "cave"];
    const os = {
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
      Es = ["popular", "updated", "newest"],
      Ps = 3,
      Os = 32,
      zs = 300;

    function hs(ss, Cs) {
      return ss.slice(0, Cs).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ps = 64,
      xs = 512,
      Ds = 18e5;

    function qs(ss) {
      const Cs = ss,
        ts = null === Cs || void 0 === Cs ? void 0 : Cs.files;
      return "number" === typeof(null === Cs || void 0 === Cs ? void 0 : Cs.apiVersion) && "string" === typeof Cs.name && (null === Cs.author || "string" === typeof Cs.author) && (void 0 === Cs.keepCircleShadows || "boolean" === typeof Cs.keepCircleShadows) && "object" === typeof ts && null !== ts && Object.values(ts).every((ss => "string" === typeof ss))
    }

    function fs(ss, Cs) {
      return {
        apiVersion: Cs.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === Cs.keepCircleShadows
      }
    }
    const Hs = "Bloxdhub",
      Ts = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ws = "Screenshot generation failed.",
      Xs = "Its screenshots couldn't be generated:";

    function As(ss) {
      var Cs;
      return ss === ws || null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.startsWith(Xs)) && void 0 !== Cs && Cs
    }

    function Ss(ss, Cs) {
      return `shaderPacks/${ss}/${Cs}.json`
    }

    function us(ss, Cs, ts, ks) {
      return null === Cs.renderId ? ns(ss, Cs.baselineVersion, ts, ks) : `${ss}/${function(ss,Cs,ts,ks){return`shaderPacks/${ss}/${Cs}/${ts}-${ks}.webp`}(Cs.packId,Cs.renderId,ts,ks)}`
    }

    function ns(ss, Cs, ts, ks) {
      return `${ss}/${function(ss,Cs,ts){return`shaderPacks/baseline/${ss}/${Cs}-${ts}.webp`}(Cs,ts,ks)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);