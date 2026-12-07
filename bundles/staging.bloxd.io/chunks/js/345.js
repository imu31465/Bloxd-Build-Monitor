export const id = 345;
export const ids = [345];
export const modules = {
  45022: (xx, px, gx) => {
    gx.d(px, {
      c: () => hp
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(39726),
      Fx = gx(1429),
      fx = gx(1693),
      zx = gx(6160),
      kx = gx(45030),
      sx = gx(39691),
      ax = gx(39722),
      wx = gx(1526);

    function Nx(xx) {
      let {
        badge: px,
        rarities: gx,
        picked: Zx,
        onPick: Px,
        dragProps: bx,
        endsIn: fx = null,
        caption: zx = null
      } = xx;
      const {
        t: Nx,
        selectedLanguage: lx
      } = (0, Fx.D)(), {
        face: Ix
      } = px, cx = px.tiers.length > 1, vx = gx.get(Ix.key), dx = (0, kx.k)(px), Yx = null !== dx, qx = [(0, ax.B)(Nx, Ix), ...vx ? [(0, ax.q)(Nx, lx.code, vx)] : [], ...Yx ? [Nx("achievements:toClaimTag")] : [], ...fx ? [(0, ax.k)(Nx, lx.code, fx)] : [], ...null !== zx ? [zx] : []].join(" \xb7 ");
      return (0, wx.jsxs)("button", {
        ...bx,
        type: "button",
        className: Ux()("AchievementCabinetBadge", {
          Picked: Zx,
          ToClaim: Yx
        }),
        "aria-pressed": Zx,
        title: qx,
        onClick: xx => {
          Px(xx.currentTarget)
        },
        children: [(0, wx.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, wx.jsx)(sx.e, {
            scope: Ix.scope,
            id: Ix.id,
            locked: null === Ix.unlockedAt,
            hidden: Ix.hidden,
            lockBadge: !1
          }), dx && (0, wx.jsx)("span", {
            className: Ux()("AchievementCabinetBadgeClaim", {
              Here: dx.here
            })
          }), fx && (0, wx.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, ax.y)(Nx, lx.code, fx)
          }), cx && (0, wx.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: px.tiers.map((xx => (0, wx.jsx)("span", {
              className: Ux()("AchievementCabinetBadgeTier", {
                Earned: null !== xx.unlockedAt,
                ToClaim: xx.toClaim
              })
            }, xx.key)))
          })]
        }), null !== zx && (0, wx.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: zx
        })]
      })
    }
    var lx = gx(1770),
      Ix = gx(1662),
      cx = gx(45043),
      vx = gx(45048),
      dx = gx(734),
      Yx = gx(142);
    const qx = 5;

    function hx(xx, px) {
      return null !== px && xx.achName.toLowerCase() === px.toLowerCase()
    }
    var nx = gx(4801),
      ox = gx(4392),
      Lx = gx(1369),
      Tx = gx(1994),
      Cx = gx(45052);

    function Hx(xx) {
      let {
        friends: px,
        achievementKey: gx,
        companion: Px
      } = xx;
      const {
        t: bx,
        selectedLanguage: zx
      } = (0, Fx.D)(), {
        userContext: kx
      } = (0, Lx.c)(), [sx, ax] = (0, Zx.useState)(null), [Nx, lx] = (0, Zx.useState)(null), Ix = (0, Zx.useRef)(!0);
      (0, Zx.useEffect)((() => (Ix.current = !0, () => {
        Ix.current = !1
      })), []);
      const cx = function(xx, px, gx) {
        const Zx = (0, Yx.d)(xx.achHeld, px);
        if (!Zx) return null;
        const Px = Zx.achNamed.map((px => xx.achFriends[px]));
        null !== Zx.achWith && (Px.push(xx.achFriends[Zx.achWith]), Px.sort(((xx, px) => xx.achName.localeCompare(px.achName))));
        const Ux = xx => hx(xx, gx),
          bx = Px.some(Ux),
          Fx = bx ? Zx.achCount - 1 : Zx.achCount;
        return 0 === Fx ? null : {
          count: Fx,
          named: Px.filter((xx => !Ux(xx))).slice(0, qx),
          others: bx
        }
      }(px, gx, Px);
      if (!cx) return null;
      const vx = (null === sx || void 0 === sx ? void 0 : sx.key) === gx ? function(xx, px) {
          return xx.filter((xx => !hx(xx, px)))
        }(sx.friends, Px) : null,
        dx = vx && vx.length > 0 ? vx : null,
        nx = null !== dx && void 0 !== dx ? dx : cx.named,
        ox = dx ? 0 : cx.count - cx.named.length,
        Hx = dx ? dx.length : cx.count;
      return (0, wx.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, wx.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, wx.jsx)(fx.b, {
            name: "user-group"
          }), Bx(bx, Hx.toLocaleString(zx.code), 1 === Hx, cx.others)]
        }), nx.length > 0 && (0, wx.jsxs)("span", {
          className: Ux()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== dx
          }),
          children: [nx.map((xx => (0, wx.jsx)(ex, {
            friend: xx
          }, xx.achName))), ox > 0 && (0, wx.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Nx === gx,
            onClick: () => {
              if (Nx === gx) return;
              const xx = gx;
              lx(xx), (0, Cx.d)(kx, xx).then((px => {
                Ix.current && px && px.length > 0 && ax({
                  key: xx,
                  friends: px
                })
              })).catch((xx => {
                console.error("Failed to load an achievement's friends", xx), Ix.current && Tx.f.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Ix.current && lx((px => px === xx ? null : px))
              }))
            },
            children: bx("achievements:friendsMore", {
              count: ox.toLocaleString(zx.code)
            })
          })]
        })]
      })
    }

    function Bx(xx, px, gx, Zx) {
      return Zx ? gx ? xx("achievements:otherFriendsHaveOne") : xx("achievements:otherFriendsHaveMany", {
        count: px
      }) : gx ? xx("achievements:friendsHaveOne") : xx("achievements:friendsHaveMany", {
        count: px
      })
    }

    function ex(xx) {
      let {
        friend: px
      } = xx;
      const gx = (0, Zx.useRef)(null);
      return (0, Zx.useEffect)((() => () => {
        ox.e.release(gx)
      }), []), (0, wx.jsx)("button", {
        ref: gx,
        type: "button",
        className: "AchievementFriendName",
        [ox.h]: !0,
        onClick: () => {
          const xx = (0, nx.e)(px.achName);
          ox.e.toggle(gx, {
            playerSocialPreview: null !== xx && void 0 !== xx ? xx : Xx(px),
            isFriend: !0,
            showLocation: void 0 !== xx,
            anchor: gx.current
          })
        },
        children: px.achName
      })
    }

    function Xx(xx) {
      return {
        isError: !1,
        name: xx.achName,
        urlId: xx.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: dx.e,
        location: {
          status: "offline"
        }
      }
    }
    var yx = gx(45059),
      Dx = gx(45061),
      Jx = gx(45067),
      Qx = gx(45074);

    function Kx(xx) {
      let {
        badge: px,
        snapshot: gx,
        context: Px,
        shownKey: bx,
        onShowTier: Nx,
        onClose: Ix,
        nowMs: dx
      } = xx;
      const {
        t: Yx,
        selectedLanguage: qx
      } = (0, Fx.D)(), hx = (0, kx.v)(px, bx), nx = (0, kx.s)(px, hx), ox = null === hx.unlockedAt, Lx = (0, ax.i)(Yx, hx), Tx = ox ? hx : px.next, Cx = null === Tx || null === Tx.countsIn || Tx.hidden ? null : (0, ax.g)(Yx, Tx.countsIn, Tx.scope, Tx.countsInMaxPerMinute), Bx = Px.rarities.get(hx.key), ex = ox || hx.toClaim ? (0, ax.M)(Yx, qx.code, hx.xp) : null, Xx = (0, yx.m)(Yx, qx.code, hx, dx), Dx = (0, Zx.useRef)(null), Jx = (0, Zx.useRef)(null), {
        after: Kx
      } = (0, zx.f)(Dx, "y", hx.key), Mx = (0, Zx.useRef)(!0);
      return (0, Zx.useEffect)((() => {
        var xx;
        null === bx || Mx.current || (null === (xx = Jx.current) || void 0 === xx || xx.focus());
        Mx.current = !1
      }), [bx]), (0, wx.jsxs)("div", {
        ref: Dx,
        className: Ux()("AchievementCabinetDetail", (0, vx.c)(hx.difficulty), {
          MoreBelow: Kx
        }),
        children: [(0, wx.jsx)(lx.L, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Yx("notifications:close"),
          onClick: Ix,
          children: (0, wx.jsx)(fx.b, {
            name: "xmark"
          })
        }), (0, wx.jsxs)("div", {
          ref: Jx,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, wx.jsx)(sx.e, {
            className: "AchievementCabinetDetailIcon",
            scope: hx.scope,
            id: hx.id,
            locked: ox,
            hidden: hx.hidden
          }), (0, wx.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, wx.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, ax.B)(Yx, hx)
            }), (0, wx.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, wx.jsx)("span", {
                children: (0, ax.r)(Yx, hx.scope)
              }), hx.tier && (0, wx.jsx)("span", {
                children: (0, ax.u)(Yx, hx.tier)
              }), (0, wx.jsx)(vx.b, {
                difficulty: hx.difficulty
              }), null !== ex && (0, wx.jsx)("span", {
                children: ex
              }), hx.toClaim && (0, wx.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Yx("achievements:toClaimTag")
              }), null !== Xx && (0, wx.jsx)("span", {
                children: Xx
              })]
            })]
          })]
        }), (Lx || null !== Cx) && (0, wx.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Lx, null !== Cx && (0, wx.jsx)(Ox, {
            text: Cx
          })]
        }), (0, wx.jsx)(Wx, {
          view: hx
        }), Bx && (0, wx.jsx)(Qx.d, {
          rarity: Bx
        }), null !== hx.companion && (0, wx.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, wx.jsx)(fx.b, {
            name: "user-group"
          }), Yx("achievements:earnedWith", {
            name: hx.companion
          })]
        }), Px.friends && (0, wx.jsx)(Hx, {
          friends: Px.friends,
          achievementKey: hx.key,
          companion: hx.companion
        }), (Px.claims || Px.saveShowcase) && (0, wx.jsxs)("div", {
          className: Ux()("AchievementCabinetDetailActions", {
            Hidden: ox
          }),
          children: [Px.claims && (0, wx.jsx)(cx.h, {
            badge: px,
            claims: Px.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== px.face.unlockedAt && Px.saveShowcase && (0, wx.jsx)(Vx, {
            badge: px,
            snapshot: gx,
            save: Px.saveShowcase
          })]
        }), nx.length > 0 && (0, wx.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: nx.map((xx => (0, wx.jsx)("li", {
            children: (0, wx.jsx)(tx, {
              view: xx,
              next: xx === px.next,
              onPick: () => {
                Nx(xx.key)
              }
            })
          }, xx.key)))
        })]
      })
    }

    function Wx(xx) {
      let {
        view: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, Fx.D)();
      return null !== px.unlockedAt ? (0, wx.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: px.undated ? gx("achievements:earned") : gx("achievements:unlockedOn", {
          date: (0, ax.c)(Zx.code, px.unlockedAt)
        })
      }) : px.hidden ? (0, wx.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: gx("achievements:secretProgress")
      }) : px.progress && (0, wx.jsx)(Jx.b, {
        value: px.progress.value,
        target: px.progress.target
      })
    }

    function tx(xx) {
      let {
        view: px,
        next: gx,
        onPick: Zx
      } = xx;
      const {
        t: Px,
        selectedLanguage: bx
      } = (0, Fx.D)(), fx = null === px.unlockedAt, zx = fx ? (0, ax.M)(Px, bx.code, px.xp) : px.undated ? Px("achievements:earned") : (0, ax.c)(bx.code, px.unlockedAt);
      return (0, wx.jsxs)("button", {
        type: "button",
        className: Ux()("AchievementCabinetTier", (0, vx.c)(px.difficulty), {
          Locked: fx,
          Next: gx
        }),
        onClick: Zx,
        children: [(0, wx.jsx)(sx.e, {
          scope: px.scope,
          id: px.id,
          locked: fx,
          hidden: px.hidden,
          lockBadge: !1
        }), (0, wx.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, wx.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, wx.jsx)("span", {
              children: (0, ax.B)(Px, px)
            }), (0, wx.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, wx.jsx)(vx.b, {
                difficulty: px.difficulty
              }), null !== zx && (0, wx.jsxs)("span", {
                children: [zx, px.toClaim && (0, wx.jsxs)(wx.Fragment, {
                  children: [" \xb7 ", (0, wx.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Px("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, wx.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, ax.i)(Px, px)
          }), gx && (0, wx.jsx)(Wx, {
            view: px
          })]
        })]
      })
    }

    function Ox(xx) {
      let {
        text: px
      } = xx;
      return (0, wx.jsx)(Ix.h, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, wx.jsx)("div", {
          className: "CircleInfoTooltip",
          children: px
        }),
        children: (0, wx.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": px,
          children: (0, wx.jsx)(fx.b, {
            name: "circle-question"
          })
        })
      })
    }

    function Vx(xx) {
      let {
        badge: px,
        snapshot: gx,
        save: Px
      } = xx;
      const {
        t: Ux
      } = (0, Fx.D)(), [zx, sx] = (0, Zx.useState)(!1), ax = (0, Dx.d)(), [Nx, cx] = (0, Zx.useState)(null), vx = xx => (0, kx.e)(px, xx), dx = gx.showcase.some(vx), Yx = !dx && gx.showcase.length >= bx.f;
      return (0, wx.jsxs)(wx.Fragment, {
        children: [(0, wx.jsx)(Ix.h, {
          tooltipInner: Ux("achievements:showcaseFull"),
          hideTooltip: !Yx,
          children: (0, wx.jsxs)(lx.S, {
            className: "AchievementCabinetDetailAction",
            active: dx,
            disabled: Yx || zx || ax,
            onClick: () => {
              const xx = px.face.key;
              sx(!0), cx(null), Px(dx ? gx.showcase.filter((xx => !vx(xx))) : [...gx.showcase, xx]).catch((px => {
                console.warn("Couldn't save the achievement showcase", px), cx(xx)
              })).finally((() => {
                sx(!1)
              }))
            },
            children: [(0, wx.jsx)(fx.b, {
              name: "star"
            }), Ux(dx ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Nx === px.face.key && (0, wx.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Ux("achievements:showcaseFailed")
        })]
      })
    }

    function Mx(xx) {
      let {
        groups: px,
        rarities: gx,
        picked: Zx,
        onPick: Px,
        dragProps: Ux
      } = xx;
      const {
        t: bx,
        selectedLanguage: fx
      } = (0, Fx.D)();
      return (0, wx.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, wx.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, wx.jsx)("span", {
            children: bx("achievements:limitedTime")
          })
        }), px.map((xx => {
          var px;
          let {
            set: Fx,
            badges: zx
          } = xx;
          return (0, wx.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Fx && (0, wx.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, ax.r)(bx, Fx.scope)
            }), (0, wx.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: zx.map((xx => {
                const px = (0, yx.p)(xx.face.definition);
                return (0, wx.jsx)(Nx, {
                  badge: xx,
                  rarities: gx,
                  picked: xx === Zx,
                  onPick: px => {
                    Px(xx.key, px)
                  },
                  dragProps: Ux(xx),
                  caption: null === px ? null : (0, ax.e)(fx.code, px)
                }, xx.key)
              }))
            })]
          }, null !== (px = null === Fx || void 0 === Fx ? void 0 : Fx.scope) && void 0 !== px ? px : "")
        }))]
      })
    }
    var Gx = gx(45076),
      Sx = gx(45035),
      ux = gx(45085);

    function ix(xx) {
      let {
        snapshot: px,
        sets: gx,
        onPick: Px,
        onCreatorGames: bx
      } = xx;
      const {
        t: fx
      } = (0, Fx.D)(), kx = (0, ux.g)(px), sx = (0, Zx.useRef)(null), Nx = `${gx.map((xx=>xx.scope)).join()}/${kx.length>0}`, {
        before: lx,
        after: Ix
      } = (0, zx.f)(sx, "x", Nx), cx = (xx, px) => {
        const gx = sx.current,
          Zx = xx * gx.clientWidth * .75,
          Px = (0, zx.d)(gx, "x", gx.scrollLeft + Zx),
          Ux = xx < 0 ? gx.firstElementChild : gx.lastElementChild;
        (xx < 0 ? !Px.before : !Px.after) && Ux instanceof HTMLElement && document.activeElement === px && px.matches(":focus-visible") && Ux.focus({
          preventScroll: !0
        }), gx.scrollBy({
          left: Zx,
          behavior: "smooth"
        })
      };
      return (0, wx.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [lx && (0, wx.jsx)(rx, {
          direction: -1,
          onClick: cx
        }), (0, wx.jsxs)("div", {
          ref: sx,
          className: Ux()("AchievementSetPicker", {
            FadeBefore: lx,
            FadeAfter: Ix
          }),
          children: [gx.map((xx => {
            const gx = (0, Sx.A)(px, xx);
            return (0, wx.jsx)(mx, {
              name: (0, ax.r)(fx, xx.scope),
              count: fx("achievements:unlockedCount", {
                unlocked: gx.unlocked,
                total: gx.total
              }),
              toClaim: gx.toClaim,
              mastered: gx.mastered,
              onClick: () => {
                Px(xx.scope)
              }
            }, xx.scope)
          })), kx.length > 0 && (0, wx.jsx)(mx, {
            name: fx("achievements:creatorGames"),
            count: fx("achievements:creatorUnlockedCount", {
              count: kx.reduce(((xx, px) => xx + px.unlocked), 0)
            }),
            mastered: !1,
            onClick: bx
          })]
        }), Ix && (0, wx.jsx)(rx, {
          direction: 1,
          onClick: cx
        })]
      })
    }

    function rx(xx) {
      let {
        direction: px,
        onClick: gx
      } = xx;
      const {
        t: Zx
      } = (0, Fx.D)();
      return (0, wx.jsx)("button", {
        type: "button",
        className: Ux()("AchievementSetPickerArrow", px < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Zx(px < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: xx => {
          gx(px, xx.currentTarget)
        },
        children: (0, wx.jsx)(fx.b, {
          name: px < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function mx(xx) {
      let {
        name: px,
        count: gx,
        toClaim: Zx = 0,
        mastered: Px,
        onClick: bx
      } = xx;
      const {
        t: fx,
        selectedLanguage: zx
      } = (0, Fx.D)(), kx = fx("achievements:toClaim", {
        count: Zx.toLocaleString(zx.code)
      });
      return (0, wx.jsxs)("div", {
        ...(0, lx.$)({
          focusOnClick: !1
        }),
        className: Ux()("AchievementSetPickerChip", {
          Mastered: Px
        }),
        onClick: bx,
        children: [(0, wx.jsx)("span", {
          className: "AchievementSetPickerName",
          children: px
        }), (0, wx.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: gx
        }), Zx > 0 && (0, wx.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: kx,
          "aria-label": kx,
          children: Zx.toLocaleString(zx.code)
        })]
      })
    }

    function Ex(xx, px, gx) {
      const Zx = [...xx];
      return gx < Zx.length ? [Zx[px], Zx[gx]] = [Zx[gx], Zx[px]] : Zx.push(...Zx.splice(px, 1)), Zx
    }

    function jx(xx, px, gx) {
      let Zx;
      if ("shelf" === px.from) {
        if (null === px.badge.face.unlockedAt || "off" === gx) return null;
        Zx = function(xx, px, gx) {
          const Zx = xx.findIndex((xx => (0, kx.e)(px, xx))),
            Px = [...xx];
          return -1 !== Zx ? (Px[Zx] = px.face.key, Ex(Px, Zx, gx)) : (gx < Px.length ? Px[gx] = px.face.key : Px.push(px.face.key), Px)
        }(xx, px.badge, gx)
      } else {
        if (px.index < 0 || px.index >= xx.length) return null;
        const {
          index: Px
        } = px;
        Zx = "off" === gx ? xx.filter(((xx, px) => px !== Px)) : Ex(xx, Px, gx)
      }
      return Zx.length === xx.length && Zx.every(((px, gx) => px === xx[gx])) || Zx.length > bx.f ? null : Zx
    }
    const Rx = 400,
      Ax = 8,
      xp = 24,
      pp = 48,
      gp = .84,
      Zp = 50,
      Pp = "data-achievement-drop",
      Up = {
        phase: "idle"
      },
      bp = {
        type: "none"
      };

    function Fp(xx, px) {
      return {
        state: xx,
        effect: px
      }
    }

    function fp(xx) {
      return Fp(Up, "dragging" === xx.phase ? {
        type: "cancel"
      } : "pending" === xx.phase ? {
        type: "release"
      } : bp)
    }

    function zp(xx, px, gx) {
      return Math.hypot(px - xx.startX, gx - xx.startY) > Ax
    }

    function kp(xx) {
      return String(xx)
    }
    var sp = gx(11229);
    const ap = 600,
      wp = 150;

    function Np(xx, px) {
      var gx, Zx, Px;
      return "off" === (Px = null === (gx = document.elementFromPoint(xx, px)) || void 0 === gx || null === (Zx = gx.closest(`[${Pp}]`)) || void 0 === Zx ? void 0 : Zx.getAttribute(Pp)) || "row" === Px ? Px : null !== Px && void 0 !== Px && /^\d+$/.test(Px) ? Number(Px) : null
    }

    function lp(xx) {
      const px = new AbortController;
      window.addEventListener("click", (gx => {
        gx.target instanceof Node && xx.contains(gx.target) && (gx.preventDefault(), gx.stopPropagation()), px.abort()
      }), {
        capture: !0,
        signal: px.signal
      }), setTimeout((() => {
        px.abort()
      }), ap)
    }

    function Ip(xx, px, gx, Zx, Px, Ux, bx) {
      let Fx, fx = Up,
        zx = 0,
        kx = 0,
        sx = null,
        ax = {
          x: xx.clientX,
          y: xx.clientY
        },
        wx = !1,
        Nx = !1;
      const lx = new AbortController,
        Ix = xx.target instanceof Node && xx.target !== px ? xx.target : null;
      null === Ix || void 0 === Ix || Ix.addEventListener("touchmove", Px, {
        passive: !1,
        signal: lx.signal
      });
      const cx = () => {
          if (null === sx) return null;
          const xx = (px = ax.x, gx = ax.y, Zx = sx.height, {
            x: px,
            y: gx - xp - Zx / 2
          });
          var px, gx, Zx;
          sx.moveTo(xx.x, xx.y);
          const Px = Np(xx.x, xx.y);
          return Nx = "number" === typeof Px || "row" === Px, "row" === Px ? null : Px
        },
        vx = (xx, px) => {
          ax = {
            x: xx,
            y: px
          }, Ux().over(gx, cx())
        },
        dx = xx => {
          const px = xx - kx;
          if (kx = xx, zx = requestAnimationFrame(dx), null === Zx || !wx || Nx) return;
          const gx = Zx.getBoundingClientRect(),
            Px = Zx.scrollTop;
          Zx.scrollTop += function(xx, px, gx, Zx) {
            const Px = Math.min(pp, (gx - px) / 3);
            if (Px <= 0) return 0;
            const Ux = xx < px + Px ? -(px + Px - xx) : xx > gx - Px ? xx - (gx - Px) : 0;
            if (0 === Ux) return 0;
            const bx = Math.ceil(gp * Math.min(Zx, Zp) * Math.min(1, Math.abs(Ux) / Px));
            return Math.sign(Ux) * bx
          }(ax.y, gx.top, gx.bottom, px), Zx.scrollTop !== Px && vx(ax.x, ax.y)
        },
        Yx = xx => {
          var gx;
          clearTimeout(Fx), cancelAnimationFrame(zx), lx.abort(), null === (gx = sx) || void 0 === gx || gx.remove(), sx = null, xx && lp(px), bx()
        },
        qx = xx => {
          switch (xx.type) {
            case "none":
              return;
            case "wait":
              return void(Fx = setTimeout((() => {
                hx({
                  type: "hold"
                })
              }), Rx));
            case "release":
              return void Yx(!1);
            case "pickUp":
              return sp.e.play("badgePickedUp"), sx = function(xx) {
                var px, gx;
                const Zx = null !== (px = xx.querySelector(".AchievementIcon")) && void 0 !== px ? px : xx,
                  Px = document.createElement("div");
                Px.className = "AchievementShowcaseTouchDragBadge", Px.style.fontSize = getComputedStyle(xx).fontSize, Px.append(Zx.cloneNode(!0)), (null !== (gx = xx.closest(".AchievementCabinetView")) && void 0 !== gx ? gx : document.body).append(Px);
                const Ux = Px.getBoundingClientRect();
                return {
                  height: Ux.height,
                  moveTo: (xx, px) => {
                    Px.style.transform = `translate(${xx-Ux.left-Ux.width/2}px, ${px-Ux.top-Ux.height/2}px)`
                  },
                  remove: () => {
                    Px.remove()
                  }
                }
              }(px), Ux().pickUp(gx), vx(xx.x, xx.y), void(zx = requestAnimationFrame((xx => {
                kx = xx, dx(xx)
              })));
            case "drag":
              return wx = xx.moved, void vx(xx.x, xx.y);
            case "drop": {
              ax = {
                x: xx.x,
                y: xx.y
              };
              const px = cx();
              return Yx(!0), void Ux().drop(gx, px)
            }
            case "cancel":
              return Yx(!0), void Ux().cancel();
            case "tap":
              return Yx(!1), Ux().cancel(), px.click(), void lp(px)
          }
        },
        hx = xx => {
          const px = function(xx, px) {
            switch (px.type) {
              case "press": {
                if ("idle" !== xx.phase) return Fp(xx, bp);
                const {
                  pointerId: gx,
                  x: Zx,
                  y: Px
                } = px;
                return Fp({
                  phase: "pending",
                  pointerId: gx,
                  startX: Zx,
                  startY: Px,
                  x: Zx,
                  y: Px
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === xx.phase || px.pointerId === xx.pointerId ? Fp(xx, bp) : fp(xx);
              case "move": {
                if ("idle" === xx.phase || px.pointerId !== xx.pointerId) return Fp(xx, bp);
                const {
                  x: gx,
                  y: Zx
                } = px;
                if ("pending" === xx.phase) return zp(xx, gx, Zx) ? fp(xx) : Fp({
                  ...xx,
                  x: gx,
                  y: Zx
                }, bp);
                const Px = xx.moved || zp(xx, gx, Zx);
                return Fp({
                  ...xx,
                  moved: Px
                }, {
                  type: "drag",
                  x: gx,
                  y: Zx,
                  moved: Px
                })
              }
              case "hold":
                return "pending" !== xx.phase ? Fp(xx, bp) : Fp({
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
                return "idle" === xx.phase || px.pointerId !== xx.pointerId ? Fp(xx, bp) : "pending" === xx.phase ? Fp(Up, {
                  type: "release"
                }) : Fp(Up, xx.moved || zp(xx, px.x, px.y) ? {
                  type: "drop",
                  x: px.x,
                  y: px.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === xx.phase || void 0 !== px.pointerId && px.pointerId !== xx.pointerId ? Fp(xx, bp) : fp(xx)
            }
          }(fx, xx);
          fx = px.state, qx(px.effect)
        },
        {
          signal: nx
        } = lx;
      return window.addEventListener("pointerdown", (xx => {
        hx({
          type: "pointerDown",
          pointerId: xx.pointerId
        })
      }), {
        capture: !0,
        signal: nx
      }), window.addEventListener("pointermove", (xx => {
        hx({
          type: "move",
          pointerId: xx.pointerId,
          x: xx.clientX,
          y: xx.clientY
        })
      }), {
        signal: nx
      }), window.addEventListener("pointerup", (xx => {
        hx({
          type: "up",
          pointerId: xx.pointerId,
          x: xx.clientX,
          y: xx.clientY
        })
      }), {
        signal: nx
      }), window.addEventListener("pointercancel", (xx => {
        hx({
          type: "cancel",
          pointerId: xx.pointerId
        })
      }), {
        signal: nx
      }), window.addEventListener("contextmenu", (xx => {
        xx.preventDefault()
      }), {
        capture: !0,
        signal: nx
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && hx({
          type: "cancel"
        })
      }), {
        signal: nx
      }), window.addEventListener("blur", (() => {
        hx({
          type: "cancel"
        })
      }), {
        signal: nx
      }), hx({
        type: "press",
        pointerId: xx.pointerId,
        x: xx.clientX,
        y: xx.clientY
      }), {
        dispatch: hx,
        dragging: () => "dragging" === fx.phase
      }
    }

    function cp(xx, px, gx) {
      const [Px, Ux] = (0, Zx.useState)(null), [bx, Fx] = (0, Zx.useState)(null), [fx, zx] = (0, Zx.useState)((() => window.matchMedia("(pointer: fine)").matches)), kx = (0, Zx.useRef)(void 0), sx = () => {
        clearTimeout(kx.current), Ux(null), Fx(null)
      }, ax = function(xx, px) {
        const gx = (0, Zx.useRef)(px);
        gx.current = px;
        const Px = (0, Zx.useRef)(null),
          Ux = (0, Zx.useCallback)((() => {
            var xx;
            null === (xx = Px.current) || void 0 === xx || xx.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Zx.useEffect)((() => Ux), [Ux]);
        const bx = (0, Zx.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Zx.useEffect)((() => {
          const px = xx.current;
          if (null === px) return;
          const gx = new AbortController,
            {
              signal: Zx
            } = gx;
          return px.addEventListener("scroll", (() => {
            bx.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Zx
          }), px.addEventListener("pointercancel", (() => {
            bx.current.swiped = !0
          }), {
            signal: Zx
          }), window.addEventListener("pointerup", (() => {
            bx.current.swiped = !1
          }), {
            signal: Zx
          }), () => {
            gx.abort()
          }
        }), [xx]);
        const Fx = (0, Zx.useCallback)((xx => {
            var px;
            null !== (px = Px.current) && void 0 !== px && px.dragging() && xx.cancelable && xx.preventDefault()
          }), []),
          fx = (0, Zx.useCallback)((xx => {
            null === xx || void 0 === xx || xx.addEventListener("touchmove", Fx, {
              passive: !1
            })
          }), [Fx]);
        return {
          press: (px, Zx, Ux) => {
            if (!px.isPrimary || null !== Px.current) return;
            if (bx.current.swiped && performance.now() - bx.current.lastScrollAt < wp) return;
            const fx = Ip(px, Zx, Ux, xx.current, Fx, (() => gx.current), (() => {
              Px.current === fx && (Px.current = null)
            }));
            Px.current = fx
          },
          cancel: Ux,
          scrollBlocker: fx
        }
      }(gx, {
        pickUp: Ux,
        over: (px, gx) => {
          Fx(null !== gx && null !== jx(xx, px, gx) ? gx : null)
        },
        drop: (gx, Zx) => {
          const Px = null === Zx ? null : jx(xx, gx, Zx);
          sx(), null !== Px && (null === px || void 0 === px || px(Px))
        },
        cancel: sx
      }), wx = xx.join("\n"), {
        cancel: Nx
      } = ax;
      (0, Zx.useEffect)((() => {
        Nx(), clearTimeout(kx.current), Ux(null), Fx(null)
      }), [wx, Nx]);
      const lx = px => null === Px ? null : jx(xx, Px, px),
        Ix = xx => ({
          [Pp]: kp(xx),
          onDragOver: px => {
            px.stopPropagation(), null !== lx(xx) ? (px.preventDefault(), px.dataTransfer.dropEffect = "move", Fx(xx)) : Fx(null)
          },
          onDragLeave: px => {
            (function(xx) {
              const {
                relatedTarget: px,
                currentTarget: gx,
                clientX: Zx,
                clientY: Px
              } = xx;
              if (px instanceof Node) return !gx.contains(px);
              const Ux = gx.getBoundingClientRect();
              return Zx < Ux.left || Zx >= Ux.right || Px < Ux.top || Px >= Ux.bottom
            })(px) && Fx((px => px === xx ? null : px))
          },
          onDrop: gx => {
            gx.preventDefault(), gx.stopPropagation();
            const Zx = lx(xx);
            sx(), null !== Zx && (null === px || void 0 === px || px(Zx))
          }
        }),
        cx = xx => ({
          ref: ax.scrollBlocker,
          draggable: fx,
          onPointerDown: px => {
            zx("mouse" === px.pointerType), "mouse" !== px.pointerType && ax.press(px.nativeEvent, px.currentTarget, xx)
          },
          onDragStart: px => {
            ! function(xx) {
              xx.dataTransfer.effectAllowed = "move", xx.dataTransfer.setData("text/plain", "")
            }(px), clearTimeout(kx.current), kx.current = setTimeout((() => {
              Ux(xx)
            }))
          },
          onDragEnd: sx
        });
      return {
        shelfBadge: xx => null !== px && null !== xx.face.unlockedAt ? cx({
          from: "shelf",
          badge: xx
        }) : void 0,
        slot: (xx, gx) => ({
          props: null === px ? {} : {
            ...gx ? cx({
              from: "showcase",
              index: xx
            }) : {},
            ...Ix(xx)
          },
          dragged: "showcase" === (null === Px || void 0 === Px ? void 0 : Px.from) && Px.index === xx,
          target: null !== lx(xx),
          over: bx === xx
        }),
        row: () => null === px ? {} : {
          [Pp]: kp("row"),
          onDragOver: xx => {
            xx.stopPropagation(), Fx(null)
          },
          onDrop: xx => {
            xx.stopPropagation()
          }
        },
        off: () => null === px ? {} : Ix("off")
      }
    }
    const vp = "(max-width: 600px)",
      dp = .6,
      Yp = 120;

    function qp(xx, px) {
      return px.offsetHeight + (parseFloat(getComputedStyle(xx).rowGap) || 0)
    }

    function hp(xx) {
      let {
        snapshot: px,
        context: gx,
        openOnKey: Px = null
      } = xx;
      const {
        t: lx,
        selectedLanguage: Ix
      } = (0, Fx.D)(), [cx, vx] = (0, Zx.useState)(null), dx = (0, Zx.useRef)(new Map), Yx = (0, Zx.useRef)(null), qx = (0, Zx.useRef)(null), hx = (0, Zx.useRef)(null), nx = (0, Zx.useRef)(null), ox = (0, Zx.useRef)(null), Lx = (0, yx.v)(px.shown.sets), Tx = (0, Zx.useMemo)((() => (0, kx.l)(px, Lx)), [px, Lx]), Cx = Tx.map((xx => xx.scope)).join(), Hx = void 0 === px.otherPlayer || null !== gx.saveShowcase, Bx = function(xx, px) {
        const [gx, Px] = (0, Zx.useState)(null), Ux = px && !1 !== gx, {
          cabinet: bx,
          column: Fx,
          showcase: fx,
          shelves: zx
        } = xx;
        (0, Zx.useLayoutEffect)((() => {
          const xx = bx.current,
            px = Fx.current,
            gx = fx.current;
          if (null === xx || null === px || null === gx) return;
          const Zx = () => {
            const Zx = window.matchMedia(vp).matches ? xx.clientHeight * dp : 0;
            Px(px.clientHeight - Zx - qp(px, gx) >= Yp)
          };
          Zx();
          const Ux = new ResizeObserver(Zx);
          return Ux.observe(px), Ux.observe(gx), () => {
            Ux.disconnect()
          }
        }), [bx, Fx, fx, Ux]);
        const kx = (0, Zx.useRef)(null);
        return (0, Zx.useLayoutEffect)((() => {
          if (null === gx) return;
          const xx = kx.current;
          if (kx.current = Ux, !1 !== xx || !Ux) return;
          const px = Fx.current,
            Zx = fx.current,
            Px = zx.current,
            bx = null === Px || void 0 === Px ? void 0 : Px.querySelector(".AchievementCabinetBadge.Picked");
          if (px && Zx && Px && bx) {
            const xx = bx.getBoundingClientRect(),
              gx = Px.getBoundingClientRect().top - xx.top;
            gx > 0 && gx < qp(px, Zx) + xx.height && (Px.scrollTop -= gx)
          }
        }), [Fx, fx, zx, Ux, gx]), Ux
      }({
        cabinet: ox,
        column: hx,
        showcase: nx,
        shelves: qx
      }, Hx && px.showcase.length > 0), ex = (0, Zx.useMemo)((() => (0, yx.i)(px, Lx)), [px, Lx]), {
        after: Xx
      } = (0, zx.f)(qx, "y", `${Cx}|${Bx}|${ex.length>0}`), {
        saveShowcase: Jx
      } = gx, Qx = (0, Dx.d)(), Wx = cp(px.showcase, Jx && !Qx ? xx => {
        Jx(xx).catch((xx => {
          console.warn("Couldn't save the achievement showcase", xx)
        }))
      } : null, qx), tx = (0, Zx.useMemo)((() => Tx.map((xx => ({
        set: xx,
        badges: (0, kx.t)(px, xx, Lx),
        mastered: (0, Sx.A)(px, xx, Lx).mastered,
        retiresAtMs: (0, yx.s)(xx)
      })))), [px, Tx, Lx]), Ox = (0, Zx.useMemo)((() => [...tx, ...ex].flatMap((xx => xx.badges))), [tx, ex]), [Vx] = (0, Zx.useState)((() => null !== Px && (0, kx.i)(Ox, Px) ? Px : null)), [ux, rx] = (0, Zx.useState)((() => {
        const xx = null === Vx ? null : (0, kx.i)(Ox, Vx);
        return null === Vx || null === xx || xx.face.key === Vx ? null : {
          badgeKey: xx.key,
          tierKey: Vx
        }
      })), [mx, Ex] = (0, Zx.useState)(null !== Vx), [jx, Rx] = (0, Zx.useState)((() => ({
        withRecord: px.hasRecord,
        key: null !== Vx && void 0 !== Vx ? Vx : (0, kx.q)(px, tx[0].badges)
      })));
      !jx.withRecord && px.hasRecord && Rx({
        withRecord: !0,
        key: null !== Vx && void 0 !== Vx ? Vx : (0, kx.q)(px, tx[0].badges)
      }), (0, Zx.useEffect)((() => {
        if (null === Vx) return;
        const xx = requestAnimationFrame((() => {
          var xx;
          const px = null === (xx = qx.current) || void 0 === xx ? void 0 : xx.querySelector(".AchievementCabinetBadge.Picked");
          null === px || void 0 === px || px.scrollIntoView({
            block: window.matchMedia(vp).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(xx)
        }
      }), []);
      const Ax = null !== cx && void 0 !== cx ? cx : jx.key,
        xp = null === Ax ? null : (0, kx.i)(Ox, Ax),
        pp = (xx, px) => {
          vx(xx), rx(null), Ex(!0), null !== px && window.matchMedia(vp).matches && requestAnimationFrame((() => {
            px.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        gp = Hx && (0, wx.jsxs)("div", {
          ...Wx.row(),
          ref: nx,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: bx.f
          }, ((xx, gx) => {
            const Zx = gx < px.showcase.length ? (0, Sx.g)(px, px.showcase[gx]) : null,
              Px = Wx.slot(gx, null !== Zx),
              bx = {
                ...Px.props,
                className: Ux()("AchievementCabinetShowcaseSlot", {
                  Dragged: Px.dragged,
                  DropTarget: Px.target,
                  DropOver: Px.over
                })
              };
            return Zx ? (0, wx.jsx)("button", {
              ...bx,
              type: "button",
              onClick: xx => {
                pp(Zx.key, Bx ? null : xx.currentTarget)
              },
              children: (0, wx.jsx)(sx.e, {
                scope: Zx.scope,
                id: Zx.id,
                locked: !1
              })
            }, gx) : (0, wx.jsx)("span", {
              ...bx
            }, gx)
          })), (0, wx.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: lx("achievements:showcaseLabel")
          })]
        });
      return (0, wx.jsxs)("div", {
        ref: ox,
        className: Ux()("AchievementCabinetView", {
          SheetOpen: mx && null !== xp
        }),
        children: [(0, wx.jsx)(ix, {
          snapshot: px,
          sets: Tx,
          onPick: xx => {
            var px, gx, Zx;
            const Px = tx.find((px => px.set.scope === xx)).badges,
              Ux = null !== (px = (0, kx.m)(Px)) && void 0 !== px ? px : null === (gx = Px[0]) || void 0 === gx ? void 0 : gx.key;
            Ux && (vx(Ux), rx(null)), Ex(!1), null === (Zx = dx.current.get(xx)) || void 0 === Zx || Zx.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var xx;
            Ex(!1), null === (xx = Yx.current) || void 0 === xx || xx.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, wx.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, wx.jsxs)("div", {
            ...Wx.off(),
            ref: hx,
            className: "AchievementCabinetShelvesColumn",
            children: [Bx && gp, (0, wx.jsxs)("div", {
              ref: qx,
              className: Ux()("AchievementCabinetShelves", {
                MoreBelow: Xx
              }),
              children: [!Bx && gp, tx.map((xx => {
                let {
                  set: Zx,
                  badges: Px,
                  mastered: Ux,
                  retiresAtMs: bx
                } = xx;
                const Fx = (0, Sx.r)(px, Zx.scope),
                  zx = null === bx || Ux ? null : (0, yx.c)(bx, Lx);
                return (0, wx.jsxs)("section", {
                  ref: xx => {
                    xx ? dx.current.set(Zx.scope, xx) : dx.current.delete(Zx.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, wx.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [Ux && (0, wx.jsx)(fx.b, {
                      name: "crown"
                    }), (0, wx.jsx)("span", {
                      children: (0, ax.r)(lx, Zx.scope)
                    }), Fx > 0 && (0, wx.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === Fx ? lx("achievements:secretsEarnedOne") : lx("achievements:secretsEarnedMany", {
                        count: Fx.toLocaleString(Ix.code)
                      })
                    }), zx && (0, wx.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, ax.k)(lx, Ix.code, zx)
                    })]
                  }), (0, wx.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: Px.map((xx => {
                      const px = (0, yx.g)(xx, Lx);
                      return (0, wx.jsx)(Nx, {
                        badge: xx,
                        rarities: gx.rarities,
                        picked: xx === xp,
                        onPick: px => {
                          pp(xx.key, px)
                        },
                        dragProps: Wx.shelfBadge(xx),
                        endsIn: null === px || px === bx ? null : (0, yx.c)(px, Lx)
                      }, xx.key)
                    }))
                  })]
                }, Zx.scope)
              })), ex.length > 0 && (0, wx.jsx)(Mx, {
                groups: ex,
                rarities: gx.rarities,
                picked: xp,
                onPick: pp,
                dragProps: Wx.shelfBadge
              }), (0, wx.jsx)("div", {
                ref: Yx,
                children: (0, wx.jsx)(Gx.e, {
                  snapshot: px
                })
              }), (0, wx.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), xp && (0, wx.jsx)(Kx, {
            badge: xp,
            snapshot: px,
            context: gx,
            shownKey: (null === ux || void 0 === ux ? void 0 : ux.badgeKey) === xp.key ? ux.tierKey : null,
            onShowTier: xx => {
              rx({
                badgeKey: xp.key,
                tierKey: xx
              })
            },
            onClose: () => {
              Ex(!1)
            },
            nowMs: Lx
          }, xp.key)]
        })]
      })
    }
  },
  45043: (xx, px, gx) => {
    gx.d(px, {
      d: () => sx,
      h: () => kx,
      l: () => zx
    });
    var Zx = gx(74),
      Px = gx(1429),
      Ux = gx(1770),
      bx = gx(45030),
      Fx = gx(39722),
      fx = gx(1526);

    function zx(xx) {
      const [px, gx] = (0, Zx.useState)(null), [Px, Ux] = (0, Zx.useState)(null);
      return {
        claiming: px === xx,
        failed: Px === xx,
        send: px => {
          gx(xx), Ux(null), px().catch((px => {
            console.warn("Couldn't claim achievements", px), Ux(xx)
          })).finally((() => {
            gx((px => px === xx ? null : px))
          }))
        }
      }
    }

    function kx(xx) {
      let {
        badge: px,
        claims: gx,
        className: Zx,
        failedClassName: kx
      } = xx;
      const {
        t: sx,
        selectedLanguage: ax
      } = (0, Px.D)(), wx = zx(px.key), Nx = (0, bx.k)(px);
      return Nx ? Nx.here ? (0, fx.jsxs)(fx.Fragment, {
        children: [(0, fx.jsx)(Ux.p, {
          className: Zx,
          disabled: wx.claiming,
          onClick: () => {
            wx.send((() => gx.claim(Nx.keys)))
          },
          children: [sx("achievements:claim"), ...(0, Fx.G)(sx, ax.code, Nx.xp, Nx.rewards)].join(" \xb7 ")
        }), wx.failed && (0, fx.jsx)("span", {
          className: kx,
          children: sx("achievements:claimFailed")
        })]
      }) : (0, fx.jsx)(Ux.p, {
        className: Zx,
        disabled: !0,
        children: sx("achievements:claimIn", {
          game: (0, Fx.r)(sx, px.face.scope)
        })
      }) : null
    }

    function sx(xx) {
      let {
        snapshot: px,
        claims: gx,
        className: Zx,
        failedClassName: bx
      } = xx;
      const {
        t: Fx,
        selectedLanguage: kx
      } = (0, Px.D)(), sx = zx("all"), ax = px.claimable.length;
      return 0 === ax ? null : (0, fx.jsxs)(fx.Fragment, {
        children: [(0, fx.jsx)(Ux.p, {
          className: Zx,
          disabled: sx.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(ax)
          },
          onClick: () => {
            sx.send(gx.claimAll)
          },
          children: Fx("achievements:claimAll", {
            count: ax.toLocaleString(kx.code)
          })
        }), sx.failed && (0, fx.jsx)("span", {
          className: bx,
          children: Fx("achievements:claimFailed")
        })]
      })
    }
  },
  45076: (xx, px, gx) => {
    gx.d(px, {
      e: () => wx,
      h: () => sx
    });
    gx(45081);
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(39691),
      Fx = gx(45067),
      fx = gx(39722),
      zx = gx(45085),
      kx = gx(1526);

    function sx() {
      const {
        t: xx
      } = (0, Ux.D)();
      return (0, kx.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: xx("achievements:unverifiedHint"),
        children: xx("achievements:unverified")
      })
    }

    function ax(xx) {
      let {
        snapshot: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, Ux.D)(), bx = Zx.code, Fx = (0, zx.g)(px);
      return (0, kx.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, kx.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Fx.length ? gx("achievements:creatorGamesEmpty") : gx("achievements:creatorGamesNotice")
        }), Fx.map((xx => (0, kx.jsxs)("section", {
          className: Px()("AchievementCreatorGame", {
            Current: xx.current
          }),
          children: [(0, kx.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, kx.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: xx.name
            }), (0, kx.jsx)(sx, {}), (0, kx.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === xx.total ? gx("achievements:creatorUnlockedCount", {
                count: xx.unlocked.toLocaleString(bx)
              }) : gx("achievements:unlockedCount", {
                unlocked: xx.unlocked.toLocaleString(bx),
                total: xx.total.toLocaleString(bx)
              })
            })]
          }), xx.achievements.map((xx => (0, kx.jsx)(Nx, {
            view: xx
          }, xx.key)))]
        }, xx.scope)))]
      })
    }

    function wx(xx) {
      let {
        snapshot: px
      } = xx;
      const {
        t: gx
      } = (0, Ux.D)();
      return 0 === (0, zx.g)(px).length ? null : (0, kx.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, kx.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: gx("achievements:creatorGames")
        }), (0, kx.jsx)(ax, {
          snapshot: px
        })]
      })
    }

    function Nx(xx) {
      let {
        view: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, Ux.D)(), zx = null === px.unlockedAt;
      return (0, kx.jsxs)("div", {
        className: Px()("AchievementRow", {
          Locked: zx
        }),
        children: [(0, kx.jsx)(bx.e, {
          className: "AchievementRowIcon",
          scope: px.scope,
          id: px.id,
          locked: zx
        }), (0, kx.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, kx.jsx)("span", {
            className: "AchievementRowTitle",
            children: px.title
          }), (0, kx.jsx)("span", {
            className: "AchievementRowDescription",
            children: px.description
          }), (0, kx.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [px.progress && (0, kx.jsx)(Fx.b, {
              value: px.progress.value,
              target: px.progress.target
            }), null !== px.unlockedAt && (0, kx.jsx)("span", {
              children: gx("achievements:unlockedOn", {
                date: (0, fx.c)(Zx.code, px.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45094: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(39739),
      bx = gx(1429),
      Fx = gx(1693),
      fx = gx(39722),
      zx = gx(1526);

    function kx(xx) {
      let {
        level: px,
        totalXp: gx,
        wide: Zx = !1
      } = xx;
      const {
        t: kx,
        selectedLanguage: sx
      } = (0, bx.D)();
      if (!Ux.d) return null;
      const ax = sx.code,
        wx = (0, fx.O)(kx, ax, px);
      let Nx;
      return Zx ? Nx = wx : void 0 !== gx && (Nx = kx("achievements:xp", {
        xp: gx.toLocaleString(ax)
      })), (0, zx.jsxs)("div", {
        className: Px()("AchievementLevelChip", {
          Wide: Zx
        }),
        title: wx,
        children: [(0, zx.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Ux.h)(px.level)
          },
          children: [(0, zx.jsx)(Fx.b, {
            name: "trophy"
          }), kx("achievements:accountLevel", {
            level: px.level.toLocaleString(ax)
          })]
        }), (Zx || void 0 !== Nx) && (0, zx.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Zx && (0, zx.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, zx.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * px.xpIntoLevel / px.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Nx && (0, zx.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Nx
          })]
        })]
      })
    }
  },
  45105: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx
    });
    const Zx = 64;
    var Px = gx(1834),
      Ux = gx(1376),
      bx = gx(5706),
      Fx = gx(39735);
    async function fx(xx) {
      const px = await Ux.userContextManager.getCurrentUserContext(),
        gx = [];
      try {
        for (let Ux = 0; Ux < xx.length; Ux += Zx) {
          const Fx = {
              achKeys: xx.slice(Ux, Ux + Zx)
            },
            fx = await Px.e.makeSocialApiRequest("/social/claim-achievements", px, Fx, {
              retries: 0
            });
          if (gx.push(...fx.achClaimed), fx.achPass) {
            const {
              achPassSeasonId: xx,
              achPassXp: gx,
              achPassGainedXp: Zx
            } = fx.achPass;
            bx.e.noteClaimedXp(px, xx, gx, Zx)
          }
        }
      } finally {
        (0, Fx.g)()
      }
      return gx
    }
  },
  45061: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      d: () => kx
    });
    var Zx = gx(74),
      Px = gx(1834),
      Ux = gx(1376),
      bx = gx(39735);
    let Fx = 0;
    const fx = new Set;

    function zx(xx) {
      Fx = xx;
      for (const px of fx) px()
    }

    function kx() {
      const [xx, px] = (0, Zx.useState)(Fx > 0);
      return (0, Zx.useEffect)((() => {
        const xx = () => {
          px(Fx > 0)
        };
        return xx(), fx.add(xx), () => {
          fx.delete(xx)
        }
      }), []), xx
    }
    async function sx(xx) {
      zx(Fx + 1);
      try {
        const px = {
            achKeys: [...xx]
          },
          gx = await Px.e.makeSocialApiRequest("/social/set-achievement-showcase", await Ux.userContextManager.getCurrentUserContext(), px, {
            retries: 0
          });
        return (0, bx.g)(), gx.achShowcase
      } finally {
        zx(Fx - 1)
      }
    }
  },
  45085: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => Ux
    });
    var Zx = gx(39709);

    function Px(xx, px) {
      let gx = 0;
      for (const Ux in xx.unlocks) {
        var Px;
        (null === (Px = (0, Zx.j)(Ux)) || void 0 === Px ? void 0 : Px.scope) === px && gx++
      }
      return gx
    }

    function Ux(xx) {
      const {
        creatorSet: px
      } = xx, gx = [];
      if (px) {
        const {
          scope: Ux,
          name: bx
        } = px.game, Fx = px.achievements.map((px => {
          const gx = (0, Zx.f)(Ux, px.id),
            Px = Object.hasOwn(xx.unlocks, gx) ? xx.unlocks[gx] : null,
            bx = Object.hasOwn(xx.counters, gx) ? xx.counters[gx] : 0;
          return {
            key: gx,
            scope: Ux,
            id: px.id,
            title: px.title,
            description: px.description,
            unlockedAt: Px,
            progress: null === Px && void 0 !== px.target ? {
              value: Math.min(bx, px.target),
              target: px.target
            } : null
          }
        }));
        gx.push({
          scope: Ux,
          name: bx,
          current: !0,
          unlocked: Px(xx, Ux),
          total: Fx.length,
          achievements: [...Fx.filter((xx => null !== xx.unlockedAt)), ...Fx.filter((xx => null === xx.unlockedAt))]
        })
      }
      for (const Zx of xx.creatorGames) Zx.scope !== (null === px || void 0 === px ? void 0 : px.game.scope) && gx.push({
        scope: Zx.scope,
        name: Zx.name,
        current: !1,
        unlocked: Px(xx, Zx.scope),
        total: null,
        achievements: []
      });
      return gx
    }

    function bx(xx, px) {
      const gx = (0, Zx.j)(px);
      if (!gx || !(0, Zx.g)(gx.scope)) return null;
      const [Px] = Ux(xx), bx = null !== Px && void 0 !== Px && Px.current && Px.scope === gx.scope ? Px.achievements.find((xx => xx.key === px)) : void 0;
      return bx ? {
        ...bx,
        gameName: Px.name
      } : null
    }
  },
  45052: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      h: () => fx
    });
    var Zx = gx(74),
      Px = gx(1834),
      Ux = gx(1369);
    const bx = 6e4;
    let Fx = null;

    function fx() {
      const {
        userContext: xx,
        isUserContextUpdating: px
      } = (0, Ux.c)(), [gx, fx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (px) return;
        let gx = !0;
        return fx(null),
          function(xx, px) {
            var gx;
            if ((null === (gx = Fx) || void 0 === gx ? void 0 : gx.userContext) === xx && px - Fx.requestedAtMs < bx) return Fx.response;
            const Zx = Px.e.makeSocialApiRequest("/social/get-friends-achievements", xx, {}),
              Ux = {
                userContext: xx,
                response: Zx,
                requestedAtMs: px
              };
            return Fx = Ux, Zx.catch((() => {
              Fx === Ux && (Fx = null)
            })), Zx
          }(xx, Date.now()).then((xx => {
            gx && null !== xx.achHeld && fx(xx)
          })).catch((xx => {
            console.error("Failed to load friends' achievements", xx)
          })), () => {
            gx = !1
          }
      }), [px, xx]), gx
    }
    let zx = null;

    function kx(xx, px) {
      if (zx) return zx(px);
      const gx = {
        achKey: px
      };
      return Px.e.makeSocialApiRequest("/social/get-achievement-friends", xx, gx).then((xx => xx.achFriends))
    }
  },
  45097: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      g: () => kx,
      i: () => sx
    });
    var Zx = gx(74),
      Px = gx(39707),
      Ux = gx(45e3),
      bx = gx(45105),
      Fx = gx(45061),
      fx = gx(45035);
    const zx = {
        saveShowcase: Fx.c,
        claim: bx.e
      },
      kx = {
        achAll: !0
      };

    function sx(xx, px) {
      const [gx, bx] = (0, Zx.useState)(null), Fx = (0, Zx.useRef)(xx);
      (0, Zx.useEffect)((() => {
        Fx.current = xx
      }), [xx]);
      const zx = (0, Zx.useMemo)((() => {
        var px;
        if (null === xx || void 0 === xx || !xx.achView || !xx.achAll) return null;
        const Zx = (null === gx || void 0 === gx ? void 0 : gx.over) === xx ? gx : null,
          bx = null === (px = xx.achOwnClaimable) || void 0 === px ? void 0 : px.filter((xx => !(null !== Zx && void 0 !== Zx && Zx.claimed.includes(xx))));
        let Fx;
        if (bx && xx.achOwnAll) Fx = function(xx, px, gx) {
          var Zx;
          const Px = {
            ...px.achClaims
          };
          for (const Ux of Object.keys(px.achUnlocks)) Object.hasOwn(Px, Ux) || gx.includes(Ux) || (Px[Ux] = 0);
          return (0, Ux.c)({
            hasRecord: (null !== (Zx = xx.achView.achXp) && void 0 !== Zx ? Zx : 0) > 0 || Object.keys(px.achUnlocks).length > 0,
            releasedScopes: xx.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: px.achUnlocks,
            claims: Px,
            counters: px.achCounters,
            showcase: xx.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(xx, xx.achOwnAll, bx);
        else {
          const px = (0, fx.b)(xx.achView, xx.achAll, xx.achReleasedScopes);
          Fx = bx ? function(xx, px) {
            const gx = {
              ...xx.claims
            };
            for (const Px of px) delete gx[Px];
            const Zx = px.filter((xx => Px.f.isClaimableIn(xx, [])));
            return {
              ...xx,
              hasRecord: xx.xp > 0 || Object.keys(xx.unlocks).length > 0,
              claims: gx,
              unclaimed: px,
              claimable: Zx
            }
          }(px, bx) : px
        }
        return null !== Zx && void 0 !== Zx && Zx.showcase ? {
          ...Fx,
          showcase: Zx.showcase
        } : Fx
      }), [xx, gx]);
      if (!px) return {
        snapshot: zx,
        saveShowcase: null,
        claims: null
      };
      const kx = xx => {
          const px = Fx.current;
          px && bx((gx => xx((null === gx || void 0 === gx ? void 0 : gx.over) === px ? gx : {
            over: px,
            showcase: null,
            claimed: []
          })))
        },
        sx = async xx => {
          if (xx.length > 0) {
            const gx = await px.claim(xx);
            kx((xx => ({
              ...xx,
              claimed: [...xx.claimed, ...gx]
            })))
          }
        };
      return {
        snapshot: zx,
        saveShowcase: async xx => {
          const gx = await px.saveShowcase(xx);
          kx((xx => ({
            ...xx,
            showcase: gx
          })))
        },
        claims: {
          claim: sx,
          claimAll: () => {
            var xx;
            return sx(null !== (xx = null === zx || void 0 === zx ? void 0 : zx.claimable) && void 0 !== xx ? xx : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);