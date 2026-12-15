export const id = 346;
export const ids = [346];
export const modules = {
  44490: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LegacyShaderPackCategory: () => mO
    });
    var kO = EO(58),
      LO = EO(1768),
      zO = EO(1358),
      nO = EO(92),
      dO = EO(9164),
      BO = EO(922),
      HO = EO(5386),
      QO = EO(9204),
      hO = EO(9186),
      VO = EO(5411),
      tO = EO(9195),
      gO = EO(5416),
      wO = EO(9098),
      bO = EO(9224),
      DO = EO(43405),
      UO = EO(9151),
      RO = EO(43418),
      KO = EO(43413),
      cO = EO(43423),
      FO = EO(1787),
      fO = EO(999),
      GO = EO(43428),
      ZO = EO(37932),
      vO = EO(1265);
    const JO = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function pO(OO) {
      return null !== OO && void 0 === OO.preset ? OO : null
    }

    function mO(OO) {
      var yO;
      let {
        setApplySettingsCallback: EO
      } = OO;
      const {
        t: mO
      } = (0, zO.B)(), jO = (0, RO.g)(), [sO, oO] = (0, kO.useState)(null), [iO, lO] = (0, kO.useState)(null), [TO, uO] = (0, kO.useState)(null), [qO, xO] = (0, kO.useState)(null), [NO] = (0, kO.useState)(BO.i), [IO, YO] = (0, kO.useState)(!1), [XO, aO] = (0, kO.useState)(!0), [CO, PO] = (0, kO.useState)(!1), rO = (0, fO.e)(), [WO, AO] = (0, kO.useState)(null), {
        loading: eO,
        error: SO,
        setError: MO,
        onFiles: Oy
      } = (0, UO.e)((async OO => {
        const yO = await (0, dO.loadPageShaderPackCompiler)();
        if (!yO) return void MO(mO("shaderPack:compilerUnavailable"));
        uO(yO);
        const EO = (0, QO.toStoredShaderPack)(OO, await (0, hO.j)(yO, OO.files));
        (0, gO.noteShaderPackChosen)(), await (0, QO.saveShaderPack)(EO, yO) ? (lO(null), oO(EO), yy(sO, EO, yO)) : MO(mO("shaderPack:saveFailed"))
      }));

      function yy(OO, yO, kO) {
        (0, KO.c)(OO, yO, (0, HO.e)(), kO) && ((0, HO.h)(), EO((() => bO.l)))
      }
      async function Ey(OO, yO) {
        aO(!0), AO(OO), MO(null), (0, gO.noteShaderPackChosen)();
        try {
          await yO()
        } catch (EO) {
          console.error("Failed to change the shader pack", EO), MO(mO("shaderPack:unexpectedError"))
        } finally {
          aO(!1), AO(null)
        }
      }(0, kO.useEffect)((() => {
        let OO = !1;
        return async function() {
          const yO = (0, nO.hasUsableWebGpuAdapter)(),
            [EO, kO] = await Promise.all([(0, VO.h)(), (0, QO.loadOwnShaderPack)()]);
          if (OO) return;
          oO(EO), lO(kO), PO(!0), aO(!1);
          const LO = null !== EO ? (0, dO.loadPageShaderPackCompiler)() : null,
            zO = await yO;
          if (OO) return;
          xO(zO), zO || (0, ZO.c)().then((yO => {
            OO || YO(yO)
          }));
          const BO = await LO;
          if (OO) return;
          if (uO(BO), null === EO || null === BO) return;
          const HO = await (0, tO.withCurrentPreset)(EO, BO),
            gO = zO && !(0, fO.e)() && (0, QO.shaderPackNeedsCheck)(HO, BO) ? await (0, hO.f)(HO, BO) : HO;
          OO || gO === EO || oO((OO => OO === EO ? gO : OO))
        }().catch((yO => {
          console.error("Failed to load the stored shader pack", yO), OO || MO(mO("shaderPack:unexpectedError"))
        })).finally((() => {
          OO || (aO(!1), PO(!1))
        })), () => {
          OO = !0
        }
      }), []);
      const ky = null !== WO && void 0 !== WO ? WO : XO ? null : (0, KO.d)(sO),
        Ly = pO(sO),
        zy = null !== Ly && void 0 !== Ly ? Ly : iO,
        ny = {
          checking: CO,
          webGpuUsable: qO,
          changePending: (0, HO.e)(),
          compiler: TO,
          t: mO
        };
      return (0, vO.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, vO.jsx)("div", {
          className: "ShaderPackIntro",
          children: mO("shaderPack:intro")
        }), (0, vO.jsx)(DO.e, {
          value: ky,
          onChange: function(OO) {
            const yO = (0, KO.d)(sO);
            OO !== yO && ("custom" === OO && null === iO || (0, FO.reportAnalyticsClick)({
              id: JO[OO],
              value: yO
            }), "custom" !== OO ? function(OO) {
              Ey(OO, (async () => {
                let yO = TO,
                  EO = null;
                if ("none" !== OO) {
                  if (yO = await (0, dO.loadPageShaderPackCompiler)(), !yO) return void MO(mO("shaderPack:compilerUnavailable"));
                  uO(yO);
                  const kO = await (0, tO.loadShaderPackPreset)(OO);
                  EO = (0, tO.toStoredPreset)(kO, await (0, hO.j)(yO, kO.files, OO), OO)
                }
                if (!await (0, QO.switchShaderPack)(EO, yO)) return void MO(mO("shaderPack:saveFailed"));
                "low" === OO && (0, gO.noteLowPresetChosen)();
                const kO = pO(sO);
                null !== kO && lO(kO), oO(EO), yy(rO ? null : sO, EO, yO)
              }))
            }(OO) : null !== iO ? Ey("custom", (async () => {
              const OO = null !== TO && void 0 !== TO ? TO : await (0, dO.loadPageShaderPackCompiler)();
              uO(OO);
              const yO = await (0, QO.restoreOwnShaderPack)(OO);
              if (null !== yO) {
                if (lO(null), oO(yO), yy(sO, yO, OO), qO && null !== OO && (0, QO.shaderPackNeedsCheck)(yO, OO)) {
                  PO(!0);
                  try {
                    const EO = await (0, hO.f)(yO, OO);
                    oO((OO => OO === yO ? EO : OO))
                  } finally {
                    PO(!1)
                  }
                }
              } else MO(mO("shaderPack:saveFailed"))
            })) : jO(wO.V))
          },
          busy: XO || eO,
          presetsDisabled: CO || !0 !== qO,
          onlyNone: rO,
          ownPackName: null !== (yO = null === zy || void 0 === zy ? void 0 : zy.manifest.name) && void 0 !== yO ? yO : null,
          t: mO
        }), rO ? (0, vO.jsx)("div", {
          className: "SettingsBoxWarning",
          children: mO(null !== sO ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === qO && (0, vO.jsx)("div", {
          className: "SettingsBoxWarning",
          children: mO(NO ? "shaderPack:needsWebGpuDisabledUntilRestart" : IO ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== SO && (0, vO.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [mO("general:error"), ": ", SO]
        }), (0, tO.isShaderPackPreset)(ky) && !rO && (0, vO.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === sO || void 0 === sO ? void 0 : sO.preset) === ky && null === WO ? (0, vO.jsx)(cO.b, {
            stored: sO,
            ...ny
          }) : (0, vO.jsx)("div", {
            className: "ShaderPackStatus",
            children: mO("shaderPack:statusChecking")
          })
        }), (0, vO.jsx)(RO.d, {
          to: wO.V,
          className: "ShaderPackBrowseLink",
          children: (0, vO.jsx)(LO.j, {
            className: "ShaderPackBrowseButton",
            children: mO("shaderPackListing:browse")
          })
        }), zy && (0, vO.jsx)(GO.d, {
          pack: zy,
          keptAside: null === Ly,
          removeDisabled: XO || eO,
          pT: function() {
            return Ey(null, (async () => {
              if (null === pO(sO)) return await (0, QO.forgetOwnShaderPack)(), void lO(null);
              await (0, QO.removeShaderPack)(), oO(null), yy(rO ? null : sO, null, TO)
            }))
          },
          paused: rO,
          ...ny
        }), (0, vO.jsx)(UO.d, {
          busy: XO || eO || CO,
          disabled: XO || eO || CO || !0 !== qO || rO,
          onFiles: Oy
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);