export const id = 318;
export const ids = [318];
export const modules = {
  42737: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(42752),
      ik = Ck(4974),
      Gk = Ck(42745),
      Vk = Ck(1917),
      Yk = Ck(1402);
    const dk = new Map;
    const uk = 128;
    let Kk = 0;

    function Qk(kk) {
      let {
        src: ek,
        silhouette: Ck
      } = kk;
      const [Sk] = (0, Xk.useState)((() => Kk++)), [Tk, wk] = (0, Xk.useState)(!1);
      if (Tk) return null;
      const ik = `AchievementArtOutline${Sk}${Ck?"Silhouette":""}`;
      return (0, Yk.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Yk.jsxs)("filter", {
          id: ik,
          colorInterpolationFilters: "sRGB",
          children: [(0, Yk.jsx)("feComponentTransfer", {
            in: Ck ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Yk.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Yk.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Ck ? (0, Yk.jsxs)(Yk.Fragment, {
            children: [(0, Yk.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Yk.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Yk.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Yk.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Yk.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, ik), (0, Yk.jsx)("image", {
          href: ek,
          width: uk,
          height: uk,
          filter: `url(#${ik})`,
          onError: () => {
            wk(!0)
          }
        })]
      })
    }
    const Jk = (0, Xk.memo)((function(kk) {
      let {
        scope: ek,
        id: Ck,
        locked: Sk,
        hidden: uk = !1,
        lockBadge: Kk = !0,
        className: Jk
      } = kk;
      const Pk = function(kk) {
          var ek;
          const [Ck, Sk] = (0, Xk.useState)(null);
          return (0, Xk.useEffect)((() => {
            if (null === kk || dk.has(kk) || !(0, Gk.d)(kk)) return;
            let ek = !0;
            return (0, Gk.e)(kk).then((Ck => {
              null !== Ck && (dk.set(kk, Ck), ek && Sk({
                scope: kk,
                art: Ck
              }))
            })), () => {
              ek = !1
            }
          }), [kk]), null === kk ? null : (null === Ck || void 0 === Ck ? void 0 : Ck.scope) === kk ? Ck.art : null !== (ek = dk.get(kk)) && void 0 !== ek ? ek : null
        }(uk ? null : ek),
        xk = Pk && Object.hasOwn(Pk, Ck) ? Pk[Ck] : null,
        ck = uk ? null : function(kk, ek) {
          var Ck, Xk;
          return null !== (Ck = null === (Xk = wk.g.getDefinition((0, ik.h)(kk, ek))) || void 0 === Xk ? void 0 : Xk.category) && void 0 !== Ck ? Ck : null
        }(ek, Ck);
      return (0, Yk.jsxs)("span", {
        className: Tk()("AchievementIcon", ck && `AchievementTile-${ck}`, Jk, {
          AchievementIconLocked: Sk
        }),
        "aria-hidden": "true",
        children: [(0, Yk.jsxs)("span", {
          className: "AchievementIconFace",
          children: [uk && (0, Yk.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== xk && (0, Yk.jsx)(Qk, {
            src: xk,
            silhouette: Sk
          }, xk)]
        }), Sk && Kk && (0, Yk.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Yk.jsx)(Vk.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42745: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      e: () => wk
    });
    var Xk = Ck(4981);
    const Sk = new Map([
      [Xk.ib, () => Ck.e(358).then((() => Ck(54953))).then((kk => kk.default))]
    ]);

    function Tk(kk) {
      return Sk.has(kk)
    }
    async function wk(kk) {
      const ek = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk).get(kk);
      return ek ? ek().catch((ek => (console.error(`Failed to load achievement art for ${kk}`, ek), null))) : null
    }
  },
  56156: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      FriendsFeedAchievementIcon: () => dk,
      getFriendsFeedAchievementDescription: () => Vk,
      getFriendsFeedAchievementTitle: () => Gk,
      hasFriendsFeedAchievementIcon: () => Yk
    });
    var Xk = Ck(42752),
      Sk = Ck(4974),
      Tk = Ck(42737),
      wk = Ck(42745),
      ik = Ck(1402);

    function Gk(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = Xk.g.getDefinition(kk)) || void 0 === Ck ? void 0 : Ck.title) && void 0 !== ek ? ek : null
    }

    function Vk(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = Xk.g.getDefinition(kk)) || void 0 === Ck ? void 0 : Ck.description) && void 0 !== ek ? ek : null
    }

    function Yk(kk) {
      const ek = (0, Sk.m)(kk);
      return null !== ek && void 0 !== Xk.g.getDefinition(kk) && (0, wk.d)(ek.scope)
    }

    function dk(kk) {
      let {
        achievementKey: ek
      } = kk;
      const Ck = (0, Sk.m)(ek);
      return Ck && Xk.g.getDefinition(ek) ? (0, ik.jsx)(Tk.c, {
        scope: Ck.scope,
        id: Ck.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);