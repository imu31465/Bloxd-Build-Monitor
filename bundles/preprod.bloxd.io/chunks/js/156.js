export const id = 156;
export const ids = [156];
export const modules = {
  8588: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      f: () => Xb,
      i: () => Fb,
      j: () => Gb
    });
    var Yb = Qb(73),
      Vb = Qb(8572),
      Hb = Qb(1868),
      Sb = Qb(8567),
      rb = Qb(8595),
      fb = Qb(1400);
    const mb = "shaderPackListingView",
      Ab = "shaderPackListingFilterOpen";

    function Fb() {
      var bb;
      const [Lb, Qb] = (0, rb.c)(mb, Vb.L[0]);
      return [null !== (bb = Vb.L.find((bb => bb === Lb))) && void 0 !== bb ? bb : Vb.L[0], Qb]
    }

    function wb() {
      (0, Yb.useEffect)((() => () => {
        window.location.pathname.startsWith(Sb.T) || (0, Sb.m)()
      }), [])
    }

    function Xb() {
      return (0, rb.c)(Ab, !1)
    }

    function Gb() {
      const {
        userContext: bb,
        isUserContextUpdating: Lb
      } = (0, fb.e)(), [Qb, Vb] = (0, Yb.useState)(null), Sb = (0, Yb.useRef)(new Set);

      function rb(bb, Lb) {
        Vb((Qb => {
          const Yb = new Set(Qb);
          return Lb ? Yb.add(bb) : Yb.delete(bb), Yb
        }))
      }
      return (0, Yb.useEffect)((() => {
        if (Lb) return;
        let Qb = !1;
        return Hb.c.getFavouriteShaderPacks(bb).then((bb => {
          Qb || Vb(new Set(bb))
        })).catch((bb => {
          console.error("Failed to get favourite shader packs", bb), Qb || Vb(new Set)
        })), () => {
          Qb = !0
        }
      }), [bb, Lb]), {
        isFavourite: bb => null === Qb ? null : Qb.has(bb),
        toggle: function(Lb) {
          if (null === Qb || Sb.current.has(Lb)) return;
          Sb.current.add(Lb);
          const Yb = !Qb.has(Lb);
          rb(Lb, Yb), (Yb ? Hb.c.favouriteShaderPack(bb, Lb) : Hb.c.unfavouriteShaderPack(bb, Lb)).catch((bb => {
            console.error("Failed to change a favourite shader pack", bb), rb(Lb, !Yb)
          })).finally((() => {
            Sb.current.delete(Lb)
          }))
        }
      }
    }
  },
  8567: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => tb,
      B: () => Gb,
      E: () => ib,
      F: () => eb,
      I: () => Ab,
      L: () => pb,
      M: () => Tb,
      P: () => hb,
      S: () => Ob,
      T: () => Sb,
      V: () => Bb,
      Y: () => fb,
      Z: () => rb,
      bb: () => Ib,
      e: () => ab,
      eb: () => Eb,
      f: () => gb,
      gb: () => lb,
      hb: () => Kb,
      i: () => kb,
      m: () => wb,
      p: () => Fb,
      q: () => Mb,
      s: () => Xb,
      w: () => ob
    });
    var Yb = Qb(8572),
      Vb = Qb(725),
      Hb = Qb(6142);
    const Sb = "/shader-packs",
      rb = `${Sb}/publish`;

    function fb(bb) {
      return `${Sb}/${encodeURIComponent(bb)}`
    }
    let mb = null;

    function Ab(bb) {
      mb = bb
    }

    function Fb() {
      return mb
    }

    function wb() {
      mb = null
    }

    function Xb(bb) {
      return bb.playerHasRank("developer") || bb.playerHasRank("admin")
    }
    const Gb = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Tb = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function kb(bb, Lb) {
      return bb.withFeatures.includes(Lb) ? "with" : bb.withoutFeatures.includes(Lb) ? "without" : null
    }

    function ib(bb) {
      return null === bb ? "with" : "with" === bb ? "without" : null
    }

    function ab(bb) {
      return "with" === bb ? "only" : null === bb ? "include" : void 0
    }

    function lb(bb, Lb) {
      const Qb = kb(bb, Lb),
        Yb = bb => bb.filter((bb => bb !== Lb));
      return {
        withFeatures: null === Qb ? [...bb.withFeatures, Lb] : Yb(bb.withFeatures),
        withoutFeatures: "with" === Qb ? [...bb.withoutFeatures, Lb] : Yb(bb.withoutFeatures)
      }
    }
    const Nb = "section",
      sb = "sort",
      xb = "filters",
      zb = "q",
      Pb = "banned",
      gb = "popular",
      Jb = "strict";

    function eb(bb) {
      var Lb, Qb, Vb;
      const Sb = bb.get(Nb),
        rb = (null !== (Lb = bb.get(xb)) && void 0 !== Lb ? Lb : Jb).split(","),
        fb = bb.get(Pb);
      return {
        section: "favourites" === Sb || "mine" === Sb ? Sb : "explore",
        sort: null !== (Qb = Yb.D.find((Lb => Lb === bb.get(sb)))) && void 0 !== Qb ? Qb : gb,
        withFeatures: Gb.filter((bb => rb.includes(bb) && !rb.includes(`-${bb}`))),
        withoutFeatures: Gb.filter((bb => rb.includes(`-${bb}`))),
        searchQuery: (null === (Vb = bb.get(zb)) || void 0 === Vb ? void 0 : Vb.slice(0, Yb.R)) || null,
        pageNumber: (0, Hb.e)(bb.get(Hb.d)),
        banned: "only" === fb ? "with" : "include" === fb ? null : "without"
      }
    }

    function Kb(bb, Lb) {
      var Qb;
      const Yb = jb(Lb);
      (0, Hb.g)(bb, Nb, "explore" === Lb.section ? null : Lb.section), (0, Hb.g)(bb, sb, Lb.sort === gb ? null : Lb.sort), (0, Hb.g)(bb, xb, Yb === Jb ? null : Yb), (0, Hb.g)(bb, zb, Lb.searchQuery), (0, Hb.g)(bb, Pb, null !== (Qb = ab(Lb.banned)) && void 0 !== Qb ? Qb : null), (0, Hb.j)(bb, Lb.pageNumber)
    }

    function pb(bb) {
      const Lb = new URLSearchParams;
      return Kb(Lb, {
        section: "explore",
        sort: gb,
        withFeatures: "strict" === bb ? [bb] : [bb, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Sb}?${Lb.toString()}`
    }

    function Mb(bb) {
      return jb(bb) === Jb
    }

    function ob(bb) {
      return null !== bb.searchQuery || "with" === bb.banned || jb(bb) !== Jb
    }

    function jb(bb) {
      return Gb.flatMap((Lb => {
        const Qb = kb(bb, Lb);
        return "with" === Qb ? [Lb] : "without" === Qb ? [`-${Lb}`] : []
      })).join(",")
    }
    const Ib = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Eb = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ob(bb) {
      return Math.round(100 * Math.max(0, 1 - 1 / bb))
    }

    function Bb(bb, Lb, Qb, Vb) {
      const Hb = [];
      bb.isBanned && Hb.push({
        tone: "warning",
        text: Vb("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Sb
      } = bb;
      if (null === bb.brokenError || Sb && !Sb.error || Hb.push({
          tone: "warning",
          text: Vb("shaderPackListing:ownerBroken"),
          detail: bb.brokenError
        }), null !== Sb && void 0 !== Sb && Sb.error) Hb.push({
        tone: "warning",
        text: Vb(Lb ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Yb.k)(Sb.error) ? null : Sb.error
      });
      else if (Sb) {
        const bb = null === Sb.renderNotBefore ? 0 : Sb.renderNotBefore - Qb,
          Yb = String(Math.ceil(bb / 6e4)),
          rb = Vb(Lb ? bb > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : bb > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Yb
          });
        Hb.push({
          tone: "info",
          text: rb,
          detail: null
        })
      }
      return bb.listed || Hb.push({
        tone: "info",
        text: Vb("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Hb
    }

    function hb(bb) {
      return Math.max(1, Math.round(bb / 1024))
    }

    function tb(bb, Lb, Qb) {
      return bb instanceof Vb.c && bb.errorMessageForUser ? bb.errorMessageForUser : Lb(Qb)
    }
  },
  8595: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(40);

    function Hb(bb, Lb) {
      var Qb;
      const [Hb, Sb] = (0, Yb.useState)(null !== (Qb = Vb.j.getItem(bb)) && void 0 !== Qb ? Qb : Lb);
      return [Hb, Lb => {
        Vb.j.setItem(bb, Lb), Sb(Lb)
      }]
    }
  },
  8572: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => xb,
      D: () => Hb,
      H: () => rb,
      K: () => Sb,
      L: () => Yb,
      P: () => wb,
      R: () => Ab,
      U: () => sb,
      V: () => Fb,
      W: () => mb,
      c: () => Tb,
      d: () => ib,
      g: () => kb,
      h: () => Xb,
      k: () => Nb,
      n: () => Gb,
      o: () => zb,
      s: () => fb,
      w: () => Vb
    });
    const Yb = ["forest", "desert", "water", "night", "cave"];
    const Vb = {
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
      Hb = ["popular", "updated", "newest"],
      Sb = 3,
      rb = 32,
      fb = 300;

    function mb(bb, Lb) {
      return bb.slice(0, Lb).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ab = 64,
      Fb = 512,
      wb = 18e5;

    function Xb(bb) {
      const Lb = bb,
        Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
      return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof Qb && null !== Qb && Object.values(Qb).every((bb => "string" === typeof bb))
    }

    function Gb(bb, Lb) {
      return {
        apiVersion: Lb.apiVersion,
        name: bb.name,
        author: bb.ownerName,
        description: bb.description || null,
        keepCircleShadows: !0 === Lb.keepCircleShadows
      }
    }
    const Tb = "Bloxdhub",
      kb = "https://bloxdhub.com/shaders";

    function ib(bb) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
    }
    const ab = "Screenshot generation failed.",
      lb = "Its screenshots couldn't be generated:";

    function Nb(bb) {
      var Lb;
      return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
    }

    function sb(bb, Lb) {
      return `shaderPacks/${bb}/${Lb}.json`
    }

    function xb(bb, Lb, Qb, Yb) {
      return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
    }

    function zb(bb, Lb, Qb, Yb) {
      return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);