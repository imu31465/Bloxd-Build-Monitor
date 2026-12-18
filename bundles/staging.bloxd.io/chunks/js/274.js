export const id = 274;
export const ids = [274];
export const modules = {
  38421: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => He,
      g: () => Le
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(38434),
      te = Ne(4450),
      le = Ne(38426),
      se = Ne(1874),
      Qe = Ne(3258),
      xe = Ne(1411);
    const Re = new Map;

    function Le(ee) {
      return (0, le.g)(ee).then((Pe => {
        if (null !== Pe) {
          Re.set(ee, Pe);
          for (const ee of Object.values(Pe))(0, Qe.j)(ee)
        }
      }))
    }
    const me = 128;
    let he = 0;

    function ue(ee) {
      let {
        src: Pe,
        silhouette: Ne
      } = ee;
      const [qe] = (0, Me.useState)((() => he++)), [ye, Ye] = (0, Me.useState)(!1);
      if (ye) return null;
      const te = `AchievementArtOutline${qe}${Ne?"Silhouette":""}`;
      return (0, xe.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, xe.jsxs)("filter", {
          id: te,
          colorInterpolationFilters: "sRGB",
          children: [(0, xe.jsx)("feComponentTransfer", {
            in: Ne ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, xe.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, xe.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Ne ? (0, xe.jsxs)(xe.Fragment, {
            children: [(0, xe.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, xe.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, xe.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, xe.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, xe.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, te), (0, xe.jsx)("image", {
          href: Pe,
          width: me,
          height: me,
          filter: `url(#${te})`,
          onError: () => {
            Ye(!0)
          }
        })]
      })
    }
    const He = (0, Me.memo)((function(ee) {
      let {
        scope: Pe,
        id: Ne,
        locked: qe,
        hidden: Qe = !1,
        lockBadge: Le = !0,
        className: me
      } = ee;
      const he = function(ee) {
          var Pe;
          const [Ne, qe] = (0, Me.useState)(null);
          return (0, Me.useEffect)((() => {
            if (null === ee || Re.has(ee) || !(0, le.d)(ee)) return;
            let Pe = !0;
            return (0, le.g)(ee).then((Ne => {
              null !== Ne && (Re.set(ee, Ne), Pe && qe({
                scope: ee,
                art: Ne
              }))
            })), () => {
              Pe = !1
            }
          }), [ee]), null === ee ? null : (null === Ne || void 0 === Ne ? void 0 : Ne.scope) === ee ? Ne.art : null !== (Pe = Re.get(ee)) && void 0 !== Pe ? Pe : null
        }(Qe ? null : Pe),
        He = he && Object.hasOwn(he, Ne) ? he[Ne] : null,
        Xe = Qe ? null : function(ee, Pe) {
          var Ne, Me;
          return null !== (Ne = null === (Me = Ye.c.getDefinition((0, te.h)(ee, Pe))) || void 0 === Me ? void 0 : Me.category) && void 0 !== Ne ? Ne : null
        }(Pe, Ne);
      return (0, xe.jsxs)("span", {
        className: ye()("AchievementIcon", Xe && `AchievementTile-${Xe}`, me, {
          AchievementIconLocked: qe
        }),
        "aria-hidden": "true",
        children: [(0, xe.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Qe && (0, xe.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== He && (0, xe.jsx)(ue, {
            src: He,
            silhouette: qe
          }, He)]
        }), qe && Le && (0, xe.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, xe.jsx)(se.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38426: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      g: () => Ye
    });
    var Me = Ne(4456);
    const qe = new Map([
      [Me.ob, () => Ne.e(358).then((() => Ne(44201))).then((ee => ee.default))]
    ]);

    function ye(ee) {
      return qe.has(ee)
    }
    async function Ye(ee) {
      const Pe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe).get(ee);
      return Pe ? Pe().catch((Pe => (console.error(`Failed to load achievement art for ${ee}`, Pe), null))) : null
    }
  },
  56007: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      FriendsFeedAchievementIcon: () => xe,
      getFriendsFeedAchievementDescription: () => se,
      getFriendsFeedAchievementTitle: () => le,
      hasFriendsFeedAchievementIcon: () => Qe
    });
    var Me = Ne(38434),
      qe = Ne(4450),
      ye = Ne(38421),
      Ye = Ne(38426),
      te = Ne(1411);

    function le(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = Me.c.getDefinition(ee)) || void 0 === Ne ? void 0 : Ne.title) && void 0 !== Pe ? Pe : null
    }

    function se(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = Me.c.getDefinition(ee)) || void 0 === Ne ? void 0 : Ne.description) && void 0 !== Pe ? Pe : null
    }

    function Qe(ee) {
      const Pe = (0, qe.j)(ee);
      return null !== Pe && void 0 !== Me.c.getDefinition(ee) && (0, Ye.d)(Pe.scope)
    }

    function xe(ee) {
      let {
        achievementKey: Pe
      } = ee;
      const Ne = (0, qe.j)(Pe);
      return Ne && Me.c.getDefinition(Pe) ? (0, te.jsx)(ye.e, {
        scope: Ne.scope,
        id: Ne.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);