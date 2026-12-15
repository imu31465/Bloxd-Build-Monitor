export const id = 361;
export const ids = [361];
export const modules = {
  45796: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LegacyShaderPackCategory: () => bD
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
      rD = FD(9546),
      GD = FD(44740),
      BD = FD(9471),
      LD = FD(44748),
      SD = FD(44746),
      fD = FD(44750),
      nD = FD(1902),
      qD = FD(1060),
      ID = FD(44752),
      cD = FD(38580),
      CD = FD(1349);
    const ZD = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function VD(DD) {
      return null !== DD && void 0 === DD.preset ? DD : null
    }

    function bD(DD) {
      var JD;
      let {
        setApplySettingsCallback: FD
      } = DD;
      const {
        t: bD
      } = (0, UD.I)(), TD = (0, LD.e)(), [iD, mD] = (0, kD.useState)(null), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(null), [RD] = (0, kD.useState)(uD.l), [HD, oD] = (0, kD.useState)(!1), [gD, vD] = (0, kD.useState)(!0), [PD, lD] = (0, kD.useState)(!1), OD = (0, qD.e)(), [QD, XD] = (0, kD.useState)(null), {
        loading: wD,
        error: WD,
        setError: AD,
        onFiles: DJ
      } = (0, BD.e)((async DD => {
        const JD = await (0, dD.loadPageShaderPackCompiler)();
        if (!JD) return void AD(bD("shaderPack:compilerUnavailable"));
        MD(JD);
        const FD = (0, zD.toStoredShaderPack)(DD, await (0, jD.l)(JD, DD.files));
        (0, yD.noteShaderPackChosen)(), await (0, zD.saveShaderPack)(FD, JD) ? (ED(null), mD(FD), JJ(iD, FD, JD)) : AD(bD("shaderPack:saveFailed"))
      }));

      function JJ(DD, JD, kD) {
        (0, SD.e)(DD, JD, (0, pD.b)(), kD) && ((0, pD.c)(), FD((() => rD.g)))
      }
      async function FJ(DD, JD) {
        vD(!0), XD(DD), AD(null), (0, yD.noteShaderPackChosen)();
        try {
          await JD()
        } catch (FD) {
          console.error("Failed to change the shader pack", FD), AD(bD("shaderPack:unexpectedError"))
        } finally {
          vD(!1), XD(null)
        }
      }(0, kD.useEffect)((() => {
        let DD = !1;
        return async function() {
          const JD = (0, xD.hasUsableWebGpuAdapter)(),
            [FD, kD] = await Promise.all([(0, tD.i)(), (0, zD.loadOwnShaderPack)()]);
          if (DD) return;
          mD(FD), ED(kD), lD(!0), vD(!1);
          const sD = null !== FD ? (0, dD.loadPageShaderPackCompiler)() : null,
            UD = await JD;
          if (DD) return;
          aD(UD), UD || (0, cD.i)().then((JD => {
            DD || oD(JD)
          }));
          const uD = await sD;
          if (DD) return;
          if (MD(uD), null === FD || null === uD) return;
          const pD = await (0, eD.withCurrentPreset)(FD, uD),
            yD = UD && !(0, qD.e)() && (0, zD.shaderPackNeedsCheck)(pD, uD) ? await (0, jD.h)(pD, uD) : pD;
          DD || yD === FD || mD((DD => DD === FD ? yD : DD))
        }().catch((JD => {
          console.error("Failed to load the stored shader pack", JD), DD || AD(bD("shaderPack:unexpectedError"))
        })).finally((() => {
          DD || (vD(!1), lD(!1))
        })), () => {
          DD = !0
        }
      }), []);
      const kJ = null !== QD && void 0 !== QD ? QD : gD ? null : (0, SD.g)(iD),
        sJ = VD(iD),
        UJ = null !== sJ && void 0 !== sJ ? sJ : KD,
        xJ = {
          checking: PD,
          webGpuUsable: ND,
          changePending: (0, pD.b)(),
          compiler: YD,
          t: bD
        };
      return (0, CD.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, CD.jsx)("div", {
          className: "ShaderPackIntro",
          children: bD("shaderPack:intro")
        }), (0, CD.jsx)(GD.e, {
          value: kJ,
          onChange: function(DD) {
            const JD = (0, SD.g)(iD);
            DD !== JD && ("custom" === DD && null === KD || (0, nD.reportAnalyticsClick)({
              id: ZD[DD],
              value: JD
            }), "custom" !== DD ? function(DD) {
              FJ(DD, (async () => {
                let JD = YD,
                  FD = null;
                if ("none" !== DD) {
                  if (JD = await (0, dD.loadPageShaderPackCompiler)(), !JD) return void AD(bD("shaderPack:compilerUnavailable"));
                  MD(JD);
                  const kD = await (0, eD.loadShaderPackPreset)(DD);
                  FD = (0, eD.toStoredPreset)(kD, await (0, jD.l)(JD, kD.files, DD), DD)
                }
                if (!await (0, zD.switchShaderPack)(FD, JD)) return void AD(bD("shaderPack:saveFailed"));
                "low" === DD && (0, yD.noteLowPresetChosen)();
                const kD = VD(iD);
                null !== kD && ED(kD), mD(FD), JJ(OD ? null : iD, FD, JD)
              }))
            }(DD) : null !== KD ? FJ("custom", (async () => {
              const DD = null !== YD && void 0 !== YD ? YD : await (0, dD.loadPageShaderPackCompiler)();
              MD(DD);
              const JD = await (0, zD.restoreOwnShaderPack)(DD);
              if (null !== JD) {
                if (ED(null), mD(JD), JJ(iD, JD, DD), ND && null !== DD && (0, zD.shaderPackNeedsCheck)(JD, DD)) {
                  lD(!0);
                  try {
                    const FD = await (0, jD.h)(JD, DD);
                    mD((DD => DD === JD ? FD : DD))
                  } finally {
                    lD(!1)
                  }
                }
              } else AD(bD("shaderPack:saveFailed"))
            })) : TD(hD.$))
          },
          busy: gD || wD,
          presetsDisabled: PD || !0 !== ND,
          onlyNone: OD,
          ownPackName: null !== (JD = null === UJ || void 0 === UJ ? void 0 : UJ.manifest.name) && void 0 !== JD ? JD : null,
          t: bD
        }), OD ? (0, CD.jsx)("div", {
          className: "SettingsBoxWarning",
          children: bD(null !== iD ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === ND && (0, CD.jsx)("div", {
          className: "SettingsBoxWarning",
          children: bD(RD ? "shaderPack:needsWebGpuDisabledUntilRestart" : HD ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== WD && (0, CD.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [bD("general:error"), ": ", WD]
        }), (0, eD.isShaderPackPreset)(kJ) && !OD && (0, CD.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === iD || void 0 === iD ? void 0 : iD.preset) === kJ && null === QD ? (0, CD.jsx)(fD.c, {
            stored: iD,
            ...xJ
          }) : (0, CD.jsx)("div", {
            className: "ShaderPackStatus",
            children: bD("shaderPack:statusChecking")
          })
        }), (0, CD.jsx)(LD.c, {
          to: hD.$,
          className: "ShaderPackBrowseLink",
          children: (0, CD.jsx)(sD.q, {
            className: "ShaderPackBrowseButton",
            children: bD("shaderPackListing:browse")
          })
        }), UJ && (0, CD.jsx)(ID.c, {
          pack: UJ,
          keptAside: null === sJ,
          removeDisabled: gD || wD,
          YK: function() {
            return FJ(null, (async () => {
              if (null === VD(iD)) return await (0, zD.forgetOwnShaderPack)(), void ED(null);
              await (0, zD.removeShaderPack)(), mD(null), JJ(OD ? null : iD, null, YD)
            }))
          },
          paused: OD,
          ...xJ
        }), (0, CD.jsx)(BD.c, {
          busy: gD || wD || PD,
          disabled: gD || wD || PD || !0 !== ND || OD,
          onFiles: DJ
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);