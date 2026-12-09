export const id = 351;
export const ids = [351];
export const modules = {
  45747: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Bp
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(40247),
      Ut = ht(1418),
      Gt = ht(1679),
      et = ht(6501),
      kt = ht(45752),
      mt = ht(40222),
      Tt = ht(40239),
      Ot = ht(1504);

    function rt(tt) {
      let {
        badge: pt,
        rarities: ht,
        picked: Lt,
        onPick: Rt,
        dragProps: bt,
        endsIn: Gt = null,
        caption: et = null
      } = tt;
      const {
        t: rt,
        selectedLanguage: ft
      } = (0, Ut.A)(), {
        face: Kt
      } = pt, it = pt.tiers.length > 1, qt = ht.get(Kt.key), ot = (0, kt.j)(pt), It = null !== ot, Qt = [(0, Tt.B)(rt, Kt), ...qt ? [(0, Tt.q)(rt, ft.code, qt)] : [], ...It ? [rt("achievements:toClaimTag")] : [], ...Gt ? [(0, Tt.m)(rt, ft.code, Gt)] : [], ...null !== et ? [et] : []].join(" \xb7 ");
      return (0, Ot.jsxs)("button", {
        ...bt,
        type: "button",
        className: At()("AchievementCabinetBadge", {
          Picked: Lt,
          ToClaim: It
        }),
        "aria-pressed": Lt,
        title: Qt,
        onClick: tt => {
          Rt(tt.currentTarget)
        },
        children: [(0, Ot.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, Ot.jsx)(mt.e, {
            scope: Kt.scope,
            id: Kt.id,
            locked: null === Kt.unlockedAt,
            hidden: Kt.hidden,
            lockBadge: !1
          }), ot && (0, Ot.jsx)("span", {
            className: At()("AchievementCabinetBadgeClaim", {
              Here: ot.here
            })
          }), Gt && (0, Ot.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Tt.y)(rt, ft.code, Gt)
          }), it && (0, Ot.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: pt.tiers.map((tt => (0, Ot.jsx)("span", {
              className: At()("AchievementCabinetBadgeTier", {
                Earned: null !== tt.unlockedAt,
                ToClaim: tt.toClaim
              })
            }, tt.key)))
          })]
        }), null !== et && (0, Ot.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: et
        })]
      })
    }
    var ft = ht(1762),
      Kt = ht(1646),
      it = ht(45765),
      qt = ht(45770),
      ot = ht(702),
      It = ht(131);
    const Qt = 5;

    function Yt(tt, pt) {
      return null !== pt && tt.achName.toLowerCase() === pt.toLowerCase()
    }
    var Bt = ht(4989),
      Dt = ht(4475),
      Mt = ht(1345),
      Ct = ht(2002),
      jt = ht(45772);

    function lt(tt) {
      let {
        friends: pt,
        achievementKey: ht,
        companion: Rt
      } = tt;
      const {
        t: bt,
        selectedLanguage: et
      } = (0, Ut.A)(), {
        userContext: kt
      } = (0, Mt.d)(), [mt, Tt] = (0, Lt.useState)(null), [rt, ft] = (0, Lt.useState)(null), Kt = (0, Lt.useRef)(!0);
      (0, Lt.useEffect)((() => (Kt.current = !0, () => {
        Kt.current = !1
      })), []);
      const it = function(tt, pt, ht) {
        const Lt = (0, It.b)(tt.achHeld, pt);
        if (!Lt) return null;
        const Rt = Lt.achNamed.map((pt => tt.achFriends[pt]));
        null !== Lt.achWith && (Rt.push(tt.achFriends[Lt.achWith]), Rt.sort(((tt, pt) => tt.achName.localeCompare(pt.achName))));
        const At = tt => Yt(tt, ht),
          bt = Rt.some(At),
          Ut = bt ? Lt.achCount - 1 : Lt.achCount;
        return 0 === Ut ? null : {
          count: Ut,
          named: Rt.filter((tt => !At(tt))).slice(0, Qt),
          others: bt
        }
      }(pt, ht, Rt);
      if (!it) return null;
      const qt = (null === mt || void 0 === mt ? void 0 : mt.key) === ht ? function(tt, pt) {
          return tt.filter((tt => !Yt(tt, pt)))
        }(mt.friends, Rt) : null,
        ot = qt && qt.length > 0 ? qt : null,
        Bt = null !== ot && void 0 !== ot ? ot : it.named,
        Dt = ot ? 0 : it.count - it.named.length,
        lt = ot ? ot.length : it.count;
      return (0, Ot.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, Ot.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, Ot.jsx)(Gt.e, {
            name: "user-group"
          }), Xt(bt, lt.toLocaleString(et.code), 1 === lt, it.others)]
        }), Bt.length > 0 && (0, Ot.jsxs)("span", {
          className: At()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== ot
          }),
          children: [Bt.map((tt => (0, Ot.jsx)(st, {
            friend: tt
          }, tt.achName))), Dt > 0 && (0, Ot.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: rt === ht,
            onClick: () => {
              if (rt === ht) return;
              const tt = ht;
              ft(tt), (0, jt.c)(kt, tt).then((pt => {
                Kt.current && pt && pt.length > 0 && Tt({
                  key: tt,
                  friends: pt
                })
              })).catch((tt => {
                console.error("Failed to load an achievement's friends", tt), Kt.current && Ct.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Kt.current && ft((pt => pt === tt ? null : pt))
              }))
            },
            children: bt("achievements:friendsMore", {
              count: Dt.toLocaleString(et.code)
            })
          })]
        })]
      })
    }

    function Xt(tt, pt, ht, Lt) {
      return Lt ? ht ? tt("achievements:otherFriendsHaveOne") : tt("achievements:otherFriendsHaveMany", {
        count: pt
      }) : ht ? tt("achievements:friendsHaveOne") : tt("achievements:friendsHaveMany", {
        count: pt
      })
    }

    function st(tt) {
      let {
        friend: pt
      } = tt;
      const ht = (0, Lt.useRef)(null);
      return (0, Lt.useEffect)((() => () => {
        Dt.e.release(ht)
      }), []), (0, Ot.jsx)("button", {
        ref: ht,
        type: "button",
        className: "AchievementFriendName",
        [Dt.f]: !0,
        onClick: () => {
          const tt = (0, Bt.b)(pt.achName);
          Dt.e.toggle(ht, {
            playerSocialPreview: null !== tt && void 0 !== tt ? tt : dt(pt),
            isFriend: !0,
            showLocation: void 0 !== tt,
            anchor: ht.current
          })
        },
        children: pt.achName
      })
    }

    function dt(tt) {
      return {
        isError: !1,
        name: tt.achName,
        urlId: tt.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: ot.e,
        location: {
          status: "offline"
        }
      }
    }
    var Wt = ht(45781),
      ut = ht(45783),
      Pt = ht(45788),
      gt = ht(45796);

    function Ft(tt) {
      let {
        badge: pt,
        snapshot: ht,
        context: Rt,
        shownKey: bt,
        onShowTier: rt,
        onClose: Kt,
        nowMs: ot
      } = tt;
      const {
        t: It,
        selectedLanguage: Qt
      } = (0, Ut.A)(), Yt = (0, kt.z)(pt, bt), Bt = (0, kt.t)(pt, Yt), Dt = null === Yt.unlockedAt, Mt = (0, Tt.j)(It, Yt), Ct = Dt ? Yt : pt.next, jt = null === Ct || null === Ct.countsIn || Ct.hidden ? null : (0, Tt.h)(It, Ct.countsIn, Ct.scope, Ct.countsInMaxPerMinute), Xt = Rt.rarities.get(Yt.key), st = Dt || Yt.toClaim ? (0, Tt.L)(It, Qt.code, Yt.xp) : null, dt = (0, Wt.j)(It, Qt.code, Yt, ot), ut = (0, Lt.useRef)(null), Pt = (0, Lt.useRef)(null), {
        after: Ft
      } = (0, et.e)(ut, "y", Yt.key), Nt = (0, Lt.useRef)(!0);
      return (0, Lt.useEffect)((() => {
        var tt;
        null === bt || Nt.current || (null === (tt = Pt.current) || void 0 === tt || tt.focus());
        Nt.current = !1
      }), [bt]), (0, Ot.jsxs)("div", {
        ref: ut,
        className: At()("AchievementCabinetDetail", (0, qt.e)(Yt.difficulty), {
          MoreBelow: Ft
        }),
        children: [(0, Ot.jsx)(ft.J, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: It("notifications:close"),
          onClick: Kt,
          children: (0, Ot.jsx)(Gt.e, {
            name: "xmark"
          })
        }), (0, Ot.jsxs)("div", {
          ref: Pt,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, Ot.jsx)(mt.e, {
            className: "AchievementCabinetDetailIcon",
            scope: Yt.scope,
            id: Yt.id,
            locked: Dt,
            hidden: Yt.hidden
          }), (0, Ot.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, Ot.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Tt.B)(It, Yt)
            }), (0, Ot.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, Ot.jsx)("span", {
                children: (0, Tt.t)(It, Yt.scope)
              }), Yt.tier && (0, Ot.jsx)("span", {
                children: (0, Tt.v)(It, Yt.tier)
              }), (0, Ot.jsx)(qt.b, {
                difficulty: Yt.difficulty
              }), null !== st && (0, Ot.jsx)("span", {
                children: st
              }), Yt.toClaim && (0, Ot.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: It("achievements:toClaimTag")
              }), null !== dt && (0, Ot.jsx)("span", {
                children: dt
              })]
            })]
          })]
        }), (Mt || null !== jt) && (0, Ot.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Mt, null !== jt && (0, Ot.jsx)(Zt, {
            text: jt
          })]
        }), (0, Ot.jsx)(nt, {
          view: Yt
        }), Xt && (0, Ot.jsx)(gt.e, {
          rarity: Xt
        }), null !== Yt.companion && (0, Ot.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, Ot.jsx)(Gt.e, {
            name: "user-group"
          }), It("achievements:earnedWith", {
            name: Yt.companion
          })]
        }), Rt.friends && (0, Ot.jsx)(lt, {
          friends: Rt.friends,
          achievementKey: Yt.key,
          companion: Yt.companion
        }), (Rt.claims || Rt.saveShowcase) && (0, Ot.jsxs)("div", {
          className: At()("AchievementCabinetDetailActions", {
            Hidden: Dt
          }),
          children: [Rt.claims && (0, Ot.jsx)(it.g, {
            badge: pt,
            claims: Rt.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== pt.face.unlockedAt && Rt.saveShowcase && (0, Ot.jsx)(yt, {
            badge: pt,
            snapshot: ht,
            save: Rt.saveShowcase
          })]
        }), Bt.length > 0 && (0, Ot.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Bt.map((tt => (0, Ot.jsx)("li", {
            children: (0, Ot.jsx)(vt, {
              view: tt,
              next: tt === pt.next,
              onPick: () => {
                rt(tt.key)
              }
            })
          }, tt.key)))
        })]
      })
    }

    function nt(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, Ut.A)();
      return null !== pt.unlockedAt ? (0, Ot.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: pt.undated ? ht("achievements:earned") : ht("achievements:unlockedOn", {
          date: (0, Tt.d)(Lt.code, pt.unlockedAt)
        })
      }) : pt.hidden ? (0, Ot.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: ht("achievements:secretProgress")
      }) : pt.progress && (0, Ot.jsx)(Pt.b, {
        value: pt.progress.value,
        target: pt.progress.target
      })
    }

    function vt(tt) {
      let {
        view: pt,
        next: ht,
        onPick: Lt
      } = tt;
      const {
        t: Rt,
        selectedLanguage: bt
      } = (0, Ut.A)(), Gt = null === pt.unlockedAt, et = Gt ? (0, Tt.L)(Rt, bt.code, pt.xp) : pt.undated ? Rt("achievements:earned") : (0, Tt.d)(bt.code, pt.unlockedAt);
      return (0, Ot.jsxs)("button", {
        type: "button",
        className: At()("AchievementCabinetTier", (0, qt.e)(pt.difficulty), {
          Locked: Gt,
          Next: ht
        }),
        onClick: Lt,
        children: [(0, Ot.jsx)(mt.e, {
          scope: pt.scope,
          id: pt.id,
          locked: Gt,
          hidden: pt.hidden,
          lockBadge: !1
        }), (0, Ot.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, Ot.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, Ot.jsx)("span", {
              children: (0, Tt.B)(Rt, pt)
            }), (0, Ot.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, Ot.jsx)(qt.b, {
                difficulty: pt.difficulty
              }), null !== et && (0, Ot.jsxs)("span", {
                children: [et, pt.toClaim && (0, Ot.jsxs)(Ot.Fragment, {
                  children: [" \xb7 ", (0, Ot.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Rt("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, Ot.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Tt.j)(Rt, pt)
          }), ht && (0, Ot.jsx)(nt, {
            view: pt
          })]
        })]
      })
    }

    function Zt(tt) {
      let {
        text: pt
      } = tt;
      return (0, Ot.jsx)(Kt.d, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, Ot.jsx)("div", {
          className: "CircleInfoTooltip",
          children: pt
        }),
        children: (0, Ot.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": pt,
          children: (0, Ot.jsx)(Gt.e, {
            name: "circle-question"
          })
        })
      })
    }

    function yt(tt) {
      let {
        badge: pt,
        snapshot: ht,
        save: Rt
      } = tt;
      const {
        t: At
      } = (0, Ut.A)(), [et, mt] = (0, Lt.useState)(!1), Tt = (0, ut.d)(), [rt, it] = (0, Lt.useState)(null), qt = tt => (0, kt.d)(pt, tt), ot = ht.showcase.some(qt), It = !ot && ht.showcase.length >= bt.e;
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)(Kt.d, {
          tooltipInner: At("achievements:showcaseFull"),
          hideTooltip: !It,
          children: (0, Ot.jsxs)(ft.S, {
            className: "AchievementCabinetDetailAction",
            active: ot,
            disabled: It || et || Tt,
            onClick: () => {
              const tt = pt.face.key;
              mt(!0), it(null), Rt(ot ? ht.showcase.filter((tt => !qt(tt))) : [...ht.showcase, tt]).catch((pt => {
                console.warn("Couldn't save the achievement showcase", pt), it(tt)
              })).finally((() => {
                mt(!1)
              }))
            },
            children: [(0, Ot.jsx)(Gt.e, {
              name: "star"
            }), At(ot ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), rt === pt.face.key && (0, Ot.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: At("achievements:showcaseFailed")
        })]
      })
    }

    function Nt(tt) {
      let {
        groups: pt,
        rarities: ht,
        picked: Lt,
        onPick: Rt,
        dragProps: At
      } = tt;
      const {
        t: bt,
        selectedLanguage: Gt
      } = (0, Ut.A)();
      return (0, Ot.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, Ot.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, Ot.jsx)("span", {
            children: bt("achievements:limitedTime")
          })
        }), pt.map((tt => {
          var pt;
          let {
            set: Ut,
            badges: et
          } = tt;
          return (0, Ot.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Ut && (0, Ot.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Tt.t)(bt, Ut.scope)
            }), (0, Ot.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: et.map((tt => {
                const pt = (0, Wt.k)(tt.face.definition);
                return (0, Ot.jsx)(rt, {
                  badge: tt,
                  rarities: ht,
                  picked: tt === Lt,
                  onPick: pt => {
                    Rt(tt.key, pt)
                  },
                  dragProps: At(tt),
                  caption: null === pt ? null : (0, Tt.g)(Gt.code, pt)
                }, tt.key)
              }))
            })]
          }, null !== (pt = null === Ut || void 0 === Ut ? void 0 : Ut.scope) && void 0 !== pt ? pt : "")
        }))]
      })
    }
    var wt = ht(45800),
      xt = ht(45756),
      Ht = ht(45817);

    function Vt(tt) {
      let {
        snapshot: pt,
        sets: ht,
        onPick: Rt,
        onCreatorGames: bt
      } = tt;
      const {
        t: Gt
      } = (0, Ut.A)(), kt = (0, Ht.f)(pt), mt = (0, Lt.useRef)(null), rt = `${ht.map((tt=>tt.scope)).join()}/${kt.length>0}`, {
        before: ft,
        after: Kt
      } = (0, et.e)(mt, "x", rt), it = (tt, pt) => {
        const ht = mt.current,
          Lt = tt * ht.clientWidth * .75,
          Rt = (0, et.c)(ht, "x", ht.scrollLeft + Lt),
          At = tt < 0 ? ht.firstElementChild : ht.lastElementChild;
        (tt < 0 ? !Rt.before : !Rt.after) && At instanceof HTMLElement && document.activeElement === pt && pt.matches(":focus-visible") && At.focus({
          preventScroll: !0
        }), ht.scrollBy({
          left: Lt,
          behavior: "smooth"
        })
      };
      return (0, Ot.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [ft && (0, Ot.jsx)(ct, {
          direction: -1,
          onClick: it
        }), (0, Ot.jsxs)("div", {
          ref: mt,
          className: At()("AchievementSetPicker", {
            FadeBefore: ft,
            FadeAfter: Kt
          }),
          children: [ht.map((tt => {
            const ht = (0, xt.w)(pt, tt);
            return (0, Ot.jsx)(zt, {
              name: (0, Tt.t)(Gt, tt.scope),
              count: Gt("achievements:unlockedCount", {
                unlocked: ht.unlocked,
                total: ht.total
              }),
              toClaim: ht.toClaim,
              mastered: ht.mastered,
              onClick: () => {
                Rt(tt.scope)
              }
            }, tt.scope)
          })), kt.length > 0 && (0, Ot.jsx)(zt, {
            name: Gt("achievements:creatorGames"),
            count: Gt("achievements:creatorUnlockedCount", {
              count: kt.reduce(((tt, pt) => tt + pt.unlocked), 0)
            }),
            mastered: !1,
            onClick: bt
          })]
        }), Kt && (0, Ot.jsx)(ct, {
          direction: 1,
          onClick: it
        })]
      })
    }

    function ct(tt) {
      let {
        direction: pt,
        onClick: ht
      } = tt;
      const {
        t: Lt
      } = (0, Ut.A)();
      return (0, Ot.jsx)("button", {
        type: "button",
        className: At()("AchievementSetPickerArrow", pt < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Lt(pt < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: tt => {
          ht(pt, tt.currentTarget)
        },
        children: (0, Ot.jsx)(Gt.e, {
          name: pt < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function zt(tt) {
      let {
        name: pt,
        count: ht,
        toClaim: Lt = 0,
        mastered: Rt,
        onClick: bt
      } = tt;
      const {
        t: Gt,
        selectedLanguage: et
      } = (0, Ut.A)(), kt = Gt("achievements:toClaim", {
        count: Lt.toLocaleString(et.code)
      });
      return (0, Ot.jsxs)("div", {
        ...(0, ft._)({
          focusOnClick: !1
        }),
        className: At()("AchievementSetPickerChip", {
          Mastered: Rt
        }),
        onClick: bt,
        children: [(0, Ot.jsx)("span", {
          className: "AchievementSetPickerName",
          children: pt
        }), (0, Ot.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: ht
        }), Lt > 0 && (0, Ot.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: kt,
          "aria-label": kt,
          children: Lt.toLocaleString(et.code)
        })]
      })
    }

    function Et(tt, pt, ht) {
      const Lt = [...tt];
      return ht < Lt.length ? [Lt[pt], Lt[ht]] = [Lt[ht], Lt[pt]] : Lt.push(...Lt.splice(pt, 1)), Lt
    }

    function St(tt, pt, ht) {
      let Lt;
      if ("shelf" === pt.from) {
        if (null === pt.badge.face.unlockedAt || "off" === ht) return null;
        Lt = function(tt, pt, ht) {
          const Lt = tt.findIndex((tt => (0, kt.d)(pt, tt))),
            Rt = [...tt];
          return -1 !== Lt ? (Rt[Lt] = pt.face.key, Et(Rt, Lt, ht)) : (ht < Rt.length ? Rt[ht] = pt.face.key : Rt.push(pt.face.key), Rt)
        }(tt, pt.badge, ht)
      } else {
        if (pt.index < 0 || pt.index >= tt.length) return null;
        const {
          index: Rt
        } = pt;
        Lt = "off" === ht ? tt.filter(((tt, pt) => pt !== Rt)) : Et(tt, Rt, ht)
      }
      return Lt.length === tt.length && Lt.every(((pt, ht) => pt === tt[ht])) || Lt.length > bt.e ? null : Lt
    }
    const Jt = 400,
      tp = 8,
      pp = 24,
      hp = 48,
      Lp = .84,
      Rp = 50,
      Ap = "data-achievement-drop",
      bp = {
        phase: "idle"
      },
      Up = {
        type: "none"
      };

    function Gp(tt, pt) {
      return {
        state: tt,
        effect: pt
      }
    }

    function ep(tt) {
      return Gp(bp, "dragging" === tt.phase ? {
        type: "cancel"
      } : "pending" === tt.phase ? {
        type: "release"
      } : Up)
    }

    function kp(tt, pt, ht) {
      return Math.hypot(pt - tt.startX, ht - tt.startY) > tp
    }

    function mp(tt) {
      return String(tt)
    }
    var Tp = ht(11528);
    const Op = 600,
      rp = 150;

    function fp(tt, pt) {
      var ht, Lt, Rt;
      return "off" === (Rt = null === (ht = document.elementFromPoint(tt, pt)) || void 0 === ht || null === (Lt = ht.closest(`[${Ap}]`)) || void 0 === Lt ? void 0 : Lt.getAttribute(Ap)) || "row" === Rt ? Rt : null !== Rt && void 0 !== Rt && /^\d+$/.test(Rt) ? Number(Rt) : null
    }

    function Kp(tt) {
      const pt = new AbortController;
      window.addEventListener("click", (ht => {
        ht.target instanceof Node && tt.contains(ht.target) && (ht.preventDefault(), ht.stopPropagation()), pt.abort()
      }), {
        capture: !0,
        signal: pt.signal
      }), setTimeout((() => {
        pt.abort()
      }), Op)
    }

    function ip(tt, pt, ht, Lt, Rt, At, bt) {
      let Ut, Gt = bp,
        et = 0,
        kt = 0,
        mt = null,
        Tt = {
          x: tt.clientX,
          y: tt.clientY
        },
        Ot = !1,
        rt = !1;
      const ft = new AbortController,
        Kt = tt.target instanceof Node && tt.target !== pt ? tt.target : null;
      null === Kt || void 0 === Kt || Kt.addEventListener("touchmove", Rt, {
        passive: !1,
        signal: ft.signal
      });
      const it = () => {
          if (null === mt) return null;
          const tt = (pt = Tt.x, ht = Tt.y, Lt = mt.height, {
            x: pt,
            y: ht - pp - Lt / 2
          });
          var pt, ht, Lt;
          mt.moveTo(tt.x, tt.y);
          const Rt = fp(tt.x, tt.y);
          return rt = "number" === typeof Rt || "row" === Rt, "row" === Rt ? null : Rt
        },
        qt = (tt, pt) => {
          Tt = {
            x: tt,
            y: pt
          }, At().over(ht, it())
        },
        ot = tt => {
          const pt = tt - kt;
          if (kt = tt, et = requestAnimationFrame(ot), null === Lt || !Ot || rt) return;
          const ht = Lt.getBoundingClientRect(),
            Rt = Lt.scrollTop;
          Lt.scrollTop += function(tt, pt, ht, Lt) {
            const Rt = Math.min(hp, (ht - pt) / 3);
            if (Rt <= 0) return 0;
            const At = tt < pt + Rt ? -(pt + Rt - tt) : tt > ht - Rt ? tt - (ht - Rt) : 0;
            if (0 === At) return 0;
            const bt = Math.ceil(Lp * Math.min(Lt, Rp) * Math.min(1, Math.abs(At) / Rt));
            return Math.sign(At) * bt
          }(Tt.y, ht.top, ht.bottom, pt), Lt.scrollTop !== Rt && qt(Tt.x, Tt.y)
        },
        It = tt => {
          var ht;
          clearTimeout(Ut), cancelAnimationFrame(et), ft.abort(), null === (ht = mt) || void 0 === ht || ht.remove(), mt = null, tt && Kp(pt), bt()
        },
        Qt = tt => {
          switch (tt.type) {
            case "none":
              return;
            case "wait":
              return void(Ut = setTimeout((() => {
                Yt({
                  type: "hold"
                })
              }), Jt));
            case "release":
              return void It(!1);
            case "pickUp":
              return Tp.g.play("badgePickedUp"), mt = function(tt) {
                var pt, ht;
                const Lt = null !== (pt = tt.querySelector(".AchievementIcon")) && void 0 !== pt ? pt : tt,
                  Rt = document.createElement("div");
                Rt.className = "AchievementShowcaseTouchDragBadge", Rt.style.fontSize = getComputedStyle(tt).fontSize, Rt.append(Lt.cloneNode(!0)), (null !== (ht = tt.closest(".AchievementCabinetView")) && void 0 !== ht ? ht : document.body).append(Rt);
                const At = Rt.getBoundingClientRect();
                return {
                  height: At.height,
                  moveTo: (tt, pt) => {
                    Rt.style.transform = `translate(${tt-At.left-At.width/2}px, ${pt-At.top-At.height/2}px)`
                  },
                  remove: () => {
                    Rt.remove()
                  }
                }
              }(pt), At().pickUp(ht), qt(tt.x, tt.y), void(et = requestAnimationFrame((tt => {
                kt = tt, ot(tt)
              })));
            case "drag":
              return Ot = tt.moved, void qt(tt.x, tt.y);
            case "drop": {
              Tt = {
                x: tt.x,
                y: tt.y
              };
              const pt = it();
              return It(!0), void At().drop(ht, pt)
            }
            case "cancel":
              return It(!0), void At().cancel();
            case "tap":
              return It(!1), At().cancel(), pt.click(), void Kp(pt)
          }
        },
        Yt = tt => {
          const pt = function(tt, pt) {
            switch (pt.type) {
              case "press": {
                if ("idle" !== tt.phase) return Gp(tt, Up);
                const {
                  pointerId: ht,
                  x: Lt,
                  y: Rt
                } = pt;
                return Gp({
                  phase: "pending",
                  pointerId: ht,
                  startX: Lt,
                  startY: Rt,
                  x: Lt,
                  y: Rt
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === tt.phase || pt.pointerId === tt.pointerId ? Gp(tt, Up) : ep(tt);
              case "move": {
                if ("idle" === tt.phase || pt.pointerId !== tt.pointerId) return Gp(tt, Up);
                const {
                  x: ht,
                  y: Lt
                } = pt;
                if ("pending" === tt.phase) return kp(tt, ht, Lt) ? ep(tt) : Gp({
                  ...tt,
                  x: ht,
                  y: Lt
                }, Up);
                const Rt = tt.moved || kp(tt, ht, Lt);
                return Gp({
                  ...tt,
                  moved: Rt
                }, {
                  type: "drag",
                  x: ht,
                  y: Lt,
                  moved: Rt
                })
              }
              case "hold":
                return "pending" !== tt.phase ? Gp(tt, Up) : Gp({
                  phase: "dragging",
                  pointerId: tt.pointerId,
                  startX: tt.startX,
                  startY: tt.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: tt.x,
                  y: tt.y
                });
              case "up":
                return "idle" === tt.phase || pt.pointerId !== tt.pointerId ? Gp(tt, Up) : "pending" === tt.phase ? Gp(bp, {
                  type: "release"
                }) : Gp(bp, tt.moved || kp(tt, pt.x, pt.y) ? {
                  type: "drop",
                  x: pt.x,
                  y: pt.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === tt.phase || void 0 !== pt.pointerId && pt.pointerId !== tt.pointerId ? Gp(tt, Up) : ep(tt)
            }
          }(Gt, tt);
          Gt = pt.state, Qt(pt.effect)
        },
        {
          signal: Bt
        } = ft;
      return window.addEventListener("pointerdown", (tt => {
        Yt({
          type: "pointerDown",
          pointerId: tt.pointerId
        })
      }), {
        capture: !0,
        signal: Bt
      }), window.addEventListener("pointermove", (tt => {
        Yt({
          type: "move",
          pointerId: tt.pointerId,
          x: tt.clientX,
          y: tt.clientY
        })
      }), {
        signal: Bt
      }), window.addEventListener("pointerup", (tt => {
        Yt({
          type: "up",
          pointerId: tt.pointerId,
          x: tt.clientX,
          y: tt.clientY
        })
      }), {
        signal: Bt
      }), window.addEventListener("pointercancel", (tt => {
        Yt({
          type: "cancel",
          pointerId: tt.pointerId
        })
      }), {
        signal: Bt
      }), window.addEventListener("contextmenu", (tt => {
        tt.preventDefault()
      }), {
        capture: !0,
        signal: Bt
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Yt({
          type: "cancel"
        })
      }), {
        signal: Bt
      }), window.addEventListener("blur", (() => {
        Yt({
          type: "cancel"
        })
      }), {
        signal: Bt
      }), Yt({
        type: "press",
        pointerId: tt.pointerId,
        x: tt.clientX,
        y: tt.clientY
      }), {
        dispatch: Yt,
        dragging: () => "dragging" === Gt.phase
      }
    }

    function qp(tt, pt, ht) {
      const [Rt, At] = (0, Lt.useState)(null), [bt, Ut] = (0, Lt.useState)(null), [Gt, et] = (0, Lt.useState)((() => window.matchMedia("(pointer: fine)").matches)), kt = (0, Lt.useRef)(void 0), mt = () => {
        clearTimeout(kt.current), At(null), Ut(null)
      }, Tt = function(tt, pt) {
        const ht = (0, Lt.useRef)(pt);
        ht.current = pt;
        const Rt = (0, Lt.useRef)(null),
          At = (0, Lt.useCallback)((() => {
            var tt;
            null === (tt = Rt.current) || void 0 === tt || tt.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Lt.useEffect)((() => At), [At]);
        const bt = (0, Lt.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Lt.useEffect)((() => {
          const pt = tt.current;
          if (null === pt) return;
          const ht = new AbortController,
            {
              signal: Lt
            } = ht;
          return pt.addEventListener("scroll", (() => {
            bt.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Lt
          }), pt.addEventListener("pointercancel", (() => {
            bt.current.swiped = !0
          }), {
            signal: Lt
          }), window.addEventListener("pointerup", (() => {
            bt.current.swiped = !1
          }), {
            signal: Lt
          }), () => {
            ht.abort()
          }
        }), [tt]);
        const Ut = (0, Lt.useCallback)((tt => {
            var pt;
            null !== (pt = Rt.current) && void 0 !== pt && pt.dragging() && tt.cancelable && tt.preventDefault()
          }), []),
          Gt = (0, Lt.useCallback)((tt => {
            null === tt || void 0 === tt || tt.addEventListener("touchmove", Ut, {
              passive: !1
            })
          }), [Ut]);
        return {
          press: (pt, Lt, At) => {
            if (!pt.isPrimary || null !== Rt.current) return;
            if (bt.current.swiped && performance.now() - bt.current.lastScrollAt < rp) return;
            const Gt = ip(pt, Lt, At, tt.current, Ut, (() => ht.current), (() => {
              Rt.current === Gt && (Rt.current = null)
            }));
            Rt.current = Gt
          },
          cancel: At,
          scrollBlocker: Gt
        }
      }(ht, {
        pickUp: At,
        over: (pt, ht) => {
          Ut(null !== ht && null !== St(tt, pt, ht) ? ht : null)
        },
        drop: (ht, Lt) => {
          const Rt = null === Lt ? null : St(tt, ht, Lt);
          mt(), null !== Rt && (null === pt || void 0 === pt || pt(Rt))
        },
        cancel: mt
      }), Ot = tt.join("\n"), {
        cancel: rt
      } = Tt;
      (0, Lt.useEffect)((() => {
        rt(), clearTimeout(kt.current), At(null), Ut(null)
      }), [Ot, rt]);
      const ft = pt => null === Rt ? null : St(tt, Rt, pt),
        Kt = tt => ({
          [Ap]: mp(tt),
          onDragOver: pt => {
            pt.stopPropagation(), null !== ft(tt) ? (pt.preventDefault(), pt.dataTransfer.dropEffect = "move", Ut(tt)) : Ut(null)
          },
          onDragLeave: pt => {
            (function(tt) {
              const {
                relatedTarget: pt,
                currentTarget: ht,
                clientX: Lt,
                clientY: Rt
              } = tt;
              if (pt instanceof Node) return !ht.contains(pt);
              const At = ht.getBoundingClientRect();
              return Lt < At.left || Lt >= At.right || Rt < At.top || Rt >= At.bottom
            })(pt) && Ut((pt => pt === tt ? null : pt))
          },
          onDrop: ht => {
            ht.preventDefault(), ht.stopPropagation();
            const Lt = ft(tt);
            mt(), null !== Lt && (null === pt || void 0 === pt || pt(Lt))
          }
        }),
        it = tt => ({
          ref: Tt.scrollBlocker,
          draggable: Gt,
          onPointerDown: pt => {
            et("mouse" === pt.pointerType), "mouse" !== pt.pointerType && Tt.press(pt.nativeEvent, pt.currentTarget, tt)
          },
          onDragStart: pt => {
            ! function(tt) {
              tt.dataTransfer.effectAllowed = "move", tt.dataTransfer.setData("text/plain", "")
            }(pt), clearTimeout(kt.current), kt.current = setTimeout((() => {
              At(tt)
            }))
          },
          onDragEnd: mt
        });
      return {
        shelfBadge: tt => null !== pt && null !== tt.face.unlockedAt ? it({
          from: "shelf",
          badge: tt
        }) : void 0,
        slot: (tt, ht) => ({
          props: null === pt ? {} : {
            ...ht ? it({
              from: "showcase",
              index: tt
            }) : {},
            ...Kt(tt)
          },
          dragged: "showcase" === (null === Rt || void 0 === Rt ? void 0 : Rt.from) && Rt.index === tt,
          target: null !== ft(tt),
          over: bt === tt
        }),
        row: () => null === pt ? {} : {
          [Ap]: mp("row"),
          onDragOver: tt => {
            tt.stopPropagation(), Ut(null)
          },
          onDrop: tt => {
            tt.stopPropagation()
          }
        },
        off: () => null === pt ? {} : Kt("off")
      }
    }
    const op = "(max-width: 600px)",
      Ip = .6,
      Qp = 120;

    function Yp(tt, pt) {
      return pt.offsetHeight + (parseFloat(getComputedStyle(tt).rowGap) || 0)
    }

    function Bp(tt) {
      let {
        snapshot: pt,
        context: ht,
        openOnKey: Rt = null
      } = tt;
      const {
        t: ft,
        selectedLanguage: Kt
      } = (0, Ut.A)(), [it, qt] = (0, Lt.useState)(null), ot = (0, Lt.useRef)(new Map), It = (0, Lt.useRef)(null), Qt = (0, Lt.useRef)(null), Yt = (0, Lt.useRef)(null), Bt = (0, Lt.useRef)(null), Dt = (0, Lt.useRef)(null), Mt = (0, Wt.r)(pt.shown.sets), Ct = (0, Lt.useMemo)((() => (0, kt.k)(pt, Mt)), [pt, Mt]), jt = Ct.map((tt => tt.scope)).join(), lt = void 0 === pt.otherPlayer || null !== ht.saveShowcase, Xt = function(tt, pt) {
        const [ht, Rt] = (0, Lt.useState)(null), At = pt && !1 !== ht, {
          cabinet: bt,
          column: Ut,
          showcase: Gt,
          shelves: et
        } = tt;
        (0, Lt.useLayoutEffect)((() => {
          const tt = bt.current,
            pt = Ut.current,
            ht = Gt.current;
          if (null === tt || null === pt || null === ht) return;
          const Lt = () => {
            const Lt = window.matchMedia(op).matches ? tt.clientHeight * Ip : 0;
            Rt(pt.clientHeight - Lt - Yp(pt, ht) >= Qp)
          };
          Lt();
          const At = new ResizeObserver(Lt);
          return At.observe(pt), At.observe(ht), () => {
            At.disconnect()
          }
        }), [bt, Ut, Gt, At]);
        const kt = (0, Lt.useRef)(null);
        return (0, Lt.useLayoutEffect)((() => {
          if (null === ht) return;
          const tt = kt.current;
          if (kt.current = At, !1 !== tt || !At) return;
          const pt = Ut.current,
            Lt = Gt.current,
            Rt = et.current,
            bt = null === Rt || void 0 === Rt ? void 0 : Rt.querySelector(".AchievementCabinetBadge.Picked");
          if (pt && Lt && Rt && bt) {
            const tt = bt.getBoundingClientRect(),
              ht = Rt.getBoundingClientRect().top - tt.top;
            ht > 0 && ht < Yp(pt, Lt) + tt.height && (Rt.scrollTop -= ht)
          }
        }), [Ut, Gt, et, At, ht]), At
      }({
        cabinet: Dt,
        column: Yt,
        showcase: Bt,
        shelves: Qt
      }, lt && pt.showcase.length > 0), st = (0, Lt.useMemo)((() => (0, Wt.g)(pt, Mt)), [pt, Mt]), {
        after: dt
      } = (0, et.e)(Qt, "y", `${jt}|${Xt}|${st.length>0}`), {
        saveShowcase: Pt
      } = ht, gt = (0, ut.d)(), nt = qp(pt.showcase, Pt && !gt ? tt => {
        Pt(tt).catch((tt => {
          console.warn("Couldn't save the achievement showcase", tt)
        }))
      } : null, Qt), vt = (0, Lt.useMemo)((() => Ct.map((tt => ({
        set: tt,
        badges: (0, kt.v)(pt, tt, Mt),
        mastered: (0, xt.w)(pt, tt, Mt).mastered,
        retiresAtMs: (0, Wt.o)(tt)
      })))), [pt, Ct, Mt]), Zt = (0, Lt.useMemo)((() => [...vt, ...st].flatMap((tt => tt.badges))), [vt, st]), [yt] = (0, Lt.useState)((() => null !== Rt && (0, kt.h)(Zt, Rt) ? Rt : null)), [Ht, ct] = (0, Lt.useState)((() => {
        const tt = null === yt ? null : (0, kt.h)(Zt, yt);
        return null === yt || null === tt || tt.face.key === yt ? null : {
          badgeKey: tt.key,
          tierKey: yt
        }
      })), [zt, Et] = (0, Lt.useState)(null !== yt), [St, Jt] = (0, Lt.useState)((() => ({
        withRecord: pt.hasRecord,
        key: null !== yt && void 0 !== yt ? yt : (0, kt.p)(pt, vt[0].badges)
      })));
      !St.withRecord && pt.hasRecord && Jt({
        withRecord: !0,
        key: null !== yt && void 0 !== yt ? yt : (0, kt.p)(pt, vt[0].badges)
      }), (0, Lt.useEffect)((() => {
        if (null === yt) return;
        const tt = requestAnimationFrame((() => {
          var tt;
          const pt = null === (tt = Qt.current) || void 0 === tt ? void 0 : tt.querySelector(".AchievementCabinetBadge.Picked");
          null === pt || void 0 === pt || pt.scrollIntoView({
            block: window.matchMedia(op).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(tt)
        }
      }), []);
      const tp = null !== it && void 0 !== it ? it : St.key,
        pp = null === tp ? null : (0, kt.h)(Zt, tp),
        hp = (tt, pt) => {
          qt(tt), ct(null), Et(!0), null !== pt && window.matchMedia(op).matches && requestAnimationFrame((() => {
            pt.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        Lp = lt && (0, Ot.jsxs)("div", {
          ...nt.row(),
          ref: Bt,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: bt.e
          }, ((tt, ht) => {
            const Lt = ht < pt.showcase.length ? (0, xt.g)(pt, pt.showcase[ht]) : null,
              Rt = nt.slot(ht, null !== Lt),
              bt = {
                ...Rt.props,
                className: At()("AchievementCabinetShowcaseSlot", {
                  Dragged: Rt.dragged,
                  DropTarget: Rt.target,
                  DropOver: Rt.over
                })
              };
            return Lt ? (0, Ot.jsx)("button", {
              ...bt,
              type: "button",
              onClick: tt => {
                hp(Lt.key, Xt ? null : tt.currentTarget)
              },
              children: (0, Ot.jsx)(mt.e, {
                scope: Lt.scope,
                id: Lt.id,
                locked: !1
              })
            }, ht) : (0, Ot.jsx)("span", {
              ...bt
            }, ht)
          })), (0, Ot.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: ft("achievements:showcaseLabel")
          })]
        });
      return (0, Ot.jsxs)("div", {
        ref: Dt,
        className: At()("AchievementCabinetView", {
          SheetOpen: zt && null !== pp
        }),
        children: [(0, Ot.jsx)(Vt, {
          snapshot: pt,
          sets: Ct,
          onPick: tt => {
            var pt, ht, Lt;
            const Rt = vt.find((pt => pt.set.scope === tt)).badges,
              At = null !== (pt = (0, kt.o)(Rt)) && void 0 !== pt ? pt : null === (ht = Rt[0]) || void 0 === ht ? void 0 : ht.key;
            At && (qt(At), ct(null)), Et(!1), null === (Lt = ot.current.get(tt)) || void 0 === Lt || Lt.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var tt;
            Et(!1), null === (tt = It.current) || void 0 === tt || tt.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, Ot.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, Ot.jsxs)("div", {
            ...nt.off(),
            ref: Yt,
            className: "AchievementCabinetShelvesColumn",
            children: [Xt && Lp, (0, Ot.jsxs)("div", {
              ref: Qt,
              className: At()("AchievementCabinetShelves", {
                MoreBelow: dt
              }),
              children: [!Xt && Lp, vt.map((tt => {
                let {
                  set: Lt,
                  badges: Rt,
                  mastered: At,
                  retiresAtMs: bt
                } = tt;
                const Ut = (0, xt.p)(pt, Lt.scope),
                  et = null === bt || At ? null : (0, Wt.c)(bt, Mt);
                return (0, Ot.jsxs)("section", {
                  ref: tt => {
                    tt ? ot.current.set(Lt.scope, tt) : ot.current.delete(Lt.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, Ot.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [At && (0, Ot.jsx)(Gt.e, {
                      name: "crown"
                    }), (0, Ot.jsx)("span", {
                      children: (0, Tt.t)(ft, Lt.scope)
                    }), Ut > 0 && (0, Ot.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === Ut ? ft("achievements:secretsEarnedOne") : ft("achievements:secretsEarnedMany", {
                        count: Ut.toLocaleString(Kt.code)
                      })
                    }), et && (0, Ot.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, Tt.m)(ft, Kt.code, et)
                    })]
                  }), (0, Ot.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: Rt.map((tt => {
                      const pt = (0, Wt.f)(tt, Mt);
                      return (0, Ot.jsx)(rt, {
                        badge: tt,
                        rarities: ht.rarities,
                        picked: tt === pp,
                        onPick: pt => {
                          hp(tt.key, pt)
                        },
                        dragProps: nt.shelfBadge(tt),
                        endsIn: null === pt || pt === bt ? null : (0, Wt.c)(pt, Mt)
                      }, tt.key)
                    }))
                  })]
                }, Lt.scope)
              })), st.length > 0 && (0, Ot.jsx)(Nt, {
                groups: st,
                rarities: ht.rarities,
                picked: pp,
                onPick: hp,
                dragProps: nt.shelfBadge
              }), (0, Ot.jsx)("div", {
                ref: It,
                children: (0, Ot.jsx)(wt.e, {
                  snapshot: pt
                })
              }), (0, Ot.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), pp && (0, Ot.jsx)(Ft, {
            badge: pp,
            snapshot: pt,
            context: ht,
            shownKey: (null === Ht || void 0 === Ht ? void 0 : Ht.badgeKey) === pp.key ? Ht.tierKey : null,
            onShowTier: tt => {
              ct({
                badgeKey: pp.key,
                tierKey: tt
              })
            },
            onClose: () => {
              Et(!1)
            },
            nowMs: Mt
          }, pp.key)]
        })]
      })
    }
  },
  45765: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => mt,
      g: () => kt,
      i: () => et
    });
    var Lt = ht(64),
      Rt = ht(1418),
      At = ht(1762),
      bt = ht(45752),
      Ut = ht(40239),
      Gt = ht(1504);

    function et(tt) {
      const [pt, ht] = (0, Lt.useState)(null), [Rt, At] = (0, Lt.useState)(null);
      return {
        claiming: pt === tt,
        failed: Rt === tt,
        send: pt => {
          ht(tt), At(null), pt().catch((pt => {
            console.warn("Couldn't claim achievements", pt), At(tt)
          })).finally((() => {
            ht((pt => pt === tt ? null : pt))
          }))
        }
      }
    }

    function kt(tt) {
      let {
        badge: pt,
        claims: ht,
        className: Lt,
        failedClassName: kt
      } = tt;
      const {
        t: mt,
        selectedLanguage: Tt
      } = (0, Rt.A)(), Ot = et(pt.key), rt = (0, bt.j)(pt);
      return rt ? rt.here ? (0, Gt.jsxs)(Gt.Fragment, {
        children: [(0, Gt.jsx)(At.m, {
          className: Lt,
          disabled: Ot.claiming,
          onClick: () => {
            Ot.send((() => ht.claim(rt.keys)))
          },
          children: [mt("achievements:claim"), ...(0, Ut.G)(mt, Tt.code, rt.xp, rt.rewards)].join(" \xb7 ")
        }), Ot.failed && (0, Gt.jsx)("span", {
          className: kt,
          children: mt("achievements:claimFailed")
        })]
      }) : (0, Gt.jsx)(At.m, {
        className: Lt,
        disabled: !0,
        children: mt("achievements:claimIn", {
          game: (0, Ut.t)(mt, pt.face.scope)
        })
      }) : null
    }

    function mt(tt) {
      let {
        snapshot: pt,
        claims: ht,
        className: Lt,
        failedClassName: bt
      } = tt;
      const {
        t: Ut,
        selectedLanguage: kt
      } = (0, Rt.A)(), mt = et("all"), Tt = pt.claimable.length;
      return 0 === Tt ? null : (0, Gt.jsxs)(Gt.Fragment, {
        children: [(0, Gt.jsx)(At.m, {
          className: Lt,
          disabled: mt.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Tt)
          },
          onClick: () => {
            mt.send(ht.claimAll)
          },
          children: Ut("achievements:claimAll", {
            count: Tt.toLocaleString(kt.code)
          })
        }), mt.failed && (0, Gt.jsx)("span", {
          className: bt,
          children: Ut("achievements:claimFailed")
        })]
      })
    }
  },
  45800: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ot,
      f: () => mt
    });
    ht(45809);
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(40222),
      Ut = ht(45788),
      Gt = ht(40239),
      et = ht(45817),
      kt = ht(1504);

    function mt() {
      const {
        t: tt
      } = (0, At.A)();
      return (0, kt.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: tt("achievements:unverifiedHint"),
        children: tt("achievements:unverified")
      })
    }

    function Tt(tt) {
      let {
        snapshot: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, At.A)(), bt = Lt.code, Ut = (0, et.f)(pt);
      return (0, kt.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, kt.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Ut.length ? ht("achievements:creatorGamesEmpty") : ht("achievements:creatorGamesNotice")
        }), Ut.map((tt => (0, kt.jsxs)("section", {
          className: Rt()("AchievementCreatorGame", {
            Current: tt.current
          }),
          children: [(0, kt.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, kt.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: tt.name
            }), (0, kt.jsx)(mt, {}), (0, kt.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === tt.total ? ht("achievements:creatorUnlockedCount", {
                count: tt.unlocked.toLocaleString(bt)
              }) : ht("achievements:unlockedCount", {
                unlocked: tt.unlocked.toLocaleString(bt),
                total: tt.total.toLocaleString(bt)
              })
            })]
          }), tt.achievements.map((tt => (0, kt.jsx)(rt, {
            view: tt
          }, tt.key)))]
        }, tt.scope)))]
      })
    }

    function Ot(tt) {
      let {
        snapshot: pt
      } = tt;
      const {
        t: ht
      } = (0, At.A)();
      return 0 === (0, et.f)(pt).length ? null : (0, kt.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, kt.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: ht("achievements:creatorGames")
        }), (0, kt.jsx)(Tt, {
          snapshot: pt
        })]
      })
    }

    function rt(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, At.A)(), et = null === pt.unlockedAt;
      return (0, kt.jsxs)("div", {
        className: Rt()("AchievementRow", {
          Locked: et
        }),
        children: [(0, kt.jsx)(bt.e, {
          className: "AchievementRowIcon",
          scope: pt.scope,
          id: pt.id,
          locked: et
        }), (0, kt.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, kt.jsx)("span", {
            className: "AchievementRowTitle",
            children: pt.title
          }), (0, kt.jsx)("span", {
            className: "AchievementRowDescription",
            children: pt.description
          }), (0, kt.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [pt.progress && (0, kt.jsx)(Ut.b, {
              value: pt.progress.value,
              target: pt.progress.target
            }), null !== pt.unlockedAt && (0, kt.jsx)("span", {
              children: ht("achievements:unlockedOn", {
                date: (0, Gt.d)(Lt.code, pt.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45820: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(40255),
      bt = ht(1418),
      Ut = ht(1679),
      Gt = ht(40239),
      et = ht(1504);

    function kt(tt) {
      let {
        level: pt,
        totalXp: ht,
        wide: Lt = !1
      } = tt;
      const {
        t: kt,
        selectedLanguage: mt
      } = (0, bt.A)();
      if (!At.c) return null;
      const Tt = mt.code,
        Ot = (0, Gt.O)(kt, Tt, pt);
      let rt;
      return Lt ? rt = Ot : void 0 !== ht && (rt = kt("achievements:xp", {
        xp: ht.toLocaleString(Tt)
      })), (0, et.jsxs)("div", {
        className: Rt()("AchievementLevelChip", {
          Wide: Lt
        }),
        title: Ot,
        children: [(0, et.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, At.d)(pt.level)
          },
          children: [(0, et.jsx)(Ut.e, {
            name: "trophy"
          }), kt("achievements:accountLevel", {
            level: pt.level.toLocaleString(Tt)
          })]
        }), (Lt || void 0 !== rt) && (0, et.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Lt && (0, et.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, et.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * pt.xpIntoLevel / pt.xpForNextLevel + "%"
              }
            })
          }), void 0 !== rt && (0, et.jsx)("span", {
            className: "AchievementLevelChipText",
            children: rt
          })]
        })]
      })
    }
  },
  45830: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt
    });
    const Lt = 64;
    var Rt = ht(1823),
      At = ht(1348),
      bt = ht(4827),
      Ut = ht(40250);
    async function Gt(tt) {
      const pt = await At.userContextManager.getCurrentUserContext(),
        ht = [];
      try {
        for (let At = 0; At < tt.length; At += Lt) {
          const Ut = {
              achKeys: tt.slice(At, At + Lt)
            },
            Gt = await Rt.d.makeSocialApiRequest("/social/claim-achievements", pt, Ut, {
              retries: 0
            });
          if (ht.push(...Gt.achClaimed), Gt.achPass) {
            const {
              achPassSeasonId: tt,
              achPassXp: ht,
              achPassGainedXp: Lt
            } = Gt.achPass;
            bt.c.noteClaimedXp(pt, tt, ht, Lt)
          }
        }
      } finally {
        (0, Ut.c)()
      }
      return ht
    }
  },
  45783: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt,
      d: () => kt
    });
    var Lt = ht(64),
      Rt = ht(1823),
      At = ht(1348),
      bt = ht(40250);
    let Ut = 0;
    const Gt = new Set;

    function et(tt) {
      Ut = tt;
      for (const pt of Gt) pt()
    }

    function kt() {
      const [tt, pt] = (0, Lt.useState)(Ut > 0);
      return (0, Lt.useEffect)((() => {
        const tt = () => {
          pt(Ut > 0)
        };
        return tt(), Gt.add(tt), () => {
          Gt.delete(tt)
        }
      }), []), tt
    }
    async function mt(tt) {
      et(Ut + 1);
      try {
        const pt = {
            achKeys: [...tt]
          },
          ht = await Rt.d.makeSocialApiRequest("/social/set-achievement-showcase", await At.userContextManager.getCurrentUserContext(), pt, {
            retries: 0
          });
        return (0, bt.c)(), ht.achShowcase
      } finally {
        et(Ut - 1)
      }
    }
  },
  45817: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      f: () => At
    });
    var Lt = ht(4129);

    function Rt(tt, pt) {
      let ht = 0;
      for (const At in tt.unlocks) {
        var Rt;
        (null === (Rt = (0, Lt.k)(At)) || void 0 === Rt ? void 0 : Rt.scope) === pt && ht++
      }
      return ht
    }

    function At(tt) {
      const {
        creatorSet: pt
      } = tt, ht = [];
      if (pt) {
        const {
          scope: At,
          name: bt
        } = pt.game, Ut = pt.achievements.map((pt => {
          const ht = (0, Lt.i)(At, pt.id),
            Rt = Object.hasOwn(tt.unlocks, ht) ? tt.unlocks[ht] : null,
            bt = Object.hasOwn(tt.counters, ht) ? tt.counters[ht] : 0;
          return {
            key: ht,
            scope: At,
            id: pt.id,
            title: pt.title,
            description: pt.description,
            unlockedAt: Rt,
            progress: null === Rt && void 0 !== pt.target ? {
              value: Math.min(bt, pt.target),
              target: pt.target
            } : null
          }
        }));
        ht.push({
          scope: At,
          name: bt,
          current: !0,
          unlocked: Rt(tt, At),
          total: Ut.length,
          achievements: [...Ut.filter((tt => null !== tt.unlockedAt)), ...Ut.filter((tt => null === tt.unlockedAt))]
        })
      }
      for (const Lt of tt.creatorGames) Lt.scope !== (null === pt || void 0 === pt ? void 0 : pt.game.scope) && ht.push({
        scope: Lt.scope,
        name: Lt.name,
        current: !1,
        unlocked: Rt(tt, Lt.scope),
        total: null,
        achievements: []
      });
      return ht
    }

    function bt(tt, pt) {
      const ht = (0, Lt.k)(pt);
      if (!ht || !(0, Lt.j)(ht.scope)) return null;
      const [Rt] = At(tt), bt = null !== Rt && void 0 !== Rt && Rt.current && Rt.scope === ht.scope ? Rt.achievements.find((tt => tt.key === pt)) : void 0;
      return bt ? {
        ...bt,
        gameName: Rt.name
      } : null
    }
  },
  45772: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      e: () => Gt
    });
    var Lt = ht(64),
      Rt = ht(1823),
      At = ht(1345);
    const bt = 6e4;
    let Ut = null;

    function Gt() {
      const {
        userContext: tt,
        isUserContextUpdating: pt
      } = (0, At.d)(), [ht, Gt] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (pt) return;
        let ht = !0;
        return Gt(null),
          function(tt, pt) {
            var ht;
            if ((null === (ht = Ut) || void 0 === ht ? void 0 : ht.userContext) === tt && pt - Ut.requestedAtMs < bt) return Ut.response;
            const Lt = Rt.d.makeSocialApiRequest("/social/get-friends-achievements", tt, {}),
              At = {
                userContext: tt,
                response: Lt,
                requestedAtMs: pt
              };
            return Ut = At, Lt.catch((() => {
              Ut === At && (Ut = null)
            })), Lt
          }(tt, Date.now()).then((tt => {
            ht && null !== tt.achHeld && Gt(tt)
          })).catch((tt => {
            console.error("Failed to load friends' achievements", tt)
          })), () => {
            ht = !1
          }
      }), [pt, tt]), ht
    }
    let et = null;

    function kt(tt, pt) {
      if (et) return et(pt);
      const ht = {
        achKey: pt
      };
      return Rt.d.makeSocialApiRequest("/social/get-achievement-friends", tt, ht).then((tt => tt.achFriends))
    }
  },
  45824: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et,
      f: () => kt,
      h: () => mt
    });
    var Lt = ht(64),
      Rt = ht(40227),
      At = ht(45731),
      bt = ht(45830),
      Ut = ht(45783),
      Gt = ht(45756);
    const et = {
        saveShowcase: Ut.b,
        claim: bt.e
      },
      kt = {
        achAll: !0
      };

    function mt(tt, pt) {
      const [ht, bt] = (0, Lt.useState)(null), Ut = (0, Lt.useRef)(tt);
      (0, Lt.useEffect)((() => {
        Ut.current = tt
      }), [tt]);
      const et = (0, Lt.useMemo)((() => {
        var pt;
        if (null === tt || void 0 === tt || !tt.achView || !tt.achAll) return null;
        const Lt = (null === ht || void 0 === ht ? void 0 : ht.over) === tt ? ht : null,
          bt = null === (pt = tt.achOwnClaimable) || void 0 === pt ? void 0 : pt.filter((tt => !(null !== Lt && void 0 !== Lt && Lt.claimed.includes(tt))));
        let Ut;
        if (bt && tt.achOwnAll) Ut = function(tt, pt, ht) {
          var Lt;
          const Rt = {
            ...pt.achClaims
          };
          for (const At of Object.keys(pt.achUnlocks)) Object.hasOwn(Rt, At) || ht.includes(At) || (Rt[At] = 0);
          return (0, At.d)({
            hasRecord: (null !== (Lt = tt.achView.achXp) && void 0 !== Lt ? Lt : 0) > 0 || Object.keys(pt.achUnlocks).length > 0,
            releasedScopes: tt.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: pt.achUnlocks,
            claims: Rt,
            counters: pt.achCounters,
            showcase: tt.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(tt, tt.achOwnAll, bt);
        else {
          const pt = (0, Gt.b)(tt.achView, tt.achAll, tt.achReleasedScopes);
          Ut = bt ? function(tt, pt) {
            const ht = {
              ...tt.claims
            };
            for (const Rt of pt) delete ht[Rt];
            const Lt = pt.filter((tt => Rt.g.isClaimableIn(tt, [])));
            return {
              ...tt,
              hasRecord: tt.xp > 0 || Object.keys(tt.unlocks).length > 0,
              claims: ht,
              unclaimed: pt,
              claimable: Lt
            }
          }(pt, bt) : pt
        }
        return null !== Lt && void 0 !== Lt && Lt.showcase ? {
          ...Ut,
          showcase: Lt.showcase
        } : Ut
      }), [tt, ht]);
      if (!pt) return {
        snapshot: et,
        saveShowcase: null,
        claims: null
      };
      const kt = tt => {
          const pt = Ut.current;
          pt && bt((ht => tt((null === ht || void 0 === ht ? void 0 : ht.over) === pt ? ht : {
            over: pt,
            showcase: null,
            claimed: []
          })))
        },
        mt = async tt => {
          if (tt.length > 0) {
            const ht = await pt.claim(tt);
            kt((tt => ({
              ...tt,
              claimed: [...tt.claimed, ...ht]
            })))
          }
        };
      return {
        snapshot: et,
        saveShowcase: async tt => {
          const ht = await pt.saveShowcase(tt);
          kt((tt => ({
            ...tt,
            showcase: ht
          })))
        },
        claims: {
          claim: mt,
          claimAll: () => {
            var tt;
            return mt(null !== (tt = null === et || void 0 === et ? void 0 : et.claimable) && void 0 !== tt ? tt : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);