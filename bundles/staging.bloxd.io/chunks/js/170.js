export const id = 170;
export const ids = [170];
export const modules = {
  9241: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp,
      g: () => jp,
      j: () => lp,
      n: () => qp
    });
    var Zp = gp(64),
      Tp = gp(9230),
      zp = gp(2011),
      Op = gp(9224),
      Dp = gp(9249),
      ap = gp(1437);
    const Bp = "shaderPackListingView",
      Ip = "shaderPackListingFilterOpen";

    function lp() {
      var pp;
      const [op, gp] = (0, Dp.c)(Bp, Tp.F[0]);
      return [null !== (pp = Tp.F.find((pp => pp === op))) && void 0 !== pp ? pp : Tp.F[0], gp]
    }

    function bp() {
      (0, Zp.useEffect)((() => () => {
        window.location.pathname.startsWith(Op.Q) || (0, Op.j)()
      }), [])
    }

    function jp() {
      return (0, Dp.c)(Ip, !1)
    }

    function qp() {
      const {
        userContext: pp,
        isUserContextUpdating: op
      } = (0, ap.d)(), [gp, Tp] = (0, Zp.useState)(null), Op = (0, Zp.useRef)(new Set);

      function Dp(pp, op) {
        Tp((gp => {
          const Zp = new Set(gp);
          return op ? Zp.add(pp) : Zp.delete(pp), Zp
        }))
      }
      return (0, Zp.useEffect)((() => {
        if (op) return;
        let gp = !1;
        return zp.d.getFavouriteShaderPacks(pp).then((pp => {
          gp || Tp(new Set(pp))
        })).catch((pp => {
          console.error("Failed to get favourite shader packs", pp), gp || Tp(new Set)
        })), () => {
          gp = !0
        }
      }), [pp, op]), {
        isFavourite: pp => null === gp ? null : gp.has(pp),
        toggle: function(op) {
          if (null === gp || Op.current.has(op)) return;
          Op.current.add(op);
          const Zp = !gp.has(op);
          Dp(op, Zp), (Zp ? zp.d.favouriteShaderPack(pp, op) : zp.d.unfavouriteShaderPack(pp, op)).catch((pp => {
            console.error("Failed to change a favourite shader pack", pp), Dp(op, !Zp)
          })).finally((() => {
            Op.current.delete(op)
          }))
        }
      }
    }
  },
  9224: (pp, op, gp) => {
    gp.d(op, {
      B: () => Up,
      C: () => sp,
      E: () => Ip,
      F: () => Lp,
      H: () => Cp,
      K: () => Gp,
      N: () => Wp,
      Q: () => Op,
      S: () => cp,
      T: () => ap,
      V: () => Dp,
      W: () => Xp,
      _: () => mp,
      ab: () => dp,
      cb: () => Jp,
      e: () => rp,
      f: () => Ap,
      g: () => ip,
      j: () => bp,
      k: () => lp,
      l: () => kp,
      p: () => jp,
      r: () => Mp,
      u: () => wp,
      x: () => qp
    });
    var Zp = gp(9230),
      Tp = gp(762),
      zp = gp(6694);
    const Op = "/shader-packs",
      Dp = `${Op}/publish`;

    function ap(pp) {
      return `${Op}/${encodeURIComponent(pp)}`
    }
    let Bp = null;

    function Ip(pp) {
      Bp = pp
    }

    function lp() {
      return Bp
    }

    function bp() {
      Bp = null
    }

    function jp(pp) {
      return pp.playerHasRank("developer") || pp.playerHasRank("admin")
    }
    const qp = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Cp = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function ip(pp, op) {
      return pp.withFeatures.includes(op) ? "with" : pp.withoutFeatures.includes(op) ? "without" : null
    }

    function Up(pp) {
      return null === pp ? "with" : "with" === pp ? "without" : null
    }

    function rp(pp) {
      return "with" === pp ? "only" : null === pp ? "include" : void 0
    }

    function dp(pp, op) {
      const gp = ip(pp, op),
        Zp = pp => pp.filter((pp => pp !== op));
      return {
        withFeatures: null === gp ? [...pp.withFeatures, op] : Zp(pp.withFeatures),
        withoutFeatures: "with" === gp ? [...pp.withoutFeatures, op] : Zp(pp.withoutFeatures)
      }
    }
    const Vp = "section",
      vp = "sort",
      Sp = "filters",
      Rp = "q",
      Fp = "banned",
      Ap = "popular",
      yp = "strict";

    function sp(pp) {
      var op, gp, Tp;
      const Op = pp.get(Vp),
        Dp = (null !== (op = pp.get(Sp)) && void 0 !== op ? op : yp).split(","),
        ap = pp.get(Fp);
      return {
        section: "favourites" === Op || "mine" === Op ? Op : "explore",
        sort: null !== (gp = Zp.w.find((op => op === pp.get(vp)))) && void 0 !== gp ? gp : Ap,
        withFeatures: qp.filter((pp => Dp.includes(pp) && !Dp.includes(`-${pp}`))),
        withoutFeatures: qp.filter((pp => Dp.includes(`-${pp}`))),
        searchQuery: (null === (Tp = pp.get(Rp)) || void 0 === Tp ? void 0 : Tp.slice(0, Zp.L)) || null,
        pageNumber: (0, zp.e)(pp.get(zp.c)),
        banned: "only" === ap ? "with" : "include" === ap ? null : "without"
      }
    }

    function Jp(pp, op) {
      var gp;
      const Zp = np(op);
      (0, zp.f)(pp, Vp, "explore" === op.section ? null : op.section), (0, zp.f)(pp, vp, op.sort === Ap ? null : op.sort), (0, zp.f)(pp, Sp, Zp === yp ? null : Zp), (0, zp.f)(pp, Rp, op.searchQuery), (0, zp.f)(pp, Fp, null !== (gp = rp(op.banned)) && void 0 !== gp ? gp : null), (0, zp.h)(pp, op.pageNumber)
    }

    function Lp(pp) {
      const op = new URLSearchParams;
      return Jp(op, {
        section: "explore",
        sort: Ap,
        withFeatures: "strict" === pp ? [pp] : [pp, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Op}?${op.toString()}`
    }

    function kp(pp) {
      return np(pp) === yp
    }

    function Mp(pp) {
      return null !== pp.searchQuery || "with" === pp.banned || np(pp) !== yp
    }

    function np(pp) {
      return qp.flatMap((op => {
        const gp = ip(pp, op);
        return "with" === gp ? [op] : "without" === gp ? [`-${op}`] : []
      })).join(",")
    }
    const Xp = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      mp = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Wp(pp) {
      return Math.round(100 * Math.max(0, 1 - 1 / pp))
    }

    function cp(pp, op, gp, Tp) {
      const zp = [];
      pp.isBanned && zp.push({
        tone: "warning",
        text: Tp("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Op
      } = pp;
      if (null === pp.brokenError || Op && !Op.error || zp.push({
          tone: "warning",
          text: Tp("shaderPackListing:ownerBroken"),
          detail: pp.brokenError
        }), null !== Op && void 0 !== Op && Op.error) zp.push({
        tone: "warning",
        text: Tp(op ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Zp.j)(Op.error) ? null : Op.error
      });
      else if (Op) {
        const pp = null === Op.renderNotBefore ? 0 : Op.renderNotBefore - gp,
          Zp = String(Math.ceil(pp / 6e4)),
          Dp = Tp(op ? pp > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : pp > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Zp
          });
        zp.push({
          tone: "info",
          text: Dp,
          detail: null
        })
      }
      return pp.listed || zp.push({
        tone: "info",
        text: Tp("shaderPackListing:ownerUnlisted"),
        detail: null
      }), zp
    }

    function Gp(pp) {
      return Math.max(1, Math.round(pp / 1024))
    }

    function wp(pp, op, gp) {
      return pp instanceof Tp.b && pp.errorMessageForUser ? pp.errorMessageForUser : op(gp)
    }
  },
  9249: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(64),
      Tp = gp(33);

    function zp(pp, op) {
      var gp;
      const [zp, Op] = (0, Zp.useState)(null !== (gp = Tp.j.getItem(pp)) && void 0 !== gp ? gp : op);
      return [zp, op => {
        Tp.j.setItem(pp, op), Op(op)
      }]
    }
  },
  9230: (pp, op, gp) => {
    gp.d(op, {
      A: () => Dp,
      B: () => Op,
      F: () => Zp,
      I: () => bp,
      L: () => Ip,
      M: () => vp,
      Q: () => lp,
      T: () => Bp,
      b: () => Cp,
      d: () => Up,
      e: () => ip,
      i: () => jp,
      j: () => Vp,
      m: () => qp,
      q: () => Rp,
      r: () => ap,
      t: () => Tp,
      v: () => Sp,
      w: () => zp
    });
    const Zp = ["forest", "desert", "water", "night", "cave"];
    const Tp = {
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
      zp = ["popular", "updated", "newest"],
      Op = 3,
      Dp = 32,
      ap = 300;

    function Bp(pp, op) {
      return pp.slice(0, op).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ip = 64,
      lp = 512,
      bp = 18e5;

    function jp(pp) {
      const op = pp,
        gp = null === op || void 0 === op ? void 0 : op.files;
      return "number" === typeof(null === op || void 0 === op ? void 0 : op.apiVersion) && "string" === typeof op.name && (null === op.author || "string" === typeof op.author) && (void 0 === op.keepCircleShadows || "boolean" === typeof op.keepCircleShadows) && "object" === typeof gp && null !== gp && Object.values(gp).every((pp => "string" === typeof pp))
    }

    function qp(pp, op) {
      return {
        apiVersion: op.apiVersion,
        name: pp.name,
        author: pp.ownerName,
        description: pp.description || null,
        keepCircleShadows: !0 === op.keepCircleShadows
      }
    }
    const Cp = "Bloxdhub",
      ip = "https://bloxdhub.com/shaders";

    function Up(pp) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
    }
    const rp = "Screenshot generation failed.",
      dp = "Its screenshots couldn't be generated:";

    function Vp(pp) {
      var op;
      return pp === rp || null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(dp)) && void 0 !== op && op
    }

    function vp(pp, op) {
      return `shaderPacks/${pp}/${op}.json`
    }

    function Sp(pp, op, gp, Zp) {
      return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
    }

    function Rp(pp, op, gp, Zp) {
      return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);