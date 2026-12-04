export const id = 151;
export const ids = [151];
export const modules = {
  8287: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => ds,
      f: () => os,
      g: () => Xs,
      h: () => Bs
    });
    var Ps = qs(60),
      as = qs(8277),
      Ys = qs(1831),
      bs = qs(8269),
      gs = qs(8289),
      vs = qs(1368);
    const Fs = "shaderPackListingView",
      zs = "shaderPackListingFilterOpen";

    function Xs() {
      var ss;
      const [Ms, qs] = (0, gs.d)(Fs, as.G[0]);
      return [null !== (ss = as.G.find((ss => ss === Ms))) && void 0 !== ss ? ss : as.G[0], qs]
    }

    function ds() {
      (0, Ps.useEffect)((() => () => {
        window.location.pathname.startsWith(bs.U) || (0, bs.j)()
      }), [])
    }

    function os() {
      return (0, gs.d)(zs, !1)
    }

    function Bs() {
      const {
        userContext: ss,
        isUserContextUpdating: Ms
      } = (0, vs.b)(), [qs, as] = (0, Ps.useState)(null), bs = (0, Ps.useRef)(new Set);

      function gs(ss, Ms) {
        as((qs => {
          const Ps = new Set(qs);
          return Ms ? Ps.add(ss) : Ps.delete(ss), Ps
        }))
      }
      return (0, Ps.useEffect)((() => {
        if (Ms) return;
        let qs = !1;
        return Ys.e.getFavouriteShaderPacks(ss).then((ss => {
          qs || as(new Set(ss))
        })).catch((ss => {
          console.error("Failed to get favourite shader packs", ss), qs || as(new Set)
        })), () => {
          qs = !0
        }
      }), [ss, Ms]), {
        isFavourite: ss => null === qs ? null : qs.has(ss),
        toggle: function(Ms) {
          if (null === qs || bs.current.has(Ms)) return;
          bs.current.add(Ms);
          const Ps = !qs.has(Ms);
          gs(Ms, Ps), (Ps ? Ys.e.favouriteShaderPack(ss, Ms) : Ys.e.unfavouriteShaderPack(ss, Ms)).catch((ss => {
            console.error("Failed to change a favourite shader pack", ss), gs(Ms, !Ps)
          })).finally((() => {
            bs.current.delete(Ms)
          }))
        }
      }
    }
  },
  8269: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => Bs,
      E: () => Ds,
      H: () => ps,
      J: () => zs,
      L: () => Ks,
      P: () => Os,
      Q: () => As,
      S: () => Ts,
      U: () => bs,
      V: () => ls,
      W: () => vs,
      Y: () => gs,
      ab: () => xs,
      bb: () => Ls,
      c: () => ts,
      cb: () => Gs,
      d: () => cs,
      db: () => Hs,
      f: () => is,
      j: () => ds,
      k: () => Xs,
      o: () => ns,
      r: () => os,
      u: () => Is,
      y: () => fs
    });
    var Ps = qs(8277),
      as = qs(753),
      Ys = qs(5900);
    const bs = "/shader-packs",
      gs = `${bs}/publish`;

    function vs(ss) {
      return `${bs}/${encodeURIComponent(ss)}`
    }
    let Fs = null;

    function zs(ss) {
      Fs = ss
    }

    function Xs() {
      return Fs
    }

    function ds() {
      Fs = null
    }

    function os(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const Bs = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Os = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function is(ss, Ms) {
      return ss.withFeatures.includes(Ms) ? "with" : ss.withoutFeatures.includes(Ms) ? "without" : null
    }

    function Ds(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function ts(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function Gs(ss, Ms) {
      const qs = is(ss, Ms),
        Ps = ss => ss.filter((ss => ss !== Ms));
      return {
        withFeatures: null === qs ? [...ss.withFeatures, Ms] : Ps(ss.withFeatures),
        withoutFeatures: "with" === qs ? [...ss.withoutFeatures, Ms] : Ps(ss.withoutFeatures)
      }
    }
    const Zs = "section",
      Us = "sort",
      Qs = "filters",
      Ws = "q",
      Es = "banned",
      cs = "popular",
      Ss = "strict";

    function ps(ss) {
      var Ms, qs, as;
      const bs = ss.get(Zs),
        gs = (null !== (Ms = ss.get(Qs)) && void 0 !== Ms ? Ms : Ss).split(","),
        vs = ss.get(Es);
      return {
        section: "favourites" === bs || "mine" === bs ? bs : "explore",
        sort: null !== (qs = Ps.x.find((Ms => Ms === ss.get(Us)))) && void 0 !== qs ? qs : cs,
        withFeatures: Bs.filter((ss => gs.includes(ss) && !gs.includes(`-${ss}`))),
        withoutFeatures: Bs.filter((ss => gs.includes(`-${ss}`))),
        searchQuery: (null === (as = ss.get(Ws)) || void 0 === as ? void 0 : as.slice(0, Ps.M)) || null,
        pageNumber: (0, Ys.g)(ss.get(Ys.e)),
        banned: "only" === vs ? "with" : "include" === vs ? null : "without"
      }
    }

    function Hs(ss, Ms) {
      var qs;
      const Ps = ks(Ms);
      (0, Ys.h)(ss, Zs, "explore" === Ms.section ? null : Ms.section), (0, Ys.h)(ss, Us, Ms.sort === cs ? null : Ms.sort), (0, Ys.h)(ss, Qs, Ps === Ss ? null : Ps), (0, Ys.h)(ss, Ws, Ms.searchQuery), (0, Ys.h)(ss, Es, null !== (qs = ts(Ms.banned)) && void 0 !== qs ? qs : null), (0, Ys.l)(ss, Ms.pageNumber)
    }

    function Ks(ss) {
      const Ms = new URLSearchParams;
      return Hs(Ms, {
        section: "explore",
        sort: cs,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${bs}?${Ms.toString()}`
    }

    function ns(ss) {
      return ks(ss) === Ss
    }

    function Is(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || ks(ss) !== Ss
    }

    function ks(ss) {
      return Bs.flatMap((Ms => {
        const qs = is(ss, Ms);
        return "with" === qs ? [Ms] : "without" === qs ? [`-${Ms}`] : []
      })).join(",")
    }
    const xs = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ls = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ts(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function ls(ss, Ms, qs, as) {
      const Ys = [];
      ss.isBanned && Ys.push({
        tone: "warning",
        text: as("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: bs
      } = ss;
      if (null === ss.brokenError || bs && !bs.error || Ys.push({
          tone: "warning",
          text: as("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== bs && void 0 !== bs && bs.error) Ys.push({
        tone: "warning",
        text: as(Ms ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Ps.m)(bs.error) ? null : bs.error
      });
      else if (bs) {
        const ss = null === bs.renderNotBefore ? 0 : bs.renderNotBefore - qs,
          Ps = String(Math.ceil(ss / 6e4)),
          gs = as(Ms ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Ps
          });
        Ys.push({
          tone: "info",
          text: gs,
          detail: null
        })
      }
      return ss.listed || Ys.push({
        tone: "info",
        text: as("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Ys
    }

    function As(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function fs(ss, Ms, qs) {
      return ss instanceof as.b && ss.errorMessageForUser ? ss.errorMessageForUser : Ms(qs)
    }
  },
  8289: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(60),
      as = qs(36);

    function Ys(ss, Ms) {
      var qs;
      const [Ys, bs] = (0, Ps.useState)(null !== (qs = as.h.getItem(ss)) && void 0 !== qs ? qs : Ms);
      return [Ys, Ms => {
        as.h.setItem(ss, Ms), bs(Ms)
      }]
    }
  },
  8277: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => gs,
      F: () => bs,
      G: () => Ps,
      I: () => ds,
      M: () => zs,
      Q: () => Us,
      T: () => Xs,
      W: () => Fs,
      d: () => Os,
      g: () => Ds,
      h: () => is,
      i: () => os,
      m: () => Zs,
      p: () => Bs,
      q: () => Ws,
      r: () => vs,
      s: () => as,
      t: () => Qs,
      x: () => Ys
    });
    const Ps = ["forest", "desert", "water", "night", "cave"];
    const as = {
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
      Ys = ["popular", "updated", "newest"],
      bs = 3,
      gs = 32,
      vs = 300;

    function Fs(ss, Ms) {
      return ss.slice(0, Ms).replace(/[\uD800-\uDBFF]$/, "")
    }
    const zs = 64,
      Xs = 512,
      ds = 18e5;

    function os(ss) {
      const Ms = ss,
        qs = null === Ms || void 0 === Ms ? void 0 : Ms.files;
      return "number" === typeof(null === Ms || void 0 === Ms ? void 0 : Ms.apiVersion) && "string" === typeof Ms.name && (null === Ms.author || "string" === typeof Ms.author) && (void 0 === Ms.keepCircleShadows || "boolean" === typeof Ms.keepCircleShadows) && "object" === typeof qs && null !== qs && Object.values(qs).every((ss => "string" === typeof ss))
    }

    function Bs(ss, Ms) {
      return {
        apiVersion: Ms.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === Ms.keepCircleShadows
      }
    }
    const Os = "Bloxdhub",
      is = "https://bloxdhub.com/shaders";

    function Ds(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ts = "Screenshot generation failed.",
      Gs = "Its screenshots couldn't be generated:";

    function Zs(ss) {
      var Ms;
      return ss === ts || null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.startsWith(Gs)) && void 0 !== Ms && Ms
    }

    function Us(ss, Ms) {
      return `shaderPacks/${ss}/${Ms}.json`
    }

    function Qs(ss, Ms, qs, Ps) {
      return null === Ms.renderId ? Ws(ss, Ms.baselineVersion, qs, Ps) : `${ss}/${function(ss,Ms,qs,Ps){return`shaderPacks/${ss}/${Ms}/${qs}-${Ps}.webp`}(Ms.packId,Ms.renderId,qs,Ps)}`
    }

    function Ws(ss, Ms, qs, Ps) {
      return `${ss}/${function(ss,Ms,qs){return`shaderPacks/baseline/${ss}/${Ms}-${qs}.webp`}(Ms,qs,Ps)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);