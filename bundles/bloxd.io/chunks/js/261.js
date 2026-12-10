export const id = 261;
export const ids = [260, 261];
export const modules = {
  40005: (ff, tf, If) => {
    If.d(tf, {
      d: () => Cf,
      f: () => uf,
      g: () => of
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(4145),
      nf = If(40019),
      Ef = If(40044),
      af = If(1379),
      df = If(40014),
      sf = If(40035),
      Df = If(1474);

    function zf(ff) {
      let {
        achievementKey: tf,
        unlockedAt: If
      } = ff;
      const {
        t: bf,
        selectedLanguage: ef
      } = (0, af.B)(), Ef = (0, Lf.o)(tf), zf = nf.g.getDefinition(tf);
      if (!Ef || !zf) return null;
      const uf = null === If ? zf.title : `${zf.title}\n${bf("achievements:unlockedOn",{date:(0,sf.c)(ef.code,If)})}`;
      return (0, Df.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: uf,
        children: (0, Df.jsx)(df.e, {
          scope: Ef.scope,
          id: Ef.name,
          locked: !1
        })
      })
    }

    function uf(ff) {
      var tf;
      let {
        unlock: If,
        onPick: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = null === If.achKey ? null : nf.g.getDefinition(If.achKey);
      if (null !== If.achKey && !Lf) return null;
      const Ef = null !== If.achKey ? (0, Df.jsx)(zf, {
        achievementKey: If.achKey,
        unlockedAt: If.achUnlockedAt
      }) : (0, Df.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ef("achievements:secretTitle"),
        children: (0, Df.jsx)(Xf, {
          scope: If.achScope
        })
      });
      return bf ? (0, Df.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf.title) && void 0 !== tf ? tf : ef("achievements:secretTitle"),
        onClick: bf,
        children: Ef
      }) : Ef
    }

    function Xf(ff) {
      let {
        scope: tf
      } = ff;
      return (0, Df.jsx)(df.e, {
        scope: tf,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function of(ff) {
      return nf.g.getKnownKeys(ff)
    }

    function Cf(ff) {
      let {
        showcase: tf,
        compact: If = !1,
        showsEmptySlots: bf = !1,
        onPick: Lf
      } = ff;
      const af = of(tf);
      return (0, Df.jsx)("div", {
        className: ef()("AchievementShowcaseBanner", {
          Compact: If
        }),
        children: Array.from({
          length: bf ? Ef.e : af.length
        }, ((ff, tf) => {
          const bf = tf < af.length ? af[tf] : null,
            Ef = null === bf ? null : nf.g.getDefinition(bf),
            df = (0, Df.jsxs)(Df.Fragment, {
              children: [null !== bf && (0, Df.jsx)(zf, {
                achievementKey: bf,
                unlockedAt: null
              }), !If && Ef && (0, Df.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Ef.title
              })]
            });
          return Lf && null !== bf && Ef ? (0, Df.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Ef.title,
            onClick: () => {
              Lf(bf)
            },
            children: df
          }, bf) : (0, Df.jsx)("div", {
            className: ef()("AchievementShowcaseSlot", {
              Empty: null === Ef
            }),
            children: df
          }, null !== bf && void 0 !== bf ? bf : `empty${tf}`)
        }))
      })
    }
  },
  39994: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      ProfileCardAchievements: () => zf,
      default: () => Df
    });
    If(40001);
    var bf = If(40063),
      ef = If(1379),
      Lf = If(1686),
      nf = If(40005),
      Ef = If(40035),
      af = If(40050),
      df = If(40055),
      sf = If(1474);

    function Df(ff) {
      let {
        player: tf
      } = ff;
      const If = (0, af.i)((0, af.e)(tf));
      return "loaded" === If.status && null !== If.response.achView && (0, df.q)(If.response.achView, !1) ? (0, sf.jsx)(zf, {
        view: If.response.achView
      }) : null
    }

    function zf(ff) {
      var tf;
      let {
        view: If
      } = ff;
      const {
        t: af,
        selectedLanguage: df
      } = (0, ef.B)();
      if (!bf.d && 0 === If.achShowcase.length) return null;
      const Df = (0, bf.f)(null !== (tf = If.achXp) && void 0 !== tf ? tf : 0);
      return (0, sf.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [bf.d && (0, sf.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Ef.O)(af, df.code, Df),
          style: {
            color: (0, bf.e)(Df.level)
          },
          children: [(0, sf.jsx)(Lf.b, {
            name: "trophy"
          }), af("achievements:accountLevel", {
            level: Df.level.toLocaleString(df.code)
          })]
        }), (0, sf.jsx)(nf.d, {
          showcase: If.achShowcase,
          compact: !0
        })]
      })
    }
  },
  40055: (ff, tf, If) => {
    If.d(tf, {
      d: () => zf,
      h: () => af,
      k: () => Df,
      o: () => df,
      p: () => nf,
      q: () => Ef
    });
    var bf = If(40019),
      ef = If(4147),
      Lf = If(4145);

    function nf(ff) {
      return ff.achRecent.length > 0 || ff.achSets.some((ff => ff.achUnlocked > 0))
    }

    function Ef(ff, tf) {
      var If;
      return tf || (null !== (If = ff.achXp) && void 0 !== If ? If : 0) > 0 || nf(ff)
    }

    function af(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bf.g;
      const If = [],
        nf = [];
      let Ef = 0;
      for (const bf of ff) {
        const ff = tf.getDefinition(bf);
        ff && (tf.isClaimableIn(bf, []) ? (If.push(bf), Ef += (0, ef.$)(ff)) : nf.push((0, Lf.o)(bf).scope))
      }
      if (0 === If.length && 0 === nf.length) return null;
      const af = new Set(nf);
      return {
        keys: If,
        xp: Ef,
        inGames: nf.length,
        inGameScope: 1 === af.size ? [...af][0] : null
      }
    }

    function df(ff) {
      return ff.achSets.filter((ff => ff.achScope !== ef.bb && ff.achUnlocked > 0)).sort(((ff, tf) => tf.achUnlocked - ff.achUnlocked || tf.achUnlocked / tf.achTotal - ff.achUnlocked / ff.achTotal))
    }
    const sf = 4;

    function Df(ff) {
      return ff > sf + 1 ? sf : ff
    }

    function zf(ff) {
      return ff.achRecent.filter((tf => null === tf.achKey || !ff.achShowcase.includes(tf.achKey)))
    }
  },
  37492: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = 10
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);