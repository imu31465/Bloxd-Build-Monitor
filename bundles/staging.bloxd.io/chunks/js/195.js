export const id = 195;
export const ids = [195];
export const modules = {
  44594: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      ShaderPackCategory: () => Bw
    });
    var Fw = Uw(76),
      Dw = Uw(1943),
      uw = Uw(1527),
      jw = Uw(127),
      pw = Uw(9641),
      ow = Uw(1045),
      Lw = Uw(5724),
      Kw = Uw(9664),
      tw = Uw(9657),
      ew = Uw(5749),
      Qw = Uw(9659),
      hw = Uw(5758),
      Ew = Uw(7875),
      Zw = Uw(9671),
      gw = Uw(9697),
      Ww = Uw(44599),
      nw = Uw(9624),
      sw = Uw(44609),
      aw = Uw(44606),
      Aw = Uw(44618),
      lw = Uw(1972),
      dw = Uw(1110),
      Hw = Uw(44621),
      qw = Uw(38533),
      Mw = Uw(1428);
    const mw = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function fw(ww) {
      return null !== ww && void 0 === ww.preset ? ww : null
    }

    function Bw(ww) {
      var Pw;
      let {
        setApplySettingsCallback: Uw
      } = ww;
      const {
        t: Bw
      } = (0, uw.F)(), zw = (0, sw.i)(), [Yw, Sw] = (0, Fw.useState)(null), [iw, kw] = (0, Fw.useState)(null), [xw, Gw] = (0, Fw.useState)(null), [vw, Cw] = (0, Fw.useState)(null), [yw] = (0, Fw.useState)(ow.m), [Rw, Ow] = (0, Fw.useState)(!1), [Tw, Jw] = (0, Fw.useState)(!0), [Vw, rw] = (0, Fw.useState)(!1), Iw = (0, dw.e)(), [Xw, Nw] = (0, Fw.useState)(null), {
        loading: bw,
        error: wP,
        setError: PP,
        onFiles: UP
      } = (0, nw.g)((async ww => {
        const Pw = await (0, pw.loadPageShaderPackCompiler)();
        if (!Pw) return void PP(Bw("shaderPack:compilerUnavailable"));
        Gw(Pw);
        const Uw = (0, Kw.toStoredShaderPack)(ww, await (0, tw.k)(Pw, ww.files));
        (0, hw.noteShaderPackChosen)(), await (0, Kw.saveShaderPack)(Uw, Pw) ? (kw(null), Sw(Uw), FP(Yw, Uw, Pw)) : PP(Bw("shaderPack:saveFailed"))
      }));

      function FP(ww, Pw, Fw) {
        (0, aw.i)(ww, Pw, (0, Lw.e)(), Fw) && ((0, Lw.h)(), Uw(gw.n))
      }
      async function DP(ww, Pw) {
        Jw(!0), Nw(ww), PP(null), (0, hw.noteShaderPackChosen)();
        try {
          await Pw()
        } catch (Uw) {
          console.error("Failed to change the shader pack", Uw), PP(Bw("shaderPack:unexpectedError"))
        } finally {
          Jw(!1), Nw(null)
        }
      }(0, Fw.useEffect)((() => {
        let ww = !1;
        return async function() {
          const Pw = (0, jw.hasUsableWebGpuAdapter)(),
            [Uw, Fw] = await Promise.all([(0, ew.g)(), (0, Kw.loadOwnShaderPack)()]);
          if (ww) return;
          Sw(Uw), kw(Fw), rw(!0), Jw(!1);
          const Dw = null !== Uw ? (0, pw.loadPageShaderPackCompiler)() : null,
            uw = await Pw;
          if (ww) return;
          Cw(uw), uw || (0, qw.d)().then((Pw => {
            ww || Ow(Pw)
          }));
          const ow = await Dw;
          if (ww) return;
          if (Gw(ow), null === Uw || null === ow) return;
          const Lw = await (0, Qw.withCurrentPreset)(Uw, ow),
            hw = uw && !(0, dw.e)() && (0, Kw.shaderPackNeedsCheck)(Lw, ow) ? await (0, tw.i)(Lw, ow) : Lw;
          ww || hw === Uw || Sw((ww => ww === Uw ? hw : ww))
        }().catch((Pw => {
          console.error("Failed to load the stored shader pack", Pw), ww || PP(Bw("shaderPack:unexpectedError"))
        })).finally((() => {
          ww || (Jw(!1), rw(!1))
        })), () => {
          ww = !0
        }
      }), []);
      const uP = null !== Xw && void 0 !== Xw ? Xw : Tw ? null : (0, aw.m)(Yw),
        jP = fw(Yw),
        pP = null !== jP && void 0 !== jP ? jP : iw,
        oP = {
          checking: Vw,
          webGpuUsable: vw,
          changePending: (0, Lw.e)(),
          compiler: xw,
          t: Bw
        };
      return (0, Mw.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Mw.jsx)("div", {
          className: "ShaderPackIntro",
          children: Bw("shaderPack:intro")
        }), (0, Mw.jsx)(Ww.b, {
          value: uP,
          onChange: function(ww) {
            const Pw = (0, aw.m)(Yw);
            ww !== Pw && ("custom" === ww && null === iw || (0, lw.reportAnalyticsClick)({
              id: mw[ww],
              value: Pw
            }), "custom" !== ww ? function(ww) {
              DP(ww, (async () => {
                let Pw = xw,
                  Uw = null;
                if ("none" !== ww) {
                  if (Pw = await (0, pw.loadPageShaderPackCompiler)(), !Pw) return void PP(Bw("shaderPack:compilerUnavailable"));
                  Gw(Pw);
                  const Fw = await (0, Qw.loadShaderPackPreset)(ww);
                  Uw = (0, Qw.toStoredPreset)(Fw, await (0, tw.k)(Pw, Fw.files, ww), ww)
                }
                if (!await (0, Kw.switchShaderPack)(Uw, Pw)) return void PP(Bw("shaderPack:saveFailed"));
                "low" === ww && (0, hw.noteLowPresetChosen)();
                const Fw = fw(Yw);
                null !== Fw && kw(Fw), Sw(Uw), FP(Iw ? null : Yw, Uw, Pw)
              }))
            }(ww) : null !== iw ? DP("custom", (async () => {
              const ww = null !== xw && void 0 !== xw ? xw : await (0, pw.loadPageShaderPackCompiler)();
              Gw(ww);
              const Pw = await (0, Kw.restoreOwnShaderPack)(ww);
              if (null !== Pw) {
                if (kw(null), Sw(Pw), FP(Yw, Pw, ww), vw && null !== ww && (0, Kw.shaderPackNeedsCheck)(Pw, ww)) {
                  rw(!0);
                  try {
                    const Uw = await (0, tw.i)(Pw, ww);
                    Sw((ww => ww === Pw ? Uw : ww))
                  } finally {
                    rw(!1)
                  }
                }
              } else PP(Bw("shaderPack:saveFailed"))
            })) : zw(Ew.Z))
          },
          busy: Tw || bw,
          presetsDisabled: Vw || !0 !== vw,
          onlyNone: Iw,
          ownPackName: null !== (Pw = null === pP || void 0 === pP ? void 0 : pP.manifest.name) && void 0 !== Pw ? Pw : null,
          t: Bw
        }), Iw ? (0, Mw.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Bw(null !== Yw ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === vw && (0, Mw.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Bw(yw ? "shaderPack:needsWebGpuDisabledUntilRestart" : Rw ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== wP && (0, Mw.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Bw("general:error"), ": ", wP]
        }), (0, Qw.isShaderPackPreset)(uP) && !Iw && (0, Mw.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Yw || void 0 === Yw ? void 0 : Yw.preset) === uP && null === Xw ? (0, Mw.jsx)(Aw.e, {
            stored: Yw,
            ...oP
          }) : (0, Mw.jsx)("div", {
            className: "ShaderPackStatus",
            children: Bw("shaderPack:statusChecking")
          })
        }), (0, Mw.jsx)(sw.e, {
          to: Ew.Z,
          className: "ShaderPackBrowseLink",
          children: (0, Mw.jsx)(Dw.n, {
            className: "ShaderPackBrowseButton",
            children: Bw("shaderPackListing:browse")
          })
        }), pP && (0, Mw.jsx)(Hw.c, {
          pack: pP,
          keptAside: null === jP,
          removeDisabled: Tw || bw,
          mG: function() {
            return DP(null, (async () => {
              if (null === fw(Yw)) return await (0, Kw.forgetOwnShaderPack)(), void kw(null);
              await (0, Kw.removeShaderPack)(), Sw(null), FP(Iw ? null : Yw, null, xw)
            }))
          },
          paused: Iw,
          ...oP
        }), (0, Mw.jsx)(nw.e, {
          busy: Tw || bw || Vw,
          disabled: Tw || bw || Vw || !0 !== vw || Iw,
          onFiles: UP,
          footer: jw.featureFlags.isOwnTopLevelSite && (0, Mw.jsx)(Zw.b, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  9671: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(7877),
      uw = Uw(1527),
      jw = Uw(7875),
      pw = Uw(1428);
    const ow = "\ue000",
      Lw = "\ue001",
      Kw = new RegExp(`([${ow}${Lw}])`);

    function tw(ww) {
      let {
        href: Pw,
        text: Uw
      } = ww;
      return (0, pw.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: Pw,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Uw
      })
    }

    function ew(ww) {
      let {
        className: Pw
      } = ww;
      const {
        t: Uw
      } = (0, uw.F)(), ew = Uw("shaderPackListing:bloxdhubHelp", {
        site: ow,
        docs: Lw
      }).split(Kw);
      return (0, pw.jsx)("p", {
        className: Pw,
        children: ew.map(((ww, Pw) => ww === ow ? (0, pw.jsx)(tw, {
          href: Dw.k,
          text: Dw.e
        }, Pw) : ww === Lw ? (0, pw.jsx)(tw, {
          href: jw.b,
          text: Uw("shaderPackListing:docsLinkText")
        }, Pw) : (0, pw.jsx)(Fw.Fragment, {
          children: ww
        }, Pw)))
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);