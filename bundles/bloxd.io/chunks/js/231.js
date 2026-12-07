export const id = 231;
export const ids = [231];
export const modules = {
  39743: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => ap
    });
    var Zx = gx(74),
      Px = gx(1855),
      Ux = gx(488),
      bx = gx(787),
      Fx = gx(1953),
      fx = gx(1498),
      zx = gx(1870),
      kx = gx(1834),
      sx = gx(4716);
    const ax = {
      retries: 2,
      minTimeout: 2e3
    };
    var wx = gx(1363),
      Nx = gx(1946),
      lx = gx(1369),
      Ix = gx(2357),
      cx = gx(1429),
      vx = gx(462),
      dx = gx(4031),
      Yx = gx(5580),
      qx = gx(1780),
      hx = gx(1770),
      nx = gx(1844),
      ox = gx(4364),
      Lx = gx(4402),
      Tx = gx(16246),
      Cx = gx(3677),
      Hx = gx(1352),
      Bx = gx.n(Hx),
      ex = gx(1693),
      Xx = gx(1526);

    function yx(xx) {
      let {
        icon: px,
        label: gx,
        value: Zx,
        tone: Px
      } = xx;
      return (0, Xx.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${Px}`,
        children: [(0, Xx.jsx)(ex.b, {
          name: px,
          className: "PlayerProfileStatIcon"
        }), (0, Xx.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Xx.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: gx
          }), (0, Xx.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Zx
          })]
        })]
      })
    }
    var Dx = gx(36814),
      Jx = gx(5983);
    var Qx = gx(5152),
      Kx = gx(1662),
      Wx = gx(6126),
      tx = gx(6134),
      Ox = gx(6117);

    function Vx(xx, px, gx) {
      const Zx = [];
      for (let Px = gx - (0, Jx.o)(gx); Px + Jx.d > px; Px -= Jx.d) {
        const Ux = [];
        for (let Zx = Px; Zx < Px + Jx.d; Zx++) Ux.push(Zx < px || Zx > gx ? null : {
          day: Zx,
          played: xx.has(Zx)
        });
        Zx.push({
          start: Px,
          days: Ux
        })
      }
      return Zx
    }
    const Mx = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Gx(xx) {
      return xx instanceof HTMLElement && void 0 !== xx.dataset.day ? {
        element: xx,
        day: Number(xx.dataset.day)
      } : null
    }
    const Sx = (0, Zx.memo)((function(xx) {
        var px, gx, Px, bx;
        let {
          playDays: Fx,
          hidden: fx,
          extraPlayedDay: zx,
          visibility: kx,
          onVisibilityChange: sx,
          userContext: ax,
          ownStreak: wx,
          streakSaveWaitMs: Nx,
          lastInGameDays: lx,
          onStreakSaved: Ix
        } = xx;
        const {
          t: vx,
          selectedLanguage: dx
        } = (0, cx.D)(), [Yx, qx] = (0, Zx.useState)("last12Months"), [hx, nx] = (0, Zx.useState)(null), [ox, Lx] = (0, Zx.useState)(null), {
          played: Tx,
          lastDay: Cx
        } = (0, Zx.useMemo)((() => {
          const xx = new Set((0, Jx.n)(Fx));
          return null !== zx && xx.add(zx), {
            played: xx,
            lastDay: Math.max((0, Jx.k)(), ...xx)
          }
        }), [Fx, zx]), Hx = (0, Zx.useMemo)((() => new Set(null === wx || void 0 === wx ? void 0 : wx.savedPlayDays)), [null === wx || void 0 === wx ? void 0 : wx.savedPlayDays]), ex = (0, Zx.useMemo)((() => new Set(null === wx || void 0 === wx ? void 0 : wx.frozenPlayDays)), [null === wx || void 0 === wx ? void 0 : wx.frozenPlayDays]), yx = null !== (px = null === wx || void 0 === wx ? void 0 : wx.streakSavePrice) && void 0 !== px ? px : null, Dx = null !== (gx = null === wx || void 0 === wx ? void 0 : wx.streakFreezePrice) && void 0 !== gx ? gx : null, Sx = null !== yx, ux = (0, Zx.useMemo)((() => {
          if (!Sx) return null;
          const xx = function(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Zx = px - 1; Zx >= px - gx; Zx--)
              if (!xx.has(Zx)) return xx.has(Zx - 1) ? Zx : null;
            return null
          }(new Set((0, Jx.n)(Fx)), Cx);
          return null !== xx && null !== lx && xx >= lx.first && xx <= lx.last ? null : xx
        }), [Sx, Fx, Cx, lx]), ix = null !== ux || null !== Dx, [rx, mx] = (0, Zx.useState)(0), Ex = (0, Zx.useMemo)((() => {
          var xx;
          const px = null === lx ? null : null !== (xx = lx.endedAt) && void 0 !== xx ? xx : Date.now(),
            gx = Math.max(Date.now() + Nx, null === px ? 0 : px + 3e5);
          return gx > Date.now() ? gx : null
        }), [Nx, lx, Fx, rx]);
        (0, Zx.useEffect)((() => {
          if (null === Ex || !ix) return;
          const xx = setTimeout((() => {
            Ix().finally((() => {
              mx((xx => xx + 1))
            }))
          }), Ex - Date.now());
          return () => {
            clearTimeout(xx)
          }
        }), [Ex, ix, Ix]);
        const jx = (0, Zx.useCallback)(((xx, px) => {
            Lx(null === xx ? null : {
              refusal: xx,
              day: px
            })
          }), []),
          [Rx, Ax] = (0, Zx.useState)(null),
          xp = null === ox || null === ux || ox.day !== ux && "dayChanged" !== ox.refusal || "inGame" === ox.refusal && null === Ex ? null : ox.refusal,
          pp = (0, Jx.q)(Cx),
          {
            weeks: gp,
            daysPlayed: Zp,
            streak: Pp
          } = (0, Zx.useMemo)((() => {
            const {
              first: xx,
              last: px
            } = (0, Jx.j)(Yx, Cx);
            let gx = 0;
            for (const Zx of Tx) Zx >= xx && Zx <= px && !ex.has(Zx) && gx++;
            return {
              weeks: Vx(Tx, xx, px),
              daysPlayed: gx,
              streak: (0, Jx.h)(Tx, Cx)
            }
          }), [Tx, Cx, Yx, ex]),
          Up = (0, Zx.useMemo)((() => {
            const xx = [{
              value: "last12Months",
              label: vx("homePage:profileDaysPlayedLast12Months")
            }];
            for (let px = pp; px >= Jx.g; px--) xx.push({
              value: String(px),
              label: String(px)
            });
            return xx
          }), [pp, vx]),
          bp = (0, Zx.useMemo)((() => new Intl.DateTimeFormat(dx.code, {
            month: "short",
            timeZone: "UTC"
          })), [dx.code]),
          Fp = (0, Zx.useMemo)((() => Jx.t.map((xx => ({
            value: xx,
            label: vx(Mx[xx])
          })))), [vx]),
          fp = (0, Zx.useCallback)((xx => {
            if ("mouse" !== xx.pointerType) return;
            const px = Gx(xx.target),
              gx = xx.target === xx.currentTarget || xx.target instanceof HTMLElement && xx.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === px && gx || nx(px)
          }), []),
          zp = (0, Zx.useCallback)((xx => {
            "mouse" === xx.pointerType && nx(null)
          }), []),
          kp = (0, Zx.useCallback)((xx => {
            nx(Gx(xx.target))
          }), []),
          sp = (0, Zx.useCallback)((() => {
            nx(null)
          }), []);
        return (0, Xx.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [fx && (0, Xx.jsxs)(Xx.Fragment, {
            children: [(0, Xx.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: vx("homePage:profileDaysPlayed")
            }), (0, Xx.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: vx("homePage:profileDaysPlayedHidden")
            })]
          }), !fx && (0, Xx.jsxs)(Xx.Fragment, {
            children: [(0, Xx.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, Xx.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === Zp ? vx("homePage:profileDaysPlayedCountOne") : vx("homePage:profileDaysPlayedCount", {
                  count: Zp.toLocaleString(dx.code)
                })
              }), Pp > 0 && (0, Xx.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: vx("homePage:profileDaysPlayedStreak", {
                  count: Pp.toLocaleString(dx.code)
                })
              }), (null !== yx || null !== Dx) && (0, Xx.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== ux && null !== yx && (0, Xx.jsx)(tx.b, {
                  day: ux,
                  today: Cx,
                  played: Tx,
                  price: yx,
                  disabled: null !== Ex,
                  userContext: ax,
                  onSaved: Ix,
                  onError: jx
                }), null !== Dx && (0, Xx.jsx)(Ox.e, {
                  vk: null !== (Px = null === wx || void 0 === wx ? void 0 : wx.streakFreezes) && void 0 !== Px ? Px : 0,
                  price: Dx,
                  disabled: null !== Ex,
                  userContext: ax,
                  onBought: Ix,
                  onError: Ax
                })]
              }), (0, Xx.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, Xx.jsx)(Qx.e, {
                  options: Up,
                  value: null !== (bx = Up.find((xx => xx.value === String(Yx)))) && void 0 !== bx ? bx : Up[0],
                  onChange: xx => {
                    nx(null), qx("last12Months" === xx.value ? "last12Months" : Number(xx.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== kx && (0, Xx.jsx)(Qx.e, {
                  options: Fp,
                  value: kx,
                  label: vx("homePage:profileVisibility"),
                  onChange: xx => {
                    xx.value !== kx && sx(xx.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, Xx.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: fp,
              onPointerLeave: zp,
              onClick: kp,
              children: gp.map((xx => {
                let {
                  start: px,
                  days: gx
                } = xx;
                const Zx = function(xx) {
                  for (const px of xx)
                    if (null !== px && 1 === new Date(px.day * Ux.h).getUTCDate()) return px.day;
                  return null
                }(gx);
                return (0, Xx.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, Xx.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Zx ? null : bp.format(Zx * Ux.h)
                  }), gx.map(((xx, px) => (0, Xx.jsx)("div", {
                    className: Bx()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === xx || void 0 === xx ? void 0 : xx.played,
                      PlayerProfilePlayGraphSaved: null !== xx && Hx.has(xx.day),
                      PlayerProfilePlayGraphFrozen: null !== xx && ex.has(xx.day),
                      PlayerProfilePlayGraphOutside: null === xx,
                      PlayerProfilePlayGraphShown: null !== xx && xx.day === (null === hx || void 0 === hx ? void 0 : hx.day)
                    }),
                    "data-day": null === xx ? void 0 : xx.day
                  }, px)))]
                }, px)
              }))
            }), null !== hx && (0, Xx.jsx)(Kx.i, {
              reference: hx.element,
              placement: "top",
              className: "",
              onPressOutside: sp,
              children: ex.has(hx.day) ? vx("streakSave:frozenDay", {
                day: (0, Wx.e)(dx.code, hx.day)
              }) : Hx.has(hx.day) ? vx("streakSave:savedDay", {
                day: (0, Wx.e)(dx.code, hx.day)
              }) : (0, Wx.e)(dx.code, hx.day)
            }), null !== xp && (0, Xx.jsx)(tx.e, {
              refusal: xp
            }), null === xp && null !== Rx && (0, Xx.jsx)(tx.e, {
              refusal: Rx
            }), null === xp && null === Rx && ix && null !== Ex && (0, Xx.jsx)(tx.i, {})]
          })]
        })
      })),
      ux = ["playDays", "timePlayed", "matchesPlayed"],
      ix = Jx.t;
    var rx = gx(1648),
      mx = gx(39751),
      Ex = gx(4507);
    const jx = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function Rx(xx) {
      let {
        privacy: px,
        setVisibility: gx
      } = xx;
      const {
        t: Px
      } = (0, cx.D)(), Ux = (0, mx.g)(px), bx = (0, Zx.useMemo)((() => ix.map((xx => ({
        value: xx,
        label: Px(Mx[xx])
      })))), [Px]);
      return (0, Xx.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, Xx.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: Px("homePage:profilePrivacy")
        }), (0, Xx.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: ux.map((xx => {
            var px;
            return (0, Xx.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, Xx.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: Px(jx[xx])
              }), (0, Xx.jsx)(Ex.e, {
                options: bx,
                value: null !== (px = null === Ux || void 0 === Ux ? void 0 : Ux[xx]) && void 0 !== px ? px : null,
                onChange: px => {
                  gx(xx, px)
                },
                ariaLabel: Px(jx[xx])
              })]
            }, xx)
          }))
        })]
      })
    }

    function Ax(xx) {
      let {
        privacy: px,
        setVisibility: gx
      } = xx;
      const {
        t: Px
      } = (0, cx.D)(), Ux = (0, Zx.useMemo)((() => new mx.d), []);
      (0, Zx.useEffect)((() => {
        Ux.set(px)
      }), [Ux, px]);
      const bx = (0, Zx.useRef)(gx);
      bx.current = gx;
      const Fx = (0, Zx.useRef)(null);
      return (0, Zx.useEffect)((() => () => {
        var xx;
        null === (xx = Fx.current) || void 0 === xx || xx.tearDownNotification()
      }), []), (0, Xx.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var xx;
          null === (xx = Fx.current) || void 0 === xx || xx.tearDownNotification(), Fx.current = rx.NotificationProvider.showCustomPopup({
            body: (0, Xx.jsx)(Rx, {
              privacy: Ux,
              setVisibility: (xx, px) => {
                bx.current(xx, px)
              }
            })
          })
        },
        children: [(0, Xx.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, Xx.jsx)(ex.b, {
            name: "lock"
          })
        }), (0, Xx.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, Xx.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: Px("homePage:profilePrivacy")
          }), (0, Xx.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: Px("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, Xx.jsx)(ex.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function xp(xx, px, gx, Px) {
      const [Ux, bx] = (0, Zx.useState)(null), [Fx, fx] = (0, Zx.useState)(px);
      Fx !== px && (fx(px), bx(null));
      const zx = (0, Zx.useRef)({}),
        sx = (0, Zx.useRef)(0),
        ax = (0, Zx.useRef)(null),
        wx = (0, Zx.useRef)({}),
        Nx = (0, Zx.useRef)(!0);
      (0, Zx.useEffect)((() => (Nx.current = !0, () => {
        Nx.current = !1
      })), []);
      const lx = (0, Zx.useCallback)(((xx, px, gx) => {
          bx((Zx => {
            const Px = (null === Zx || void 0 === Zx ? void 0 : Zx.userContext) === xx ? Zx.bySection : {};
            return {
              userContext: xx,
              bySection: {
                ...Px,
                [px]: gx
              }
            }
          }))
        }), []),
        Ix = (0, Zx.useCallback)(((px, gx) => {
          var Zx;
          const Ux = ++sx.current;
          zx.current[px] = Ux, lx(xx, px, gx);
          const bx = () => zx.current[px] === Ux;
          wx.current[px] = (null !== (Zx = wx.current[px]) && void 0 !== Zx ? Zx : Promise.resolve()).then((() => kx.e.setProfileVisibility(xx, px, gx))).then((() => {
            var Zx;
            const Ux = (null === (Zx = ax.current) || void 0 === Zx ? void 0 : Zx.userContext) === xx ? ax.current.bySection : {};
            ax.current = {
              userContext: xx,
              bySection: {
                ...Ux,
                [px]: gx
              }
            }, bx() && Px()
          }), (gx => {
            if (console.error("Failed to set profile visibility", px, gx), bx()) {
              var Zx;
              if (Nx.current) lx(xx, px, (() => {
                var gx;
                return (null === (gx = ax.current) || void 0 === gx ? void 0 : gx.userContext) === xx ? ax.current.bySection[px] : void 0
              })()), rx.NotificationProvider.showAlertPopup({
                title: null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.errorMessageForUser) && void 0 !== Zx ? Zx : "general:error",
                confirmText: "general:ok"
              });
              Px().then((gx => {
                gx && Nx.current && bx() && lx(xx, px, void 0)
              }))
            }
          }))
        }), [xx, Px, lx]);
      return {
        privacy: (0, Zx.useMemo)((() => {
          if (null === gx) return null;
          const px = {
              ...gx
            },
            Zx = (null === Ux || void 0 === Ux ? void 0 : Ux.userContext) === xx ? Ux.bySection : {};
          for (const [xx, gx] of Object.entries(Zx)) void 0 !== gx && (px[xx] = gx);
          return px
        }), [gx, Ux, xx]),
        setVisibility: Ix
      }
    }
    var pp = gx(5981),
      gp = gx(24),
      Zp = gx(2406),
      Pp = gx(4556),
      Up = gx(2465),
      bp = gx(5673),
      Fp = gx(110),
      fp = gx(6142);
    const zp = [Tx],
      kp = (0, dx.c)() ? (0, Zx.lazy)((() => Promise.all([gx.e(283), gx.e(344), gx.e(282), gx.e(290), gx.e(345), gx.e(192)]).then((() => gx(54842))))) : null;

    function sp(xx) {
      var px;
      let {
        profile: gx
      } = xx;
      const {
        t: Zx,
        selectedLanguage: Px
      } = (0, cx.D)();
      let bx = Zx("homePage:profileUnknown");
      if (gx.lastOnline) {
        const xx = (0, cx.o)(Px.code, "homePage:profileTimeAgo");
        bx = Zx("homePage:profileTimeAgo", {
          time: (0, Ux.bb)(xx, gx.lastOnline, Date.now())
        })
      }
      let Fx = Zx("homePage:profileUnknown");
      gx.accountCreatedAt && (Fx = new Date(gx.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const fx = null !== (px = gx.matchesPlayed) && void 0 !== px ? px : 0;
      return (0, Xx.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== gx.timePlayedHidden && (0, Xx.jsx)(yx, {
          tone: "indigo",
          icon: "hourglass",
          label: Zx("homePage:profileTimePlayed"),
          value: (0, Pp.d)(gx.totalPlayMinutes)
        }), (0, Xx.jsx)(yx, {
          tone: "teal",
          icon: "wifi",
          label: Zx("homePage:profileLastOnline"),
          value: bx
        }), (0, Xx.jsx)(yx, {
          tone: "pink",
          icon: "calendar",
          label: Zx("homePage:profileJoined"),
          value: Fx
        }), fx > 0 && (0, Xx.jsx)(yx, {
          tone: "orange",
          icon: "swords",
          label: Zx("homePage:profileMatchesPlayed"),
          value: fx.toLocaleString()
        })]
      })
    }

    function ap() {
      var xx, px, gx;
      const {
        t: dx
      } = (0, cx.D)(), Tx = (0, nx.useNavigatePreserveSearch)(), Hx = (0, wx.m)(), {
        playerName: yx,
        playerUrlName: Jx
      } = (0, Px.y)(), Qx = (0, Px.t)(), Kx = (0, bx.g)(Qx.pathname), Wx = Kx && ("urlId" in Kx ? `urlId:${Kx.urlId}` : `name:${Kx.lowerCaseName}`), tx = (0, Zx.useRef)(Wx);
      tx.current = Wx;
      const {
        userContext: Vx,
        isUserContextUpdating: Mx
      } = (0, lx.c)(), Gx = (0, Zx.useRef)(null), ux = (0, Zx.useRef)(null), ix = (0, Zx.useRef)(null), rx = (0, Zx.useRef)(!1), mx = (0, Zx.useRef)(null), Ex = (0, Zx.useRef)((0, Ux.sc)(zp)), [jx, Rx] = (0, Zx.useState)((() => {
        const xx = Kx && Lx.b.peek(Vx, Kx);
        return xx ? {
          status: "loaded",
          profile: xx,
          playerKey: Wx
        } : {
          status: "loading"
        }
      })), [Pp, ap] = (0, Zx.useState)(0);
      (0, Zx.useEffect)(ox.f, []), (0, Zx.useEffect)((() => {
        Zp.gameBridge.send("leaveGame", {
          reloadPath: null
        }), gp.e.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [Qx.key]);
      const wp = () => {
        const xx = (0, nx.getPreviousLocation)();
        null === xx || xx.startsWith("/play") ? (0, nx.navigateToHomePage)() : Tx(-1)
      };
      (0, fp.c)(wp), (0, Zx.useEffect)((() => {
        var xx;
        if (Mx) return;
        if (!Kx) return void Rx({
          status: "notFound",
          playerKey: Wx
        });
        const px = "urlId" in Kx && (null === (xx = ux.current) || void 0 === xx ? void 0 : xx.urlId) === Kx.urlId && ix.current === Vx;
        if (px && rx.current) return;
        const gx = px ? null : Lx.b.peek(Vx, Kx);
        let Zx = !1;
        const Px = xx => "loaded" === xx.status && (xx.playerKey === Wx || "urlId" in Kx && xx.profile.urlId === Kx.urlId);
        return gx ? (ix.current = Vx, rx.current = !1, Rx({
          status: "loaded",
          profile: gx,
          playerKey: Wx
        }), Lx.b.invalidate(Kx)) : Rx((xx => Px(xx) ? xx : {
          status: "loading"
        })), async function(xx, px) {
          if ("lowerCaseName" in px && px.lowerCaseName.length > fx.h) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await kx.e.getPlayerProfile(xx, px, ax)
            }
          } catch (gx) {
            return (0, sx.c)(gx) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", gx), {
              status: "failed"
            })
          }
        }(Vx, Kx).then((xx => {
          Zx || ("loaded" === xx.status && (ix.current = Vx, rx.current = !0), Rx((px => "failed" === xx.status && Px(px) ? px : {
            ...xx,
            playerKey: Wx
          })))
        })), () => {
          Zx = !0
        }
      }), [Mx, Wx, Vx, Pp]);
      const Np = "loading" === jx.status || jx.playerKey === Wx || "loaded" === jx.status && !!Kx && "urlId" in Kx && jx.profile.urlId === Kx.urlId ? jx : {
          status: "loading"
        },
        lp = "loaded" === Np.status ? Np.profile : null,
        Ip = "loading" === Np.status ? null : function(xx) {
          if ("loaded" === xx.status) {
            const {
              profile: px
            } = xx;
            return (0, zx.W)({
              urlId: px.urlId,
              name: px.player.name,
              ranks: px.player.ranks,
              socialLinks: px.socialLinks
            })
          }
          return "notFound" === xx.status ? (0, zx.gb)() : null
        }(Np),
        cp = null !== lp && void 0 !== lp && lp.urlId ? (0, bx.k)({
          urlId: lp.urlId,
          name: lp.player.name
        }) : null;
      (0, Nx.f)(cp);
      const vp = null !== lp && void 0 !== lp && lp.player.cosmetics.profileEffect ? Cx.i[lp.player.cosmetics.profileEffect] : void 0,
        dp = null !== lp && !Mx && Vx.getPlayerName().toLowerCase() === lp.player.name.toLowerCase(),
        Yp = (0, Up.c)(null === lp || void 0 === lp ? void 0 : lp.player.name),
        qp = dp && Vx.playerHasRank("youtuber");
      ux.current = lp;
      const hp = (0, Zx.useCallback)((() => {
          if (!Kx) return Promise.resolve(!1);
          Lx.b.invalidate(Kx);
          const xx = Lx.b.get(Vx, Kx).then((px => {
            const gx = mx.current;
            return gx && gx !== xx ? gx : tx.current === Wx && (rx.current = !0, Rx({
              status: "loaded",
              profile: px,
              playerKey: Wx
            }), !0)
          })).catch((px => {
            console.error("Failed to refresh user profile", px);
            const gx = mx.current;
            return !(!gx || gx === xx) && gx
          }));
          return mx.current = xx, xx
        }), [Wx, Vx]),
        np = (0, Zx.useMemo)((() => function(xx) {
          return null !== xx && void 0 !== xx && xx.privacy ? xx.privacy : void 0 === (null === xx || void 0 === xx ? void 0 : xx.playDaysVisibility) ? null : {
            playDays: xx.playDaysVisibility
          }
        }(lp)), [lp]),
        {
          privacy: op,
          setVisibility: Lp
        } = xp(Vx, null !== (xx = null === lp || void 0 === lp ? void 0 : lp.player.name) && void 0 !== xx ? xx : null, np, hp),
        Tp = (0, Zx.useCallback)((xx => {
          Lp("playDays", xx)
        }), [Lp]);
      (0, Ox.j)(dp ? lp : null, Vx, hp);
      const Cp = (0, Zx.useCallback)((() => {
        var xx;
        const px = ux.current;
        return !(!px || null === (xx = Gx.current) || void 0 === xx || !xx.isReady()) && (Gx.current.setAllCosmetics(px.player.cosmetics), !0)
      }), []);
      return (0, Zx.useEffect)((() => {
        if (!lp) return;
        let xx, px = !1;
        const gx = () => {
          px || Cp() || (xx = setTimeout(gx, 100))
        };
        return gx(), () => {
          px = !0, clearTimeout(xx)
        }
      }), [lp, Cp]), (0, Xx.jsxs)("div", {
        className: Bx()("PlayerProfile", {
          PlayerProfilePortrait: Hx
        }),
        children: [Ip && (0, Xx.jsx)(Fx.b, {
          meta: Ip
        }), (0, Xx.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [vp && (0, Xx.jsx)(vp, {}), !vp && (0, Xx.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${Ex.current})`
            }
          })]
        }), (0, Xx.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Xx.jsx)(hx.e, {
            onClick: wp,
            children: dx("general:back")
          }), lp && !Mx && !dp && Fp.featureFlags.useSocialFeatures && (0, Xx.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Xx.jsx)(bp.d, {
              playerName: lp.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === Np.status && (0, Xx.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Xx.jsx)(qx.e, {})
        }), ("notFound" === Np.status || "failed" === Np.status) && (0, Xx.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Xx.jsx)(ex.b, {
            name: "face-dizzy"
          }), (0, Xx.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === Np.status ? dx("socialBar:playerNotFound", {
              playerName: null !== Jx && void 0 !== Jx ? Jx : yx
            }) : dx("playerProfile:loadFailed")
          }), "failed" === Np.status && (0, Xx.jsx)(hx.g, {
            onClick: () => {
              ap((xx => xx + 1))
            },
            children: dx("general:tryAgain")
          })]
        }), lp && (0, Xx.jsxs)("div", {
          className: Bx()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== kp
          }),
          children: [(0, Xx.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Xx.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Xx.jsx)(Ix.e, {
                text: (0, vx.x)(lp.player.ranks, lp.player.name, lp.player.nameColour),
                friendBadgeFor: Yp ? lp.player.name : void 0
              })
            }), (0, Xx.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Xx.jsx)(Zx.Suspense, {
                fallback: (0, Xx.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Xx.jsx)(qx.e, {})
                }),
                children: (0, Xx.jsx)(ox.e, {
                  ref: Gx,
                  onReady: () => {
                    Cp()
                  }
                })
              })
            })]
          }), (0, Xx.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Xx.jsx)(sp, {
              profile: lp
            }), void 0 !== lp.playDays && (0, Xx.jsx)(Sx, {
              playDays: lp.playDays,
              hidden: !0 === lp.playDaysHidden,
              extraPlayedDay: dp && void 0 !== lp.playDaysVisibility ? (0, pp.i)(lp.player.name) : null,
              visibility: null !== (px = null === op || void 0 === op ? void 0 : op.playDays) && void 0 !== px ? px : null,
              onVisibilityChange: Tp,
              userContext: Vx,
              ownStreak: dp ? lp : null,
              streakSaveWaitMs: dp && null !== (gx = lp.streakSaveWaitMs) && void 0 !== gx ? gx : 0,
              lastInGameDays: dp ? (0, pp.e)(lp.player.name) : null,
              onStreakSaved: hp
            }, lp.player.name), kp && (0, Xx.jsx)(Zx.Suspense, {
              fallback: null,
              children: (0, Xx.jsx)(kp, {
                player: lp.player,
                isOwnProfile: dp
              })
            }), (lp.socialLinks.length > 0 || qp) && (0, Xx.jsx)(Dx.d, {
              socialLinks: lp.socialLinks,
              editable: qp,
              userContext: Vx,
              onLinksUpdated: hp
            }), (0, Xx.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Xx.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: dx("homePage:profileReleasedGames")
              }), 0 === lp.releasedGames.length && (0, Xx.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: dx("homePage:profileNoReleasedGames")
              }), lp.releasedGames.length > 0 && (0, Xx.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: lp.releasedGames.map((xx => (0, Xx.jsx)(Yx.e, {
                  source: {
                    type: "preview",
                    preview: xx
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, xx.schematicId)))
              })]
            }), dp && void 0 !== lp.privacy && null !== op && (0, Xx.jsx)(Ax, {
              privacy: op,
              setVisibility: Lp
            })]
          })]
        })]
      })
    }
  },
  36814: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ix
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(6216),
      bx = gx(1429),
      Fx = gx(1693),
      fx = gx(1770),
      zx = gx(1834),
      kx = gx(1648),
      sx = gx(4018),
      ax = gx(1526);
    const wx = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Nx(xx) {
      let {
        platform: px
      } = xx;
      const gx = "youtube" === px;
      return (0, ax.jsxs)("span", {
        className: Px()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: gx
        }),
        children: [gx && (0, ax.jsx)(sx.e, {
          variant: "white"
        }), !gx && (0, ax.jsx)(Fx.b, {
          name: wx[px].icon,
          kit: "brands"
        })]
      })
    }

    function lx(xx) {
      let {
        platform: px,
        link: gx,
        editable: Zx,
        userContext: Px,
        onLinksUpdated: sx
      } = xx;
      const {
        t: lx
      } = (0, bx.D)(), Ix = wx[px];
      if (!gx && !Zx) return null;

      function cx() {
        var xx;
        if (!Px || !sx) return;
        kx.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ix.name
            }
          },
          prefixText: Ux.t[px],
          placeholderText: "playBloxd",
          initialValue: null !== (xx = null === gx || void 0 === gx ? void 0 : gx.handle) && void 0 !== xx ? xx : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: gx ? "general:remove" : void 0
        }).getResult().then((async xx => {
          if ("notificationTornDown" !== xx && null !== xx) try {
            "submit" === xx.type ? await zx.e.setSocialLink(Px, px, xx.value) : await zx.e.clearSocialLink(Px, px), sx()
          } catch (gx) {
            console.error("Failed to update social link", gx), kx.NotificationProvider.showAlertPopup({
              title: gx.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (gx) {
        const xx = `@${gx.handle}`;
        return (0, ax.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ix.color
          },
          href: gx.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ax.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ax.jsx)(Nx, {
              platform: px
            }), (0, ax.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ax.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: xx
              })
            })]
          }), Zx && (0, ax.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, fx.$)({
              stopPropagation: !0
            }),
            onClick: xx => {
              xx.stopPropagation(), xx.preventDefault(), cx()
            },
            children: (0, ax.jsx)(Fx.b, {
              name: "pen-to-square"
            })
          }), !Zx && (0, ax.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ax.jsx)(Fx.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ax.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ix.color
        },
        ...(0, fx.$)(),
        onClick: () => {
          cx()
        },
        children: [(0, ax.jsx)(Nx, {
          platform: px
        }), (0, ax.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ax.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ix.name
          }), (0, ax.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: lx("homePage:profileSocialLinkAdd")
          })]
        }), (0, ax.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ax.jsx)(Fx.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ix(xx) {
      let {
        socialLinks: px,
        editable: gx = !1,
        userContext: Zx,
        onLinksUpdated: Px
      } = xx;
      if (!gx && 0 === px.length) return null;
      const bx = new Map(px.map((xx => [xx.platform, xx]))),
        Fx = gx ? Ux.p : px.map((xx => xx.platform));
      return (0, ax.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ax.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Fx.map((xx => (0, ax.jsx)(lx, {
            platform: xx,
            link: bx.get(xx),
            editable: gx,
            userContext: Zx,
            onLinksUpdated: Px
          }, xx)))
        })
      })
    }
  },
  39751: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    var Zx = gx(74);
    class Px {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function Ux(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }
  },
  16246: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);