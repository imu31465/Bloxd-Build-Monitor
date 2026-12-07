export const id = 157;
export const ids = [157];
export const modules = {
  45173: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      ShaderPackCategory: () => YL
    });
    var Yb = Qb(73),
      Vb = Qb(1811),
      Hb = Qb(1477),
      Sb = Qb(111),
      rb = Qb(8637),
      fb = Qb(1014),
      mb = Qb(4862),
      Ab = Qb(8682),
      Fb = Qb(8671),
      wb = Qb(4886),
      Xb = Qb(8678),
      Gb = Qb(4892),
      Tb = Qb(8567),
      kb = Qb(7026),
      ib = Qb(4449),
      ab = Qb(7066),
      lb = Qb(4855);
    const Nb = ["none", ...Xb.SHADER_PACK_PRESETS, "custom"];

    function sb(bb) {
      return null === bb ? "none" : (0, Xb.isShaderPackPreset)(bb.preset) ? bb.preset : "custom"
    }

    function xb(bb, Lb) {
      return bb ? "checking" : !1 === Lb ? "noWebGpu" : "unchecked"
    }

    function zb(bb, Lb) {
      const Qb = (0, Ab.storedPackOutcome)(bb, Lb);
      return "none" !== Qb.kind || "noCompiler" === Qb.reason || "presetOff" === Qb.reason && null !== bb && null !== Lb && (0, Ab.shaderPackNeedsCheck)(bb, Lb)
    }
    var Pb = Qb(1569);
    const gb = {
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

    function Jb(bb) {
      let {
        value: Lb,
        onChange: Qb,
        busy: Yb,
        presetsDisabled: Vb,
        onlyNone: Hb,
        ownPackName: Sb,
        t: rb
      } = bb;
      const fb = Nb.map((bb => {
        const Lb = gb[bb];
        return {
          value: bb,
          label: (0, Pb.jsxs)(Pb.Fragment, {
            children: [(0, Pb.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: rb(Lb.title)
            }), (0, Pb.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === bb && null !== Sb ? (0, ab.i)(rb, "shaderPack:customSubtitlePack", {
                name: Sb
              }) : rb(Lb.subtitle)
            })]
          }),
          disabled: Yb || Hb && "none" !== bb || (0, Xb.isShaderPackPreset)(bb) && Vb
        }
      }));
      return (0, Pb.jsx)(ib.d, {
        className: "ShaderPackChoices",
        options: fb,
        value: Lb,
        onChange: Qb,
        ariaLabel: rb("settingsMenu:shaderPack")
      })
    }
    var eb = Qb(8620),
      Kb = Qb(1905),
      pb = Qb(1889),
      Mb = Qb(23),
      ob = Qb(2415),
      jb = Qb(2025),
      Ib = Qb(116),
      Eb = Qb(36987);

    function Ob() {
      const {
        gameState: bb
      } = (0, Mb.m)(["gameState"]);
      return "landingPage" === bb || "studio" === bb ? "inPlace" : Sb.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Bb() {
      const {
        pathname: bb,
        search: Lb
      } = (0, Kb.v)();
      return function() {
        let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${bb}${Lb}`;
        (0, Tb.I)(Qb), (0, jb.f)()
      }
    }

    function hb(bb) {
      const Lb = Bb(),
        Qb = (0, pb.useNavigatePreserveSearch)(),
        Vb = (0, Yb.useRef)(!1);
      return Yb => {
        if ("newTab" !== bb) return "inPlace" === bb ? (Lb(), void Qb(Yb)) : void(Vb.current || (Vb.current = !0, async function() {
          const bb = "shaderPackListing:leaveGameToBrowse";
          return ob.gameBridge.latest("connectedGame").replay ? (0, Eb.b)(bb) : (0, Eb.c)(bb)
        }().then((bb => {
          bb && (Lb("/"), Qb(Yb))
        })).finally((() => {
          Vb.current = !1
        }))));
        window.open(Ib.currentUrl.mergeSearchParamsInto(Yb), "_blank", "noopener")
      }
    }

    function tb(bb) {
      let {
        to: Lb,
        className: Qb,
        children: Yb
      } = bb;
      const Vb = Ob(),
        Hb = Bb(),
        Sb = hb(Vb);
      return "leaveGame" === Vb ? (0, Pb.jsx)("a", {
        className: Qb,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Sb(Lb)
        },
        onKeyDown: bb => {
          "Enter" === bb.key && bb.target === bb.currentTarget && (bb.preventDefault(), Sb(Lb))
        },
        children: Yb
      }) : (0, Pb.jsx)(pb.LinkPreserveSearch, {
        to: Lb,
        className: Qb,
        target: "newTab" === Vb ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Vb && Hb()
        },
        children: Yb
      })
    }
    var Cb = Qb(1385),
      qb = Qb.n(Cb),
      ub = Qb(4869),
      cb = Qb(1729),
      yb = Qb(8613);
    const Wb = {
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
      Db = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Ub(bb, Lb, Qb) {
      const Yb = void 0 !== Lb.preset ? Db[bb] : void 0;
      return void 0 !== Yb ? Yb : "failed" === bb && Qb ? "shaderPack:notThisBrowser" : "failedRecheck" === bb && Lb.listing ? "shaderPack:statusFailedRecheckListed" : Wb[bb]
    }

    function Zb(bb) {
      var Lb, Qb;
      let {
        stored: Yb,
        checking: Vb,
        webGpuUsable: Hb,
        changePending: Sb,
        compiler: rb,
        t: fb
      } = bb;
      const mb = function(bb, Lb, Qb, Yb, Vb) {
          const Hb = (0, Ab.storedPackOutcome)(bb, Vb);
          return "none" === Hb.kind ? "noCompiler" === Hb.reason ? Lb ? "checking" : "noCompiler" : "presetOff" === Hb.reason ? (0, Ab.shaderPackNeedsCheck)(bb, Vb) ? xb(Lb, Qb) : "failedRecheck" : "otherApiVersion" === Hb.reason ? "wrongApiVersion" : "failed" : (0, lb.f)() ? "harnessBuild" : "blocked" === Hb.kind ? (0, Ab.shaderPackNeedsCheck)(bb, Vb) ? xb(Lb, Qb) : "failedRecheck" : !1 === Qb ? "offNoWebGpu" : Yb ? "readyAfterReload" : "ready"
        }(Yb, Vb, Hb, Sb, rb),
        wb = "failed" === mb || "failedRecheck" === mb,
        Xb = wb || "wrongApiVersion" === mb || "noCompiler" === mb,
        Gb = "ready" === mb || "readyAfterReload" === mb,
        Tb = Gb ? Yb.validation.offInStrict : [],
        kb = wb ? (0, Fb.c)(Yb.validation) : null,
        ib = null !== (Lb = null === kb || void 0 === kb ? void 0 : kb.warnings) && void 0 !== Lb ? Lb : Gb && null !== (Qb = Yb.validation.warnings) && void 0 !== Qb ? Qb : [];
      return (0, Pb.jsxs)(Pb.Fragment, {
        children: [(0, Pb.jsxs)("div", {
          className: qb()("ShaderPackStatus", {
            Ready: "ready" === mb,
            Failed: Xb
          }),
          children: ["ready" === mb && (0, Pb.jsx)(cb.b, {
            name: "circle-check"
          }), Xb && (0, Pb.jsx)(cb.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === mb ? (0, lb.c)() : fb(Ub(mb, Yb, !0 === (null === kb || void 0 === kb ? void 0 : kb.forWarnings)), {
            packVersion: String(Yb.manifest.apiVersion),
            version: String(ub.d)
          })]
        }), kb && (0, Pb.jsx)(yb.d, {
          diagnostics: kb.errors,
          more: Yb.validation.moreErrors,
          t: fb
        }), (0, Pb.jsx)(yb.e, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Tb,
          t: fb
        }), (0, Pb.jsx)(yb.e, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: ib,
          t: fb
        })]
      })
    }
    var nb = Qb(1852),
      vb = Qb(1170);

    function Rb(bb) {
      let {
        pack: Lb,
        keptAside: Qb,
        removeDisabled: Yb,
        uZ: Hb,
        paused: Sb,
        t: rb,
        ...fb
      } = bb;
      const {
        name: mb,
        author: Ab,
        description: Fb
      } = Lb.manifest;
      return (0, Pb.jsxs)("div", {
        className: qb()("SettingBox ShaderPackSummary", {
          KeptAside: Qb
        }),
        children: [(0, Pb.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Pb.jsxs)("div", {
            children: [(0, Pb.jsx)("div", {
              className: "ShaderPackName",
              children: mb
            }), Ab && (0, Pb.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ab.i)(rb, "shaderPack:byAuthor", {
                author: Ab
              })
            }), Fb && (0, Pb.jsx)("div", {
              className: "ShaderPackDescription",
              children: Fb
            }), Lb.listing && (0, Pb.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Pb.jsx)(tb, {
                to: (0, Tb.Y)(Lb.listing.packId),
                className: "ShaderPackListingLink",
                children: rb("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Pb.jsx)(Vb.U, {
            disabled: Yb,
            onClick: Hb,
            children: rb("shaderPack:removePack")
          })]
        }), !Qb && !Sb && (0, Pb.jsx)(Zb, {
          stored: Lb,
          t: rb,
          ...fb
        })]
      })
    }
    var db = Qb(36733),
      bL = Qb(1050);
    const LL = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function QL(bb) {
      return null !== bb && void 0 === bb.preset ? bb : null
    }

    function YL(bb) {
      var Lb;
      let {
        setApplySettingsCallback: Qb
      } = bb;
      const {
        t: ib
      } = (0, Hb.F)(), ab = hb(Ob()), [lb, Nb] = (0, Yb.useState)(null), [xb, gb] = (0, Yb.useState)(null), [Kb, pb] = (0, Yb.useState)(null), [Mb, ob] = (0, Yb.useState)(null), [jb] = (0, Yb.useState)(fb.m), [Ib, Eb] = (0, Yb.useState)(!1), [Bb, Cb] = (0, Yb.useState)(!0), [qb, ub] = (0, Yb.useState)(!1), cb = (0, vb.c)(), [yb, Wb] = (0, Yb.useState)(null), {
        loading: Db,
        error: Ub,
        setError: YL,
        onFiles: VL
      } = (0, eb.f)((async bb => {
        const Lb = await (0, rb.loadPageShaderPackCompiler)();
        if (!Lb) return void YL(ib("shaderPack:compilerUnavailable"));
        pb(Lb);
        const Qb = (0, Ab.toStoredShaderPack)(bb, await (0, Fb.g)(Lb, bb.files, !1));
        (0, Gb.noteShaderPackChosen)(), await (0, Ab.saveShaderPack)(Qb, Lb) ? (gb(null), Nb(Qb), HL(lb, Qb, Lb)) : YL(ib("shaderPack:saveFailed"))
      }));

      function HL(bb, Lb, Yb) {
        (function(bb, Lb, Qb, Yb) {
          return Qb || zb(bb, Yb) || zb(Lb, Yb)
        })(bb, Lb, (0, mb.d)(), Yb) && ((0, mb.f)(), Qb((() => kb.k)))
      }
      async function SL(bb, Lb) {
        Cb(!0), Wb(bb), YL(null), (0, Gb.noteShaderPackChosen)();
        try {
          await Lb()
        } catch (Qb) {
          console.error("Failed to change the shader pack", Qb), YL(ib("shaderPack:unexpectedError"))
        } finally {
          Cb(!1), Wb(null)
        }
      }(0, Yb.useEffect)((() => {
        let bb = !1;
        return async function() {
          const Lb = (0, Sb.hasUsableWebGpuAdapter)(),
            [Qb, Yb] = await Promise.all([(0, wb.f)(), (0, Ab.loadOwnShaderPack)()]);
          if (bb) return;
          Nb(Qb), gb(Yb), ub(!0), Cb(!1);
          const Vb = null !== Qb ? (0, rb.loadPageShaderPackCompiler)() : null,
            Hb = await Lb;
          if (bb) return;
          ob(Hb), !Hb && bL.I && (0, db.g)(!0).then((Lb => {
            bb || Eb(Lb)
          }));
          const fb = await Vb;
          if (bb) return;
          if (pb(fb), null === Qb || null === fb) return;
          const mb = await (0, Xb.withCurrentPreset)(Qb, fb),
            Gb = Hb && !(0, vb.c)() && (0, Ab.shaderPackNeedsCheck)(mb, fb) ? await (0, Fb.e)(mb, fb) : mb;
          bb || Gb === Qb || Nb((bb => bb === Qb ? Gb : bb))
        }().catch((Lb => {
          console.error("Failed to load the stored shader pack", Lb), bb || YL(ib("shaderPack:unexpectedError"))
        })).finally((() => {
          bb || (Cb(!1), ub(!1))
        })), () => {
          bb = !0
        }
      }), []);
      const rL = null !== yb && void 0 !== yb ? yb : Bb ? null : sb(lb),
        fL = QL(lb),
        mL = null !== fL && void 0 !== fL ? fL : xb,
        AL = {
          checking: qb,
          webGpuUsable: Mb,
          changePending: (0, mb.d)(),
          compiler: Kb,
          t: ib
        };
      return (0, Pb.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Pb.jsx)("div", {
          className: "ShaderPackIntro",
          children: ib("shaderPack:intro")
        }), (0, Pb.jsx)(Jb, {
          value: rL,
          onChange: function(bb) {
            const Lb = sb(lb);
            bb !== Lb && ("custom" === bb && null === xb || (0, nb.reportAnalyticsClick)({
              id: LL[bb],
              value: Lb
            }), "custom" !== bb ? function(bb) {
              SL(bb, (async () => {
                let Lb = Kb,
                  Qb = null;
                if ("none" !== bb) {
                  if (Lb = await (0, rb.loadPageShaderPackCompiler)(), !Lb) return void YL(ib("shaderPack:compilerUnavailable"));
                  pb(Lb);
                  const Yb = await (0, Xb.loadShaderPackPreset)(bb);
                  Qb = (0, Xb.toStoredPreset)(Yb, await (0, Fb.g)(Lb, Yb.files, !0), bb)
                }
                if (!await (0, Ab.switchShaderPack)(Qb, Lb)) return void YL(ib("shaderPack:saveFailed"));
                const Yb = QL(lb);
                null !== Yb && gb(Yb), Nb(Qb), HL(cb ? null : lb, Qb, Lb)
              }))
            }(bb) : null !== xb ? SL("custom", (async () => {
              const bb = null !== Kb && void 0 !== Kb ? Kb : await (0, rb.loadPageShaderPackCompiler)();
              pb(bb);
              const Lb = await (0, Ab.restoreOwnShaderPack)(bb);
              if (null !== Lb) {
                if (gb(null), Nb(Lb), HL(lb, Lb, bb), Mb && null !== bb && (0, Ab.shaderPackNeedsCheck)(Lb, bb)) {
                  ub(!0);
                  try {
                    const Qb = await (0, Fb.e)(Lb, bb);
                    Nb((bb => bb === Lb ? Qb : bb))
                  } finally {
                    ub(!1)
                  }
                }
              } else YL(ib("shaderPack:saveFailed"))
            })) : ab(Tb.T))
          },
          busy: Bb || Db,
          presetsDisabled: qb || !0 !== Mb,
          onlyNone: cb,
          ownPackName: null !== (Lb = null === mL || void 0 === mL ? void 0 : mL.manifest.name) && void 0 !== Lb ? Lb : null,
          t: ib
        }), cb ? (0, Pb.jsx)("div", {
          className: "SettingsBoxWarning",
          children: ib(null !== lb ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Mb && (0, Pb.jsx)("div", {
          className: "SettingsBoxWarning",
          children: ib(jb ? "shaderPack:needsWebGpuDisabledUntilRestart" : Ib ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Ub && (0, Pb.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [ib("general:error"), ": ", Ub]
        }), (0, Xb.isShaderPackPreset)(rL) && !cb && (0, Pb.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === lb || void 0 === lb ? void 0 : lb.preset) === rL && null === yb ? (0, Pb.jsx)(Zb, {
            stored: lb,
            ...AL
          }) : (0, Pb.jsx)("div", {
            className: "ShaderPackStatus",
            children: ib("shaderPack:statusChecking")
          })
        }), (0, Pb.jsx)(tb, {
          to: Tb.T,
          className: "ShaderPackBrowseLink",
          children: (0, Pb.jsx)(Vb.m, {
            className: "ShaderPackBrowseButton",
            children: ib("shaderPackListing:browse")
          })
        }), mL && (0, Pb.jsx)(Rb, {
          pack: mL,
          keptAside: null === fL,
          removeDisabled: Bb || Db,
          uZ: function() {
            return SL(null, (async () => {
              if (null === QL(lb)) return await (0, Ab.forgetOwnShaderPack)(), void gb(null);
              await (0, Ab.removeShaderPack)(), Nb(null), HL(cb ? null : lb, null, Kb)
            }))
          },
          paused: cb,
          ...AL
        }), (0, Pb.jsx)(eb.d, {
          busy: Bb || Db || qb,
          disabled: Bb || Db || qb || !0 !== Mb || cb,
          onFiles: VL
        })]
      })
    }
  },
  8613: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      e: () => fb
    });
    var Yb = Qb(1729),
      Vb = Qb(7066),
      Hb = Qb(1569);
    const Sb = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function rb(bb) {
      let {
        diagnostics: Lb,
        more: Qb = 0,
        t: Yb
      } = bb;
      return (0, Hb.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Lb.map(((bb, Lb) => {
          const Qb = (0, Vb.e)(bb),
            rb = function(bb, Lb) {
              const Qb = (0, Vb.b)(null !== bb && void 0 !== bb ? bb : []);
              if (0 === Qb.length) return null;
              return Qb.map((bb => bb.map((bb => Lb(Sb[bb]))).join(", "))).join("; ")
            }(bb.variants, Yb);
          return (0, Hb.jsxs)("li", {
            children: [Qb && (0, Hb.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Qb
            }), bb.message, rb && (0, Hb.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Yb("shaderPack:onlyIn", {
                variants: rb
              })
            })]
          }, Lb)
        })), Qb > 0 && (0, Hb.jsx)("li", {
          children: Yb("shaderPack:moreErrors", {
            count: String(Qb)
          })
        })]
      })
    }

    function fb(bb) {
      let {
        className: Lb,
        label: Qb,
        diagnostics: Vb,
        t: Sb
      } = bb;
      return 0 === Vb.length ? null : (0, Hb.jsxs)(Hb.Fragment, {
        children: [(0, Hb.jsxs)("div", {
          className: Lb,
          children: [(0, Hb.jsx)(Yb.b, {
            name: "triangle-exclamation"
          }), " ", Sb(Qb)]
        }), (0, Hb.jsx)(rb, {
          diagnostics: Vb,
          t: Sb
        })]
      })
    }
  },
  8620: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Tb,
      f: () => kb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(6988),
      rb = Qb(1821),
      fb = Qb(1729),
      mb = Qb(1477),
      Ab = Qb(8628),
      Fb = Qb(5238),
      wb = Qb(7066),
      Xb = Qb(7070),
      Gb = Qb(1569);

    function Tb(bb) {
      let {
        busy: Lb,
        disabled: Qb,
        onFiles: Yb
      } = bb;
      const {
        t: Vb
      } = (0, mb.F)(), {
        getRootProps: Ab,
        getInputProps: Fb,
        isDragActive: wb,
        open: Tb
      } = (0, Sb.c)({
        onDrop: Yb,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Qb
      });
      return (0, Gb.jsxs)("div", {
        ...Ab({
          className: Hb()("ShaderPackDropZone", {
            ActiveDrag: wb,
            Disabled: Qb
          })
        }),
        children: [(0, Gb.jsx)("input", {
          ...Fb({
            webkitdirectory: "true"
          })
        }), Lb && (0, Gb.jsx)(rb.c, {}), !Lb && (0, Gb.jsxs)(Gb.Fragment, {
          children: [(0, Gb.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Gb.jsx)(fb.b, {
              name: "up-from-bracket"
            })
          }), (0, Gb.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Vb((0, Xb.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Gb.jsx)(Xb.b, {
            disabled: Qb,
            openFolderPicker: Tb,
            onFiles: Yb
          })]
        })]
      })
    }

    function kb(bb) {
      const {
        t: Lb
      } = (0, mb.F)(), [Qb, Vb] = (0, Yb.useState)(!1), [Hb, Sb] = (0, Yb.useState)(null), rb = (0, Yb.useRef)(!1);
      return {
        loading: Qb,
        error: Hb,
        setError: Sb,
        onFiles: async function(Qb) {
          if (!rb.current) {
            rb.current = !0, Vb(!0), Sb(null);
            try {
              await bb(await (0, Ab.d)(Qb))
            } catch (Yb) {
              Yb instanceof Fb.e ? Sb((0, wb.i)(Lb, Yb.translationKey, Yb.params)) : (console.error("Failed to load the shader pack", Yb), Sb(Lb("shaderPack:unexpectedError")))
            } finally {
              rb.current = !1, Vb(!1)
            }
          }
        }
      }
    }
  },
  8567: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => tb,
      B: () => Gb,
      E: () => ib,
      F: () => eb,
      I: () => Ab,
      L: () => pb,
      M: () => Tb,
      P: () => hb,
      S: () => Ob,
      T: () => Sb,
      V: () => Bb,
      Y: () => fb,
      Z: () => rb,
      bb: () => Ib,
      e: () => ab,
      eb: () => Eb,
      f: () => gb,
      gb: () => lb,
      hb: () => Kb,
      i: () => kb,
      m: () => wb,
      p: () => Fb,
      q: () => Mb,
      s: () => Xb,
      w: () => ob
    });
    var Yb = Qb(8572),
      Vb = Qb(725),
      Hb = Qb(6142);
    const Sb = "/shader-packs",
      rb = `${Sb}/publish`;

    function fb(bb) {
      return `${Sb}/${encodeURIComponent(bb)}`
    }
    let mb = null;

    function Ab(bb) {
      mb = bb
    }

    function Fb() {
      return mb
    }

    function wb() {
      mb = null
    }

    function Xb(bb) {
      return bb.playerHasRank("developer") || bb.playerHasRank("admin")
    }
    const Gb = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Tb = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function kb(bb, Lb) {
      return bb.withFeatures.includes(Lb) ? "with" : bb.withoutFeatures.includes(Lb) ? "without" : null
    }

    function ib(bb) {
      return null === bb ? "with" : "with" === bb ? "without" : null
    }

    function ab(bb) {
      return "with" === bb ? "only" : null === bb ? "include" : void 0
    }

    function lb(bb, Lb) {
      const Qb = kb(bb, Lb),
        Yb = bb => bb.filter((bb => bb !== Lb));
      return {
        withFeatures: null === Qb ? [...bb.withFeatures, Lb] : Yb(bb.withFeatures),
        withoutFeatures: "with" === Qb ? [...bb.withoutFeatures, Lb] : Yb(bb.withoutFeatures)
      }
    }
    const Nb = "section",
      sb = "sort",
      xb = "filters",
      zb = "q",
      Pb = "banned",
      gb = "popular",
      Jb = "strict";

    function eb(bb) {
      var Lb, Qb, Vb;
      const Sb = bb.get(Nb),
        rb = (null !== (Lb = bb.get(xb)) && void 0 !== Lb ? Lb : Jb).split(","),
        fb = bb.get(Pb);
      return {
        section: "favourites" === Sb || "mine" === Sb ? Sb : "explore",
        sort: null !== (Qb = Yb.D.find((Lb => Lb === bb.get(sb)))) && void 0 !== Qb ? Qb : gb,
        withFeatures: Gb.filter((bb => rb.includes(bb) && !rb.includes(`-${bb}`))),
        withoutFeatures: Gb.filter((bb => rb.includes(`-${bb}`))),
        searchQuery: (null === (Vb = bb.get(zb)) || void 0 === Vb ? void 0 : Vb.slice(0, Yb.R)) || null,
        pageNumber: (0, Hb.e)(bb.get(Hb.d)),
        banned: "only" === fb ? "with" : "include" === fb ? null : "without"
      }
    }

    function Kb(bb, Lb) {
      var Qb;
      const Yb = jb(Lb);
      (0, Hb.g)(bb, Nb, "explore" === Lb.section ? null : Lb.section), (0, Hb.g)(bb, sb, Lb.sort === gb ? null : Lb.sort), (0, Hb.g)(bb, xb, Yb === Jb ? null : Yb), (0, Hb.g)(bb, zb, Lb.searchQuery), (0, Hb.g)(bb, Pb, null !== (Qb = ab(Lb.banned)) && void 0 !== Qb ? Qb : null), (0, Hb.j)(bb, Lb.pageNumber)
    }

    function pb(bb) {
      const Lb = new URLSearchParams;
      return Kb(Lb, {
        section: "explore",
        sort: gb,
        withFeatures: "strict" === bb ? [bb] : [bb, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Sb}?${Lb.toString()}`
    }

    function Mb(bb) {
      return jb(bb) === Jb
    }

    function ob(bb) {
      return null !== bb.searchQuery || "with" === bb.banned || jb(bb) !== Jb
    }

    function jb(bb) {
      return Gb.flatMap((Lb => {
        const Qb = kb(bb, Lb);
        return "with" === Qb ? [Lb] : "without" === Qb ? [`-${Lb}`] : []
      })).join(",")
    }
    const Ib = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Eb = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ob(bb) {
      return Math.round(100 * Math.max(0, 1 - 1 / bb))
    }

    function Bb(bb, Lb, Qb, Vb) {
      const Hb = [];
      bb.isBanned && Hb.push({
        tone: "warning",
        text: Vb("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Sb
      } = bb;
      if (null === bb.brokenError || Sb && !Sb.error || Hb.push({
          tone: "warning",
          text: Vb("shaderPackListing:ownerBroken"),
          detail: bb.brokenError
        }), null !== Sb && void 0 !== Sb && Sb.error) Hb.push({
        tone: "warning",
        text: Vb(Lb ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Yb.k)(Sb.error) ? null : Sb.error
      });
      else if (Sb) {
        const bb = null === Sb.renderNotBefore ? 0 : Sb.renderNotBefore - Qb,
          Yb = String(Math.ceil(bb / 6e4)),
          rb = Vb(Lb ? bb > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : bb > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Yb
          });
        Hb.push({
          tone: "info",
          text: rb,
          detail: null
        })
      }
      return bb.listed || Hb.push({
        tone: "info",
        text: Vb("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Hb
    }

    function hb(bb) {
      return Math.max(1, Math.round(bb / 1024))
    }

    function tb(bb, Lb, Qb) {
      return bb instanceof Vb.c && bb.errorMessageForUser ? bb.errorMessageForUser : Lb(Qb)
    }
  },
  8572: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => xb,
      D: () => Hb,
      H: () => rb,
      K: () => Sb,
      L: () => Yb,
      P: () => wb,
      R: () => Ab,
      U: () => sb,
      V: () => Fb,
      W: () => mb,
      c: () => Tb,
      d: () => ib,
      g: () => kb,
      h: () => Xb,
      k: () => Nb,
      n: () => Gb,
      o: () => zb,
      s: () => fb,
      w: () => Vb
    });
    const Yb = ["forest", "desert", "water", "night", "cave"];
    const Vb = {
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
      Hb = ["popular", "updated", "newest"],
      Sb = 3,
      rb = 32,
      fb = 300;

    function mb(bb, Lb) {
      return bb.slice(0, Lb).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ab = 64,
      Fb = 512,
      wb = 18e5;

    function Xb(bb) {
      const Lb = bb,
        Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
      return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof Qb && null !== Qb && Object.values(Qb).every((bb => "string" === typeof bb))
    }

    function Gb(bb, Lb) {
      return {
        apiVersion: Lb.apiVersion,
        name: bb.name,
        author: bb.ownerName,
        description: bb.description || null,
        keepCircleShadows: !0 === Lb.keepCircleShadows
      }
    }
    const Tb = "Bloxdhub",
      kb = "https://bloxdhub.com/shaders";

    function ib(bb) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
    }
    const ab = "Screenshot generation failed.",
      lb = "Its screenshots couldn't be generated:";

    function Nb(bb) {
      var Lb;
      return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
    }

    function sb(bb, Lb) {
      return `shaderPacks/${bb}/${Lb}.json`
    }

    function xb(bb, Lb, Qb, Yb) {
      return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
    }

    function zb(bb, Lb, Qb, Yb) {
      return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);