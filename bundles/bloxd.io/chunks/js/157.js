export const id = 157;
export const ids = [157];
export const modules = {
  8831: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      h: () => xs,
      i: () => Us,
      k: () => qs
    });
    var us = Gs(67),
      ns = Gs(8819),
      cs = Gs(1798),
      Es = Gs(8810),
      Ks = Gs(8835),
      bs = Gs(1311);
    const os = "shaderPackListingView",
      Zs = "shaderPackListingFilterOpen";

    function Us() {
      var ss;
      const [ws, Gs] = (0, Ks.e)(os, ns.E[0]);
      return [null !== (ss = ns.E.find((ss => ss === ws))) && void 0 !== ss ? ss : ns.E[0], Gs]
    }

    function Ps() {
      (0, us.useEffect)((() => () => {
        window.location.pathname.startsWith(Es.U) || (0, Es.j)()
      }), [])
    }

    function xs() {
      return (0, Ks.e)(Zs, !1)
    }

    function qs() {
      const {
        userContext: ss,
        isUserContextUpdating: ws
      } = (0, bs.d)(), [Gs, ns] = (0, us.useState)(null), Es = (0, us.useRef)(new Set);

      function Ks(ss, ws) {
        ns((Gs => {
          const us = new Set(Gs);
          return ws ? us.add(ss) : us.delete(ss), us
        }))
      }
      return (0, us.useEffect)((() => {
        if (ws) return;
        let Gs = !1;
        return cs.e.getFavouriteShaderPacks(ss).then((ss => {
          Gs || ns(new Set(ss))
        })).catch((ss => {
          console.error("Failed to get favourite shader packs", ss), Gs || ns(new Set)
        })), () => {
          Gs = !0
        }
      }), [ss, ws]), {
        isFavourite: ss => null === Gs ? null : Gs.has(ss),
        toggle: function(ws) {
          if (null === Gs || Es.current.has(ws)) return;
          Es.current.add(ws);
          const us = !Gs.has(ws);
          Ks(ws, us), (us ? cs.e.favouriteShaderPack(ss, ws) : cs.e.unfavouriteShaderPack(ss, ws)).catch((ss => {
            console.error("Failed to change a favourite shader pack", ss), Ks(ws, !us)
          })).finally((() => {
            Es.current.delete(ws)
          }))
        }
      }
    }
  },
  8810: (ss, ws, Gs) => {
    Gs.d(ws, {
      $: () => bs,
      A: () => qs,
      E: () => Ms,
      G: () => Os,
      K: () => Zs,
      L: () => es,
      O: () => ks,
      R: () => Ws,
      T: () => ts,
      U: () => Es,
      Y: () => Rs,
      b: () => ls,
      bb: () => Ks,
      cb: () => hs,
      f: () => Fs,
      gb: () => Ss,
      h: () => Qs,
      j: () => Ps,
      kb: () => Cs,
      lb: () => Is,
      m: () => Us,
      p: () => Bs,
      s: () => xs,
      u: () => Hs,
      x: () => Vs
    });
    var us = Gs(8819),
      ns = Gs(676),
      cs = Gs(6382);
    const Es = "/shader-packs",
      Ks = `${Es}/publish`;

    function bs(ss) {
      return `${Es}/${encodeURIComponent(ss)}`
    }
    let os = null;

    function Zs(ss) {
      os = ss
    }

    function Us() {
      return os
    }

    function Ps() {
      os = null
    }

    function xs(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const qs = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ks = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Qs(ss, ws) {
      return ss.withFeatures.includes(ws) ? "with" : ss.withoutFeatures.includes(ws) ? "without" : null
    }

    function Ms(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function ls(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function Cs(ss, ws) {
      const Gs = Qs(ss, ws),
        us = ss => ss.filter((ss => ss !== ws));
      return {
        withFeatures: null === Gs ? [...ss.withFeatures, ws] : us(ss.withFeatures),
        withoutFeatures: "with" === Gs ? [...ss.withoutFeatures, ws] : us(ss.withoutFeatures)
      }
    }
    const ms = "section",
      gs = "sort",
      rs = "filters",
      Ds = "q",
      ys = "banned",
      Fs = "popular",
      zs = "strict";

    function Os(ss) {
      var ws, Gs, ns;
      const Es = ss.get(ms),
        Ks = (null !== (ws = ss.get(rs)) && void 0 !== ws ? ws : zs).split(","),
        bs = ss.get(ys);
      return {
        section: "favourites" === Es || "mine" === Es ? Es : "explore",
        sort: null !== (Gs = us.y.find((ws => ws === ss.get(gs)))) && void 0 !== Gs ? Gs : Fs,
        withFeatures: qs.filter((ss => Ks.includes(ss) && !Ks.includes(`-${ss}`))),
        withoutFeatures: qs.filter((ss => Ks.includes(`-${ss}`))),
        searchQuery: (null === (ns = ss.get(Ds)) || void 0 === ns ? void 0 : ns.slice(0, us.J)) || null,
        pageNumber: (0, cs.g)(ss.get(cs.c)),
        banned: "only" === bs ? "with" : "include" === bs ? null : "without"
      }
    }

    function Is(ss, ws) {
      var Gs;
      const us = Ts(ws);
      (0, cs.h)(ss, ms, "explore" === ws.section ? null : ws.section), (0, cs.h)(ss, gs, ws.sort === Fs ? null : ws.sort), (0, cs.h)(ss, rs, us === zs ? null : us), (0, cs.h)(ss, Ds, ws.searchQuery), (0, cs.h)(ss, ys, null !== (Gs = ls(ws.banned)) && void 0 !== Gs ? Gs : null), (0, cs.i)(ss, ws.pageNumber)
    }

    function es(ss) {
      const ws = new URLSearchParams;
      return Is(ws, {
        section: "explore",
        sort: Fs,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Es}?${ws.toString()}`
    }

    function Bs(ss) {
      return Ts(ss) === zs
    }

    function Hs(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || Ts(ss) !== zs
    }

    function Ts(ss) {
      return qs.flatMap((ws => {
        const Gs = Qs(ss, ws);
        return "with" === Gs ? [ws] : "without" === Gs ? [`-${ws}`] : []
      })).join(",")
    }
    const hs = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ss = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function ts(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function Rs(ss, ws, Gs, ns) {
      const cs = [];
      ss.isBanned && cs.push({
        tone: "warning",
        text: ns("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Es
      } = ss;
      if (null === ss.brokenError || Es && !Es.error || cs.push({
          tone: "warning",
          text: ns("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== Es && void 0 !== Es && Es.error) cs.push({
        tone: "warning",
        text: ns(ws ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, us.m)(Es.error) ? null : Es.error
      });
      else if (Es) {
        const ss = null === Es.renderNotBefore ? 0 : Es.renderNotBefore - Gs,
          us = String(Math.ceil(ss / 6e4)),
          Ks = ns(ws ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: us
          });
        cs.push({
          tone: "info",
          text: Ks,
          detail: null
        })
      }
      return ss.listed || cs.push({
        tone: "info",
        text: ns("shaderPackListing:ownerUnlisted"),
        detail: null
      }), cs
    }

    function Ws(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function Vs(ss, ws, Gs) {
      return ss instanceof ns.c && ss.errorMessageForUser ? ss.errorMessageForUser : ws(Gs)
    }
  },
  8835: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(67),
      ns = Gs(41);

    function cs(ss, ws) {
      var Gs;
      const [cs, Es] = (0, us.useState)(null !== (Gs = ns.f.getItem(ss)) && void 0 !== Gs ? Gs : ws);
      return [cs, ws => {
        ns.f.setItem(ss, ws), Es(ws)
      }]
    }
  },
  8819: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Ks,
      D: () => Es,
      E: () => us,
      G: () => Ps,
      J: () => Zs,
      K: () => gs,
      M: () => Us,
      Q: () => os,
      e: () => ks,
      g: () => Ms,
      i: () => Qs,
      l: () => xs,
      m: () => ms,
      p: () => qs,
      r: () => Ds,
      s: () => bs,
      u: () => ns,
      v: () => rs,
      y: () => cs
    });
    const us = ["forest", "desert", "water", "night", "cave"];
    const ns = {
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
      cs = ["popular", "updated", "newest"],
      Es = 3,
      Ks = 32,
      bs = 300;

    function os(ss, ws) {
      return ss.slice(0, ws).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Zs = 64,
      Us = 512,
      Ps = 18e5;

    function xs(ss) {
      const ws = ss,
        Gs = null === ws || void 0 === ws ? void 0 : ws.files;
      return "number" === typeof(null === ws || void 0 === ws ? void 0 : ws.apiVersion) && "string" === typeof ws.name && (null === ws.author || "string" === typeof ws.author) && (void 0 === ws.keepCircleShadows || "boolean" === typeof ws.keepCircleShadows) && "object" === typeof Gs && null !== Gs && Object.values(Gs).every((ss => "string" === typeof ss))
    }

    function qs(ss, ws) {
      return {
        apiVersion: ws.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === ws.keepCircleShadows
      }
    }
    const ks = "Bloxdhub",
      Qs = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ls = "Screenshot generation failed.",
      Cs = "Its screenshots couldn't be generated:";

    function ms(ss) {
      var ws;
      return ss === ls || null !== (ws = null === ss || void 0 === ss ? void 0 : ss.startsWith(Cs)) && void 0 !== ws && ws
    }

    function gs(ss, ws) {
      return `shaderPacks/${ss}/${ws}.json`
    }

    function rs(ss, ws, Gs, us) {
      return null === ws.renderId ? Ds(ss, ws.baselineVersion, Gs, us) : `${ss}/${function(ss,ws,Gs,us){return`shaderPacks/${ss}/${ws}/${Gs}-${us}.webp`}(ws.packId,ws.renderId,Gs,us)}`
    }

    function Ds(ss, ws, Gs, us) {
      return `${ss}/${function(ss,ws,Gs){return`shaderPacks/baseline/${ss}/${ws}-${Gs}.webp`}(ws,Gs,us)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);