export const id = 274;
export const ids = [274];
export const modules = {
  38625: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => bk,
      d: () => Ek
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(38636),
      Tk = jk(4484),
      ck = jk(38628),
      yk = jk(1867),
      Uk = jk(3242),
      Ak = jk(1413);
    const Ck = new Map;

    function Ek(kk) {
      return (0, ck.h)(kk).then((Rk => {
        if (null !== Rk) {
          Ck.set(kk, Rk);
          for (const kk of Object.values(Rk))(0, Uk.j)(kk)
        }
      }))
    }
    const Gk = 128;
    let Lk = 0;

    function Dk(kk) {
      let {
        src: Rk,
        silhouette: jk
      } = kk;
      const [Yk] = (0, rk.useState)((() => Lk++)), [Qk, wk] = (0, rk.useState)(!1);
      if (Qk) return null;
      const Tk = `AchievementArtOutline${Yk}${jk?"Silhouette":""}`;
      return (0, Ak.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Ak.jsxs)("filter", {
          id: Tk,
          colorInterpolationFilters: "sRGB",
          children: [(0, Ak.jsx)("feComponentTransfer", {
            in: jk ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Ak.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Ak.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), jk ? (0, Ak.jsxs)(Ak.Fragment, {
            children: [(0, Ak.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Ak.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Ak.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Ak.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Ak.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Tk), (0, Ak.jsx)("image", {
          href: Rk,
          width: Gk,
          height: Gk,
          filter: `url(#${Tk})`,
          onError: () => {
            wk(!0)
          }
        })]
      })
    }
    const bk = (0, rk.memo)((function(kk) {
      let {
        scope: Rk,
        id: jk,
        locked: Yk,
        hidden: Uk = !1,
        lockBadge: Ek = !0,
        className: Gk
      } = kk;
      const Lk = function(kk) {
          var Rk;
          const [jk, Yk] = (0, rk.useState)(null);
          return (0, rk.useEffect)((() => {
            if (null === kk || Ck.has(kk) || !(0, ck.e)(kk)) return;
            let Rk = !0;
            return (0, ck.h)(kk).then((jk => {
              null !== jk && (Ck.set(kk, jk), Rk && Yk({
                scope: kk,
                art: jk
              }))
            })), () => {
              Rk = !1
            }
          }), [kk]), null === kk ? null : (null === jk || void 0 === jk ? void 0 : jk.scope) === kk ? jk.art : null !== (Rk = Ck.get(kk)) && void 0 !== Rk ? Rk : null
        }(Uk ? null : Rk),
        bk = Lk && Object.hasOwn(Lk, jk) ? Lk[jk] : null,
        Bk = Uk ? null : function(kk, Rk) {
          var jk, rk;
          return null !== (jk = null === (rk = wk.f.getDefinition((0, Tk.g)(kk, Rk))) || void 0 === rk ? void 0 : rk.category) && void 0 !== jk ? jk : null
        }(Rk, jk);
      return (0, Ak.jsxs)("span", {
        className: Qk()("AchievementIcon", Bk && `AchievementTile-${Bk}`, Gk, {
          AchievementIconLocked: Yk
        }),
        "aria-hidden": "true",
        children: [(0, Ak.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Uk && (0, Ak.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== bk && (0, Ak.jsx)(Dk, {
            src: bk,
            silhouette: Yk
          }, bk)]
        }), Yk && Ek && (0, Ak.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Ak.jsx)(yk.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38628: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk
    });
    var rk = jk(4490);
    const Yk = new Map([
      [rk.V, () => jk.e(358).then((() => jk(44395))).then((kk => kk.default))]
    ]);

    function Qk(kk) {
      return Yk.has(kk)
    }
    async function wk(kk) {
      const Rk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk).get(kk);
      return Rk ? Rk().catch((Rk => (console.error(`Failed to load achievement art for ${kk}`, Rk), null))) : null
    }
  },
  56284: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      FriendsFeedAchievementIcon: () => Ak,
      getFriendsFeedAchievementDescription: () => yk,
      getFriendsFeedAchievementTitle: () => ck,
      hasFriendsFeedAchievementIcon: () => Uk
    });
    var rk = jk(38636),
      Yk = jk(4484),
      Qk = jk(38625),
      wk = jk(38628),
      Tk = jk(1413);

    function ck(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = rk.f.getDefinition(kk)) || void 0 === jk ? void 0 : jk.title) && void 0 !== Rk ? Rk : null
    }

    function yk(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = rk.f.getDefinition(kk)) || void 0 === jk ? void 0 : jk.description) && void 0 !== Rk ? Rk : null
    }

    function Uk(kk) {
      const Rk = (0, Yk.i)(kk);
      return null !== Rk && void 0 !== rk.f.getDefinition(kk) && (0, wk.e)(Rk.scope)
    }

    function Ak(kk) {
      let {
        achievementKey: Rk
      } = kk;
      const jk = (0, Yk.i)(Rk);
      return jk && rk.f.getDefinition(Rk) ? (0, Tk.jsx)(Qk.c, {
        scope: jk.scope,
        id: jk.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);