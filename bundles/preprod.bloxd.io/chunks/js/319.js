export const id = 319;
export const ids = [319];
export const modules = {
  42505: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => tE
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(40228),
      ox = Hx(1391),
      fx = Hx(1700),
      cx = Hx(6476),
      Tx = Hx(42513),
      px = Hx(40215),
      hx = Hx(40225),
      Px = Hx(1482);

    function Zx(xx) {
      let {
        badge: Ex,
        rarities: Hx,
        picked: Kx,
        onPick: rx,
        dragProps: Bx,
        endsIn: fx = null,
        caption: cx = null
      } = xx;
      const {
        t: Zx,
        selectedLanguage: jx
      } = (0, ox.J)(), {
        face: Yx
      } = Ex, Sx = Ex.tiers.length > 1, dx = Hx.get(Yx.key), Gx = (0, Tx.k)(Ex), ux = null !== Gx, ax = [(0, hx.C)(Zx, Yx), ...dx ? [(0, hx.p)(Zx, jx.code, dx)] : [], ...ux ? [Zx("achievements:toClaimTag")] : [], ...fx ? [(0, hx.m)(Zx, jx.code, fx)] : [], ...null !== cx ? [cx] : []].join(" \xb7 ");
      return (0, Px.jsxs)("button", {
        ...Bx,
        type: "button",
        className: vx()("AchievementCabinetBadge", {
          Picked: Kx,
          ToClaim: ux
        }),
        "aria-pressed": Kx,
        title: ax,
        onClick: xx => {
          rx(xx.currentTarget)
        },
        children: [(0, Px.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, Px.jsx)(px.e, {
            scope: Yx.scope,
            id: Yx.id,
            locked: null === Yx.unlockedAt,
            hidden: Yx.hidden,
            lockBadge: !1
          }), Gx && (0, Px.jsx)("span", {
            className: vx()("AchievementCabinetBadgeClaim", {
              Here: Gx.here
            })
          }), fx && (0, Px.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, hx.z)(Zx, jx.code, fx)
          }), Sx && (0, Px.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Ex.tiers.map((xx => (0, Px.jsx)("span", {
              className: vx()("AchievementCabinetBadgeTier", {
                Earned: null !== xx.unlockedAt,
                ToClaim: xx.toClaim
              })
            }, xx.key)))
          })]
        }), null !== cx && (0, Px.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: cx
        })]
      })
    }
    var jx = Hx(1772),
      Yx = Hx(1670),
      Sx = Hx(42520),
      dx = Hx(42529),
      Gx = Hx(720),
      ux = Hx(142);
    const ax = 5;

    function Rx(xx, Ex) {
      return null !== Ex && xx.achName.toLowerCase() === Ex.toLowerCase()
    }
    var tx = Hx(5087),
      Ax = Hx(4567),
      bx = Hx(1326),
      Qx = Hx(2011),
      nx = Hx(42537);

    function wx(xx) {
      let {
        friends: Ex,
        achievementKey: Hx,
        companion: rx
      } = xx;
      const {
        t: Bx,
        selectedLanguage: cx
      } = (0, ox.J)(), {
        userContext: Tx
      } = (0, bx.c)(), [px, hx] = (0, Kx.useState)(null), [Zx, jx] = (0, Kx.useState)(null), Yx = (0, Kx.useRef)(!0);
      (0, Kx.useEffect)((() => (Yx.current = !0, () => {
        Yx.current = !1
      })), []);
      const Sx = function(xx, Ex, Hx) {
        const Kx = (0, ux.b)(xx.achHeld, Ex);
        if (!Kx) return null;
        const rx = Kx.achNamed.map((Ex => xx.achFriends[Ex]));
        null !== Kx.achWith && (rx.push(xx.achFriends[Kx.achWith]), rx.sort(((xx, Ex) => xx.achName.localeCompare(Ex.achName))));
        const vx = xx => Rx(xx, Hx),
          Bx = rx.some(vx),
          ox = Bx ? Kx.achCount - 1 : Kx.achCount;
        return 0 === ox ? null : {
          count: ox,
          named: rx.filter((xx => !vx(xx))).slice(0, ax),
          others: Bx
        }
      }(Ex, Hx, rx);
      if (!Sx) return null;
      const dx = (null === px || void 0 === px ? void 0 : px.key) === Hx ? function(xx, Ex) {
          return xx.filter((xx => !Rx(xx, Ex)))
        }(px.friends, rx) : null,
        Gx = dx && dx.length > 0 ? dx : null,
        tx = null !== Gx && void 0 !== Gx ? Gx : Sx.named,
        Ax = Gx ? 0 : Sx.count - Sx.named.length,
        wx = Gx ? Gx.length : Sx.count;
      return (0, Px.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, Px.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, Px.jsx)(fx.c, {
            name: "user-group"
          }), Dx(Bx, wx.toLocaleString(cx.code), 1 === wx, Sx.others)]
        }), tx.length > 0 && (0, Px.jsxs)("span", {
          className: vx()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Gx
          }),
          children: [tx.map((xx => (0, Px.jsx)(Fx, {
            friend: xx
          }, xx.achName))), Ax > 0 && (0, Px.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Zx === Hx,
            onClick: () => {
              if (Zx === Hx) return;
              const xx = Hx;
              jx(xx), (0, nx.c)(Tx, xx).then((Ex => {
                Yx.current && Ex && Ex.length > 0 && hx({
                  key: xx,
                  friends: Ex
                })
              })).catch((xx => {
                console.error("Failed to load an achievement's friends", xx), Yx.current && Qx.l.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Yx.current && jx((Ex => Ex === xx ? null : Ex))
              }))
            },
            children: Bx("achievements:friendsMore", {
              count: Ax.toLocaleString(cx.code)
            })
          })]
        })]
      })
    }

    function Dx(xx, Ex, Hx, Kx) {
      return Kx ? Hx ? xx("achievements:otherFriendsHaveOne") : xx("achievements:otherFriendsHaveMany", {
        count: Ex
      }) : Hx ? xx("achievements:friendsHaveOne") : xx("achievements:friendsHaveMany", {
        count: Ex
      })
    }

    function Fx(xx) {
      let {
        friend: Ex
      } = xx;
      const Hx = (0, Kx.useRef)(null);
      return (0, Kx.useEffect)((() => () => {
        Ax.c.release(Hx)
      }), []), (0, Px.jsx)("button", {
        ref: Hx,
        type: "button",
        className: "AchievementFriendName",
        [Ax.g]: !0,
        onClick: () => {
          const xx = (0, tx.c)(Ex.achName);
          Ax.c.toggle(Hx, {
            playerSocialPreview: null !== xx && void 0 !== xx ? xx : Xx(Ex),
            isFriend: !0,
            showLocation: void 0 !== xx,
            anchor: Hx.current
          })
        },
        children: Ex.achName
      })
    }

    function Xx(xx) {
      return {
        isError: !1,
        name: xx.achName,
        urlId: xx.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Gx.b,
        location: {
          status: "offline"
        }
      }
    }
    var qx = Hx(42541),
      gx = Hx(42549),
      Vx = Hx(42558),
      Ix = Hx(42560),
      lx = Hx(1475);

    function yx(xx) {
      let {
        badge: Ex,
        snapshot: Hx,
        context: rx,
        shownKey: Bx,
        onShowTier: Zx,
        onClose: Yx,
        nowMs: Gx
      } = xx;
      const {
        t: ux,
        selectedLanguage: ax
      } = (0, ox.J)(), Rx = (0, Tx.y)(Ex, Bx), tx = (0, Tx.u)(Ex, Rx), Ax = null === Rx.unlockedAt, bx = (0, hx.g)(ux, Rx), Qx = Ax ? Rx : Ex.next, nx = null === Qx || null === Qx.countsIn || Qx.hidden ? null : (0, hx.e)(ux, Qx.countsIn, Qx.scope, Qx.countsInMaxPerMinute), Dx = rx.rarities.get(Rx.key), Fx = Ax || Rx.toClaim ? (0, hx.I)(ux, ax.code, Rx.xp) : null, Xx = (0, qx.k)(ux, ax.code, Rx, Gx), gx = (0, Kx.useRef)(null), Vx = (0, Kx.useRef)(null), {
        after: yx
      } = (0, cx.h)(gx, "y", Rx.key), ex = (0, Kx.useRef)(!0);
      return (0, Kx.useEffect)((() => {
        var xx;
        null === Bx || ex.current || (null === (xx = Vx.current) || void 0 === xx || xx.focus());
        ex.current = !1
      }), [Bx]), (0, Px.jsxs)(lx.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: gx,
        className: vx()("AchievementCabinetDetail", (0, dx.f)(Rx.difficulty), {
          MoreBelow: yx
        }),
        children: [(0, Px.jsx)(jx.W, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: ux("notifications:close"),
          onClick: Yx,
          children: (0, Px.jsx)(fx.c, {
            name: "xmark"
          })
        }), (0, Px.jsxs)("div", {
          ref: Vx,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, Px.jsx)(px.e, {
            className: "AchievementCabinetDetailIcon",
            scope: Rx.scope,
            id: Rx.id,
            locked: Ax,
            hidden: Rx.hidden
          }), (0, Px.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, Px.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, hx.C)(ux, Rx)
            }), (0, Px.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, Px.jsx)("span", {
                children: (0, hx.t)(ux, Rx.scope)
              }), Rx.tier && (0, Px.jsx)("span", {
                children: (0, hx.v)(ux, Rx.tier)
              }), (0, Px.jsx)(dx.d, {
                difficulty: Rx.difficulty
              }), null !== Fx && (0, Px.jsx)("span", {
                children: Fx
              }), Rx.toClaim && (0, Px.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: ux("achievements:toClaimTag")
              }), null !== Xx && (0, Px.jsx)("span", {
                children: Xx
              })]
            })]
          })]
        }), (bx || null !== nx) && (0, Px.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [bx, null !== nx && (0, Px.jsx)(Mx, {
            text: nx
          })]
        }), (0, Px.jsx)(Ux, {
          view: Rx
        }), Dx && (0, Px.jsx)(Ix.b, {
          rarity: Dx
        }), null !== Rx.companion && (0, Px.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, Px.jsx)(fx.c, {
            name: "user-group"
          }), ux("achievements:earnedWith", {
            name: Rx.companion
          })]
        }), rx.friends && (0, Px.jsx)(wx, {
          friends: rx.friends,
          achievementKey: Rx.key,
          companion: Rx.companion
        }), (rx.claims || rx.saveShowcase) && (0, Px.jsxs)("div", {
          className: vx()("AchievementCabinetDetailActions", {
            Hidden: Ax
          }),
          children: [rx.claims && (0, Px.jsx)(Sx.g, {
            badge: Ex,
            claims: rx.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Ex.face.unlockedAt && rx.saveShowcase && (0, Px.jsx)(Jx, {
            badge: Ex,
            snapshot: Hx,
            save: rx.saveShowcase
          })]
        }), tx.length > 0 && (0, Px.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: tx.map((xx => (0, Px.jsx)("li", {
            children: (0, Px.jsx)(kx, {
              view: xx,
              next: xx === Ex.next,
              onPick: () => {
                Zx(xx.key)
              }
            })
          }, xx.key)))
        })]
      })
    }

    function Ux(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, ox.J)();
      return null !== Ex.unlockedAt ? (0, Px.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Ex.undated ? Hx("achievements:earned") : Hx("achievements:unlockedOn", {
          date: (0, hx.c)(Kx.code, Ex.unlockedAt)
        })
      }) : Ex.hidden ? (0, Px.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Hx("achievements:secretProgress")
      }) : Ex.progress && (0, Px.jsx)(Vx.d, {
        value: Ex.progress.value,
        target: Ex.progress.target
      })
    }

    function kx(xx) {
      let {
        view: Ex,
        next: Hx,
        onPick: Kx
      } = xx;
      const {
        t: rx,
        selectedLanguage: Bx
      } = (0, ox.J)(), fx = null === Ex.unlockedAt, cx = fx ? (0, hx.I)(rx, Bx.code, Ex.xp) : Ex.undated ? rx("achievements:earned") : (0, hx.c)(Bx.code, Ex.unlockedAt);
      return (0, Px.jsxs)("button", {
        type: "button",
        className: vx()("AchievementCabinetTier", (0, dx.f)(Ex.difficulty), {
          Locked: fx,
          Next: Hx
        }),
        onClick: Kx,
        children: [(0, Px.jsx)(px.e, {
          scope: Ex.scope,
          id: Ex.id,
          locked: fx,
          hidden: Ex.hidden,
          lockBadge: !1
        }), (0, Px.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, Px.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, Px.jsx)("span", {
              children: (0, hx.C)(rx, Ex)
            }), (0, Px.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, Px.jsx)(dx.d, {
                difficulty: Ex.difficulty
              }), null !== cx && (0, Px.jsxs)("span", {
                children: [cx, Ex.toClaim && (0, Px.jsxs)(Px.Fragment, {
                  children: [" \xb7 ", (0, Px.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: rx("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, Px.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, hx.g)(rx, Ex)
          }), Hx && (0, Px.jsx)(Ux, {
            view: Ex
          })]
        })]
      })
    }

    function Mx(xx) {
      let {
        text: Ex
      } = xx;
      return (0, Px.jsx)(Yx.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, Px.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Ex
        }),
        children: (0, Px.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Ex,
          children: (0, Px.jsx)(fx.c, {
            name: "circle-question"
          })
        })
      })
    }

    function Jx(xx) {
      let {
        badge: Ex,
        snapshot: Hx,
        save: rx
      } = xx;
      const {
        t: vx
      } = (0, ox.J)(), [cx, px] = (0, Kx.useState)(!1), hx = (0, gx.e)(), [Zx, Sx] = (0, Kx.useState)(null), dx = xx => (0, Tx.e)(Ex, xx), Gx = Hx.showcase.some(dx), ux = !Gx && Hx.showcase.length >= Bx.f;
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsx)(Yx.g, {
          tooltipInner: vx("achievements:showcaseFull"),
          hideTooltip: !ux,
          children: (0, Px.jsxs)(jx.ab, {
            className: "AchievementCabinetDetailAction",
            active: Gx,
            disabled: ux || cx || hx,
            onClick: () => {
              const xx = Ex.face.key;
              px(!0), Sx(null), rx(Gx ? Hx.showcase.filter((xx => !dx(xx))) : [...Hx.showcase, xx]).catch((Ex => {
                console.warn("Couldn't save the achievement showcase", Ex), Sx(xx)
              })).finally((() => {
                px(!1)
              }))
            },
            children: [(0, Px.jsx)(fx.c, {
              name: "star"
            }), vx(Gx ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Zx === Ex.face.key && (0, Px.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: vx("achievements:showcaseFailed")
        })]
      })
    }

    function ex(xx) {
      let {
        groups: Ex,
        rarities: Hx,
        picked: Kx,
        onPick: rx,
        dragProps: vx
      } = xx;
      const {
        t: Bx,
        selectedLanguage: fx
      } = (0, ox.J)();
      return (0, Px.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, Px.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, Px.jsx)("span", {
            children: Bx("achievements:limitedTime")
          })
        }), Ex.map((xx => {
          var Ex;
          let {
            set: ox,
            badges: cx
          } = xx;
          return (0, Px.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [ox && (0, Px.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, hx.t)(Bx, ox.scope)
            }), (0, Px.jsx)(lx.b, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: cx.map((xx => {
                const Ex = (0, qx.m)(xx.face.definition);
                return (0, Px.jsx)(Zx, {
                  badge: xx,
                  rarities: Hx,
                  picked: xx === Kx,
                  onPick: Ex => {
                    rx(xx.key, Ex)
                  },
                  dragProps: vx(xx),
                  caption: null === Ex ? null : (0, hx.d)(fx.code, Ex)
                }, xx.key)
              }))
            })]
          }, null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.scope) && void 0 !== Ex ? Ex : "")
        }))]
      })
    }
    var mx = Hx(42562),
      Lx = Hx(42517),
      Ox = Hx(42579);

    function Wx(xx) {
      let {
        snapshot: Ex,
        sets: Hx,
        onPick: rx,
        onCreatorGames: Bx
      } = xx;
      const {
        t: fx
      } = (0, ox.J)(), Tx = (0, Ox.e)(Ex), px = (0, Kx.useRef)(null), Zx = `${Hx.map((xx=>xx.scope)).join()}/${Tx.length>0}`, {
        before: jx,
        after: Yx
      } = (0, cx.h)(px, "x", Zx), Sx = (xx, Ex) => {
        const Hx = px.current,
          Kx = xx * Hx.clientWidth * .75,
          rx = (0, cx.e)(Hx, "x", Hx.scrollLeft + Kx),
          vx = xx < 0 ? Hx.firstElementChild : Hx.lastElementChild;
        (xx < 0 ? !rx.before : !rx.after) && vx instanceof HTMLElement && document.activeElement === Ex && Ex.matches(":focus-visible") && vx.focus({
          preventScroll: !0
        }), Hx.scrollBy({
          left: Kx,
          behavior: "smooth"
        })
      };
      return (0, Px.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [jx && (0, Px.jsx)(ix, {
          direction: -1,
          onClick: Sx
        }), (0, Px.jsxs)("div", {
          ref: px,
          className: vx()("AchievementSetPicker", {
            FadeBefore: jx,
            FadeAfter: Yx
          }),
          children: [Hx.map((xx => {
            const Hx = (0, Lx.x)(Ex, xx);
            return (0, Px.jsx)(zx, {
              name: (0, hx.t)(fx, xx.scope),
              count: fx("achievements:unlockedCount", {
                unlocked: Hx.unlocked,
                total: Hx.total
              }),
              toClaim: Hx.toClaim,
              mastered: Hx.mastered,
              onClick: () => {
                rx(xx.scope)
              }
            }, xx.scope)
          })), Tx.length > 0 && (0, Px.jsx)(zx, {
            name: fx("achievements:creatorGames"),
            count: fx("achievements:creatorUnlockedCount", {
              count: Tx.reduce(((xx, Ex) => xx + Ex.unlocked), 0)
            }),
            mastered: !1,
            onClick: Bx
          })]
        }), Yx && (0, Px.jsx)(ix, {
          direction: 1,
          onClick: Sx
        })]
      })
    }

    function ix(xx) {
      let {
        direction: Ex,
        onClick: Hx
      } = xx;
      const {
        t: Kx
      } = (0, ox.J)();
      return (0, Px.jsx)("button", {
        type: "button",
        className: vx()("AchievementSetPickerArrow", Ex < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Kx(Ex < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: xx => {
          Hx(Ex, xx.currentTarget)
        },
        children: (0, Px.jsx)(fx.c, {
          name: Ex < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function zx(xx) {
      let {
        name: Ex,
        count: Hx,
        toClaim: Kx = 0,
        mastered: rx,
        onClick: Bx
      } = xx;
      const {
        t: fx,
        selectedLanguage: cx
      } = (0, ox.J)(), Tx = fx("achievements:toClaim", {
        count: Kx.toLocaleString(cx.code)
      });
      return (0, Px.jsxs)("div", {
        ...(0, jx.hb)({
          focusOnClick: !1
        }),
        className: vx()("AchievementSetPickerChip", {
          Mastered: rx
        }),
        onClick: Bx,
        children: [(0, Px.jsx)("span", {
          className: "AchievementSetPickerName",
          children: Ex
        }), (0, Px.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: Hx
        }), Kx > 0 && (0, Px.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: Tx,
          "aria-label": Tx,
          children: Kx.toLocaleString(cx.code)
        })]
      })
    }

    function Nx(xx, Ex, Hx) {
      const Kx = [...xx];
      return Hx < Kx.length ? [Kx[Ex], Kx[Hx]] = [Kx[Hx], Kx[Ex]] : Kx.push(...Kx.splice(Ex, 1)), Kx
    }

    function Cx(xx, Ex, Hx) {
      let Kx;
      if ("shelf" === Ex.from) {
        if (null === Ex.badge.face.unlockedAt || "off" === Hx) return null;
        Kx = function(xx, Ex, Hx) {
          const Kx = xx.findIndex((xx => (0, Tx.e)(Ex, xx))),
            rx = [...xx];
          return -1 !== Kx ? (rx[Kx] = Ex.face.key, Nx(rx, Kx, Hx)) : (Hx < rx.length ? rx[Hx] = Ex.face.key : rx.push(Ex.face.key), rx)
        }(xx, Ex.badge, Hx)
      } else {
        if (Ex.index < 0 || Ex.index >= xx.length) return null;
        const {
          index: rx
        } = Ex;
        Kx = "off" === Hx ? xx.filter(((xx, Ex) => Ex !== rx)) : Nx(xx, rx, Hx)
      }
      return Kx.length === xx.length && Kx.every(((Ex, Hx) => Ex === xx[Hx])) || Kx.length > Bx.f ? null : Kx
    }
    const sx = 400,
      xE = 8,
      EE = 24,
      HE = 48,
      KE = .84,
      rE = 50,
      vE = "data-achievement-drop",
      BE = {
        phase: "idle"
      },
      oE = {
        type: "none"
      };

    function fE(xx, Ex) {
      return {
        state: xx,
        effect: Ex
      }
    }

    function cE(xx) {
      return fE(BE, "dragging" === xx.phase ? {
        type: "cancel"
      } : "pending" === xx.phase ? {
        type: "release"
      } : oE)
    }

    function TE(xx, Ex, Hx) {
      return Math.hypot(Ex - xx.startX, Hx - xx.startY) > xE
    }

    function pE(xx) {
      return String(xx)
    }
    var hE = Hx(11604);
    const PE = 600,
      ZE = 150;

    function jE(xx, Ex) {
      var Hx, Kx, rx;
      return "off" === (rx = null === (Hx = document.elementFromPoint(xx, Ex)) || void 0 === Hx || null === (Kx = Hx.closest(`[${vE}]`)) || void 0 === Kx ? void 0 : Kx.getAttribute(vE)) || "row" === rx ? rx : null !== rx && void 0 !== rx && /^\d+$/.test(rx) ? Number(rx) : null
    }

    function YE(xx) {
      const Ex = new AbortController;
      window.addEventListener("click", (Hx => {
        Hx.target instanceof Node && xx.contains(Hx.target) && (Hx.preventDefault(), Hx.stopPropagation()), Ex.abort()
      }), {
        capture: !0,
        signal: Ex.signal
      }), setTimeout((() => {
        Ex.abort()
      }), PE)
    }

    function SE(xx, Ex, Hx, Kx, rx, vx, Bx) {
      let ox, fx = BE,
        cx = 0,
        Tx = 0,
        px = null,
        hx = {
          x: xx.clientX,
          y: xx.clientY
        },
        Px = !1,
        Zx = !1;
      const jx = new AbortController,
        Yx = xx.target instanceof Node && xx.target !== Ex ? xx.target : null;
      null === Yx || void 0 === Yx || Yx.addEventListener("touchmove", rx, {
        passive: !1,
        signal: jx.signal
      });
      const Sx = () => {
          if (null === px) return null;
          const xx = (Ex = hx.x, Hx = hx.y, Kx = px.height, {
            x: Ex,
            y: Hx - EE - Kx / 2
          });
          var Ex, Hx, Kx;
          px.moveTo(xx.x, xx.y);
          const rx = jE(xx.x, xx.y);
          return Zx = "number" === typeof rx || "row" === rx, "row" === rx ? null : rx
        },
        dx = (xx, Ex) => {
          hx = {
            x: xx,
            y: Ex
          }, vx().over(Hx, Sx())
        },
        Gx = xx => {
          const Ex = xx - Tx;
          if (Tx = xx, cx = requestAnimationFrame(Gx), null === Kx || !Px || Zx) return;
          const Hx = Kx.getBoundingClientRect(),
            rx = Kx.scrollTop;
          Kx.scrollTop += function(xx, Ex, Hx, Kx) {
            const rx = Math.min(HE, (Hx - Ex) / 3);
            if (rx <= 0) return 0;
            const vx = xx < Ex + rx ? -(Ex + rx - xx) : xx > Hx - rx ? xx - (Hx - rx) : 0;
            if (0 === vx) return 0;
            const Bx = Math.ceil(KE * Math.min(Kx, rE) * Math.min(1, Math.abs(vx) / rx));
            return Math.sign(vx) * Bx
          }(hx.y, Hx.top, Hx.bottom, Ex), Kx.scrollTop !== rx && dx(hx.x, hx.y)
        },
        ux = xx => {
          var Hx;
          clearTimeout(ox), cancelAnimationFrame(cx), jx.abort(), null === (Hx = px) || void 0 === Hx || Hx.remove(), px = null, xx && YE(Ex), Bx()
        },
        ax = xx => {
          switch (xx.type) {
            case "none":
              return;
            case "wait":
              return void(ox = setTimeout((() => {
                Rx({
                  type: "hold"
                })
              }), sx));
            case "release":
              return void ux(!1);
            case "pickUp":
              return hE.g.play("badgePickedUp"), px = function(xx) {
                var Ex, Hx;
                const Kx = null !== (Ex = xx.querySelector(".AchievementIcon")) && void 0 !== Ex ? Ex : xx,
                  rx = document.createElement("div");
                rx.className = "AchievementShowcaseTouchDragBadge", rx.style.fontSize = getComputedStyle(xx).fontSize, rx.append(Kx.cloneNode(!0)), (null !== (Hx = xx.closest(".AchievementCabinetView")) && void 0 !== Hx ? Hx : document.body).append(rx);
                const vx = rx.getBoundingClientRect();
                return {
                  height: vx.height,
                  moveTo: (xx, Ex) => {
                    rx.style.transform = `translate(${xx-vx.left-vx.width/2}px, ${Ex-vx.top-vx.height/2}px)`
                  },
                  remove: () => {
                    rx.remove()
                  }
                }
              }(Ex), vx().pickUp(Hx), dx(xx.x, xx.y), void(cx = requestAnimationFrame((xx => {
                Tx = xx, Gx(xx)
              })));
            case "drag":
              return Px = xx.moved, void dx(xx.x, xx.y);
            case "drop": {
              hx = {
                x: xx.x,
                y: xx.y
              };
              const Ex = Sx();
              return ux(!0), void vx().drop(Hx, Ex)
            }
            case "cancel":
              return ux(!0), void vx().cancel();
            case "tap":
              return ux(!1), vx().cancel(), Ex.click(), void YE(Ex)
          }
        },
        Rx = xx => {
          const Ex = function(xx, Ex) {
            switch (Ex.type) {
              case "press": {
                if ("idle" !== xx.phase) return fE(xx, oE);
                const {
                  pointerId: Hx,
                  x: Kx,
                  y: rx
                } = Ex;
                return fE({
                  phase: "pending",
                  pointerId: Hx,
                  startX: Kx,
                  startY: rx,
                  x: Kx,
                  y: rx
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === xx.phase || Ex.pointerId === xx.pointerId ? fE(xx, oE) : cE(xx);
              case "move": {
                if ("idle" === xx.phase || Ex.pointerId !== xx.pointerId) return fE(xx, oE);
                const {
                  x: Hx,
                  y: Kx
                } = Ex;
                if ("pending" === xx.phase) return TE(xx, Hx, Kx) ? cE(xx) : fE({
                  ...xx,
                  x: Hx,
                  y: Kx
                }, oE);
                const rx = xx.moved || TE(xx, Hx, Kx);
                return fE({
                  ...xx,
                  moved: rx
                }, {
                  type: "drag",
                  x: Hx,
                  y: Kx,
                  moved: rx
                })
              }
              case "hold":
                return "pending" !== xx.phase ? fE(xx, oE) : fE({
                  phase: "dragging",
                  pointerId: xx.pointerId,
                  startX: xx.startX,
                  startY: xx.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: xx.x,
                  y: xx.y
                });
              case "up":
                return "idle" === xx.phase || Ex.pointerId !== xx.pointerId ? fE(xx, oE) : "pending" === xx.phase ? fE(BE, {
                  type: "release"
                }) : fE(BE, xx.moved || TE(xx, Ex.x, Ex.y) ? {
                  type: "drop",
                  x: Ex.x,
                  y: Ex.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === xx.phase || void 0 !== Ex.pointerId && Ex.pointerId !== xx.pointerId ? fE(xx, oE) : cE(xx)
            }
          }(fx, xx);
          fx = Ex.state, ax(Ex.effect)
        },
        {
          signal: tx
        } = jx;
      return window.addEventListener("pointerdown", (xx => {
        Rx({
          type: "pointerDown",
          pointerId: xx.pointerId
        })
      }), {
        capture: !0,
        signal: tx
      }), window.addEventListener("pointermove", (xx => {
        Rx({
          type: "move",
          pointerId: xx.pointerId,
          x: xx.clientX,
          y: xx.clientY
        })
      }), {
        signal: tx
      }), window.addEventListener("pointerup", (xx => {
        Rx({
          type: "up",
          pointerId: xx.pointerId,
          x: xx.clientX,
          y: xx.clientY
        })
      }), {
        signal: tx
      }), window.addEventListener("pointercancel", (xx => {
        Rx({
          type: "cancel",
          pointerId: xx.pointerId
        })
      }), {
        signal: tx
      }), window.addEventListener("contextmenu", (xx => {
        xx.preventDefault()
      }), {
        capture: !0,
        signal: tx
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Rx({
          type: "cancel"
        })
      }), {
        signal: tx
      }), window.addEventListener("blur", (() => {
        Rx({
          type: "cancel"
        })
      }), {
        signal: tx
      }), Rx({
        type: "press",
        pointerId: xx.pointerId,
        x: xx.clientX,
        y: xx.clientY
      }), {
        dispatch: Rx,
        dragging: () => "dragging" === fx.phase
      }
    }

    function dE(xx, Ex, Hx) {
      const [rx, vx] = (0, Kx.useState)(null), [Bx, ox] = (0, Kx.useState)(null), [fx, cx] = (0, Kx.useState)((() => window.matchMedia("(pointer: fine)").matches)), Tx = (0, Kx.useRef)(void 0), px = () => {
        clearTimeout(Tx.current), vx(null), ox(null)
      }, hx = function(xx, Ex) {
        const Hx = (0, Kx.useRef)(Ex);
        Hx.current = Ex;
        const rx = (0, Kx.useRef)(null),
          vx = (0, Kx.useCallback)((() => {
            var xx;
            null === (xx = rx.current) || void 0 === xx || xx.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Kx.useEffect)((() => vx), [vx]);
        const Bx = (0, Kx.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Kx.useEffect)((() => {
          const Ex = xx.current;
          if (null === Ex) return;
          const Hx = new AbortController,
            {
              signal: Kx
            } = Hx;
          return Ex.addEventListener("scroll", (() => {
            Bx.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Kx
          }), Ex.addEventListener("pointercancel", (() => {
            Bx.current.swiped = !0
          }), {
            signal: Kx
          }), window.addEventListener("pointerup", (() => {
            Bx.current.swiped = !1
          }), {
            signal: Kx
          }), () => {
            Hx.abort()
          }
        }), [xx]);
        const ox = (0, Kx.useCallback)((xx => {
            var Ex;
            null !== (Ex = rx.current) && void 0 !== Ex && Ex.dragging() && xx.cancelable && xx.preventDefault()
          }), []),
          fx = (0, Kx.useCallback)((xx => {
            null === xx || void 0 === xx || xx.addEventListener("touchmove", ox, {
              passive: !1
            })
          }), [ox]);
        return {
          press: (Ex, Kx, vx) => {
            if (!Ex.isPrimary || null !== rx.current) return;
            if (Bx.current.swiped && performance.now() - Bx.current.lastScrollAt < ZE) return;
            const fx = SE(Ex, Kx, vx, xx.current, ox, (() => Hx.current), (() => {
              rx.current === fx && (rx.current = null)
            }));
            rx.current = fx
          },
          cancel: vx,
          scrollBlocker: fx
        }
      }(Hx, {
        pickUp: vx,
        over: (Ex, Hx) => {
          ox(null !== Hx && null !== Cx(xx, Ex, Hx) ? Hx : null)
        },
        drop: (Hx, Kx) => {
          const rx = null === Kx ? null : Cx(xx, Hx, Kx);
          px(), null !== rx && (null === Ex || void 0 === Ex || Ex(rx))
        },
        cancel: px
      }), Px = xx.join("\n"), {
        cancel: Zx
      } = hx;
      (0, Kx.useEffect)((() => {
        Zx(), clearTimeout(Tx.current), vx(null), ox(null)
      }), [Px, Zx]);
      const jx = Ex => null === rx ? null : Cx(xx, rx, Ex),
        Yx = xx => ({
          [vE]: pE(xx),
          onDragOver: Ex => {
            Ex.stopPropagation(), null !== jx(xx) ? (Ex.preventDefault(), Ex.dataTransfer.dropEffect = "move", ox(xx)) : ox(null)
          },
          onDragLeave: Ex => {
            (function(xx) {
              const {
                relatedTarget: Ex,
                currentTarget: Hx,
                clientX: Kx,
                clientY: rx
              } = xx;
              if (Ex instanceof Node) return !Hx.contains(Ex);
              const vx = Hx.getBoundingClientRect();
              return Kx < vx.left || Kx >= vx.right || rx < vx.top || rx >= vx.bottom
            })(Ex) && ox((Ex => Ex === xx ? null : Ex))
          },
          onDrop: Hx => {
            Hx.preventDefault(), Hx.stopPropagation();
            const Kx = jx(xx);
            px(), null !== Kx && (null === Ex || void 0 === Ex || Ex(Kx))
          }
        }),
        Sx = xx => ({
          ref: hx.scrollBlocker,
          draggable: fx,
          onPointerDown: Ex => {
            cx("mouse" === Ex.pointerType), "mouse" !== Ex.pointerType && hx.press(Ex.nativeEvent, Ex.currentTarget, xx)
          },
          onDragStart: Ex => {
            ! function(xx) {
              xx.dataTransfer.effectAllowed = "move", xx.dataTransfer.setData("text/plain", "")
            }(Ex), clearTimeout(Tx.current), Tx.current = setTimeout((() => {
              vx(xx)
            }))
          },
          onDragEnd: px
        });
      return {
        shelfBadge: xx => null !== Ex && null !== xx.face.unlockedAt ? Sx({
          from: "shelf",
          badge: xx
        }) : void 0,
        slot: (xx, Hx) => ({
          props: null === Ex ? {} : {
            ...Hx ? Sx({
              from: "showcase",
              index: xx
            }) : {},
            ...Yx(xx)
          },
          dragged: "showcase" === (null === rx || void 0 === rx ? void 0 : rx.from) && rx.index === xx,
          target: null !== jx(xx),
          over: Bx === xx
        }),
        row: () => null === Ex ? {} : {
          [vE]: pE("row"),
          onDragOver: xx => {
            xx.stopPropagation(), ox(null)
          },
          onDrop: xx => {
            xx.stopPropagation()
          }
        },
        off: () => null === Ex ? {} : Yx("off")
      }
    }
    const GE = "(max-width: 600px)",
      uE = .6,
      aE = 120;

    function RE(xx, Ex) {
      return Ex.offsetHeight + (parseFloat(getComputedStyle(xx).rowGap) || 0)
    }

    function tE(xx) {
      let {
        snapshot: Ex,
        context: Hx,
        openOnKey: rx = null
      } = xx;
      const {
        t: jx,
        selectedLanguage: Yx
      } = (0, ox.J)(), [Sx, dx] = (0, Kx.useState)(null), Gx = (0, Kx.useRef)(new Map), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(null), Rx = (0, Kx.useRef)(null), tx = (0, Kx.useRef)(null), Ax = (0, Kx.useRef)(null), bx = (0, qx.r)(Ex.shown.sets), Qx = (0, Kx.useMemo)((() => (0, Tx.m)(Ex, bx)), [Ex, bx]), nx = Qx.map((xx => xx.scope)).join(), wx = void 0 === Ex.otherPlayer || null !== Hx.saveShowcase, Dx = function(xx, Ex) {
        const [Hx, rx] = (0, Kx.useState)(null), vx = Ex && !1 !== Hx, {
          cabinet: Bx,
          column: ox,
          showcase: fx,
          shelves: cx
        } = xx;
        (0, Kx.useLayoutEffect)((() => {
          const xx = Bx.current,
            Ex = ox.current,
            Hx = fx.current;
          if (null === xx || null === Ex || null === Hx) return;
          const Kx = () => {
            const Kx = window.matchMedia(GE).matches ? xx.clientHeight * uE : 0;
            rx(Ex.clientHeight - Kx - RE(Ex, Hx) >= aE)
          };
          Kx();
          const vx = new ResizeObserver(Kx);
          return vx.observe(Ex), vx.observe(Hx), () => {
            vx.disconnect()
          }
        }), [Bx, ox, fx, vx]);
        const Tx = (0, Kx.useRef)(null);
        return (0, Kx.useLayoutEffect)((() => {
          if (null === Hx) return;
          const xx = Tx.current;
          if (Tx.current = vx, !1 !== xx || !vx) return;
          const Ex = ox.current,
            Kx = fx.current,
            rx = cx.current,
            Bx = null === rx || void 0 === rx ? void 0 : rx.querySelector(".AchievementCabinetBadge.Picked");
          if (Ex && Kx && rx && Bx) {
            const xx = Bx.getBoundingClientRect(),
              Hx = rx.getBoundingClientRect().top - xx.top;
            Hx > 0 && Hx < RE(Ex, Kx) + xx.height && (rx.scrollTop -= Hx)
          }
        }), [ox, fx, cx, vx, Hx]), vx
      }({
        cabinet: Ax,
        column: Rx,
        showcase: tx,
        shelves: ax
      }, wx && Ex.showcase.length > 0), Fx = (0, Kx.useMemo)((() => (0, qx.g)(Ex, bx)), [Ex, bx]), {
        after: Xx
      } = (0, cx.h)(ax, "y", `${nx}|${Dx}|${Fx.length>0}`), {
        saveShowcase: Vx
      } = Hx, Ix = (0, gx.e)(), Ux = dE(Ex.showcase, Vx && !Ix ? xx => {
        Vx(xx).catch((xx => {
          console.warn("Couldn't save the achievement showcase", xx)
        }))
      } : null, ax), kx = (0, Kx.useMemo)((() => Qx.map((xx => ({
        set: xx,
        badges: (0, Tx.w)(Ex, xx, bx),
        mastered: (0, Lx.x)(Ex, xx, bx).mastered,
        retiresAtMs: (0, qx.q)(xx)
      })))), [Ex, Qx, bx]), Mx = (0, Kx.useMemo)((() => [...kx, ...Fx].flatMap((xx => xx.badges))), [kx, Fx]), [Jx] = (0, Kx.useState)((() => null !== rx && (0, Tx.j)(Mx, rx) ? rx : null)), [Ox, ix] = (0, Kx.useState)((() => {
        const xx = null === Jx ? null : (0, Tx.j)(Mx, Jx);
        return null === Jx || null === xx || xx.face.key === Jx ? null : {
          badgeKey: xx.key,
          tierKey: Jx
        }
      })), [zx, Nx] = (0, Kx.useState)(null !== Jx), [Cx, sx] = (0, Kx.useState)((() => ({
        withRecord: Ex.hasRecord,
        key: null !== Jx && void 0 !== Jx ? Jx : (0, Tx.s)(Ex, kx[0].badges)
      })));
      !Cx.withRecord && Ex.hasRecord && sx({
        withRecord: !0,
        key: null !== Jx && void 0 !== Jx ? Jx : (0, Tx.s)(Ex, kx[0].badges)
      }), (0, Kx.useEffect)((() => {
        if (null === Jx) return;
        const xx = requestAnimationFrame((() => {
          var xx;
          const Ex = null === (xx = ax.current) || void 0 === xx ? void 0 : xx.querySelector(".AchievementCabinetBadge.Picked");
          null === Ex || void 0 === Ex || Ex.scrollIntoView({
            block: window.matchMedia(GE).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(xx)
        }
      }), []);
      const xE = null !== Sx && void 0 !== Sx ? Sx : Cx.key,
        EE = null === xE ? null : (0, Tx.j)(Mx, xE),
        HE = (xx, Ex) => {
          dx(xx), ix(null), Nx(!0), null !== Ex && window.matchMedia(GE).matches && requestAnimationFrame((() => {
            Ex.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        KE = wx && (0, Px.jsxs)("div", {
          ...Ux.row(),
          ref: tx,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Bx.f
          }, ((xx, Hx) => {
            const Kx = Hx < Ex.showcase.length ? (0, Lx.g)(Ex, Ex.showcase[Hx]) : null,
              rx = Ux.slot(Hx, null !== Kx),
              Bx = {
                ...rx.props,
                className: vx()("AchievementCabinetShowcaseSlot", {
                  Dragged: rx.dragged,
                  DropTarget: rx.target,
                  DropOver: rx.over
                })
              };
            return Kx ? (0, Px.jsx)("button", {
              ...Bx,
              type: "button",
              onClick: xx => {
                HE(Kx.key, Dx ? null : xx.currentTarget)
              },
              children: (0, Px.jsx)(px.e, {
                scope: Kx.scope,
                id: Kx.id,
                locked: !1
              })
            }, Hx) : (0, Px.jsx)("span", {
              ...Bx
            }, Hx)
          })), (0, Px.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: jx("achievements:showcaseLabel")
          })]
        });
      return (0, Px.jsxs)("div", {
        ref: Ax,
        className: vx()("AchievementCabinetView", {
          SheetOpen: zx && null !== EE
        }),
        children: [(0, Px.jsx)(Wx, {
          snapshot: Ex,
          sets: Qx,
          onPick: xx => {
            var Ex, Hx, Kx;
            const rx = kx.find((Ex => Ex.set.scope === xx)).badges,
              vx = null !== (Ex = (0, Tx.p)(rx)) && void 0 !== Ex ? Ex : null === (Hx = rx[0]) || void 0 === Hx ? void 0 : Hx.key;
            vx && (dx(vx), ix(null)), Nx(!1), null === (Kx = Gx.current.get(xx)) || void 0 === Kx || Kx.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var xx;
            Nx(!1), null === (xx = ux.current) || void 0 === xx || xx.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, Px.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, Px.jsxs)("div", {
            ...Ux.off(),
            ref: Rx,
            className: "AchievementCabinetShelvesColumn",
            children: [Dx && KE, (0, Px.jsxs)("div", {
              ref: ax,
              className: vx()("AchievementCabinetShelves", {
                MoreBelow: Xx
              }),
              children: [!Dx && KE, kx.map((xx => {
                let {
                  set: Kx,
                  badges: rx,
                  mastered: vx,
                  retiresAtMs: Bx
                } = xx;
                const ox = (0, Lx.r)(Ex, Kx.scope),
                  cx = null === Bx || vx ? null : (0, qx.b)(Bx, bx);
                return (0, Px.jsxs)("section", {
                  ref: xx => {
                    xx ? Gx.current.set(Kx.scope, xx) : Gx.current.delete(Kx.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, Px.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [vx && (0, Px.jsx)(fx.c, {
                      name: "crown"
                    }), (0, Px.jsx)("span", {
                      children: (0, hx.t)(jx, Kx.scope)
                    }), ox > 0 && (0, Px.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === ox ? jx("achievements:secretsEarnedOne") : jx("achievements:secretsEarnedMany", {
                        count: ox.toLocaleString(Yx.code)
                      })
                    }), cx && (0, Px.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, hx.m)(jx, Yx.code, cx)
                    })]
                  }), (0, Px.jsx)(lx.b, {
                    level: 3,
                    surface: "panel",
                    className: "AchievementCabinetShelfItems",
                    children: rx.map((xx => {
                      const Ex = (0, qx.c)(xx, bx);
                      return (0, Px.jsx)(Zx, {
                        badge: xx,
                        rarities: Hx.rarities,
                        picked: xx === EE,
                        onPick: Ex => {
                          HE(xx.key, Ex)
                        },
                        dragProps: Ux.shelfBadge(xx),
                        endsIn: null === Ex || Ex === Bx ? null : (0, qx.b)(Ex, bx)
                      }, xx.key)
                    }))
                  })]
                }, Kx.scope)
              })), Fx.length > 0 && (0, Px.jsx)(ex, {
                groups: Fx,
                rarities: Hx.rarities,
                picked: EE,
                onPick: HE,
                dragProps: Ux.shelfBadge
              }), (0, Px.jsx)("div", {
                ref: ux,
                children: (0, Px.jsx)(mx.c, {
                  snapshot: Ex
                })
              }), (0, Px.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), EE && (0, Px.jsx)(yx, {
            badge: EE,
            snapshot: Ex,
            context: Hx,
            shownKey: (null === Ox || void 0 === Ox ? void 0 : Ox.badgeKey) === EE.key ? Ox.tierKey : null,
            onShowTier: xx => {
              ix({
                badgeKey: EE.key,
                tierKey: xx
              })
            },
            onClose: () => {
              Nx(!1)
            },
            nowMs: bx
          }, EE.key)]
        })]
      })
    }
  },
  42520: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => px,
      g: () => Tx,
      j: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(1391),
      vx = Hx(1772),
      Bx = Hx(42513),
      ox = Hx(40225),
      fx = Hx(1482);

    function cx(xx) {
      const [Ex, Hx] = (0, Kx.useState)(null), [rx, vx] = (0, Kx.useState)(null);
      return {
        claiming: Ex === xx,
        failed: rx === xx,
        send: Ex => {
          Hx(xx), vx(null), Ex().catch((Ex => {
            console.warn("Couldn't claim achievements", Ex), vx(xx)
          })).finally((() => {
            Hx((Ex => Ex === xx ? null : Ex))
          }))
        }
      }
    }

    function Tx(xx) {
      let {
        badge: Ex,
        claims: Hx,
        className: Kx,
        failedClassName: Tx
      } = xx;
      const {
        t: px,
        selectedLanguage: hx
      } = (0, rx.J)(), Px = cx(Ex.key), Zx = (0, Bx.k)(Ex);
      return Zx ? Zx.here ? (0, fx.jsxs)(fx.Fragment, {
        children: [(0, fx.jsx)(vx.m, {
          className: Kx,
          disabled: Px.claiming,
          onClick: () => {
            Px.send((() => Hx.claim(Zx.keys)))
          },
          children: [px("achievements:claim"), ...(0, ox.G)(px, hx.code, Zx.xp, Zx.rewards)].join(" \xb7 ")
        }), Px.failed && (0, fx.jsx)("span", {
          className: Tx,
          children: px("achievements:claimFailed")
        })]
      }) : (0, fx.jsx)(vx.m, {
        className: Kx,
        disabled: !0,
        children: px("achievements:claimIn", {
          game: (0, ox.t)(px, Ex.face.scope)
        })
      }) : null
    }

    function px(xx) {
      let {
        snapshot: Ex,
        claims: Hx,
        className: Kx,
        failedClassName: Bx
      } = xx;
      const {
        t: ox,
        selectedLanguage: Tx
      } = (0, rx.J)(), px = cx("all"), hx = Ex.claimable.length;
      return 0 === hx ? null : (0, fx.jsxs)(fx.Fragment, {
        children: [(0, fx.jsx)(vx.m, {
          className: Kx,
          disabled: px.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(hx)
          },
          onClick: () => {
            px.send(Hx.claimAll)
          },
          children: ox("achievements:claimAll", {
            count: hx.toLocaleString(Tx.code)
          })
        }), px.failed && (0, fx.jsx)("span", {
          className: Bx,
          children: ox("achievements:claimFailed")
        })]
      })
    }
  },
  42562: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Zx,
      e: () => hx
    });
    Hx(42570);
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1475),
      ox = Hx(40215),
      fx = Hx(42558),
      cx = Hx(40225),
      Tx = Hx(42579),
      px = Hx(1482);

    function hx() {
      const {
        t: xx
      } = (0, vx.J)();
      return (0, px.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: xx("achievements:unverifiedHint"),
        children: xx("achievements:unverified")
      })
    }

    function Px(xx) {
      let {
        snapshot: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, vx.J)(), Bx = Kx.code, ox = (0, Tx.e)(Ex);
      return (0, px.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, px.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === ox.length ? Hx("achievements:creatorGamesEmpty") : Hx("achievements:creatorGamesNotice")
        }), ox.map((xx => (0, px.jsxs)("section", {
          className: rx()("AchievementCreatorGame", {
            Current: xx.current
          }),
          children: [(0, px.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, px.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: xx.name
            }), (0, px.jsx)(hx, {}), (0, px.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === xx.total ? Hx("achievements:creatorUnlockedCount", {
                count: xx.unlocked.toLocaleString(Bx)
              }) : Hx("achievements:unlockedCount", {
                unlocked: xx.unlocked.toLocaleString(Bx),
                total: xx.total.toLocaleString(Bx)
              })
            })]
          }), xx.achievements.map((xx => (0, px.jsx)(jx, {
            view: xx
          }, xx.key)))]
        }, xx.scope)))]
      })
    }

    function Zx(xx) {
      let {
        snapshot: Ex
      } = xx;
      const {
        t: Hx
      } = (0, vx.J)();
      return 0 === (0, Tx.e)(Ex).length ? null : (0, px.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, px.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Hx("achievements:creatorGames")
        }), (0, px.jsx)(Px, {
          snapshot: Ex
        })]
      })
    }

    function jx(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, vx.J)(), Tx = null === Ex.unlockedAt;
      return (0, px.jsxs)(Bx.b, {
        level: 2,
        surface: Tx ? "panel" : "card",
        className: rx()("AchievementRow", {
          Locked: Tx
        }),
        children: [(0, px.jsx)(ox.e, {
          className: "AchievementRowIcon",
          scope: Ex.scope,
          id: Ex.id,
          locked: Tx
        }), (0, px.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, px.jsx)("span", {
            className: "AchievementRowTitle",
            children: Ex.title
          }), (0, px.jsx)("span", {
            className: "AchievementRowDescription",
            children: Ex.description
          }), (0, px.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Ex.progress && (0, px.jsx)(fx.d, {
              value: Ex.progress.value,
              target: Ex.progress.target
            }), null !== Ex.unlockedAt && (0, px.jsx)("span", {
              children: Hx("achievements:unlockedOn", {
                date: (0, cx.c)(Kx.code, Ex.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  42581: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(40244),
      Bx = Hx(1391),
      ox = Hx(1700),
      fx = Hx(40225),
      cx = Hx(1482);

    function Tx(xx) {
      let {
        level: Ex,
        totalXp: Hx,
        wide: Kx = !1
      } = xx;
      const {
        t: Tx,
        selectedLanguage: px
      } = (0, Bx.J)();
      if (!vx.e) return null;
      const hx = px.code,
        Px = (0, fx.K)(Tx, hx, Ex);
      let Zx;
      return Kx ? Zx = Px : void 0 !== Hx && (Zx = Tx("achievements:xp", {
        xp: Hx.toLocaleString(hx)
      })), (0, cx.jsxs)("div", {
        className: rx()("AchievementLevelChip", {
          Wide: Kx
        }),
        title: Px,
        children: [(0, cx.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, vx.f)(Ex.level)
          },
          children: [(0, cx.jsx)(ox.c, {
            name: "trophy"
          }), Tx("achievements:accountLevel", {
            level: Ex.level.toLocaleString(hx)
          })]
        }), (Kx || void 0 !== Zx) && (0, cx.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Kx && (0, cx.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, cx.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Ex.xpIntoLevel / Ex.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Zx && (0, cx.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Zx
          })]
        })]
      })
    }
  },
  42596: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx
    });
    const Kx = 64;
    var rx = Hx(1834),
      vx = Hx(1331),
      Bx = Hx(4906),
      ox = Hx(40234);
    async function fx(xx) {
      const Ex = await vx.userContextManager.getCurrentUserContext(),
        Hx = [];
      try {
        for (let vx = 0; vx < xx.length; vx += Kx) {
          const ox = {
              achKeys: xx.slice(vx, vx + Kx)
            },
            fx = await rx.d.makeSocialApiRequest("/social/claim-achievements", Ex, ox, {
              retries: 0
            });
          if (Hx.push(...fx.achClaimed), fx.achPass) {
            const {
              achPassSeasonId: xx,
              achPassXp: Hx,
              achPassGainedXp: Kx
            } = fx.achPass;
            Bx.c.noteClaimedXp(Ex, xx, Hx, Kx)
          }
        }
      } finally {
        (0, ox.f)()
      }
      return Hx
    }
  },
  42549: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => px,
      e: () => Tx
    });
    var Kx = Hx(76),
      rx = Hx(1834),
      vx = Hx(1331),
      Bx = Hx(40234);
    let ox = 0;
    const fx = new Set;

    function cx(xx) {
      ox = xx;
      for (const Ex of fx) Ex()
    }

    function Tx() {
      const [xx, Ex] = (0, Kx.useState)(ox > 0);
      return (0, Kx.useEffect)((() => {
        const xx = () => {
          Ex(ox > 0)
        };
        return xx(), fx.add(xx), () => {
          fx.delete(xx)
        }
      }), []), xx
    }
    async function px(xx) {
      cx(ox + 1);
      try {
        const Ex = {
            achKeys: [...xx]
          },
          Hx = await rx.d.makeSocialApiRequest("/social/set-achievement-showcase", await vx.userContextManager.getCurrentUserContext(), Ex, {
            retries: 0
          });
        return (0, Bx.f)(), Hx.achShowcase
      } finally {
        cx(ox - 1)
      }
    }
  },
  42579: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => vx
    });
    var Kx = Hx(4199);

    function rx(xx, Ex) {
      let Hx = 0;
      for (const vx in xx.unlocks) {
        var rx;
        (null === (rx = (0, Kx.i)(vx)) || void 0 === rx ? void 0 : rx.scope) === Ex && Hx++
      }
      return Hx
    }

    function vx(xx) {
      const {
        creatorSet: Ex
      } = xx, Hx = [];
      if (Ex) {
        const {
          scope: vx,
          name: Bx
        } = Ex.game, ox = Ex.achievements.map((Ex => {
          const Hx = (0, Kx.f)(vx, Ex.id),
            rx = Object.hasOwn(xx.unlocks, Hx) ? xx.unlocks[Hx] : null,
            Bx = Object.hasOwn(xx.counters, Hx) ? xx.counters[Hx] : 0;
          return {
            key: Hx,
            scope: vx,
            id: Ex.id,
            title: Ex.title,
            description: Ex.description,
            unlockedAt: rx,
            progress: null === rx && void 0 !== Ex.target ? {
              value: Math.min(Bx, Ex.target),
              target: Ex.target
            } : null
          }
        }));
        Hx.push({
          scope: vx,
          name: Bx,
          current: !0,
          unlocked: rx(xx, vx),
          total: ox.length,
          achievements: [...ox.filter((xx => null !== xx.unlockedAt)), ...ox.filter((xx => null === xx.unlockedAt))]
        })
      }
      for (const Kx of xx.creatorGames) Kx.scope !== (null === Ex || void 0 === Ex ? void 0 : Ex.game.scope) && Hx.push({
        scope: Kx.scope,
        name: Kx.name,
        current: !1,
        unlocked: rx(xx, Kx.scope),
        total: null,
        achievements: []
      });
      return Hx
    }

    function Bx(xx, Ex) {
      const Hx = (0, Kx.i)(Ex);
      if (!Hx || !(0, Kx.g)(Hx.scope)) return null;
      const [rx] = vx(xx), Bx = null !== rx && void 0 !== rx && rx.current && rx.scope === Hx.scope ? rx.achievements.find((xx => xx.key === Ex)) : void 0;
      return Bx ? {
        ...Bx,
        gameName: rx.name
      } : null
    }
  },
  42537: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx,
      f: () => fx
    });
    var Kx = Hx(76),
      rx = Hx(1834),
      vx = Hx(1326);
    const Bx = 6e4;
    let ox = null;

    function fx() {
      const {
        userContext: xx,
        isUserContextUpdating: Ex
      } = (0, vx.c)(), [Hx, fx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        if (Ex) return;
        let Hx = !0;
        return fx(null),
          function(xx, Ex) {
            var Hx;
            if ((null === (Hx = ox) || void 0 === Hx ? void 0 : Hx.userContext) === xx && Ex - ox.requestedAtMs < Bx) return ox.response;
            const Kx = rx.d.makeSocialApiRequest("/social/get-friends-achievements", xx, {}),
              vx = {
                userContext: xx,
                response: Kx,
                requestedAtMs: Ex
              };
            return ox = vx, Kx.catch((() => {
              ox === vx && (ox = null)
            })), Kx
          }(xx, Date.now()).then((xx => {
            Hx && null !== xx.achHeld && fx(xx)
          })).catch((xx => {
            console.error("Failed to load friends' achievements", xx)
          })), () => {
            Hx = !1
          }
      }), [Ex, xx]), Hx
    }
    let cx = null;

    function Tx(xx, Ex) {
      if (cx) return cx(Ex);
      const Hx = {
        achKey: Ex
      };
      return rx.d.makeSocialApiRequest("/social/get-achievement-friends", xx, Hx).then((xx => xx.achFriends))
    }
  },
  42587: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => cx,
      h: () => Tx,
      j: () => px
    });
    var Kx = Hx(76),
      rx = Hx(40217),
      vx = Hx(42474),
      Bx = Hx(42596),
      ox = Hx(42549),
      fx = Hx(42517);
    const cx = {
        saveShowcase: ox.d,
        claim: Bx.e
      },
      Tx = {
        achAll: !0
      };

    function px(xx, Ex) {
      const [Hx, Bx] = (0, Kx.useState)(null), ox = (0, Kx.useRef)(xx);
      (0, Kx.useEffect)((() => {
        ox.current = xx
      }), [xx]);
      const cx = (0, Kx.useMemo)((() => {
        var Ex;
        if (null === xx || void 0 === xx || !xx.achView || !xx.achAll) return null;
        const Kx = (null === Hx || void 0 === Hx ? void 0 : Hx.over) === xx ? Hx : null,
          Bx = null === (Ex = xx.achOwnClaimable) || void 0 === Ex ? void 0 : Ex.filter((xx => !(null !== Kx && void 0 !== Kx && Kx.claimed.includes(xx))));
        let ox;
        if (Bx && xx.achOwnAll) ox = function(xx, Ex, Hx) {
          var Kx;
          const rx = {
            ...Ex.achClaims
          };
          for (const vx of Object.keys(Ex.achUnlocks)) Object.hasOwn(rx, vx) || Hx.includes(vx) || (rx[vx] = 0);
          return (0, vx.b)({
            hasRecord: (null !== (Kx = xx.achView.achXp) && void 0 !== Kx ? Kx : 0) > 0 || Object.keys(Ex.achUnlocks).length > 0,
            releasedScopes: xx.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: Ex.achUnlocks,
            claims: rx,
            counters: Ex.achCounters,
            showcase: xx.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(xx, xx.achOwnAll, Bx);
        else {
          const Ex = (0, fx.c)(xx.achView, xx.achAll, xx.achReleasedScopes);
          ox = Bx ? function(xx, Ex) {
            const Hx = {
              ...xx.claims
            };
            for (const rx of Ex) delete Hx[rx];
            const Kx = Ex.filter((xx => rx.c.isClaimableIn(xx, [])));
            return {
              ...xx,
              hasRecord: xx.xp > 0 || Object.keys(xx.unlocks).length > 0,
              claims: Hx,
              unclaimed: Ex,
              claimable: Kx
            }
          }(Ex, Bx) : Ex
        }
        return null !== Kx && void 0 !== Kx && Kx.showcase ? {
          ...ox,
          showcase: Kx.showcase
        } : ox
      }), [xx, Hx]);
      if (!Ex) return {
        snapshot: cx,
        saveShowcase: null,
        claims: null
      };
      const Tx = xx => {
          const Ex = ox.current;
          Ex && Bx((Hx => xx((null === Hx || void 0 === Hx ? void 0 : Hx.over) === Ex ? Hx : {
            over: Ex,
            showcase: null,
            claimed: []
          })))
        },
        px = async xx => {
          if (xx.length > 0) {
            const Hx = await Ex.claim(xx);
            Tx((xx => ({
              ...xx,
              claimed: [...xx.claimed, ...Hx]
            })))
          }
        };
      return {
        snapshot: cx,
        saveShowcase: async xx => {
          const Hx = await Ex.saveShowcase(xx);
          Tx((xx => ({
            ...xx,
            showcase: Hx
          })))
        },
        claims: {
          claim: px,
          claimAll: () => {
            var xx;
            return px(null !== (xx = null === cx || void 0 === cx ? void 0 : cx.claimable) && void 0 !== xx ? xx : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);