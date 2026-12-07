export const id = 156;
export const ids = [156];
export const modules = {
  8652: (xx, px, gx) => {
    gx.d(px, {
      b: () => ax,
      d: () => wx,
      h: () => sx,
      j: () => Nx
    });
    var Zx = gx(74),
      Px = gx(8645),
      Ux = gx(1834),
      bx = gx(8642),
      Fx = gx(8656),
      fx = gx(1369);
    const zx = "shaderPackListingView",
      kx = "shaderPackListingFilterOpen";

    function sx() {
      var xx;
      const [px, gx] = (0, Fx.b)(zx, Px.G[0]);
      return [null !== (xx = Px.G.find((xx => xx === px))) && void 0 !== xx ? xx : Px.G[0], gx]
    }

    function ax() {
      (0, Zx.useEffect)((() => () => {
        window.location.pathname.startsWith(bx.$) || (0, bx.k)()
      }), [])
    }

    function wx() {
      return (0, Fx.b)(kx, !1)
    }

    function Nx() {
      const {
        userContext: xx,
        isUserContextUpdating: px
      } = (0, fx.c)(), [gx, Px] = (0, Zx.useState)(null), bx = (0, Zx.useRef)(new Set);

      function Fx(xx, px) {
        Px((gx => {
          const Zx = new Set(gx);
          return px ? Zx.add(xx) : Zx.delete(xx), Zx
        }))
      }
      return (0, Zx.useEffect)((() => {
        if (px) return;
        let gx = !1;
        return Ux.e.getFavouriteShaderPacks(xx).then((xx => {
          gx || Px(new Set(xx))
        })).catch((xx => {
          console.error("Failed to get favourite shader packs", xx), gx || Px(new Set)
        })), () => {
          gx = !0
        }
      }), [xx, px]), {
        isFavourite: xx => null === gx ? null : gx.has(xx),
        toggle: function(px) {
          if (null === gx || bx.current.has(px)) return;
          bx.current.add(px);
          const Zx = !gx.has(px);
          Fx(px, Zx), (Zx ? Ux.e.favouriteShaderPack(xx, px) : Ux.e.unfavouriteShaderPack(xx, px)).catch((xx => {
            console.error("Failed to change a favourite shader pack", xx), Fx(px, !Zx)
          })).finally((() => {
            bx.current.delete(px)
          }))
        }
      }
    }
  },
  8642: (xx, px, gx) => {
    gx.d(px, {
      $: () => bx,
      B: () => Nx,
      F: () => cx,
      H: () => Cx,
      K: () => kx,
      O: () => Bx,
      S: () => lx,
      W: () => Wx,
      Y: () => Qx,
      ab: () => Kx,
      bb: () => fx,
      db: () => Fx,
      e: () => vx,
      fb: () => Dx,
      g: () => Lx,
      h: () => Ix,
      ib: () => Jx,
      k: () => ax,
      mb: () => dx,
      o: () => sx,
      ob: () => Hx,
      s: () => ex,
      v: () => wx,
      x: () => Xx,
      y: () => tx
    });
    var Zx = gx(8645),
      Px = gx(739),
      Ux = gx(6146);
    const bx = "/shader-packs",
      Fx = `${bx}/publish`;

    function fx(xx) {
      return `${bx}/${encodeURIComponent(xx)}`
    }
    let zx = null;

    function kx(xx) {
      zx = xx
    }

    function sx() {
      return zx
    }

    function ax() {
      zx = null
    }

    function wx(xx) {
      return xx.playerHasRank("developer") || xx.playerHasRank("admin")
    }
    const Nx = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      lx = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ix(xx, px) {
      return xx.withFeatures.includes(px) ? "with" : xx.withoutFeatures.includes(px) ? "without" : null
    }

    function cx(xx) {
      return null === xx ? "with" : "with" === xx ? "without" : null
    }

    function vx(xx) {
      return "with" === xx ? "only" : null === xx ? "include" : void 0
    }

    function dx(xx, px) {
      const gx = Ix(xx, px),
        Zx = xx => xx.filter((xx => xx !== px));
      return {
        withFeatures: null === gx ? [...xx.withFeatures, px] : Zx(xx.withFeatures),
        withoutFeatures: "with" === gx ? [...xx.withoutFeatures, px] : Zx(xx.withoutFeatures)
      }
    }
    const Yx = "section",
      qx = "sort",
      hx = "filters",
      nx = "q",
      ox = "banned",
      Lx = "popular",
      Tx = "strict";

    function Cx(xx) {
      var px, gx, Px;
      const bx = xx.get(Yx),
        Fx = (null !== (px = xx.get(hx)) && void 0 !== px ? px : Tx).split(","),
        fx = xx.get(ox);
      return {
        section: "favourites" === bx || "mine" === bx ? bx : "explore",
        sort: null !== (gx = Zx.A.find((px => px === xx.get(qx)))) && void 0 !== gx ? gx : Lx,
        withFeatures: Nx.filter((xx => Fx.includes(xx) && !Fx.includes(`-${xx}`))),
        withoutFeatures: Nx.filter((xx => Fx.includes(`-${xx}`))),
        searchQuery: (null === (Px = xx.get(nx)) || void 0 === Px ? void 0 : Px.slice(0, Zx.M)) || null,
        pageNumber: (0, Ux.e)(xx.get(Ux.d)),
        banned: "only" === fx ? "with" : "include" === fx ? null : "without"
      }
    }

    function Hx(xx, px) {
      var gx;
      const Zx = yx(px);
      (0, Ux.f)(xx, Yx, "explore" === px.section ? null : px.section), (0, Ux.f)(xx, qx, px.sort === Lx ? null : px.sort), (0, Ux.f)(xx, hx, Zx === Tx ? null : Zx), (0, Ux.f)(xx, nx, px.searchQuery), (0, Ux.f)(xx, ox, null !== (gx = vx(px.banned)) && void 0 !== gx ? gx : null), (0, Ux.j)(xx, px.pageNumber)
    }

    function Bx(xx) {
      const px = new URLSearchParams;
      return Hx(px, {
        section: "explore",
        sort: Lx,
        withFeatures: "strict" === xx ? [xx] : [xx, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${bx}?${px.toString()}`
    }

    function ex(xx) {
      return yx(xx) === Tx
    }

    function Xx(xx) {
      return null !== xx.searchQuery || "with" === xx.banned || yx(xx) !== Tx
    }

    function yx(xx) {
      return Nx.flatMap((px => {
        const gx = Ix(xx, px);
        return "with" === gx ? [px] : "without" === gx ? [`-${px}`] : []
      })).join(",")
    }
    const Dx = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Jx = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Qx(xx) {
      return Math.round(100 * Math.max(0, 1 - 1 / xx))
    }

    function Kx(xx, px, gx, Px) {
      const Ux = [];
      xx.isBanned && Ux.push({
        tone: "warning",
        text: Px("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: bx
      } = xx;
      if (null === xx.brokenError || bx && !bx.error || Ux.push({
          tone: "warning",
          text: Px("shaderPackListing:ownerBroken"),
          detail: xx.brokenError
        }), null !== bx && void 0 !== bx && bx.error) Ux.push({
        tone: "warning",
        text: Px(px ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Zx.o)(bx.error) ? null : bx.error
      });
      else if (bx) {
        const xx = null === bx.renderNotBefore ? 0 : bx.renderNotBefore - gx,
          Zx = String(Math.ceil(xx / 6e4)),
          Fx = Px(px ? xx > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : xx > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Zx
          });
        Ux.push({
          tone: "info",
          text: Fx,
          detail: null
        })
      }
      return xx.listed || Ux.push({
        tone: "info",
        text: Px("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Ux
    }

    function Wx(xx) {
      return Math.max(1, Math.round(xx / 1024))
    }

    function tx(xx, px, gx) {
      return xx instanceof Px.b && xx.errorMessageForUser ? xx.errorMessageForUser : px(gx)
    }
  },
  8656: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(74),
      Px = gx(47);

    function Ux(xx, px) {
      var gx;
      const [Ux, bx] = (0, Zx.useState)(null !== (gx = Px.e.getItem(xx)) && void 0 !== gx ? gx : px);
      return [Ux, px => {
        Px.e.setItem(xx, px), bx(px)
      }]
    }
  },
  8645: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ux,
      E: () => Fx,
      F: () => bx,
      G: () => Zx,
      K: () => ax,
      M: () => kx,
      Q: () => qx,
      U: () => sx,
      Y: () => zx,
      e: () => lx,
      i: () => cx,
      j: () => Ix,
      n: () => wx,
      o: () => Yx,
      q: () => Nx,
      s: () => nx,
      u: () => fx,
      w: () => Px,
      x: () => hx
    });
    const Zx = ["forest", "desert", "water", "night", "cave"];
    const Px = {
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
      Ux = ["popular", "updated", "newest"],
      bx = 3,
      Fx = 32,
      fx = 300;

    function zx(xx, px) {
      return xx.slice(0, px).replace(/[\uD800-\uDBFF]$/, "")
    }
    const kx = 64,
      sx = 512,
      ax = 18e5;

    function wx(xx) {
      const px = xx,
        gx = null === px || void 0 === px ? void 0 : px.files;
      return "number" === typeof(null === px || void 0 === px ? void 0 : px.apiVersion) && "string" === typeof px.name && (null === px.author || "string" === typeof px.author) && (void 0 === px.keepCircleShadows || "boolean" === typeof px.keepCircleShadows) && "object" === typeof gx && null !== gx && Object.values(gx).every((xx => "string" === typeof xx))
    }

    function Nx(xx, px) {
      return {
        apiVersion: px.apiVersion,
        name: xx.name,
        author: xx.ownerName,
        description: xx.description || null,
        keepCircleShadows: !0 === px.keepCircleShadows
      }
    }
    const lx = "Bloxdhub",
      Ix = "https://bloxdhub.com/shaders";

    function cx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const vx = "Screenshot generation failed.",
      dx = "Its screenshots couldn't be generated:";

    function Yx(xx) {
      var px;
      return xx === vx || null !== (px = null === xx || void 0 === xx ? void 0 : xx.startsWith(dx)) && void 0 !== px && px
    }

    function qx(xx, px) {
      return `shaderPacks/${xx}/${px}.json`
    }

    function hx(xx, px, gx, Zx) {
      return null === px.renderId ? nx(xx, px.baselineVersion, gx, Zx) : `${xx}/${function(xx,px,gx,Zx){return`shaderPacks/${xx}/${px}/${gx}-${Zx}.webp`}(px.packId,px.renderId,gx,Zx)}`
    }

    function nx(xx, px, gx, Zx) {
      return `${xx}/${function(xx,px,gx){return`shaderPacks/baseline/${xx}/${px}-${gx}.webp`}(px,gx,Zx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);