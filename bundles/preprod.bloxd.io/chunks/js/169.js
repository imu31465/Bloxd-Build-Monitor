export const id = 169;
export const ids = [169];
export const modules = {
  8991: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => hx,
      h: () => Px,
      i: () => px,
      k: () => Zx
    });
    var Kx = Hx(76),
      rx = Hx(8978),
      vx = Hx(1834),
      Bx = Hx(8972),
      ox = Hx(8996),
      fx = Hx(1326);
    const cx = "shaderPackListingView",
      Tx = "shaderPackListingFilterOpen";

    function px() {
      var xx;
      const [Ex, Hx] = (0, ox.c)(cx, rx.K[0]);
      return [null !== (xx = rx.K.find((xx => xx === Ex))) && void 0 !== xx ? xx : rx.K[0], Hx]
    }

    function hx() {
      (0, Kx.useEffect)((() => () => {
        window.location.pathname.startsWith(Bx.db) || (0, Bx.n)()
      }), [])
    }

    function Px() {
      return (0, ox.c)(Tx, !1)
    }

    function Zx() {
      const {
        userContext: xx,
        isUserContextUpdating: Ex
      } = (0, fx.c)(), [Hx, rx] = (0, Kx.useState)(null), Bx = (0, Kx.useRef)(new Set);

      function ox(xx, Ex) {
        rx((Hx => {
          const Kx = new Set(Hx);
          return Ex ? Kx.add(xx) : Kx.delete(xx), Kx
        }))
      }
      return (0, Kx.useEffect)((() => {
        if (Ex) return;
        let Hx = !1;
        return vx.d.getFavouriteShaderPacks(xx).then((xx => {
          Hx || rx(new Set(xx))
        })).catch((xx => {
          console.error("Failed to get favourite shader packs", xx), Hx || rx(new Set)
        })), () => {
          Hx = !0
        }
      }), [xx, Ex]), {
        isFavourite: xx => null === Hx ? null : Hx.has(xx),
        toggle: function(Ex) {
          if (null === Hx || Bx.current.has(Ex)) return;
          Bx.current.add(Ex);
          const Kx = !Hx.has(Ex);
          ox(Ex, Kx), (Kx ? vx.d.favouriteShaderPack(xx, Ex) : vx.d.unfavouriteShaderPack(xx, Ex)).catch((xx => {
            console.error("Failed to change a favourite shader pack", xx), ox(Ex, !Kx)
          })).finally((() => {
            Bx.current.delete(Ex)
          }))
        }
      }
    }
  },
  8972: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      $: () => Ix,
      D: () => Ux,
      G: () => Zx,
      K: () => Sx,
      N: () => nx,
      R: () => Tx,
      V: () => Dx,
      Y: () => jx,
      Z: () => yx,
      c: () => dx,
      db: () => Bx,
      eb: () => lx,
      g: () => bx,
      ib: () => fx,
      k: () => Yx,
      mb: () => ox,
      n: () => hx,
      qb: () => gx,
      r: () => px,
      t: () => Fx,
      tb: () => Vx,
      ub: () => Gx,
      wb: () => wx,
      x: () => Px,
      z: () => Xx
    });
    var Kx = Hx(8978),
      rx = Hx(727),
      vx = Hx(6455);
    const Bx = "/shader-packs",
      ox = `${Bx}/publish`;

    function fx(xx) {
      return `${Bx}/${encodeURIComponent(xx)}`
    }
    let cx = null;

    function Tx(xx) {
      cx = xx
    }

    function px() {
      return cx
    }

    function hx() {
      cx = null
    }

    function Px(xx) {
      return xx.playerHasRank("developer") || xx.playerHasRank("admin")
    }
    const Zx = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      jx = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Yx(xx, Ex) {
      return xx.withFeatures.includes(Ex) ? "with" : xx.withoutFeatures.includes(Ex) ? "without" : null
    }

    function Sx(xx) {
      return null === xx ? "with" : "with" === xx ? "without" : null
    }

    function dx(xx) {
      return "with" === xx ? "only" : null === xx ? "include" : void 0
    }

    function Gx(xx, Ex) {
      const Hx = Yx(xx, Ex),
        Kx = xx => xx.filter((xx => xx !== Ex));
      return {
        withFeatures: null === Hx ? [...xx.withFeatures, Ex] : Kx(xx.withFeatures),
        withoutFeatures: "with" === Hx ? [...xx.withoutFeatures, Ex] : Kx(xx.withoutFeatures)
      }
    }
    const ux = "section",
      ax = "sort",
      Rx = "filters",
      tx = "q",
      Ax = "banned",
      bx = "popular",
      Qx = "strict";

    function nx(xx) {
      var Ex, Hx, rx;
      const Bx = xx.get(ux),
        ox = (null !== (Ex = xx.get(Rx)) && void 0 !== Ex ? Ex : Qx).split(","),
        fx = xx.get(Ax);
      return {
        section: "favourites" === Bx || "mine" === Bx ? Bx : "explore",
        sort: null !== (Hx = Kx.A.find((Ex => Ex === xx.get(ax)))) && void 0 !== Hx ? Hx : bx,
        withFeatures: Zx.filter((xx => ox.includes(xx) && !ox.includes(`-${xx}`))),
        withoutFeatures: Zx.filter((xx => ox.includes(`-${xx}`))),
        searchQuery: (null === (rx = xx.get(tx)) || void 0 === rx ? void 0 : rx.slice(0, Kx.P)) || null,
        pageNumber: (0, vx.i)(xx.get(vx.e)),
        banned: "only" === fx ? "with" : "include" === fx ? null : "without"
      }
    }

    function wx(xx, Ex) {
      var Hx;
      const Kx = qx(Ex);
      (0, vx.m)(xx, ux, "explore" === Ex.section ? null : Ex.section), (0, vx.m)(xx, ax, Ex.sort === bx ? null : Ex.sort), (0, vx.m)(xx, Rx, Kx === Qx ? null : Kx), (0, vx.m)(xx, tx, Ex.searchQuery), (0, vx.m)(xx, Ax, null !== (Hx = dx(Ex.banned)) && void 0 !== Hx ? Hx : null), (0, vx.o)(xx, Ex.pageNumber)
    }

    function Dx(xx) {
      const Ex = new URLSearchParams;
      return wx(Ex, {
        section: "explore",
        sort: bx,
        withFeatures: "strict" === xx ? [xx] : [xx, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Bx}?${Ex.toString()}`
    }

    function Fx(xx) {
      return qx(xx) === Qx
    }

    function Xx(xx) {
      return null !== xx.searchQuery || "with" === xx.banned || qx(xx) !== Qx
    }

    function qx(xx) {
      return Zx.flatMap((Ex => {
        const Hx = Yx(xx, Ex);
        return "with" === Hx ? [Ex] : "without" === Hx ? [`-${Ex}`] : []
      })).join(",")
    }
    const gx = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Vx = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ix(xx) {
      return Math.round(100 * Math.max(0, 1 - 1 / xx))
    }

    function lx(xx, Ex, Hx, rx) {
      const vx = [];
      xx.isBanned && vx.push({
        tone: "warning",
        text: rx("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Bx
      } = xx;
      if (null === xx.brokenError || Bx && !Bx.error || vx.push({
          tone: "warning",
          text: rx("shaderPackListing:ownerBroken"),
          detail: xx.brokenError
        }), null !== Bx && void 0 !== Bx && Bx.error) vx.push({
        tone: "warning",
        text: rx(Ex ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Kx.p)(Bx.error) ? null : Bx.error
      });
      else if (Bx) {
        const xx = null === Bx.renderNotBefore ? 0 : Bx.renderNotBefore - Hx,
          Kx = String(Math.ceil(xx / 6e4)),
          ox = rx(Ex ? xx > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : xx > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Kx
          });
        vx.push({
          tone: "info",
          text: ox,
          detail: null
        })
      }
      return xx.listed || vx.push({
        tone: "info",
        text: rx("shaderPackListing:ownerUnlisted"),
        detail: null
      }), vx
    }

    function yx(xx) {
      return Math.max(1, Math.round(xx / 1024))
    }

    function Ux(xx, Ex, Hx) {
      return xx instanceof rx.c && xx.errorMessageForUser ? xx.errorMessageForUser : Ex(Hx)
    }
  },
  8996: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(42);

    function vx(xx, Ex) {
      var Hx;
      const [vx, Bx] = (0, Kx.useState)(null !== (Hx = rx.j.getItem(xx)) && void 0 !== Hx ? Hx : Ex);
      return [vx, Ex => {
        rx.j.setItem(xx, Ex), Bx(Ex)
      }]
    }
  },
  8978: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => vx,
      D: () => ox,
      G: () => Bx,
      K: () => Kx,
      M: () => hx,
      P: () => Tx,
      R: () => ax,
      T: () => px,
      W: () => cx,
      e: () => jx,
      i: () => Sx,
      j: () => Yx,
      n: () => Px,
      p: () => ux,
      q: () => Zx,
      s: () => tx,
      u: () => fx,
      w: () => rx,
      z: () => Rx
    });
    const Kx = ["forest", "desert", "water", "night", "cave"];
    const rx = {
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
      vx = ["popular", "updated", "newest"],
      Bx = 3,
      ox = 32,
      fx = 300;

    function cx(xx, Ex) {
      return xx.slice(0, Ex).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Tx = 64,
      px = 512,
      hx = 18e5;

    function Px(xx) {
      const Ex = xx,
        Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
      return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof Hx && null !== Hx && Object.values(Hx).every((xx => "string" === typeof xx))
    }

    function Zx(xx, Ex) {
      return {
        apiVersion: Ex.apiVersion,
        name: xx.name,
        author: xx.ownerName,
        description: xx.description || null,
        keepCircleShadows: !0 === Ex.keepCircleShadows
      }
    }
    const jx = "Bloxdhub",
      Yx = "https://bloxdhub.com/shaders";

    function Sx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const dx = "Screenshot generation failed.",
      Gx = "Its screenshots couldn't be generated:";

    function ux(xx) {
      var Ex;
      return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
    }

    function ax(xx, Ex) {
      return `shaderPacks/${xx}/${Ex}.json`
    }

    function Rx(xx, Ex, Hx, Kx) {
      return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
    }

    function tx(xx, Ex, Hx, Kx) {
      return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);