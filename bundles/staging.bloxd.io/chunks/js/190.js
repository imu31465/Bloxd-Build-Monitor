export const id = 190;
export const ids = [190];
export const modules = {
  44731: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      ShaderPackCategory: () => TD
    });
    var kD = FD(66),
      sD = FD(1862),
      UD = FD(1447),
      xD = FD(105),
      dD = FD(9478),
      uD = FD(987),
      pD = FD(5576),
      zD = FD(9517),
      jD = FD(9502),
      tD = FD(5597),
      eD = FD(9509),
      yD = FD(5601),
      hD = FD(7630),
      rD = FD(9526),
      GD = FD(9546),
      BD = FD(44740),
      LD = FD(9471),
      SD = FD(44748),
      fD = FD(44746),
      nD = FD(44750),
      qD = FD(1902),
      ID = FD(1060),
      cD = FD(44752),
      CD = FD(38580),
      ZD = FD(1349);
    const VD = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function bD(DD) {
      return null !== DD && void 0 === DD.preset ? DD : null
    }

    function TD(DD) {
      var JD;
      let {
        setApplySettingsCallback: FD
      } = DD;
      const {
        t: TD
      } = (0, UD.I)(), iD = (0, SD.e)(), [mD, KD] = (0, kD.useState)(null), [ED, YD] = (0, kD.useState)(null), [MD, ND] = (0, kD.useState)(null), [aD, RD] = (0, kD.useState)(null), [HD] = (0, kD.useState)(uD.l), [oD, gD] = (0, kD.useState)(!1), [vD, PD] = (0, kD.useState)(!0), [lD, OD] = (0, kD.useState)(!1), QD = (0, ID.e)(), [XD, wD] = (0, kD.useState)(null), {
        loading: WD,
        error: AD,
        setError: DJ,
        onFiles: JJ
      } = (0, LD.e)((async DD => {
        const JD = await (0, dD.loadPageShaderPackCompiler)();
        if (!JD) return void DJ(TD("shaderPack:compilerUnavailable"));
        ND(JD);
        const FD = (0, zD.toStoredShaderPack)(DD, await (0, jD.l)(JD, DD.files));
        (0, yD.noteShaderPackChosen)(), await (0, zD.saveShaderPack)(FD, JD) ? (YD(null), KD(FD), FJ(mD, FD, JD)) : DJ(TD("shaderPack:saveFailed"))
      }));

      function FJ(DD, JD, kD) {
        (0, fD.e)(DD, JD, (0, pD.b)(), kD) && ((0, pD.c)(), FD(GD.g))
      }
      async function kJ(DD, JD) {
        PD(!0), wD(DD), DJ(null), (0, yD.noteShaderPackChosen)();
        try {
          await JD()
        } catch (FD) {
          console.error("Failed to change the shader pack", FD), DJ(TD("shaderPack:unexpectedError"))
        } finally {
          PD(!1), wD(null)
        }
      }(0, kD.useEffect)((() => {
        let DD = !1;
        return async function() {
          const JD = (0, xD.hasUsableWebGpuAdapter)(),
            [FD, kD] = await Promise.all([(0, tD.i)(), (0, zD.loadOwnShaderPack)()]);
          if (DD) return;
          KD(FD), YD(kD), OD(!0), PD(!1);
          const sD = null !== FD ? (0, dD.loadPageShaderPackCompiler)() : null,
            UD = await JD;
          if (DD) return;
          RD(UD), UD || (0, CD.i)().then((JD => {
            DD || gD(JD)
          }));
          const uD = await sD;
          if (DD) return;
          if (ND(uD), null === FD || null === uD) return;
          const pD = await (0, eD.withCurrentPreset)(FD, uD),
            yD = UD && !(0, ID.e)() && (0, zD.shaderPackNeedsCheck)(pD, uD) ? await (0, jD.h)(pD, uD) : pD;
          DD || yD === FD || KD((DD => DD === FD ? yD : DD))
        }().catch((JD => {
          console.error("Failed to load the stored shader pack", JD), DD || DJ(TD("shaderPack:unexpectedError"))
        })).finally((() => {
          DD || (PD(!1), OD(!1))
        })), () => {
          DD = !0
        }
      }), []);
      const sJ = null !== XD && void 0 !== XD ? XD : vD ? null : (0, fD.g)(mD),
        UJ = bD(mD),
        xJ = null !== UJ && void 0 !== UJ ? UJ : ED,
        dJ = {
          checking: lD,
          webGpuUsable: aD,
          changePending: (0, pD.b)(),
          compiler: MD,
          t: TD
        };
      return (0, ZD.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, ZD.jsx)("div", {
          className: "ShaderPackIntro",
          children: TD("shaderPack:intro")
        }), (0, ZD.jsx)(BD.e, {
          value: sJ,
          onChange: function(DD) {
            const JD = (0, fD.g)(mD);
            DD !== JD && ("custom" === DD && null === ED || (0, qD.reportAnalyticsClick)({
              id: VD[DD],
              value: JD
            }), "custom" !== DD ? function(DD) {
              kJ(DD, (async () => {
                let JD = MD,
                  FD = null;
                if ("none" !== DD) {
                  if (JD = await (0, dD.loadPageShaderPackCompiler)(), !JD) return void DJ(TD("shaderPack:compilerUnavailable"));
                  ND(JD);
                  const kD = await (0, eD.loadShaderPackPreset)(DD);
                  FD = (0, eD.toStoredPreset)(kD, await (0, jD.l)(JD, kD.files, DD), DD)
                }
                if (!await (0, zD.switchShaderPack)(FD, JD)) return void DJ(TD("shaderPack:saveFailed"));
                "low" === DD && (0, yD.noteLowPresetChosen)();
                const kD = bD(mD);
                null !== kD && YD(kD), KD(FD), FJ(QD ? null : mD, FD, JD)
              }))
            }(DD) : null !== ED ? kJ("custom", (async () => {
              const DD = null !== MD && void 0 !== MD ? MD : await (0, dD.loadPageShaderPackCompiler)();
              ND(DD);
              const JD = await (0, zD.restoreOwnShaderPack)(DD);
              if (null !== JD) {
                if (YD(null), KD(JD), FJ(mD, JD, DD), aD && null !== DD && (0, zD.shaderPackNeedsCheck)(JD, DD)) {
                  OD(!0);
                  try {
                    const FD = await (0, jD.h)(JD, DD);
                    KD((DD => DD === JD ? FD : DD))
                  } finally {
                    OD(!1)
                  }
                }
              } else DJ(TD("shaderPack:saveFailed"))
            })) : iD(hD.$))
          },
          busy: vD || WD,
          presetsDisabled: lD || !0 !== aD,
          onlyNone: QD,
          ownPackName: null !== (JD = null === xJ || void 0 === xJ ? void 0 : xJ.manifest.name) && void 0 !== JD ? JD : null,
          t: TD
        }), QD ? (0, ZD.jsx)("div", {
          className: "SettingsBoxWarning",
          children: TD(null !== mD ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === aD && (0, ZD.jsx)("div", {
          className: "SettingsBoxWarning",
          children: TD(HD ? "shaderPack:needsWebGpuDisabledUntilRestart" : oD ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== AD && (0, ZD.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [TD("general:error"), ": ", AD]
        }), (0, eD.isShaderPackPreset)(sJ) && !QD && (0, ZD.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === mD || void 0 === mD ? void 0 : mD.preset) === sJ && null === XD ? (0, ZD.jsx)(nD.c, {
            stored: mD,
            ...dJ
          }) : (0, ZD.jsx)("div", {
            className: "ShaderPackStatus",
            children: TD("shaderPack:statusChecking")
          })
        }), (0, ZD.jsx)(SD.c, {
          to: hD.$,
          className: "ShaderPackBrowseLink",
          children: (0, ZD.jsx)(sD.q, {
            className: "ShaderPackBrowseButton",
            children: TD("shaderPackListing:browse")
          })
        }), xJ && (0, ZD.jsx)(cD.c, {
          pack: xJ,
          keptAside: null === UJ,
          removeDisabled: vD || WD,
          YK: function() {
            return kJ(null, (async () => {
              if (null === bD(mD)) return await (0, zD.forgetOwnShaderPack)(), void YD(null);
              await (0, zD.removeShaderPack)(), KD(null), FJ(QD ? null : mD, null, MD)
            }))
          },
          paused: QD,
          ...dJ
        }), (0, ZD.jsx)(LD.c, {
          busy: vD || WD || lD,
          disabled: vD || WD || lD || !0 !== aD || QD,
          onFiles: JJ,
          footer: xD.featureFlags.isOwnTopLevelSite && (0, ZD.jsx)(rD.b, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  9526: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(66),
      sD = FD(7637),
      UD = FD(1447),
      xD = FD(7630),
      dD = FD(1349);
    const uD = "\ue000",
      pD = "\ue001",
      zD = new RegExp(`([${uD}${pD}])`);

    function jD(DD) {
      let {
        href: JD,
        text: FD
      } = DD;
      return (0, dD.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: JD,
        target: "_blank",
        rel: "noopener noreferrer",
        children: FD
      })
    }

    function tD(DD) {
      let {
        className: JD
      } = DD;
      const {
        t: FD
      } = (0, UD.I)(), tD = FD("shaderPackListing:bloxdhubHelp", {
        site: uD,
        docs: pD
      }).split(zD);
      return (0, dD.jsx)("p", {
        className: JD,
        children: tD.map(((DD, JD) => DD === uD ? (0, dD.jsx)(jD, {
          href: sD.j,
          text: sD.c
        }, JD) : DD === pD ? (0, dD.jsx)(jD, {
          href: xD.e,
          text: FD("shaderPackListing:docsLinkText")
        }, JD) : (0, dD.jsx)(kD.Fragment, {
          children: DD
        }, JD)))
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);