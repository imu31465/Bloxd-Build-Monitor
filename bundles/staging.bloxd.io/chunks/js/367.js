export const id = 367;
export const ids = [367];
export const modules = {
  45711: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      LegacyShaderPackCategory: () => fw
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
      Zw = Uw(9697),
      gw = Uw(44599),
      Ww = Uw(9624),
      nw = Uw(44609),
      sw = Uw(44606),
      aw = Uw(44618),
      Aw = Uw(1972),
      lw = Uw(1110),
      dw = Uw(44621),
      Hw = Uw(38533),
      qw = Uw(1428);
    const Mw = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function mw(ww) {
      return null !== ww && void 0 === ww.preset ? ww : null
    }

    function fw(ww) {
      var Pw;
      let {
        setApplySettingsCallback: Uw
      } = ww;
      const {
        t: fw
      } = (0, uw.F)(), Bw = (0, nw.i)(), [zw, Yw] = (0, Fw.useState)(null), [Sw, iw] = (0, Fw.useState)(null), [kw, xw] = (0, Fw.useState)(null), [Gw, vw] = (0, Fw.useState)(null), [Cw] = (0, Fw.useState)(ow.m), [yw, Rw] = (0, Fw.useState)(!1), [Ow, Tw] = (0, Fw.useState)(!0), [Jw, Vw] = (0, Fw.useState)(!1), rw = (0, lw.e)(), [Iw, Xw] = (0, Fw.useState)(null), {
        loading: Nw,
        error: bw,
        setError: wP,
        onFiles: PP
      } = (0, Ww.g)((async ww => {
        const Pw = await (0, pw.loadPageShaderPackCompiler)();
        if (!Pw) return void wP(fw("shaderPack:compilerUnavailable"));
        xw(Pw);
        const Uw = (0, Kw.toStoredShaderPack)(ww, await (0, tw.k)(Pw, ww.files));
        (0, hw.noteShaderPackChosen)(), await (0, Kw.saveShaderPack)(Uw, Pw) ? (iw(null), Yw(Uw), UP(zw, Uw, Pw)) : wP(fw("shaderPack:saveFailed"))
      }));

      function UP(ww, Pw, Fw) {
        (0, sw.i)(ww, Pw, (0, Lw.e)(), Fw) && ((0, Lw.h)(), Uw((() => Zw.n)))
      }
      async function FP(ww, Pw) {
        Tw(!0), Xw(ww), wP(null), (0, hw.noteShaderPackChosen)();
        try {
          await Pw()
        } catch (Uw) {
          console.error("Failed to change the shader pack", Uw), wP(fw("shaderPack:unexpectedError"))
        } finally {
          Tw(!1), Xw(null)
        }
      }(0, Fw.useEffect)((() => {
        let ww = !1;
        return async function() {
          const Pw = (0, jw.hasUsableWebGpuAdapter)(),
            [Uw, Fw] = await Promise.all([(0, ew.g)(), (0, Kw.loadOwnShaderPack)()]);
          if (ww) return;
          Yw(Uw), iw(Fw), Vw(!0), Tw(!1);
          const Dw = null !== Uw ? (0, pw.loadPageShaderPackCompiler)() : null,
            uw = await Pw;
          if (ww) return;
          vw(uw), uw || (0, Hw.d)().then((Pw => {
            ww || Rw(Pw)
          }));
          const ow = await Dw;
          if (ww) return;
          if (xw(ow), null === Uw || null === ow) return;
          const Lw = await (0, Qw.withCurrentPreset)(Uw, ow),
            hw = uw && !(0, lw.e)() && (0, Kw.shaderPackNeedsCheck)(Lw, ow) ? await (0, tw.i)(Lw, ow) : Lw;
          ww || hw === Uw || Yw((ww => ww === Uw ? hw : ww))
        }().catch((Pw => {
          console.error("Failed to load the stored shader pack", Pw), ww || wP(fw("shaderPack:unexpectedError"))
        })).finally((() => {
          ww || (Tw(!1), Vw(!1))
        })), () => {
          ww = !0
        }
      }), []);
      const DP = null !== Iw && void 0 !== Iw ? Iw : Ow ? null : (0, sw.m)(zw),
        uP = mw(zw),
        jP = null !== uP && void 0 !== uP ? uP : Sw,
        pP = {
          checking: Jw,
          webGpuUsable: Gw,
          changePending: (0, Lw.e)(),
          compiler: kw,
          t: fw
        };
      return (0, qw.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, qw.jsx)("div", {
          className: "ShaderPackIntro",
          children: fw("shaderPack:intro")
        }), (0, qw.jsx)(gw.b, {
          value: DP,
          onChange: function(ww) {
            const Pw = (0, sw.m)(zw);
            ww !== Pw && ("custom" === ww && null === Sw || (0, Aw.reportAnalyticsClick)({
              id: Mw[ww],
              value: Pw
            }), "custom" !== ww ? function(ww) {
              FP(ww, (async () => {
                let Pw = kw,
                  Uw = null;
                if ("none" !== ww) {
                  if (Pw = await (0, pw.loadPageShaderPackCompiler)(), !Pw) return void wP(fw("shaderPack:compilerUnavailable"));
                  xw(Pw);
                  const Fw = await (0, Qw.loadShaderPackPreset)(ww);
                  Uw = (0, Qw.toStoredPreset)(Fw, await (0, tw.k)(Pw, Fw.files, ww), ww)
                }
                if (!await (0, Kw.switchShaderPack)(Uw, Pw)) return void wP(fw("shaderPack:saveFailed"));
                "low" === ww && (0, hw.noteLowPresetChosen)();
                const Fw = mw(zw);
                null !== Fw && iw(Fw), Yw(Uw), UP(rw ? null : zw, Uw, Pw)
              }))
            }(ww) : null !== Sw ? FP("custom", (async () => {
              const ww = null !== kw && void 0 !== kw ? kw : await (0, pw.loadPageShaderPackCompiler)();
              xw(ww);
              const Pw = await (0, Kw.restoreOwnShaderPack)(ww);
              if (null !== Pw) {
                if (iw(null), Yw(Pw), UP(zw, Pw, ww), Gw && null !== ww && (0, Kw.shaderPackNeedsCheck)(Pw, ww)) {
                  Vw(!0);
                  try {
                    const Uw = await (0, tw.i)(Pw, ww);
                    Yw((ww => ww === Pw ? Uw : ww))
                  } finally {
                    Vw(!1)
                  }
                }
              } else wP(fw("shaderPack:saveFailed"))
            })) : Bw(Ew.Z))
          },
          busy: Ow || Nw,
          presetsDisabled: Jw || !0 !== Gw,
          onlyNone: rw,
          ownPackName: null !== (Pw = null === jP || void 0 === jP ? void 0 : jP.manifest.name) && void 0 !== Pw ? Pw : null,
          t: fw
        }), rw ? (0, qw.jsx)("div", {
          className: "SettingsBoxWarning",
          children: fw(null !== zw ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Gw && (0, qw.jsx)("div", {
          className: "SettingsBoxWarning",
          children: fw(Cw ? "shaderPack:needsWebGpuDisabledUntilRestart" : yw ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== bw && (0, qw.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [fw("general:error"), ": ", bw]
        }), (0, Qw.isShaderPackPreset)(DP) && !rw && (0, qw.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === zw || void 0 === zw ? void 0 : zw.preset) === DP && null === Iw ? (0, qw.jsx)(aw.e, {
            stored: zw,
            ...pP
          }) : (0, qw.jsx)("div", {
            className: "ShaderPackStatus",
            children: fw("shaderPack:statusChecking")
          })
        }), (0, qw.jsx)(nw.e, {
          to: Ew.Z,
          className: "ShaderPackBrowseLink",
          children: (0, qw.jsx)(Dw.n, {
            className: "ShaderPackBrowseButton",
            children: fw("shaderPackListing:browse")
          })
        }), jP && (0, qw.jsx)(dw.c, {
          pack: jP,
          keptAside: null === uP,
          removeDisabled: Ow || Nw,
          mG: function() {
            return FP(null, (async () => {
              if (null === mw(zw)) return await (0, Kw.forgetOwnShaderPack)(), void iw(null);
              await (0, Kw.removeShaderPack)(), Yw(null), UP(rw ? null : zw, null, kw)
            }))
          },
          paused: rw,
          ...pP
        }), (0, qw.jsx)(Ww.e, {
          busy: Ow || Nw || Jw,
          disabled: Ow || Nw || Jw || !0 !== Gw || rw,
          onFiles: PP
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);