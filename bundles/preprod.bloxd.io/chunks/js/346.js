export const id = 346;
export const ids = [346];
export const modules = {
  44598: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      LegacyShaderPackCategory: () => Lp
    });
    var Zp = gp(64),
      Tp = gp(1954),
      zp = gp(1521),
      Op = gp(106),
      Dp = gp(9287),
      ap = gp(1064),
      Bp = gp(5604),
      Ip = gp(9314),
      lp = gp(9303),
      bp = gp(5617),
      jp = gp(9309),
      qp = gp(5626),
      Cp = gp(9224),
      ip = gp(9338),
      Up = gp(43462),
      rp = gp(9278),
      dp = gp(43477),
      Vp = gp(43469),
      vp = gp(43481),
      Sp = gp(1981),
      Rp = gp(1144),
      Fp = gp(43483),
      Ap = gp(38069),
      yp = gp(1620);
    const sp = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Jp(pp) {
      return null !== pp && void 0 === pp.preset ? pp : null
    }

    function Lp(pp) {
      var op;
      let {
        setApplySettingsCallback: gp
      } = pp;
      const {
        t: Lp
      } = (0, zp.D)(), kp = (0, dp.c)(), [Mp, np] = (0, Zp.useState)(null), [Xp, mp] = (0, Zp.useState)(null), [Wp, cp] = (0, Zp.useState)(null), [Gp, wp] = (0, Zp.useState)(null), [Pp] = (0, Zp.useState)(ap.m), [Hp, Yp] = (0, Zp.useState)(!1), [xp, Qp] = (0, Zp.useState)(!0), [Ep, hp] = (0, Zp.useState)(!1), tp = (0, Rp.c)(), [ep, fp] = (0, Zp.useState)(null), {
        loading: Kp,
        error: Np,
        setError: po,
        onFiles: oo
      } = (0, rp.f)((async pp => {
        const op = await (0, Dp.loadPageShaderPackCompiler)();
        if (!op) return void po(Lp("shaderPack:compilerUnavailable"));
        cp(op);
        const gp = (0, Ip.toStoredShaderPack)(pp, await (0, lp.f)(op, pp.files));
        (0, qp.noteShaderPackChosen)(), await (0, Ip.saveShaderPack)(gp, op) ? (mp(null), np(gp), go(Mp, gp, op)) : po(Lp("shaderPack:saveFailed"))
      }));

      function go(pp, op, Zp) {
        (0, Vp.h)(pp, op, (0, Bp.e)(), Zp) && ((0, Bp.g)(), gp((() => ip.m)))
      }
      async function Zo(pp, op) {
        Qp(!0), fp(pp), po(null), (0, qp.noteShaderPackChosen)();
        try {
          await op()
        } catch (gp) {
          console.error("Failed to change the shader pack", gp), po(Lp("shaderPack:unexpectedError"))
        } finally {
          Qp(!1), fp(null)
        }
      }(0, Zp.useEffect)((() => {
        let pp = !1;
        return async function() {
          const op = (0, Op.hasUsableWebGpuAdapter)(),
            [gp, Zp] = await Promise.all([(0, bp.c)(), (0, Ip.loadOwnShaderPack)()]);
          if (pp) return;
          np(gp), mp(Zp), hp(!0), Qp(!1);
          const Tp = null !== gp ? (0, Dp.loadPageShaderPackCompiler)() : null,
            zp = await op;
          if (pp) return;
          wp(zp), zp || (0, Ap.d)().then((op => {
            pp || Yp(op)
          }));
          const ap = await Tp;
          if (pp) return;
          if (cp(ap), null === gp || null === ap) return;
          const Bp = await (0, jp.withCurrentPreset)(gp, ap),
            qp = zp && !(0, Rp.c)() && (0, Ip.shaderPackNeedsCheck)(Bp, ap) ? await (0, lp.e)(Bp, ap) : Bp;
          pp || qp === gp || np((pp => pp === gp ? qp : pp))
        }().catch((op => {
          console.error("Failed to load the stored shader pack", op), pp || po(Lp("shaderPack:unexpectedError"))
        })).finally((() => {
          pp || (Qp(!1), hp(!1))
        })), () => {
          pp = !0
        }
      }), []);
      const To = null !== ep && void 0 !== ep ? ep : xp ? null : (0, Vp.j)(Mp),
        zo = Jp(Mp),
        Oo = null !== zo && void 0 !== zo ? zo : Xp,
        Do = {
          checking: Ep,
          webGpuUsable: Gp,
          changePending: (0, Bp.e)(),
          compiler: Wp,
          t: Lp
        };
      return (0, yp.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, yp.jsx)("div", {
          className: "ShaderPackIntro",
          children: Lp("shaderPack:intro")
        }), (0, yp.jsx)(Up.d, {
          value: To,
          onChange: function(pp) {
            const op = (0, Vp.j)(Mp);
            pp !== op && ("custom" === pp && null === Xp || (0, Sp.reportAnalyticsClick)({
              id: sp[pp],
              value: op
            }), "custom" !== pp ? function(pp) {
              Zo(pp, (async () => {
                let op = Wp,
                  gp = null;
                if ("none" !== pp) {
                  if (op = await (0, Dp.loadPageShaderPackCompiler)(), !op) return void po(Lp("shaderPack:compilerUnavailable"));
                  cp(op);
                  const Zp = await (0, jp.loadShaderPackPreset)(pp);
                  gp = (0, jp.toStoredPreset)(Zp, await (0, lp.f)(op, Zp.files, pp), pp)
                }
                if (!await (0, Ip.switchShaderPack)(gp, op)) return void po(Lp("shaderPack:saveFailed"));
                "low" === pp && (0, qp.noteLowPresetChosen)();
                const Zp = Jp(Mp);
                null !== Zp && mp(Zp), np(gp), go(tp ? null : Mp, gp, op)
              }))
            }(pp) : null !== Xp ? Zo("custom", (async () => {
              const pp = null !== Wp && void 0 !== Wp ? Wp : await (0, Dp.loadPageShaderPackCompiler)();
              cp(pp);
              const op = await (0, Ip.restoreOwnShaderPack)(pp);
              if (null !== op) {
                if (mp(null), np(op), go(Mp, op, pp), Gp && null !== pp && (0, Ip.shaderPackNeedsCheck)(op, pp)) {
                  hp(!0);
                  try {
                    const gp = await (0, lp.e)(op, pp);
                    np((pp => pp === op ? gp : pp))
                  } finally {
                    hp(!1)
                  }
                }
              } else po(Lp("shaderPack:saveFailed"))
            })) : kp(Cp.Q))
          },
          busy: xp || Kp,
          presetsDisabled: Ep || !0 !== Gp,
          onlyNone: tp,
          ownPackName: null !== (op = null === Oo || void 0 === Oo ? void 0 : Oo.manifest.name) && void 0 !== op ? op : null,
          t: Lp
        }), tp ? (0, yp.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Lp(null !== Mp ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Gp && (0, yp.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Lp(Pp ? "shaderPack:needsWebGpuDisabledUntilRestart" : Hp ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Np && (0, yp.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Lp("general:error"), ": ", Np]
        }), (0, jp.isShaderPackPreset)(To) && !tp && (0, yp.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Mp || void 0 === Mp ? void 0 : Mp.preset) === To && null === ep ? (0, yp.jsx)(vp.b, {
            stored: Mp,
            ...Do
          }) : (0, yp.jsx)("div", {
            className: "ShaderPackStatus",
            children: Lp("shaderPack:statusChecking")
          })
        }), (0, yp.jsx)(dp.b, {
          to: Cp.Q,
          className: "ShaderPackBrowseLink",
          children: (0, yp.jsx)(Tp.m, {
            className: "ShaderPackBrowseButton",
            children: Lp("shaderPackListing:browse")
          })
        }), Oo && (0, yp.jsx)(Fp.b, {
          pack: Oo,
          keptAside: null === zo,
          removeDisabled: xp || Kp,
          BX: function() {
            return Zo(null, (async () => {
              if (null === Jp(Mp)) return await (0, Ip.forgetOwnShaderPack)(), void mp(null);
              await (0, Ip.removeShaderPack)(), np(null), go(tp ? null : Mp, null, Wp)
            }))
          },
          paused: tp,
          ...Do
        }), (0, yp.jsx)(rp.d, {
          busy: xp || Kp || Ep,
          disabled: xp || Kp || Ep || !0 !== Gp || tp,
          onFiles: oo
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);