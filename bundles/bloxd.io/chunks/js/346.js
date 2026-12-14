export const id = 346;
export const ids = [346];
export const modules = {
  44835: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      LegacyShaderPackCategory: () => wY
    });
    var lY = bY(64),
      HY = bY(1900),
      vY = bY(1517),
      qY = bY(105),
      BY = bY(9432),
      VY = bY(1033),
      yY = bY(5508),
      pY = bY(9471),
      ZY = bY(9456),
      fY = bY(5536),
      CY = bY(9465),
      oY = bY(5542),
      FY = bY(9379),
      xY = bY(9493),
      KY = bY(43707),
      eY = bY(9424),
      DY = bY(43721),
      GY = bY(43715),
      AY = bY(43724),
      LY = bY(1932),
      mY = bY(1115),
      PY = bY(43732),
      rY = bY(38233),
      jY = bY(1418);
    const cY = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function hY(YY) {
      return null !== YY && void 0 === YY.preset ? YY : null
    }

    function wY(YY) {
      var QY;
      let {
        setApplySettingsCallback: bY
      } = YY;
      const {
        t: wY
      } = (0, vY.B)(), dY = (0, DY.h)(), [gY, zY] = (0, lY.useState)(null), [iY, uY] = (0, lY.useState)(null), [OY, WY] = (0, lY.useState)(null), [tY, EY] = (0, lY.useState)(null), [UY] = (0, lY.useState)(VY.l), [NY, IY] = (0, lY.useState)(!1), [sY, nY] = (0, lY.useState)(!0), [MY, aY] = (0, lY.useState)(!1), XY = (0, mY.e)(), [TY, RY] = (0, lY.useState)(null), {
        loading: SY,
        error: JY,
        setError: kY,
        onFiles: YQ
      } = (0, eY.f)((async YY => {
        const QY = await (0, BY.loadPageShaderPackCompiler)();
        if (!QY) return void kY(wY("shaderPack:compilerUnavailable"));
        WY(QY);
        const bY = (0, pY.toStoredShaderPack)(YY, await (0, ZY.j)(QY, YY.files));
        (0, oY.noteShaderPackChosen)(), await (0, pY.saveShaderPack)(bY, QY) ? (uY(null), zY(bY), QQ(gY, bY, QY)) : kY(wY("shaderPack:saveFailed"))
      }));

      function QQ(YY, QY, lY) {
        (0, GY.g)(YY, QY, (0, yY.c)(), lY) && ((0, yY.g)(), bY((() => xY.o)))
      }
      async function bQ(YY, QY) {
        nY(!0), RY(YY), kY(null), (0, oY.noteShaderPackChosen)();
        try {
          await QY()
        } catch (bY) {
          console.error("Failed to change the shader pack", bY), kY(wY("shaderPack:unexpectedError"))
        } finally {
          nY(!1), RY(null)
        }
      }(0, lY.useEffect)((() => {
        let YY = !1;
        return async function() {
          const QY = (0, qY.hasUsableWebGpuAdapter)(),
            [bY, lY] = await Promise.all([(0, fY.g)(), (0, pY.loadOwnShaderPack)()]);
          if (YY) return;
          zY(bY), uY(lY), aY(!0), nY(!1);
          const HY = null !== bY ? (0, BY.loadPageShaderPackCompiler)() : null,
            vY = await QY;
          if (YY) return;
          EY(vY), vY || (0, rY.d)().then((QY => {
            YY || IY(QY)
          }));
          const VY = await HY;
          if (YY) return;
          if (WY(VY), null === bY || null === VY) return;
          const yY = await (0, CY.withCurrentPreset)(bY, VY),
            oY = vY && !(0, mY.e)() && (0, pY.shaderPackNeedsCheck)(yY, VY) ? await (0, ZY.f)(yY, VY) : yY;
          YY || oY === bY || zY((YY => YY === bY ? oY : YY))
        }().catch((QY => {
          console.error("Failed to load the stored shader pack", QY), YY || kY(wY("shaderPack:unexpectedError"))
        })).finally((() => {
          YY || (nY(!1), aY(!1))
        })), () => {
          YY = !0
        }
      }), []);
      const lQ = null !== TY && void 0 !== TY ? TY : sY ? null : (0, GY.j)(gY),
        HQ = hY(gY),
        vQ = null !== HQ && void 0 !== HQ ? HQ : iY,
        qQ = {
          checking: MY,
          webGpuUsable: tY,
          changePending: (0, yY.c)(),
          compiler: OY,
          t: wY
        };
      return (0, jY.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, jY.jsx)("div", {
          className: "ShaderPackIntro",
          children: wY("shaderPack:intro")
        }), (0, jY.jsx)(KY.e, {
          value: lQ,
          onChange: function(YY) {
            const QY = (0, GY.j)(gY);
            YY !== QY && ("custom" === YY && null === iY || (0, LY.reportAnalyticsClick)({
              id: cY[YY],
              value: QY
            }), "custom" !== YY ? function(YY) {
              bQ(YY, (async () => {
                let QY = OY,
                  bY = null;
                if ("none" !== YY) {
                  if (QY = await (0, BY.loadPageShaderPackCompiler)(), !QY) return void kY(wY("shaderPack:compilerUnavailable"));
                  WY(QY);
                  const lY = await (0, CY.loadShaderPackPreset)(YY);
                  bY = (0, CY.toStoredPreset)(lY, await (0, ZY.j)(QY, lY.files, YY), YY)
                }
                if (!await (0, pY.switchShaderPack)(bY, QY)) return void kY(wY("shaderPack:saveFailed"));
                "low" === YY && (0, oY.noteLowPresetChosen)();
                const lY = hY(gY);
                null !== lY && uY(lY), zY(bY), QQ(XY ? null : gY, bY, QY)
              }))
            }(YY) : null !== iY ? bQ("custom", (async () => {
              const YY = null !== OY && void 0 !== OY ? OY : await (0, BY.loadPageShaderPackCompiler)();
              WY(YY);
              const QY = await (0, pY.restoreOwnShaderPack)(YY);
              if (null !== QY) {
                if (uY(null), zY(QY), QQ(gY, QY, YY), tY && null !== YY && (0, pY.shaderPackNeedsCheck)(QY, YY)) {
                  aY(!0);
                  try {
                    const bY = await (0, ZY.f)(QY, YY);
                    zY((YY => YY === QY ? bY : YY))
                  } finally {
                    aY(!1)
                  }
                }
              } else kY(wY("shaderPack:saveFailed"))
            })) : dY(FY.O))
          },
          busy: sY || SY,
          presetsDisabled: MY || !0 !== tY,
          onlyNone: XY,
          ownPackName: null !== (QY = null === vQ || void 0 === vQ ? void 0 : vQ.manifest.name) && void 0 !== QY ? QY : null,
          t: wY
        }), XY ? (0, jY.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wY(null !== gY ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === tY && (0, jY.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wY(UY ? "shaderPack:needsWebGpuDisabledUntilRestart" : NY ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== JY && (0, jY.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [wY("general:error"), ": ", JY]
        }), (0, CY.isShaderPackPreset)(lQ) && !XY && (0, jY.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === gY || void 0 === gY ? void 0 : gY.preset) === lQ && null === TY ? (0, jY.jsx)(AY.e, {
            stored: gY,
            ...qQ
          }) : (0, jY.jsx)("div", {
            className: "ShaderPackStatus",
            children: wY("shaderPack:statusChecking")
          })
        }), (0, jY.jsx)(DY.e, {
          to: FY.O,
          className: "ShaderPackBrowseLink",
          children: (0, jY.jsx)(HY.n, {
            className: "ShaderPackBrowseButton",
            children: wY("shaderPackListing:browse")
          })
        }), vQ && (0, jY.jsx)(PY.b, {
          pack: vQ,
          keptAside: null === HQ,
          removeDisabled: sY || SY,
          fN: function() {
            return bQ(null, (async () => {
              if (null === hY(gY)) return await (0, pY.forgetOwnShaderPack)(), void uY(null);
              await (0, pY.removeShaderPack)(), zY(null), QQ(XY ? null : gY, null, OY)
            }))
          },
          paused: XY,
          ...qQ
        }), (0, jY.jsx)(eY.e, {
          busy: sY || SY || MY,
          disabled: sY || SY || MY || !0 !== tY || XY,
          onFiles: YQ
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);