export const id = 157;
export const ids = [157, 714];
export const modules = {
  11143: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Kk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7963),
      wk = Ck(2079),
      ik = Ck(2007),
      Gk = Ck(1510),
      Vk = Ck(11152),
      Yk = Ck(8025),
      dk = Ck(11109),
      uk = Ck(1402);

    function Kk() {
      const {
        t: kk
      } = (0, Gk.D)(), ek = (0, wk.useNavigatePreserveSearch)(), {
        label: Ck,
        goBack: Xk
      } = (0, Yk.m)();
      return (0, uk.jsxs)("div", {
        className: Sk()("ShaderPackPublishPage AnimFadeIn", (0, Tk.o)()),
        children: [(0, uk.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, uk.jsx)(ik.b, {
            onClick: Xk,
            children: Ck
          })
        }), (0, uk.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: kk("shaderPackListing:publishTitle")
        }), (0, uk.jsx)(Vk.ShaderPackPublishForm, {
          existing: null,
          onPublished: kk => {
            ek((0, dk.Q)(kk.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  11109: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => pk,
      C: () => fk,
      E: () => uk,
      I: () => Lk,
      M: () => Mk,
      P: () => jk,
      Q: () => Vk,
      T: () => ik,
      U: () => bk,
      V: () => rk,
      W: () => Pk,
      _: () => nk,
      b: () => Gk,
      d: () => Jk,
      g: () => Rk,
      i: () => Kk,
      k: () => Zk,
      o: () => Yk,
      s: () => ak,
      t: () => zk,
      w: () => dk,
      x: () => Qk
    });
    var Xk = Ck(11114),
      Sk = Ck(417),
      Tk = Ck(7741),
      wk = Ck(8025);
    const ik = `${wk.f}/publish`,
      Gk = "/docs/shaders";

    function Vk(kk) {
      return `${wk.f}/${encodeURIComponent(kk)}`
    }

    function Yk(kk) {
      return kk.playerHasRank("developer") || kk.playerHasRank("admin")
    }
    const dk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      uk = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Kk(kk, ek) {
      return kk.withFeatures.includes(ek) ? "with" : kk.withoutFeatures.includes(ek) ? "without" : null
    }

    function Qk(kk) {
      return null === kk ? "with" : "with" === kk ? "without" : null
    }

    function Jk(kk) {
      return "with" === kk ? "only" : null === kk ? "include" : void 0
    }

    function Pk(kk, ek) {
      const Ck = Kk(kk, ek),
        Xk = kk => kk.filter((kk => kk !== ek));
      return {
        withFeatures: null === Ck ? [...kk.withFeatures, ek] : Xk(kk.withFeatures),
        withoutFeatures: "with" === Ck ? [...kk.withoutFeatures, ek] : Xk(kk.withoutFeatures)
      }
    }
    const xk = "section",
      ck = "sort",
      Ak = "filters",
      yk = "q",
      Uk = "banned",
      Rk = "popular",
      lk = "strict";

    function pk(kk) {
      var ek, Ck, Sk;
      const wk = kk.get(xk),
        ik = (null !== (ek = kk.get(Ak)) && void 0 !== ek ? ek : lk).split(","),
        Gk = kk.get(Uk);
      return {
        section: "favourites" === wk || "mine" === wk ? wk : "explore",
        sort: null !== (Ck = Xk.L.find((ek => ek === kk.get(ck)))) && void 0 !== Ck ? Ck : Rk,
        withFeatures: dk.filter((kk => ik.includes(kk) && !ik.includes(`-${kk}`))),
        withoutFeatures: dk.filter((kk => ik.includes(`-${kk}`))),
        searchQuery: (null === (Sk = kk.get(yk)) || void 0 === Sk ? void 0 : Sk.slice(0, Xk.Y)) || null,
        pageNumber: (0, Tk.e)(kk.get(Tk.c)),
        banned: "only" === Gk ? "with" : "include" === Gk ? null : "without"
      }
    }

    function nk(kk, ek) {
      var Ck;
      const Xk = qk(ek);
      (0, Tk.g)(kk, xk, "explore" === ek.section ? null : ek.section), (0, Tk.g)(kk, ck, ek.sort === Rk ? null : ek.sort), (0, Tk.g)(kk, Ak, Xk === lk ? null : Xk), (0, Tk.g)(kk, yk, ek.searchQuery), (0, Tk.g)(kk, Uk, null !== (Ck = Jk(ek.banned)) && void 0 !== Ck ? Ck : null), (0, Tk.k)(kk, ek.pageNumber)
    }

    function fk(kk) {
      const ek = new URLSearchParams;
      return nk(ek, {
        section: "explore",
        sort: Rk,
        withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${wk.f}?${ek.toString()}`
    }

    function Zk(kk) {
      return qk(kk) === lk
    }

    function ak(kk) {
      return null !== kk.searchQuery || "with" === kk.banned || qk(kk) !== lk
    }

    function qk(kk) {
      return dk.flatMap((ek => {
        const Ck = Kk(kk, ek);
        return "with" === Ck ? [ek] : "without" === Ck ? [`-${ek}`] : []
      })).join(",")
    }
    const bk = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      rk = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Mk(kk) {
      return Math.round(100 * Math.max(0, 1 - 1 / kk))
    }

    function jk(kk, ek, Ck, Sk) {
      const Tk = [];
      kk.isBanned && Tk.push({
        tone: "warning",
        text: Sk("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: wk
      } = kk;
      if (null === kk.brokenError || wk && !wk.error || Tk.push({
          tone: "warning",
          text: Sk("shaderPackListing:ownerBroken"),
          detail: kk.brokenError
        }), null !== wk && void 0 !== wk && wk.error) Tk.push({
        tone: "warning",
        text: Sk(ek ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Xk.q)(wk.error) ? null : wk.error
      });
      else if (wk) {
        const kk = null === wk.renderNotBefore ? 0 : wk.renderNotBefore - Ck,
          Xk = String(Math.ceil(kk / 6e4)),
          ik = Sk(ek ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Xk
          });
        Tk.push({
          tone: "info",
          text: ik,
          detail: null
        })
      }
      return kk.listed || Tk.push({
        tone: "info",
        text: Sk("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Tk
    }

    function Lk(kk) {
      return Math.max(1, Math.round(kk / 1024))
    }

    function zk(kk, ek, Ck) {
      return kk instanceof Sk.b && kk.errorMessageForUser ? kk.errorMessageForUser : ek(Ck)
    }
  },
  11207: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(34);
    const Sk = "shaderPack";
    async function Tk() {
      var kk;
      let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (kk = await Xk.d.getItem(Sk, ek)) && void 0 !== kk ? kk : null
    }
  },
  11114: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => Gk,
      E: () => Sk,
      H: () => Rk,
      L: () => Tk,
      O: () => ik,
      R: () => wk,
      T: () => Xk,
      V: () => uk,
      Y: () => Yk,
      Z: () => Uk,
      _: () => dk,
      bb: () => Vk,
      e: () => Jk,
      g: () => xk,
      i: () => Pk,
      m: () => Kk,
      q: () => yk,
      u: () => Qk,
      y: () => lk
    });
    const Xk = ["forest", "desert", "water", "night", "cave"];
    const Sk = {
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
      Tk = ["popular", "updated", "newest"],
      wk = 3,
      ik = 32,
      Gk = 300;

    function Vk(kk, ek) {
      return kk.slice(0, ek).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Yk = 64,
      dk = 512,
      uk = 18e5;

    function Kk(kk) {
      const ek = kk,
        Ck = null === ek || void 0 === ek ? void 0 : ek.files;
      return "number" === typeof(null === ek || void 0 === ek ? void 0 : ek.apiVersion) && "string" === typeof ek.name && (null === ek.author || "string" === typeof ek.author) && (void 0 === ek.keepCircleShadows || "boolean" === typeof ek.keepCircleShadows) && "object" === typeof Ck && null !== Ck && Object.values(Ck).every((kk => "string" === typeof kk))
    }

    function Qk(kk, ek) {
      return {
        apiVersion: ek.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === ek.keepCircleShadows
      }
    }
    const Jk = "Bloxdhub",
      Pk = "https://bloxdhub.com/shaders";

    function xk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const ck = "Screenshot generation failed.",
      Ak = "Its screenshots couldn't be generated:";

    function yk(kk) {
      var ek;
      return kk === ck || null !== (ek = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ak)) && void 0 !== ek && ek
    }

    function Uk(kk, ek) {
      return `shaderPacks/${kk}/${ek}.json`
    }

    function Rk(kk, ek, Ck, Xk) {
      return null === ek.renderId ? lk(kk, ek.baselineVersion, Ck, Xk) : `${kk}/${function(kk,ek,Ck,Xk){return`shaderPacks/${kk}/${ek}/${Ck}-${Xk}.webp`}(ek.packId,ek.renderId,Ck,Xk)}`
    }

    function lk(kk, ek, Ck, Xk) {
      return `${kk}/${function(kk,ek,Ck){return`shaderPacks/baseline/${kk}/${ek}-${Ck}.webp`}(ek,Ck,Xk)}`
    }
  },
  8813: (kk, ek, Ck) => {
    var Xk = Ck(8818);

    function Sk() {}

    function Tk() {}
    Tk.resetWarningCache = Sk, kk.exports = function() {
      function kk(kk, ek, Ck, Sk, Tk, wk) {
        if (wk !== Xk) {
          var ik = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ik.name = "Invariant Violation", ik
        }
      }

      function ek() {
        return kk
      }
      kk.isRequired = kk;
      var Ck = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: ek,
        element: kk,
        elementType: kk,
        instanceOf: ek,
        node: kk,
        objectOf: ek,
        oneOf: ek,
        oneOfType: ek,
        shape: ek,
        exact: ek,
        checkPropTypes: Tk,
        resetWarningCache: Sk
      };
      return Ck.PropTypes = Ck, Ck
    }
  },
  8807: (kk, ek, Ck) => {
    kk.exports = Ck(8813)()
  },
  8818: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);