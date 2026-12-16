export const id = 270;
export const ids = [270];
export const modules = {
  38027: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => gw,
      f: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(38034),
      pw = Uw(4498),
      ow = Uw(38029),
      Lw = Uw(1853),
      Kw = Uw(3264),
      tw = Uw(1428);
    const ew = new Map;

    function Qw(ww) {
      return (0, ow.g)(ww).then((Pw => {
        if (null !== Pw) {
          ew.set(ww, Pw);
          for (const ww of Object.values(Pw))(0, Kw.j)(ww)
        }
      }))
    }
    const hw = 128;
    let Ew = 0;

    function Zw(ww) {
      let {
        src: Pw,
        silhouette: Uw
      } = ww;
      const [Dw] = (0, Fw.useState)((() => Ew++)), [uw, jw] = (0, Fw.useState)(!1);
      if (uw) return null;
      const pw = `AchievementArtOutline${Dw}${Uw?"Silhouette":""}`;
      return (0, tw.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, tw.jsxs)("filter", {
          id: pw,
          colorInterpolationFilters: "sRGB",
          children: [(0, tw.jsx)("feComponentTransfer", {
            in: Uw ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, tw.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, tw.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Uw ? (0, tw.jsxs)(tw.Fragment, {
            children: [(0, tw.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, tw.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, tw.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, tw.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, tw.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, pw), (0, tw.jsx)("image", {
          href: Pw,
          width: hw,
          height: hw,
          filter: `url(#${pw})`,
          onError: () => {
            jw(!0)
          }
        })]
      })
    }
    const gw = (0, Fw.memo)((function(ww) {
      let {
        scope: Pw,
        id: Uw,
        locked: Dw,
        hidden: Kw = !1,
        lockBadge: Qw = !0,
        className: hw
      } = ww;
      const Ew = function(ww) {
          var Pw;
          const [Uw, Dw] = (0, Fw.useState)(null);
          return (0, Fw.useEffect)((() => {
            if (null === ww || ew.has(ww) || !(0, ow.c)(ww)) return;
            let Pw = !0;
            return (0, ow.g)(ww).then((Uw => {
              null !== Uw && (ew.set(ww, Uw), Pw && Dw({
                scope: ww,
                art: Uw
              }))
            })), () => {
              Pw = !1
            }
          }), [ww]), null === ww ? null : (null === Uw || void 0 === Uw ? void 0 : Uw.scope) === ww ? Uw.art : null !== (Pw = ew.get(ww)) && void 0 !== Pw ? Pw : null
        }(Kw ? null : Pw),
        gw = Ew && Object.hasOwn(Ew, Uw) ? Ew[Uw] : null,
        Ww = Kw ? null : function(ww, Pw) {
          var Uw, Fw;
          return null !== (Uw = null === (Fw = jw.f.getDefinition((0, pw.f)(ww, Pw))) || void 0 === Fw ? void 0 : Fw.category) && void 0 !== Uw ? Uw : null
        }(Pw, Uw);
      return (0, tw.jsxs)("span", {
        className: uw()("AchievementIcon", Ww && `AchievementTile-${Ww}`, hw, {
          AchievementIconLocked: Dw
        }),
        "aria-hidden": "true",
        children: [(0, tw.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Kw && (0, tw.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gw && (0, tw.jsx)(Zw, {
            src: gw,
            silhouette: Dw
          }, gw)]
        }), Dw && Qw && (0, tw.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, tw.jsx)(Lw.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38029: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      g: () => jw
    });
    var Fw = Uw(4506);
    const Dw = new Map([
      [Fw.cb, () => Uw.e(354).then((() => Uw(44105))).then((ww => ww.default))]
    ]);

    function uw(ww) {
      return Dw.has(ww)
    }
    async function jw(ww) {
      const Pw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw).get(ww);
      return Pw ? Pw().catch((Pw => (console.error(`Failed to load achievement art for ${ww}`, Pw), null))) : null
    }
  },
  56380: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      FriendsFeedAchievementIcon: () => tw,
      getFriendsFeedAchievementDescription: () => Lw,
      getFriendsFeedAchievementTitle: () => ow,
      hasFriendsFeedAchievementIcon: () => Kw
    });
    var Fw = Uw(38034),
      Dw = Uw(4498),
      uw = Uw(38027),
      jw = Uw(38029),
      pw = Uw(1428);

    function ow(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = Fw.f.getDefinition(ww)) || void 0 === Uw ? void 0 : Uw.title) && void 0 !== Pw ? Pw : null
    }

    function Lw(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = Fw.f.getDefinition(ww)) || void 0 === Uw ? void 0 : Uw.description) && void 0 !== Pw ? Pw : null
    }

    function Kw(ww) {
      const Pw = (0, Dw.l)(ww);
      return null !== Pw && void 0 !== Fw.f.getDefinition(ww) && (0, jw.c)(Pw.scope)
    }

    function tw(ww) {
      let {
        achievementKey: Pw
      } = ww;
      const Uw = (0, Dw.l)(Pw);
      return Uw && Fw.f.getDefinition(Pw) ? (0, pw.jsx)(uw.d, {
        scope: Uw.scope,
        id: Uw.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);