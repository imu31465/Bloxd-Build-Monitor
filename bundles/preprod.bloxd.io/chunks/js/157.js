export const id = 157;
export const ids = [157];
export const modules = {
  8959: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt,
      f: () => Ot,
      h: () => mt,
      i: () => rt
    });
    var Lt = ht(64),
      Rt = ht(8950),
      At = ht(1823),
      bt = ht(8947),
      Ut = ht(8963),
      Gt = ht(1345);
    const et = "shaderPackListingView",
      kt = "shaderPackListingFilterOpen";

    function mt() {
      var tt;
      const [pt, ht] = (0, Ut.d)(et, Rt.F[0]);
      return [null !== (tt = Rt.F.find((tt => tt === pt))) && void 0 !== tt ? tt : Rt.F[0], ht]
    }

    function Tt() {
      (0, Lt.useEffect)((() => () => {
        window.location.pathname.startsWith(bt.Q) || (0, bt.j)()
      }), [])
    }

    function Ot() {
      return (0, Ut.d)(kt, !1)
    }

    function rt() {
      const {
        userContext: tt,
        isUserContextUpdating: pt
      } = (0, Gt.d)(), [ht, Rt] = (0, Lt.useState)(null), bt = (0, Lt.useRef)(new Set);

      function Ut(tt, pt) {
        Rt((ht => {
          const Lt = new Set(ht);
          return pt ? Lt.add(tt) : Lt.delete(tt), Lt
        }))
      }
      return (0, Lt.useEffect)((() => {
        if (pt) return;
        let ht = !1;
        return At.d.getFavouriteShaderPacks(tt).then((tt => {
          ht || Rt(new Set(tt))
        })).catch((tt => {
          console.error("Failed to get favourite shader packs", tt), ht || Rt(new Set)
        })), () => {
          ht = !0
        }
      }), [tt, pt]), {
        isFavourite: tt => null === ht ? null : ht.has(tt),
        toggle: function(pt) {
          if (null === ht || bt.current.has(pt)) return;
          bt.current.add(pt);
          const Lt = !ht.has(pt);
          Ut(pt, Lt), (Lt ? At.d.favouriteShaderPack(tt, pt) : At.d.unfavouriteShaderPack(tt, pt)).catch((tt => {
            console.error("Failed to change a favourite shader pack", tt), Ut(pt, !Lt)
          })).finally((() => {
            bt.current.delete(pt)
          }))
        }
      }
    }
  },
  8947: (tt, pt, ht) => {
    ht.d(pt, {
      D: () => kt,
      G: () => Xt,
      I: () => ft,
      K: () => nt,
      N: () => gt,
      Q: () => bt,
      R: () => Ft,
      V: () => Gt,
      W: () => Ut,
      _: () => ut,
      cb: () => Pt,
      d: () => qt,
      f: () => Mt,
      fb: () => ot,
      h: () => Kt,
      ib: () => lt,
      j: () => Tt,
      m: () => mt,
      p: () => st,
      t: () => Ot,
      u: () => dt,
      v: () => vt,
      w: () => rt,
      x: () => it,
      z: () => jt
    });
    var Lt = ht(8950),
      Rt = ht(707),
      At = ht(6486);
    const bt = "/shader-packs",
      Ut = `${bt}/publish`;

    function Gt(tt) {
      return `${bt}/${encodeURIComponent(tt)}`
    }
    let et = null;

    function kt(tt) {
      et = tt
    }

    function mt() {
      return et
    }

    function Tt() {
      et = null
    }

    function Ot(tt) {
      return tt.playerHasRank("developer") || tt.playerHasRank("admin")
    }
    const rt = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ft = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Kt(tt, pt) {
      return tt.withFeatures.includes(pt) ? "with" : tt.withoutFeatures.includes(pt) ? "without" : null
    }

    function it(tt) {
      return null === tt ? "with" : "with" === tt ? "without" : null
    }

    function qt(tt) {
      return "with" === tt ? "only" : null === tt ? "include" : void 0
    }

    function ot(tt, pt) {
      const ht = Kt(tt, pt),
        Lt = tt => tt.filter((tt => tt !== pt));
      return {
        withFeatures: null === ht ? [...tt.withFeatures, pt] : Lt(tt.withFeatures),
        withoutFeatures: "with" === ht ? [...tt.withoutFeatures, pt] : Lt(tt.withoutFeatures)
      }
    }
    const It = "section",
      Qt = "sort",
      Yt = "filters",
      Bt = "q",
      Dt = "banned",
      Mt = "popular",
      Ct = "strict";

    function jt(tt) {
      var pt, ht, Rt;
      const bt = tt.get(It),
        Ut = (null !== (pt = tt.get(Yt)) && void 0 !== pt ? pt : Ct).split(","),
        Gt = tt.get(Dt);
      return {
        section: "favourites" === bt || "mine" === bt ? bt : "explore",
        sort: null !== (ht = Lt.v.find((pt => pt === tt.get(Qt)))) && void 0 !== ht ? ht : Mt,
        withFeatures: rt.filter((tt => Ut.includes(tt) && !Ut.includes(`-${tt}`))),
        withoutFeatures: rt.filter((tt => Ut.includes(`-${tt}`))),
        searchQuery: (null === (Rt = tt.get(Bt)) || void 0 === Rt ? void 0 : Rt.slice(0, Lt.L)) || null,
        pageNumber: (0, At.f)(tt.get(At.b)),
        banned: "only" === Gt ? "with" : "include" === Gt ? null : "without"
      }
    }

    function lt(tt, pt) {
      var ht;
      const Lt = Wt(pt);
      (0, At.h)(tt, It, "explore" === pt.section ? null : pt.section), (0, At.h)(tt, Qt, pt.sort === Mt ? null : pt.sort), (0, At.h)(tt, Yt, Lt === Ct ? null : Lt), (0, At.h)(tt, Bt, pt.searchQuery), (0, At.h)(tt, Dt, null !== (ht = qt(pt.banned)) && void 0 !== ht ? ht : null), (0, At.k)(tt, pt.pageNumber)
    }

    function Xt(tt) {
      const pt = new URLSearchParams;
      return lt(pt, {
        section: "explore",
        sort: Mt,
        withFeatures: "strict" === tt ? [tt] : [tt, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${bt}?${pt.toString()}`
    }

    function st(tt) {
      return Wt(tt) === Ct
    }

    function dt(tt) {
      return null !== tt.searchQuery || "with" === tt.banned || Wt(tt) !== Ct
    }

    function Wt(tt) {
      return rt.flatMap((pt => {
        const ht = Kt(tt, pt);
        return "with" === ht ? [pt] : "without" === ht ? [`-${pt}`] : []
      })).join(",")
    }
    const ut = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Pt = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function gt(tt) {
      return Math.round(100 * Math.max(0, 1 - 1 / tt))
    }

    function Ft(tt, pt, ht, Rt) {
      const At = [];
      tt.isBanned && At.push({
        tone: "warning",
        text: Rt("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: bt
      } = tt;
      if (null === tt.brokenError || bt && !bt.error || At.push({
          tone: "warning",
          text: Rt("shaderPackListing:ownerBroken"),
          detail: tt.brokenError
        }), null !== bt && void 0 !== bt && bt.error) At.push({
        tone: "warning",
        text: Rt(pt ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Lt.k)(bt.error) ? null : bt.error
      });
      else if (bt) {
        const tt = null === bt.renderNotBefore ? 0 : bt.renderNotBefore - ht,
          Lt = String(Math.ceil(tt / 6e4)),
          Ut = Rt(pt ? tt > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : tt > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Lt
          });
        At.push({
          tone: "info",
          text: Ut,
          detail: null
        })
      }
      return tt.listed || At.push({
        tone: "info",
        text: Rt("shaderPackListing:ownerUnlisted"),
        detail: null
      }), At
    }

    function nt(tt) {
      return Math.max(1, Math.round(tt / 1024))
    }

    function vt(tt, pt, ht) {
      return tt instanceof Rt.b && tt.errorMessageForUser ? tt.errorMessageForUser : pt(ht)
    }
  },
  8963: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(64),
      Rt = ht(39);

    function At(tt, pt) {
      var ht;
      const [At, bt] = (0, Lt.useState)(null !== (ht = Rt.g.getItem(tt)) && void 0 !== ht ? ht : pt);
      return [At, pt => {
        Rt.g.setItem(tt, pt), bt(pt)
      }]
    }
  },
  8950: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => bt,
      F: () => Lt,
      I: () => Tt,
      L: () => kt,
      P: () => Qt,
      Q: () => mt,
      R: () => et,
      b: () => ft,
      c: () => it,
      g: () => Kt,
      h: () => Ot,
      k: () => It,
      o: () => rt,
      q: () => Bt,
      s: () => Gt,
      t: () => Rt,
      u: () => Yt,
      v: () => At,
      z: () => Ut
    });
    const Lt = ["forest", "desert", "water", "night", "cave"];
    const Rt = {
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
      At = ["popular", "updated", "newest"],
      bt = 3,
      Ut = 32,
      Gt = 300;

    function et(tt, pt) {
      return tt.slice(0, pt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const kt = 64,
      mt = 512,
      Tt = 18e5;

    function Ot(tt) {
      const pt = tt,
        ht = null === pt || void 0 === pt ? void 0 : pt.files;
      return "number" === typeof(null === pt || void 0 === pt ? void 0 : pt.apiVersion) && "string" === typeof pt.name && (null === pt.author || "string" === typeof pt.author) && (void 0 === pt.keepCircleShadows || "boolean" === typeof pt.keepCircleShadows) && "object" === typeof ht && null !== ht && Object.values(ht).every((tt => "string" === typeof tt))
    }

    function rt(tt, pt) {
      return {
        apiVersion: pt.apiVersion,
        name: tt.name,
        author: tt.ownerName,
        description: tt.description || null,
        keepCircleShadows: !0 === pt.keepCircleShadows
      }
    }
    const ft = "Bloxdhub",
      Kt = "https://bloxdhub.com/shaders";

    function it(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const qt = "Screenshot generation failed.",
      ot = "Its screenshots couldn't be generated:";

    function It(tt) {
      var pt;
      return tt === qt || null !== (pt = null === tt || void 0 === tt ? void 0 : tt.startsWith(ot)) && void 0 !== pt && pt
    }

    function Qt(tt, pt) {
      return `shaderPacks/${tt}/${pt}.json`
    }

    function Yt(tt, pt, ht, Lt) {
      return null === pt.renderId ? Bt(tt, pt.baselineVersion, ht, Lt) : `${tt}/${function(tt,pt,ht,Lt){return`shaderPacks/${tt}/${pt}/${ht}-${Lt}.webp`}(pt.packId,pt.renderId,ht,Lt)}`
    }

    function Bt(tt, pt, ht, Lt) {
      return `${tt}/${function(tt,pt,ht){return`shaderPacks/baseline/${tt}/${pt}-${ht}.webp`}(pt,ht,Lt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);