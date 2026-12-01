export const id = 151;
export const ids = [151];
export const modules = {
  43665: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      ShaderPackCategory: () => Ur
    });
    var pr = tr(72),
      sr = tr(1678),
      Kr = tr(1317),
      Cr = tr(107),
      br = tr(7898),
      kr = tr(359),
      Sr = tr(7938),
      Rr = tr(7930),
      Nr = tr(4178),
      yr = tr(35730),
      qr = tr(4180),
      Br = tr(7840),
      ar = tr(6259),
      er = tr(4556),
      Zr = tr(6299),
      vr = tr(4161);
    const wr = ["none", ...yr.SHADER_PACK_PRESETS, "custom"];

    function xr(rr) {
      return null === rr ? "none" : (0, yr.isShaderPackPreset)(rr.preset) ? rr.preset : "custom"
    }

    function jr(rr, Lr) {
      return rr ? "checking" : !1 === Lr ? "noWebGpu" : "unchecked"
    }

    function gr(rr, Lr) {
      const tr = (0, Sr.storedPackOutcome)(rr, Lr);
      return "none" !== tr.kind || "noCompiler" === tr.reason
    }
    var cr = tr(1423);
    const lr = {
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

    function fr(rr) {
      let {
        value: Lr,
        onChange: tr,
        busy: pr,
        presetsDisabled: sr,
        ownPackName: Kr,
        t: Cr
      } = rr;
      const br = wr.map((rr => {
        const Lr = lr[rr];
        return {
          value: rr,
          label: (0, cr.jsxs)(cr.Fragment, {
            children: [(0, cr.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Cr(Lr.title)
            }), (0, cr.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === rr && null !== Kr ? (0, Zr.i)(Cr, "shaderPack:customSubtitlePack", {
                name: Kr
              }) : Cr(Lr.subtitle)
            })]
          }),
          disabled: pr || (0, yr.isShaderPackPreset)(rr) && sr
        }
      }));
      return (0, cr.jsx)(er.b, {
        className: "ShaderPackChoices",
        options: br,
        value: Lr,
        onChange: tr,
        ariaLabel: Cr("settingsMenu:shaderPack")
      })
    }
    var ur = tr(7888),
      Hr = tr(1746),
      Er = tr(1735),
      Yr = tr(26),
      Fr = tr(1864),
      ir = tr(120);

    function nr() {
      const {
        gameState: rr
      } = (0, Yr.q)(["gameState"]);
      return "landingPage" !== rr && "studio" !== rr
    }

    function Dr() {
      const {
        pathname: rr,
        search: Lr
      } = (0, Hr.p)();
      return () => {
        (0, Br.F)(`${rr}${Lr}`), (0, Fr.h)()
      }
    }

    function Tr(rr) {
      let {
        to: Lr,
        className: tr,
        children: pr
      } = rr;
      const sr = nr(),
        Kr = Dr();
      return (0, cr.jsx)(Er.LinkPreserveSearch, {
        to: Lr,
        className: tr,
        target: sr ? "_blank" : void 0,
        onClick: () => {
          sr || Kr()
        },
        children: pr
      })
    }
    var Jr = tr(1218),
      Wr = tr.n(Jr),
      Pr = tr(4163),
      or = tr(1554),
      Or = tr(7884);
    const Ar = {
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
      dr = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Ir(rr, Lr) {
      const tr = void 0 !== Lr.preset ? dr[rr] : void 0;
      return void 0 !== tr ? tr : "failedRecheck" === rr && Lr.listing ? "shaderPack:statusFailedRecheckListed" : Ar[rr]
    }

    function Xr(rr) {
      let {
        stored: Lr,
        checking: tr,
        webGpuUsable: pr,
        changePending: sr,
        compiler: Kr,
        t: Cr
      } = rr;
      const br = function(rr, Lr, tr, pr, sr) {
          const Kr = (0, Sr.storedPackOutcome)(rr, sr);
          return "none" === Kr.kind ? "noCompiler" === Kr.reason ? Lr ? "checking" : "noCompiler" : "presetOff" === Kr.reason ? (0, Sr.shaderPackNeedsCheck)(rr, sr) ? jr(Lr, tr) : "failedRecheck" : "otherApiVersion" === Kr.reason ? "wrongApiVersion" : "failed" : (0, vr.g)() ? "harnessBuild" : "blocked" === Kr.kind ? (0, Sr.shaderPackNeedsCheck)(rr, sr) ? jr(Lr, tr) : "failedRecheck" : !1 === tr ? "offNoWebGpu" : pr ? "readyAfterReload" : "ready"
        }(Lr, tr, pr, sr, Kr),
        kr = "failed" === br || "failedRecheck" === br,
        Rr = kr || "wrongApiVersion" === br || "noCompiler" === br,
        Nr = "ready" === br || "readyAfterReload" === br ? Lr.validation.offInStrict : [];
      return (0, cr.jsxs)(cr.Fragment, {
        children: [(0, cr.jsxs)("div", {
          className: Wr()("ShaderPackStatus", {
            Ready: "ready" === br,
            Failed: Rr
          }),
          children: ["ready" === br && (0, cr.jsx)(or.d, {
            name: "circle-check"
          }), Rr && (0, cr.jsx)(or.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === br ? (0, vr.d)() : Cr(Ir(br, Lr), {
            packVersion: String(Lr.manifest.apiVersion),
            version: String(Pr.e)
          })]
        }), kr && (0, cr.jsx)(Or.c, {
          diagnostics: Lr.validation.errors,
          more: Lr.validation.moreErrors,
          t: Cr
        }), Nr.length > 0 && (0, cr.jsxs)(cr.Fragment, {
          children: [(0, cr.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, cr.jsx)(or.d, {
              name: "triangle-exclamation"
            }), Cr("shaderPack:offInStrict")]
          }), (0, cr.jsx)(Or.c, {
            diagnostics: Nr,
            t: Cr
          })]
        })]
      })
    }
    var Mr = tr(1703),
      hr = tr(794),
      mr = tr(806);

    function Gr(rr) {
      let {
        onResume: Lr,
        t: tr
      } = rr;
      return (0, cr.jsxs)("div", {
        className: "ShaderPackPaused",
        children: [(0, cr.jsx)("div", {
          className: "ShaderPackStatus",
          children: tr("shaderPack:pausedOnIos")
        }), (0, cr.jsx)(sr.j, {
          onClick: Lr,
          children: tr("shaderPack:turnBackOn")
        })]
      })
    }

    function Qr(rr) {
      let {
        pack: Lr,
        keptAside: tr,
        removeDisabled: pr,
        FW: Kr,
        onResume: Cr,
        t: br,
        ...kr
      } = rr;
      const {
        name: Sr,
        author: Rr,
        description: Nr
      } = Lr.manifest;
      return (0, cr.jsxs)("div", {
        className: Wr()("SettingBox ShaderPackSummary", {
          KeptAside: tr
        }),
        children: [(0, cr.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, cr.jsxs)("div", {
            children: [(0, cr.jsx)("div", {
              className: "ShaderPackName",
              children: Sr
            }), Rr && (0, cr.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Zr.i)(br, "shaderPack:byAuthor", {
                author: Rr
              })
            }), Nr && (0, cr.jsx)("div", {
              className: "ShaderPackDescription",
              children: Nr
            }), Lr.listing && (0, cr.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, cr.jsx)(Tr, {
                to: (0, Br.Z)(Lr.listing.packId),
                className: "ShaderPackListingLink",
                children: br("shaderPackListing:openPackPage")
              })
            })]
          }), (0, cr.jsx)(sr.G, {
            disabled: pr,
            onClick: Kr,
            children: br("shaderPack:removePack")
          })]
        }), !tr && void 0 !== Cr && (0, cr.jsx)(Gr, {
          onResume: Cr,
          t: br
        }), !tr && void 0 === Cr && (0, cr.jsx)(Xr, {
          stored: Lr,
          t: br,
          ...kr
        })]
      })
    }
    const Vr = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function zr(rr) {
      return null !== rr && void 0 === rr.preset ? rr : null
    }

    function Ur(rr) {
      var Lr;
      let {
        setApplySettingsCallback: tr
      } = rr;
      const {
        t: er
      } = (0, Kr.z)(), Zr = function() {
        const rr = nr(),
          Lr = Dr(),
          tr = (0, Er.useNavigatePreserveSearch)();
        return pr => {
          rr ? window.open(ir.currentUrl.mergeSearchParamsInto(pr), "_blank", "noopener") : (Lr(), tr(pr))
        }
      }(), [vr, wr] = (0, pr.useState)(null), [jr, lr] = (0, pr.useState)(null), [Hr, Yr] = (0, pr.useState)(null), [Fr, Jr] = (0, pr.useState)(null), [Wr] = (0, pr.useState)(kr.m), [Pr, or] = (0, pr.useState)(!0), [Or, Ar] = (0, pr.useState)(!1), [dr, Ir] = (0, pr.useState)(mr.i), [Ur, rL] = (0, pr.useState)(null), {
        loading: LL,
        error: tL,
        setError: pL,
        onFiles: sL
      } = (0, ur.e)((async rr => {
        const Lr = await (0, br.loadPageShaderPackCompiler)();
        if (!Lr) return void pL(er("shaderPack:compilerUnavailable"));
        Yr(Lr);
        const tr = (0, Sr.toStoredShaderPack)(rr, await (0, Rr.f)(Lr, rr.files));
        (0, qr.noteShaderPackChosen)(), await (0, Sr.saveShaderPack)(tr, Lr) ? (lr(null), wr(tr), Ir(!1), KL(dr ? null : vr, tr, Lr)) : pL(er("shaderPack:saveFailed"))
      }));

      function KL(rr, Lr, pr) {
        (function(rr, Lr, tr, pr) {
          return tr || gr(rr, pr) || gr(Lr, pr)
        })(rr, Lr, (0, Sr.isShaderPackChangePending)(), pr) && ((0, Sr.markShaderPackChangePending)(), tr((() => ar.i)))
      }

      function CL() {
        (0, Mr.reportAnalyticsClick)({
          id: "settings.shader_pack_resume",
          value: (0, hr.e)()
        }), (0, mr.q)(), Ir(!1), (0, Sr.markShaderPackChangePending)(), tr((() => ar.i))
      }
      async function bL(rr, Lr) {
        or(!0), rL(rr), pL(null), (0, qr.noteShaderPackChosen)();
        try {
          await Lr()
        } catch (tr) {
          console.error("Failed to change the shader pack", tr), pL(er("shaderPack:unexpectedError"))
        } finally {
          or(!1), rL(null)
        }
      }(0, pr.useEffect)((() => {
        let rr = !1;
        return async function() {
          const Lr = (0, Cr.hasUsableWebGpuAdapter)(),
            [tr, pr] = await Promise.all([(0, Nr.h)(), (0, Sr.loadOwnShaderPack)()]);
          if (rr) return;
          wr(tr), lr(pr), Ar(!0), or(!1);
          const sr = null !== tr ? (0, br.loadPageShaderPackCompiler)() : null,
            Kr = await Lr;
          if (rr) return;
          Jr(Kr);
          const kr = await sr;
          if (rr) return;
          if (Yr(kr), null === tr || null === kr) return;
          const qr = await (0, yr.withCurrentPreset)(tr, kr),
            Br = Kr && (0, Sr.shaderPackNeedsCheck)(qr, kr) ? await (0, Rr.c)(qr, kr) : qr;
          rr || Br === tr || wr((rr => rr === tr ? Br : rr))
        }().catch((Lr => {
          console.error("Failed to load the stored shader pack", Lr), rr || pL(er("shaderPack:unexpectedError"))
        })).finally((() => {
          rr || (or(!1), Ar(!1))
        })), () => {
          rr = !0
        }
      }), []);
      const kL = null !== Ur && void 0 !== Ur ? Ur : Pr ? null : xr(vr),
        SL = zr(vr),
        RL = null !== SL && void 0 !== SL ? SL : jr,
        NL = {
          checking: Or,
          webGpuUsable: Fr,
          changePending: (0, Sr.isShaderPackChangePending)() || (0, mr.c)(),
          compiler: Hr,
          t: er
        };
      return (0, cr.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, cr.jsx)("div", {
          className: "ShaderPackIntro",
          children: er("shaderPack:intro")
        }), (0, cr.jsx)(fr, {
          value: kL,
          onChange: function(rr) {
            const Lr = xr(vr);
            rr !== Lr && ("custom" === rr && null === jr || (0, Mr.reportAnalyticsClick)({
              id: Vr[rr],
              value: Lr
            }), "custom" !== rr ? function(rr) {
              bL(rr, (async () => {
                let Lr = Hr,
                  tr = null;
                if ("none" !== rr) {
                  if (Lr = await (0, br.loadPageShaderPackCompiler)(), !Lr) return void pL(er("shaderPack:compilerUnavailable"));
                  Yr(Lr);
                  const pr = await (0, yr.loadShaderPackPreset)(rr);
                  tr = (0, yr.toStoredPreset)(pr, await (0, Rr.f)(Lr, pr.files), rr)
                }
                if (!await (0, Sr.switchShaderPack)(tr, Lr)) return void pL(er("shaderPack:saveFailed"));
                const pr = zr(vr);
                null !== pr && lr(pr), wr(tr), null !== tr && Ir(!1), KL(dr ? null : vr, tr, Lr)
              }))
            }(rr) : null !== jr ? bL("custom", (async () => {
              const rr = null !== Hr && void 0 !== Hr ? Hr : await (0, br.loadPageShaderPackCompiler)();
              Yr(rr);
              const Lr = await (0, Sr.restoreOwnShaderPack)(rr);
              if (null !== Lr) {
                if (lr(null), wr(Lr), Ir(!1), KL(dr ? null : vr, Lr, rr), Fr && null !== rr && (0, Sr.shaderPackNeedsCheck)(Lr, rr)) {
                  Ar(!0);
                  try {
                    const tr = await (0, Rr.c)(Lr, rr);
                    wr((rr => rr === Lr ? tr : rr))
                  } finally {
                    Ar(!1)
                  }
                }
              } else pL(er("shaderPack:saveFailed"))
            })) : Zr(Br.S))
          },
          busy: Pr || LL,
          presetsDisabled: Or || !0 !== Fr,
          ownPackName: null !== (Lr = null === RL || void 0 === RL ? void 0 : RL.manifest.name) && void 0 !== Lr ? Lr : null,
          t: er
        }), !1 === Fr && (0, cr.jsx)("div", {
          className: "SettingsBoxWarning",
          children: er(Wr ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== tL && (0, cr.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [er("general:error"), ": ", tL]
        }), (0, yr.isShaderPackPreset)(kL) && (0, cr.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: dr && null === Ur ? (0, cr.jsx)(Gr, {
            onResume: CL,
            t: er
          }) : (null === vr || void 0 === vr ? void 0 : vr.preset) === kL && null === Ur ? (0, cr.jsx)(Xr, {
            stored: vr,
            ...NL
          }) : (0, cr.jsx)("div", {
            className: "ShaderPackStatus",
            children: er("shaderPack:statusChecking")
          })
        }), (0, cr.jsx)(Tr, {
          to: Br.S,
          className: "ShaderPackBrowseLink",
          children: (0, cr.jsx)(sr.j, {
            className: "ShaderPackBrowseButton",
            children: er("shaderPackListing:browse")
          })
        }), RL && (0, cr.jsx)(Qr, {
          pack: RL,
          keptAside: null === SL,
          removeDisabled: Pr || LL,
          FW: function() {
            return bL(null, (async () => {
              if (null === zr(vr)) return await (0, Sr.forgetOwnShaderPack)(), void lr(null);
              await (0, Sr.removeShaderPack)(), wr(null), KL(dr ? null : vr, null, Hr)
            }))
          },
          onResume: dr ? CL : void 0,
          ...NL
        }), (0, cr.jsx)(ur.b, {
          busy: Pr || LL || Or,
          disabled: Pr || LL || Or || !0 !== Fr,
          onFiles: sL
        })]
      })
    }
  },
  7840: (rr, Lr, tr) => {
    tr.d(Lr, {
      $: () => Dr,
      A: () => Zr,
      B: () => Hr,
      F: () => Rr,
      G: () => Yr,
      I: () => ar,
      M: () => Pr,
      O: () => Jr,
      S: () => Cr,
      V: () => Wr,
      Z: () => kr,
      _: () => br,
      c: () => vr,
      d: () => fr,
      db: () => Tr,
      g: () => er,
      hb: () => wr,
      i: () => yr,
      j: () => Nr,
      kb: () => Er,
      m: () => Fr,
      p: () => qr,
      r: () => ir,
      v: () => or,
      w: () => Br
    });
    var pr = tr(7848),
      sr = tr(160),
      Kr = tr(5704);
    const Cr = "/shader-packs",
      br = `${Cr}/publish`;

    function kr(rr) {
      return `${Cr}/${encodeURIComponent(rr)}`
    }
    let Sr = null;

    function Rr(rr) {
      Sr = rr
    }

    function Nr() {
      return Sr
    }

    function yr() {
      Sr = null
    }

    function qr(rr) {
      return rr.playerHasRank("developer") || rr.playerHasRank("admin")
    }
    const Br = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ar = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function er(rr, Lr) {
      return rr.withFeatures.includes(Lr) ? "with" : rr.withoutFeatures.includes(Lr) ? "without" : null
    }

    function Zr(rr) {
      return null === rr ? "with" : "with" === rr ? "without" : null
    }

    function vr(rr) {
      return "with" === rr ? "only" : null === rr ? "include" : void 0
    }

    function wr(rr, Lr) {
      const tr = er(rr, Lr),
        pr = rr => rr.filter((rr => rr !== Lr));
      return {
        withFeatures: null === tr ? [...rr.withFeatures, Lr] : pr(rr.withFeatures),
        withoutFeatures: "with" === tr ? [...rr.withoutFeatures, Lr] : pr(rr.withoutFeatures)
      }
    }
    const xr = "section",
      jr = "sort",
      gr = "filters",
      cr = "q",
      lr = "banned",
      fr = "popular",
      ur = "strict";

    function Hr(rr) {
      var Lr, tr, sr;
      const Cr = rr.get(xr),
        br = (null !== (Lr = rr.get(gr)) && void 0 !== Lr ? Lr : ur).split(","),
        kr = rr.get(lr);
      return {
        section: "favourites" === Cr || "mine" === Cr ? Cr : "explore",
        sort: null !== (tr = pr.y.find((Lr => Lr === rr.get(jr)))) && void 0 !== tr ? tr : fr,
        withFeatures: Br.filter((rr => br.includes(rr) && !br.includes(`-${rr}`))),
        withoutFeatures: Br.filter((rr => br.includes(`-${rr}`))),
        searchQuery: (null === (sr = rr.get(cr)) || void 0 === sr ? void 0 : sr.slice(0, pr.K)) || null,
        pageNumber: (0, Kr.f)(rr.get(Kr.b)),
        banned: "only" === kr ? "with" : "include" === kr ? null : "without"
      }
    }

    function Er(rr, Lr) {
      var tr;
      const pr = nr(Lr);
      (0, Kr.j)(rr, xr, "explore" === Lr.section ? null : Lr.section), (0, Kr.j)(rr, jr, Lr.sort === fr ? null : Lr.sort), (0, Kr.j)(rr, gr, pr === ur ? null : pr), (0, Kr.j)(rr, cr, Lr.searchQuery), (0, Kr.j)(rr, lr, null !== (tr = vr(Lr.banned)) && void 0 !== tr ? tr : null), (0, Kr.m)(rr, Lr.pageNumber)
    }

    function Yr(rr) {
      const Lr = new URLSearchParams;
      return Er(Lr, {
        section: "explore",
        sort: fr,
        withFeatures: "strict" === rr ? [rr] : [rr, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Cr}?${Lr.toString()}`
    }

    function Fr(rr) {
      return nr(rr) === ur
    }

    function ir(rr) {
      return null !== rr.searchQuery || "with" === rr.banned || nr(rr) !== ur
    }

    function nr(rr) {
      return Br.flatMap((Lr => {
        const tr = er(rr, Lr);
        return "with" === tr ? [Lr] : "without" === tr ? [`-${Lr}`] : []
      })).join(",")
    }
    const Dr = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Tr = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Jr(rr) {
      return Math.round(100 * Math.max(0, 1 - 1 / rr))
    }

    function Wr(rr, Lr, tr, sr) {
      const Kr = [];
      rr.isBanned && Kr.push({
        tone: "warning",
        text: sr("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Cr
      } = rr;
      if (null === rr.brokenError || Cr && !Cr.error || Kr.push({
          tone: "warning",
          text: sr("shaderPackListing:ownerBroken"),
          detail: rr.brokenError
        }), null !== Cr && void 0 !== Cr && Cr.error) Kr.push({
        tone: "warning",
        text: sr(Lr ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, pr.m)(Cr.error) ? null : Cr.error
      });
      else if (Cr) {
        const rr = null === Cr.renderNotBefore ? 0 : Cr.renderNotBefore - tr,
          pr = String(Math.ceil(rr / 6e4)),
          br = sr(Lr ? rr > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : rr > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: pr
          });
        Kr.push({
          tone: "info",
          text: br,
          detail: null
        })
      }
      return rr.listed || Kr.push({
        tone: "info",
        text: sr("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Kr
    }

    function Pr(rr) {
      return Math.max(1, Math.round(rr / 1024))
    }

    function or(rr, Lr, tr) {
      return rr instanceof sr.d && rr.errorMessageForUser ? rr.errorMessageForUser : Lr(tr)
    }
  },
  35730: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      SHADER_PACK_PRESETS: () => Kr,
      isShaderPackPreset: () => Cr,
      loadShaderPackPreset: () => br,
      toStoredPreset: () => kr,
      withCurrentPreset: () => Sr
    });
    var pr = tr(7892),
      sr = tr(7938);
    const Kr = ["low", "high", "ultra"];

    function Cr(rr) {
      return Kr.includes(rr)
    }
    async function br(rr) {
      const {
        PRESET_SOURCES: Lr
      } = await tr.e(227).then((() => tr(35738)));
      return (0, pr.g)(Lr[rr])
    }

    function kr(rr, Lr, tr) {
      return {
        ...(0, sr.toStoredShaderPack)(rr, Lr),
        preset: tr
      }
    }
    async function Sr(rr, Lr) {
      if (!Cr(rr.preset)) return rr;
      let tr;
      try {
        tr = kr(await br(rr.preset), null, rr.preset)
      } catch (pr) {
        return console.error(`Failed to load shader pack preset ${rr.preset}`, pr), rr
      }
      return function(rr, Lr) {
        const tr = Object.keys(rr.files);
        return JSON.stringify(rr.manifest) === JSON.stringify(Lr.manifest) && tr.length === Object.keys(Lr.files).length && tr.every((tr => Object.hasOwn(Lr.files, tr) && rr.files[tr] === Lr.files[tr]))
      }(rr, tr) ? rr : await (0, sr.replaceShaderPack)(rr, tr, Lr) ? tr : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), rr)
    }
  },
  7848: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => Cr,
      F: () => pr,
      J: () => yr,
      K: () => Rr,
      O: () => xr,
      R: () => Nr,
      V: () => Sr,
      c: () => Br,
      e: () => er,
      i: () => ar,
      k: () => qr,
      m: () => wr,
      o: () => gr,
      q: () => kr,
      u: () => sr,
      v: () => jr,
      y: () => Kr,
      z: () => br
    });
    const pr = ["forest", "desert", "water", "night", "cave"];
    const sr = {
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
      Kr = ["popular", "updated", "newest"],
      Cr = 3,
      br = 32,
      kr = 300;

    function Sr(rr, Lr) {
      return rr.slice(0, Lr).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Rr = 64,
      Nr = 512,
      yr = 18e5;

    function qr(rr) {
      const Lr = rr,
        tr = null === Lr || void 0 === Lr ? void 0 : Lr.files;
      return "number" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.apiVersion) && "string" === typeof Lr.name && (null === Lr.author || "string" === typeof Lr.author) && (void 0 === Lr.keepCircleShadows || "boolean" === typeof Lr.keepCircleShadows) && "object" === typeof tr && null !== tr && Object.values(tr).every((rr => "string" === typeof rr))
    }
    const Br = "Bloxdhub",
      ar = "https://bloxdhub.com/shaders";

    function er(rr) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
    }
    const Zr = "Screenshot generation failed.",
      vr = "Its screenshots couldn't be generated:";

    function wr(rr) {
      var Lr;
      return rr === Zr || null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.startsWith(vr)) && void 0 !== Lr && Lr
    }

    function xr(rr, Lr) {
      return `shaderPacks/${rr}/${Lr}.json`
    }

    function jr(rr, Lr, tr, pr) {
      return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
    }

    function gr(rr, Lr, tr, pr) {
      return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);