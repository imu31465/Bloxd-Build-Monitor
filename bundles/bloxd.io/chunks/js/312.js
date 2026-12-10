export const id = 312;
export const ids = [312];
export const modules = {
  42274: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      AchievementsMenuBody: () => lf,
      AchievementsTabLabel: () => Jf,
      AchievementsTabShown: () => kf,
      default: () => Tf
    });
    If(40001);
    var bf = If(77),
      ef = If(440),
      Lf = If(22),
      nf = If(1379),
      Ef = If(1799),
      af = If(42280),
      df = If(42309),
      sf = If(42312),
      Df = If(42332),
      zf = If(42387),
      uf = If(42342),
      Xf = If(42393),
      of = If(40050),
      Cf = If(42407),
      wf = If(1474);
    const Uf = 9;

    function Jf() {
      var ff, tf;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, nf.B)(), {
        claimable: ef
      } = (0, df.f)(), Ef = (0, df.g)(), {
        openEverythingMenuName: af
      } = (0, Lf.m)(["openEverythingMenuName"]), sf = (0, of.i)(Ef || null === af ? null : Xf.e), Df = (0, Xf.f)("loaded" === sf.status ? sf.response : null, null), zf = Ef ? ef.length : null !== (ff = null === (tf = Df.snapshot) || void 0 === tf ? void 0 : tf.claimable.length) && void 0 !== ff ? ff : 0, uf = bf.code;
      return (0, wf.jsxs)(wf.Fragment, {
        children: [If("achievements:tab"), zf > 0 && (0, wf.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": If("achievements:toClaim", {
            count: zf.toLocaleString(uf)
          }),
          children: zf > Uf ? `${Uf.toLocaleString(uf)}+` : zf.toLocaleString(uf)
        })]
      })
    }
    const rf = {
      claim: async ff => {
        if (!af.achievementClientState.claim(ff)) throw new Error("The claim request wasn't sent");
        (0, of.g)()
      },
      claimAll: async () => {
        if (!af.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, of.g)()
      }
    };

    function Tf() {
      const ff = (0, df.f)(),
        tf = (0, df.g)(),
        If = (0, uf.g)(),
        [ef] = (0, bf.useState)(Cf.c);
      (0, bf.useEffect)((() => {
        (0, Ef.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Cf.b)()
      }), []);
      const Lf = (0, of.i)(tf ? null : Xf.e),
        nf = (0, Xf.f)("loaded" === Lf.status ? Lf.response : null, Xf.c);
      return tf || null !== nf.snapshot ? (0, wf.jsx)(lf, {
        snapshot: tf ? ff : nf.snapshot,
        canChange: tf,
        saveShowcase: tf ? Kf : nf.saveShowcase,
        claims: tf ? rf : nf.claims,
        friends: If,
        openOnKey: ef
      }) : (0, wf.jsx)(Of, {
        failed: "loading" !== Lf.status
      })
    }

    function Of(ff) {
      let {
        failed: tf
      } = ff;
      const {
        t: If
      } = (0, nf.B)();
      return (0, wf.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, wf.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, wf.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: tf && (0, wf.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: If("achievements:loadFailed")
            })
          })
        })
      })
    }

    function kf(ff) {
      let {
        children: tf
      } = ff;
      const {
        hidden: If
      } = (0, df.f)(), {
        openEverythingMenuName: nf
      } = (0, Lf.m)(["openEverythingMenuName"]), Ef = !0 === If && nf === ef.w;
      return (0, bf.useEffect)((() => {
        Ef && Lf.c.set({
          openEverythingMenuName: ef.r.SETTINGS
        })
      }), [Ef]), !0 === If ? null : (0, wf.jsx)(wf.Fragment, {
        children: tf
      })
    }
    async function Kf(ff) {
      if (!af.achievementClientState.setShowcase(ff)) throw new Error("The showcase request wasn't sent")
    }

    function lf(ff) {
      let {
        snapshot: tf,
        canChange: If,
        saveShowcase: bf = (If ? Kf : null),
        claims: ef = (If ? rf : null),
        friends: Lf,
        openOnKey: Ef = null
      } = ff;
      const {
        t: af
      } = (0, nf.B)(), uf = {
        claims: ef,
        saveShowcase: bf,
        rarities: (0, df.b)(),
        friends: Lf
      };
      return (0, wf.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, wf.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, wf.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, wf.jsx)(zf.c, {
              level: tf.level,
              wide: !0
            }), ef && (0, wf.jsx)(Df.d, {
              snapshot: tf,
              claims: ef,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !tf.hasRecord && (0, wf.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: af("achievements:noRecordYet")
            }), !If && 0 === tf.claimable.length && tf.unclaimed.length > 0 && (0, wf.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: af("achievements:readOnly")
            })]
          }), (0, wf.jsx)(sf.c, {
            snapshot: tf,
            context: uf,
            openOnKey: Ef
          })]
        })
      })
    }
  },
  42407: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      c: () => nf,
      f: () => Lf
    });
    const bf = 5e3;
    let ef = null;

    function Lf(ff) {
      ef = {
        key: ff,
        atMs: performance.now()
      }
    }

    function nf() {
      return ef && performance.now() - ef.atMs < bf ? ef.key : null
    }

    function Ef() {
      ef = null
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);