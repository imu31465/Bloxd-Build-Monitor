export const id = 199;
export const ids = [199, 206];
export const modules = {
  45322: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      ShaderPackCategory: () => de
    });
    var Xk = Ck(62),
      Sk = Ck(2007),
      Tk = Ck(1510),
      wk = Ck(116),
      ik = Ck(11167),
      Gk = Ck(1004),
      Vk = Ck(6455),
      Yk = Ck(11200),
      dk = Ck(11187),
      uk = Ck(11207),
      Kk = Ck(11193),
      Qk = Ck(6439),
      Jk = Ck(6468),
      Pk = Ck(8025),
      xk = Ck(11211),
      ck = Ck(11241),
      Ak = Ck(5670),
      yk = Ck(8853),
      Uk = Ck(6452),
      Rk = Ck(6471);
    const lk = ["none", ...Kk.SHADER_PACK_PRESETS, "custom"];

    function pk(kk, ek) {
      return null === kk && ek ? "low" : function(kk) {
        return null === kk ? "none" : (0, Kk.isShaderPackPreset)(kk.preset) ? kk.preset : "custom"
      }(kk)
    }

    function nk(kk, ek, Ck) {
      return "low" === kk && Rk.d && (Ck || null !== ek && (0, Rk.h)(ek))
    }

    function fk(kk, ek) {
      return kk ? "checking" : !1 === ek ? "noWebGpu" : "unchecked"
    }

    function Zk(kk, ek) {
      const Ck = (0, Yk.storedPackOutcome)(kk, ek);
      return "none" !== Ck.kind || "noCompiler" === Ck.reason || "presetOff" === Ck.reason && null !== kk && null !== ek && (0, Yk.shaderPackNeedsCheck)(kk, ek)
    }
    var ak = Ck(1402);
    const qk = {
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

    function bk(kk) {
      let {
        value: ek,
        onChange: Ck,
        busy: Xk,
        presetsDisabled: Sk,
        lowOffered: Tk = !1,
        onlyNone: wk,
        ownPackName: ik,
        t: Gk
      } = kk;
      const Vk = lk.map((kk => {
        const ek = qk[kk];
        return {
          value: kk,
          label: (0, ak.jsxs)(ak.Fragment, {
            children: [(0, ak.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Gk(ek.title)
            }), (0, ak.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === kk && null !== ik ? (0, yk.i)(Gk, "shaderPack:customSubtitlePack", {
                name: ik
              }) : Gk(ek.subtitle)
            })]
          }),
          disabled: Xk || wk && "none" !== kk || (0, Kk.isShaderPackPreset)(kk) && Sk && !("low" === kk && Tk)
        }
      }));
      return (0, ak.jsx)(Ak.e, {
        className: "ShaderPackChoices",
        options: Vk,
        value: ek,
        onChange: Ck,
        ariaLabel: Gk("settingsMenu:shaderPack")
      })
    }
    var rk = Ck(11156),
      Mk = Ck(2092),
      jk = Ck(2079),
      Lk = Ck(21),
      zk = Ck(2756),
      hk = Ck(2251),
      Dk = Ck(1369),
      Ek = Ck(1386),
      sk = Ck(129),
      Ik = Ck(11019);

    function tk() {
      const {
        gameState: kk
      } = (0, Lk.r)(["gameState"]);
      return "landingPage" === kk || "studio" === kk ? "inPlace" : wk.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Wk() {
      const {
        pathname: kk,
        search: ek
      } = (0, Mk.x)();
      return function() {
        let {
          returnPath: Ck = `${kk}${ek}`,
          leavesGame: Xk = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, Pk.e)(Ck, !Xk && (0, Ek.n)(Dk.g.stack())), (0, hk.i)()
      }
    }

    function Hk(kk) {
      const ek = Wk(),
        Ck = (0, jk.useNavigatePreserveSearch)(),
        Sk = (0, Xk.useRef)(!1);
      return Xk => {
        if ("newTab" !== kk) return "inPlace" === kk ? (ek(), void Ck(Xk)) : void(Sk.current || (Sk.current = !0, async function() {
          const kk = "shaderPackListing:leaveGameToBrowse";
          return zk.gameBridge.latest("connectedGame").replay ? (0, Ik.d)(kk) : (0, Ik.f)(kk)
        }().then((kk => {
          kk && (ek({
            returnPath: "/",
            leavesGame: !0
          }), Ck(Xk))
        })).finally((() => {
          Sk.current = !1
        }))));
        window.open(sk.currentUrl.mergeSearchParamsInto(Xk), "_blank", "noopener")
      }
    }

    function vk(kk) {
      let {
        to: ek,
        className: Ck,
        children: Xk
      } = kk;
      const Sk = tk(),
        Tk = Wk(),
        wk = Hk(Sk);
      return "leaveGame" === Sk ? (0, ak.jsx)("a", {
        className: Ck,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          wk(ek)
        },
        onKeyDown: kk => {
          "Enter" === kk.key && kk.target === kk.currentTarget && (kk.preventDefault(), wk(ek))
        },
        children: Xk
      }) : (0, ak.jsx)(jk.LinkPreserveSearch, {
        to: ek,
        className: Ck,
        target: "newTab" === Sk ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Sk && Tk()
        },
        children: Xk
      })
    }
    var mk = Ck(1363),
      Ok = Ck.n(mk),
      gk = Ck(8856),
      Nk = Ck(1917),
      Bk = Ck(11154);
    const Fk = {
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
      ke = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function ee(kk, ek, Ck) {
      const Xk = void 0 !== ek.preset ? ke[kk] : void 0;
      return void 0 !== Xk ? Xk : "failed" === kk && Ck ? "shaderPack:notThisBrowser" : "failedRecheck" === kk && ek.listing ? "shaderPack:statusFailedRecheckListed" : Fk[kk]
    }

    function Ce(kk) {
      var ek, Ck;
      let {
        stored: Xk,
        checking: Sk,
        webGpuUsable: Tk,
        changePending: wk,
        compiler: ik,
        t: Gk
      } = kk;
      const Vk = function(kk, ek, Ck, Xk, Sk) {
          const Tk = (0, Yk.storedPackOutcome)(kk, Sk);
          return "none" === Tk.kind ? "noCompiler" === Tk.reason ? ek ? "checking" : "noCompiler" : "presetOff" === Tk.reason ? (0, Yk.shaderPackNeedsCheck)(kk, Sk) ? fk(ek, Ck) : "failedRecheck" : "otherApiVersion" === Tk.reason ? "wrongApiVersion" : "failed" : (0, Uk.y)() ? "harnessBuild" : "blocked" === Tk.kind ? (0, Yk.shaderPackNeedsCheck)(kk, Sk) ? fk(ek, Ck) : "failedRecheck" : !1 !== Ck || Rk.d && (0, Rk.h)(kk) ? Xk ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(Xk, Sk, Tk, wk, ik),
        uk = "failed" === Vk || "failedRecheck" === Vk,
        Kk = uk || "wrongApiVersion" === Vk || "noCompiler" === Vk,
        Qk = "ready" === Vk || "readyAfterReload" === Vk,
        Jk = Qk ? Xk.validation.offInStrict : [],
        Pk = uk ? (0, dk.c)(Xk.validation) : null,
        xk = null !== (ek = null === Pk || void 0 === Pk ? void 0 : Pk.warnings) && void 0 !== ek ? ek : Qk && null !== (Ck = Xk.validation.warnings) && void 0 !== Ck ? Ck : [];
      return (0, ak.jsxs)(ak.Fragment, {
        children: [(0, ak.jsxs)("div", {
          className: Ok()("ShaderPackStatus", {
            Ready: "ready" === Vk,
            Failed: Kk
          }),
          children: ["ready" === Vk && (0, ak.jsx)(Nk.c, {
            name: "circle-check"
          }), Kk && (0, ak.jsx)(Nk.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Vk ? (0, Uk.i)() : Gk(ee(Vk, Xk, !0 === (null === Pk || void 0 === Pk ? void 0 : Pk.forWarnings)), {
            packVersion: String(Xk.manifest.apiVersion),
            version: String(gk.b)
          })]
        }), Pk && (0, ak.jsx)(Bk.b, {
          diagnostics: Pk.errors,
          more: Xk.validation.moreErrors,
          t: Gk
        }), (0, ak.jsx)(Bk.d, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Jk,
          t: Gk
        }), (0, ak.jsx)(Bk.d, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: xk,
          t: Gk
        })]
      })
    }

    function Xe(kk) {
      let {
        webGpuUsable: ek,
        changePending: Ck,
        t: Xk
      } = kk;
      const Sk = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== kk || Rk.d ? ek ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(ek, Ck);
      return (0, ak.jsxs)("div", {
        className: Ok()("ShaderPackStatus", {
          Ready: "ready" === Sk
        }),
        children: ["ready" === Sk && (0, ak.jsx)(Nk.c, {
          name: "circle-check"
        }), Xk(Fk[Sk])]
      })
    }
    var Se = Ck(2043),
      oe = Ck(1100),
      Te = Ck(11109);

    function we(kk) {
      let {
        pack: ek,
        keptAside: Ck,
        removeDisabled: Xk,
        pD: Tk,
        paused: wk,
        t: ik,
        ...Gk
      } = kk;
      const {
        name: Vk,
        author: Yk,
        description: dk
      } = ek.manifest;
      return (0, ak.jsxs)("div", {
        className: Ok()("SettingBox ShaderPackSummary", {
          KeptAside: Ck
        }),
        children: [(0, ak.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, ak.jsxs)("div", {
            children: [(0, ak.jsx)("div", {
              className: "ShaderPackName",
              children: Vk
            }), Yk && (0, ak.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, yk.i)(ik, "shaderPack:byAuthor", {
                author: Yk
              })
            }), dk && (0, ak.jsx)("div", {
              className: "ShaderPackDescription",
              children: dk
            }), ek.listing && (0, ak.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ak.jsx)(vk, {
                to: (0, Te.Q)(ek.listing.packId),
                className: "ShaderPackListingLink",
                children: ik("shaderPackListing:openPackPage")
              })
            })]
          }), (0, ak.jsx)(Sk.V, {
            disabled: Xk,
            onClick: Tk,
            children: ik("shaderPack:removePack")
          })]
        }), !Ck && !wk && (0, ak.jsx)(Ce, {
          stored: ek,
          t: ik,
          ...Gk
        })]
      })
    }
    var ie = Ck(40038);
    const Ge = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Ve(kk) {
      const [ek, Ck] = (0, Xk.useState)(kk);
      return (0, Xk.useEffect)((() => {
        function ek() {
          Ck(kk())
        }
        return ek(), (0, Jk.subscribeShaderPackPresetV2)(ek)
      }), [kk]), ek
    }

    function Ye(kk) {
      return null !== kk && void 0 === kk.preset ? kk : null
    }

    function de(kk) {
      var ek;
      let {
        setApplySettingsCallback: Ck
      } = kk;
      const {
        t: Ak
      } = (0, Tk.D)(), yk = Hk(tk()), [Uk, Rk] = (0, Xk.useState)(null), lk = Ve(Jk.shaderPackPresetV2ShowsLow) && null === Uk, fk = Ve(Jk.shaderPackPresetV2OffersLow), qk = (0, Xk.useRef)(!1);
      (0, Xk.useEffect)((() => {
        lk && (qk.current = !0)
      }), [lk]);
      const [Mk, jk] = (0, Xk.useState)(null), [Lk, zk] = (0, Xk.useState)(null), [hk, Dk] = (0, Xk.useState)(null), [Ek] = (0, Xk.useState)(Gk.e), [sk, Ik] = (0, Xk.useState)(!1), [Wk, mk] = (0, Xk.useState)(!0), [Ok, gk] = (0, Xk.useState)(!1), Nk = (0, oe.c)(), [Bk, Fk] = (0, Xk.useState)(null), {
        loading: ke,
        error: ee,
        setError: Te,
        onFiles: de
      } = (0, rk.d)((async kk => {
        const ek = await (0, ik.loadPageShaderPackCompiler)();
        if (!ek) return void Te(Ak("shaderPack:compilerUnavailable"));
        zk(ek);
        const Ck = (0, Yk.toStoredShaderPack)(kk, await (0, dk.j)(ek, kk.files));
        await (0, Yk.saveShaderPack)(Ck, ek) ? (jk(null), Rk(Ck), ue(Uk, Ck, ek)) : Te(Ak("shaderPack:saveFailed"))
      }));

      function ue(kk, ek, Xk) {
        (0, Jk.noteShaderPackPresetV2Changed)(),
        function(kk, ek, Ck, Xk) {
          return Ck || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || Zk(kk, Xk) || Zk(ek, Xk)
        }(kk, ek, (0, Vk.d)(), Xk, qk.current) && ((0, Vk.h)(), Ck(ck.k))
      }
      async function Ke(kk, ek) {
        mk(!0), Fk(kk), Te(null);
        try {
          await ek()
        } catch (Ck) {
          console.error("Failed to change the shader pack", Ck), Te(Ak("shaderPack:unexpectedError"))
        } finally {
          mk(!1), Fk(null)
        }
      }(0, Xk.useEffect)((() => {
        let kk = !1;
        return async function() {
          const ek = (0, wk.hasUsableWebGpuAdapter)(),
            [Ck, Xk] = await Promise.all([(0, uk.e)(), (0, Yk.loadOwnShaderPack)()]);
          if (kk) return;
          Rk(Ck), jk(Xk), gk(!0), mk(!1);
          const Sk = null !== Ck ? (0, ik.loadPageShaderPackCompiler)() : null,
            Tk = await ek;
          if (kk) return;
          Dk(Tk), Tk || (0, ie.e)().then((ek => {
            kk || Ik(ek)
          }));
          const Gk = await Sk;
          if (kk) return;
          if (zk(Gk), null === Ck || null === Gk) return;
          const Vk = await (0, Kk.withCurrentPreset)(Ck, Gk),
            Qk = Tk && !(0, oe.c)() && (0, Yk.shaderPackNeedsCheck)(Vk, Gk) ? await (0, dk.f)(Vk, Gk) : Vk;
          kk || Qk === Ck || Rk((kk => kk === Ck ? Qk : kk))
        }().catch((ek => {
          console.error("Failed to load the stored shader pack", ek), kk || Te(Ak("shaderPack:unexpectedError"))
        })).finally((() => {
          kk || (mk(!1), gk(!1))
        })), () => {
          kk = !0
        }
      }), []);
      const Qe = null !== Bk && void 0 !== Bk ? Bk : Wk ? null : pk(Uk, lk),
        Je = Ye(Uk),
        Pe = null !== Je && void 0 !== Je ? Je : Mk,
        xe = {
          checking: Ok,
          webGpuUsable: hk,
          changePending: (0, Vk.d)(),
          compiler: Lk,
          t: Ak
        };
      return (0, ak.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, ak.jsx)("div", {
          className: "ShaderPackIntro",
          children: Ak("shaderPack:intro")
        }), (0, ak.jsx)(bk, {
          value: Qe,
          onChange: function(kk) {
            const ek = pk(Uk, lk);
            kk !== ek && ("custom" === kk && null === Mk || (0, Se.reportAnalyticsClick)({
              id: Ge[kk],
              value: ek
            }), "custom" !== kk ? function(kk) {
              if ("low" === kk && fk) return Ke("low", (async () => {
                if (!await (0, Yk.switchShaderPack)(null, Lk)) return void Te(Ak("shaderPack:saveFailed"));
                (0, Jk.noteShaderPackPresetV2BackToArm)();
                const kk = Ye(Uk);
                null !== kk && jk(kk), Rk(null), (0, Vk.h)(), Ck(ck.k)
              }));
              Ke(kk, (async () => {
                let ek = Lk,
                  Ck = null;
                if ("none" !== kk) {
                  if (ek = await (0, ik.loadPageShaderPackCompiler)(), !ek) return void Te(Ak("shaderPack:compilerUnavailable"));
                  zk(ek);
                  const Xk = await (0, Kk.loadShaderPackPreset)(kk);
                  Ck = (0, Kk.toStoredPreset)(Xk, await (0, dk.j)(ek, Xk.files, kk), kk)
                }
                if (!await (0, Yk.switchShaderPack)(Ck, ek)) return void Te(Ak("shaderPack:saveFailed"));
                "low" === kk && (0, Qk.noteLowPresetChosen)();
                const Xk = Ye(Uk);
                null !== Xk && jk(Xk), Rk(Ck), ue(Nk ? null : Uk, Ck, ek)
              }))
            }(kk) : null !== Mk ? Ke("custom", (async () => {
              const kk = null !== Lk && void 0 !== Lk ? Lk : await (0, ik.loadPageShaderPackCompiler)();
              zk(kk);
              const ek = await (0, Yk.restoreOwnShaderPack)(kk);
              if (null !== ek) {
                if (jk(null), Rk(ek), ue(Uk, ek, kk), hk && null !== kk && (0, Yk.shaderPackNeedsCheck)(ek, kk)) {
                  gk(!0);
                  try {
                    const Ck = await (0, dk.f)(ek, kk);
                    Rk((kk => kk === ek ? Ck : kk))
                  } finally {
                    gk(!1)
                  }
                }
              } else Te(Ak("shaderPack:saveFailed"))
            })) : yk(Pk.f))
          },
          busy: Wk || ke,
          presetsDisabled: Ok || !0 !== hk,
          lowOffered: fk,
          onlyNone: Nk,
          ownPackName: null !== (ek = null === Pe || void 0 === Pe ? void 0 : Pe.manifest.name) && void 0 !== ek ? ek : null,
          t: Ak
        }), Nk ? (0, ak.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ak(null !== Uk ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === hk && !nk(Qe, Uk, fk) && (0, ak.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ak(Ek ? "shaderPack:needsWebGpuDisabledUntilRestart" : sk ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== ee && (0, ak.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Ak("general:error"), ": ", ee]
        }), (0, Kk.isShaderPackPreset)(Qe) && !Nk && (0, ak.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Uk || void 0 === Uk ? void 0 : Uk.preset) === Qe && null === Bk ? (0, ak.jsx)(Ce, {
            stored: Uk,
            ...xe
          }) : lk && null === Bk ? (0, ak.jsx)(Xe, {
            webGpuUsable: hk,
            changePending: (0, Vk.d)(),
            t: Ak
          }) : (0, ak.jsx)("div", {
            className: "ShaderPackStatus",
            children: Ak("shaderPack:statusChecking")
          })
        }), (0, ak.jsx)(vk, {
          to: Pk.f,
          className: "ShaderPackBrowseLink",
          children: (0, ak.jsx)(Sk.i, {
            className: "ShaderPackBrowseButton",
            children: Ak("shaderPackListing:browse")
          })
        }), Pe && (0, ak.jsx)(we, {
          pack: Pe,
          keptAside: null === Je,
          removeDisabled: Wk || ke,
          pD: function() {
            return Ke(null, (async () => {
              if (null === Ye(Uk)) return await (0, Yk.forgetOwnShaderPack)(), void jk(null);
              await (0, Yk.removeShaderPack)(), Rk(null), ue(Nk ? null : Uk, null, Lk)
            }))
          },
          paused: Nk,
          ...xe
        }), (0, ak.jsx)(rk.b, {
          busy: Wk || ke || Ok,
          disabled: Wk || ke || Ok || !0 !== hk || Nk,
          onFiles: de,
          footer: wk.featureFlags.isOwnTopLevelSite && (0, ak.jsx)(xk.d, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  11154: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      d: () => Gk
    });
    var Xk = Ck(1917),
      Sk = Ck(8853),
      Tk = Ck(1402);
    const wk = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function ik(kk) {
      let {
        diagnostics: ek,
        more: Ck = 0,
        t: Xk
      } = kk;
      return (0, Tk.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ek.map(((kk, ek) => {
          const Ck = (0, Sk.f)(kk),
            ik = function(kk, ek) {
              const Ck = (0, Sk.b)(null !== kk && void 0 !== kk ? kk : []);
              if (0 === Ck.length) return null;
              return Ck.map((kk => kk.map((kk => ek(wk[kk]))).join(", "))).join("; ")
            }(kk.variants, Xk);
          return (0, Tk.jsxs)("li", {
            children: [Ck && (0, Tk.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Ck
            }), kk.message, ik && (0, Tk.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Xk("shaderPack:onlyIn", {
                variants: ik
              })
            })]
          }, ek)
        })), Ck > 0 && (0, Tk.jsx)("li", {
          children: Xk("shaderPack:moreErrors", {
            count: String(Ck)
          })
        })]
      })
    }

    function Gk(kk) {
      let {
        className: ek,
        label: Ck,
        diagnostics: Sk,
        t: wk
      } = kk;
      return 0 === Sk.length ? null : (0, Tk.jsxs)(Tk.Fragment, {
        children: [(0, Tk.jsxs)("div", {
          className: ek,
          children: [(0, Tk.jsx)(Xk.c, {
            name: "triangle-exclamation"
          }), " ", wk(Ck)]
        }), (0, Tk.jsx)(ik, {
          diagnostics: Sk,
          t: wk
        })]
      })
    }
  },
  11156: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      d: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(8803),
      ik = Ck(2019),
      Gk = Ck(1917),
      Vk = Ck(1510),
      Yk = Ck(11162),
      dk = Ck(6782),
      uk = Ck(8853),
      Kk = Ck(8867),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        busy: ek,
        disabled: Ck,
        onFiles: Xk,
        footer: Sk
      } = kk;
      const {
        t: Yk
      } = (0, Vk.D)(), {
        getRootProps: dk,
        getInputProps: uk,
        isDragActive: Jk,
        open: Pk
      } = (0, wk.c)({
        onDrop: Xk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ck
      });
      return (0, Qk.jsxs)("div", {
        ...dk({
          className: Tk()("ShaderPackDropZone", {
            ActiveDrag: Jk,
            Disabled: Ck
          })
        }),
        children: [(0, Qk.jsx)("input", {
          ...uk({
            webkitdirectory: "true"
          })
        }), (0, Qk.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [ek && (0, Qk.jsx)(ik.b, {}), !ek && (0, Qk.jsxs)(Qk.Fragment, {
            children: [(0, Qk.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Qk.jsx)(Gk.c, {
                name: "up-from-bracket"
              })
            }), (0, Qk.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Yk((0, Kk.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Qk.jsx)(Kk.e, {
              disabled: Ck,
              openFolderPicker: Pk,
              onFiles: Xk
            })]
          })]
        }), Sk && (0, Qk.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: kk => {
            kk.preventDefault()
          },
          children: Sk
        })]
      })
    }

    function Pk(kk) {
      const {
        t: ek
      } = (0, Vk.D)(), [Ck, Sk] = (0, Xk.useState)(!1), [Tk, wk] = (0, Xk.useState)(null), ik = (0, Xk.useRef)(!1);
      return {
        loading: Ck,
        error: Tk,
        setError: wk,
        onFiles: async function(Ck) {
          if (!ik.current) {
            ik.current = !0, Sk(!0), wk(null);
            try {
              await kk(await (0, Yk.b)(Ck))
            } catch (Xk) {
              Xk instanceof dk.c ? wk((0, uk.i)(ek, Xk.translationKey, Xk.params)) : (console.error("Failed to load the shader pack", Xk), wk(ek("shaderPack:unexpectedError")))
            } finally {
              ik.current = !1, Sk(!1)
            }
          }
        }
      }
    }
  },
  11211: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(11114),
      Tk = Ck(1510),
      wk = Ck(11109),
      ik = Ck(1402);
    const Gk = "\ue000",
      Vk = "\ue001",
      Yk = new RegExp(`([${Gk}${Vk}])`);

    function dk(kk) {
      let {
        href: ek,
        text: Ck
      } = kk;
      return (0, ik.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: ek,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Ck
      })
    }

    function uk(kk) {
      let {
        className: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)(), uk = Ck("shaderPackListing:bloxdhubHelp", {
        site: Gk,
        docs: Vk
      }).split(Yk);
      return (0, ik.jsx)("p", {
        className: ek,
        children: uk.map(((kk, ek) => kk === Gk ? (0, ik.jsx)(dk, {
          href: Sk.i,
          text: Sk.e
        }, ek) : kk === Vk ? (0, ik.jsx)(dk, {
          href: wk.b,
          text: Ck("shaderPackListing:docsLinkText")
        }, ek) : (0, ik.jsx)(Xk.Fragment, {
          children: kk
        }, ek)))
      })
    }
  },
  11109: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => pk,
      C: () => fk,
      E: () => uk,
      I: () => Lk,
      M: () => Mk,
      P: () => jk,
      Q: () => Vk,
      T: () => ik,
      U: () => bk,
      V: () => rk,
      W: () => Pk,
      _: () => nk,
      b: () => Gk,
      d: () => Jk,
      g: () => Rk,
      i: () => Kk,
      k: () => Zk,
      o: () => Yk,
      s: () => ak,
      t: () => zk,
      w: () => dk,
      x: () => Qk
    });
    var Xk = Ck(11114),
      Sk = Ck(417),
      Tk = Ck(7741),
      wk = Ck(8025);
    const ik = `${wk.f}/publish`,
      Gk = "/docs/shaders";

    function Vk(kk) {
      return `${wk.f}/${encodeURIComponent(kk)}`
    }

    function Yk(kk) {
      return kk.playerHasRank("developer") || kk.playerHasRank("admin")
    }
    const dk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      uk = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Kk(kk, ek) {
      return kk.withFeatures.includes(ek) ? "with" : kk.withoutFeatures.includes(ek) ? "without" : null
    }

    function Qk(kk) {
      return null === kk ? "with" : "with" === kk ? "without" : null
    }

    function Jk(kk) {
      return "with" === kk ? "only" : null === kk ? "include" : void 0
    }

    function Pk(kk, ek) {
      const Ck = Kk(kk, ek),
        Xk = kk => kk.filter((kk => kk !== ek));
      return {
        withFeatures: null === Ck ? [...kk.withFeatures, ek] : Xk(kk.withFeatures),
        withoutFeatures: "with" === Ck ? [...kk.withoutFeatures, ek] : Xk(kk.withoutFeatures)
      }
    }
    const xk = "section",
      ck = "sort",
      Ak = "filters",
      yk = "q",
      Uk = "banned",
      Rk = "popular",
      lk = "strict";

    function pk(kk) {
      var ek, Ck, Sk;
      const wk = kk.get(xk),
        ik = (null !== (ek = kk.get(Ak)) && void 0 !== ek ? ek : lk).split(","),
        Gk = kk.get(Uk);
      return {
        section: "favourites" === wk || "mine" === wk ? wk : "explore",
        sort: null !== (Ck = Xk.L.find((ek => ek === kk.get(ck)))) && void 0 !== Ck ? Ck : Rk,
        withFeatures: dk.filter((kk => ik.includes(kk) && !ik.includes(`-${kk}`))),
        withoutFeatures: dk.filter((kk => ik.includes(`-${kk}`))),
        searchQuery: (null === (Sk = kk.get(yk)) || void 0 === Sk ? void 0 : Sk.slice(0, Xk.Y)) || null,
        pageNumber: (0, Tk.e)(kk.get(Tk.c)),
        banned: "only" === Gk ? "with" : "include" === Gk ? null : "without"
      }
    }

    function nk(kk, ek) {
      var Ck;
      const Xk = qk(ek);
      (0, Tk.g)(kk, xk, "explore" === ek.section ? null : ek.section), (0, Tk.g)(kk, ck, ek.sort === Rk ? null : ek.sort), (0, Tk.g)(kk, Ak, Xk === lk ? null : Xk), (0, Tk.g)(kk, yk, ek.searchQuery), (0, Tk.g)(kk, Uk, null !== (Ck = Jk(ek.banned)) && void 0 !== Ck ? Ck : null), (0, Tk.k)(kk, ek.pageNumber)
    }

    function fk(kk) {
      const ek = new URLSearchParams;
      return nk(ek, {
        section: "explore",
        sort: Rk,
        withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${wk.f}?${ek.toString()}`
    }

    function Zk(kk) {
      return qk(kk) === lk
    }

    function ak(kk) {
      return null !== kk.searchQuery || "with" === kk.banned || qk(kk) !== lk
    }

    function qk(kk) {
      return dk.flatMap((ek => {
        const Ck = Kk(kk, ek);
        return "with" === Ck ? [ek] : "without" === Ck ? [`-${ek}`] : []
      })).join(",")
    }
    const bk = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      rk = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Mk(kk) {
      return Math.round(100 * Math.max(0, 1 - 1 / kk))
    }

    function jk(kk, ek, Ck, Sk) {
      const Tk = [];
      kk.isBanned && Tk.push({
        tone: "warning",
        text: Sk("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: wk
      } = kk;
      if (null === kk.brokenError || wk && !wk.error || Tk.push({
          tone: "warning",
          text: Sk("shaderPackListing:ownerBroken"),
          detail: kk.brokenError
        }), null !== wk && void 0 !== wk && wk.error) Tk.push({
        tone: "warning",
        text: Sk(ek ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Xk.q)(wk.error) ? null : wk.error
      });
      else if (wk) {
        const kk = null === wk.renderNotBefore ? 0 : wk.renderNotBefore - Ck,
          Xk = String(Math.ceil(kk / 6e4)),
          ik = Sk(ek ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Xk
          });
        Tk.push({
          tone: "info",
          text: ik,
          detail: null
        })
      }
      return kk.listed || Tk.push({
        tone: "info",
        text: Sk("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Tk
    }

    function Lk(kk) {
      return Math.max(1, Math.round(kk / 1024))
    }

    function zk(kk, ek, Ck) {
      return kk instanceof Sk.b && kk.errorMessageForUser ? kk.errorMessageForUser : ek(Ck)
    }
  },
  11176: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      shaderPackTextures: () => ik
    });
    var Xk = Ck(8863);
    let Sk = null,
      Tk = null;

    function wk() {
      return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ek,
          textureNameToIndex: Ck,
          textureAnimationData: Tk
        } = kk;
        return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
      })), Tk
    }

    function ik() {
      if (null === Sk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Sk
    }
  },
  11187: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      f: () => Kk,
      j: () => dk
    });
    var Xk = Ck(6471),
      Sk = Ck(11193),
      Tk = Ck(11200),
      wk = Ck(11176),
      ik = Ck(775);
    const Gk = 100,
      Vk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Yk(kk) {
      var ek;
      const Ck = null !== (ek = kk.warnings) && void 0 !== ek ? ek : [],
        Xk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && Vk.some((ek => kk.message.includes(ek))) && Ck.some((ek => ek.file === kk.file && ek.line === kk.line))));
      return Xk ? {
        forWarnings: Xk,
        errors: Ck,
        warnings: []
      } : {
        forWarnings: Xk,
        errors: kk.errors,
        warnings: Ck
      }
    }

    function dk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ik.z)();
      return uk(kk, kk.Wm(ek, (0, wk.shaderPackTextures)()), Ck, Xk)
    }
    async function uk(kk, ek, Ck, Sk) {
      if (ek.errors.length > 0) return Qk(kk, ek.errors, ek);
      const Tk = await
      function(kk) {
        return (0, ik.e)(kk, "validate the shader pack")
      }(Sk);
      if (!Tk) return null;
      if (void 0 !== Ck && (0, Xk.v)(Ck)) return Qk(kk, [], ek);
      const wk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (ek) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ek), null
        }
      }(Tk);
      if (!wk) return null;
      let Gk = !1;
      wk.lost.then((() => {
        Gk = !0
      }));
      try {
        const Ck = await Promise.all(ek.validationModules.map((ek => async function(kk, ek, Ck) {
          ek.pushErrorScope("validation");
          const Xk = ek.createShaderModule({
              code: Ck.code
            }),
            Sk = ek.popErrorScope(),
            {
              messages: Tk
            } = await Xk.getCompilationInfo(),
            wk = Tk.filter((kk => "error" === kk.type)).map((ek => kk.mapValidationMessage(Ck, ek))),
            ik = await Sk;
          ik && 0 === wk.length && wk.push({
            file: null,
            line: 0,
            message: ik.message,
            variants: [Ck.key]
          });
          return wk
        }(kk, wk, ek))));
        return Gk ? null : Qk(kk, kk.kN(Ck.flat()), ek)
      } catch (Vk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Vk), null
      } finally {
        wk.destroy()
      }
    }
    async function Kk(kk, ek) {
      var Ck, Xk;
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ek.Wm((0, Tk.storedShaderPackFiles)(kk), (0, wk.shaderPackTextures)());
      if (!(0, Tk.shaderPackNeedsCheck)(kk, ek) || (0, Tk.isOtherApiVersion)(kk) || null !== (Ck = kk.validation) && void 0 !== Ck && Ck.failedInGame) return kk;
      const Vk = await uk(ek, Gk(), (0, Sk.shippedPresetOf)(kk), (0, ik.z)());
      if (!Vk) return kk;
      const Yk = !1 === (null === (Xk = kk.validation) || void 0 === Xk ? void 0 : Xk.ok) && !kk.validation.fromRecheck,
        dk = {
          ...kk,
          validation: Yk ? Vk : {
            ...Vk,
            fromRecheck: !0
          }
        };
      return await (0, Tk.replaceShaderPack)(kk, dk, ek) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), dk
    }

    function Qk(kk, ek, Ck) {
      return {
        headerVersion: (0, Tk.pageShaderPackValidationVersion)(kk),
        ok: 0 === ek.length,
        errors: ek.slice(0, Gk),
        moreErrors: Math.max(0, ek.length - Gk),
        offInStrict: Ck.offInStrict,
        warnings: Ck.warnings
      }
    }
  },
  11114: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => Gk,
      E: () => Sk,
      H: () => Rk,
      L: () => Tk,
      O: () => ik,
      R: () => wk,
      T: () => Xk,
      V: () => uk,
      Y: () => Yk,
      Z: () => Uk,
      _: () => dk,
      bb: () => Vk,
      e: () => Jk,
      g: () => xk,
      i: () => Pk,
      m: () => Kk,
      q: () => yk,
      u: () => Qk,
      y: () => lk
    });
    const Xk = ["forest", "desert", "water", "night", "cave"];
    const Sk = {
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
      Tk = ["popular", "updated", "newest"],
      wk = 3,
      ik = 32,
      Gk = 300;

    function Vk(kk, ek) {
      return kk.slice(0, ek).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Yk = 64,
      dk = 512,
      uk = 18e5;

    function Kk(kk) {
      const ek = kk,
        Ck = null === ek || void 0 === ek ? void 0 : ek.files;
      return "number" === typeof(null === ek || void 0 === ek ? void 0 : ek.apiVersion) && "string" === typeof ek.name && (null === ek.author || "string" === typeof ek.author) && (void 0 === ek.keepCircleShadows || "boolean" === typeof ek.keepCircleShadows) && "object" === typeof Ck && null !== Ck && Object.values(Ck).every((kk => "string" === typeof kk))
    }

    function Qk(kk, ek) {
      return {
        apiVersion: ek.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === ek.keepCircleShadows
      }
    }
    const Jk = "Bloxdhub",
      Pk = "https://bloxdhub.com/shaders";

    function xk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const ck = "Screenshot generation failed.",
      Ak = "Its screenshots couldn't be generated:";

    function yk(kk) {
      var ek;
      return kk === ck || null !== (ek = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ak)) && void 0 !== ek && ek
    }

    function Uk(kk, ek) {
      return `shaderPacks/${kk}/${ek}.json`
    }

    function Rk(kk, ek, Ck, Xk) {
      return null === ek.renderId ? lk(kk, ek.baselineVersion, Ck, Xk) : `${kk}/${function(kk,ek,Ck,Xk){return`shaderPacks/${kk}/${ek}/${Ck}-${Xk}.webp`}(ek.packId,ek.renderId,Ck,Xk)}`
    }

    function lk(kk, ek, Ck, Xk) {
      return `${kk}/${function(kk,ek,Ck){return`shaderPacks/baseline/${kk}/${ek}-${Ck}.webp`}(ek,Ck,Xk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);