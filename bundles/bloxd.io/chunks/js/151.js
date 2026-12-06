export const id = 151;
export const ids = [151];
export const modules = {
  8501: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ds,
      f: () => qs,
      j: () => xs,
      k: () => fs
    });
    var ks = ts(49),
      os = ts(8486),
      Es = ts(1824),
      Ps = ts(8484),
      Os = ts(8504),
      zs = ts(1343);
    const hs = "shaderPackListingView",
      ps = "shaderPackListingFilterOpen";

    function xs() {
      var ss;
      const [Cs, ts] = (0, Os.e)(hs, os.I[0]);
      return [null !== (ss = os.I.find((ss => ss === Cs))) && void 0 !== ss ? ss : os.I[0], ts]
    }

    function Ds() {
      (0, ks.useEffect)((() => () => {
        window.location.pathname.startsWith(Ps.L) || (0, Ps.i)()
      }), [])
    }

    function qs() {
      return (0, Os.e)(ps, !1)
    }

    function fs() {
      const {
        userContext: ss,
        isUserContextUpdating: Cs
      } = (0, zs.b)(), [ts, os] = (0, ks.useState)(null), Ps = (0, ks.useRef)(new Set);

      function Os(ss, Cs) {
        os((ts => {
          const ks = new Set(ts);
          return Cs ? ks.add(ss) : ks.delete(ss), ks
        }))
      }
      return (0, ks.useEffect)((() => {
        if (Cs) return;
        let ts = !1;
        return Es.e.getFavouriteShaderPacks(ss).then((ss => {
          ts || os(new Set(ss))
        })).catch((ss => {
          console.error("Failed to get favourite shader packs", ss), ts || os(new Set)
        })), () => {
          ts = !0
        }
      }), [ss, Cs]), {
        isFavourite: ss => null === ts ? null : ts.has(ss),
        toggle: function(Cs) {
          if (null === ts || Ps.current.has(Cs)) return;
          Ps.current.add(Cs);
          const ks = !ts.has(Cs);
          Os(Cs, ks), (ks ? Es.e.favouriteShaderPack(ss, Cs) : Es.e.unfavouriteShaderPack(ss, Cs)).catch((ss => {
            console.error("Failed to change a favourite shader pack", ss), Os(Cs, !ks)
          })).finally((() => {
            Ps.current.delete(Cs)
          }))
        }
      }
    }
  },
  8484: (ss, Cs, ts) => {
    ts.d(Cs, {
      $: () => as,
      B: () => ps,
      D: () => Fs,
      E: () => Hs,
      G: () => Us,
      J: () => Ls,
      L: () => Ps,
      P: () => gs,
      S: () => zs,
      T: () => Os,
      U: () => Ks,
      V: () => Rs,
      Z: () => Xs,
      b: () => ws,
      c: () => ls,
      e: () => Ts,
      i: () => Ds,
      m: () => xs,
      o: () => Bs,
      r: () => qs,
      t: () => bs,
      u: () => ys,
      v: () => fs,
      w: () => Ms,
      x: () => Gs
    });
    var ks = ts(8486),
      os = ts(692),
      Es = ts(6004);
    const Ps = "/shader-packs",
      Os = `${Ps}/publish`;

    function zs(ss) {
      return `${Ps}/${encodeURIComponent(ss)}`
    }
    let hs = null;

    function ps(ss) {
      hs = ss
    }

    function xs() {
      return hs
    }

    function Ds() {
      hs = null
    }

    function qs(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const fs = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Hs = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ts(ss, Cs) {
      return ss.withFeatures.includes(Cs) ? "with" : ss.withoutFeatures.includes(Cs) ? "without" : null
    }

    function Ms(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function ws(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function Xs(ss, Cs) {
      const ts = Ts(ss, Cs),
        ks = ss => ss.filter((ss => ss !== Cs));
      return {
        withFeatures: null === ts ? [...ss.withFeatures, Cs] : ks(ss.withFeatures),
        withoutFeatures: "with" === ts ? [...ss.withoutFeatures, Cs] : ks(ss.withoutFeatures)
      }
    }
    const As = "section",
      Ss = "sort",
      us = "filters",
      ns = "q",
      vs = "banned",
      ls = "popular",
      Vs = "strict";

    function Gs(ss) {
      var Cs, ts, os;
      const Ps = ss.get(As),
        Os = (null !== (Cs = ss.get(us)) && void 0 !== Cs ? Cs : Vs).split(","),
        zs = ss.get(vs);
      return {
        section: "favourites" === Ps || "mine" === Ps ? Ps : "explore",
        sort: null !== (ts = ks.D.find((Cs => Cs === ss.get(Ss)))) && void 0 !== ts ? ts : ls,
        withFeatures: fs.filter((ss => Os.includes(ss) && !Os.includes(`-${ss}`))),
        withoutFeatures: fs.filter((ss => Os.includes(`-${ss}`))),
        searchQuery: (null === (os = ss.get(ns)) || void 0 === os ? void 0 : os.slice(0, ks.M)) || null,
        pageNumber: (0, Es.e)(ss.get(Es.d)),
        banned: "only" === zs ? "with" : "include" === zs ? null : "without"
      }
    }

    function as(ss, Cs) {
      var ts;
      const ks = cs(Cs);
      (0, Es.g)(ss, As, "explore" === Cs.section ? null : Cs.section), (0, Es.g)(ss, Ss, Cs.sort === ls ? null : Cs.sort), (0, Es.g)(ss, us, ks === Vs ? null : ks), (0, Es.g)(ss, ns, Cs.searchQuery), (0, Es.g)(ss, vs, null !== (ts = ws(Cs.banned)) && void 0 !== ts ? ts : null), (0, Es.j)(ss, Cs.pageNumber)
    }

    function Fs(ss) {
      const Cs = new URLSearchParams;
      return as(Cs, {
        section: "explore",
        sort: ls,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ps}?${Cs.toString()}`
    }

    function Bs(ss) {
      return cs(ss) === Vs
    }

    function bs(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || cs(ss) !== Vs
    }

    function cs(ss) {
      return fs.flatMap((Cs => {
        const ts = Ts(ss, Cs);
        return "with" === ts ? [Cs] : "without" === ts ? [`-${Cs}`] : []
      })).join(",")
    }
    const Ks = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Rs = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ls(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function gs(ss, Cs, ts, os) {
      const Es = [];
      ss.isBanned && Es.push({
        tone: "warning",
        text: os("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ps
      } = ss;
      if (null === ss.brokenError || Ps && !Ps.error || Es.push({
          tone: "warning",
          text: os("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== Ps && void 0 !== Ps && Ps.error) Es.push({
        tone: "warning",
        text: os(Cs ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, ks.m)(Ps.error) ? null : Ps.error
      });
      else if (Ps) {
        const ss = null === Ps.renderNotBefore ? 0 : Ps.renderNotBefore - ts,
          ks = String(Math.ceil(ss / 6e4)),
          Os = os(Cs ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: ks
          });
        Es.push({
          tone: "info",
          text: Os,
          detail: null
        })
      }
      return ss.listed || Es.push({
        tone: "info",
        text: os("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Es
    }

    function Us(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function ys(ss, Cs, ts) {
      return ss instanceof os.b && ss.errorMessageForUser ? ss.errorMessageForUser : Cs(ts)
    }
  },
  8504: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(49),
      os = ts(21);

    function Es(ss, Cs) {
      var ts;
      const [Es, Ps] = (0, ks.useState)(null !== (ts = os.i.getItem(ss)) && void 0 !== ts ? ts : Cs);
      return [Es, Cs => {
        os.i.setItem(ss, Cs), Ps(Cs)
      }]
    }
  },
  8486: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => us,
      D: () => Es,
      F: () => Os,
      G: () => Ps,
      I: () => ks,
      L: () => Ds,
      M: () => ps,
      O: () => Ss,
      R: () => xs,
      S: () => hs,
      c: () => Hs,
      e: () => Ms,
      h: () => Ts,
      i: () => qs,
      m: () => As,
      q: () => fs,
      s: () => ns,
      t: () => zs,
      x: () => os
    });
    const ks = ["forest", "desert", "water", "night", "cave"];
    const os = {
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
      Es = ["popular", "updated", "newest"],
      Ps = 3,
      Os = 32,
      zs = 300;

    function hs(ss, Cs) {
      return ss.slice(0, Cs).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ps = 64,
      xs = 512,
      Ds = 18e5;

    function qs(ss) {
      const Cs = ss,
        ts = null === Cs || void 0 === Cs ? void 0 : Cs.files;
      return "number" === typeof(null === Cs || void 0 === Cs ? void 0 : Cs.apiVersion) && "string" === typeof Cs.name && (null === Cs.author || "string" === typeof Cs.author) && (void 0 === Cs.keepCircleShadows || "boolean" === typeof Cs.keepCircleShadows) && "object" === typeof ts && null !== ts && Object.values(ts).every((ss => "string" === typeof ss))
    }

    function fs(ss, Cs) {
      return {
        apiVersion: Cs.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === Cs.keepCircleShadows
      }
    }
    const Hs = "Bloxdhub",
      Ts = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ws = "Screenshot generation failed.",
      Xs = "Its screenshots couldn't be generated:";

    function As(ss) {
      var Cs;
      return ss === ws || null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.startsWith(Xs)) && void 0 !== Cs && Cs
    }

    function Ss(ss, Cs) {
      return `shaderPacks/${ss}/${Cs}.json`
    }

    function us(ss, Cs, ts, ks) {
      return null === Cs.renderId ? ns(ss, Cs.baselineVersion, ts, ks) : `${ss}/${function(ss,Cs,ts,ks){return`shaderPacks/${ss}/${Cs}/${ts}-${ks}.webp`}(Cs.packId,Cs.renderId,ts,ks)}`
    }

    function ns(ss, Cs, ts, ks) {
      return `${ss}/${function(ss,Cs,ts){return`shaderPacks/baseline/${ss}/${Cs}-${ts}.webp`}(Cs,ts,ks)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);