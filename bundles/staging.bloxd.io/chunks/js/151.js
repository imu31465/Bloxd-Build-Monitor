export const id = 151;
export const ids = [151];
export const modules = {
  8350: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks,
      f: () => ws,
      i: () => Ns,
      m: () => Ls
    });
    var fs = xs(66),
      Bs = xs(8337),
      Gs = xs(1831),
      Ys = xs(8329),
      Xs = xs(8358),
      rs = xs(1331);
    const Es = "shaderPackListingView",
      qs = "shaderPackListingFilterOpen";

    function Ns() {
      var ss;
      const [ds, xs] = (0, Xs.d)(Es, Bs.M[0]);
      return [null !== (ss = Bs.M.find((ss => ss === ds))) && void 0 !== ss ? ss : Bs.M[0], xs]
    }

    function Ks() {
      (0, fs.useEffect)((() => () => {
        window.location.pathname.startsWith(Ys.W) || (0, Ys.l)()
      }), [])
    }

    function ws() {
      return (0, Xs.d)(qs, !1)
    }

    function Ls() {
      const {
        userContext: ss,
        isUserContextUpdating: ds
      } = (0, rs.d)(), [xs, Bs] = (0, fs.useState)(null), Ys = (0, fs.useRef)(new Set);

      function Xs(ss, ds) {
        Bs((xs => {
          const fs = new Set(xs);
          return ds ? fs.add(ss) : fs.delete(ss), fs
        }))
      }
      return (0, fs.useEffect)((() => {
        if (ds) return;
        let xs = !1;
        return Gs.b.getFavouriteShaderPacks(ss).then((ss => {
          xs || Bs(new Set(ss))
        })).catch((ss => {
          console.error("Failed to get favourite shader packs", ss), xs || Bs(new Set)
        })), () => {
          xs = !0
        }
      }), [ss, ds]), {
        isFavourite: ss => null === xs ? null : xs.has(ss),
        toggle: function(ds) {
          if (null === xs || Ys.current.has(ds)) return;
          Ys.current.add(ds);
          const fs = !xs.has(ds);
          Xs(ds, fs), (fs ? Gs.b.favouriteShaderPack(ss, ds) : Gs.b.unfavouriteShaderPack(ss, ds)).catch((ss => {
            console.error("Failed to change a favourite shader pack", ss), Xs(ds, !fs)
          })).finally((() => {
            Ys.current.delete(ds)
          }))
        }
      }
    }
  },
  8329: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => rs,
      B: () => Ls,
      D: () => is,
      G: () => cs,
      K: () => qs,
      M: () => vs,
      Q: () => Vs,
      R: () => as,
      T: () => As,
      W: () => Ys,
      Z: () => zs,
      cb: () => Xs,
      d: () => Os,
      db: () => Zs,
      eb: () => Cs,
      fb: () => ps,
      h: () => bs,
      hb: () => Hs,
      j: () => Fs,
      l: () => Ks,
      o: () => Ns,
      q: () => Us,
      u: () => ws,
      v: () => Ts,
      z: () => ls
    });
    var fs = xs(8337),
      Bs = xs(724),
      Gs = xs(5963);
    const Ys = "/shader-packs",
      Xs = `${Ys}/publish`;

    function rs(ss) {
      return `${Ys}/${encodeURIComponent(ss)}`
    }
    let Es = null;

    function qs(ss) {
      Es = ss
    }

    function Ns() {
      return Es
    }

    function Ks() {
      Es = null
    }

    function ws(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const Ls = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Vs = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Fs(ss, ds) {
      return ss.withFeatures.includes(ds) ? "with" : ss.withoutFeatures.includes(ds) ? "without" : null
    }

    function is(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function Os(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function ps(ss, ds) {
      const xs = Fs(ss, ds),
        fs = ss => ss.filter((ss => ss !== ds));
      return {
        withFeatures: null === xs ? [...ss.withFeatures, ds] : fs(ss.withFeatures),
        withoutFeatures: "with" === xs ? [...ss.withoutFeatures, ds] : fs(ss.withoutFeatures)
      }
    }
    const us = "section",
      gs = "sort",
      es = "filters",
      Rs = "q",
      Ss = "banned",
      bs = "popular",
      Ws = "strict";

    function cs(ss) {
      var ds, xs, Bs;
      const Ys = ss.get(us),
        Xs = (null !== (ds = ss.get(es)) && void 0 !== ds ? ds : Ws).split(","),
        rs = ss.get(Ss);
      return {
        section: "favourites" === Ys || "mine" === Ys ? Ys : "explore",
        sort: null !== (xs = fs.C.find((ds => ds === ss.get(gs)))) && void 0 !== xs ? xs : bs,
        withFeatures: Ls.filter((ss => Xs.includes(ss) && !Xs.includes(`-${ss}`))),
        withoutFeatures: Ls.filter((ss => Xs.includes(`-${ss}`))),
        searchQuery: (null === (Bs = ss.get(Rs)) || void 0 === Bs ? void 0 : Bs.slice(0, fs.R)) || null,
        pageNumber: (0, Gs.d)(ss.get(Gs.c)),
        banned: "only" === rs ? "with" : "include" === rs ? null : "without"
      }
    }

    function Hs(ss, ds) {
      var xs;
      const fs = ys(ds);
      (0, Gs.f)(ss, us, "explore" === ds.section ? null : ds.section), (0, Gs.f)(ss, gs, ds.sort === bs ? null : ds.sort), (0, Gs.f)(ss, es, fs === Ws ? null : fs), (0, Gs.f)(ss, Rs, ds.searchQuery), (0, Gs.f)(ss, Ss, null !== (xs = Os(ds.banned)) && void 0 !== xs ? xs : null), (0, Gs.j)(ss, ds.pageNumber)
    }

    function vs(ss) {
      const ds = new URLSearchParams;
      return Hs(ds, {
        section: "explore",
        sort: bs,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ys}?${ds.toString()}`
    }

    function Us(ss) {
      return ys(ss) === Ws
    }

    function Ts(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || ys(ss) !== Ws
    }

    function ys(ss) {
      return Ls.flatMap((ds => {
        const xs = Fs(ss, ds);
        return "with" === xs ? [ds] : "without" === xs ? [`-${ds}`] : []
      })).join(",")
    }
    const Zs = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Cs = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function As(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function zs(ss, ds, xs, Bs) {
      const Gs = [];
      ss.isBanned && Gs.push({
        tone: "warning",
        text: Bs("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ys
      } = ss;
      if (null === ss.brokenError || Ys && !Ys.error || Gs.push({
          tone: "warning",
          text: Bs("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== Ys && void 0 !== Ys && Ys.error) Gs.push({
        tone: "warning",
        text: Bs(ds ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, fs.m)(Ys.error) ? null : Ys.error
      });
      else if (Ys) {
        const ss = null === Ys.renderNotBefore ? 0 : Ys.renderNotBefore - xs,
          fs = String(Math.ceil(ss / 6e4)),
          Xs = Bs(ds ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: fs
          });
        Gs.push({
          tone: "info",
          text: Xs,
          detail: null
        })
      }
      return ss.listed || Gs.push({
        tone: "info",
        text: Bs("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Gs
    }

    function as(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function ls(ss, ds, xs) {
      return ss instanceof Bs.e && ss.errorMessageForUser ? ss.errorMessageForUser : ds(xs)
    }
  },
  8358: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(66),
      Bs = xs(31);

    function Gs(ss, ds) {
      var xs;
      const [Gs, Ys] = (0, fs.useState)(null !== (xs = Bs.i.getItem(ss)) && void 0 !== xs ? xs : ds);
      return [Gs, ds => {
        Bs.i.setItem(ss, ds), Ys(ds)
      }]
    }
  },
  8337: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => es,
      C: () => Gs,
      G: () => Xs,
      I: () => Ys,
      M: () => fs,
      P: () => Ks,
      R: () => qs,
      S: () => gs,
      T: () => Ns,
      X: () => Es,
      b: () => Vs,
      d: () => is,
      h: () => Fs,
      i: () => ws,
      m: () => us,
      n: () => Ls,
      r: () => Rs,
      t: () => rs,
      w: () => Bs
    });
    const fs = ["forest", "desert", "water", "night", "cave"];
    const Bs = {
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
      Gs = ["popular", "updated", "newest"],
      Ys = 3,
      Xs = 32,
      rs = 300;

    function Es(ss, ds) {
      return ss.slice(0, ds).replace(/[\uD800-\uDBFF]$/, "")
    }
    const qs = 64,
      Ns = 512,
      Ks = 18e5;

    function ws(ss) {
      const ds = ss,
        xs = null === ds || void 0 === ds ? void 0 : ds.files;
      return "number" === typeof(null === ds || void 0 === ds ? void 0 : ds.apiVersion) && "string" === typeof ds.name && (null === ds.author || "string" === typeof ds.author) && (void 0 === ds.keepCircleShadows || "boolean" === typeof ds.keepCircleShadows) && "object" === typeof xs && null !== xs && Object.values(xs).every((ss => "string" === typeof ss))
    }

    function Ls(ss, ds) {
      return {
        apiVersion: ds.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === ds.keepCircleShadows
      }
    }
    const Vs = "Bloxdhub",
      Fs = "https://bloxdhub.com/shaders";

    function is(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const Os = "Screenshot generation failed.",
      ps = "Its screenshots couldn't be generated:";

    function us(ss) {
      var ds;
      return ss === Os || null !== (ds = null === ss || void 0 === ss ? void 0 : ss.startsWith(ps)) && void 0 !== ds && ds
    }

    function gs(ss, ds) {
      return `shaderPacks/${ss}/${ds}.json`
    }

    function es(ss, ds, xs, fs) {
      return null === ds.renderId ? Rs(ss, ds.baselineVersion, xs, fs) : `${ss}/${function(ss,ds,xs,fs){return`shaderPacks/${ss}/${ds}/${xs}-${fs}.webp`}(ds.packId,ds.renderId,xs,fs)}`
    }

    function Rs(ss, ds, xs, fs) {
      return `${ss}/${function(ss,ds,xs){return`shaderPacks/baseline/${ss}/${ds}-${xs}.webp`}(ds,xs,fs)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);