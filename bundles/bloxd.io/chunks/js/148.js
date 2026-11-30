export const id = 148;
export const ids = [148];
export const modules = {
  43290: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      ShaderPackCategory: () => us
    });
    var Ts = fs(53),
      ws = fs(1685),
      Ds = fs(1602),
      Ks = fs(1672),
      ls = fs(1260),
      Fs = fs(101),
      vs = fs(20),
      Us = fs(1794),
      Hs = fs(7778),
      as = fs(329),
      Bs = fs(7818),
      Os = fs(7815),
      As = fs(7827),
      Ms = fs(7722),
      ys = fs(6123),
      es = fs(6162),
      ns = fs(7772),
      Ns = fs(4961);

    function cs(ss, Qs) {
      const fs = (0, Bs.storedPackOutcome)(ss, Qs);
      return "none" !== fs.kind || "noCompiler" === fs.reason
    }
    var Gs = fs(1165),
      Cs = fs.n(Gs),
      ks = fs(6171),
      hs = fs(1500),
      Zs = fs(7764),
      Ls = fs(1357);
    const ds = {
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
    };

    function ts(ss, Qs) {
      return "failedRecheck" === ss && Qs.listing ? "shaderPack:statusFailedRecheckListed" : ds[ss]
    }

    function rs(ss) {
      let {
        stored: Qs,
        checking: fs,
        webGpuUsable: Ts,
        changePending: ws,
        compiler: Ds,
        t: Ks
      } = ss;
      const ls = function(ss, Qs, fs, Ts, ws) {
          const Ds = (0, Bs.storedPackOutcome)(ss, ws);
          return "none" === Ds.kind ? "noCompiler" === Ds.reason ? Qs ? "checking" : "noCompiler" : "otherApiVersion" === Ds.reason ? "wrongApiVersion" : "failed" : (0, Ns.i)() ? "harnessBuild" : "blocked" === Ds.kind ? (0, Bs.shaderPackNeedsCheck)(ss, ws) ? Qs ? "checking" : !1 === fs ? "noWebGpu" : "unchecked" : "failedRecheck" : !1 === fs ? "offNoWebGpu" : Ts ? "readyAfterReload" : "ready"
        }(Qs, fs, Ts, ws, Ds),
        Fs = "failed" === ls || "failedRecheck" === ls,
        vs = Fs || "wrongApiVersion" === ls || "noCompiler" === ls,
        Us = "ready" === ls || "readyAfterReload" === ls ? Qs.validation.offInStrict : [];
      return (0, Ls.jsxs)(Ls.Fragment, {
        children: [(0, Ls.jsxs)("div", {
          className: Cs()("ShaderPackStatus", {
            Ready: "ready" === ls,
            Failed: vs
          }),
          children: ["ready" === ls && (0, Ls.jsx)(hs.e, {
            name: "circle-check"
          }), vs && (0, Ls.jsx)(hs.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === ls ? (0, Ns.e)() : Ks(ts(ls, Qs), {
            packVersion: String(Qs.manifest.apiVersion),
            version: String(ks.d)
          })]
        }), Fs && (0, Ls.jsx)(Zs.b, {
          diagnostics: Qs.validation.errors,
          more: Qs.validation.moreErrors,
          t: Ks
        }), Us.length > 0 && (0, Ls.jsxs)(Ls.Fragment, {
          children: [(0, Ls.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, Ls.jsx)(hs.e, {
              name: "triangle-exclamation"
            }), Ks("shaderPack:offInStrict")]
          }), (0, Ls.jsx)(Zs.b, {
            diagnostics: Us,
            t: Ks
          })]
        })]
      })
    }

    function us(ss) {
      let {
        setApplySettingsCallback: Qs
      } = ss;
      const {
        t: fs
      } = (0, ls.D)(), [ws, Ks] = (0, Ts.useState)(null), [vs, Us] = (0, Ts.useState)(null), [Ns, Gs] = (0, Ts.useState)(null), [Cs] = (0, Ts.useState)(as.m), [ks, hs] = (0, Ts.useState)(!0), [Zs, ds] = (0, Ts.useState)(!1), {
        loading: ts,
        error: us,
        setError: ps,
        onFiles: xs
      } = (0, ns.i)((async ss => {
        const Qs = await (0, Hs.loadPageShaderPackCompiler)();
        if (!Qs) return void ps(fs("shaderPack:compilerUnavailable"));
        Us(Qs);
        const Ts = (0, Bs.toStoredShaderPack)(ss, await (0, Os.e)(Qs, ss.files));
        await (0, Bs.saveShaderPack)(Ts, Qs) ? (Ks(Ts), qs(ws, Ts, Qs)) : ps(fs("shaderPack:saveFailed"))
      }));

      function qs(ss, fs, Ts) {
        (function(ss, Qs, fs, Ts) {
          return fs || cs(ss, Ts) || cs(Qs, Ts)
        })(ss, fs, (0, Bs.isShaderPackChangePending)(), Ts) && ((0, Bs.markShaderPackChangePending)(), Qs((() => ys.h)))
      }
      return (0, Ts.useEffect)((() => {
        let ss = !1;
        return async function() {
          const Qs = (0, Fs.hasUsableWebGpuAdapter)(),
            fs = await (0, As.e)();
          if (ss) return;
          Ks(fs), ds(!0), hs(!1);
          const Ts = null !== fs ? (0, Hs.loadPageShaderPackCompiler)() : null,
            ws = await Qs;
          if (ss) return;
          Gs(ws);
          const Ds = await Ts;
          if (!ss && (Us(Ds), null !== fs && ws && null !== Ds && (0, Bs.shaderPackNeedsCheck)(fs, Ds))) {
            const Qs = await (0, Os.d)(fs, Ds);
            ss || Ks((ss => ss === fs ? Qs : ss))
          }
        }().catch((Qs => {
          console.error("Failed to load the stored shader pack", Qs), ss || ps(fs("shaderPack:unexpectedError"))
        })).finally((() => {
          ss || (hs(!1), ds(!1))
        })), () => {
          ss = !0
        }
      }), []), (0, Ls.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Ls.jsx)("div", {
          className: "ShaderPackIntro",
          children: fs("shaderPack:intro")
        }), (0, Ls.jsx)(Is, {
          to: Ms.ab,
          className: "ShaderPackBrowseLink",
          children: (0, Ls.jsx)(Ds.o, {
            className: "ShaderPackBrowseButton",
            children: fs("shaderPackListing:browse")
          })
        }), !1 === Ns && (0, Ls.jsx)("div", {
          className: "SettingsBoxWarning",
          children: fs(Cs ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== us && (0, Ls.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [fs("general:error"), ": ", us]
        }), ws && (0, Ls.jsxs)("div", {
          className: "SettingBox ShaderPackSummary",
          children: [(0, Ls.jsxs)("div", {
            className: "ShaderPackSummaryHeader",
            children: [(0, Ls.jsxs)("div", {
              children: [(0, Ls.jsx)("div", {
                className: "ShaderPackName",
                children: ws.manifest.name
              }), ws.manifest.author && (0, Ls.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, es.g)(fs, "shaderPack:byAuthor", {
                  author: ws.manifest.author
                })
              }), ws.manifest.description && (0, Ls.jsx)("div", {
                className: "ShaderPackDescription",
                children: ws.manifest.description
              }), ws.listing && (0, Ls.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, Ls.jsx)(Is, {
                  to: (0, Ms.ib)(ws.listing.packId),
                  className: "ShaderPackListingLink",
                  children: fs("shaderPackListing:openPackPage")
                })
              })]
            }), (0, Ls.jsx)(Ds.M, {
              disabled: ks || ts,
              onClick: async function() {
                hs(!0), ps(null), await (0, Bs.removeShaderPack)(), Ks(null), hs(!1), qs(ws, null, vs)
              },
              children: fs("shaderPack:removePack")
            })]
          }), (0, Ls.jsx)(rs, {
            stored: ws,
            checking: Zs,
            webGpuUsable: Ns,
            changePending: (0, Bs.isShaderPackChangePending)(),
            compiler: vs,
            t: fs
          })]
        }), (0, Ls.jsx)(ns.e, {
          busy: ks || ts || Zs,
          disabled: ks || ts || Zs || !0 !== Ns,
          onFiles: xs
        })]
      })
    }

    function Is(ss) {
      let {
        to: Qs,
        className: fs,
        children: Ts
      } = ss;
      const {
        gameState: Ds
      } = (0, vs.o)(["gameState"]), {
        pathname: ls,
        search: Fs
      } = (0, ws.s)(), Hs = "landingPage" !== Ds && "studio" !== Ds;
      return (0, Ls.jsx)(Ks.LinkPreserveSearch, {
        to: Qs,
        className: fs,
        target: Hs ? "_blank" : void 0,
        onClick: () => {
          Hs || ((0, Ms.O)(`${ls}${Fs}`), (0, Us.c)())
        },
        children: Ts
      })
    }
  },
  7722: (ss, Qs, fs) => {
    fs.d(Qs, {
      D: () => Os,
      H: () => ys,
      K: () => Ls,
      O: () => Us,
      P: () => ts,
      S: () => As,
      W: () => is,
      _: () => qs,
      ab: () => Ks,
      b: () => es,
      e: () => hs,
      eb: () => ms,
      i: () => Ms,
      ib: () => Fs,
      kb: () => ls,
      l: () => as,
      lb: () => ps,
      o: () => Hs,
      ob: () => xs,
      pb: () => ns,
      s: () => rs,
      t: () => Bs,
      tb: () => ds,
      x: () => us,
      z: () => Vs
    });
    var Ts = fs(7725),
      ws = fs(155),
      Ds = fs(5610);
    const Ks = "/shader-packs",
      ls = `${Ks}/publish`;

    function Fs(ss) {
      return `${Ks}/${encodeURIComponent(ss)}`
    }
    let vs = null;

    function Us(ss) {
      vs = ss
    }

    function Hs() {
      return vs
    }

    function as() {
      vs = null
    }

    function Bs(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const Os = ["terrain", "water", "models", "sunShadows", "strict"],
      As = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ms(ss, Qs) {
      return ss.withFeatures.includes(Qs) ? "with" : ss.withoutFeatures.includes(Qs) ? "without" : null
    }

    function ys(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function es(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function ns(ss, Qs) {
      const fs = Ms(ss, Qs),
        Ts = ss => ss.filter((ss => ss !== Qs));
      return {
        withFeatures: null === fs ? [...ss.withFeatures, Qs] : Ts(ss.withFeatures),
        withoutFeatures: "with" === fs ? [...ss.withoutFeatures, Qs] : Ts(ss.withoutFeatures)
      }
    }
    const Ns = "section",
      cs = "sort",
      Gs = "filters",
      Cs = "q",
      ks = "banned",
      hs = "popular",
      Zs = "strict";

    function Ls(ss) {
      var Qs, fs, ws;
      const Ks = ss.get(Ns),
        ls = (null !== (Qs = ss.get(Gs)) && void 0 !== Qs ? Qs : Zs).split(","),
        Fs = ss.get(ks);
      return {
        section: "favourites" === Ks || "mine" === Ks ? Ks : "explore",
        sort: null !== (fs = Ts.v.find((Qs => Qs === ss.get(cs)))) && void 0 !== fs ? fs : hs,
        withFeatures: Os.filter((ss => ls.includes(ss) && !ls.includes(`-${ss}`))),
        withoutFeatures: Os.filter((ss => ls.includes(`-${ss}`))),
        searchQuery: (null === (ws = ss.get(Cs)) || void 0 === ws ? void 0 : ws.slice(0, Ts.H)) || null,
        pageNumber: (0, Ds.e)(ss.get(Ds.c)),
        banned: "only" === Fs ? "with" : "include" === Fs ? null : "without"
      }
    }

    function ds(ss, Qs) {
      var fs;
      const Ts = Is(Qs);
      (0, Ds.h)(ss, Ns, "explore" === Qs.section ? null : Qs.section), (0, Ds.h)(ss, cs, Qs.sort === hs ? null : Qs.sort), (0, Ds.h)(ss, Gs, Ts === Zs ? null : Ts), (0, Ds.h)(ss, Cs, Qs.searchQuery), (0, Ds.h)(ss, ks, null !== (fs = es(Qs.banned)) && void 0 !== fs ? fs : null), (0, Ds.i)(ss, Qs.pageNumber)
    }

    function ts(ss) {
      const Qs = new URLSearchParams;
      return ds(Qs, {
        section: "explore",
        sort: hs,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ks}?${Qs.toString()}`
    }

    function rs(ss) {
      return Is(ss) === Zs
    }

    function us(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || Is(ss) !== Zs
    }

    function Is(ss) {
      return Os.flatMap((Qs => {
        const fs = Ms(ss, Qs);
        return "with" === fs ? [Qs] : "without" === fs ? [`-${Qs}`] : []
      })).join(",")
    }
    const ps = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      xs = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function qs(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function ms(ss, Qs, fs, ws) {
      const Ds = [];
      ss.isBanned && Ds.push({
        tone: "warning",
        text: ws("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ks
      } = ss;
      if (null === ss.brokenError || Ks && !Ks.error || Ds.push({
          tone: "warning",
          text: ws("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== Ks && void 0 !== Ks && Ks.error) Ds.push({
        tone: "warning",
        text: ws(Qs ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Ts.n)(Ks.error) ? null : Ks.error
      });
      else if (Ks) {
        const ss = null === Ks.renderNotBefore ? 0 : Ks.renderNotBefore - fs,
          Ts = String(Math.ceil(ss / 6e4)),
          ls = ws(Qs ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Ts
          });
        Ds.push({
          tone: "info",
          text: ls,
          detail: null
        })
      }
      return ss.listed || Ds.push({
        tone: "info",
        text: ws("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Ds
    }

    function is(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function Vs(ss, Qs, fs) {
      return ss instanceof ws.d && ss.errorMessageForUser ? ss.errorMessageForUser : Qs(fs)
    }
  },
  7725: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => Ks,
      C: () => Ts,
      G: () => as,
      H: () => Us,
      L: () => Ns,
      P: () => Hs,
      R: () => vs,
      b: () => Os,
      f: () => Ms,
      i: () => As,
      l: () => Bs,
      n: () => ns,
      o: () => Gs,
      p: () => Fs,
      q: () => ws,
      s: () => cs,
      v: () => Ds,
      w: () => ls
    });
    const Ts = ["forest", "desert", "water", "night", "cave"];
    const ws = {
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
      Ds = ["popular", "updated", "newest"],
      Ks = 3,
      ls = 32,
      Fs = 300;

    function vs(ss, Qs) {
      return ss.slice(0, Qs).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Us = 64,
      Hs = 512,
      as = 18e5;

    function Bs(ss) {
      const Qs = ss,
        fs = null === Qs || void 0 === Qs ? void 0 : Qs.files;
      return "number" === typeof(null === Qs || void 0 === Qs ? void 0 : Qs.apiVersion) && "string" === typeof Qs.name && (null === Qs.author || "string" === typeof Qs.author) && (void 0 === Qs.keepCircleShadows || "boolean" === typeof Qs.keepCircleShadows) && "object" === typeof fs && null !== fs && Object.values(fs).every((ss => "string" === typeof ss))
    }
    const Os = "Bloxdhub",
      As = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ys = "Screenshot generation failed.",
      es = "Its screenshots couldn't be generated:";

    function ns(ss) {
      var Qs;
      return ss === ys || null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.startsWith(es)) && void 0 !== Qs && Qs
    }

    function Ns(ss, Qs) {
      return `shaderPacks/${ss}/${Qs}.json`
    }

    function cs(ss, Qs, fs, Ts) {
      return null === Qs.renderId ? Gs(ss, Qs.baselineVersion, fs, Ts) : `${ss}/${function(ss,Qs,fs,Ts){return`shaderPacks/${ss}/${Qs}/${fs}-${Ts}.webp`}(Qs.packId,Qs.renderId,fs,Ts)}`
    }

    function Gs(ss, Qs, fs, Ts) {
      return `${ss}/${function(ss,Qs,fs){return`shaderPacks/baseline/${ss}/${Qs}-${fs}.webp`}(Qs,fs,Ts)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);