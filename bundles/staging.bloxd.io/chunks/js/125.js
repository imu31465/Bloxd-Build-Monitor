export const id = 125;
export const ids = [125, 721];
export const modules = {
  6104: (ss, Qs, fs) => {
    var Ts = fs(6111);

    function ws() {}

    function Ds() {}
    Ds.resetWarningCache = ws, ss.exports = function() {
      function ss(ss, Qs, fs, ws, Ds, Ks) {
        if (Ks !== Ts) {
          var ls = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ls.name = "Invariant Violation", ls
        }
      }

      function Qs() {
        return ss
      }
      ss.isRequired = ss;
      var fs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Qs,
        element: ss,
        elementType: ss,
        instanceOf: Qs,
        node: ss,
        objectOf: Qs,
        oneOf: Qs,
        oneOfType: Qs,
        shape: Qs,
        exact: Qs,
        checkPropTypes: Ds,
        resetWarningCache: ws
      };
      return fs.PropTypes = fs, fs
    }
  },
  6102: (ss, Qs, fs) => {
    ss.exports = fs(6104)()
  },
  6111: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7756: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Us
    });
    var Ts = fs(1672),
      ws = fs(1602),
      Ds = fs(1260),
      Ks = fs(7758),
      ls = fs(7733),
      Fs = fs(7722),
      vs = fs(1357);

    function Us() {
      const {
        t: ss
      } = (0, Ds.D)(), Qs = (0, Ts.useNavigatePreserveSearch)();
      return (0, ls.b)(), (0, vs.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, vs.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, vs.jsx)(ws.e, {
            onClick: () => {
              Qs(Fs.ab)
            },
            children: ss("shaderPackListing:backToPacks")
          })
        }), (0, vs.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ss("shaderPackListing:publishTitle")
        }), (0, vs.jsx)(Ks.ShaderPackPublishForm, {
          existing: null,
          onPublished: ss => {
            Qs((0, Fs.ib)(ss.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7733: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => as,
      e: () => Bs,
      h: () => Hs,
      k: () => Os
    });
    var Ts = fs(53),
      ws = fs(7725),
      Ds = fs(1653),
      Ks = fs(7722),
      ls = fs(7740),
      Fs = fs(1183);
    const vs = "shaderPackListingView",
      Us = "shaderPackListingFilterOpen";

    function Hs() {
      var ss;
      const [Qs, fs] = (0, ls.b)(vs, ws.C[0]);
      return [null !== (ss = ws.C.find((ss => ss === Qs))) && void 0 !== ss ? ss : ws.C[0], fs]
    }

    function as() {
      (0, Ts.useEffect)((() => () => {
        window.location.pathname.startsWith(Ks.ab) || (0, Ks.l)()
      }), [])
    }

    function Bs() {
      return (0, ls.b)(Us, !1)
    }

    function Os() {
      const {
        userContext: ss,
        isUserContextUpdating: Qs
      } = (0, Fs.e)(), [fs, ws] = (0, Ts.useState)(null), Ks = (0, Ts.useRef)(new Set);

      function ls(ss, Qs) {
        ws((fs => {
          const Ts = new Set(fs);
          return Qs ? Ts.add(ss) : Ts.delete(ss), Ts
        }))
      }
      return (0, Ts.useEffect)((() => {
        if (Qs) return;
        let fs = !1;
        return Ds.c.getFavouriteShaderPacks(ss).then((ss => {
          fs || ws(new Set(ss))
        })).catch((ss => {
          console.error("Failed to get favourite shader packs", ss), fs || ws(new Set)
        })), () => {
          fs = !0
        }
      }), [ss, Qs]), {
        isFavourite: ss => null === fs ? null : fs.has(ss),
        toggle: function(Qs) {
          if (null === fs || Ks.current.has(Qs)) return;
          Ks.current.add(Qs);
          const Ts = !fs.has(Qs);
          ls(Qs, Ts), (Ts ? Ds.c.favouriteShaderPack(ss, Qs) : Ds.c.unfavouriteShaderPack(ss, Qs)).catch((ss => {
            console.error("Failed to change a favourite shader pack", ss), ls(Qs, !Ts)
          })).finally((() => {
            Ks.current.delete(Qs)
          }))
        }
      }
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
  7740: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = fs(53),
      ws = fs(34);

    function Ds(ss, Qs) {
      var fs;
      const [Ds, Ks] = (0, Ts.useState)(null !== (fs = ws.k.getItem(ss)) && void 0 !== fs ? fs : Qs);
      return [Ds, Qs => {
        ws.k.setItem(ss, Qs), Ks(Qs)
      }]
    }
  },
  7827: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      e: () => Ds
    });
    var Ts = fs(34);
    const ws = "shaderPack";
    async function Ds() {
      var ss;
      let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ss = await Ts.g.getItem(ws, Qs)) && void 0 !== ss ? ss : null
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