export const id = 161;
export const ids = [161];
export const modules = {
  8928: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx,
      f: () => cx
    });
    var Kx = Hx(4617),
      rx = Hx(3801),
      vx = Hx(3992),
      Bx = Hx(4752),
      ox = Hx(1482);

    function fx(xx) {
      let {
        item: Ex
      } = xx;
      if ("giftVoucher" === Ex.kind) {
        const xx = (0, Kx.e)(Ex.pack);
        return null === xx ? null : (0, ox.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: xx,
          alt: "",
          draggable: !1
        })
      }
      if ("giftDiscount" === Ex.kind) return (0, ox.jsx)(vx.f, {
        className: "MetaInventoryItemArtPicture"
      });
      const Hx = function(xx) {
        switch (xx.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: xx.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: xx.currency, amount: xx.amount
            };
          default:
            return null
        }
      }(Ex);
      return null === Hx ? null : (0, ox.jsx)(Bx.d, {
        reward: Hx
      })
    }

    function cx(xx, Ex) {
      switch (xx.kind) {
        case "giftVoucher":
          return {
            title: (0, rx.h)(xx.pack), detail: Ex("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Ex("metaInventory:xpBoostTitle", {
              multiplier: xx.multiplier
            }), detail: Ex("metaInventory:xpBoostDetail", {
              minutes: xx.minutes
            })
          };
        case "giftDiscount":
          return {
            title: Ex("metaInventory:discountTitle", {
              gems: xx.superGems
            }), detail: Ex("metaInventory:discountDetail")
          };
        case "gameGold":
          return {
            title: Ex(`metaInventory:goldTitle_${xx.currency}`, {
              amount: xx.amount
            }), detail: Ex(`metaInventory:goldArrives_${xx.currency}`)
          }
      }
    }
  },
  8939: (xx, Ex, Hx) => {
    function Kx(xx) {
      switch (xx.kind) {
        case "giftVoucher":
          return `voucher:${xx.pack}`;
        case "xpBoost":
          return `boost:${xx.multiplier}:${xx.minutes}`;
        case "giftDiscount":
          return `discount:${xx.superGems}`;
        case "gameGold":
          return `gold:${xx.currency}:${xx.amount}`
      }
    }

    function rx(xx) {
      const Ex = new Map;
      for (const rx of xx) {
        var Hx;
        const xx = Kx(rx);
        Ex.set(xx, [...null !== (Hx = Ex.get(xx)) && void 0 !== Hx ? Hx : [], rx])
      }
      return [...Ex.entries()].map((xx => {
        let [Ex, Hx] = xx;
        return {
          key: Ex,
          items: [...Hx].sort(((xx, Ex) => {
            var Hx, Kx;
            return (null !== (Hx = xx.expiresAt) && void 0 !== Hx ? Hx : 1 / 0) - (null !== (Kx = Ex.expiresAt) && void 0 !== Kx ? Kx : 1 / 0) || xx.createdAt - Ex.createdAt
          }))
        }
      }))
    }
    Hx.d(Ex, {
      d: () => rx
    })
  },
  40250: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => aE
    });
    var Kx = Hx(76),
      rx = Hx(1857),
      vx = Hx(468),
      Bx = Hx(751),
      ox = Hx(1957),
      fx = Hx(1460),
      cx = Hx(1873),
      Tx = Hx(1834),
      px = Hx(5064);
    const hx = {
      retries: 2,
      minTimeout: 2e3
    };
    var Px = Hx(1319),
      Zx = Hx(1953),
      jx = Hx(1326),
      Yx = Hx(2395),
      Sx = Hx(1391),
      dx = Hx(444),
      Gx = Hx(4211),
      ux = Hx(5980),
      ax = Hx(1781),
      Rx = Hx(1772),
      tx = Hx(1845),
      Ax = Hx(4537),
      bx = Hx(4584),
      Qx = Hx(8921),
      nx = Hx(3806),
      wx = Hx(1311),
      Dx = Hx.n(wx),
      Fx = Hx(1700),
      Xx = Hx(1475),
      qx = Hx(1482);

    function gx(xx) {
      let {
        icon: Ex,
        label: Hx,
        value: Kx,
        tone: rx
      } = xx;
      return (0, qx.jsxs)(Xx.b, {
        level: 3,
        className: `PlayerProfileStat PlayerProfileStat--${rx}`,
        children: [(0, qx.jsx)(Fx.c, {
          name: Ex,
          className: "PlayerProfileStatIcon"
        }), (0, qx.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, qx.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Hx
          }), (0, qx.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Kx
          })]
        })]
      })
    }
    var Vx = Hx(37341),
      Ix = Hx(6357);
    var lx = Hx(5038),
      yx = Hx(1670),
      Ux = Hx(6434),
      kx = Hx(6441),
      Mx = Hx(6431);

    function Jx(xx, Ex, Hx) {
      const Kx = [];
      for (let rx = Hx - (0, Ix.o)(Hx); rx + Ix.d > Ex; rx -= Ix.d) {
        const vx = [];
        for (let Kx = rx; Kx < rx + Ix.d; Kx++) vx.push(Kx < Ex || Kx > Hx ? null : {
          day: Kx,
          played: xx.has(Kx)
        });
        Kx.push({
          start: rx,
          days: vx
        })
      }
      return Kx
    }
    const ex = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function mx(xx) {
      return xx instanceof HTMLElement && void 0 !== xx.dataset.day ? {
        element: xx,
        day: Number(xx.dataset.day)
      } : null
    }
    const Lx = (0, Kx.memo)((function(xx) {
        var Ex, Hx, rx, Bx;
        let {
          playDays: ox,
          hidden: fx,
          extraPlayedDay: cx,
          visibility: Tx,
          onVisibilityChange: px,
          userContext: hx,
          ownStreak: Px,
          streakSaveWaitMs: Zx,
          lastInGameDays: jx,
          onStreakSaved: Yx
        } = xx;
        const {
          t: dx,
          selectedLanguage: Gx
        } = (0, Sx.J)(), [ux, ax] = (0, Kx.useState)("last12Months"), [Rx, tx] = (0, Kx.useState)(null), [Ax, bx] = (0, Kx.useState)(null), {
          played: Qx,
          lastDay: nx
        } = (0, Kx.useMemo)((() => {
          const xx = new Set((0, Ix.n)(ox));
          return null !== cx && xx.add(cx), {
            played: xx,
            lastDay: Math.max((0, Ix.l)(), ...xx)
          }
        }), [ox, cx]), wx = (0, Kx.useMemo)((() => new Set(null === Px || void 0 === Px ? void 0 : Px.savedPlayDays)), [null === Px || void 0 === Px ? void 0 : Px.savedPlayDays]), Fx = (0, Kx.useMemo)((() => new Set(null === Px || void 0 === Px ? void 0 : Px.frozenPlayDays)), [null === Px || void 0 === Px ? void 0 : Px.frozenPlayDays]), gx = null !== (Ex = null === Px || void 0 === Px ? void 0 : Px.streakSavePrice) && void 0 !== Ex ? Ex : null, Vx = null !== (Hx = null === Px || void 0 === Px ? void 0 : Px.streakFreezePrice) && void 0 !== Hx ? Hx : null, Lx = null !== gx, Ox = (0, Kx.useMemo)((() => {
          if (!Lx) return null;
          const xx = function(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Kx = Ex - 1; Kx >= Ex - Hx; Kx--)
              if (!xx.has(Kx)) return xx.has(Kx - 1) ? Kx : null;
            return null
          }(new Set((0, Ix.n)(ox)), nx);
          return null !== xx && null !== jx && xx >= jx.first && xx <= jx.last ? null : xx
        }), [Lx, ox, nx, jx]), Wx = null !== Ox || null !== Vx, [ix, zx] = (0, Kx.useState)(0), Nx = (0, Kx.useMemo)((() => {
          var xx;
          const Ex = null === jx ? null : null !== (xx = jx.endedAt) && void 0 !== xx ? xx : Date.now(),
            Hx = Math.max(Date.now() + Zx, null === Ex ? 0 : Ex + 3e5);
          return Hx > Date.now() ? Hx : null
        }), [Zx, jx, ox, ix]);
        (0, Kx.useEffect)((() => {
          if (null === Nx || !Wx) return;
          const xx = setTimeout((() => {
            Yx().finally((() => {
              zx((xx => xx + 1))
            }))
          }), Nx - Date.now());
          return () => {
            clearTimeout(xx)
          }
        }), [Nx, Wx, Yx]);
        const Cx = (0, Kx.useCallback)(((xx, Ex) => {
            bx(null === xx ? null : {
              refusal: xx,
              day: Ex
            })
          }), []),
          [sx, xE] = (0, Kx.useState)(null),
          EE = null === Ax || null === Ox || Ax.day !== Ox && "dayChanged" !== Ax.refusal || "inGame" === Ax.refusal && null === Nx ? null : Ax.refusal,
          HE = (0, Ix.s)(nx),
          {
            weeks: KE,
            daysPlayed: rE,
            streak: vE
          } = (0, Kx.useMemo)((() => {
            const {
              first: xx,
              last: Ex
            } = (0, Ix.h)(ux, nx);
            let Hx = 0;
            for (const Kx of Qx) Kx >= xx && Kx <= Ex && !Fx.has(Kx) && Hx++;
            return {
              weeks: Jx(Qx, xx, Ex),
              daysPlayed: Hx,
              streak: (0, Ix.g)(Qx, nx)
            }
          }), [Qx, nx, ux, Fx]),
          BE = (0, Kx.useMemo)((() => {
            const xx = [{
              value: "last12Months",
              label: dx("homePage:profileDaysPlayedLast12Months")
            }];
            for (let Ex = HE; Ex >= Ix.f; Ex--) xx.push({
              value: String(Ex),
              label: String(Ex)
            });
            return xx
          }), [HE, dx]),
          oE = (0, Kx.useMemo)((() => new Intl.DateTimeFormat(Gx.code, {
            month: "short",
            timeZone: "UTC"
          })), [Gx.code]),
          fE = (0, Kx.useMemo)((() => Ix.u.map((xx => ({
            value: xx,
            label: dx(ex[xx])
          })))), [dx]),
          cE = (0, Kx.useCallback)((xx => {
            if ("mouse" !== xx.pointerType) return;
            const Ex = mx(xx.target),
              Hx = xx.target === xx.currentTarget || xx.target instanceof HTMLElement && xx.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === Ex && Hx || tx(Ex)
          }), []),
          TE = (0, Kx.useCallback)((xx => {
            "mouse" === xx.pointerType && tx(null)
          }), []),
          pE = (0, Kx.useCallback)((xx => {
            tx(mx(xx.target))
          }), []),
          hE = (0, Kx.useCallback)((() => {
            tx(null)
          }), []);
        return (0, qx.jsxs)(Xx.b, {
          level: 3,
          className: "PlayerProfilePlayGraph",
          children: [fx && (0, qx.jsxs)(qx.Fragment, {
            children: [(0, qx.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: dx("homePage:profileDaysPlayed")
            }), (0, qx.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: dx("homePage:profileDaysPlayedHidden")
            })]
          }), !fx && (0, qx.jsxs)(qx.Fragment, {
            children: [(0, qx.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, qx.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === rE ? dx("homePage:profileDaysPlayedCountOne") : dx("homePage:profileDaysPlayedCount", {
                  count: rE.toLocaleString(Gx.code)
                })
              }), vE > 0 && (0, qx.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: dx("homePage:profileDaysPlayedStreak", {
                  count: vE.toLocaleString(Gx.code)
                })
              }), (null !== gx || null !== Vx) && (0, qx.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Ox && null !== gx && (0, qx.jsx)(kx.b, {
                  day: Ox,
                  today: nx,
                  played: Qx,
                  price: gx,
                  disabled: null !== Nx,
                  userContext: hx,
                  onSaved: Yx,
                  onError: Cx
                }), null !== Vx && (0, qx.jsx)(Mx.d, {
                  held: null !== (rx = null === Px || void 0 === Px ? void 0 : Px.streakFreezes) && void 0 !== rx ? rx : 0,
                  price: Vx,
                  disabled: null !== Nx,
                  userContext: hx,
                  onBought: Yx,
                  onError: xE
                })]
              }), (0, qx.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, qx.jsx)(lx.d, {
                  options: BE,
                  value: null !== (Bx = BE.find((xx => xx.value === String(ux)))) && void 0 !== Bx ? Bx : BE[0],
                  onChange: xx => {
                    tx(null), ax("last12Months" === xx.value ? "last12Months" : Number(xx.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Tx && (0, qx.jsx)(lx.d, {
                  options: fE,
                  value: Tx,
                  label: dx("homePage:profileVisibility"),
                  onChange: xx => {
                    xx.value !== Tx && px(xx.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, qx.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: cE,
              onPointerLeave: TE,
              onClick: pE,
              children: KE.map((xx => {
                let {
                  start: Ex,
                  days: Hx
                } = xx;
                const Kx = function(xx) {
                  for (const Ex of xx)
                    if (null !== Ex && 1 === new Date(Ex.day * vx.j).getUTCDate()) return Ex.day;
                  return null
                }(Hx);
                return (0, qx.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, qx.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Kx ? null : oE.format(Kx * vx.j)
                  }), Hx.map(((xx, Ex) => (0, qx.jsx)("div", {
                    className: Dx()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === xx || void 0 === xx ? void 0 : xx.played,
                      PlayerProfilePlayGraphSaved: null !== xx && wx.has(xx.day),
                      PlayerProfilePlayGraphFrozen: null !== xx && Fx.has(xx.day),
                      PlayerProfilePlayGraphOutside: null === xx,
                      PlayerProfilePlayGraphShown: null !== xx && xx.day === (null === Rx || void 0 === Rx ? void 0 : Rx.day)
                    }),
                    "data-day": null === xx ? void 0 : xx.day
                  }, Ex)))]
                }, Ex)
              }))
            }), null !== Rx && (0, qx.jsx)(yx.j, {
              reference: Rx.element,
              placement: "top",
              className: "",
              onPressOutside: hE,
              children: Fx.has(Rx.day) ? dx("streakSave:frozenDay", {
                day: (0, Ux.d)(Gx.code, Rx.day)
              }) : wx.has(Rx.day) ? dx("streakSave:savedDay", {
                day: (0, Ux.d)(Gx.code, Rx.day)
              }) : (0, Ux.d)(Gx.code, Rx.day)
            }), null !== EE && (0, qx.jsx)(kx.d, {
              refusal: EE
            }), null === EE && null !== sx && (0, qx.jsx)(kx.d, {
              refusal: sx
            }), null === EE && null === sx && Wx && null !== Nx && (0, qx.jsx)(kx.g, {})]
          })]
        })
      })),
      Ox = ["playDays", "timePlayed", "matchesPlayed"],
      Wx = Ix.u;
    var ix = Hx(1662),
      zx = Hx(40256),
      Nx = Hx(4667),
      Cx = Hx(1505);
    const sx = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function xE(xx) {
      let {
        privacy: Ex,
        setVisibility: Hx
      } = xx;
      const {
        t: rx
      } = (0, Sx.J)(), vx = (0, zx.i)(Ex), Bx = (0, Kx.useMemo)((() => Wx.map((xx => ({
        value: xx,
        label: rx(ex[xx])
      })))), [rx]);
      return (0, qx.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, qx.jsx)(Cx.e, {
          children: rx("homePage:profilePrivacy")
        }), (0, qx.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: Ox.map((xx => {
            var Ex;
            return (0, qx.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, qx.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: rx(sx[xx])
              }), (0, qx.jsx)(Nx.d, {
                options: Bx,
                value: null !== (Ex = null === vx || void 0 === vx ? void 0 : vx[xx]) && void 0 !== Ex ? Ex : null,
                onChange: Ex => {
                  Hx(xx, Ex)
                },
                ariaLabel: rx(sx[xx])
              })]
            }, xx)
          }))
        })]
      })
    }

    function EE(xx) {
      let {
        privacy: Ex,
        setVisibility: Hx
      } = xx;
      const {
        t: rx
      } = (0, Sx.J)(), vx = (0, Kx.useMemo)((() => new zx.e), []);
      (0, Kx.useEffect)((() => {
        vx.set(Ex)
      }), [vx, Ex]);
      const Bx = (0, Kx.useRef)(Hx);
      Bx.current = Hx;
      const ox = (0, Kx.useRef)(null);
      return (0, Kx.useEffect)((() => () => {
        var xx;
        null === (xx = ox.current) || void 0 === xx || xx.tearDownNotification()
      }), []), (0, qx.jsxs)(Xx.b, {
        as: "button",
        level: 3,
        surface: "control",
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var xx;
          null === (xx = ox.current) || void 0 === xx || xx.tearDownNotification(), ox.current = ix.NotificationProvider.showCustomPopup({
            body: (0, qx.jsx)(xE, {
              privacy: vx,
              setVisibility: (xx, Ex) => {
                Bx.current(xx, Ex)
              }
            })
          })
        },
        children: [(0, qx.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, qx.jsx)(Fx.c, {
            name: "lock"
          })
        }), (0, qx.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, qx.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: rx("homePage:profilePrivacy")
          }), (0, qx.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: rx("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, qx.jsx)(Fx.c, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }
    Hx(8916);
    var HE = Hx(6127),
      KE = Hx(8928),
      rE = Hx(8939),
      vE = Hx(6967),
      BE = Hx(4902);
    const oE = 6;

    function fE() {
      const {
        t: xx
      } = (0, Sx.J)(), {
        userContext: Ex
      } = (0, jx.c)(), Hx = (0, BE.x)(Ex);
      if (null === Hx || 0 === Hx.items.length) return null;
      const Kx = (0, rE.d)(Hx.items),
        rx = function(xx) {
          return xx.items.filter((xx => xx.isNew)).length
        }(Hx) > 0;
      return (0, qx.jsxs)("section", {
        className: "MetaInventoryProfileRow",
        children: [(0, qx.jsxs)("h2", {
          className: "MetaInventoryProfileRowTitle SmallTextBold",
          children: [(0, qx.jsx)(HE.e, {}), xx("metaInventory:title")]
        }), (0, qx.jsxs)(tx.LinkPreserveSearch, {
          className: "MetaInventoryProfileRowLink",
          to: vE.b,
          "data-meta-inventory-row": !0,
          showPress: !0,
          children: [(0, qx.jsx)("span", {
            className: "MetaInventoryProfileRowItems",
            children: Kx.slice(0, oE).map((xx => (0, qx.jsxs)("span", {
              className: "MetaInventoryItemArt",
              children: [(0, qx.jsx)(KE.e, {
                item: xx.items[0]
              }), xx.items.length > 1 && (0, qx.jsxs)("span", {
                className: "MetaInventoryItemCount SmallTextBold",
                children: ["\xd7", xx.items.length]
              })]
            }, xx.key)))
          }), (0, qx.jsxs)("span", {
            className: "MetaInventoryProfileRowMore SmallTextBold",
            children: [rx && (0, qx.jsx)("span", {
              className: "MetaInventoryProfileRowNew",
              children: xx("metaInventory:new")
            }), xx("metaInventory:seeAll"), (0, qx.jsx)(Fx.c, {
              name: "arrow-right"
            })]
          })]
        })]
      })
    }

    function cE(xx, Ex, Hx, rx) {
      const [vx, Bx] = (0, Kx.useState)(null), [ox, fx] = (0, Kx.useState)(Ex);
      ox !== Ex && (fx(Ex), Bx(null));
      const cx = (0, Kx.useRef)({}),
        px = (0, Kx.useRef)(0),
        hx = (0, Kx.useRef)(null),
        Px = (0, Kx.useRef)({}),
        Zx = (0, Kx.useRef)(!0);
      (0, Kx.useEffect)((() => (Zx.current = !0, () => {
        Zx.current = !1
      })), []);
      const jx = (0, Kx.useCallback)(((xx, Ex, Hx) => {
          Bx((Kx => {
            const rx = (null === Kx || void 0 === Kx ? void 0 : Kx.userContext) === xx ? Kx.bySection : {};
            return {
              userContext: xx,
              bySection: {
                ...rx,
                [Ex]: Hx
              }
            }
          }))
        }), []),
        Yx = (0, Kx.useCallback)(((Ex, Hx) => {
          var Kx;
          const vx = ++px.current;
          cx.current[Ex] = vx, jx(xx, Ex, Hx);
          const Bx = () => cx.current[Ex] === vx;
          Px.current[Ex] = (null !== (Kx = Px.current[Ex]) && void 0 !== Kx ? Kx : Promise.resolve()).then((() => Tx.d.setProfileVisibility(xx, Ex, Hx))).then((() => {
            var Kx;
            const vx = (null === (Kx = hx.current) || void 0 === Kx ? void 0 : Kx.userContext) === xx ? hx.current.bySection : {};
            hx.current = {
              userContext: xx,
              bySection: {
                ...vx,
                [Ex]: Hx
              }
            }, Bx() && rx()
          }), (Hx => {
            if (console.error("Failed to set profile visibility", Ex, Hx), Bx()) {
              var Kx;
              if (Zx.current) jx(xx, Ex, (() => {
                var Hx;
                return (null === (Hx = hx.current) || void 0 === Hx ? void 0 : Hx.userContext) === xx ? hx.current.bySection[Ex] : void 0
              })()), ix.NotificationProvider.showAlertPopup({
                title: null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.errorMessageForUser) && void 0 !== Kx ? Kx : "general:error",
                confirmText: "general:ok"
              });
              rx().then((Hx => {
                Hx && Zx.current && Bx() && jx(xx, Ex, void 0)
              }))
            }
          }))
        }), [xx, rx, jx]);
      return {
        privacy: (0, Kx.useMemo)((() => {
          if (null === Hx) return null;
          const Ex = {
              ...Hx
            },
            Kx = (null === vx || void 0 === vx ? void 0 : vx.userContext) === xx ? vx.bySection : {};
          for (const [xx, Hx] of Object.entries(Kx)) void 0 !== Hx && (Ex[xx] = Hx);
          return Ex
        }), [Hx, vx, xx]),
        setVisibility: Yx
      }
    }
    var TE = Hx(6355),
      pE = Hx(25),
      hE = Hx(2437),
      PE = Hx(4714),
      ZE = Hx(2485),
      jE = Hx(6064),
      YE = Hx(113),
      SE = Hx(6449);
    const dE = [Qx],
      GE = (0, Gx.c)() ? (0, Kx.lazy)((() => Promise.all([Hx.e(288), Hx.e(318), Hx.e(287), Hx.e(299), Hx.e(319), Hx.e(205)]).then((() => Hx(53352))))) : null;

    function uE(xx) {
      var Ex;
      let {
        profile: Hx
      } = xx;
      const {
        t: Kx,
        selectedLanguage: rx
      } = (0, Sx.J)();
      let Bx = Kx("homePage:profileUnknown");
      if (Hx.lastOnline) {
        const xx = (0, Sx.r)(rx.code, "homePage:profileTimeAgo");
        Bx = Kx("homePage:profileTimeAgo", {
          time: (0, vx.cb)(xx, Hx.lastOnline, Date.now())
        })
      }
      let ox = Kx("homePage:profileUnknown");
      Hx.accountCreatedAt && (ox = new Date(Hx.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const fx = null !== (Ex = Hx.matchesPlayed) && void 0 !== Ex ? Ex : 0;
      return (0, qx.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Hx.timePlayedHidden && (0, qx.jsx)(gx, {
          tone: "indigo",
          icon: "hourglass",
          label: Kx("homePage:profileTimePlayed"),
          value: (0, PE.c)(Hx.totalPlayMinutes)
        }), (0, qx.jsx)(gx, {
          tone: "teal",
          icon: "wifi",
          label: Kx("homePage:profileLastOnline"),
          value: Bx
        }), (0, qx.jsx)(gx, {
          tone: "pink",
          icon: "calendar",
          label: Kx("homePage:profileJoined"),
          value: ox
        }), fx > 0 && (0, qx.jsx)(gx, {
          tone: "orange",
          icon: "swords",
          label: Kx("homePage:profileMatchesPlayed"),
          value: fx.toLocaleString()
        })]
      })
    }

    function aE() {
      var xx, Ex, Hx;
      const {
        t: Gx
      } = (0, Sx.J)(), Qx = (0, tx.useNavigatePreserveSearch)(), wx = (0, Px.k)(), {
        playerName: Xx,
        playerUrlName: gx
      } = (0, rx.w)(), Ix = (0, rx.r)(), lx = (0, Bx.g)(Ix.pathname), yx = lx && ("urlId" in lx ? `urlId:${lx.urlId}` : `name:${lx.lowerCaseName}`), Ux = (0, Kx.useRef)(yx);
      Ux.current = yx;
      const {
        userContext: kx,
        isUserContextUpdating: Jx
      } = (0, jx.c)(), ex = (0, Kx.useRef)(null), mx = (0, Kx.useRef)(null), Ox = (0, Kx.useRef)(null), Wx = (0, Kx.useRef)(!1), ix = (0, Kx.useRef)(null), zx = (0, Kx.useRef)((0, vx.lc)(dE)), [Nx, Cx] = (0, Kx.useState)((() => {
        const xx = lx && bx.e.peek(kx, lx);
        return xx ? {
          status: "loaded",
          profile: xx,
          playerKey: yx
        } : {
          status: "loading"
        }
      })), [sx, xE] = (0, Kx.useState)(0);
      (0, Kx.useEffect)(Ax.i, []), (0, Kx.useEffect)((() => {
        hE.gameBridge.send("leaveGame", {
          reloadPath: null
        }), pE.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [Ix.key]);
      const HE = () => {
        const xx = (0, tx.getPreviousLocation)();
        null === xx || xx.startsWith("/play") ? (0, tx.navigateToHomePage)() : Qx(-1)
      };
      (0, SE.e)(HE), (0, Kx.useEffect)((() => {
        var xx;
        if (Jx) return;
        if (!lx) return void Cx({
          status: "notFound",
          playerKey: yx
        });
        const Ex = "urlId" in lx && (null === (xx = mx.current) || void 0 === xx ? void 0 : xx.urlId) === lx.urlId && Ox.current === kx;
        if (Ex && Wx.current) return;
        const Hx = Ex ? null : bx.e.peek(kx, lx);
        let Kx = !1;
        const rx = xx => "loaded" === xx.status && (xx.playerKey === yx || "urlId" in lx && xx.profile.urlId === lx.urlId);
        return Hx ? (Ox.current = kx, Wx.current = !1, Cx({
          status: "loaded",
          profile: Hx,
          playerKey: yx
        }), bx.e.invalidate(lx)) : Cx((xx => rx(xx) ? xx : {
          status: "loading"
        })), async function(xx, Ex) {
          if ("lowerCaseName" in Ex && Ex.lowerCaseName.length > fx.g) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Tx.d.getPlayerProfile(xx, Ex, hx)
            }
          } catch (Hx) {
            return (0, px.d)(Hx) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", Hx), {
              status: "failed"
            })
          }
        }(kx, lx).then((xx => {
          Kx || ("loaded" === xx.status && (Ox.current = kx, Wx.current = !0), Cx((Ex => "failed" === xx.status && rx(Ex) ? Ex : {
            ...xx,
            playerKey: yx
          })))
        })), () => {
          Kx = !0
        }
      }), [Jx, yx, kx, sx]);
      const KE = "loading" === Nx.status || Nx.playerKey === yx || "loaded" === Nx.status && !!lx && "urlId" in lx && Nx.profile.urlId === lx.urlId ? Nx : {
          status: "loading"
        },
        rE = "loaded" === KE.status ? KE.profile : null,
        vE = "loading" === KE.status ? null : function(xx) {
          if ("loaded" === xx.status) {
            const {
              profile: Ex
            } = xx;
            return (0, cx.K)({
              urlId: Ex.urlId,
              name: Ex.player.name,
              ranks: Ex.player.ranks,
              socialLinks: Ex.socialLinks
            })
          }
          return "notFound" === xx.status ? (0, cx.R)() : null
        }(KE),
        BE = null !== rE && void 0 !== rE && rE.urlId ? (0, Bx.h)({
          urlId: rE.urlId,
          name: rE.player.name
        }) : null;
      (0, Zx.i)(BE);
      const oE = null !== rE && void 0 !== rE && rE.player.cosmetics.profileEffect ? nx.g[rE.player.cosmetics.profileEffect] : void 0,
        PE = null !== rE && !Jx && kx.getPlayerName().toLowerCase() === rE.player.name.toLowerCase(),
        aE = (0, ZE.c)(null === rE || void 0 === rE ? void 0 : rE.player.name),
        RE = PE && kx.playerHasRank("youtuber");
      mx.current = rE;
      const tE = (0, Kx.useCallback)((() => {
          if (!lx) return Promise.resolve(!1);
          bx.e.invalidate(lx);
          const xx = bx.e.get(kx, lx).then((Ex => {
            const Hx = ix.current;
            return Hx && Hx !== xx ? Hx : Ux.current === yx && (Wx.current = !0, Cx({
              status: "loaded",
              profile: Ex,
              playerKey: yx
            }), !0)
          })).catch((Ex => {
            console.error("Failed to refresh user profile", Ex);
            const Hx = ix.current;
            return !(!Hx || Hx === xx) && Hx
          }));
          return ix.current = xx, xx
        }), [yx, kx]),
        AE = (0, Kx.useMemo)((() => function(xx) {
          return null !== xx && void 0 !== xx && xx.privacy ? xx.privacy : void 0 === (null === xx || void 0 === xx ? void 0 : xx.playDaysVisibility) ? null : {
            playDays: xx.playDaysVisibility
          }
        }(rE)), [rE]),
        {
          privacy: bE,
          setVisibility: QE
        } = cE(kx, null !== (xx = null === rE || void 0 === rE ? void 0 : rE.player.name) && void 0 !== xx ? xx : null, AE, tE),
        nE = (0, Kx.useCallback)((xx => {
          QE("playDays", xx)
        }), [QE]);
      (0, Mx.g)(PE ? rE : null, kx, tE);
      const wE = (0, Kx.useCallback)((() => {
        var xx;
        const Ex = mx.current;
        return !(!Ex || null === (xx = ex.current) || void 0 === xx || !xx.isReady()) && (ex.current.setAllCosmetics(Ex.player.cosmetics), !0)
      }), []);
      return (0, Kx.useEffect)((() => {
        if (!rE) return;
        let xx, Ex = !1;
        const Hx = () => {
          Ex || wE() || (xx = setTimeout(Hx, 100))
        };
        return Hx(), () => {
          Ex = !0, clearTimeout(xx)
        }
      }), [rE, wE]), (0, qx.jsxs)("div", {
        className: Dx()("PlayerProfile", {
          PlayerProfilePortrait: wx
        }),
        children: [vE && (0, qx.jsx)(ox.b, {
          meta: vE
        }), (0, qx.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [oE && (0, qx.jsx)(oE, {}), !oE && (0, qx.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${zx.current})`
            }
          })]
        }), (0, qx.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, qx.jsx)(Rx.c, {
            onClick: HE,
            children: Gx("general:back")
          }), rE && !Jx && !PE && YE.featureFlags.useSocialFeatures && (0, qx.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, qx.jsx)(jE.e, {
              playerName: rE.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === KE.status && (0, qx.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, qx.jsx)(ax.d, {})
        }), ("notFound" === KE.status || "failed" === KE.status) && (0, qx.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, qx.jsx)(Fx.c, {
            name: "face-dizzy"
          }), (0, qx.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === KE.status ? Gx("socialBar:playerNotFound", {
              playerName: null !== gx && void 0 !== gx ? gx : Xx
            }) : Gx("playerProfile:loadFailed")
          }), "failed" === KE.status && (0, qx.jsx)(Rx.f, {
            onClick: () => {
              xE((xx => xx + 1))
            },
            children: Gx("general:tryAgain")
          })]
        }), rE && (0, qx.jsxs)("div", {
          className: Dx()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== GE
          }),
          children: [(0, qx.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, qx.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, qx.jsx)(Yx.c, {
                text: (0, dx.p)(rE.player.ranks, rE.player.name, rE.player.nameColour),
                friendBadgeFor: aE ? rE.player.name : void 0
              })
            }), (0, qx.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, qx.jsx)(Kx.Suspense, {
                fallback: (0, qx.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, qx.jsx)(ax.d, {})
                }),
                children: (0, qx.jsx)(Ax.d, {
                  ref: ex,
                  onReady: () => {
                    wE()
                  }
                })
              })
            })]
          }), (0, qx.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, qx.jsx)(uE, {
              profile: rE
            }), PE && (0, qx.jsx)(fE, {}), void 0 !== rE.playDays && (0, qx.jsx)(Lx, {
              playDays: rE.playDays,
              hidden: !0 === rE.playDaysHidden,
              extraPlayedDay: PE && void 0 !== rE.playDaysVisibility ? (0, TE.g)(rE.player.name) : null,
              visibility: null !== (Ex = null === bE || void 0 === bE ? void 0 : bE.playDays) && void 0 !== Ex ? Ex : null,
              onVisibilityChange: nE,
              userContext: kx,
              ownStreak: PE ? rE : null,
              streakSaveWaitMs: PE && null !== (Hx = rE.streakSaveWaitMs) && void 0 !== Hx ? Hx : 0,
              lastInGameDays: PE ? (0, TE.e)(rE.player.name) : null,
              onStreakSaved: tE
            }, rE.player.name), GE && (0, qx.jsx)(Kx.Suspense, {
              fallback: null,
              children: (0, qx.jsx)(GE, {
                player: rE.player,
                isOwnProfile: PE
              })
            }), (rE.socialLinks.length > 0 || RE) && (0, qx.jsx)(Vx.c, {
              socialLinks: rE.socialLinks,
              editable: RE,
              userContext: kx,
              onLinksUpdated: tE
            }), (0, qx.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, qx.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: Gx("homePage:profileReleasedGames")
              }), 0 === rE.releasedGames.length && (0, qx.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: Gx("homePage:profileNoReleasedGames")
              }), rE.releasedGames.length > 0 && (0, qx.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: rE.releasedGames.map((xx => (0, qx.jsx)(ux.d, {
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
            }), PE && void 0 !== rE.privacy && null !== bE && (0, qx.jsx)(EE, {
              privacy: bE,
              setVisibility: QE
            })]
          })]
        })]
      })
    }
  },
  37341: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Sx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(6526),
      Bx = Hx(1391),
      ox = Hx(1700),
      fx = Hx(1772),
      cx = Hx(1834),
      Tx = Hx(1662),
      px = Hx(4181),
      hx = Hx(1475),
      Px = Hx(1482);
    const Zx = {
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

    function jx(xx) {
      let {
        platform: Ex
      } = xx;
      const Hx = "youtube" === Ex;
      return (0, Px.jsxs)("span", {
        className: rx()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Hx
        }),
        children: [Hx && (0, Px.jsx)(px.e, {
          variant: "white"
        }), !Hx && (0, Px.jsx)(ox.c, {
          name: Zx[Ex].icon,
          kit: "brands"
        })]
      })
    }

    function Yx(xx) {
      let {
        platform: Ex,
        link: Hx,
        editable: Kx,
        userContext: rx,
        onLinksUpdated: px
      } = xx;
      const {
        t: Yx
      } = (0, Bx.J)(), Sx = Zx[Ex];
      if (!Hx && !Kx) return null;

      function dx() {
        var xx;
        if (!rx || !px) return;
        Tx.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Sx.name
            }
          },
          prefixText: vx.D[Ex],
          placeholderText: "playBloxd",
          initialValue: null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.handle) && void 0 !== xx ? xx : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Hx ? "general:remove" : void 0
        }).getResult().then((async xx => {
          if ("notificationTornDown" !== xx && null !== xx) try {
            "submit" === xx.type ? await cx.d.setSocialLink(rx, Ex, xx.value) : await cx.d.clearSocialLink(rx, Ex), px()
          } catch (Hx) {
            console.error("Failed to update social link", Hx), Tx.NotificationProvider.showAlertPopup({
              title: Hx.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Hx) {
        const xx = `@${Hx.handle}`;
        return (0, Px.jsxs)(hx.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Sx.color
          },
          href: Hx.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Px.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Px.jsx)(jx, {
              platform: Ex
            }), (0, Px.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Px.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: xx
              })
            })]
          }), Kx && (0, Px.jsx)(hx.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, fx.hb)({
              stopPropagation: !0
            }),
            onClick: xx => {
              xx.stopPropagation(), xx.preventDefault(), dx()
            },
            children: (0, Px.jsx)(ox.c, {
              name: "pen-to-square"
            })
          }), !Kx && (0, Px.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Px.jsx)(ox.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Px.jsxs)(hx.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Sx.color
        },
        ...(0, fx.hb)(),
        onClick: () => {
          dx()
        },
        children: [(0, Px.jsx)(jx, {
          platform: Ex
        }), (0, Px.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Px.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Sx.name
          }), (0, Px.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Yx("homePage:profileSocialLinkAdd")
          })]
        }), (0, Px.jsx)(hx.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Px.jsx)(ox.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Sx(xx) {
      let {
        socialLinks: Ex,
        editable: Hx = !1,
        userContext: Kx,
        onLinksUpdated: rx
      } = xx;
      if (!Hx && 0 === Ex.length) return null;
      const Bx = new Map(Ex.map((xx => [xx.platform, xx]))),
        ox = Hx ? vx.z : Ex.map((xx => xx.platform));
      return (0, Px.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Px.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: ox.map((xx => (0, Px.jsx)(Yx, {
            platform: xx,
            link: Bx.get(xx),
            editable: Hx,
            userContext: Kx,
            onLinksUpdated: rx
          }, xx)))
        })
      })
    }
  },
  40256: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);
    class rx {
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

    function vx(xx) {
      const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
      return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
        Hx(xx.get())
      })))), [xx]), Ex
    }
  },
  8916: () => {},
  8921: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);