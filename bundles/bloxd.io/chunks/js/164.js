export const id = 164;
export const ids = [164];
export const modules = {
  8705: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => uf,
      g: () => Df,
      h: () => Xf
    });
    var bf = If(77),
      ef = If(8693),
      Lf = If(1827),
      nf = If(8689),
      Ef = If(8710),
      af = If(1299);
    const df = "shaderPackListingView",
      sf = "shaderPackListingFilterOpen";

    function Df() {
      var ff;
      const [tf, If] = (0, Ef.d)(df, ef.L[0]);
      return [null !== (ff = ef.L.find((ff => ff === tf))) && void 0 !== ff ? ff : ef.L[0], If]
    }

    function zf() {
      (0, bf.useEffect)((() => () => {
        window.location.pathname.startsWith(nf.U) || (0, nf.n)()
      }), [])
    }

    function uf() {
      return (0, Ef.d)(sf, !1)
    }

    function Xf() {
      const {
        userContext: ff,
        isUserContextUpdating: tf
      } = (0, af.c)(), [If, ef] = (0, bf.useState)(null), nf = (0, bf.useRef)(new Set);

      function Ef(ff, tf) {
        ef((If => {
          const bf = new Set(If);
          return tf ? bf.add(ff) : bf.delete(ff), bf
        }))
      }
      return (0, bf.useEffect)((() => {
        if (tf) return;
        let If = !1;
        return Lf.d.getFavouriteShaderPacks(ff).then((ff => {
          If || ef(new Set(ff))
        })).catch((ff => {
          console.error("Failed to get favourite shader packs", ff), If || ef(new Set)
        })), () => {
          If = !0
        }
      }), [ff, tf]), {
        isFavourite: ff => null === If ? null : If.has(ff),
        toggle: function(tf) {
          if (null === If || nf.current.has(tf)) return;
          nf.current.add(tf);
          const bf = !If.has(tf);
          Ef(tf, bf), (bf ? Lf.d.favouriteShaderPack(ff, tf) : Lf.d.unfavouriteShaderPack(ff, tf)).catch((ff => {
            console.error("Failed to change a favourite shader pack", ff), Ef(tf, !bf)
          })).finally((() => {
            nf.current.delete(tf)
          }))
        }
      }
    }
  },
  8689: (ff, tf, If) => {
    If.d(tf, {
      B: () => Vf,
      C: () => vf,
      D: () => Xf,
      G: () => wf,
      K: () => Qf,
      N: () => sf,
      Q: () => Af,
      R: () => of,
      S: () => hf,
      T: () => yf,
      U: () => nf,
      X: () => mf,
      _: () => af,
      cb: () => Ef,
      d: () => Uf,
      g: () => lf,
      gb: () => Rf,
      hb: () => Pf,
      j: () => Cf,
      kb: () => Jf,
      mb: () => Yf,
      n: () => zf,
      q: () => Df,
      u: () => Sf,
      y: () => uf
    });
    var bf = If(8693),
      ef = If(723),
      Lf = If(6313);
    const nf = "/shader-packs",
      Ef = `${nf}/publish`;

    function af(ff) {
      return `${nf}/${encodeURIComponent(ff)}`
    }
    let df = null;

    function sf(ff) {
      df = ff
    }

    function Df() {
      return df
    }

    function zf() {
      df = null
    }

    function uf(ff) {
      return ff.playerHasRank("developer") || ff.playerHasRank("admin")
    }
    const Xf = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      of = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Cf(ff, tf) {
      return ff.withFeatures.includes(tf) ? "with" : ff.withoutFeatures.includes(tf) ? "without" : null
    }

    function wf(ff) {
      return null === ff ? "with" : "with" === ff ? "without" : null
    }

    function Uf(ff) {
      return "with" === ff ? "only" : null === ff ? "include" : void 0
    }

    function Jf(ff, tf) {
      const If = Cf(ff, tf),
        bf = ff => ff.filter((ff => ff !== tf));
      return {
        withFeatures: null === If ? [...ff.withFeatures, tf] : bf(ff.withFeatures),
        withoutFeatures: "with" === If ? [...ff.withoutFeatures, tf] : bf(ff.withoutFeatures)
      }
    }
    const rf = "section",
      Tf = "sort",
      Of = "filters",
      kf = "q",
      Kf = "banned",
      lf = "popular",
      Bf = "strict";

    function Qf(ff) {
      var tf, If, ef;
      const nf = ff.get(rf),
        Ef = (null !== (tf = ff.get(Of)) && void 0 !== tf ? tf : Bf).split(","),
        af = ff.get(Kf);
      return {
        section: "favourites" === nf || "mine" === nf ? nf : "explore",
        sort: null !== (If = bf.G.find((tf => tf === ff.get(Tf)))) && void 0 !== If ? If : lf,
        withFeatures: Xf.filter((ff => Ef.includes(ff) && !Ef.includes(`-${ff}`))),
        withoutFeatures: Xf.filter((ff => Ef.includes(`-${ff}`))),
        searchQuery: (null === (ef = ff.get(kf)) || void 0 === ef ? void 0 : ef.slice(0, bf.Q)) || null,
        pageNumber: (0, Lf.e)(ff.get(Lf.b)),
        banned: "only" === af ? "with" : "include" === af ? null : "without"
      }
    }

    function Yf(ff, tf) {
      var If;
      const bf = jf(tf);
      (0, Lf.i)(ff, rf, "explore" === tf.section ? null : tf.section), (0, Lf.i)(ff, Tf, tf.sort === lf ? null : tf.sort), (0, Lf.i)(ff, Of, bf === Bf ? null : bf), (0, Lf.i)(ff, kf, tf.searchQuery), (0, Lf.i)(ff, Kf, null !== (If = Uf(tf.banned)) && void 0 !== If ? If : null), (0, Lf.k)(ff, tf.pageNumber)
    }

    function Af(ff) {
      const tf = new URLSearchParams;
      return Yf(tf, {
        section: "explore",
        sort: lf,
        withFeatures: "strict" === ff ? [ff] : [ff, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${nf}?${tf.toString()}`
    }

    function Sf(ff) {
      return jf(ff) === Bf
    }

    function Vf(ff) {
      return null !== ff.searchQuery || "with" === ff.banned || jf(ff) !== Bf
    }

    function jf(ff) {
      return Xf.flatMap((tf => {
        const If = Cf(ff, tf);
        return "with" === If ? [tf] : "without" === If ? [`-${tf}`] : []
      })).join(",")
    }
    const Rf = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Pf = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function yf(ff) {
      return Math.round(100 * Math.max(0, 1 - 1 / ff))
    }

    function mf(ff, tf, If, ef) {
      const Lf = [];
      ff.isBanned && Lf.push({
        tone: "warning",
        text: ef("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: nf
      } = ff;
      if (null === ff.brokenError || nf && !nf.error || Lf.push({
          tone: "warning",
          text: ef("shaderPackListing:ownerBroken"),
          detail: ff.brokenError
        }), null !== nf && void 0 !== nf && nf.error) Lf.push({
        tone: "warning",
        text: ef(tf ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, bf.q)(nf.error) ? null : nf.error
      });
      else if (nf) {
        const ff = null === nf.renderNotBefore ? 0 : nf.renderNotBefore - If,
          bf = String(Math.ceil(ff / 6e4)),
          Ef = ef(tf ? ff > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ff > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: bf
          });
        Lf.push({
          tone: "info",
          text: Ef,
          detail: null
        })
      }
      return ff.listed || Lf.push({
        tone: "info",
        text: ef("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Lf
    }

    function hf(ff) {
      return Math.max(1, Math.round(ff / 1024))
    }

    function vf(ff, tf, If) {
      return ff instanceof ef.d && ff.errorMessageForUser ? ff.errorMessageForUser : tf(If)
    }
  },
  8710: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf
    });
    var bf = If(77),
      ef = If(36);

    function Lf(ff, tf) {
      var If;
      const [Lf, nf] = (0, bf.useState)(null !== (If = ef.l.getItem(ff)) && void 0 !== If ? If : tf);
      return [Lf, tf => {
        ef.l.setItem(ff, tf), nf(tf)
      }]
    }
  },
  8693: (ff, tf, If) => {
    If.d(tf, {
      C: () => ef,
      F: () => Of,
      G: () => Lf,
      H: () => Ef,
      J: () => nf,
      L: () => bf,
      N: () => zf,
      Q: () => sf,
      S: () => Tf,
      V: () => Df,
      Z: () => df,
      c: () => of,
      g: () => wf,
      j: () => Cf,
      m: () => uf,
      q: () => rf,
      u: () => Xf,
      w: () => kf,
      y: () => af
    });
    const bf = ["forest", "desert", "water", "night", "cave"];
    const ef = {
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
      Lf = ["popular", "updated", "newest"],
      nf = 3,
      Ef = 32,
      af = 300;

    function df(ff, tf) {
      return ff.slice(0, tf).replace(/[\uD800-\uDBFF]$/, "")
    }
    const sf = 64,
      Df = 512,
      zf = 18e5;

    function uf(ff) {
      const tf = ff,
        If = null === tf || void 0 === tf ? void 0 : tf.files;
      return "number" === typeof(null === tf || void 0 === tf ? void 0 : tf.apiVersion) && "string" === typeof tf.name && (null === tf.author || "string" === typeof tf.author) && (void 0 === tf.keepCircleShadows || "boolean" === typeof tf.keepCircleShadows) && "object" === typeof If && null !== If && Object.values(If).every((ff => "string" === typeof ff))
    }

    function Xf(ff, tf) {
      return {
        apiVersion: tf.apiVersion,
        name: ff.name,
        author: ff.ownerName,
        description: ff.description || null,
        keepCircleShadows: !0 === tf.keepCircleShadows
      }
    }
    const of = "Bloxdhub", Cf = "https://bloxdhub.com/shaders";

    function wf(ff) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ff)}`
    }
    const Uf = "Screenshot generation failed.",
      Jf = "Its screenshots couldn't be generated:";

    function rf(ff) {
      var tf;
      return ff === Uf || null !== (tf = null === ff || void 0 === ff ? void 0 : ff.startsWith(Jf)) && void 0 !== tf && tf
    }

    function Tf(ff, tf) {
      return `shaderPacks/${ff}/${tf}.json`
    }

    function Of(ff, tf, If, bf) {
      return null === tf.renderId ? kf(ff, tf.baselineVersion, If, bf) : `${ff}/${function(ff,tf,If,bf){return`shaderPacks/${ff}/${tf}/${If}-${bf}.webp`}(tf.packId,tf.renderId,If,bf)}`
    }

    function kf(ff, tf, If, bf) {
      return `${ff}/${function(ff,tf,If){return`shaderPacks/baseline/${ff}/${tf}-${If}.webp`}(tf,If,bf)}`
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);