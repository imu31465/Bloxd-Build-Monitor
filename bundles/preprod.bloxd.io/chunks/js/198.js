export const id = 198;
export const ids = [198];
export const modules = {
  11122: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1510),
      wk = Ck(1402);

    function ik(kk) {
      let {
        item: ek,
        className: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Tk.D)();
      return null === ek.renderId || ek.previewsOutdated ? (0, wk.jsx)("div", {
        className: Sk()("ShaderPackPreviewsNotice", Ck),
        children: (0, wk.jsx)("span", {
          children: Xk(null === ek.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  11135: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(11114),
      wk = Ck(1510),
      ik = Ck(11109),
      Gk = Ck(1402);

    function Vk(kk) {
      let {
        selected: ek,
        onSelect: Ck,
        imageUrl: Xk
      } = kk;
      const {
        t: Vk
      } = (0, wk.D)();
      return (0, Gk.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Tk.T.map((kk => {
          const Tk = Xk(kk);
          return (0, Gk.jsxs)("button", {
            type: "button",
            "aria-pressed": kk === ek,
            className: Sk()("ShaderPackViewOption", {
              Selected: kk === ek
            }),
            onClick: () => {
              Ck(kk)
            },
            children: [null !== Tk && (0, Gk.jsx)("img", {
              src: Tk,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Gk.jsx)("span", {
              className: "SmallTextBold",
              children: Vk(ik.V[kk])
            })]
          }, kk)
        }))
      })
    }
  },
  11128: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      f: () => Yk,
      i: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(11114),
      Tk = Ck(2058),
      wk = Ck(11132),
      ik = Ck(1414);
    const Gk = "shaderPackListingView",
      Vk = "shaderPackListingFilterOpen";

    function Yk() {
      var kk;
      const [ek, Ck] = (0, wk.b)(Gk, Sk.T[0]);
      return [null !== (kk = Sk.T.find((kk => kk === ek))) && void 0 !== kk ? kk : Sk.T[0], Ck]
    }

    function dk() {
      return (0, wk.b)(Vk, !1)
    }

    function uk() {
      const {
        userContext: kk,
        isUserContextUpdating: ek
      } = (0, ik.b)(), [Ck, Sk] = (0, Xk.useState)(null), wk = (0, Xk.useRef)(new Set);

      function Gk(kk, ek) {
        Sk((Ck => {
          const Xk = new Set(Ck);
          return ek ? Xk.add(kk) : Xk.delete(kk), Xk
        }))
      }
      return (0, Xk.useEffect)((() => {
        if (ek) return;
        let Ck = !1;
        return Tk.c.getFavouriteShaderPacks(kk).then((kk => {
          Ck || Sk(new Set(kk))
        })).catch((kk => {
          console.error("Failed to get favourite shader packs", kk), Ck || Sk(new Set)
        })), () => {
          Ck = !0
        }
      }), [kk, ek]), {
        isFavourite: kk => null === Ck ? null : Ck.has(kk),
        toggle: function(ek) {
          if (null === Ck || wk.current.has(ek)) return;
          wk.current.add(ek);
          const Xk = !Ck.has(ek);
          Gk(ek, Xk), (Xk ? Tk.c.favouriteShaderPack(kk, ek) : Tk.c.unfavouriteShaderPack(kk, ek)).catch((kk => {
            console.error("Failed to change a favourite shader pack", kk), Gk(ek, !Xk)
          })).finally((() => {
            wk.current.delete(ek)
          }))
        }
      }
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
  11132: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(34);

    function Tk(kk, ek) {
      var Ck;
      const [Tk, wk] = (0, Xk.useState)(null !== (Ck = Sk.f.getItem(kk)) && void 0 !== Ck ? Ck : ek);
      return [Tk, ek => {
        Sk.f.setItem(kk, ek), wk(ek)
      }]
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);