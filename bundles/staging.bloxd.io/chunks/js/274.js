export const id = 274;
export const ids = [274];
export const modules = {
  38485: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => XO,
      g: () => zO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(38497),
      uO = MO(4406),
      kO = MO(38490),
      aO = MO(1844),
      QO = MO(3223),
      LO = MO(1386);
    const gO = new Map;

    function zO(OO) {
      return (0, kO.f)(OO).then((DO => {
        if (null !== DO) {
          gO.set(OO, DO);
          for (const OO of Object.values(DO))(0, QO.g)(OO)
        }
      }))
    }
    const EO = 128;
    let PO = 0;

    function xO(OO) {
      let {
        src: DO,
        silhouette: MO
      } = OO;
      const [SO] = (0, TO.useState)((() => PO++)), [HO, IO] = (0, TO.useState)(!1);
      if (HO) return null;
      const uO = `AchievementArtOutline${SO}${MO?"Silhouette":""}`;
      return (0, LO.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, LO.jsxs)("filter", {
          id: uO,
          colorInterpolationFilters: "sRGB",
          children: [(0, LO.jsx)("feComponentTransfer", {
            in: MO ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, LO.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, LO.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), MO ? (0, LO.jsxs)(LO.Fragment, {
            children: [(0, LO.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, LO.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, LO.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, LO.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, LO.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, uO), (0, LO.jsx)("image", {
          href: DO,
          width: EO,
          height: EO,
          filter: `url(#${uO})`,
          onError: () => {
            IO(!0)
          }
        })]
      })
    }
    const XO = (0, TO.memo)((function(OO) {
      let {
        scope: DO,
        id: MO,
        locked: SO,
        hidden: QO = !1,
        lockBadge: zO = !0,
        className: EO
      } = OO;
      const PO = function(OO) {
          var DO;
          const [MO, SO] = (0, TO.useState)(null);
          return (0, TO.useEffect)((() => {
            if (null === OO || gO.has(OO) || !(0, kO.b)(OO)) return;
            let DO = !0;
            return (0, kO.f)(OO).then((MO => {
              null !== MO && (gO.set(OO, MO), DO && SO({
                scope: OO,
                art: MO
              }))
            })), () => {
              DO = !1
            }
          }), [OO]), null === OO ? null : (null === MO || void 0 === MO ? void 0 : MO.scope) === OO ? MO.art : null !== (DO = gO.get(OO)) && void 0 !== DO ? DO : null
        }(QO ? null : DO),
        XO = PO && Object.hasOwn(PO, MO) ? PO[MO] : null,
        pO = QO ? null : function(OO, DO) {
          var MO, TO;
          return null !== (MO = null === (TO = IO.d.getDefinition((0, uO.g)(OO, DO))) || void 0 === TO ? void 0 : TO.category) && void 0 !== MO ? MO : null
        }(DO, MO);
      return (0, LO.jsxs)("span", {
        className: HO()("AchievementIcon", pO && `AchievementTile-${pO}`, EO, {
          AchievementIconLocked: SO
        }),
        "aria-hidden": "true",
        children: [(0, LO.jsxs)("span", {
          className: "AchievementIconFace",
          children: [QO && (0, LO.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== XO && (0, LO.jsx)(xO, {
            src: XO,
            silhouette: SO
          }, XO)]
        }), SO && zO && (0, LO.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, LO.jsx)(aO.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38490: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      f: () => IO
    });
    var TO = MO(4412);
    const SO = new Map([
      [TO.ab, () => MO.e(356).then((() => MO(44318))).then((OO => OO.default))]
    ]);

    function HO(OO) {
      return SO.has(OO)
    }
    async function IO(OO) {
      const DO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO).get(OO);
      return DO ? DO().catch((DO => (console.error(`Failed to load achievement art for ${OO}`, DO), null))) : null
    }
  },
  56480: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      FriendsFeedAchievementIcon: () => LO,
      getFriendsFeedAchievementDescription: () => aO,
      getFriendsFeedAchievementTitle: () => kO,
      hasFriendsFeedAchievementIcon: () => QO
    });
    var TO = MO(38497),
      SO = MO(4406),
      HO = MO(38485),
      IO = MO(38490),
      uO = MO(1386);

    function kO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = TO.d.getDefinition(OO)) || void 0 === MO ? void 0 : MO.title) && void 0 !== DO ? DO : null
    }

    function aO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = TO.d.getDefinition(OO)) || void 0 === MO ? void 0 : MO.description) && void 0 !== DO ? DO : null
    }

    function QO(OO) {
      const DO = (0, SO.m)(OO);
      return null !== DO && void 0 !== TO.d.getDefinition(OO) && (0, IO.b)(DO.scope)
    }

    function LO(OO) {
      let {
        achievementKey: DO
      } = OO;
      const MO = (0, SO.m)(DO);
      return MO && TO.d.getDefinition(DO) ? (0, uO.jsx)(HO.c, {
        scope: MO.scope,
        id: MO.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);