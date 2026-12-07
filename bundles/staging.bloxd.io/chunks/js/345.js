export const id = 345;
export const ids = [345];
export const modules = {
  45068: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => xL
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(39673),
      rb = Qb(1477),
      fb = Qb(1729),
      mb = Qb(6157),
      Ab = Qb(45074),
      Fb = Qb(39645),
      wb = Qb(39669),
      Xb = Qb(1569);

    function Gb(bb) {
      let {
        badge: Lb,
        rarities: Qb,
        picked: Yb,
        onPick: Vb,
        dragProps: Sb,
        endsIn: fb = null,
        caption: mb = null
      } = bb;
      const {
        t: Gb,
        selectedLanguage: Tb
      } = (0, rb.F)(), {
        face: kb
      } = Lb, ib = Lb.tiers.length > 1, ab = Qb.get(kb.key), lb = (0, Ab.g)(Lb), Nb = null !== lb, sb = [(0, wb.B)(Gb, kb), ...ab ? [(0, wb.s)(Gb, Tb.code, ab)] : [], ...Nb ? [Gb("achievements:toClaimTag")] : [], ...fb ? [(0, wb.p)(Gb, Tb.code, fb)] : [], ...null !== mb ? [mb] : []].join(" \xb7 ");
      return (0, Xb.jsxs)("button", {
        ...Sb,
        type: "button",
        className: Hb()("AchievementCabinetBadge", {
          Picked: Yb,
          ToClaim: Nb
        }),
        "aria-pressed": Yb,
        title: sb,
        onClick: bb => {
          Vb(bb.currentTarget)
        },
        children: [(0, Xb.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, Xb.jsx)(Fb.c, {
            scope: kb.scope,
            id: kb.id,
            locked: null === kb.unlockedAt,
            hidden: kb.hidden,
            lockBadge: !1
          }), lb && (0, Xb.jsx)("span", {
            className: Hb()("AchievementCabinetBadgeClaim", {
              Here: lb.here
            })
          }), fb && (0, Xb.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, wb.y)(Gb, Tb.code, fb)
          }), ib && (0, Xb.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Lb.tiers.map((bb => (0, Xb.jsx)("span", {
              className: Hb()("AchievementCabinetBadgeTier", {
                Earned: null !== bb.unlockedAt,
                ToClaim: bb.toClaim
              })
            }, bb.key)))
          })]
        }), null !== mb && (0, Xb.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: mb
        })]
      })
    }
    var Tb = Qb(1811),
      kb = Qb(1710),
      ib = Qb(45085),
      ab = Qb(45091),
      lb = Qb(717),
      Nb = Qb(134);
    const sb = 5;

    function xb(bb, Lb) {
      return null !== Lb && bb.achName.toLowerCase() === Lb.toLowerCase()
    }
    var zb = Qb(4755),
      Pb = Qb(4349),
      gb = Qb(1400),
      Jb = Qb(2033),
      eb = Qb(45094);

    function Kb(bb) {
      let {
        friends: Lb,
        achievementKey: Qb,
        companion: Vb
      } = bb;
      const {
        t: Sb,
        selectedLanguage: mb
      } = (0, rb.F)(), {
        userContext: Ab
      } = (0, gb.e)(), [Fb, wb] = (0, Yb.useState)(null), [Gb, Tb] = (0, Yb.useState)(null), kb = (0, Yb.useRef)(!0);
      (0, Yb.useEffect)((() => (kb.current = !0, () => {
        kb.current = !1
      })), []);
      const ib = function(bb, Lb, Qb) {
        const Yb = (0, Nb.b)(bb.achHeld, Lb);
        if (!Yb) return null;
        const Vb = Yb.achNamed.map((Lb => bb.achFriends[Lb]));
        null !== Yb.achWith && (Vb.push(bb.achFriends[Yb.achWith]), Vb.sort(((bb, Lb) => bb.achName.localeCompare(Lb.achName))));
        const Hb = bb => xb(bb, Qb),
          Sb = Vb.some(Hb),
          rb = Sb ? Yb.achCount - 1 : Yb.achCount;
        return 0 === rb ? null : {
          count: rb,
          named: Vb.filter((bb => !Hb(bb))).slice(0, sb),
          others: Sb
        }
      }(Lb, Qb, Vb);
      if (!ib) return null;
      const ab = (null === Fb || void 0 === Fb ? void 0 : Fb.key) === Qb ? function(bb, Lb) {
          return bb.filter((bb => !xb(bb, Lb)))
        }(Fb.friends, Vb) : null,
        lb = ab && ab.length > 0 ? ab : null,
        zb = null !== lb && void 0 !== lb ? lb : ib.named,
        Pb = lb ? 0 : ib.count - ib.named.length,
        Kb = lb ? lb.length : ib.count;
      return (0, Xb.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, Xb.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, Xb.jsx)(fb.b, {
            name: "user-group"
          }), pb(Sb, Kb.toLocaleString(mb.code), 1 === Kb, ib.others)]
        }), zb.length > 0 && (0, Xb.jsxs)("span", {
          className: Hb()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== lb
          }),
          children: [zb.map((bb => (0, Xb.jsx)(Mb, {
            friend: bb
          }, bb.achName))), Pb > 0 && (0, Xb.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Gb === Qb,
            onClick: () => {
              if (Gb === Qb) return;
              const bb = Qb;
              Tb(bb), (0, eb.d)(Ab, bb).then((Lb => {
                kb.current && Lb && Lb.length > 0 && wb({
                  key: bb,
                  friends: Lb
                })
              })).catch((bb => {
                console.error("Failed to load an achievement's friends", bb), kb.current && Jb.h.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                kb.current && Tb((Lb => Lb === bb ? null : Lb))
              }))
            },
            children: Sb("achievements:friendsMore", {
              count: Pb.toLocaleString(mb.code)
            })
          })]
        })]
      })
    }

    function pb(bb, Lb, Qb, Yb) {
      return Yb ? Qb ? bb("achievements:otherFriendsHaveOne") : bb("achievements:otherFriendsHaveMany", {
        count: Lb
      }) : Qb ? bb("achievements:friendsHaveOne") : bb("achievements:friendsHaveMany", {
        count: Lb
      })
    }

    function Mb(bb) {
      let {
        friend: Lb
      } = bb;
      const Qb = (0, Yb.useRef)(null);
      return (0, Yb.useEffect)((() => () => {
        Pb.b.release(Qb)
      }), []), (0, Xb.jsx)("button", {
        ref: Qb,
        type: "button",
        className: "AchievementFriendName",
        [Pb.c]: !0,
        onClick: () => {
          const bb = (0, zb.c)(Lb.achName);
          Pb.b.toggle(Qb, {
            playerSocialPreview: null !== bb && void 0 !== bb ? bb : ob(Lb),
            isFriend: !0,
            showLocation: void 0 !== bb,
            anchor: Qb.current
          })
        },
        children: Lb.achName
      })
    }

    function ob(bb) {
      return {
        isError: !1,
        name: bb.achName,
        urlId: bb.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: lb.d,
        location: {
          status: "offline"
        }
      }
    }
    var jb = Qb(45099),
      Ib = Qb(45107),
      Eb = Qb(45109),
      Ob = Qb(45114);

    function Bb(bb) {
      let {
        badge: Lb,
        snapshot: Qb,
        context: Vb,
        shownKey: Sb,
        onShowTier: Gb,
        onClose: kb,
        nowMs: lb
      } = bb;
      const {
        t: Nb,
        selectedLanguage: sb
      } = (0, rb.F)(), xb = (0, Ab.s)(Lb, Sb), zb = (0, Ab.n)(Lb, xb), Pb = null === xb.unlockedAt, gb = (0, wb.j)(Nb, xb), Jb = Pb ? xb : Lb.next, eb = null === Jb || null === Jb.countsIn || Jb.hidden ? null : (0, wb.g)(Nb, Jb.countsIn, Jb.scope, Jb.countsInMaxPerMinute), pb = Vb.rarities.get(xb.key), Mb = Pb || xb.toClaim ? (0, wb.M)(Nb, sb.code, xb.xp) : null, ob = (0, jb.j)(Nb, sb.code, xb, lb), Ib = (0, Yb.useRef)(null), Eb = (0, Yb.useRef)(null), {
        after: Bb
      } = (0, mb.i)(Ib, "y", xb.key), ub = (0, Yb.useRef)(!0);
      return (0, Yb.useEffect)((() => {
        var bb;
        null === Sb || ub.current || (null === (bb = Eb.current) || void 0 === bb || bb.focus());
        ub.current = !1
      }), [Sb]), (0, Xb.jsxs)("div", {
        ref: Ib,
        className: Hb()("AchievementCabinetDetail", (0, ab.h)(xb.difficulty), {
          MoreBelow: Bb
        }),
        children: [(0, Xb.jsx)(Tb.S, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Nb("notifications:close"),
          onClick: kb,
          children: (0, Xb.jsx)(fb.b, {
            name: "xmark"
          })
        }), (0, Xb.jsxs)("div", {
          ref: Eb,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, Xb.jsx)(Fb.c, {
            className: "AchievementCabinetDetailIcon",
            scope: xb.scope,
            id: xb.id,
            locked: Pb,
            hidden: xb.hidden
          }), (0, Xb.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, Xb.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, wb.B)(Nb, xb)
            }), (0, Xb.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, Xb.jsx)("span", {
                children: (0, wb.u)(Nb, xb.scope)
              }), xb.tier && (0, Xb.jsx)("span", {
                children: (0, wb.w)(Nb, xb.tier)
              }), (0, Xb.jsx)(ab.e, {
                difficulty: xb.difficulty
              }), null !== Mb && (0, Xb.jsx)("span", {
                children: Mb
              }), xb.toClaim && (0, Xb.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Nb("achievements:toClaimTag")
              }), null !== ob && (0, Xb.jsx)("span", {
                children: ob
              })]
            })]
          })]
        }), (gb || null !== eb) && (0, Xb.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [gb, null !== eb && (0, Xb.jsx)(Cb, {
            text: eb
          })]
        }), (0, Xb.jsx)(hb, {
          view: xb
        }), pb && (0, Xb.jsx)(Ob.c, {
          rarity: pb
        }), null !== xb.companion && (0, Xb.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, Xb.jsx)(fb.b, {
            name: "user-group"
          }), Nb("achievements:earnedWith", {
            name: xb.companion
          })]
        }), Vb.friends && (0, Xb.jsx)(Kb, {
          friends: Vb.friends,
          achievementKey: xb.key,
          companion: xb.companion
        }), (Vb.claims || Vb.saveShowcase) && (0, Xb.jsxs)("div", {
          className: Hb()("AchievementCabinetDetailActions", {
            Hidden: Pb
          }),
          children: [Vb.claims && (0, Xb.jsx)(ib.e, {
            badge: Lb,
            claims: Vb.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Lb.face.unlockedAt && Vb.saveShowcase && (0, Xb.jsx)(qb, {
            badge: Lb,
            snapshot: Qb,
            save: Vb.saveShowcase
          })]
        }), zb.length > 0 && (0, Xb.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: zb.map((bb => (0, Xb.jsx)("li", {
            children: (0, Xb.jsx)(tb, {
              view: bb,
              next: bb === Lb.next,
              onPick: () => {
                Gb(bb.key)
              }
            })
          }, bb.key)))
        })]
      })
    }

    function hb(bb) {
      let {
        view: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, rb.F)();
      return null !== Lb.unlockedAt ? (0, Xb.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Lb.undated ? Qb("achievements:earned") : Qb("achievements:unlockedOn", {
          date: (0, wb.d)(Yb.code, Lb.unlockedAt)
        })
      }) : Lb.hidden ? (0, Xb.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Qb("achievements:secretProgress")
      }) : Lb.progress && (0, Xb.jsx)(Eb.c, {
        value: Lb.progress.value,
        target: Lb.progress.target
      })
    }

    function tb(bb) {
      let {
        view: Lb,
        next: Qb,
        onPick: Yb
      } = bb;
      const {
        t: Vb,
        selectedLanguage: Sb
      } = (0, rb.F)(), fb = null === Lb.unlockedAt, mb = fb ? (0, wb.M)(Vb, Sb.code, Lb.xp) : Lb.undated ? Vb("achievements:earned") : (0, wb.d)(Sb.code, Lb.unlockedAt);
      return (0, Xb.jsxs)("button", {
        type: "button",
        className: Hb()("AchievementCabinetTier", (0, ab.h)(Lb.difficulty), {
          Locked: fb,
          Next: Qb
        }),
        onClick: Yb,
        children: [(0, Xb.jsx)(Fb.c, {
          scope: Lb.scope,
          id: Lb.id,
          locked: fb,
          hidden: Lb.hidden,
          lockBadge: !1
        }), (0, Xb.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, Xb.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, Xb.jsx)("span", {
              children: (0, wb.B)(Vb, Lb)
            }), (0, Xb.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, Xb.jsx)(ab.e, {
                difficulty: Lb.difficulty
              }), null !== mb && (0, Xb.jsxs)("span", {
                children: [mb, Lb.toClaim && (0, Xb.jsxs)(Xb.Fragment, {
                  children: [" \xb7 ", (0, Xb.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Vb("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, Xb.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, wb.j)(Vb, Lb)
          }), Qb && (0, Xb.jsx)(hb, {
            view: Lb
          })]
        })]
      })
    }

    function Cb(bb) {
      let {
        text: Lb
      } = bb;
      return (0, Xb.jsx)(kb.d, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, Xb.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Lb
        }),
        children: (0, Xb.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Lb,
          children: (0, Xb.jsx)(fb.b, {
            name: "circle-question"
          })
        })
      })
    }

    function qb(bb) {
      let {
        badge: Lb,
        snapshot: Qb,
        save: Vb
      } = bb;
      const {
        t: Hb
      } = (0, rb.F)(), [mb, Fb] = (0, Yb.useState)(!1), wb = (0, Ib.d)(), [Gb, ib] = (0, Yb.useState)(null), ab = bb => (0, Ab.d)(Lb, bb), lb = Qb.showcase.some(ab), Nb = !lb && Qb.showcase.length >= Sb.f;
      return (0, Xb.jsxs)(Xb.Fragment, {
        children: [(0, Xb.jsx)(kb.d, {
          tooltipInner: Hb("achievements:showcaseFull"),
          hideTooltip: !Nb,
          children: (0, Xb.jsxs)(Tb.ab, {
            className: "AchievementCabinetDetailAction",
            active: lb,
            disabled: Nb || mb || wb,
            onClick: () => {
              const bb = Lb.face.key;
              Fb(!0), ib(null), Vb(lb ? Qb.showcase.filter((bb => !ab(bb))) : [...Qb.showcase, bb]).catch((Lb => {
                console.warn("Couldn't save the achievement showcase", Lb), ib(bb)
              })).finally((() => {
                Fb(!1)
              }))
            },
            children: [(0, Xb.jsx)(fb.b, {
              name: "star"
            }), Hb(lb ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Gb === Lb.face.key && (0, Xb.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Hb("achievements:showcaseFailed")
        })]
      })
    }

    function ub(bb) {
      let {
        groups: Lb,
        rarities: Qb,
        picked: Yb,
        onPick: Vb,
        dragProps: Hb
      } = bb;
      const {
        t: Sb,
        selectedLanguage: fb
      } = (0, rb.F)();
      return (0, Xb.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, Xb.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, Xb.jsx)("span", {
            children: Sb("achievements:limitedTime")
          })
        }), Lb.map((bb => {
          var Lb;
          let {
            set: rb,
            badges: mb
          } = bb;
          return (0, Xb.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [rb && (0, Xb.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, wb.u)(Sb, rb.scope)
            }), (0, Xb.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: mb.map((bb => {
                const Lb = (0, jb.m)(bb.face.definition);
                return (0, Xb.jsx)(Gb, {
                  badge: bb,
                  rarities: Qb,
                  picked: bb === Yb,
                  onPick: Lb => {
                    Vb(bb.key, Lb)
                  },
                  dragProps: Hb(bb),
                  caption: null === Lb ? null : (0, wb.f)(fb.code, Lb)
                }, bb.key)
              }))
            })]
          }, null !== (Lb = null === rb || void 0 === rb ? void 0 : rb.scope) && void 0 !== Lb ? Lb : "")
        }))]
      })
    }
    var cb = Qb(45116),
      yb = Qb(45078),
      Wb = Qb(45126);

    function Db(bb) {
      let {
        snapshot: Lb,
        sets: Qb,
        onPick: Vb,
        onCreatorGames: Sb
      } = bb;
      const {
        t: fb
      } = (0, rb.F)(), Ab = (0, Wb.g)(Lb), Fb = (0, Yb.useRef)(null), Gb = `${Qb.map((bb=>bb.scope)).join()}/${Ab.length>0}`, {
        before: Tb,
        after: kb
      } = (0, mb.i)(Fb, "x", Gb), ib = (bb, Lb) => {
        const Qb = Fb.current,
          Yb = bb * Qb.clientWidth * .75,
          Vb = (0, mb.e)(Qb, "x", Qb.scrollLeft + Yb),
          Hb = bb < 0 ? Qb.firstElementChild : Qb.lastElementChild;
        (bb < 0 ? !Vb.before : !Vb.after) && Hb instanceof HTMLElement && document.activeElement === Lb && Lb.matches(":focus-visible") && Hb.focus({
          preventScroll: !0
        }), Qb.scrollBy({
          left: Yb,
          behavior: "smooth"
        })
      };
      return (0, Xb.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Tb && (0, Xb.jsx)(Ub, {
          direction: -1,
          onClick: ib
        }), (0, Xb.jsxs)("div", {
          ref: Fb,
          className: Hb()("AchievementSetPicker", {
            FadeBefore: Tb,
            FadeAfter: kb
          }),
          children: [Qb.map((bb => {
            const Qb = (0, yb.r)(Lb, bb);
            return (0, Xb.jsx)(Zb, {
              name: (0, wb.u)(fb, bb.scope),
              count: fb("achievements:unlockedCount", {
                unlocked: Qb.unlocked,
                total: Qb.total
              }),
              toClaim: Qb.toClaim,
              mastered: Qb.mastered,
              onClick: () => {
                Vb(bb.scope)
              }
            }, bb.scope)
          })), Ab.length > 0 && (0, Xb.jsx)(Zb, {
            name: fb("achievements:creatorGames"),
            count: fb("achievements:creatorUnlockedCount", {
              count: Ab.reduce(((bb, Lb) => bb + Lb.unlocked), 0)
            }),
            mastered: !1,
            onClick: Sb
          })]
        }), kb && (0, Xb.jsx)(Ub, {
          direction: 1,
          onClick: ib
        })]
      })
    }

    function Ub(bb) {
      let {
        direction: Lb,
        onClick: Qb
      } = bb;
      const {
        t: Yb
      } = (0, rb.F)();
      return (0, Xb.jsx)("button", {
        type: "button",
        className: Hb()("AchievementSetPickerArrow", Lb < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Yb(Lb < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: bb => {
          Qb(Lb, bb.currentTarget)
        },
        children: (0, Xb.jsx)(fb.b, {
          name: Lb < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function Zb(bb) {
      let {
        name: Lb,
        count: Qb,
        toClaim: Yb = 0,
        mastered: Vb,
        onClick: Sb
      } = bb;
      const {
        t: fb,
        selectedLanguage: mb
      } = (0, rb.F)(), Ab = fb("achievements:toClaim", {
        count: Yb.toLocaleString(mb.code)
      });
      return (0, Xb.jsxs)("div", {
        ...(0, Tb.lb)({
          focusOnClick: !1
        }),
        className: Hb()("AchievementSetPickerChip", {
          Mastered: Vb
        }),
        onClick: Sb,
        children: [(0, Xb.jsx)("span", {
          className: "AchievementSetPickerName",
          children: Lb
        }), (0, Xb.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: Qb
        }), Yb > 0 && (0, Xb.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: Ab,
          "aria-label": Ab,
          children: Yb.toLocaleString(mb.code)
        })]
      })
    }

    function nb(bb, Lb, Qb) {
      const Yb = [...bb];
      return Qb < Yb.length ? [Yb[Lb], Yb[Qb]] = [Yb[Qb], Yb[Lb]] : Yb.push(...Yb.splice(Lb, 1)), Yb
    }

    function vb(bb, Lb, Qb) {
      let Yb;
      if ("shelf" === Lb.from) {
        if (null === Lb.badge.face.unlockedAt || "off" === Qb) return null;
        Yb = function(bb, Lb, Qb) {
          const Yb = bb.findIndex((bb => (0, Ab.d)(Lb, bb))),
            Vb = [...bb];
          return -1 !== Yb ? (Vb[Yb] = Lb.face.key, nb(Vb, Yb, Qb)) : (Qb < Vb.length ? Vb[Qb] = Lb.face.key : Vb.push(Lb.face.key), Vb)
        }(bb, Lb.badge, Qb)
      } else {
        if (Lb.index < 0 || Lb.index >= bb.length) return null;
        const {
          index: Vb
        } = Lb;
        Yb = "off" === Qb ? bb.filter(((bb, Lb) => Lb !== Vb)) : nb(bb, Vb, Qb)
      }
      return Yb.length === bb.length && Yb.every(((Lb, Qb) => Lb === bb[Qb])) || Yb.length > Sb.f ? null : Yb
    }
    const Rb = 400,
      db = 8,
      bL = 24,
      LL = 48,
      QL = .84,
      YL = 50,
      VL = "data-achievement-drop",
      HL = {
        phase: "idle"
      },
      SL = {
        type: "none"
      };

    function rL(bb, Lb) {
      return {
        state: bb,
        effect: Lb
      }
    }

    function fL(bb) {
      return rL(HL, "dragging" === bb.phase ? {
        type: "cancel"
      } : "pending" === bb.phase ? {
        type: "release"
      } : SL)
    }

    function mL(bb, Lb, Qb) {
      return Math.hypot(Lb - bb.startX, Qb - bb.startY) > db
    }

    function AL(bb) {
      return String(bb)
    }
    var FL = Qb(11067);
    const wL = 600,
      XL = 150;

    function GL(bb, Lb) {
      var Qb, Yb, Vb;
      return "off" === (Vb = null === (Qb = document.elementFromPoint(bb, Lb)) || void 0 === Qb || null === (Yb = Qb.closest(`[${VL}]`)) || void 0 === Yb ? void 0 : Yb.getAttribute(VL)) || "row" === Vb ? Vb : null !== Vb && void 0 !== Vb && /^\d+$/.test(Vb) ? Number(Vb) : null
    }

    function TL(bb) {
      const Lb = new AbortController;
      window.addEventListener("click", (Qb => {
        Qb.target instanceof Node && bb.contains(Qb.target) && (Qb.preventDefault(), Qb.stopPropagation()), Lb.abort()
      }), {
        capture: !0,
        signal: Lb.signal
      }), setTimeout((() => {
        Lb.abort()
      }), wL)
    }

    function kL(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      let rb, fb = HL,
        mb = 0,
        Ab = 0,
        Fb = null,
        wb = {
          x: bb.clientX,
          y: bb.clientY
        },
        Xb = !1,
        Gb = !1;
      const Tb = new AbortController,
        kb = bb.target instanceof Node && bb.target !== Lb ? bb.target : null;
      null === kb || void 0 === kb || kb.addEventListener("touchmove", Vb, {
        passive: !1,
        signal: Tb.signal
      });
      const ib = () => {
          if (null === Fb) return null;
          const bb = (Lb = wb.x, Qb = wb.y, Yb = Fb.height, {
            x: Lb,
            y: Qb - bL - Yb / 2
          });
          var Lb, Qb, Yb;
          Fb.moveTo(bb.x, bb.y);
          const Vb = GL(bb.x, bb.y);
          return Gb = "number" === typeof Vb || "row" === Vb, "row" === Vb ? null : Vb
        },
        ab = (bb, Lb) => {
          wb = {
            x: bb,
            y: Lb
          }, Hb().over(Qb, ib())
        },
        lb = bb => {
          const Lb = bb - Ab;
          if (Ab = bb, mb = requestAnimationFrame(lb), null === Yb || !Xb || Gb) return;
          const Qb = Yb.getBoundingClientRect(),
            Vb = Yb.scrollTop;
          Yb.scrollTop += function(bb, Lb, Qb, Yb) {
            const Vb = Math.min(LL, (Qb - Lb) / 3);
            if (Vb <= 0) return 0;
            const Hb = bb < Lb + Vb ? -(Lb + Vb - bb) : bb > Qb - Vb ? bb - (Qb - Vb) : 0;
            if (0 === Hb) return 0;
            const Sb = Math.ceil(QL * Math.min(Yb, YL) * Math.min(1, Math.abs(Hb) / Vb));
            return Math.sign(Hb) * Sb
          }(wb.y, Qb.top, Qb.bottom, Lb), Yb.scrollTop !== Vb && ab(wb.x, wb.y)
        },
        Nb = bb => {
          var Qb;
          clearTimeout(rb), cancelAnimationFrame(mb), Tb.abort(), null === (Qb = Fb) || void 0 === Qb || Qb.remove(), Fb = null, bb && TL(Lb), Sb()
        },
        sb = bb => {
          switch (bb.type) {
            case "none":
              return;
            case "wait":
              return void(rb = setTimeout((() => {
                xb({
                  type: "hold"
                })
              }), Rb));
            case "release":
              return void Nb(!1);
            case "pickUp":
              return FL.e.play("badgePickedUp"), Fb = function(bb) {
                var Lb, Qb;
                const Yb = null !== (Lb = bb.querySelector(".AchievementIcon")) && void 0 !== Lb ? Lb : bb,
                  Vb = document.createElement("div");
                Vb.className = "AchievementShowcaseTouchDragBadge", Vb.style.fontSize = getComputedStyle(bb).fontSize, Vb.append(Yb.cloneNode(!0)), (null !== (Qb = bb.closest(".AchievementCabinetView")) && void 0 !== Qb ? Qb : document.body).append(Vb);
                const Hb = Vb.getBoundingClientRect();
                return {
                  height: Hb.height,
                  moveTo: (bb, Lb) => {
                    Vb.style.transform = `translate(${bb-Hb.left-Hb.width/2}px, ${Lb-Hb.top-Hb.height/2}px)`
                  },
                  remove: () => {
                    Vb.remove()
                  }
                }
              }(Lb), Hb().pickUp(Qb), ab(bb.x, bb.y), void(mb = requestAnimationFrame((bb => {
                Ab = bb, lb(bb)
              })));
            case "drag":
              return Xb = bb.moved, void ab(bb.x, bb.y);
            case "drop": {
              wb = {
                x: bb.x,
                y: bb.y
              };
              const Lb = ib();
              return Nb(!0), void Hb().drop(Qb, Lb)
            }
            case "cancel":
              return Nb(!0), void Hb().cancel();
            case "tap":
              return Nb(!1), Hb().cancel(), Lb.click(), void TL(Lb)
          }
        },
        xb = bb => {
          const Lb = function(bb, Lb) {
            switch (Lb.type) {
              case "press": {
                if ("idle" !== bb.phase) return rL(bb, SL);
                const {
                  pointerId: Qb,
                  x: Yb,
                  y: Vb
                } = Lb;
                return rL({
                  phase: "pending",
                  pointerId: Qb,
                  startX: Yb,
                  startY: Vb,
                  x: Yb,
                  y: Vb
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === bb.phase || Lb.pointerId === bb.pointerId ? rL(bb, SL) : fL(bb);
              case "move": {
                if ("idle" === bb.phase || Lb.pointerId !== bb.pointerId) return rL(bb, SL);
                const {
                  x: Qb,
                  y: Yb
                } = Lb;
                if ("pending" === bb.phase) return mL(bb, Qb, Yb) ? fL(bb) : rL({
                  ...bb,
                  x: Qb,
                  y: Yb
                }, SL);
                const Vb = bb.moved || mL(bb, Qb, Yb);
                return rL({
                  ...bb,
                  moved: Vb
                }, {
                  type: "drag",
                  x: Qb,
                  y: Yb,
                  moved: Vb
                })
              }
              case "hold":
                return "pending" !== bb.phase ? rL(bb, SL) : rL({
                  phase: "dragging",
                  pointerId: bb.pointerId,
                  startX: bb.startX,
                  startY: bb.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: bb.x,
                  y: bb.y
                });
              case "up":
                return "idle" === bb.phase || Lb.pointerId !== bb.pointerId ? rL(bb, SL) : "pending" === bb.phase ? rL(HL, {
                  type: "release"
                }) : rL(HL, bb.moved || mL(bb, Lb.x, Lb.y) ? {
                  type: "drop",
                  x: Lb.x,
                  y: Lb.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === bb.phase || void 0 !== Lb.pointerId && Lb.pointerId !== bb.pointerId ? rL(bb, SL) : fL(bb)
            }
          }(fb, bb);
          fb = Lb.state, sb(Lb.effect)
        },
        {
          signal: zb
        } = Tb;
      return window.addEventListener("pointerdown", (bb => {
        xb({
          type: "pointerDown",
          pointerId: bb.pointerId
        })
      }), {
        capture: !0,
        signal: zb
      }), window.addEventListener("pointermove", (bb => {
        xb({
          type: "move",
          pointerId: bb.pointerId,
          x: bb.clientX,
          y: bb.clientY
        })
      }), {
        signal: zb
      }), window.addEventListener("pointerup", (bb => {
        xb({
          type: "up",
          pointerId: bb.pointerId,
          x: bb.clientX,
          y: bb.clientY
        })
      }), {
        signal: zb
      }), window.addEventListener("pointercancel", (bb => {
        xb({
          type: "cancel",
          pointerId: bb.pointerId
        })
      }), {
        signal: zb
      }), window.addEventListener("contextmenu", (bb => {
        bb.preventDefault()
      }), {
        capture: !0,
        signal: zb
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && xb({
          type: "cancel"
        })
      }), {
        signal: zb
      }), window.addEventListener("blur", (() => {
        xb({
          type: "cancel"
        })
      }), {
        signal: zb
      }), xb({
        type: "press",
        pointerId: bb.pointerId,
        x: bb.clientX,
        y: bb.clientY
      }), {
        dispatch: xb,
        dragging: () => "dragging" === fb.phase
      }
    }

    function iL(bb, Lb, Qb) {
      const [Vb, Hb] = (0, Yb.useState)(null), [Sb, rb] = (0, Yb.useState)(null), [fb, mb] = (0, Yb.useState)((() => window.matchMedia("(pointer: fine)").matches)), Ab = (0, Yb.useRef)(void 0), Fb = () => {
        clearTimeout(Ab.current), Hb(null), rb(null)
      }, wb = function(bb, Lb) {
        const Qb = (0, Yb.useRef)(Lb);
        Qb.current = Lb;
        const Vb = (0, Yb.useRef)(null),
          Hb = (0, Yb.useCallback)((() => {
            var bb;
            null === (bb = Vb.current) || void 0 === bb || bb.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Yb.useEffect)((() => Hb), [Hb]);
        const Sb = (0, Yb.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Yb.useEffect)((() => {
          const Lb = bb.current;
          if (null === Lb) return;
          const Qb = new AbortController,
            {
              signal: Yb
            } = Qb;
          return Lb.addEventListener("scroll", (() => {
            Sb.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Yb
          }), Lb.addEventListener("pointercancel", (() => {
            Sb.current.swiped = !0
          }), {
            signal: Yb
          }), window.addEventListener("pointerup", (() => {
            Sb.current.swiped = !1
          }), {
            signal: Yb
          }), () => {
            Qb.abort()
          }
        }), [bb]);
        const rb = (0, Yb.useCallback)((bb => {
            var Lb;
            null !== (Lb = Vb.current) && void 0 !== Lb && Lb.dragging() && bb.cancelable && bb.preventDefault()
          }), []),
          fb = (0, Yb.useCallback)((bb => {
            null === bb || void 0 === bb || bb.addEventListener("touchmove", rb, {
              passive: !1
            })
          }), [rb]);
        return {
          press: (Lb, Yb, Hb) => {
            if (!Lb.isPrimary || null !== Vb.current) return;
            if (Sb.current.swiped && performance.now() - Sb.current.lastScrollAt < XL) return;
            const fb = kL(Lb, Yb, Hb, bb.current, rb, (() => Qb.current), (() => {
              Vb.current === fb && (Vb.current = null)
            }));
            Vb.current = fb
          },
          cancel: Hb,
          scrollBlocker: fb
        }
      }(Qb, {
        pickUp: Hb,
        over: (Lb, Qb) => {
          rb(null !== Qb && null !== vb(bb, Lb, Qb) ? Qb : null)
        },
        drop: (Qb, Yb) => {
          const Vb = null === Yb ? null : vb(bb, Qb, Yb);
          Fb(), null !== Vb && (null === Lb || void 0 === Lb || Lb(Vb))
        },
        cancel: Fb
      }), Xb = bb.join("\n"), {
        cancel: Gb
      } = wb;
      (0, Yb.useEffect)((() => {
        Gb(), clearTimeout(Ab.current), Hb(null), rb(null)
      }), [Xb, Gb]);
      const Tb = Lb => null === Vb ? null : vb(bb, Vb, Lb),
        kb = bb => ({
          [VL]: AL(bb),
          onDragOver: Lb => {
            Lb.stopPropagation(), null !== Tb(bb) ? (Lb.preventDefault(), Lb.dataTransfer.dropEffect = "move", rb(bb)) : rb(null)
          },
          onDragLeave: Lb => {
            (function(bb) {
              const {
                relatedTarget: Lb,
                currentTarget: Qb,
                clientX: Yb,
                clientY: Vb
              } = bb;
              if (Lb instanceof Node) return !Qb.contains(Lb);
              const Hb = Qb.getBoundingClientRect();
              return Yb < Hb.left || Yb >= Hb.right || Vb < Hb.top || Vb >= Hb.bottom
            })(Lb) && rb((Lb => Lb === bb ? null : Lb))
          },
          onDrop: Qb => {
            Qb.preventDefault(), Qb.stopPropagation();
            const Yb = Tb(bb);
            Fb(), null !== Yb && (null === Lb || void 0 === Lb || Lb(Yb))
          }
        }),
        ib = bb => ({
          ref: wb.scrollBlocker,
          draggable: fb,
          onPointerDown: Lb => {
            mb("mouse" === Lb.pointerType), "mouse" !== Lb.pointerType && wb.press(Lb.nativeEvent, Lb.currentTarget, bb)
          },
          onDragStart: Lb => {
            ! function(bb) {
              bb.dataTransfer.effectAllowed = "move", bb.dataTransfer.setData("text/plain", "")
            }(Lb), clearTimeout(Ab.current), Ab.current = setTimeout((() => {
              Hb(bb)
            }))
          },
          onDragEnd: Fb
        });
      return {
        shelfBadge: bb => null !== Lb && null !== bb.face.unlockedAt ? ib({
          from: "shelf",
          badge: bb
        }) : void 0,
        slot: (bb, Qb) => ({
          props: null === Lb ? {} : {
            ...Qb ? ib({
              from: "showcase",
              index: bb
            }) : {},
            ...kb(bb)
          },
          dragged: "showcase" === (null === Vb || void 0 === Vb ? void 0 : Vb.from) && Vb.index === bb,
          target: null !== Tb(bb),
          over: Sb === bb
        }),
        row: () => null === Lb ? {} : {
          [VL]: AL("row"),
          onDragOver: bb => {
            bb.stopPropagation(), rb(null)
          },
          onDrop: bb => {
            bb.stopPropagation()
          }
        },
        off: () => null === Lb ? {} : kb("off")
      }
    }
    const aL = "(max-width: 600px)",
      lL = .6,
      NL = 120;

    function sL(bb, Lb) {
      return Lb.offsetHeight + (parseFloat(getComputedStyle(bb).rowGap) || 0)
    }

    function xL(bb) {
      let {
        snapshot: Lb,
        context: Qb,
        openOnKey: Vb = null
      } = bb;
      const {
        t: Tb,
        selectedLanguage: kb
      } = (0, rb.F)(), [ib, ab] = (0, Yb.useState)(null), lb = (0, Yb.useRef)(new Map), Nb = (0, Yb.useRef)(null), sb = (0, Yb.useRef)(null), xb = (0, Yb.useRef)(null), zb = (0, Yb.useRef)(null), Pb = (0, Yb.useRef)(null), gb = (0, jb.p)(Lb.shown.sets), Jb = (0, Yb.useMemo)((() => (0, Ab.h)(Lb, gb)), [Lb, gb]), eb = Jb.map((bb => bb.scope)).join(), Kb = void 0 === Lb.otherPlayer || null !== Qb.saveShowcase, pb = function(bb, Lb) {
        const [Qb, Vb] = (0, Yb.useState)(null), Hb = Lb && !1 !== Qb, {
          cabinet: Sb,
          column: rb,
          showcase: fb,
          shelves: mb
        } = bb;
        (0, Yb.useLayoutEffect)((() => {
          const bb = Sb.current,
            Lb = rb.current,
            Qb = fb.current;
          if (null === bb || null === Lb || null === Qb) return;
          const Yb = () => {
            const Yb = window.matchMedia(aL).matches ? bb.clientHeight * lL : 0;
            Vb(Lb.clientHeight - Yb - sL(Lb, Qb) >= NL)
          };
          Yb();
          const Hb = new ResizeObserver(Yb);
          return Hb.observe(Lb), Hb.observe(Qb), () => {
            Hb.disconnect()
          }
        }), [Sb, rb, fb, Hb]);
        const Ab = (0, Yb.useRef)(null);
        return (0, Yb.useLayoutEffect)((() => {
          if (null === Qb) return;
          const bb = Ab.current;
          if (Ab.current = Hb, !1 !== bb || !Hb) return;
          const Lb = rb.current,
            Yb = fb.current,
            Vb = mb.current,
            Sb = null === Vb || void 0 === Vb ? void 0 : Vb.querySelector(".AchievementCabinetBadge.Picked");
          if (Lb && Yb && Vb && Sb) {
            const bb = Sb.getBoundingClientRect(),
              Qb = Vb.getBoundingClientRect().top - bb.top;
            Qb > 0 && Qb < sL(Lb, Yb) + bb.height && (Vb.scrollTop -= Qb)
          }
        }), [rb, fb, mb, Hb, Qb]), Hb
      }({
        cabinet: Pb,
        column: xb,
        showcase: zb,
        shelves: sb
      }, Kb && Lb.showcase.length > 0), Mb = (0, Yb.useMemo)((() => (0, jb.i)(Lb, gb)), [Lb, gb]), {
        after: ob
      } = (0, mb.i)(sb, "y", `${eb}|${pb}|${Mb.length>0}`), {
        saveShowcase: Eb
      } = Qb, Ob = (0, Ib.d)(), hb = iL(Lb.showcase, Eb && !Ob ? bb => {
        Eb(bb).catch((bb => {
          console.warn("Couldn't save the achievement showcase", bb)
        }))
      } : null, sb), tb = (0, Yb.useMemo)((() => Jb.map((bb => ({
        set: bb,
        badges: (0, Ab.r)(Lb, bb, gb),
        mastered: (0, yb.r)(Lb, bb, gb).mastered,
        retiresAtMs: (0, jb.o)(bb)
      })))), [Lb, Jb, gb]), Cb = (0, Yb.useMemo)((() => [...tb, ...Mb].flatMap((bb => bb.badges))), [tb, Mb]), [qb] = (0, Yb.useState)((() => null !== Vb && (0, Ab.f)(Cb, Vb) ? Vb : null)), [Wb, Ub] = (0, Yb.useState)((() => {
        const bb = null === qb ? null : (0, Ab.f)(Cb, qb);
        return null === qb || null === bb || bb.face.key === qb ? null : {
          badgeKey: bb.key,
          tierKey: qb
        }
      })), [Zb, nb] = (0, Yb.useState)(null !== qb), [vb, Rb] = (0, Yb.useState)((() => ({
        withRecord: Lb.hasRecord,
        key: null !== qb && void 0 !== qb ? qb : (0, Ab.m)(Lb, tb[0].badges)
      })));
      !vb.withRecord && Lb.hasRecord && Rb({
        withRecord: !0,
        key: null !== qb && void 0 !== qb ? qb : (0, Ab.m)(Lb, tb[0].badges)
      }), (0, Yb.useEffect)((() => {
        if (null === qb) return;
        const bb = requestAnimationFrame((() => {
          var bb;
          const Lb = null === (bb = sb.current) || void 0 === bb ? void 0 : bb.querySelector(".AchievementCabinetBadge.Picked");
          null === Lb || void 0 === Lb || Lb.scrollIntoView({
            block: window.matchMedia(aL).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(bb)
        }
      }), []);
      const db = null !== ib && void 0 !== ib ? ib : vb.key,
        bL = null === db ? null : (0, Ab.f)(Cb, db),
        LL = (bb, Lb) => {
          ab(bb), Ub(null), nb(!0), null !== Lb && window.matchMedia(aL).matches && requestAnimationFrame((() => {
            Lb.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        QL = Kb && (0, Xb.jsxs)("div", {
          ...hb.row(),
          ref: zb,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Sb.f
          }, ((bb, Qb) => {
            const Yb = Qb < Lb.showcase.length ? (0, yb.g)(Lb, Lb.showcase[Qb]) : null,
              Vb = hb.slot(Qb, null !== Yb),
              Sb = {
                ...Vb.props,
                className: Hb()("AchievementCabinetShowcaseSlot", {
                  Dragged: Vb.dragged,
                  DropTarget: Vb.target,
                  DropOver: Vb.over
                })
              };
            return Yb ? (0, Xb.jsx)("button", {
              ...Sb,
              type: "button",
              onClick: bb => {
                LL(Yb.key, pb ? null : bb.currentTarget)
              },
              children: (0, Xb.jsx)(Fb.c, {
                scope: Yb.scope,
                id: Yb.id,
                locked: !1
              })
            }, Qb) : (0, Xb.jsx)("span", {
              ...Sb
            }, Qb)
          })), (0, Xb.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Tb("achievements:showcaseLabel")
          })]
        });
      return (0, Xb.jsxs)("div", {
        ref: Pb,
        className: Hb()("AchievementCabinetView", {
          SheetOpen: Zb && null !== bL
        }),
        children: [(0, Xb.jsx)(Db, {
          snapshot: Lb,
          sets: Jb,
          onPick: bb => {
            var Lb, Qb, Yb;
            const Vb = tb.find((Lb => Lb.set.scope === bb)).badges,
              Hb = null !== (Lb = (0, Ab.k)(Vb)) && void 0 !== Lb ? Lb : null === (Qb = Vb[0]) || void 0 === Qb ? void 0 : Qb.key;
            Hb && (ab(Hb), Ub(null)), nb(!1), null === (Yb = lb.current.get(bb)) || void 0 === Yb || Yb.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var bb;
            nb(!1), null === (bb = Nb.current) || void 0 === bb || bb.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, Xb.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, Xb.jsxs)("div", {
            ...hb.off(),
            ref: xb,
            className: "AchievementCabinetShelvesColumn",
            children: [pb && QL, (0, Xb.jsxs)("div", {
              ref: sb,
              className: Hb()("AchievementCabinetShelves", {
                MoreBelow: ob
              }),
              children: [!pb && QL, tb.map((bb => {
                let {
                  set: Yb,
                  badges: Vb,
                  mastered: Hb,
                  retiresAtMs: Sb
                } = bb;
                const rb = (0, yb.n)(Lb, Yb.scope),
                  mb = null === Sb || Hb ? null : (0, jb.d)(Sb, gb);
                return (0, Xb.jsxs)("section", {
                  ref: bb => {
                    bb ? lb.current.set(Yb.scope, bb) : lb.current.delete(Yb.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, Xb.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [Hb && (0, Xb.jsx)(fb.b, {
                      name: "crown"
                    }), (0, Xb.jsx)("span", {
                      children: (0, wb.u)(Tb, Yb.scope)
                    }), rb > 0 && (0, Xb.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === rb ? Tb("achievements:secretsEarnedOne") : Tb("achievements:secretsEarnedMany", {
                        count: rb.toLocaleString(kb.code)
                      })
                    }), mb && (0, Xb.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, wb.p)(Tb, kb.code, mb)
                    })]
                  }), (0, Xb.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: Vb.map((bb => {
                      const Lb = (0, jb.h)(bb, gb);
                      return (0, Xb.jsx)(Gb, {
                        badge: bb,
                        rarities: Qb.rarities,
                        picked: bb === bL,
                        onPick: Lb => {
                          LL(bb.key, Lb)
                        },
                        dragProps: hb.shelfBadge(bb),
                        endsIn: null === Lb || Lb === Sb ? null : (0, jb.d)(Lb, gb)
                      }, bb.key)
                    }))
                  })]
                }, Yb.scope)
              })), Mb.length > 0 && (0, Xb.jsx)(ub, {
                groups: Mb,
                rarities: Qb.rarities,
                picked: bL,
                onPick: LL,
                dragProps: hb.shelfBadge
              }), (0, Xb.jsx)("div", {
                ref: Nb,
                children: (0, Xb.jsx)(cb.e, {
                  snapshot: Lb
                })
              }), (0, Xb.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), bL && (0, Xb.jsx)(Bb, {
            badge: bL,
            snapshot: Lb,
            context: Qb,
            shownKey: (null === Wb || void 0 === Wb ? void 0 : Wb.badgeKey) === bL.key ? Wb.tierKey : null,
            onShowTier: bb => {
              Ub({
                badgeKey: bL.key,
                tierKey: bb
              })
            },
            onClose: () => {
              nb(!1)
            },
            nowMs: gb
          }, bL.key)]
        })]
      })
    }
  },
  45085: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb,
      e: () => Ab,
      i: () => mb
    });
    var Yb = Qb(73),
      Vb = Qb(1477),
      Hb = Qb(1811),
      Sb = Qb(45074),
      rb = Qb(39669),
      fb = Qb(1569);

    function mb(bb) {
      const [Lb, Qb] = (0, Yb.useState)(null), [Vb, Hb] = (0, Yb.useState)(null);
      return {
        claiming: Lb === bb,
        failed: Vb === bb,
        send: Lb => {
          Qb(bb), Hb(null), Lb().catch((Lb => {
            console.warn("Couldn't claim achievements", Lb), Hb(bb)
          })).finally((() => {
            Qb((Lb => Lb === bb ? null : Lb))
          }))
        }
      }
    }

    function Ab(bb) {
      let {
        badge: Lb,
        claims: Qb,
        className: Yb,
        failedClassName: Ab
      } = bb;
      const {
        t: Fb,
        selectedLanguage: wb
      } = (0, Vb.F)(), Xb = mb(Lb.key), Gb = (0, Sb.g)(Lb);
      return Gb ? Gb.here ? (0, fb.jsxs)(fb.Fragment, {
        children: [(0, fb.jsx)(Hb.m, {
          className: Yb,
          disabled: Xb.claiming,
          onClick: () => {
            Xb.send((() => Qb.claim(Gb.keys)))
          },
          children: [Fb("achievements:claim"), ...(0, rb.H)(Fb, wb.code, Gb.xp, Gb.rewards)].join(" \xb7 ")
        }), Xb.failed && (0, fb.jsx)("span", {
          className: Ab,
          children: Fb("achievements:claimFailed")
        })]
      }) : (0, fb.jsx)(Hb.m, {
        className: Yb,
        disabled: !0,
        children: Fb("achievements:claimIn", {
          game: (0, rb.u)(Fb, Lb.face.scope)
        })
      }) : null
    }

    function Fb(bb) {
      let {
        snapshot: Lb,
        claims: Qb,
        className: Yb,
        failedClassName: Sb
      } = bb;
      const {
        t: rb,
        selectedLanguage: Ab
      } = (0, Vb.F)(), Fb = mb("all"), wb = Lb.claimable.length;
      return 0 === wb ? null : (0, fb.jsxs)(fb.Fragment, {
        children: [(0, fb.jsx)(Hb.m, {
          className: Yb,
          disabled: Fb.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(wb)
          },
          onClick: () => {
            Fb.send(Qb.claimAll)
          },
          children: rb("achievements:claimAll", {
            count: wb.toLocaleString(Ab.code)
          })
        }), Fb.failed && (0, fb.jsx)("span", {
          className: Sb,
          children: rb("achievements:claimFailed")
        })]
      })
    }
  },
  45116: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Xb,
      g: () => Fb
    });
    Qb(45118);
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(39645),
      rb = Qb(45109),
      fb = Qb(39669),
      mb = Qb(45126),
      Ab = Qb(1569);

    function Fb() {
      const {
        t: bb
      } = (0, Hb.F)();
      return (0, Ab.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: bb("achievements:unverifiedHint"),
        children: bb("achievements:unverified")
      })
    }

    function wb(bb) {
      let {
        snapshot: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, Hb.F)(), Sb = Yb.code, rb = (0, mb.g)(Lb);
      return (0, Ab.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Ab.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === rb.length ? Qb("achievements:creatorGamesEmpty") : Qb("achievements:creatorGamesNotice")
        }), rb.map((bb => (0, Ab.jsxs)("section", {
          className: Vb()("AchievementCreatorGame", {
            Current: bb.current
          }),
          children: [(0, Ab.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Ab.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: bb.name
            }), (0, Ab.jsx)(Fb, {}), (0, Ab.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === bb.total ? Qb("achievements:creatorUnlockedCount", {
                count: bb.unlocked.toLocaleString(Sb)
              }) : Qb("achievements:unlockedCount", {
                unlocked: bb.unlocked.toLocaleString(Sb),
                total: bb.total.toLocaleString(Sb)
              })
            })]
          }), bb.achievements.map((bb => (0, Ab.jsx)(Gb, {
            view: bb
          }, bb.key)))]
        }, bb.scope)))]
      })
    }

    function Xb(bb) {
      let {
        snapshot: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Hb.F)();
      return 0 === (0, mb.g)(Lb).length ? null : (0, Ab.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Ab.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Qb("achievements:creatorGames")
        }), (0, Ab.jsx)(wb, {
          snapshot: Lb
        })]
      })
    }

    function Gb(bb) {
      let {
        view: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, Hb.F)(), mb = null === Lb.unlockedAt;
      return (0, Ab.jsxs)("div", {
        className: Vb()("AchievementRow", {
          Locked: mb
        }),
        children: [(0, Ab.jsx)(Sb.c, {
          className: "AchievementRowIcon",
          scope: Lb.scope,
          id: Lb.id,
          locked: mb
        }), (0, Ab.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Ab.jsx)("span", {
            className: "AchievementRowTitle",
            children: Lb.title
          }), (0, Ab.jsx)("span", {
            className: "AchievementRowDescription",
            children: Lb.description
          }), (0, Ab.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Lb.progress && (0, Ab.jsx)(rb.c, {
              value: Lb.progress.value,
              target: Lb.progress.target
            }), null !== Lb.unlockedAt && (0, Ab.jsx)("span", {
              children: Qb("achievements:unlockedOn", {
                date: (0, fb.d)(Yb.code, Lb.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45132: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(39705),
      Sb = Qb(1477),
      rb = Qb(1729),
      fb = Qb(39669),
      mb = Qb(1569);

    function Ab(bb) {
      let {
        level: Lb,
        totalXp: Qb,
        wide: Yb = !1
      } = bb;
      const {
        t: Ab,
        selectedLanguage: Fb
      } = (0, Sb.F)();
      if (!Hb.b) return null;
      const wb = Fb.code,
        Xb = (0, fb.N)(Ab, wb, Lb);
      let Gb;
      return Yb ? Gb = Xb : void 0 !== Qb && (Gb = Ab("achievements:xp", {
        xp: Qb.toLocaleString(wb)
      })), (0, mb.jsxs)("div", {
        className: Vb()("AchievementLevelChip", {
          Wide: Yb
        }),
        title: Xb,
        children: [(0, mb.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Hb.d)(Lb.level)
          },
          children: [(0, mb.jsx)(rb.b, {
            name: "trophy"
          }), Ab("achievements:accountLevel", {
            level: Lb.level.toLocaleString(wb)
          })]
        }), (Yb || void 0 !== Gb) && (0, mb.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Yb && (0, mb.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, mb.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Lb.xpIntoLevel / Lb.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Gb && (0, mb.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Gb
          })]
        })]
      })
    }
  },
  45147: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb
    });
    const Yb = 64;
    var Vb = Qb(1868),
      Hb = Qb(1403),
      Sb = Qb(5695),
      rb = Qb(39688);
    async function fb(bb) {
      const Lb = await Hb.userContextManager.getCurrentUserContext(),
        Qb = [];
      try {
        for (let Hb = 0; Hb < bb.length; Hb += Yb) {
          const rb = {
              achKeys: bb.slice(Hb, Hb + Yb)
            },
            fb = await Vb.c.makeSocialApiRequest("/social/claim-achievements", Lb, rb, {
              retries: 0
            });
          if (Qb.push(...fb.achClaimed), fb.achPass) {
            const {
              achPassSeasonId: bb,
              achPassXp: Qb,
              achPassGainedXp: Yb
            } = fb.achPass;
            Sb.b.noteClaimedXp(Lb, bb, Qb, Yb)
          }
        }
      } finally {
        (0, rb.f)()
      }
      return Qb
    }
  },
  45107: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Fb,
      d: () => Ab
    });
    var Yb = Qb(73),
      Vb = Qb(1868),
      Hb = Qb(1403),
      Sb = Qb(39688);
    let rb = 0;
    const fb = new Set;

    function mb(bb) {
      rb = bb;
      for (const Lb of fb) Lb()
    }

    function Ab() {
      const [bb, Lb] = (0, Yb.useState)(rb > 0);
      return (0, Yb.useEffect)((() => {
        const bb = () => {
          Lb(rb > 0)
        };
        return bb(), fb.add(bb), () => {
          fb.delete(bb)
        }
      }), []), bb
    }
    async function Fb(bb) {
      mb(rb + 1);
      try {
        const Lb = {
            achKeys: [...bb]
          },
          Qb = await Vb.c.makeSocialApiRequest("/social/set-achievement-showcase", await Hb.userContextManager.getCurrentUserContext(), Lb, {
            retries: 0
          });
        return (0, Sb.f)(), Qb.achShowcase
      } finally {
        mb(rb - 1)
      }
    }
  },
  45126: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      g: () => Hb
    });
    var Yb = Qb(39660);

    function Vb(bb, Lb) {
      let Qb = 0;
      for (const Hb in bb.unlocks) {
        var Vb;
        (null === (Vb = (0, Yb.n)(Hb)) || void 0 === Vb ? void 0 : Vb.scope) === Lb && Qb++
      }
      return Qb
    }

    function Hb(bb) {
      const {
        creatorSet: Lb
      } = bb, Qb = [];
      if (Lb) {
        const {
          scope: Hb,
          name: Sb
        } = Lb.game, rb = Lb.achievements.map((Lb => {
          const Qb = (0, Yb.g)(Hb, Lb.id),
            Vb = Object.hasOwn(bb.unlocks, Qb) ? bb.unlocks[Qb] : null,
            Sb = Object.hasOwn(bb.counters, Qb) ? bb.counters[Qb] : 0;
          return {
            key: Qb,
            scope: Hb,
            id: Lb.id,
            title: Lb.title,
            description: Lb.description,
            unlockedAt: Vb,
            progress: null === Vb && void 0 !== Lb.target ? {
              value: Math.min(Sb, Lb.target),
              target: Lb.target
            } : null
          }
        }));
        Qb.push({
          scope: Hb,
          name: Sb,
          current: !0,
          unlocked: Vb(bb, Hb),
          total: rb.length,
          achievements: [...rb.filter((bb => null !== bb.unlockedAt)), ...rb.filter((bb => null === bb.unlockedAt))]
        })
      }
      for (const Yb of bb.creatorGames) Yb.scope !== (null === Lb || void 0 === Lb ? void 0 : Lb.game.scope) && Qb.push({
        scope: Yb.scope,
        name: Yb.name,
        current: !1,
        unlocked: Vb(bb, Yb.scope),
        total: null,
        achievements: []
      });
      return Qb
    }

    function Sb(bb, Lb) {
      const Qb = (0, Yb.n)(Lb);
      if (!Qb || !(0, Yb.j)(Qb.scope)) return null;
      const [Vb] = Hb(bb), Sb = null !== Vb && void 0 !== Vb && Vb.current && Vb.scope === Qb.scope ? Vb.achievements.find((bb => bb.key === Lb)) : void 0;
      return Sb ? {
        ...Sb,
        gameName: Vb.name
      } : null
    }
  },
  45094: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab,
      f: () => fb
    });
    var Yb = Qb(73),
      Vb = Qb(1868),
      Hb = Qb(1400);
    const Sb = 6e4;
    let rb = null;

    function fb() {
      const {
        userContext: bb,
        isUserContextUpdating: Lb
      } = (0, Hb.e)(), [Qb, fb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (Lb) return;
        let Qb = !0;
        return fb(null),
          function(bb, Lb) {
            var Qb;
            if ((null === (Qb = rb) || void 0 === Qb ? void 0 : Qb.userContext) === bb && Lb - rb.requestedAtMs < Sb) return rb.response;
            const Yb = Vb.c.makeSocialApiRequest("/social/get-friends-achievements", bb, {}),
              Hb = {
                userContext: bb,
                response: Yb,
                requestedAtMs: Lb
              };
            return rb = Hb, Yb.catch((() => {
              rb === Hb && (rb = null)
            })), Yb
          }(bb, Date.now()).then((bb => {
            Qb && null !== bb.achHeld && fb(bb)
          })).catch((bb => {
            console.error("Failed to load friends' achievements", bb)
          })), () => {
            Qb = !1
          }
      }), [Lb, bb]), Qb
    }
    let mb = null;

    function Ab(bb, Lb) {
      if (mb) return mb(Lb);
      const Qb = {
        achKey: Lb
      };
      return Vb.c.makeSocialApiRequest("/social/get-achievement-friends", bb, Qb).then((bb => bb.achFriends))
    }
  },
  45140: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb,
      f: () => Ab,
      h: () => Fb
    });
    var Yb = Qb(73),
      Vb = Qb(39652),
      Hb = Qb(45042),
      Sb = Qb(45147),
      rb = Qb(45107),
      fb = Qb(45078);
    const mb = {
        saveShowcase: rb.c,
        claim: Sb.e
      },
      Ab = {
        achAll: !0
      };

    function Fb(bb, Lb) {
      const [Qb, Sb] = (0, Yb.useState)(null), rb = (0, Yb.useRef)(bb);
      (0, Yb.useEffect)((() => {
        rb.current = bb
      }), [bb]);
      const mb = (0, Yb.useMemo)((() => {
        var Lb;
        if (null === bb || void 0 === bb || !bb.achView || !bb.achAll) return null;
        const Yb = (null === Qb || void 0 === Qb ? void 0 : Qb.over) === bb ? Qb : null,
          Sb = null === (Lb = bb.achOwnClaimable) || void 0 === Lb ? void 0 : Lb.filter((bb => !(null !== Yb && void 0 !== Yb && Yb.claimed.includes(bb))));
        let rb;
        if (Sb && bb.achOwnAll) rb = function(bb, Lb, Qb) {
          var Yb;
          const Vb = {
            ...Lb.achClaims
          };
          for (const Hb of Object.keys(Lb.achUnlocks)) Object.hasOwn(Vb, Hb) || Qb.includes(Hb) || (Vb[Hb] = 0);
          return (0, Hb.d)({
            hasRecord: (null !== (Yb = bb.achView.achXp) && void 0 !== Yb ? Yb : 0) > 0 || Object.keys(Lb.achUnlocks).length > 0,
            releasedScopes: bb.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: Lb.achUnlocks,
            claims: Vb,
            counters: Lb.achCounters,
            showcase: bb.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(bb, bb.achOwnAll, Sb);
        else {
          const Lb = (0, fb.c)(bb.achView, bb.achAll, bb.achReleasedScopes);
          rb = Sb ? function(bb, Lb) {
            const Qb = {
              ...bb.claims
            };
            for (const Vb of Lb) delete Qb[Vb];
            const Yb = Lb.filter((bb => Vb.e.isClaimableIn(bb, [])));
            return {
              ...bb,
              hasRecord: bb.xp > 0 || Object.keys(bb.unlocks).length > 0,
              claims: Qb,
              unclaimed: Lb,
              claimable: Yb
            }
          }(Lb, Sb) : Lb
        }
        return null !== Yb && void 0 !== Yb && Yb.showcase ? {
          ...rb,
          showcase: Yb.showcase
        } : rb
      }), [bb, Qb]);
      if (!Lb) return {
        snapshot: mb,
        saveShowcase: null,
        claims: null
      };
      const Ab = bb => {
          const Lb = rb.current;
          Lb && Sb((Qb => bb((null === Qb || void 0 === Qb ? void 0 : Qb.over) === Lb ? Qb : {
            over: Lb,
            showcase: null,
            claimed: []
          })))
        },
        Fb = async bb => {
          if (bb.length > 0) {
            const Qb = await Lb.claim(bb);
            Ab((bb => ({
              ...bb,
              claimed: [...bb.claimed, ...Qb]
            })))
          }
        };
      return {
        snapshot: mb,
        saveShowcase: async bb => {
          const Qb = await Lb.saveShowcase(bb);
          Ab((bb => ({
            ...bb,
            showcase: Qb
          })))
        },
        claims: {
          claim: Fb,
          claimAll: () => {
            var bb;
            return Fb(null !== (bb = null === mb || void 0 === mb ? void 0 : mb.claimable) && void 0 !== bb ? bb : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);