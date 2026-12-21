export const id = 141;
export const ids = [141];
export const modules = {
  10068: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ck,
      i: () => Ek,
      k: () => Ak,
      n: () => Gk
    });
    var rk = jk(76),
      Yk = jk(7891),
      Qk = jk(2015),
      wk = jk(7887),
      Tk = jk(10076),
      ck = jk(1454);
    const yk = "shaderPackListingView",
      Uk = "shaderPackListingFilterOpen";

    function Ak() {
      var kk;
      const [Rk, jk] = (0, Tk.c)(yk, Yk.L[0]);
      return [null !== (kk = Yk.L.find((kk => kk === Rk))) && void 0 !== kk ? kk : Yk.L[0], jk]
    }

    function Ck() {
      (0, rk.useEffect)((() => () => {
        window.location.pathname.startsWith(wk.X) || (0, wk.q)()
      }), [])
    }

    function Ek() {
      return (0, Tk.c)(Uk, !1)
    }

    function Gk() {
      const {
        userContext: kk,
        isUserContextUpdating: Rk
      } = (0, ck.d)(), [jk, Yk] = (0, rk.useState)(null), wk = (0, rk.useRef)(new Set);

      function Tk(kk, Rk) {
        Yk((jk => {
          const rk = new Set(jk);
          return Rk ? rk.add(kk) : rk.delete(kk), rk
        }))
      }
      return (0, rk.useEffect)((() => {
        if (Rk) return;
        let jk = !1;
        return Qk.d.getFavouriteShaderPacks(kk).then((kk => {
          jk || Yk(new Set(kk))
        })).catch((kk => {
          console.error("Failed to get favourite shader packs", kk), jk || Yk(new Set)
        })), () => {
          jk = !0
        }
      }), [kk, Rk]), {
        isFavourite: kk => null === jk ? null : jk.has(kk),
        toggle: function(Rk) {
          if (null === jk || wk.current.has(Rk)) return;
          wk.current.add(Rk);
          const rk = !jk.has(Rk);
          Tk(Rk, rk), (rk ? Qk.d.favouriteShaderPack(kk, Rk) : Qk.d.unfavouriteShaderPack(kk, Rk)).catch((kk => {
            console.error("Failed to change a favourite shader pack", kk), Tk(Rk, !rk)
          })).finally((() => {
            wk.current.delete(Rk)
          }))
        }
      }
    }
  },
  7887: (kk, Rk, jk) => {
    jk.d(Rk, {
      $: () => yk,
      A: () => Gk,
      C: () => tk,
      D: () => ik,
      E: () => Lk,
      F: () => Bk,
      H: () => zk,
      K: () => Ak,
      N: () => Hk,
      R: () => Dk,
      U: () => fk,
      W: () => Nk,
      X: () => wk,
      _: () => vk,
      ab: () => Tk,
      cb: () => xk,
      e: () => ck,
      eb: () => Jk,
      fb: () => dk,
      g: () => Ik,
      jb: () => Fk,
      k: () => ak,
      m: () => bk,
      q: () => Ek,
      t: () => Ck,
      x: () => Zk
    });
    var rk = jk(7891),
      Yk = jk(761),
      Qk = jk(7029);
    const wk = "/shader-packs",
      Tk = `${wk}/publish`,
      ck = "/docs/shaders";

    function yk(kk) {
      return `${wk}/${encodeURIComponent(kk)}`
    }
    let Uk = null;

    function Ak(kk) {
      Uk = kk
    }

    function Ck() {
      return Uk
    }

    function Ek() {
      Uk = null
    }

    function Gk(kk) {
      return kk.playerHasRank("developer") || kk.playerHasRank("admin")
    }
    const Lk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Dk = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function bk(kk, Rk) {
      return kk.withFeatures.includes(Rk) ? "with" : kk.withoutFeatures.includes(Rk) ? "without" : null
    }

    function Bk(kk) {
      return null === kk ? "with" : "with" === kk ? "without" : null
    }

    function Ik(kk) {
      return "with" === kk ? "only" : null === kk ? "include" : void 0
    }

    function dk(kk, Rk) {
      const jk = bk(kk, Rk),
        rk = kk => kk.filter((kk => kk !== Rk));
      return {
        withFeatures: null === jk ? [...kk.withFeatures, Rk] : rk(kk.withFeatures),
        withoutFeatures: "with" === jk ? [...kk.withoutFeatures, Rk] : rk(kk.withoutFeatures)
      }
    }
    const lk = "section",
      Sk = "sort",
      qk = "filters",
      nk = "q",
      Kk = "banned",
      ak = "popular",
      pk = "strict";

    function zk(kk) {
      var Rk, jk, Yk;
      const wk = kk.get(lk),
        Tk = (null !== (Rk = kk.get(qk)) && void 0 !== Rk ? Rk : pk).split(","),
        ck = kk.get(Kk);
      return {
        section: "favourites" === wk || "mine" === wk ? wk : "explore",
        sort: null !== (jk = rk.E.find((Rk => Rk === kk.get(Sk)))) && void 0 !== jk ? jk : ak,
        withFeatures: Lk.filter((kk => Tk.includes(kk) && !Tk.includes(`-${kk}`))),
        withoutFeatures: Lk.filter((kk => Tk.includes(`-${kk}`))),
        searchQuery: (null === (Yk = kk.get(nk)) || void 0 === Yk ? void 0 : Yk.slice(0, rk.T)) || null,
        pageNumber: (0, Qk.f)(kk.get(Qk.c)),
        banned: "only" === ck ? "with" : "include" === ck ? null : "without"
      }
    }

    function Fk(kk, Rk) {
      var jk;
      const rk = Xk(Rk);
      (0, Qk.j)(kk, lk, "explore" === Rk.section ? null : Rk.section), (0, Qk.j)(kk, Sk, Rk.sort === ak ? null : Rk.sort), (0, Qk.j)(kk, qk, rk === pk ? null : rk), (0, Qk.j)(kk, nk, Rk.searchQuery), (0, Qk.j)(kk, Kk, null !== (jk = Ik(Rk.banned)) && void 0 !== jk ? jk : null), (0, Qk.l)(kk, Rk.pageNumber)
    }

    function Hk(kk) {
      const Rk = new URLSearchParams;
      return Fk(Rk, {
        section: "explore",
        sort: ak,
        withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${wk}?${Rk.toString()}`
    }

    function Zk(kk) {
      return Xk(kk) === pk
    }

    function tk(kk) {
      return null !== kk.searchQuery || "with" === kk.banned || Xk(kk) !== pk
    }

    function Xk(kk) {
      return Lk.flatMap((Rk => {
        const jk = bk(kk, Rk);
        return "with" === jk ? [Rk] : "without" === jk ? [`-${Rk}`] : []
      })).join(",")
    }
    const xk = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Jk = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Nk(kk) {
      return Math.round(100 * Math.max(0, 1 - 1 / kk))
    }

    function vk(kk, Rk, jk, Yk) {
      const Qk = [];
      kk.isBanned && Qk.push({
        tone: "warning",
        text: Yk("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: wk
      } = kk;
      if (null === kk.brokenError || wk && !wk.error || Qk.push({
          tone: "warning",
          text: Yk("shaderPackListing:ownerBroken"),
          detail: kk.brokenError
        }), null !== wk && void 0 !== wk && wk.error) Qk.push({
        tone: "warning",
        text: Yk(Rk ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, rk.n)(wk.error) ? null : wk.error
      });
      else if (wk) {
        const kk = null === wk.renderNotBefore ? 0 : wk.renderNotBefore - jk,
          rk = String(Math.ceil(kk / 6e4)),
          Tk = Yk(Rk ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: rk
          });
        Qk.push({
          tone: "info",
          text: Tk,
          detail: null
        })
      }
      return kk.listed || Qk.push({
        tone: "info",
        text: Yk("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Qk
    }

    function fk(kk) {
      return Math.max(1, Math.round(kk / 1024))
    }

    function ik(kk, Rk, jk) {
      return kk instanceof Yk.d && kk.errorMessageForUser ? kk.errorMessageForUser : Rk(jk)
    }
  },
  10076: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk
    });
    var rk = jk(76),
      Yk = jk(39);

    function Qk(kk, Rk) {
      var jk;
      const [Qk, wk] = (0, rk.useState)(null !== (jk = Yk.k.getItem(kk)) && void 0 !== jk ? jk : Rk);
      return [Qk, Rk => {
        Yk.k.setItem(kk, Rk), wk(Rk)
      }]
    }
  },
  7891: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => Sk,
      E: () => Qk,
      F: () => Tk,
      I: () => wk,
      L: () => rk,
      P: () => Ck,
      T: () => Uk,
      X: () => lk,
      Y: () => Ak,
      ab: () => yk,
      c: () => Lk,
      g: () => bk,
      i: () => Dk,
      m: () => Ek,
      n: () => dk,
      q: () => Gk,
      t: () => qk,
      x: () => ck,
      y: () => Yk
    });
    const rk = ["forest", "desert", "water", "night", "cave"];
    const Yk = {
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
      Qk = ["popular", "updated", "newest"],
      wk = 3,
      Tk = 32,
      ck = 300;

    function yk(kk, Rk) {
      return kk.slice(0, Rk).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Uk = 64,
      Ak = 512,
      Ck = 18e5;

    function Ek(kk) {
      const Rk = kk,
        jk = null === Rk || void 0 === Rk ? void 0 : Rk.files;
      return "number" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.apiVersion) && "string" === typeof Rk.name && (null === Rk.author || "string" === typeof Rk.author) && (void 0 === Rk.keepCircleShadows || "boolean" === typeof Rk.keepCircleShadows) && "object" === typeof jk && null !== jk && Object.values(jk).every((kk => "string" === typeof kk))
    }

    function Gk(kk, Rk) {
      return {
        apiVersion: Rk.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === Rk.keepCircleShadows
      }
    }
    const Lk = "Bloxdhub",
      Dk = "https://bloxdhub.com/shaders";

    function bk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const Bk = "Screenshot generation failed.",
      Ik = "Its screenshots couldn't be generated:";

    function dk(kk) {
      var Rk;
      return kk === Bk || null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ik)) && void 0 !== Rk && Rk
    }

    function lk(kk, Rk) {
      return `shaderPacks/${kk}/${Rk}.json`
    }

    function Sk(kk, Rk, jk, rk) {
      return null === Rk.renderId ? qk(kk, Rk.baselineVersion, jk, rk) : `${kk}/${function(kk,Rk,jk,rk){return`shaderPacks/${kk}/${Rk}/${jk}-${rk}.webp`}(Rk.packId,Rk.renderId,jk,rk)}`
    }

    function qk(kk, Rk, jk, rk) {
      return `${kk}/${function(kk,Rk,jk){return`shaderPacks/baseline/${kk}/${Rk}-${jk}.webp`}(Rk,jk,rk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);