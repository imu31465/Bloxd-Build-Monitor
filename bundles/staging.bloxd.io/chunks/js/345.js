export const id = 345;
export const ids = [345];
export const modules = {
  45327: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AchievementsMenuBody: () => Fe,
      AchievementsTabLabel: () => pe,
      AchievementsTabShown: () => he,
      default: () => ve
    });
    je(39875);
    var le = je(69),
      Me = je(439),
      ae = je(20),
      Re = je(1412),
      ne = je(1815),
      Ye = je(45334),
      re = je(45373),
      oe = je(45379),
      Ke = je(45395),
      ie = je(45458),
      Ae = je(45405),
      we = je(45460),
      fe = je(39909),
      Ne = je(45471),
      Pe = je(1515);
    const me = 9;

    function pe() {
      var ee, Qe;
      const {
        t: je,
        selectedLanguage: le
      } = (0, Re.F)(), {
        claimable: Me
      } = (0, re.f)(), ne = (0, re.j)(), {
        openEverythingMenuName: Ye
      } = (0, ae.n)(["openEverythingMenuName"]), oe = (0, fe.h)(ne || null === Ye ? null : we.e), Ke = (0, we.f)("loaded" === oe.status ? oe.response : null, null), ie = ne ? Me.length : null !== (ee = null === (Qe = Ke.snapshot) || void 0 === Qe ? void 0 : Qe.claimable.length) && void 0 !== ee ? ee : 0, Ae = le.code;
      return (0, Pe.jsxs)(Pe.Fragment, {
        children: [je("achievements:tab"), ie > 0 && (0, Pe.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": je("achievements:toClaim", {
            count: ie.toLocaleString(Ae)
          }),
          children: ie > me ? `${me.toLocaleString(Ae)}+` : ie.toLocaleString(Ae)
        })]
      })
    }
    const ce = {
      claim: async ee => {
        if (!Ye.achievementClientState.claim(ee)) throw new Error("The claim request wasn't sent");
        (0, fe.d)()
      },
      claimAll: async () => {
        if (!Ye.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, fe.d)()
      }
    };

    function ve() {
      const ee = (0, re.f)(),
        Qe = (0, re.j)(),
        je = (0, Ae.e)(),
        [Me] = (0, le.useState)(Ne.g);
      (0, le.useEffect)((() => {
        (0, ne.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Ne.c)()
      }), []);
      const ae = (0, fe.h)(Qe ? null : we.e),
        Re = (0, we.f)("loaded" === ae.status ? ae.response : null, we.b);
      return Qe || null !== Re.snapshot ? (0, Pe.jsx)(Fe, {
        snapshot: Qe ? ee : Re.snapshot,
        canChange: Qe,
        saveShowcase: Qe ? Ge : Re.saveShowcase,
        claims: Qe ? ce : Re.claims,
        friends: je,
        openOnKey: Me
      }) : (0, Pe.jsx)(Se, {
        failed: "loading" !== ae.status
      })
    }

    function Se(ee) {
      let {
        failed: Qe
      } = ee;
      const {
        t: je
      } = (0, Re.F)();
      return (0, Pe.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Pe.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Pe.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Qe && (0, Pe.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: je("achievements:loadFailed")
            })
          })
        })
      })
    }

    function he(ee) {
      let {
        children: Qe
      } = ee;
      const {
        hidden: je
      } = (0, re.f)(), {
        openEverythingMenuName: Re
      } = (0, ae.n)(["openEverythingMenuName"]), ne = !0 === je && Re === Me.A;
      return (0, le.useEffect)((() => {
        ne && ae.d.set({
          openEverythingMenuName: Me.r.SETTINGS
        })
      }), [ne]), !0 === je ? null : (0, Pe.jsx)(Pe.Fragment, {
        children: Qe
      })
    }
    async function Ge(ee) {
      if (!Ye.achievementClientState.setShowcase(ee)) throw new Error("The showcase request wasn't sent")
    }

    function Fe(ee) {
      let {
        snapshot: Qe,
        canChange: je,
        saveShowcase: le = (je ? Ge : null),
        claims: Me = (je ? ce : null),
        friends: ae,
        openOnKey: ne = null
      } = ee;
      const {
        t: Ye
      } = (0, Re.F)(), Ae = {
        claims: Me,
        saveShowcase: le,
        rarities: (0, re.e)(),
        friends: ae
      };
      return (0, Pe.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Pe.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Pe.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Pe.jsx)(ie.d, {
              level: Qe.level,
              wide: !0
            }), Me && (0, Pe.jsx)(Ke.b, {
              snapshot: Qe,
              claims: Me,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Qe.hasRecord && (0, Pe.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Ye("achievements:noRecordYet")
            }), !je && 0 === Qe.claimable.length && Qe.unclaimed.length > 0 && (0, Pe.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Ye("achievements:readOnly")
            })]
          }), (0, Pe.jsx)(oe.b, {
            snapshot: Qe,
            context: Ae,
            openOnKey: ne
          })]
        })
      })
    }
  },
  45471: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      g: () => Re,
      k: () => ae
    });
    const le = 5e3;
    let Me = null;

    function ae(ee) {
      Me = {
        key: ee,
        atMs: performance.now()
      }
    }

    function Re() {
      return Me && performance.now() - Me.atMs < le ? Me.key : null
    }

    function ne() {
      Me = null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);