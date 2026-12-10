export const id = 165;
export const ids = [165];
export const modules = {
  42426: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      ShaderPackCategory: () => et
    });
    var bf = If(77),
      ef = If(1768),
      Lf = If(1379),
      nf = If(99),
      Ef = If(8747),
      af = If(998),
      df = If(5175),
      sf = If(8794),
      Df = If(8783),
      zf = If(5194),
      uf = If(8792),
      Xf = If(5201),
      of = If(8689),
      Cf = If(8814),
      wf = If(4573),
      Uf = If(7177),
      Jf = If(5172);
    const rf = ["none", ...uf.SHADER_PACK_PRESETS, "custom"];

    function Tf(ff) {
      return null === ff ? "none" : (0, uf.isShaderPackPreset)(ff.preset) ? ff.preset : "custom"
    }

    function Of(ff, tf) {
      return ff ? "checking" : !1 === tf ? "noWebGpu" : "unchecked"
    }

    function kf(ff, tf) {
      const If = (0, sf.storedPackOutcome)(ff, tf);
      return "none" !== If.kind || "noCompiler" === If.reason || "presetOff" === If.reason && null !== ff && null !== tf && (0, sf.shaderPackNeedsCheck)(ff, tf)
    }
    var Kf = If(1474);
    const lf = {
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

    function Bf(ff) {
      let {
        value: tf,
        onChange: If,
        busy: bf,
        presetsDisabled: ef,
        onlyNone: Lf,
        ownPackName: nf,
        t: Ef
      } = ff;
      const af = rf.map((ff => {
        const tf = lf[ff];
        return {
          value: ff,
          label: (0, Kf.jsxs)(Kf.Fragment, {
            children: [(0, Kf.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Ef(tf.title)
            }), (0, Kf.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ff && null !== nf ? (0, Uf.j)(Ef, "shaderPack:customSubtitlePack", {
                name: nf
              }) : Ef(tf.subtitle)
            })]
          }),
          disabled: bf || Lf && "none" !== ff || (0, uf.isShaderPackPreset)(ff) && ef
        }
      }));
      return (0, Kf.jsx)(wf.b, {
        className: "ShaderPackChoices",
        options: af,
        value: tf,
        onChange: If,
        ariaLabel: Ef("settingsMenu:shaderPack")
      })
    }
    var Qf = If(8736),
      Yf = If(1853),
      Af = If(1845),
      Sf = If(22),
      Vf = If(2412),
      jf = If(1975),
      Rf = If(109),
      Pf = If(37541);

    function yf() {
      const {
        gameState: ff
      } = (0, Sf.m)(["gameState"]);
      return "landingPage" === ff || "studio" === ff ? "inPlace" : nf.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function mf() {
      const {
        pathname: ff,
        search: tf
      } = (0, Yf.p)();
      return function() {
        let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${ff}${tf}`;
        (0, of.N)(If), (0, jf.d)()
      }
    }

    function hf(ff) {
      const tf = mf(),
        If = (0, Af.useNavigatePreserveSearch)(),
        ef = (0, bf.useRef)(!1);
      return bf => {
        if ("newTab" !== ff) return "inPlace" === ff ? (tf(), void If(bf)) : void(ef.current || (ef.current = !0, async function() {
          const ff = "shaderPackListing:leaveGameToBrowse";
          return Vf.gameBridge.latest("connectedGame").replay ? (0, Pf.c)(ff) : (0, Pf.d)(ff)
        }().then((ff => {
          ff && (tf("/"), If(bf))
        })).finally((() => {
          ef.current = !1
        }))));
        window.open(Rf.currentUrl.mergeSearchParamsInto(bf), "_blank", "noopener")
      }
    }

    function vf(ff) {
      let {
        to: tf,
        className: If,
        children: bf
      } = ff;
      const ef = yf(),
        Lf = mf(),
        nf = hf(ef);
      return "leaveGame" === ef ? (0, Kf.jsx)("a", {
        className: If,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          nf(tf)
        },
        onKeyDown: ff => {
          "Enter" === ff.key && ff.target === ff.currentTarget && (ff.preventDefault(), nf(tf))
        },
        children: bf
      }) : (0, Kf.jsx)(Af.LinkPreserveSearch, {
        to: tf,
        className: If,
        target: "newTab" === ef ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === ef && Lf()
        },
        children: bf
      })
    }
    var Nf = If(1293),
      Gf = If.n(Nf),
      Zf = If(5179),
      xf = If(1686),
      Mf = If(8727);
    const Wf = {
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
      qf = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function gf(ff, tf, If) {
      const bf = void 0 !== tf.preset ? qf[ff] : void 0;
      return void 0 !== bf ? bf : "failed" === ff && If ? "shaderPack:notThisBrowser" : "failedRecheck" === ff && tf.listing ? "shaderPack:statusFailedRecheckListed" : Wf[ff]
    }

    function pf(ff) {
      var tf, If;
      let {
        stored: bf,
        checking: ef,
        webGpuUsable: Lf,
        changePending: nf,
        compiler: Ef,
        t: af
      } = ff;
      const df = function(ff, tf, If, bf, ef) {
          const Lf = (0, sf.storedPackOutcome)(ff, ef);
          return "none" === Lf.kind ? "noCompiler" === Lf.reason ? tf ? "checking" : "noCompiler" : "presetOff" === Lf.reason ? (0, sf.shaderPackNeedsCheck)(ff, ef) ? Of(tf, If) : "failedRecheck" : "otherApiVersion" === Lf.reason ? "wrongApiVersion" : "failed" : (0, Jf.f)() ? "harnessBuild" : "blocked" === Lf.kind ? (0, sf.shaderPackNeedsCheck)(ff, ef) ? Of(tf, If) : "failedRecheck" : !1 === If ? "offNoWebGpu" : bf ? "readyAfterReload" : "ready"
        }(bf, ef, Lf, nf, Ef),
        zf = "failed" === df || "failedRecheck" === df,
        uf = zf || "wrongApiVersion" === df || "noCompiler" === df,
        Xf = "ready" === df || "readyAfterReload" === df,
        of = Xf ? bf.validation.offInStrict : [],
        Cf = zf ? (0, Df.d)(bf.validation) : null,
        wf = null !== (tf = null === Cf || void 0 === Cf ? void 0 : Cf.warnings) && void 0 !== tf ? tf : Xf && null !== (If = bf.validation.warnings) && void 0 !== If ? If : [];
      return (0, Kf.jsxs)(Kf.Fragment, {
        children: [(0, Kf.jsxs)("div", {
          className: Gf()("ShaderPackStatus", {
            Ready: "ready" === df,
            Failed: uf
          }),
          children: ["ready" === df && (0, Kf.jsx)(xf.b, {
            name: "circle-check"
          }), uf && (0, Kf.jsx)(xf.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === df ? (0, Jf.d)() : af(gf(df, bf, !0 === (null === Cf || void 0 === Cf ? void 0 : Cf.forWarnings)), {
            packVersion: String(bf.manifest.apiVersion),
            version: String(Zf.c)
          })]
        }), Cf && (0, Kf.jsx)(Mf.e, {
          diagnostics: Cf.errors,
          more: bf.validation.moreErrors,
          t: af
        }), (0, Kf.jsx)(Mf.i, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: of,
          t: af
        }), (0, Kf.jsx)(Mf.i, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: wf,
          t: af
        })]
      })
    }
    var Ff = If(1799),
      Hf = If(1050);

    function ft(ff) {
      let {
        pack: tf,
        keptAside: If,
        removeDisabled: bf,
        QV: Lf,
        paused: nf,
        t: Ef,
        ...af
      } = ff;
      const {
        name: df,
        author: sf,
        description: Df
      } = tf.manifest;
      return (0, Kf.jsxs)("div", {
        className: Gf()("SettingBox ShaderPackSummary", {
          KeptAside: If
        }),
        children: [(0, Kf.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Kf.jsxs)("div", {
            children: [(0, Kf.jsx)("div", {
              className: "ShaderPackName",
              children: df
            }), sf && (0, Kf.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Uf.j)(Ef, "shaderPack:byAuthor", {
                author: sf
              })
            }), Df && (0, Kf.jsx)("div", {
              className: "ShaderPackDescription",
              children: Df
            }), tf.listing && (0, Kf.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Kf.jsx)(vf, {
                to: (0, of._)(tf.listing.packId),
                className: "ShaderPackListingLink",
                children: Ef("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Kf.jsx)(ef.X, {
            disabled: bf,
            onClick: Lf,
            children: Ef("shaderPack:removePack")
          })]
        }), !If && !nf && (0, Kf.jsx)(pf, {
          stored: tf,
          t: Ef,
          ...af
        })]
      })
    }
    var tt = If(37314);
    const It = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function bt(ff) {
      return null !== ff && void 0 === ff.preset ? ff : null
    }

    function et(ff) {
      var tf;
      let {
        setApplySettingsCallback: If
      } = ff;
      const {
        t: wf
      } = (0, Lf.B)(), Uf = hf(yf()), [Jf, rf] = (0, bf.useState)(null), [Of, lf] = (0, bf.useState)(null), [Yf, Af] = (0, bf.useState)(null), [Sf, Vf] = (0, bf.useState)(null), [jf] = (0, bf.useState)(af.l), [Rf, Pf] = (0, bf.useState)(!1), [mf, Nf] = (0, bf.useState)(!0), [Gf, Zf] = (0, bf.useState)(!1), xf = (0, Hf.d)(), [Mf, Wf] = (0, bf.useState)(null), {
        loading: qf,
        error: gf,
        setError: et,
        onFiles: Lt
      } = (0, Qf.c)((async ff => {
        const tf = await (0, Ef.loadPageShaderPackCompiler)();
        if (!tf) return void et(wf("shaderPack:compilerUnavailable"));
        Af(tf);
        const If = (0, sf.toStoredShaderPack)(ff, await (0, Df.i)(tf, ff.files, !1));
        (0, Xf.noteShaderPackChosen)(), await (0, sf.saveShaderPack)(If, tf) ? (lf(null), rf(If), nt(Jf, If, tf)) : et(wf("shaderPack:saveFailed"))
      }));

      function nt(ff, tf, bf) {
        (function(ff, tf, If, bf) {
          return If || kf(ff, bf) || kf(tf, bf)
        })(ff, tf, (0, df.c)(), bf) && ((0, df.e)(), If((() => Cf.m)))
      }
      async function Et(ff, tf) {
        Nf(!0), Wf(ff), et(null), (0, Xf.noteShaderPackChosen)();
        try {
          await tf()
        } catch (If) {
          console.error("Failed to change the shader pack", If), et(wf("shaderPack:unexpectedError"))
        } finally {
          Nf(!1), Wf(null)
        }
      }(0, bf.useEffect)((() => {
        let ff = !1;
        return async function() {
          const tf = (0, nf.hasUsableWebGpuAdapter)(),
            [If, bf] = await Promise.all([(0, zf.e)(), (0, sf.loadOwnShaderPack)()]);
          if (ff) return;
          rf(If), lf(bf), Zf(!0), Nf(!1);
          const ef = null !== If ? (0, Ef.loadPageShaderPackCompiler)() : null,
            Lf = await tf;
          if (ff) return;
          Vf(Lf), Lf || (0, tt.f)().then((tf => {
            ff || Pf(tf)
          }));
          const af = await ef;
          if (ff) return;
          if (Af(af), null === If || null === af) return;
          const df = await (0, uf.withCurrentPreset)(If, af),
            Xf = Lf && !(0, Hf.d)() && (0, sf.shaderPackNeedsCheck)(df, af) ? await (0, Df.f)(df, af) : df;
          ff || Xf === If || rf((ff => ff === If ? Xf : ff))
        }().catch((tf => {
          console.error("Failed to load the stored shader pack", tf), ff || et(wf("shaderPack:unexpectedError"))
        })).finally((() => {
          ff || (Nf(!1), Zf(!1))
        })), () => {
          ff = !0
        }
      }), []);
      const dt = null !== Mf && void 0 !== Mf ? Mf : mf ? null : Tf(Jf),
        ct = bt(Jf),
        st = null !== ct && void 0 !== ct ? ct : Of,
        Dt = {
          checking: Gf,
          webGpuUsable: Sf,
          changePending: (0, df.c)(),
          compiler: Yf,
          t: wf
        };
      return (0, Kf.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Kf.jsx)("div", {
          className: "ShaderPackIntro",
          children: wf("shaderPack:intro")
        }), (0, Kf.jsx)(Bf, {
          value: dt,
          onChange: function(ff) {
            const tf = Tf(Jf);
            ff !== tf && ("custom" === ff && null === Of || (0, Ff.reportAnalyticsClick)({
              id: It[ff],
              value: tf
            }), "custom" !== ff ? function(ff) {
              Et(ff, (async () => {
                let tf = Yf,
                  If = null;
                if ("none" !== ff) {
                  if (tf = await (0, Ef.loadPageShaderPackCompiler)(), !tf) return void et(wf("shaderPack:compilerUnavailable"));
                  Af(tf);
                  const bf = await (0, uf.loadShaderPackPreset)(ff);
                  If = (0, uf.toStoredPreset)(bf, await (0, Df.i)(tf, bf.files, !0), ff)
                }
                if (!await (0, sf.switchShaderPack)(If, tf)) return void et(wf("shaderPack:saveFailed"));
                "low" === ff && (0, Xf.noteLowPresetChosen)();
                const bf = bt(Jf);
                null !== bf && lf(bf), rf(If), nt(xf ? null : Jf, If, tf)
              }))
            }(ff) : null !== Of ? Et("custom", (async () => {
              const ff = null !== Yf && void 0 !== Yf ? Yf : await (0, Ef.loadPageShaderPackCompiler)();
              Af(ff);
              const tf = await (0, sf.restoreOwnShaderPack)(ff);
              if (null !== tf) {
                if (lf(null), rf(tf), nt(Jf, tf, ff), Sf && null !== ff && (0, sf.shaderPackNeedsCheck)(tf, ff)) {
                  Zf(!0);
                  try {
                    const If = await (0, Df.f)(tf, ff);
                    rf((ff => ff === tf ? If : ff))
                  } finally {
                    Zf(!1)
                  }
                }
              } else et(wf("shaderPack:saveFailed"))
            })) : Uf(of.U))
          },
          busy: mf || qf,
          presetsDisabled: Gf || !0 !== Sf,
          onlyNone: xf,
          ownPackName: null !== (tf = null === st || void 0 === st ? void 0 : st.manifest.name) && void 0 !== tf ? tf : null,
          t: wf
        }), xf ? (0, Kf.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wf(null !== Jf ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Sf && (0, Kf.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wf(jf ? "shaderPack:needsWebGpuDisabledUntilRestart" : Rf ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== gf && (0, Kf.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [wf("general:error"), ": ", gf]
        }), (0, uf.isShaderPackPreset)(dt) && !xf && (0, Kf.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Jf || void 0 === Jf ? void 0 : Jf.preset) === dt && null === Mf ? (0, Kf.jsx)(pf, {
            stored: Jf,
            ...Dt
          }) : (0, Kf.jsx)("div", {
            className: "ShaderPackStatus",
            children: wf("shaderPack:statusChecking")
          })
        }), (0, Kf.jsx)(vf, {
          to: of.U,
          className: "ShaderPackBrowseLink",
          children: (0, Kf.jsx)(ef.q, {
            className: "ShaderPackBrowseButton",
            children: wf("shaderPackListing:browse")
          })
        }), st && (0, Kf.jsx)(ft, {
          pack: st,
          keptAside: null === ct,
          removeDisabled: mf || qf,
          QV: function() {
            return Et(null, (async () => {
              if (null === bt(Jf)) return await (0, sf.forgetOwnShaderPack)(), void lf(null);
              await (0, sf.removeShaderPack)(), rf(null), nt(xf ? null : Jf, null, Yf)
            }))
          },
          paused: xf,
          ...Dt
        }), (0, Kf.jsx)(Qf.b, {
          busy: mf || qf || Gf,
          disabled: mf || qf || Gf || !0 !== Sf || xf,
          onFiles: Lt
        })]
      })
    }
  },
  8727: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => af
    });
    var bf = If(1686),
      ef = If(7177),
      Lf = If(1474);
    const nf = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ef(ff) {
      let {
        diagnostics: tf,
        more: If = 0,
        t: bf
      } = ff;
      return (0, Lf.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [tf.map(((ff, tf) => {
          const If = (0, ef.i)(ff),
            Ef = function(ff, tf) {
              const If = (0, ef.e)(null !== ff && void 0 !== ff ? ff : []);
              if (0 === If.length) return null;
              return If.map((ff => ff.map((ff => tf(nf[ff]))).join(", "))).join("; ")
            }(ff.variants, bf);
          return (0, Lf.jsxs)("li", {
            children: [If && (0, Lf.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: If
            }), ff.message, Ef && (0, Lf.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: bf("shaderPack:onlyIn", {
                variants: Ef
              })
            })]
          }, tf)
        })), If > 0 && (0, Lf.jsx)("li", {
          children: bf("shaderPack:moreErrors", {
            count: String(If)
          })
        })]
      })
    }

    function af(ff) {
      let {
        className: tf,
        label: If,
        diagnostics: ef,
        t: nf
      } = ff;
      return 0 === ef.length ? null : (0, Lf.jsxs)(Lf.Fragment, {
        children: [(0, Lf.jsxs)("div", {
          className: tf,
          children: [(0, Lf.jsx)(bf.b, {
            name: "triangle-exclamation"
          }), " ", nf(If)]
        }), (0, Lf.jsx)(Ef, {
          diagnostics: ef,
          t: nf
        })]
      })
    }
  },
  8736: (ff, tf, If) => {
    If.d(tf, {
      b: () => of,
      c: () => Cf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(7134),
      Ef = If(1776),
      af = If(1686),
      df = If(1379),
      sf = If(8742),
      Df = If(5474),
      zf = If(7177),
      uf = If(7181),
      Xf = If(1474);

    function of(ff) {
      let {
        busy: tf,
        disabled: If,
        onFiles: bf
      } = ff;
      const {
        t: ef
      } = (0, df.B)(), {
        getRootProps: sf,
        getInputProps: Df,
        isDragActive: zf,
        open: of
      } = (0, nf.b)({
        onDrop: bf,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: If
      });
      return (0, Xf.jsxs)("div", {
        ...sf({
          className: Lf()("ShaderPackDropZone", {
            ActiveDrag: zf,
            Disabled: If
          })
        }),
        children: [(0, Xf.jsx)("input", {
          ...Df({
            webkitdirectory: "true"
          })
        }), tf && (0, Xf.jsx)(Ef.d, {}), !tf && (0, Xf.jsxs)(Xf.Fragment, {
          children: [(0, Xf.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Xf.jsx)(af.b, {
              name: "up-from-bracket"
            })
          }), (0, Xf.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: ef((0, uf.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Xf.jsx)(uf.e, {
            disabled: If,
            openFolderPicker: of,
            onFiles: bf
          })]
        })]
      })
    }

    function Cf(ff) {
      const {
        t: tf
      } = (0, df.B)(), [If, ef] = (0, bf.useState)(!1), [Lf, nf] = (0, bf.useState)(null), Ef = (0, bf.useRef)(!1);
      return {
        loading: If,
        error: Lf,
        setError: nf,
        onFiles: async function(If) {
          if (!Ef.current) {
            Ef.current = !0, ef(!0), nf(null);
            try {
              await ff(await (0, sf.c)(If))
            } catch (bf) {
              bf instanceof Df.b ? nf((0, zf.j)(tf, bf.translationKey, bf.params)) : (console.error("Failed to load the shader pack", bf), nf(tf("shaderPack:unexpectedError")))
            } finally {
              Ef.current = !1, ef(!1)
            }
          }
        }
      }
    }
  },
  8689: (ff, tf, If) => {
    If.d(tf, {
      B: () => Vf,
      C: () => vf,
      D: () => Xf,
      G: () => wf,
      K: () => Qf,
      N: () => sf,
      Q: () => Af,
      R: () => of,
      S: () => hf,
      T: () => yf,
      U: () => nf,
      X: () => mf,
      _: () => af,
      cb: () => Ef,
      d: () => Uf,
      g: () => lf,
      gb: () => Rf,
      hb: () => Pf,
      j: () => Cf,
      kb: () => Jf,
      mb: () => Yf,
      n: () => zf,
      q: () => Df,
      u: () => Sf,
      y: () => uf
    });
    var bf = If(8693),
      ef = If(723),
      Lf = If(6313);
    const nf = "/shader-packs",
      Ef = `${nf}/publish`;

    function af(ff) {
      return `${nf}/${encodeURIComponent(ff)}`
    }
    let df = null;

    function sf(ff) {
      df = ff
    }

    function Df() {
      return df
    }

    function zf() {
      df = null
    }

    function uf(ff) {
      return ff.playerHasRank("developer") || ff.playerHasRank("admin")
    }
    const Xf = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      of = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Cf(ff, tf) {
      return ff.withFeatures.includes(tf) ? "with" : ff.withoutFeatures.includes(tf) ? "without" : null
    }

    function wf(ff) {
      return null === ff ? "with" : "with" === ff ? "without" : null
    }

    function Uf(ff) {
      return "with" === ff ? "only" : null === ff ? "include" : void 0
    }

    function Jf(ff, tf) {
      const If = Cf(ff, tf),
        bf = ff => ff.filter((ff => ff !== tf));
      return {
        withFeatures: null === If ? [...ff.withFeatures, tf] : bf(ff.withFeatures),
        withoutFeatures: "with" === If ? [...ff.withoutFeatures, tf] : bf(ff.withoutFeatures)
      }
    }
    const rf = "section",
      Tf = "sort",
      Of = "filters",
      kf = "q",
      Kf = "banned",
      lf = "popular",
      Bf = "strict";

    function Qf(ff) {
      var tf, If, ef;
      const nf = ff.get(rf),
        Ef = (null !== (tf = ff.get(Of)) && void 0 !== tf ? tf : Bf).split(","),
        af = ff.get(Kf);
      return {
        section: "favourites" === nf || "mine" === nf ? nf : "explore",
        sort: null !== (If = bf.G.find((tf => tf === ff.get(Tf)))) && void 0 !== If ? If : lf,
        withFeatures: Xf.filter((ff => Ef.includes(ff) && !Ef.includes(`-${ff}`))),
        withoutFeatures: Xf.filter((ff => Ef.includes(`-${ff}`))),
        searchQuery: (null === (ef = ff.get(kf)) || void 0 === ef ? void 0 : ef.slice(0, bf.Q)) || null,
        pageNumber: (0, Lf.e)(ff.get(Lf.b)),
        banned: "only" === af ? "with" : "include" === af ? null : "without"
      }
    }

    function Yf(ff, tf) {
      var If;
      const bf = jf(tf);
      (0, Lf.i)(ff, rf, "explore" === tf.section ? null : tf.section), (0, Lf.i)(ff, Tf, tf.sort === lf ? null : tf.sort), (0, Lf.i)(ff, Of, bf === Bf ? null : bf), (0, Lf.i)(ff, kf, tf.searchQuery), (0, Lf.i)(ff, Kf, null !== (If = Uf(tf.banned)) && void 0 !== If ? If : null), (0, Lf.k)(ff, tf.pageNumber)
    }

    function Af(ff) {
      const tf = new URLSearchParams;
      return Yf(tf, {
        section: "explore",
        sort: lf,
        withFeatures: "strict" === ff ? [ff] : [ff, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${nf}?${tf.toString()}`
    }

    function Sf(ff) {
      return jf(ff) === Bf
    }

    function Vf(ff) {
      return null !== ff.searchQuery || "with" === ff.banned || jf(ff) !== Bf
    }

    function jf(ff) {
      return Xf.flatMap((tf => {
        const If = Cf(ff, tf);
        return "with" === If ? [tf] : "without" === If ? [`-${tf}`] : []
      })).join(",")
    }
    const Rf = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Pf = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function yf(ff) {
      return Math.round(100 * Math.max(0, 1 - 1 / ff))
    }

    function mf(ff, tf, If, ef) {
      const Lf = [];
      ff.isBanned && Lf.push({
        tone: "warning",
        text: ef("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: nf
      } = ff;
      if (null === ff.brokenError || nf && !nf.error || Lf.push({
          tone: "warning",
          text: ef("shaderPackListing:ownerBroken"),
          detail: ff.brokenError
        }), null !== nf && void 0 !== nf && nf.error) Lf.push({
        tone: "warning",
        text: ef(tf ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, bf.q)(nf.error) ? null : nf.error
      });
      else if (nf) {
        const ff = null === nf.renderNotBefore ? 0 : nf.renderNotBefore - If,
          bf = String(Math.ceil(ff / 6e4)),
          Ef = ef(tf ? ff > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ff > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: bf
          });
        Lf.push({
          tone: "info",
          text: Ef,
          detail: null
        })
      }
      return ff.listed || Lf.push({
        tone: "info",
        text: ef("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Lf
    }

    function hf(ff) {
      return Math.max(1, Math.round(ff / 1024))
    }

    function vf(ff, tf, If) {
      return ff instanceof ef.d && ff.errorMessageForUser ? ff.errorMessageForUser : tf(If)
    }
  },
  8693: (ff, tf, If) => {
    If.d(tf, {
      C: () => ef,
      F: () => Of,
      G: () => Lf,
      H: () => Ef,
      J: () => nf,
      L: () => bf,
      N: () => zf,
      Q: () => sf,
      S: () => Tf,
      V: () => Df,
      Z: () => df,
      c: () => of,
      g: () => wf,
      j: () => Cf,
      m: () => uf,
      q: () => rf,
      u: () => Xf,
      w: () => kf,
      y: () => af
    });
    const bf = ["forest", "desert", "water", "night", "cave"];
    const ef = {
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
      Lf = ["popular", "updated", "newest"],
      nf = 3,
      Ef = 32,
      af = 300;

    function df(ff, tf) {
      return ff.slice(0, tf).replace(/[\uD800-\uDBFF]$/, "")
    }
    const sf = 64,
      Df = 512,
      zf = 18e5;

    function uf(ff) {
      const tf = ff,
        If = null === tf || void 0 === tf ? void 0 : tf.files;
      return "number" === typeof(null === tf || void 0 === tf ? void 0 : tf.apiVersion) && "string" === typeof tf.name && (null === tf.author || "string" === typeof tf.author) && (void 0 === tf.keepCircleShadows || "boolean" === typeof tf.keepCircleShadows) && "object" === typeof If && null !== If && Object.values(If).every((ff => "string" === typeof ff))
    }

    function Xf(ff, tf) {
      return {
        apiVersion: tf.apiVersion,
        name: ff.name,
        author: ff.ownerName,
        description: ff.description || null,
        keepCircleShadows: !0 === tf.keepCircleShadows
      }
    }
    const of = "Bloxdhub", Cf = "https://bloxdhub.com/shaders";

    function wf(ff) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ff)}`
    }
    const Uf = "Screenshot generation failed.",
      Jf = "Its screenshots couldn't be generated:";

    function rf(ff) {
      var tf;
      return ff === Uf || null !== (tf = null === ff || void 0 === ff ? void 0 : ff.startsWith(Jf)) && void 0 !== tf && tf
    }

    function Tf(ff, tf) {
      return `shaderPacks/${ff}/${tf}.json`
    }

    function Of(ff, tf, If, bf) {
      return null === tf.renderId ? kf(ff, tf.baselineVersion, If, bf) : `${ff}/${function(ff,tf,If,bf){return`shaderPacks/${ff}/${tf}/${If}-${bf}.webp`}(tf.packId,tf.renderId,If,bf)}`
    }

    function kf(ff, tf, If, bf) {
      return `${ff}/${function(ff,tf,If){return`shaderPacks/baseline/${ff}/${tf}-${If}.webp`}(tf,If,bf)}`
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);