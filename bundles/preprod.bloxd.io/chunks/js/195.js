export const id = 195;
export const ids = [195];
export const modules = {
  45142: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      ShaderPackCategory: () => VI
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
      LI = iI(9902),
      XI = iI(9932),
      HI = iI(45150),
      qI = iI(9853),
      hI = iI(45160),
      ZI = iI(45154),
      KI = iI(45163),
      yI = iI(2048),
      cI = iI(1114),
      nI = iI(45172),
      CI = iI(38906),
      FI = iI(1453);
    const NI = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function AI(II) {
      return null !== II && void 0 === II.preset ? II : null
    }

    function VI(II) {
      var JI;
      let {
        setApplySettingsCallback: iI
      } = II;
      const {
        t: VI
      } = (0, mI.D)(), bI = (0, hI.h)(), [WI, GI] = (0, pI.useState)(null), [jI, oI] = (0, pI.useState)(null), [fI, sI] = (0, pI.useState)(null), [tI, SI] = (0, pI.useState)(null), [TI] = (0, pI.useState)(wI.m), [dI, aI] = (0, pI.useState)(!1), [OI, YI] = (0, pI.useState)(!0), [RI, QI] = (0, pI.useState)(!1), UI = (0, cI.d)(), [lI, vI] = (0, pI.useState)(null), {
        loading: zI,
        error: BI,
        setError: IJ,
        onFiles: JJ
      } = (0, qI.f)((async II => {
        const JI = await (0, gI.loadPageShaderPackCompiler)();
        if (!JI) return void IJ(VI("shaderPack:compilerUnavailable"));
        sI(JI);
        const iI = (0, uI.toStoredShaderPack)(II, await (0, xI.i)(JI, II.files));
        (0, PI.noteShaderPackChosen)(), await (0, uI.saveShaderPack)(iI, JI) ? (oI(null), GI(iI), iJ(WI, iI, JI)) : IJ(VI("shaderPack:saveFailed"))
      }));

      function iJ(II, JI, pI) {
        (0, ZI.e)(II, JI, (0, MI.b)(), pI) && ((0, MI.c)(), iI(XI.l))
      }
      async function pJ(II, JI) {
        YI(!0), vI(II), IJ(null), (0, PI.noteShaderPackChosen)();
        try {
          await JI()
        } catch (iI) {
          console.error("Failed to change the shader pack", iI), IJ(VI("shaderPack:unexpectedError"))
        } finally {
          YI(!1), vI(null)
        }
      }(0, pI.useEffect)((() => {
        let II = !1;
        return async function() {
          const JI = (0, EI.hasUsableWebGpuAdapter)(),
            [iI, pI] = await Promise.all([(0, kI.i)(), (0, uI.loadOwnShaderPack)()]);
          if (II) return;
          GI(iI), oI(pI), QI(!0), YI(!1);
          const rI = null !== iI ? (0, gI.loadPageShaderPackCompiler)() : null,
            mI = await JI;
          if (II) return;
          SI(mI), mI || (0, CI.g)().then((JI => {
            II || aI(JI)
          }));
          const wI = await rI;
          if (II) return;
          if (sI(wI), null === iI || null === wI) return;
          const MI = await (0, eI.withCurrentPreset)(iI, wI),
            PI = mI && !(0, cI.d)() && (0, uI.shaderPackNeedsCheck)(MI, wI) ? await (0, xI.f)(MI, wI) : MI;
          II || PI === iI || GI((II => II === iI ? PI : II))
        }().catch((JI => {
          console.error("Failed to load the stored shader pack", JI), II || IJ(VI("shaderPack:unexpectedError"))
        })).finally((() => {
          II || (YI(!1), QI(!1))
        })), () => {
          II = !0
        }
      }), []);
      const rJ = null !== lI && void 0 !== lI ? lI : OI ? null : (0, ZI.i)(WI),
        mJ = AI(WI),
        EJ = null !== mJ && void 0 !== mJ ? mJ : jI,
        gJ = {
          checking: RI,
          webGpuUsable: tI,
          changePending: (0, MI.b)(),
          compiler: fI,
          t: VI
        };
      return (0, FI.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, FI.jsx)("div", {
          className: "ShaderPackIntro",
          children: VI("shaderPack:intro")
        }), (0, FI.jsx)(HI.e, {
          value: rJ,
          onChange: function(II) {
            const JI = (0, ZI.i)(WI);
            II !== JI && ("custom" === II && null === jI || (0, yI.reportAnalyticsClick)({
              id: NI[II],
              value: JI
            }), "custom" !== II ? function(II) {
              pJ(II, (async () => {
                let JI = fI,
                  iI = null;
                if ("none" !== II) {
                  if (JI = await (0, gI.loadPageShaderPackCompiler)(), !JI) return void IJ(VI("shaderPack:compilerUnavailable"));
                  sI(JI);
                  const pI = await (0, eI.loadShaderPackPreset)(II);
                  iI = (0, eI.toStoredPreset)(pI, await (0, xI.i)(JI, pI.files, II), II)
                }
                if (!await (0, uI.switchShaderPack)(iI, JI)) return void IJ(VI("shaderPack:saveFailed"));
                "low" === II && (0, PI.noteLowPresetChosen)();
                const pI = AI(WI);
                null !== pI && oI(pI), GI(iI), iJ(UI ? null : WI, iI, JI)
              }))
            }(II) : null !== jI ? pJ("custom", (async () => {
              const II = null !== fI && void 0 !== fI ? fI : await (0, gI.loadPageShaderPackCompiler)();
              sI(II);
              const JI = await (0, uI.restoreOwnShaderPack)(II);
              if (null !== JI) {
                if (oI(null), GI(JI), iJ(WI, JI, II), tI && null !== II && (0, uI.shaderPackNeedsCheck)(JI, II)) {
                  QI(!0);
                  try {
                    const iI = await (0, xI.f)(JI, II);
                    GI((II => II === JI ? iI : II))
                  } finally {
                    QI(!1)
                  }
                }
              } else IJ(VI("shaderPack:saveFailed"))
            })) : bI(DI.Y))
          },
          busy: OI || zI,
          presetsDisabled: RI || !0 !== tI,
          onlyNone: UI,
          ownPackName: null !== (JI = null === EJ || void 0 === EJ ? void 0 : EJ.manifest.name) && void 0 !== JI ? JI : null,
          t: VI
        }), UI ? (0, FI.jsx)("div", {
          className: "SettingsBoxWarning",
          children: VI(null !== WI ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === tI && (0, FI.jsx)("div", {
          className: "SettingsBoxWarning",
          children: VI(TI ? "shaderPack:needsWebGpuDisabledUntilRestart" : dI ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== BI && (0, FI.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [VI("general:error"), ": ", BI]
        }), (0, eI.isShaderPackPreset)(rJ) && !UI && (0, FI.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === WI || void 0 === WI ? void 0 : WI.preset) === rJ && null === lI ? (0, FI.jsx)(KI.c, {
            stored: WI,
            ...gJ
          }) : (0, FI.jsx)("div", {
            className: "ShaderPackStatus",
            children: VI("shaderPack:statusChecking")
          })
        }), (0, FI.jsx)(hI.d, {
          to: DI.Y,
          className: "ShaderPackBrowseLink",
          children: (0, FI.jsx)(rI.p, {
            className: "ShaderPackBrowseButton",
            children: VI("shaderPackListing:browse")
          })
        }), EJ && (0, FI.jsx)(nI.c, {
          pack: EJ,
          keptAside: null === mJ,
          removeDisabled: OI || zI,
          QV: function() {
            return pJ(null, (async () => {
              if (null === AI(WI)) return await (0, uI.forgetOwnShaderPack)(), void oI(null);
              await (0, uI.removeShaderPack)(), GI(null), iJ(UI ? null : WI, null, fI)
            }))
          },
          paused: UI,
          ...gJ
        }), (0, FI.jsx)(qI.d, {
          busy: OI || zI || RI,
          disabled: OI || zI || RI || !0 !== tI || UI,
          onFiles: JJ,
          footer: EI.featureFlags.isOwnTopLevelSite && (0, FI.jsx)(LI.c, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  9902: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI
    });
    var pI = iI(66),
      rI = iI(7943),
      mI = iI(1566),
      EI = iI(7938),
      gI = iI(1453);
    const wI = "\ue000",
      MI = "\ue001",
      uI = new RegExp(`([${wI}${MI}])`);

    function xI(II) {
      let {
        href: JI,
        text: iI
      } = II;
      return (0, gI.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: JI,
        target: "_blank",
        rel: "noopener noreferrer",
        children: iI
      })
    }

    function kI(II) {
      let {
        className: JI
      } = II;
      const {
        t: iI
      } = (0, mI.D)(), kI = iI("shaderPackListing:bloxdhubHelp", {
        site: wI,
        docs: MI
      }).split(uI);
      return (0, gI.jsx)("p", {
        className: JI,
        children: kI.map(((II, JI) => II === wI ? (0, gI.jsx)(xI, {
          href: rI.f,
          text: rI.c
        }, JI) : II === MI ? (0, gI.jsx)(xI, {
          href: EI.c,
          text: iI("shaderPackListing:docsLinkText")
        }, JI) : (0, gI.jsx)(pI.Fragment, {
          children: II
        }, JI)))
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);