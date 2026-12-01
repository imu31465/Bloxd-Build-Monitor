export const id = 125;
export const ids = [125, 721];
export const modules = {
  6162: (xx, Hx, Ox) => {
    var rx = Ox(6171);

    function Kx() {}

    function hx() {}
    hx.resetWarningCache = Kx, xx.exports = function() {
      function xx(xx, Hx, Ox, Kx, hx, cx) {
        if (cx !== rx) {
          var Jx = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Jx.name = "Invariant Violation", Jx
        }
      }

      function Hx() {
        return xx
      }
      xx.isRequired = xx;
      var Ox = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: Hx,
        element: xx,
        elementType: xx,
        instanceOf: Hx,
        node: xx,
        objectOf: Hx,
        oneOf: Hx,
        oneOfType: Hx,
        shape: Hx,
        exact: Hx,
        checkPropTypes: hx,
        resetWarningCache: Kx
      };
      return Ox.PropTypes = Ox, Ox
    }
  },
  6157: (xx, Hx, Ox) => {
    xx.exports = Ox(6162)()
  },
  6171: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7908: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Dx
    });
    var rx = Ox(1844),
      Kx = Ox(1778),
      hx = Ox(1360),
      cx = Ox(7915),
      Jx = Ox(7891),
      tx = Ox(7880),
      Sx = Ox(1484);

    function Dx() {
      const {
        t: xx
      } = (0, hx.D)(), Hx = (0, rx.useNavigatePreserveSearch)();
      return (0, Jx.e)(), (0, Sx.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Sx.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Sx.jsx)(Kx.e, {
            onClick: () => {
              Hx(tx.V)
            },
            children: xx("shaderPackListing:backToPacks")
          })
        }), (0, Sx.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: xx("shaderPackListing:publishTitle")
        }), (0, Sx.jsx)(cx.ShaderPackPublishForm, {
          existing: null,
          onPublished: xx => {
            Hx((0, tx.Z)(xx.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7891: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ix,
      h: () => Xx,
      j: () => ox,
      k: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(7884),
      hx = Ox(1824),
      cx = Ox(7880),
      Jx = Ox(7900),
      tx = Ox(1289);
    const Sx = "shaderPackListingView",
      Dx = "shaderPackListingFilterOpen";

    function ox() {
      var xx;
      const [Hx, Ox] = (0, Jx.e)(Sx, Kx.C[0]);
      return [null !== (xx = Kx.C.find((xx => xx === Hx))) && void 0 !== xx ? xx : Kx.C[0], Ox]
    }

    function ix() {
      (0, rx.useEffect)((() => () => {
        window.location.pathname.startsWith(cx.V) || (0, cx.i)()
      }), [])
    }

    function Xx() {
      return (0, Jx.e)(Dx, !1)
    }

    function Ix() {
      const {
        userContext: xx,
        isUserContextUpdating: Hx
      } = (0, tx.b)(), [Ox, Kx] = (0, rx.useState)(null), cx = (0, rx.useRef)(new Set);

      function Jx(xx, Hx) {
        Kx((Ox => {
          const rx = new Set(Ox);
          return Hx ? rx.add(xx) : rx.delete(xx), rx
        }))
      }
      return (0, rx.useEffect)((() => {
        if (Hx) return;
        let Ox = !1;
        return hx.b.getFavouriteShaderPacks(xx).then((xx => {
          Ox || Kx(new Set(xx))
        })).catch((xx => {
          console.error("Failed to get favourite shader packs", xx), Ox || Kx(new Set)
        })), () => {
          Ox = !0
        }
      }), [xx, Hx]), {
        isFavourite: xx => null === Ox ? null : Ox.has(xx),
        toggle: function(Hx) {
          if (null === Ox || cx.current.has(Hx)) return;
          cx.current.add(Hx);
          const rx = !Ox.has(Hx);
          Jx(Hx, rx), (rx ? hx.b.favouriteShaderPack(xx, Hx) : hx.b.unfavouriteShaderPack(xx, Hx)).catch((xx => {
            console.error("Failed to change a favourite shader pack", xx), Jx(Hx, !rx)
          })).finally((() => {
            cx.current.delete(Hx)
          }))
        }
      }
    }
  },
  7880: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => Ax,
      F: () => dx,
      J: () => Dx,
      N: () => bx,
      Q: () => jx,
      T: () => px,
      U: () => lx,
      V: () => cx,
      X: () => ex,
      Z: () => tx,
      ab: () => Jx,
      c: () => fx,
      d: () => Fx,
      db: () => sx,
      e: () => Nx,
      fb: () => nx,
      gb: () => Tx,
      i: () => ix,
      jb: () => Gx,
      m: () => ox,
      q: () => Mx,
      s: () => Xx,
      v: () => Qx,
      y: () => Ex,
      z: () => Ix
    });
    var rx = Ox(7884),
      Kx = Ox(170),
      hx = Ox(5656);
    const cx = "/shader-packs",
      Jx = `${cx}/publish`;

    function tx(xx) {
      return `${cx}/${encodeURIComponent(xx)}`
    }
    let Sx = null;

    function Dx(xx) {
      Sx = xx
    }

    function ox() {
      return Sx
    }

    function ix() {
      Sx = null
    }

    function Xx(xx) {
      return xx.playerHasRank("developer") || xx.playerHasRank("admin")
    }
    const Ix = ["terrain", "water", "models", "sunShadows", "strict"],
      jx = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Nx(xx, Hx) {
      return xx.withFeatures.includes(Hx) ? "with" : xx.withoutFeatures.includes(Hx) ? "without" : null
    }

    function Ax(xx) {
      return null === xx ? "with" : "with" === xx ? "without" : null
    }

    function fx(xx) {
      return "with" === xx ? "only" : null === xx ? "include" : void 0
    }

    function Tx(xx, Hx) {
      const Ox = Nx(xx, Hx),
        rx = xx => xx.filter((xx => xx !== Hx));
      return {
        withFeatures: null === Ox ? [...xx.withFeatures, Hx] : rx(xx.withFeatures),
        withoutFeatures: "with" === Ox ? [...xx.withoutFeatures, Hx] : rx(xx.withoutFeatures)
      }
    }
    const ax = "section",
      Px = "sort",
      zx = "filters",
      Wx = "q",
      Yx = "banned",
      Fx = "popular",
      ux = "strict";

    function dx(xx) {
      var Hx, Ox, Kx;
      const cx = xx.get(ax),
        Jx = (null !== (Hx = xx.get(zx)) && void 0 !== Hx ? Hx : ux).split(","),
        tx = xx.get(Yx);
      return {
        section: "favourites" === cx || "mine" === cx ? cx : "explore",
        sort: null !== (Ox = rx.x.find((Hx => Hx === xx.get(Px)))) && void 0 !== Ox ? Ox : Fx,
        withFeatures: Ix.filter((xx => Jx.includes(xx) && !Jx.includes(`-${xx}`))),
        withoutFeatures: Ix.filter((xx => Jx.includes(`-${xx}`))),
        searchQuery: (null === (Kx = xx.get(Wx)) || void 0 === Kx ? void 0 : Kx.slice(0, rx.H)) || null,
        pageNumber: (0, hx.h)(xx.get(hx.d)),
        banned: "only" === tx ? "with" : "include" === tx ? null : "without"
      }
    }

    function Gx(xx, Hx) {
      var Ox;
      const rx = mx(Hx);
      (0, hx.i)(xx, ax, "explore" === Hx.section ? null : Hx.section), (0, hx.i)(xx, Px, Hx.sort === Fx ? null : Hx.sort), (0, hx.i)(xx, zx, rx === ux ? null : rx), (0, hx.i)(xx, Wx, Hx.searchQuery), (0, hx.i)(xx, Yx, null !== (Ox = fx(Hx.banned)) && void 0 !== Ox ? Ox : null), (0, hx.k)(xx, Hx.pageNumber)
    }

    function bx(xx) {
      const Hx = new URLSearchParams;
      return Gx(Hx, {
        section: "explore",
        sort: Fx,
        withFeatures: "strict" === xx ? [xx] : [xx, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${cx}?${Hx.toString()}`
    }

    function Mx(xx) {
      return mx(xx) === ux
    }

    function Qx(xx) {
      return null !== xx.searchQuery || "with" === xx.banned || mx(xx) !== ux
    }

    function mx(xx) {
      return Ix.flatMap((Hx => {
        const Ox = Nx(xx, Hx);
        return "with" === Ox ? [Hx] : "without" === Ox ? [`-${Hx}`] : []
      })).join(",")
    }
    const sx = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      nx = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function lx(xx) {
      return Math.round(100 * Math.max(0, 1 - 1 / xx))
    }

    function ex(xx, Hx, Ox, Kx) {
      const hx = [];
      xx.isBanned && hx.push({
        tone: "warning",
        text: Kx("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: cx
      } = xx;
      if (null === xx.brokenError || cx && !cx.error || hx.push({
          tone: "warning",
          text: Kx("shaderPackListing:ownerBroken"),
          detail: xx.brokenError
        }), null !== cx && void 0 !== cx && cx.error) hx.push({
        tone: "warning",
        text: Kx(Hx ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, rx.k)(cx.error) ? null : cx.error
      });
      else if (cx) {
        const xx = null === cx.renderNotBefore ? 0 : cx.renderNotBefore - Ox,
          rx = String(Math.ceil(xx / 6e4)),
          Jx = Kx(Hx ? xx > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : xx > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: rx
          });
        hx.push({
          tone: "info",
          text: Jx,
          detail: null
        })
      }
      return xx.listed || hx.push({
        tone: "info",
        text: Kx("shaderPackListing:ownerUnlisted"),
        detail: null
      }), hx
    }

    function px(xx) {
      return Math.max(1, Math.round(xx / 1024))
    }

    function Ex(xx, Hx, Ox) {
      return xx instanceof Kx.c && xx.errorMessageForUser ? xx.errorMessageForUser : Hx(Ox)
    }
  },
  7900: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(29);

    function hx(xx, Hx) {
      var Ox;
      const [hx, cx] = (0, rx.useState)(null !== (Ox = Kx.g.getItem(xx)) && void 0 !== Ox ? Ox : Hx);
      return [hx, Hx => {
        Kx.g.setItem(xx, Hx), cx(Hx)
      }]
    }
  },
  7981: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      e: () => hx
    });
    var rx = Ox(29);
    const Kx = "shaderPack";
    async function hx() {
      var xx;
      let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (xx = await rx.e.getItem(Kx, Hx)) && void 0 !== xx ? xx : null
    }
  },
  7884: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => cx,
      C: () => rx,
      E: () => ix,
      H: () => Dx,
      L: () => ax,
      O: () => ox,
      Q: () => Sx,
      e: () => Ix,
      f: () => Nx,
      i: () => jx,
      j: () => Xx,
      k: () => Tx,
      o: () => zx,
      p: () => tx,
      s: () => Kx,
      v: () => Px,
      x: () => hx,
      z: () => Jx
    });
    const rx = ["forest", "desert", "water", "night", "cave"];
    const Kx = {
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
      hx = ["popular", "updated", "newest"],
      cx = 3,
      Jx = 32,
      tx = 300;

    function Sx(xx, Hx) {
      return xx.slice(0, Hx).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Dx = 64,
      ox = 512,
      ix = 18e5;

    function Xx(xx) {
      const Hx = xx,
        Ox = null === Hx || void 0 === Hx ? void 0 : Hx.files;
      return "number" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.apiVersion) && "string" === typeof Hx.name && (null === Hx.author || "string" === typeof Hx.author) && (void 0 === Hx.keepCircleShadows || "boolean" === typeof Hx.keepCircleShadows) && "object" === typeof Ox && null !== Ox && Object.values(Ox).every((xx => "string" === typeof xx))
    }
    const Ix = "Bloxdhub",
      jx = "https://bloxdhub.com/shaders";

    function Nx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const Ax = "Screenshot generation failed.",
      fx = "Its screenshots couldn't be generated:";

    function Tx(xx) {
      var Hx;
      return xx === Ax || null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.startsWith(fx)) && void 0 !== Hx && Hx
    }

    function ax(xx, Hx) {
      return `shaderPacks/${xx}/${Hx}.json`
    }

    function Px(xx, Hx, Ox, rx) {
      return null === Hx.renderId ? zx(xx, Hx.baselineVersion, Ox, rx) : `${xx}/${function(xx,Hx,Ox,rx){return`shaderPacks/${xx}/${Hx}/${Ox}-${rx}.webp`}(Hx.packId,Hx.renderId,Ox,rx)}`
    }

    function zx(xx, Hx, Ox, rx) {
      return `${xx}/${function(xx,Hx,Ox){return`shaderPacks/baseline/${xx}/${Hx}-${Ox}.webp`}(Hx,Ox,rx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);