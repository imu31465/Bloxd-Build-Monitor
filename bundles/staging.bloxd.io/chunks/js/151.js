export const id = 151;
export const ids = [151];
export const modules = {
  43875: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      ShaderPackCategory: () => te
    });
    var Be = Pe(59),
      fe = Pe(1702),
      Ee = Pe(1355),
      Ne = Pe(105),
      Qe = Pe(7827),
      Fe = Pe(333),
      ge = Pe(7861),
      Ue = Pe(7854),
      Ke = Pe(4074),
      ke = Pe(35887),
      ie = Pe(4079),
      de = Pe(7763),
      me = Pe(6159),
      Oe = Pe(4410),
      Re = Pe(6197),
      ue = Pe(4057);
    const Ze = ["none", ...ke.SHADER_PACK_PRESETS, "custom"];

    function Se(ee) {
      return null === ee ? "none" : (0, ke.isShaderPackPreset)(ee.preset) ? ee.preset : "custom"
    }

    function re(ee, Me) {
      return ee ? "checking" : !1 === Me ? "noWebGpu" : "unchecked"
    }

    function Ie(ee, Me) {
      const Pe = (0, ge.storedPackOutcome)(ee, Me);
      return "none" !== Pe.kind || "noCompiler" === Pe.reason
    }
    var De = Pe(1456);
    const be = {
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

    function ve(ee) {
      let {
        value: Me,
        onChange: Pe,
        busy: Be,
        presetsDisabled: fe,
        ownPackName: Ee,
        t: Ne
      } = ee;
      const Qe = Ze.map((ee => {
        const Me = be[ee];
        return {
          value: ee,
          label: (0, De.jsxs)(De.Fragment, {
            children: [(0, De.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Ne(Me.title)
            }), (0, De.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ee && null !== Ee ? (0, Re.d)(Ne, "shaderPack:customSubtitlePack", {
                name: Ee
              }) : Ne(Me.subtitle)
            })]
          }),
          disabled: Be || (0, ke.isShaderPackPreset)(ee) && fe
        }
      }));
      return (0, De.jsx)(Oe.d, {
        className: "ShaderPackChoices",
        options: Qe,
        value: Me,
        onChange: Pe,
        ariaLabel: Ne("settingsMenu:shaderPack")
      })
    }
    var ne = Pe(7812),
      Ae = Pe(1780),
      ae = Pe(1769),
      oe = Pe(24),
      we = Pe(1901),
      Je = Pe(121);

    function Xe() {
      const {
        gameState: ee
      } = (0, oe.o)(["gameState"]);
      return "landingPage" !== ee && "studio" !== ee
    }

    function le() {
      const {
        pathname: ee,
        search: Me
      } = (0, Ae.r)();
      return () => {
        (0, de.G)(`${ee}${Me}`), (0, we.g)()
      }
    }

    function Ge(ee) {
      let {
        to: Me,
        className: Pe,
        children: Be
      } = ee;
      const fe = Xe(),
        Ee = le();
      return (0, De.jsx)(ae.LinkPreserveSearch, {
        to: Me,
        className: Pe,
        target: fe ? "_blank" : void 0,
        onClick: () => {
          fe || Ee()
        },
        children: Be
      })
    }
    var Ve = Pe(1251),
      ye = Pe.n(Ve),
      Le = Pe(4060),
      Ce = Pe(1585),
      We = Pe(7807);
    const Ye = {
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
      Te = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function xe(ee, Me) {
      const Pe = void 0 !== Me.preset ? Te[ee] : void 0;
      return void 0 !== Pe ? Pe : "failedRecheck" === ee && Me.listing ? "shaderPack:statusFailedRecheckListed" : Ye[ee]
    }

    function He(ee) {
      let {
        stored: Me,
        checking: Pe,
        webGpuUsable: Be,
        changePending: fe,
        compiler: Ee,
        t: Ne
      } = ee;
      const Qe = function(ee, Me, Pe, Be, fe) {
          const Ee = (0, ge.storedPackOutcome)(ee, fe);
          return "none" === Ee.kind ? "noCompiler" === Ee.reason ? Me ? "checking" : "noCompiler" : "presetOff" === Ee.reason ? (0, ge.shaderPackNeedsCheck)(ee, fe) ? re(Me, Pe) : "failedRecheck" : "otherApiVersion" === Ee.reason ? "wrongApiVersion" : "failed" : (0, ue.e)() ? "harnessBuild" : "blocked" === Ee.kind ? (0, ge.shaderPackNeedsCheck)(ee, fe) ? re(Me, Pe) : "failedRecheck" : !1 === Pe ? "offNoWebGpu" : Be ? "readyAfterReload" : "ready"
        }(Me, Pe, Be, fe, Ee),
        Fe = "failed" === Qe || "failedRecheck" === Qe,
        Ue = Fe || "wrongApiVersion" === Qe || "noCompiler" === Qe,
        Ke = "ready" === Qe || "readyAfterReload" === Qe ? Me.validation.offInStrict : [];
      return (0, De.jsxs)(De.Fragment, {
        children: [(0, De.jsxs)("div", {
          className: ye()("ShaderPackStatus", {
            Ready: "ready" === Qe,
            Failed: Ue
          }),
          children: ["ready" === Qe && (0, De.jsx)(Ce.c, {
            name: "circle-check"
          }), Ue && (0, De.jsx)(Ce.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Qe ? (0, ue.d)() : Ne(xe(Qe, Me), {
            packVersion: String(Me.manifest.apiVersion),
            version: String(Le.b)
          })]
        }), Fe && (0, De.jsx)(We.d, {
          diagnostics: Me.validation.errors,
          more: Me.validation.moreErrors,
          t: Ne
        }), Ke.length > 0 && (0, De.jsxs)(De.Fragment, {
          children: [(0, De.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, De.jsx)(Ce.c, {
              name: "triangle-exclamation"
            }), Ne("shaderPack:offInStrict")]
          }), (0, De.jsx)(We.d, {
            diagnostics: Ke,
            t: Ne
          })]
        })]
      })
    }
    var qe = Pe(1729),
      ze = Pe(794),
      pe = Pe(803);

    function ce(ee) {
      let {
        onResume: Me,
        t: Pe
      } = ee;
      return (0, De.jsxs)("div", {
        className: "ShaderPackPaused",
        children: [(0, De.jsx)("div", {
          className: "ShaderPackStatus",
          children: Pe("shaderPack:pausedOnIos")
        }), (0, De.jsx)(fe.o, {
          onClick: Me,
          children: Pe("shaderPack:turnBackOn")
        })]
      })
    }

    function je(ee) {
      let {
        pack: Me,
        keptAside: Pe,
        removeDisabled: Be,
        sL: Ee,
        onResume: Ne,
        t: Qe,
        ...Fe
      } = ee;
      const {
        name: ge,
        author: Ue,
        description: Ke
      } = Me.manifest;
      return (0, De.jsxs)("div", {
        className: ye()("SettingBox ShaderPackSummary", {
          KeptAside: Pe
        }),
        children: [(0, De.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, De.jsxs)("div", {
            children: [(0, De.jsx)("div", {
              className: "ShaderPackName",
              children: ge
            }), Ue && (0, De.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Re.d)(Qe, "shaderPack:byAuthor", {
                author: Ue
              })
            }), Ke && (0, De.jsx)("div", {
              className: "ShaderPackDescription",
              children: Ke
            }), Me.listing && (0, De.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, De.jsx)(Ge, {
                to: (0, de.X)(Me.listing.packId),
                className: "ShaderPackListingLink",
                children: Qe("shaderPackListing:openPackPage")
              })
            })]
          }), (0, De.jsx)(fe.O, {
            disabled: Be,
            onClick: Ee,
            children: Qe("shaderPack:removePack")
          })]
        }), !Pe && void 0 !== Ne && (0, De.jsx)(ce, {
          onResume: Ne,
          t: Qe
        }), !Pe && void 0 === Ne && (0, De.jsx)(He, {
          stored: Me,
          t: Qe,
          ...Fe
        })]
      })
    }
    const se = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function he(ee) {
      return null !== ee && void 0 === ee.preset ? ee : null
    }

    function te(ee) {
      var Me;
      let {
        setApplySettingsCallback: Pe
      } = ee;
      const {
        t: Oe
      } = (0, Ee.A)(), Re = function() {
        const ee = Xe(),
          Me = le(),
          Pe = (0, ae.useNavigatePreserveSearch)();
        return Be => {
          ee ? window.open(Je.currentUrl.mergeSearchParamsInto(Be), "_blank", "noopener") : (Me(), Pe(Be))
        }
      }(), [ue, Ze] = (0, Be.useState)(null), [re, be] = (0, Be.useState)(null), [Ae, oe] = (0, Be.useState)(null), [we, Ve] = (0, Be.useState)(null), [ye] = (0, Be.useState)(Fe.k), [Le, Ce] = (0, Be.useState)(!0), [We, Ye] = (0, Be.useState)(!1), [Te, xe] = (0, Be.useState)(pe.g), [te, eM] = (0, Be.useState)(null), {
        loading: MM,
        error: PM,
        setError: BM,
        onFiles: fM
      } = (0, ne.f)((async ee => {
        const Me = await (0, Qe.loadPageShaderPackCompiler)();
        if (!Me) return void BM(Oe("shaderPack:compilerUnavailable"));
        oe(Me);
        const Pe = (0, ge.toStoredShaderPack)(ee, await (0, Ue.e)(Me, ee.files));
        (0, ie.noteShaderPackChosen)(), await (0, ge.saveShaderPack)(Pe, Me) ? (be(null), Ze(Pe), xe(!1), EM(Te ? null : ue, Pe, Me)) : BM(Oe("shaderPack:saveFailed"))
      }));

      function EM(ee, Me, Be) {
        (function(ee, Me, Pe, Be) {
          return Pe || Ie(ee, Be) || Ie(Me, Be)
        })(ee, Me, (0, ge.isShaderPackChangePending)(), Be) && ((0, ge.markShaderPackChangePending)(), Pe((() => me.k)))
      }

      function NM() {
        (0, qe.reportAnalyticsClick)({
          id: "settings.shader_pack_resume",
          value: (0, ze.b)()
        }), (0, pe.m)(), xe(!1), (0, ge.markShaderPackChangePending)(), Pe((() => me.k))
      }
      async function QM(ee, Me) {
        Ce(!0), eM(ee), BM(null), (0, ie.noteShaderPackChosen)();
        try {
          await Me()
        } catch (Pe) {
          console.error("Failed to change the shader pack", Pe), BM(Oe("shaderPack:unexpectedError"))
        } finally {
          Ce(!1), eM(null)
        }
      }(0, Be.useEffect)((() => {
        let ee = !1;
        return async function() {
          const Me = (0, Ne.hasUsableWebGpuAdapter)(),
            [Pe, Be] = await Promise.all([(0, Ke.g)(), (0, ge.loadOwnShaderPack)()]);
          if (ee) return;
          Ze(Pe), be(Be), Ye(!0), Ce(!1);
          const fe = null !== Pe ? (0, Qe.loadPageShaderPackCompiler)() : null,
            Ee = await Me;
          if (ee) return;
          Ve(Ee);
          const Fe = await fe;
          if (ee) return;
          if (oe(Fe), null === Pe || null === Fe) return;
          const ie = await (0, ke.withCurrentPreset)(Pe, Fe),
            de = Ee && (0, ge.shaderPackNeedsCheck)(ie, Fe) ? await (0, Ue.c)(ie, Fe) : ie;
          ee || de === Pe || Ze((ee => ee === Pe ? de : ee))
        }().catch((Me => {
          console.error("Failed to load the stored shader pack", Me), ee || BM(Oe("shaderPack:unexpectedError"))
        })).finally((() => {
          ee || (Ce(!1), Ye(!1))
        })), () => {
          ee = !0
        }
      }), []);
      const FM = null !== te && void 0 !== te ? te : Le ? null : Se(ue),
        gM = he(ue),
        UM = null !== gM && void 0 !== gM ? gM : re,
        KM = {
          checking: We,
          webGpuUsable: we,
          changePending: (0, ge.isShaderPackChangePending)() || (0, pe.c)(),
          compiler: Ae,
          t: Oe
        };
      return (0, De.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, De.jsx)("div", {
          className: "ShaderPackIntro",
          children: Oe("shaderPack:intro")
        }), (0, De.jsx)(ve, {
          value: FM,
          onChange: function(ee) {
            const Me = Se(ue);
            ee !== Me && ("custom" === ee && null === re || (0, qe.reportAnalyticsClick)({
              id: se[ee],
              value: Me
            }), "custom" !== ee ? function(ee) {
              QM(ee, (async () => {
                let Me = Ae,
                  Pe = null;
                if ("none" !== ee) {
                  if (Me = await (0, Qe.loadPageShaderPackCompiler)(), !Me) return void BM(Oe("shaderPack:compilerUnavailable"));
                  oe(Me);
                  const Be = await (0, ke.loadShaderPackPreset)(ee);
                  Pe = (0, ke.toStoredPreset)(Be, await (0, Ue.e)(Me, Be.files), ee)
                }
                if (!await (0, ge.switchShaderPack)(Pe, Me)) return void BM(Oe("shaderPack:saveFailed"));
                const Be = he(ue);
                null !== Be && be(Be), Ze(Pe), null !== Pe && xe(!1), EM(Te ? null : ue, Pe, Me)
              }))
            }(ee) : null !== re ? QM("custom", (async () => {
              const ee = null !== Ae && void 0 !== Ae ? Ae : await (0, Qe.loadPageShaderPackCompiler)();
              oe(ee);
              const Me = await (0, ge.restoreOwnShaderPack)(ee);
              if (null !== Me) {
                if (be(null), Ze(Me), xe(!1), EM(Te ? null : ue, Me, ee), we && null !== ee && (0, ge.shaderPackNeedsCheck)(Me, ee)) {
                  Ye(!0);
                  try {
                    const Pe = await (0, Ue.c)(Me, ee);
                    Ze((ee => ee === Me ? Pe : ee))
                  } finally {
                    Ye(!1)
                  }
                }
              } else BM(Oe("shaderPack:saveFailed"))
            })) : Re(de.U))
          },
          busy: Le || MM,
          presetsDisabled: We || !0 !== we,
          ownPackName: null !== (Me = null === UM || void 0 === UM ? void 0 : UM.manifest.name) && void 0 !== Me ? Me : null,
          t: Oe
        }), !1 === we && (0, De.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Oe(ye ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== PM && (0, De.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Oe("general:error"), ": ", PM]
        }), (0, ke.isShaderPackPreset)(FM) && (0, De.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: Te && null === te ? (0, De.jsx)(ce, {
            onResume: NM,
            t: Oe
          }) : (null === ue || void 0 === ue ? void 0 : ue.preset) === FM && null === te ? (0, De.jsx)(He, {
            stored: ue,
            ...KM
          }) : (0, De.jsx)("div", {
            className: "ShaderPackStatus",
            children: Oe("shaderPack:statusChecking")
          })
        }), (0, De.jsx)(Ge, {
          to: de.U,
          className: "ShaderPackBrowseLink",
          children: (0, De.jsx)(fe.o, {
            className: "ShaderPackBrowseButton",
            children: Oe("shaderPackListing:browse")
          })
        }), UM && (0, De.jsx)(je, {
          pack: UM,
          keptAside: null === gM,
          removeDisabled: Le || MM,
          sL: function() {
            return QM(null, (async () => {
              if (null === he(ue)) return await (0, ge.forgetOwnShaderPack)(), void be(null);
              await (0, ge.removeShaderPack)(), Ze(null), EM(Te ? null : ue, null, Ae)
            }))
          },
          onResume: Te ? NM : void 0,
          ...KM
        }), (0, De.jsx)(ne.c, {
          busy: Le || MM || We,
          disabled: Le || MM || We || !0 !== we,
          onFiles: fM
        })]
      })
    }
  },
  7763: (ee, Me, Pe) => {
    Pe.d(Me, {
      C: () => Ae,
      G: () => Ue,
      K: () => oe,
      L: () => me,
      M: () => Le,
      Q: () => Ve,
      U: () => Ne,
      V: () => ye,
      X: () => Fe,
      Z: () => Qe,
      ab: () => le,
      d: () => ue,
      eb: () => Ge,
      gb: () => Ze,
      h: () => ve,
      ib: () => ae,
      k: () => Oe,
      m: () => ke,
      n: () => Ke,
      o: () => we,
      r: () => ie,
      t: () => Je,
      u: () => Ce,
      w: () => de,
      y: () => Re
    });
    var Be = Pe(7765),
      fe = Pe(177),
      Ee = Pe(5541);
    const Ne = "/shader-packs",
      Qe = `${Ne}/publish`;

    function Fe(ee) {
      return `${Ne}/${encodeURIComponent(ee)}`
    }
    let ge = null;

    function Ue(ee) {
      ge = ee
    }

    function Ke() {
      return ge
    }

    function ke() {
      ge = null
    }

    function ie(ee) {
      return ee.playerHasRank("developer") || ee.playerHasRank("admin")
    }
    const de = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      me = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Oe(ee, Me) {
      return ee.withFeatures.includes(Me) ? "with" : ee.withoutFeatures.includes(Me) ? "without" : null
    }

    function Re(ee) {
      return null === ee ? "with" : "with" === ee ? "without" : null
    }

    function ue(ee) {
      return "with" === ee ? "only" : null === ee ? "include" : void 0
    }

    function Ze(ee, Me) {
      const Pe = Oe(ee, Me),
        Be = ee => ee.filter((ee => ee !== Me));
      return {
        withFeatures: null === Pe ? [...ee.withFeatures, Me] : Be(ee.withFeatures),
        withoutFeatures: "with" === Pe ? [...ee.withoutFeatures, Me] : Be(ee.withoutFeatures)
      }
    }
    const Se = "section",
      re = "sort",
      Ie = "filters",
      De = "q",
      be = "banned",
      ve = "popular",
      ne = "strict";

    function Ae(ee) {
      var Me, Pe, fe;
      const Ne = ee.get(Se),
        Qe = (null !== (Me = ee.get(Ie)) && void 0 !== Me ? Me : ne).split(","),
        Fe = ee.get(be);
      return {
        section: "favourites" === Ne || "mine" === Ne ? Ne : "explore",
        sort: null !== (Pe = Be.E.find((Me => Me === ee.get(re)))) && void 0 !== Pe ? Pe : ve,
        withFeatures: de.filter((ee => Qe.includes(ee) && !Qe.includes(`-${ee}`))),
        withoutFeatures: de.filter((ee => Qe.includes(`-${ee}`))),
        searchQuery: (null === (fe = ee.get(De)) || void 0 === fe ? void 0 : fe.slice(0, Be.O)) || null,
        pageNumber: (0, Ee.h)(ee.get(Ee.d)),
        banned: "only" === Fe ? "with" : "include" === Fe ? null : "without"
      }
    }

    function ae(ee, Me) {
      var Pe;
      const Be = Xe(Me);
      (0, Ee.j)(ee, Se, "explore" === Me.section ? null : Me.section), (0, Ee.j)(ee, re, Me.sort === ve ? null : Me.sort), (0, Ee.j)(ee, Ie, Be === ne ? null : Be), (0, Ee.j)(ee, De, Me.searchQuery), (0, Ee.j)(ee, be, null !== (Pe = ue(Me.banned)) && void 0 !== Pe ? Pe : null), (0, Ee.n)(ee, Me.pageNumber)
    }

    function oe(ee) {
      const Me = new URLSearchParams;
      return ae(Me, {
        section: "explore",
        sort: ve,
        withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ne}?${Me.toString()}`
    }

    function we(ee) {
      return Xe(ee) === ne
    }

    function Je(ee) {
      return null !== ee.searchQuery || "with" === ee.banned || Xe(ee) !== ne
    }

    function Xe(ee) {
      return de.flatMap((Me => {
        const Pe = Oe(ee, Me);
        return "with" === Pe ? [Me] : "without" === Pe ? [`-${Me}`] : []
      })).join(",")
    }
    const le = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ge = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ve(ee) {
      return Math.round(100 * Math.max(0, 1 - 1 / ee))
    }

    function ye(ee, Me, Pe, fe) {
      const Ee = [];
      ee.isBanned && Ee.push({
        tone: "warning",
        text: fe("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ne
      } = ee;
      if (null === ee.brokenError || Ne && !Ne.error || Ee.push({
          tone: "warning",
          text: fe("shaderPackListing:ownerBroken"),
          detail: ee.brokenError
        }), null !== Ne && void 0 !== Ne && Ne.error) Ee.push({
        tone: "warning",
        text: fe(Me ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Be.q)(Ne.error) ? null : Ne.error
      });
      else if (Ne) {
        const ee = null === Ne.renderNotBefore ? 0 : Ne.renderNotBefore - Pe,
          Be = String(Math.ceil(ee / 6e4)),
          Qe = fe(Me ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Be
          });
        Ee.push({
          tone: "info",
          text: Qe,
          detail: null
        })
      }
      return ee.listed || Ee.push({
        tone: "info",
        text: fe("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Ee
    }

    function Le(ee) {
      return Math.max(1, Math.round(ee / 1024))
    }

    function Ce(ee, Me, Pe) {
      return ee instanceof fe.e && ee.errorMessageForUser ? ee.errorMessageForUser : Me(Pe)
    }
  },
  35887: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      SHADER_PACK_PRESETS: () => Ee,
      isShaderPackPreset: () => Ne,
      loadShaderPackPreset: () => Qe,
      toStoredPreset: () => Fe,
      withCurrentPreset: () => ge
    });
    var Be = Pe(7821),
      fe = Pe(7861);
    const Ee = ["low", "high", "ultra"];

    function Ne(ee) {
      return Ee.includes(ee)
    }
    async function Qe(ee) {
      const {
        PRESET_SOURCES: Me
      } = await Pe.e(227).then((() => Pe(35891)));
      return (0, Be.g)(Me[ee])
    }

    function Fe(ee, Me, Pe) {
      return {
        ...(0, fe.toStoredShaderPack)(ee, Me),
        preset: Pe
      }
    }
    async function ge(ee, Me) {
      if (!Ne(ee.preset)) return ee;
      let Pe;
      try {
        Pe = Fe(await Qe(ee.preset), null, ee.preset)
      } catch (Be) {
        return console.error(`Failed to load shader pack preset ${ee.preset}`, Be), ee
      }
      return function(ee, Me) {
        const Pe = Object.keys(ee.files);
        return JSON.stringify(ee.manifest) === JSON.stringify(Me.manifest) && Pe.length === Object.keys(Me.files).length && Pe.every((Pe => Object.hasOwn(Me.files, Pe) && ee.files[Pe] === Me.files[Pe]))
      }(ee, Pe) ? ee : await (0, fe.replaceShaderPack)(ee, Pe, Me) ? Pe : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ee)
    }
  },
  7765: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => fe,
      D: () => re,
      E: () => Ee,
      F: () => Qe,
      I: () => Ne,
      K: () => Be,
      M: () => ke,
      O: () => Ue,
      Q: () => Se,
      U: () => Ke,
      Y: () => ge,
      e: () => de,
      h: () => Oe,
      l: () => me,
      n: () => ie,
      q: () => Ze,
      u: () => Ie,
      x: () => Fe
    });
    const Be = ["forest", "desert", "water", "night", "cave"];
    const fe = {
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
      Ee = ["popular", "updated", "newest"],
      Ne = 3,
      Qe = 32,
      Fe = 300;

    function ge(ee, Me) {
      return ee.slice(0, Me).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ue = 64,
      Ke = 512,
      ke = 18e5;

    function ie(ee) {
      const Me = ee,
        Pe = null === Me || void 0 === Me ? void 0 : Me.files;
      return "number" === typeof(null === Me || void 0 === Me ? void 0 : Me.apiVersion) && "string" === typeof Me.name && (null === Me.author || "string" === typeof Me.author) && (void 0 === Me.keepCircleShadows || "boolean" === typeof Me.keepCircleShadows) && "object" === typeof Pe && null !== Pe && Object.values(Pe).every((ee => "string" === typeof ee))
    }
    const de = "Bloxdhub",
      me = "https://bloxdhub.com/shaders";

    function Oe(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const Re = "Screenshot generation failed.",
      ue = "Its screenshots couldn't be generated:";

    function Ze(ee) {
      var Me;
      return ee === Re || null !== (Me = null === ee || void 0 === ee ? void 0 : ee.startsWith(ue)) && void 0 !== Me && Me
    }

    function Se(ee, Me) {
      return `shaderPacks/${ee}/${Me}.json`
    }

    function re(ee, Me, Pe, Be) {
      return null === Me.renderId ? Ie(ee, Me.baselineVersion, Pe, Be) : `${ee}/${function(ee,Me,Pe,Be){return`shaderPacks/${ee}/${Me}/${Pe}-${Be}.webp`}(Me.packId,Me.renderId,Pe,Be)}`
    }

    function Ie(ee, Me, Pe, Be) {
      return `${ee}/${function(ee,Me,Pe){return`shaderPacks/baseline/${ee}/${Me}-${Pe}.webp`}(Me,Pe,Be)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);