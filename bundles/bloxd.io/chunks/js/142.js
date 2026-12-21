export const id = 142;
export const ids = [142];
export const modules = {
  44752: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      ShaderPackCategory: () => yR
    });
    var rk = jk(76),
      Yk = jk(1970),
      Qk = jk(1528),
      wk = jk(117),
      Tk = jk(10111),
      ck = jk(1032),
      yk = jk(5746),
      Uk = jk(10144),
      Ak = jk(10133),
      Ck = jk(5775),
      Ek = jk(10138),
      Gk = jk(5784),
      Lk = jk(5802),
      Dk = jk(7887),
      bk = jk(10150),
      Bk = jk(10170),
      Ik = jk(5055),
      dk = jk(8041),
      lk = jk(5722),
      Sk = jk(5727);
    const qk = ["none", ...Ek.SHADER_PACK_PRESETS, "custom"];

    function nk(kk, Rk) {
      return null === kk && Rk ? "low" : function(kk) {
        return null === kk ? "none" : (0, Ek.isShaderPackPreset)(kk.preset) ? kk.preset : "custom"
      }(kk)
    }

    function Kk(kk, Rk, jk) {
      return "low" === kk && Sk.e && (jk || null !== Rk && (0, Sk.j)(Rk))
    }

    function ak(kk, Rk) {
      return kk ? "checking" : !1 === Rk ? "noWebGpu" : "unchecked"
    }

    function pk(kk, Rk) {
      const jk = (0, Uk.storedPackOutcome)(kk, Rk);
      return "none" !== jk.kind || "noCompiler" === jk.reason || "presetOff" === jk.reason && null !== kk && null !== Rk && (0, Uk.shaderPackNeedsCheck)(kk, Rk)
    }
    var zk = jk(1413);
    const Fk = {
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

    function Hk(kk) {
      let {
        value: Rk,
        onChange: jk,
        busy: rk,
        presetsDisabled: Yk,
        lowOffered: Qk = !1,
        onlyNone: wk,
        ownPackName: Tk,
        t: ck
      } = kk;
      const yk = qk.map((kk => {
        const Rk = Fk[kk];
        return {
          value: kk,
          label: (0, zk.jsxs)(zk.Fragment, {
            children: [(0, zk.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: ck(Rk.title)
            }), (0, zk.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === kk && null !== Tk ? (0, dk.k)(ck, "shaderPack:customSubtitlePack", {
                name: Tk
              }) : ck(Rk.subtitle)
            })]
          }),
          disabled: rk || wk && "none" !== kk || (0, Ek.isShaderPackPreset)(kk) && Yk && !("low" === kk && Qk)
        }
      }));
      return (0, zk.jsx)(Ik.c, {
        className: "ShaderPackChoices",
        options: yk,
        value: Rk,
        onChange: jk,
        ariaLabel: ck("settingsMenu:shaderPack")
      })
    }
    var Zk = jk(10102),
      tk = jk(2044),
      Xk = jk(2034),
      xk = jk(21),
      Jk = jk(2604),
      Nk = jk(2194),
      vk = jk(132),
      fk = jk(39314);

    function ik() {
      const {
        gameState: kk
      } = (0, xk.p)(["gameState"]);
      return "landingPage" === kk || "studio" === kk ? "inPlace" : wk.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Vk() {
      const {
        pathname: kk,
        search: Rk
      } = (0, tk.v)();
      return function() {
        let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${kk}${Rk}`;
        (0, Dk.K)(jk), (0, Nk.k)()
      }
    }

    function sk(kk) {
      const Rk = Vk(),
        jk = (0, Xk.useNavigatePreserveSearch)(),
        Yk = (0, rk.useRef)(!1);
      return rk => {
        if ("newTab" !== kk) return "inPlace" === kk ? (Rk(), void jk(rk)) : void(Yk.current || (Yk.current = !0, async function() {
          const kk = "shaderPackListing:leaveGameToBrowse";
          return Jk.gameBridge.latest("connectedGame").replay ? (0, fk.e)(kk) : (0, fk.h)(kk)
        }().then((kk => {
          kk && (Rk("/"), jk(rk))
        })).finally((() => {
          Yk.current = !1
        }))));
        window.open(vk.currentUrl.mergeSearchParamsInto(rk), "_blank", "noopener")
      }
    }

    function uk(kk) {
      let {
        to: Rk,
        className: jk,
        children: rk
      } = kk;
      const Yk = ik(),
        Qk = Vk(),
        wk = sk(Yk);
      return "leaveGame" === Yk ? (0, zk.jsx)("a", {
        className: jk,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          wk(Rk)
        },
        onKeyDown: kk => {
          "Enter" === kk.key && kk.target === kk.currentTarget && (kk.preventDefault(), wk(Rk))
        },
        children: rk
      }) : (0, zk.jsx)(Xk.LinkPreserveSearch, {
        to: Rk,
        className: jk,
        target: "newTab" === Yk ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Yk && Qk()
        },
        children: rk
      })
    }
    var Pk = jk(1383),
      mk = jk.n(Pk),
      hk = jk(5754),
      gk = jk(1867),
      ek = jk(10093);
    const Wk = {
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
      Ok = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Mk(kk, Rk, jk) {
      const rk = void 0 !== Rk.preset ? Ok[kk] : void 0;
      return void 0 !== rk ? rk : "failed" === kk && jk ? "shaderPack:notThisBrowser" : "failedRecheck" === kk && Rk.listing ? "shaderPack:statusFailedRecheckListed" : Wk[kk]
    }

    function kR(kk) {
      var Rk, jk;
      let {
        stored: rk,
        checking: Yk,
        webGpuUsable: Qk,
        changePending: wk,
        compiler: Tk,
        t: ck
      } = kk;
      const yk = function(kk, Rk, jk, rk, Yk) {
          const Qk = (0, Uk.storedPackOutcome)(kk, Yk);
          return "none" === Qk.kind ? "noCompiler" === Qk.reason ? Rk ? "checking" : "noCompiler" : "presetOff" === Qk.reason ? (0, Uk.shaderPackNeedsCheck)(kk, Yk) ? ak(Rk, jk) : "failedRecheck" : "otherApiVersion" === Qk.reason ? "wrongApiVersion" : "failed" : (0, lk.z)() ? "harnessBuild" : "blocked" === Qk.kind ? (0, Uk.shaderPackNeedsCheck)(kk, Yk) ? ak(Rk, jk) : "failedRecheck" : !1 !== jk || Sk.e && (0, Sk.j)(kk) ? rk ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(rk, Yk, Qk, wk, Tk),
        Ck = "failed" === yk || "failedRecheck" === yk,
        Ek = Ck || "wrongApiVersion" === yk || "noCompiler" === yk,
        Gk = "ready" === yk || "readyAfterReload" === yk,
        Lk = Gk ? rk.validation.offInStrict : [],
        Dk = Ck ? (0, Ak.b)(rk.validation) : null,
        bk = null !== (Rk = null === Dk || void 0 === Dk ? void 0 : Dk.warnings) && void 0 !== Rk ? Rk : Gk && null !== (jk = rk.validation.warnings) && void 0 !== jk ? jk : [];
      return (0, zk.jsxs)(zk.Fragment, {
        children: [(0, zk.jsxs)("div", {
          className: mk()("ShaderPackStatus", {
            Ready: "ready" === yk,
            Failed: Ek
          }),
          children: ["ready" === yk && (0, zk.jsx)(gk.e, {
            name: "circle-check"
          }), Ek && (0, zk.jsx)(gk.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === yk ? (0, lk.f)() : ck(Mk(yk, rk, !0 === (null === Dk || void 0 === Dk ? void 0 : Dk.forWarnings)), {
            packVersion: String(rk.manifest.apiVersion),
            version: String(hk.e)
          })]
        }), Dk && (0, zk.jsx)(ek.e, {
          diagnostics: Dk.errors,
          more: rk.validation.moreErrors,
          t: ck
        }), (0, zk.jsx)(ek.i, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Lk,
          t: ck
        }), (0, zk.jsx)(ek.i, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: bk,
          t: ck
        })]
      })
    }

    function RR(kk) {
      let {
        webGpuUsable: Rk,
        changePending: jk,
        t: rk
      } = kk;
      const Yk = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== kk || Sk.e ? Rk ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(Rk, jk);
      return (0, zk.jsxs)("div", {
        className: mk()("ShaderPackStatus", {
          Ready: "ready" === Yk
        }),
        children: ["ready" === Yk && (0, zk.jsx)(gk.e, {
          name: "circle-check"
        }), rk(Wk[Yk])]
      })
    }
    var jR = jk(1995),
      rR = jk(1096);

    function YR(kk) {
      let {
        pack: Rk,
        keptAside: jk,
        removeDisabled: rk,
        vx: Qk,
        paused: wk,
        t: Tk,
        ...ck
      } = kk;
      const {
        name: yk,
        author: Uk,
        description: Ak
      } = Rk.manifest;
      return (0, zk.jsxs)("div", {
        className: mk()("SettingBox ShaderPackSummary", {
          KeptAside: jk
        }),
        children: [(0, zk.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, zk.jsxs)("div", {
            children: [(0, zk.jsx)("div", {
              className: "ShaderPackName",
              children: yk
            }), Uk && (0, zk.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, dk.k)(Tk, "shaderPack:byAuthor", {
                author: Uk
              })
            }), Ak && (0, zk.jsx)("div", {
              className: "ShaderPackDescription",
              children: Ak
            }), Rk.listing && (0, zk.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, zk.jsx)(uk, {
                to: (0, Dk.$)(Rk.listing.packId),
                className: "ShaderPackListingLink",
                children: Tk("shaderPackListing:openPackPage")
              })
            })]
          }), (0, zk.jsx)(Yk.V, {
            disabled: rk,
            onClick: Qk,
            children: Tk("shaderPack:removePack")
          })]
        }), !jk && !wk && (0, zk.jsx)(kR, {
          stored: Rk,
          t: Tk,
          ...ck
        })]
      })
    }
    var QR = jk(39028);
    const wR = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function TR(kk) {
      const [Rk, jk] = (0, rk.useState)(kk);
      return (0, rk.useEffect)((() => {
        function Rk() {
          jk(kk())
        }
        return Rk(), (0, Lk.subscribeShaderPackPresetV2)(Rk)
      }), [kk]), Rk
    }

    function cR(kk) {
      return null !== kk && void 0 === kk.preset ? kk : null
    }

    function yR(kk) {
      var Rk;
      let {
        setApplySettingsCallback: jk
      } = kk;
      const {
        t: Ik
      } = (0, Qk.D)(), dk = sk(ik()), [lk, Sk] = (0, rk.useState)(null), qk = TR(Lk.shaderPackPresetV2ShowsLow) && null === lk, ak = TR(Lk.shaderPackPresetV2OffersLow), Fk = (0, rk.useRef)(!1);
      (0, rk.useEffect)((() => {
        qk && (Fk.current = !0)
      }), [qk]);
      const [tk, Xk] = (0, rk.useState)(null), [xk, Jk] = (0, rk.useState)(null), [Nk, vk] = (0, rk.useState)(null), [fk] = (0, rk.useState)(ck.m), [Vk, Pk] = (0, rk.useState)(!1), [mk, hk] = (0, rk.useState)(!0), [gk, ek] = (0, rk.useState)(!1), Wk = (0, rR.b)(), [Ok, Mk] = (0, rk.useState)(null), {
        loading: yR,
        error: UR,
        setError: AR,
        onFiles: CR
      } = (0, Zk.h)((async kk => {
        const Rk = await (0, Tk.loadPageShaderPackCompiler)();
        if (!Rk) return void AR(Ik("shaderPack:compilerUnavailable"));
        Jk(Rk);
        const jk = (0, Uk.toStoredShaderPack)(kk, await (0, Ak.j)(Rk, kk.files));
        await (0, Uk.saveShaderPack)(jk, Rk) ? (Xk(null), Sk(jk), ER(lk, jk, Rk)) : AR(Ik("shaderPack:saveFailed"))
      }));

      function ER(kk, Rk, rk) {
        (0, Lk.noteShaderPackPresetV2Changed)(),
        function(kk, Rk, jk, rk) {
          return jk || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || pk(kk, rk) || pk(Rk, rk)
        }(kk, Rk, (0, yk.c)(), rk, Fk.current) && ((0, yk.e)(), jk(Bk.k))
      }
      async function GR(kk, Rk) {
        hk(!0), Mk(kk), AR(null);
        try {
          await Rk()
        } catch (jk) {
          console.error("Failed to change the shader pack", jk), AR(Ik("shaderPack:unexpectedError"))
        } finally {
          hk(!1), Mk(null)
        }
      }(0, rk.useEffect)((() => {
        let kk = !1;
        return async function() {
          const Rk = (0, wk.hasUsableWebGpuAdapter)(),
            [jk, rk] = await Promise.all([(0, Ck.h)(), (0, Uk.loadOwnShaderPack)()]);
          if (kk) return;
          Sk(jk), Xk(rk), ek(!0), hk(!1);
          const Yk = null !== jk ? (0, Tk.loadPageShaderPackCompiler)() : null,
            Qk = await Rk;
          if (kk) return;
          vk(Qk), Qk || (0, QR.f)().then((Rk => {
            kk || Pk(Rk)
          }));
          const ck = await Yk;
          if (kk) return;
          if (Jk(ck), null === jk || null === ck) return;
          const yk = await (0, Ek.withCurrentPreset)(jk, ck),
            Gk = Qk && !(0, rR.b)() && (0, Uk.shaderPackNeedsCheck)(yk, ck) ? await (0, Ak.f)(yk, ck) : yk;
          kk || Gk === jk || Sk((kk => kk === jk ? Gk : kk))
        }().catch((Rk => {
          console.error("Failed to load the stored shader pack", Rk), kk || AR(Ik("shaderPack:unexpectedError"))
        })).finally((() => {
          kk || (hk(!1), ek(!1))
        })), () => {
          kk = !0
        }
      }), []);
      const LR = null !== Ok && void 0 !== Ok ? Ok : mk ? null : nk(lk, qk),
        DR = cR(lk),
        bR = null !== DR && void 0 !== DR ? DR : tk,
        BR = {
          checking: gk,
          webGpuUsable: Nk,
          changePending: (0, yk.c)(),
          compiler: xk,
          t: Ik
        };
      return (0, zk.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, zk.jsx)("div", {
          className: "ShaderPackIntro",
          children: Ik("shaderPack:intro")
        }), (0, zk.jsx)(Hk, {
          value: LR,
          onChange: function(kk) {
            const Rk = nk(lk, qk);
            kk !== Rk && ("custom" === kk && null === tk || (0, jR.reportAnalyticsClick)({
              id: wR[kk],
              value: Rk
            }), "custom" !== kk ? function(kk) {
              if ("low" === kk && ak) return GR("low", (async () => {
                if (!await (0, Uk.switchShaderPack)(null, xk)) return void AR(Ik("shaderPack:saveFailed"));
                (0, Lk.noteShaderPackPresetV2BackToArm)();
                const kk = cR(lk);
                null !== kk && Xk(kk), Sk(null), (0, yk.e)(), jk(Bk.k)
              }));
              GR(kk, (async () => {
                let Rk = xk,
                  jk = null;
                if ("none" !== kk) {
                  if (Rk = await (0, Tk.loadPageShaderPackCompiler)(), !Rk) return void AR(Ik("shaderPack:compilerUnavailable"));
                  Jk(Rk);
                  const rk = await (0, Ek.loadShaderPackPreset)(kk);
                  jk = (0, Ek.toStoredPreset)(rk, await (0, Ak.j)(Rk, rk.files, kk), kk)
                }
                if (!await (0, Uk.switchShaderPack)(jk, Rk)) return void AR(Ik("shaderPack:saveFailed"));
                "low" === kk && (0, Gk.noteLowPresetChosen)();
                const rk = cR(lk);
                null !== rk && Xk(rk), Sk(jk), ER(Wk ? null : lk, jk, Rk)
              }))
            }(kk) : null !== tk ? GR("custom", (async () => {
              const kk = null !== xk && void 0 !== xk ? xk : await (0, Tk.loadPageShaderPackCompiler)();
              Jk(kk);
              const Rk = await (0, Uk.restoreOwnShaderPack)(kk);
              if (null !== Rk) {
                if (Xk(null), Sk(Rk), ER(lk, Rk, kk), Nk && null !== kk && (0, Uk.shaderPackNeedsCheck)(Rk, kk)) {
                  ek(!0);
                  try {
                    const jk = await (0, Ak.f)(Rk, kk);
                    Sk((kk => kk === Rk ? jk : kk))
                  } finally {
                    ek(!1)
                  }
                }
              } else AR(Ik("shaderPack:saveFailed"))
            })) : dk(Dk.X))
          },
          busy: mk || yR,
          presetsDisabled: gk || !0 !== Nk,
          lowOffered: ak,
          onlyNone: Wk,
          ownPackName: null !== (Rk = null === bR || void 0 === bR ? void 0 : bR.manifest.name) && void 0 !== Rk ? Rk : null,
          t: Ik
        }), Wk ? (0, zk.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ik(null !== lk ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Nk && !Kk(LR, lk, ak) && (0, zk.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ik(fk ? "shaderPack:needsWebGpuDisabledUntilRestart" : Vk ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== UR && (0, zk.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Ik("general:error"), ": ", UR]
        }), (0, Ek.isShaderPackPreset)(LR) && !Wk && (0, zk.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === lk || void 0 === lk ? void 0 : lk.preset) === LR && null === Ok ? (0, zk.jsx)(kR, {
            stored: lk,
            ...BR
          }) : qk && null === Ok ? (0, zk.jsx)(RR, {
            webGpuUsable: Nk,
            changePending: (0, yk.c)(),
            t: Ik
          }) : (0, zk.jsx)("div", {
            className: "ShaderPackStatus",
            children: Ik("shaderPack:statusChecking")
          })
        }), (0, zk.jsx)(uk, {
          to: Dk.X,
          className: "ShaderPackBrowseLink",
          children: (0, zk.jsx)(Yk.j, {
            className: "ShaderPackBrowseButton",
            children: Ik("shaderPackListing:browse")
          })
        }), bR && (0, zk.jsx)(YR, {
          pack: bR,
          keptAside: null === DR,
          removeDisabled: mk || yR,
          vx: function() {
            return GR(null, (async () => {
              if (null === cR(lk)) return await (0, Uk.forgetOwnShaderPack)(), void Xk(null);
              await (0, Uk.removeShaderPack)(), Sk(null), ER(Wk ? null : lk, null, xk)
            }))
          },
          paused: Wk,
          ...BR
        }), (0, zk.jsx)(Zk.e, {
          busy: mk || yR || gk,
          disabled: mk || yR || gk || !0 !== Nk || Wk,
          onFiles: CR,
          footer: wk.featureFlags.isOwnTopLevelSite && (0, zk.jsx)(bk.d, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10093: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => ck
    });
    var rk = jk(1867),
      Yk = jk(8041),
      Qk = jk(1413);
    const wk = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Tk(kk) {
      let {
        diagnostics: Rk,
        more: jk = 0,
        t: rk
      } = kk;
      return (0, Qk.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Rk.map(((kk, Rk) => {
          const jk = (0, Yk.h)(kk),
            Tk = function(kk, Rk) {
              const jk = (0, Yk.d)(null !== kk && void 0 !== kk ? kk : []);
              if (0 === jk.length) return null;
              return jk.map((kk => kk.map((kk => Rk(wk[kk]))).join(", "))).join("; ")
            }(kk.variants, rk);
          return (0, Qk.jsxs)("li", {
            children: [jk && (0, Qk.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: jk
            }), kk.message, Tk && (0, Qk.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: rk("shaderPack:onlyIn", {
                variants: Tk
              })
            })]
          }, Rk)
        })), jk > 0 && (0, Qk.jsx)("li", {
          children: rk("shaderPack:moreErrors", {
            count: String(jk)
          })
        })]
      })
    }

    function ck(kk) {
      let {
        className: Rk,
        label: jk,
        diagnostics: Yk,
        t: wk
      } = kk;
      return 0 === Yk.length ? null : (0, Qk.jsxs)(Qk.Fragment, {
        children: [(0, Qk.jsxs)("div", {
          className: Rk,
          children: [(0, Qk.jsx)(rk.e, {
            name: "triangle-exclamation"
          }), " ", wk(jk)]
        }), (0, Qk.jsx)(Tk, {
          diagnostics: Yk,
          t: wk
        })]
      })
    }
  },
  10102: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk,
      h: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(7986),
      Tk = jk(1982),
      ck = jk(1867),
      yk = jk(1528),
      Uk = jk(10109),
      Ak = jk(6178),
      Ck = jk(8041),
      Ek = jk(8048),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        busy: Rk,
        disabled: jk,
        onFiles: rk,
        footer: Yk
      } = kk;
      const {
        t: Uk
      } = (0, yk.D)(), {
        getRootProps: Ak,
        getInputProps: Ck,
        isDragActive: Lk,
        open: Dk
      } = (0, wk.e)({
        onDrop: rk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: jk
      });
      return (0, Gk.jsxs)("div", {
        ...Ak({
          className: Qk()("ShaderPackDropZone", {
            ActiveDrag: Lk,
            Disabled: jk
          })
        }),
        children: [(0, Gk.jsx)("input", {
          ...Ck({
            webkitdirectory: "true"
          })
        }), (0, Gk.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [Rk && (0, Gk.jsx)(Tk.c, {}), !Rk && (0, Gk.jsxs)(Gk.Fragment, {
            children: [(0, Gk.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Gk.jsx)(ck.e, {
                name: "up-from-bracket"
              })
            }), (0, Gk.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Uk((0, Ek.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Gk.jsx)(Ek.c, {
              disabled: jk,
              openFolderPicker: Dk,
              onFiles: rk
            })]
          })]
        }), Yk && (0, Gk.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: kk => {
            kk.preventDefault()
          },
          children: Yk
        })]
      })
    }

    function Dk(kk) {
      const {
        t: Rk
      } = (0, yk.D)(), [jk, Yk] = (0, rk.useState)(!1), [Qk, wk] = (0, rk.useState)(null), Tk = (0, rk.useRef)(!1);
      return {
        loading: jk,
        error: Qk,
        setError: wk,
        onFiles: async function(jk) {
          if (!Tk.current) {
            Tk.current = !0, Yk(!0), wk(null);
            try {
              await kk(await (0, Uk.c)(jk))
            } catch (rk) {
              rk instanceof Ak.b ? wk((0, Ck.k)(Rk, rk.translationKey, rk.params)) : (console.error("Failed to load the shader pack", rk), wk(Rk("shaderPack:unexpectedError")))
            } finally {
              Tk.current = !1, Yk(!1)
            }
          }
        }
      }
    }
  },
  10150: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck
    });
    var rk = jk(76),
      Yk = jk(7891),
      Qk = jk(1528),
      wk = jk(7887),
      Tk = jk(1413);
    const ck = "\ue000",
      yk = "\ue001",
      Uk = new RegExp(`([${ck}${yk}])`);

    function Ak(kk) {
      let {
        href: Rk,
        text: jk
      } = kk;
      return (0, Tk.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: Rk,
        target: "_blank",
        rel: "noopener noreferrer",
        children: jk
      })
    }

    function Ck(kk) {
      let {
        className: Rk
      } = kk;
      const {
        t: jk
      } = (0, Qk.D)(), Ck = jk("shaderPackListing:bloxdhubHelp", {
        site: ck,
        docs: yk
      }).split(Uk);
      return (0, Tk.jsx)("p", {
        className: Rk,
        children: Ck.map(((kk, Rk) => kk === ck ? (0, Tk.jsx)(Ak, {
          href: Yk.i,
          text: Yk.c
        }, Rk) : kk === yk ? (0, Tk.jsx)(Ak, {
          href: wk.e,
          text: jk("shaderPackListing:docsLinkText")
        }, Rk) : (0, Tk.jsx)(rk.Fragment, {
          children: kk
        }, Rk)))
      })
    }
  },
  7887: (kk, Rk, jk) => {
    jk.d(Rk, {
      $: () => yk,
      A: () => Gk,
      C: () => tk,
      D: () => ik,
      E: () => Lk,
      F: () => Bk,
      H: () => zk,
      K: () => Ak,
      N: () => Hk,
      R: () => Dk,
      U: () => fk,
      W: () => Nk,
      X: () => wk,
      _: () => vk,
      ab: () => Tk,
      cb: () => xk,
      e: () => ck,
      eb: () => Jk,
      fb: () => dk,
      g: () => Ik,
      jb: () => Fk,
      k: () => ak,
      m: () => bk,
      q: () => Ek,
      t: () => Ck,
      x: () => Zk
    });
    var rk = jk(7891),
      Yk = jk(761),
      Qk = jk(7029);
    const wk = "/shader-packs",
      Tk = `${wk}/publish`,
      ck = "/docs/shaders";

    function yk(kk) {
      return `${wk}/${encodeURIComponent(kk)}`
    }
    let Uk = null;

    function Ak(kk) {
      Uk = kk
    }

    function Ck() {
      return Uk
    }

    function Ek() {
      Uk = null
    }

    function Gk(kk) {
      return kk.playerHasRank("developer") || kk.playerHasRank("admin")
    }
    const Lk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Dk = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function bk(kk, Rk) {
      return kk.withFeatures.includes(Rk) ? "with" : kk.withoutFeatures.includes(Rk) ? "without" : null
    }

    function Bk(kk) {
      return null === kk ? "with" : "with" === kk ? "without" : null
    }

    function Ik(kk) {
      return "with" === kk ? "only" : null === kk ? "include" : void 0
    }

    function dk(kk, Rk) {
      const jk = bk(kk, Rk),
        rk = kk => kk.filter((kk => kk !== Rk));
      return {
        withFeatures: null === jk ? [...kk.withFeatures, Rk] : rk(kk.withFeatures),
        withoutFeatures: "with" === jk ? [...kk.withoutFeatures, Rk] : rk(kk.withoutFeatures)
      }
    }
    const lk = "section",
      Sk = "sort",
      qk = "filters",
      nk = "q",
      Kk = "banned",
      ak = "popular",
      pk = "strict";

    function zk(kk) {
      var Rk, jk, Yk;
      const wk = kk.get(lk),
        Tk = (null !== (Rk = kk.get(qk)) && void 0 !== Rk ? Rk : pk).split(","),
        ck = kk.get(Kk);
      return {
        section: "favourites" === wk || "mine" === wk ? wk : "explore",
        sort: null !== (jk = rk.E.find((Rk => Rk === kk.get(Sk)))) && void 0 !== jk ? jk : ak,
        withFeatures: Lk.filter((kk => Tk.includes(kk) && !Tk.includes(`-${kk}`))),
        withoutFeatures: Lk.filter((kk => Tk.includes(`-${kk}`))),
        searchQuery: (null === (Yk = kk.get(nk)) || void 0 === Yk ? void 0 : Yk.slice(0, rk.T)) || null,
        pageNumber: (0, Qk.f)(kk.get(Qk.c)),
        banned: "only" === ck ? "with" : "include" === ck ? null : "without"
      }
    }

    function Fk(kk, Rk) {
      var jk;
      const rk = Xk(Rk);
      (0, Qk.j)(kk, lk, "explore" === Rk.section ? null : Rk.section), (0, Qk.j)(kk, Sk, Rk.sort === ak ? null : Rk.sort), (0, Qk.j)(kk, qk, rk === pk ? null : rk), (0, Qk.j)(kk, nk, Rk.searchQuery), (0, Qk.j)(kk, Kk, null !== (jk = Ik(Rk.banned)) && void 0 !== jk ? jk : null), (0, Qk.l)(kk, Rk.pageNumber)
    }

    function Hk(kk) {
      const Rk = new URLSearchParams;
      return Fk(Rk, {
        section: "explore",
        sort: ak,
        withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${wk}?${Rk.toString()}`
    }

    function Zk(kk) {
      return Xk(kk) === pk
    }

    function tk(kk) {
      return null !== kk.searchQuery || "with" === kk.banned || Xk(kk) !== pk
    }

    function Xk(kk) {
      return Lk.flatMap((Rk => {
        const jk = bk(kk, Rk);
        return "with" === jk ? [Rk] : "without" === jk ? [`-${Rk}`] : []
      })).join(",")
    }
    const xk = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Jk = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Nk(kk) {
      return Math.round(100 * Math.max(0, 1 - 1 / kk))
    }

    function vk(kk, Rk, jk, Yk) {
      const Qk = [];
      kk.isBanned && Qk.push({
        tone: "warning",
        text: Yk("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: wk
      } = kk;
      if (null === kk.brokenError || wk && !wk.error || Qk.push({
          tone: "warning",
          text: Yk("shaderPackListing:ownerBroken"),
          detail: kk.brokenError
        }), null !== wk && void 0 !== wk && wk.error) Qk.push({
        tone: "warning",
        text: Yk(Rk ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, rk.n)(wk.error) ? null : wk.error
      });
      else if (wk) {
        const kk = null === wk.renderNotBefore ? 0 : wk.renderNotBefore - jk,
          rk = String(Math.ceil(kk / 6e4)),
          Tk = Yk(Rk ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: rk
          });
        Qk.push({
          tone: "info",
          text: Tk,
          detail: null
        })
      }
      return kk.listed || Qk.push({
        tone: "info",
        text: Yk("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Qk
    }

    function fk(kk) {
      return Math.max(1, Math.round(kk / 1024))
    }

    function ik(kk, Rk, jk) {
      return kk instanceof Yk.d && kk.errorMessageForUser ? kk.errorMessageForUser : Rk(jk)
    }
  },
  10133: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Uk,
      f: () => Ek,
      j: () => Ak
    });
    var rk = jk(5727),
      Yk = jk(10138),
      Qk = jk(10144),
      wk = jk(5810),
      Tk = jk(798);
    const ck = 100,
      yk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Uk(kk) {
      var Rk;
      const jk = null !== (Rk = kk.warnings) && void 0 !== Rk ? Rk : [],
        rk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && yk.some((Rk => kk.message.includes(Rk))) && jk.some((Rk => Rk.file === kk.file && Rk.line === kk.line))));
      return rk ? {
        forWarnings: rk,
        errors: jk,
        warnings: []
      } : {
        forWarnings: rk,
        errors: kk.errors,
        warnings: jk
      }
    }

    function Ak(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.F)();
      return Ck(kk, kk.lN(Rk, (0, wk.shaderPackTextures)()), jk, rk)
    }
    async function Ck(kk, Rk, jk, Yk) {
      if (Rk.errors.length > 0) return Gk(kk, Rk.errors, Rk);
      const Qk = await
      function(kk) {
        return (0, Tk.d)(kk, "validate the shader pack")
      }(Yk);
      if (!Qk) return null;
      if (void 0 !== jk && (0, rk.r)(jk)) return Gk(kk, [], Rk);
      const wk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (Rk) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Rk), null
        }
      }(Qk);
      if (!wk) return null;
      let ck = !1;
      wk.lost.then((() => {
        ck = !0
      }));
      try {
        const jk = await Promise.all(Rk.validationModules.map((Rk => async function(kk, Rk, jk) {
          Rk.pushErrorScope("validation");
          const rk = Rk.createShaderModule({
              code: jk.code
            }),
            Yk = Rk.popErrorScope(),
            {
              messages: Qk
            } = await rk.getCompilationInfo(),
            wk = Qk.filter((kk => "error" === kk.type)).map((Rk => kk.mapValidationMessage(jk, Rk))),
            Tk = await Yk;
          Tk && 0 === wk.length && wk.push({
            file: null,
            line: 0,
            message: Tk.message,
            variants: [jk.key]
          });
          return wk
        }(kk, wk, Rk))));
        return ck ? null : Gk(kk, kk.qN(jk.flat()), Rk)
      } catch (yk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", yk), null
      } finally {
        wk.destroy()
      }
    }
    async function Ek(kk, Rk) {
      var jk, rk;
      let ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Rk.lN((0, Qk.storedShaderPackFiles)(kk), (0, wk.shaderPackTextures)());
      if (!(0, Qk.shaderPackNeedsCheck)(kk, Rk) || (0, Qk.isOtherApiVersion)(kk) || null !== (jk = kk.validation) && void 0 !== jk && jk.failedInGame) return kk;
      const yk = await Ck(Rk, ck(), (0, Yk.shippedPresetOf)(kk), (0, Tk.F)());
      if (!yk) return kk;
      const Uk = !1 === (null === (rk = kk.validation) || void 0 === rk ? void 0 : rk.ok) && !kk.validation.fromRecheck,
        Ak = {
          ...kk,
          validation: Uk ? yk : {
            ...yk,
            fromRecheck: !0
          }
        };
      return await (0, Qk.replaceShaderPack)(kk, Ak, Rk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ak
    }

    function Gk(kk, Rk, jk) {
      return {
        headerVersion: (0, Qk.pageShaderPackValidationVersion)(kk),
        ok: 0 === Rk.length,
        errors: Rk.slice(0, ck),
        moreErrors: Math.max(0, Rk.length - ck),
        offInStrict: jk.offInStrict,
        warnings: jk.warnings
      }
    }
  },
  7891: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => Sk,
      E: () => Qk,
      F: () => Tk,
      I: () => wk,
      L: () => rk,
      P: () => Ck,
      T: () => Uk,
      X: () => lk,
      Y: () => Ak,
      ab: () => yk,
      c: () => Lk,
      g: () => bk,
      i: () => Dk,
      m: () => Ek,
      n: () => dk,
      q: () => Gk,
      t: () => qk,
      x: () => ck,
      y: () => Yk
    });
    const rk = ["forest", "desert", "water", "night", "cave"];
    const Yk = {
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
      Qk = ["popular", "updated", "newest"],
      wk = 3,
      Tk = 32,
      ck = 300;

    function yk(kk, Rk) {
      return kk.slice(0, Rk).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Uk = 64,
      Ak = 512,
      Ck = 18e5;

    function Ek(kk) {
      const Rk = kk,
        jk = null === Rk || void 0 === Rk ? void 0 : Rk.files;
      return "number" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.apiVersion) && "string" === typeof Rk.name && (null === Rk.author || "string" === typeof Rk.author) && (void 0 === Rk.keepCircleShadows || "boolean" === typeof Rk.keepCircleShadows) && "object" === typeof jk && null !== jk && Object.values(jk).every((kk => "string" === typeof kk))
    }

    function Gk(kk, Rk) {
      return {
        apiVersion: Rk.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === Rk.keepCircleShadows
      }
    }
    const Lk = "Bloxdhub",
      Dk = "https://bloxdhub.com/shaders";

    function bk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const Bk = "Screenshot generation failed.",
      Ik = "Its screenshots couldn't be generated:";

    function dk(kk) {
      var Rk;
      return kk === Bk || null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ik)) && void 0 !== Rk && Rk
    }

    function lk(kk, Rk) {
      return `shaderPacks/${kk}/${Rk}.json`
    }

    function Sk(kk, Rk, jk, rk) {
      return null === Rk.renderId ? qk(kk, Rk.baselineVersion, jk, rk) : `${kk}/${function(kk,Rk,jk,rk){return`shaderPacks/${kk}/${Rk}/${jk}-${rk}.webp`}(Rk.packId,Rk.renderId,jk,rk)}`
    }

    function qk(kk, Rk, jk, rk) {
      return `${kk}/${function(kk,Rk,jk){return`shaderPacks/baseline/${kk}/${Rk}-${jk}.webp`}(Rk,jk,rk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);