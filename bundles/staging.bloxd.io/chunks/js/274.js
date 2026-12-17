export const id = 274;
export const ids = [274];
export const modules = {
  38888: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => zU,
      f: () => lU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(38894),
      KU = eU(4534),
      TU = eU(38892),
      wU = eU(1899),
      qU = eU(3332),
      uU = eU(1435);
    const AU = new Map;

    function lU(UU) {
      return (0, TU.h)(UU).then((jU => {
        if (null !== jU) {
          AU.set(UU, jU);
          for (const UU of Object.values(jU))(0, qU.k)(UU)
        }
      }))
    }
    const JU = 128;
    let WU = 0;

    function aU(UU) {
      let {
        src: jU,
        silhouette: eU
      } = UU;
      const [FU] = (0, nU.useState)((() => WU++)), [OU, pU] = (0, nU.useState)(!1);
      if (OU) return null;
      const KU = `AchievementArtOutline${FU}${eU?"Silhouette":""}`;
      return (0, uU.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, uU.jsxs)("filter", {
          id: KU,
          colorInterpolationFilters: "sRGB",
          children: [(0, uU.jsx)("feComponentTransfer", {
            in: eU ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, uU.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, uU.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), eU ? (0, uU.jsxs)(uU.Fragment, {
            children: [(0, uU.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, uU.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, uU.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, uU.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, uU.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, KU), (0, uU.jsx)("image", {
          href: jU,
          width: JU,
          height: JU,
          filter: `url(#${KU})`,
          onError: () => {
            pU(!0)
          }
        })]
      })
    }
    const zU = (0, nU.memo)((function(UU) {
      let {
        scope: jU,
        id: eU,
        locked: FU,
        hidden: qU = !1,
        lockBadge: lU = !0,
        className: JU
      } = UU;
      const WU = function(UU) {
          var jU;
          const [eU, FU] = (0, nU.useState)(null);
          return (0, nU.useEffect)((() => {
            if (null === UU || AU.has(UU) || !(0, TU.d)(UU)) return;
            let jU = !0;
            return (0, TU.h)(UU).then((eU => {
              null !== eU && (AU.set(UU, eU), jU && FU({
                scope: UU,
                art: eU
              }))
            })), () => {
              jU = !1
            }
          }), [UU]), null === UU ? null : (null === eU || void 0 === eU ? void 0 : eU.scope) === UU ? eU.art : null !== (jU = AU.get(UU)) && void 0 !== jU ? jU : null
        }(qU ? null : jU),
        zU = WU && Object.hasOwn(WU, eU) ? WU[eU] : null,
        fU = qU ? null : function(UU, jU) {
          var eU, nU;
          return null !== (eU = null === (nU = pU.h.getDefinition((0, KU.f)(UU, jU))) || void 0 === nU ? void 0 : nU.category) && void 0 !== eU ? eU : null
        }(jU, eU);
      return (0, uU.jsxs)("span", {
        className: OU()("AchievementIcon", fU && `AchievementTile-${fU}`, JU, {
          AchievementIconLocked: FU
        }),
        "aria-hidden": "true",
        children: [(0, uU.jsxs)("span", {
          className: "AchievementIconFace",
          children: [qU && (0, uU.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== zU && (0, uU.jsx)(aU, {
            src: zU,
            silhouette: FU
          }, zU)]
        }), FU && lU && (0, uU.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, uU.jsx)(wU.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38892: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      h: () => pU
    });
    var nU = eU(4538);
    const FU = new Map([
      [nU.nb, () => eU.e(356).then((() => eU(44618))).then((UU => UU.default))]
    ]);

    function OU(UU) {
      return FU.has(UU)
    }
    async function pU(UU) {
      const jU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU).get(UU);
      return jU ? jU().catch((jU => (console.error(`Failed to load achievement art for ${UU}`, jU), null))) : null
    }
  },
  56697: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      FriendsFeedAchievementIcon: () => uU,
      getFriendsFeedAchievementDescription: () => wU,
      getFriendsFeedAchievementTitle: () => TU,
      hasFriendsFeedAchievementIcon: () => qU
    });
    var nU = eU(38894),
      FU = eU(4534),
      OU = eU(38888),
      pU = eU(38892),
      KU = eU(1435);

    function TU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = nU.h.getDefinition(UU)) || void 0 === eU ? void 0 : eU.title) && void 0 !== jU ? jU : null
    }

    function wU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = nU.h.getDefinition(UU)) || void 0 === eU ? void 0 : eU.description) && void 0 !== jU ? jU : null
    }

    function qU(UU) {
      const jU = (0, FU.h)(UU);
      return null !== jU && void 0 !== nU.h.getDefinition(UU) && (0, pU.d)(jU.scope)
    }

    function uU(UU) {
      let {
        achievementKey: jU
      } = UU;
      const eU = (0, FU.h)(jU);
      return eU && nU.h.getDefinition(jU) ? (0, KU.jsx)(OU.c, {
        scope: eU.scope,
        id: eU.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);