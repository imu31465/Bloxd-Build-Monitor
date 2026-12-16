export const id = 367;
export const ids = [367];
export const modules = {
  46266: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LegacyShaderPackCategory: () => AI
    });
    var pI = iI(66),
      rI = iI(2008),
      mI = iI(1566),
      EI = iI(114),
      gI = iI(9864),
      wI = iI(1042),
      MI = iI(5828),
      uI = iI(9895),
      xI = iI(9885),
      kI = iI(5850),
      eI = iI(9891),
      PI = iI(5853),
      DI = iI(7938),
      LI = iI(9932),
      XI = iI(45150),
      HI = iI(9853),
      qI = iI(45160),
      hI = iI(45154),
      ZI = iI(45163),
      KI = iI(2048),
      yI = iI(1114),
      cI = iI(45172),
      nI = iI(38906),
      CI = iI(1453);
    const FI = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function NI(II) {
      return null !== II && void 0 === II.preset ? II : null
    }

    function AI(II) {
      var JI;
      let {
        setApplySettingsCallback: iI
      } = II;
      const {
        t: AI
      } = (0, mI.D)(), VI = (0, qI.h)(), [bI, WI] = (0, pI.useState)(null), [GI, jI] = (0, pI.useState)(null), [oI, fI] = (0, pI.useState)(null), [sI, tI] = (0, pI.useState)(null), [SI] = (0, pI.useState)(wI.m), [TI, dI] = (0, pI.useState)(!1), [aI, OI] = (0, pI.useState)(!0), [YI, RI] = (0, pI.useState)(!1), QI = (0, yI.d)(), [UI, lI] = (0, pI.useState)(null), {
        loading: vI,
        error: zI,
        setError: BI,
        onFiles: IJ
      } = (0, HI.f)((async II => {
        const JI = await (0, gI.loadPageShaderPackCompiler)();
        if (!JI) return void BI(AI("shaderPack:compilerUnavailable"));
        fI(JI);
        const iI = (0, uI.toStoredShaderPack)(II, await (0, xI.i)(JI, II.files));
        (0, PI.noteShaderPackChosen)(), await (0, uI.saveShaderPack)(iI, JI) ? (jI(null), WI(iI), JJ(bI, iI, JI)) : BI(AI("shaderPack:saveFailed"))
      }));

      function JJ(II, JI, pI) {
        (0, hI.e)(II, JI, (0, MI.b)(), pI) && ((0, MI.c)(), iI((() => LI.l)))
      }
      async function iJ(II, JI) {
        OI(!0), lI(II), BI(null), (0, PI.noteShaderPackChosen)();
        try {
          await JI()
        } catch (iI) {
          console.error("Failed to change the shader pack", iI), BI(AI("shaderPack:unexpectedError"))
        } finally {
          OI(!1), lI(null)
        }
      }(0, pI.useEffect)((() => {
        let II = !1;
        return async function() {
          const JI = (0, EI.hasUsableWebGpuAdapter)(),
            [iI, pI] = await Promise.all([(0, kI.i)(), (0, uI.loadOwnShaderPack)()]);
          if (II) return;
          WI(iI), jI(pI), RI(!0), OI(!1);
          const rI = null !== iI ? (0, gI.loadPageShaderPackCompiler)() : null,
            mI = await JI;
          if (II) return;
          tI(mI), mI || (0, nI.g)().then((JI => {
            II || dI(JI)
          }));
          const wI = await rI;
          if (II) return;
          if (fI(wI), null === iI || null === wI) return;
          const MI = await (0, eI.withCurrentPreset)(iI, wI),
            PI = mI && !(0, yI.d)() && (0, uI.shaderPackNeedsCheck)(MI, wI) ? await (0, xI.f)(MI, wI) : MI;
          II || PI === iI || WI((II => II === iI ? PI : II))
        }().catch((JI => {
          console.error("Failed to load the stored shader pack", JI), II || BI(AI("shaderPack:unexpectedError"))
        })).finally((() => {
          II || (OI(!1), RI(!1))
        })), () => {
          II = !0
        }
      }), []);
      const pJ = null !== UI && void 0 !== UI ? UI : aI ? null : (0, hI.i)(bI),
        rJ = NI(bI),
        mJ = null !== rJ && void 0 !== rJ ? rJ : GI,
        EJ = {
          checking: YI,
          webGpuUsable: sI,
          changePending: (0, MI.b)(),
          compiler: oI,
          t: AI
        };
      return (0, CI.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, CI.jsx)("div", {
          className: "ShaderPackIntro",
          children: AI("shaderPack:intro")
        }), (0, CI.jsx)(XI.e, {
          value: pJ,
          onChange: function(II) {
            const JI = (0, hI.i)(bI);
            II !== JI && ("custom" === II && null === GI || (0, KI.reportAnalyticsClick)({
              id: FI[II],
              value: JI
            }), "custom" !== II ? function(II) {
              iJ(II, (async () => {
                let JI = oI,
                  iI = null;
                if ("none" !== II) {
                  if (JI = await (0, gI.loadPageShaderPackCompiler)(), !JI) return void BI(AI("shaderPack:compilerUnavailable"));
                  fI(JI);
                  const pI = await (0, eI.loadShaderPackPreset)(II);
                  iI = (0, eI.toStoredPreset)(pI, await (0, xI.i)(JI, pI.files, II), II)
                }
                if (!await (0, uI.switchShaderPack)(iI, JI)) return void BI(AI("shaderPack:saveFailed"));
                "low" === II && (0, PI.noteLowPresetChosen)();
                const pI = NI(bI);
                null !== pI && jI(pI), WI(iI), JJ(QI ? null : bI, iI, JI)
              }))
            }(II) : null !== GI ? iJ("custom", (async () => {
              const II = null !== oI && void 0 !== oI ? oI : await (0, gI.loadPageShaderPackCompiler)();
              fI(II);
              const JI = await (0, uI.restoreOwnShaderPack)(II);
              if (null !== JI) {
                if (jI(null), WI(JI), JJ(bI, JI, II), sI && null !== II && (0, uI.shaderPackNeedsCheck)(JI, II)) {
                  RI(!0);
                  try {
                    const iI = await (0, xI.f)(JI, II);
                    WI((II => II === JI ? iI : II))
                  } finally {
                    RI(!1)
                  }
                }
              } else BI(AI("shaderPack:saveFailed"))
            })) : VI(DI.Y))
          },
          busy: aI || vI,
          presetsDisabled: YI || !0 !== sI,
          onlyNone: QI,
          ownPackName: null !== (JI = null === mJ || void 0 === mJ ? void 0 : mJ.manifest.name) && void 0 !== JI ? JI : null,
          t: AI
        }), QI ? (0, CI.jsx)("div", {
          className: "SettingsBoxWarning",
          children: AI(null !== bI ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === sI && (0, CI.jsx)("div", {
          className: "SettingsBoxWarning",
          children: AI(SI ? "shaderPack:needsWebGpuDisabledUntilRestart" : TI ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== zI && (0, CI.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [AI("general:error"), ": ", zI]
        }), (0, eI.isShaderPackPreset)(pJ) && !QI && (0, CI.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === bI || void 0 === bI ? void 0 : bI.preset) === pJ && null === UI ? (0, CI.jsx)(ZI.c, {
            stored: bI,
            ...EJ
          }) : (0, CI.jsx)("div", {
            className: "ShaderPackStatus",
            children: AI("shaderPack:statusChecking")
          })
        }), (0, CI.jsx)(qI.d, {
          to: DI.Y,
          className: "ShaderPackBrowseLink",
          children: (0, CI.jsx)(rI.p, {
            className: "ShaderPackBrowseButton",
            children: AI("shaderPackListing:browse")
          })
        }), mJ && (0, CI.jsx)(cI.c, {
          pack: mJ,
          keptAside: null === rJ,
          removeDisabled: aI || vI,
          QV: function() {
            return iJ(null, (async () => {
              if (null === NI(bI)) return await (0, uI.forgetOwnShaderPack)(), void jI(null);
              await (0, uI.removeShaderPack)(), WI(null), JJ(QI ? null : bI, null, oI)
            }))
          },
          paused: QI,
          ...EJ
        }), (0, CI.jsx)(HI.d, {
          busy: aI || vI || YI,
          disabled: aI || vI || YI || !0 !== sI || QI,
          onFiles: IJ
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);