export const id = 270;
export const ids = [270];
export const modules = {
  38350: (II, JI, iI) => {
    iI.d(JI, {
      b: () => XI,
      d: () => eI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(38357),
      gI = iI(4566),
      wI = iI(38354),
      MI = iI(1908),
      uI = iI(3302),
      xI = iI(1453);
    const kI = new Map;

    function eI(II) {
      return (0, wI.d)(II).then((JI => {
        if (null !== JI) {
          kI.set(II, JI);
          for (const II of Object.values(JI))(0, uI.l)(II)
        }
      }))
    }
    const PI = 128;
    let DI = 0;

    function LI(II) {
      let {
        src: JI,
        silhouette: iI
      } = II;
      const [rI] = (0, pI.useState)((() => DI++)), [mI, EI] = (0, pI.useState)(!1);
      if (mI) return null;
      const gI = `AchievementArtOutline${rI}${iI?"Silhouette":""}`;
      return (0, xI.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, xI.jsxs)("filter", {
          id: gI,
          colorInterpolationFilters: "sRGB",
          children: [(0, xI.jsx)("feComponentTransfer", {
            in: iI ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, xI.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, xI.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), iI ? (0, xI.jsxs)(xI.Fragment, {
            children: [(0, xI.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, xI.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, xI.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, xI.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, xI.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, gI), (0, xI.jsx)("image", {
          href: JI,
          width: PI,
          height: PI,
          filter: `url(#${gI})`,
          onError: () => {
            EI(!0)
          }
        })]
      })
    }
    const XI = (0, pI.memo)((function(II) {
      let {
        scope: JI,
        id: iI,
        locked: rI,
        hidden: uI = !1,
        lockBadge: eI = !0,
        className: PI
      } = II;
      const DI = function(II) {
          var JI;
          const [iI, rI] = (0, pI.useState)(null);
          return (0, pI.useEffect)((() => {
            if (null === II || kI.has(II) || !(0, wI.b)(II)) return;
            let JI = !0;
            return (0, wI.d)(II).then((iI => {
              null !== iI && (kI.set(II, iI), JI && rI({
                scope: II,
                art: iI
              }))
            })), () => {
              JI = !1
            }
          }), [II]), null === II ? null : (null === iI || void 0 === iI ? void 0 : iI.scope) === II ? iI.art : null !== (JI = kI.get(II)) && void 0 !== JI ? JI : null
        }(uI ? null : JI),
        XI = DI && Object.hasOwn(DI, iI) ? DI[iI] : null,
        HI = uI ? null : function(II, JI) {
          var iI, pI;
          return null !== (iI = null === (pI = EI.d.getDefinition((0, gI.e)(II, JI))) || void 0 === pI ? void 0 : pI.category) && void 0 !== iI ? iI : null
        }(JI, iI);
      return (0, xI.jsxs)("span", {
        className: mI()("AchievementIcon", HI && `AchievementTile-${HI}`, PI, {
          AchievementIconLocked: rI
        }),
        "aria-hidden": "true",
        children: [(0, xI.jsxs)("span", {
          className: "AchievementIconFace",
          children: [uI && (0, xI.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== XI && (0, xI.jsx)(LI, {
            src: XI,
            silhouette: rI
          }, XI)]
        }), rI && eI && (0, xI.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, xI.jsx)(MI.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38354: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => EI
    });
    var pI = iI(4572);
    const rI = new Map([
      [pI.mb, () => iI.e(354).then((() => iI(44617))).then((II => II.default))]
    ]);

    function mI(II) {
      return rI.has(II)
    }
    async function EI(II) {
      const JI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI).get(II);
      return JI ? JI().catch((JI => (console.error(`Failed to load achievement art for ${II}`, JI), null))) : null
    }
  },
  57131: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      FriendsFeedAchievementIcon: () => xI,
      getFriendsFeedAchievementDescription: () => MI,
      getFriendsFeedAchievementTitle: () => wI,
      hasFriendsFeedAchievementIcon: () => uI
    });
    var pI = iI(38357),
      rI = iI(4566),
      mI = iI(38350),
      EI = iI(38354),
      gI = iI(1453);

    function wI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = pI.d.getDefinition(II)) || void 0 === iI ? void 0 : iI.title) && void 0 !== JI ? JI : null
    }

    function MI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = pI.d.getDefinition(II)) || void 0 === iI ? void 0 : iI.description) && void 0 !== JI ? JI : null
    }

    function uI(II) {
      const JI = (0, rI.j)(II);
      return null !== JI && void 0 !== pI.d.getDefinition(II) && (0, EI.b)(JI.scope)
    }

    function xI(II) {
      let {
        achievementKey: JI
      } = II;
      const iI = (0, rI.j)(JI);
      return iI && pI.d.getDefinition(JI) ? (0, gI.jsx)(mI.b, {
        scope: iI.scope,
        id: iI.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);