export const id = 328;
export const ids = [328];
export const modules = {
  42288: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => Uw
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(40062),
      YT = NT(1414),
      GT = NT(1763),
      oT = NT(6542),
      VT = NT(42297),
      hT = NT(433),
      mT = NT(40041),
      WT = NT(40056),
      BT = NT(1513);
    const FT = (0, dT.memo)((function(TT) {
      let {
        badge: wT,
        rarities: NT,
        picked: dT,
        onPick: yT,
        dragProps: xT,
        endsIn: GT = null,
        caption: oT = null
      } = TT;
      const {
        t: hT,
        selectedLanguage: FT
      } = (0, YT.G)(), {
        face: RT
      } = wT, ST = wT.tiers.length > 1, AT = NT.get(RT.key), DT = (0, VT.g)(wT), MT = null !== DT, uT = [(0, WT.B)(hT, RT), ...AT ? [(0, WT.r)(hT, FT.code, AT)] : [], ...MT ? [hT("achievements:toClaimTag")] : [], ...GT ? [(0, WT.o)(hT, FT.code, GT)] : [], ...null !== oT ? [oT] : []].join(" \xb7 ");
      return (0, BT.jsxs)("button", {
        ...xT,
        type: "button",
        className: rT()("AchievementCabinetBadge", {
          Picked: dT,
          ToClaim: MT
        }),
        "aria-pressed": dT,
        title: uT,
        onClick: TT => {
          yT(wT.key, TT.currentTarget)
        },
        children: [(0, BT.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, BT.jsx)(mT.d, {
            scope: RT.scope,
            id: RT.id,
            locked: null === RT.unlockedAt,
            hidden: RT.hidden,
            lockBadge: !1
          }), DT && (0, BT.jsx)("span", {
            className: rT()("AchievementCabinetBadgeClaim", {
              Here: DT.here
            })
          }), GT && (0, BT.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, WT.z)(hT, FT.code, GT)
          }), ST && (0, BT.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: wT.tiers.map((TT => (0, BT.jsx)("span", {
              className: rT()("AchievementCabinetBadgeTier", {
                Earned: null !== TT.unlockedAt,
                ToClaim: TT.toClaim
              })
            }, TT.key)))
          })]
        }), null !== oT && (0, BT.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: oT
        })]
      })
    }), RT);

    function RT(TT, wT) {
      let {
        endsIn: NT = null,
        ...dT
      } = TT, {
        endsIn: yT = null,
        ...rT
      } = wT;
      return (0, hT.sd)(dT, rT) && (0, hT.sd)(NT, yT)
    }
    var ST = NT(1828),
      AT = NT(1734),
      DT = NT(42312),
      MT = NT(42315),
      uT = NT(706),
      fT = NT(147);
    const kT = 5;

    function XT(TT, wT) {
      return null !== wT && TT.achName.toLowerCase() === wT.toLowerCase()
    }
    var UT = NT(5173),
      lT = NT(4651),
      bT = NT(1337),
      gT = NT(2051),
      eT = NT(42321);

    function LT(TT) {
      let {
        friends: wT,
        achievementKey: NT,
        companion: yT
      } = TT;
      const {
        t: xT,
        selectedLanguage: oT
      } = (0, YT.G)(), {
        userContext: VT
      } = (0, bT.b)(), [hT, mT] = (0, dT.useState)(null), [WT, FT] = (0, dT.useState)(null), RT = (0, dT.useRef)(!0);
      (0, dT.useEffect)((() => (RT.current = !0, () => {
        RT.current = !1
      })), []);
      const ST = function(TT, wT, NT) {
        const dT = (0, fT.b)(TT.achHeld, wT);
        if (!dT) return null;
        const yT = dT.achNamed.map((wT => TT.achFriends[wT]));
        null !== dT.achWith && (yT.push(TT.achFriends[dT.achWith]), yT.sort(((TT, wT) => TT.achName.localeCompare(wT.achName))));
        const rT = TT => XT(TT, NT),
          xT = yT.some(rT),
          YT = xT ? dT.achCount - 1 : dT.achCount;
        return 0 === YT ? null : {
          count: YT,
          named: yT.filter((TT => !rT(TT))).slice(0, kT),
          others: xT
        }
      }(wT, NT, yT);
      if (!ST) return null;
      const AT = (null === hT || void 0 === hT ? void 0 : hT.key) === NT ? function(TT, wT) {
          return TT.filter((TT => !XT(TT, wT)))
        }(hT.friends, yT) : null,
        DT = AT && AT.length > 0 ? AT : null,
        MT = null !== DT && void 0 !== DT ? DT : ST.named,
        uT = DT ? 0 : ST.count - ST.named.length,
        UT = DT ? DT.length : ST.count;
      return (0, BT.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, BT.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, BT.jsx)(GT.d, {
            name: "user-group"
          }), ET(xT, UT.toLocaleString(oT.code), 1 === UT, ST.others)]
        }), MT.length > 0 && (0, BT.jsxs)("span", {
          className: rT()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== DT
          }),
          children: [MT.map((TT => (0, BT.jsx)(iT, {
            friend: TT
          }, TT.achName))), uT > 0 && (0, BT.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: WT === NT,
            onClick: () => {
              if (WT === NT) return;
              const TT = NT;
              FT(TT), (0, eT.e)(VT, TT).then((wT => {
                RT.current && wT && wT.length > 0 && mT({
                  key: TT,
                  friends: wT
                })
              })).catch((TT => {
                console.error("Failed to load an achievement's friends", TT), RT.current && gT.f.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                RT.current && FT((wT => wT === TT ? null : wT))
              }))
            },
            children: xT("achievements:friendsMore", {
              count: uT.toLocaleString(oT.code)
            })
          })]
        })]
      })
    }

    function ET(TT, wT, NT, dT) {
      return dT ? NT ? TT("achievements:otherFriendsHaveOne") : TT("achievements:otherFriendsHaveMany", {
        count: wT
      }) : NT ? TT("achievements:friendsHaveOne") : TT("achievements:friendsHaveMany", {
        count: wT
      })
    }

    function iT(TT) {
      let {
        friend: wT
      } = TT;
      const NT = (0, dT.useRef)(null);
      return (0, dT.useEffect)((() => () => {
        lT.b.release(NT)
      }), []), (0, BT.jsx)("button", {
        ref: NT,
        type: "button",
        className: "AchievementFriendName",
        [lT.e]: !0,
        onClick: () => {
          const TT = (0, UT.c)(wT.achName);
          lT.b.toggle(NT, {
            playerSocialPreview: null !== TT && void 0 !== TT ? TT : cT(wT),
            isFriend: !0,
            showLocation: void 0 !== TT,
            anchor: NT.current
          })
        },
        children: wT.achName
      })
    }

    function cT(TT) {
      return {
        isError: !1,
        name: TT.achName,
        urlId: TT.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: uT.c,
        location: {
          status: "offline"
        }
      }
    }
    var KT = NT(42323),
      jT = NT(42329),
      PT = NT(42333),
      qT = NT(42341),
      zT = NT(1501);

    function sT(TT) {
      let {
        badge: wT,
        snapshot: NT,
        context: yT,
        shownKey: xT,
        onShowTier: hT,
        onClose: FT,
        nowMs: RT
      } = TT;
      const {
        t: AT,
        selectedLanguage: uT
      } = (0, YT.G)(), fT = (0, VT.r)(wT, xT), kT = (0, VT.n)(wT, fT), XT = null === fT.unlockedAt, UT = (0, WT.i)(AT, fT), lT = XT ? fT : wT.next, bT = null === lT || null === lT.countsIn || lT.hidden ? null : (0, WT.e)(AT, lT.countsIn, lT.scope, lT.countsInMaxPerMinute), gT = yT.rarities.get(fT.key), eT = XT || fT.toClaim ? (0, WT.N)(AT, uT.code, fT.xp) : null, ET = (0, KT.l)(AT, uT.code, fT, RT), iT = (0, dT.useRef)(null), cT = (0, dT.useRef)(null), {
        after: jT
      } = (0, oT.f)(iT, "y", fT.key), PT = (0, dT.useRef)(!0);
      return (0, dT.useEffect)((() => {
        var TT;
        null === xT || PT.current || (null === (TT = cT.current) || void 0 === TT || TT.focus());
        PT.current = !1
      }), [xT]), (0, BT.jsxs)(zT.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: iT,
        className: rT()("AchievementCabinetDetail", (0, MT.h)(fT.difficulty), {
          MoreBelow: jT
        }),
        children: [(0, BT.jsx)(ST.Q, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: AT("notifications:close"),
          onClick: FT,
          children: (0, BT.jsx)(GT.d, {
            name: "xmark"
          })
        }), (0, BT.jsxs)("div", {
          ref: cT,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, BT.jsx)(mT.d, {
            className: "AchievementCabinetDetailIcon",
            scope: fT.scope,
            id: fT.id,
            locked: XT,
            hidden: fT.hidden
          }), (0, BT.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, BT.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, WT.B)(AT, fT)
            }), (0, BT.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, BT.jsx)("span", {
                children: (0, WT.u)(AT, fT.scope)
              }), fT.tier && (0, BT.jsx)("span", {
                children: (0, WT.y)(AT, fT.tier)
              }), (0, BT.jsx)(MT.e, {
                difficulty: fT.difficulty
              }), null !== eT && (0, BT.jsx)("span", {
                children: eT
              }), fT.toClaim && (0, BT.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: AT("achievements:toClaimTag")
              }), null !== ET && (0, BT.jsx)("span", {
                children: ET
              })]
            })]
          })]
        }), (UT || null !== bT) && (0, BT.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [UT, null !== bT && (0, BT.jsx)(nT, {
            text: bT
          })]
        }), (0, BT.jsx)(aT, {
          view: fT
        }), gT && (0, BT.jsx)(qT.e, {
          rarity: gT
        }), null !== fT.companion && (0, BT.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, BT.jsx)(GT.d, {
            name: "user-group"
          }), AT("achievements:earnedWith", {
            name: fT.companion
          })]
        }), yT.friends && (0, BT.jsx)(LT, {
          friends: yT.friends,
          achievementKey: fT.key,
          companion: fT.companion
        }), (yT.claims || yT.saveShowcase) && (0, BT.jsxs)("div", {
          className: rT()("AchievementCabinetDetailActions", {
            Hidden: XT
          }),
          children: [yT.claims && (0, BT.jsx)(DT.i, {
            badge: wT,
            claims: yT.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== wT.face.unlockedAt && yT.saveShowcase && (0, BT.jsx)(vT, {
            badge: wT,
            snapshot: NT,
            save: yT.saveShowcase
          })]
        }), kT.length > 0 && (0, BT.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: kT.map((TT => (0, BT.jsx)("li", {
            children: (0, BT.jsx)(pT, {
              view: TT,
              next: TT === wT.next,
              onPick: () => {
                hT(TT.key)
              }
            })
          }, TT.key)))
        })]
      })
    }

    function aT(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, YT.G)();
      return null !== wT.unlockedAt ? (0, BT.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: wT.undated ? NT("achievements:earned") : NT("achievements:unlockedOn", {
          date: (0, WT.c)(dT.code, wT.unlockedAt)
        })
      }) : wT.hidden ? (0, BT.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: NT("achievements:secretProgress")
      }) : wT.progress && (0, BT.jsx)(PT.e, {
        value: wT.progress.value,
        target: wT.progress.target
      })
    }

    function pT(TT) {
      let {
        view: wT,
        next: NT,
        onPick: dT
      } = TT;
      const {
        t: yT,
        selectedLanguage: xT
      } = (0, YT.G)(), GT = null === wT.unlockedAt, oT = GT ? (0, WT.N)(yT, xT.code, wT.xp) : wT.undated ? yT("achievements:earned") : (0, WT.c)(xT.code, wT.unlockedAt);
      return (0, BT.jsxs)("button", {
        type: "button",
        className: rT()("AchievementCabinetTier", (0, MT.h)(wT.difficulty), {
          Locked: GT,
          Next: NT
        }),
        onClick: dT,
        children: [(0, BT.jsx)(mT.d, {
          scope: wT.scope,
          id: wT.id,
          locked: GT,
          hidden: wT.hidden,
          lockBadge: !1
        }), (0, BT.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, BT.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, BT.jsx)("span", {
              children: (0, WT.B)(yT, wT)
            }), (0, BT.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, BT.jsx)(MT.e, {
                difficulty: wT.difficulty
              }), null !== oT && (0, BT.jsxs)("span", {
                children: [oT, wT.toClaim && (0, BT.jsxs)(BT.Fragment, {
                  children: [" \xb7 ", (0, BT.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: yT("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, BT.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, WT.i)(yT, wT)
          }), NT && (0, BT.jsx)(aT, {
            view: wT
          })]
        })]
      })
    }

    function nT(TT) {
      let {
        text: wT
      } = TT;
      return (0, BT.jsx)(AT.e, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, BT.jsx)("div", {
          className: "CircleInfoTooltip",
          children: wT
        }),
        children: (0, BT.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": wT,
          children: (0, BT.jsx)(GT.d, {
            name: "circle-question"
          })
        })
      })
    }

    function vT(TT) {
      let {
        badge: wT,
        snapshot: NT,
        save: yT
      } = TT;
      const {
        t: rT
      } = (0, YT.G)(), [oT, hT] = (0, dT.useState)(!1), mT = (0, jT.g)(), [WT, FT] = (0, dT.useState)(null), RT = TT => (0, VT.b)(wT, TT), DT = NT.showcase.some(RT), MT = !DT && NT.showcase.length >= xT.f;
      return (0, BT.jsxs)(BT.Fragment, {
        children: [(0, BT.jsx)(AT.e, {
          tooltipInner: rT("achievements:showcaseFull"),
          hideTooltip: !MT,
          children: (0, BT.jsxs)(ST.W, {
            className: "AchievementCabinetDetailAction",
            active: DT,
            disabled: MT || oT || mT,
            onClick: () => {
              const TT = wT.face.key;
              hT(!0), FT(null), yT(DT ? NT.showcase.filter((TT => !RT(TT))) : [...NT.showcase, TT]).catch((wT => {
                console.warn("Couldn't save the achievement showcase", wT), FT(TT)
              })).finally((() => {
                hT(!1)
              }))
            },
            children: [(0, BT.jsx)(GT.d, {
              name: "star"
            }), rT(DT ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), WT === wT.face.key && (0, BT.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: rT("achievements:showcaseFailed")
        })]
      })
    }

    function JT(TT) {
      let {
        groups: wT,
        rarities: NT,
        picked: dT,
        onPick: yT,
        dragProps: rT
      } = TT;
      const {
        t: xT,
        selectedLanguage: GT
      } = (0, YT.G)();
      return (0, BT.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, BT.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, BT.jsx)("span", {
            children: xT("achievements:limitedTime")
          })
        }), wT.map((TT => {
          var wT;
          let {
            set: YT,
            badges: oT
          } = TT;
          return (0, BT.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [YT && (0, BT.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, WT.u)(xT, YT.scope)
            }), (0, BT.jsx)(zT.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: oT.map((TT => {
                const wT = (0, KT.p)(TT.face.definition);
                return (0, BT.jsx)(FT, {
                  badge: TT,
                  rarities: NT,
                  picked: TT === dT,
                  onPick: yT,
                  dragProps: rT(TT),
                  caption: null === wT ? null : (0, WT.d)(GT.code, wT)
                }, TT.key)
              }))
            })]
          }, null !== (wT = null === YT || void 0 === YT ? void 0 : YT.scope) && void 0 !== wT ? wT : "")
        }))]
      })
    }
    var OT = NT(42348),
      CT = NT(42303),
      ZT = NT(42356);
    const IT = (0, dT.memo)((function(TT) {
      let {
        snapshot: wT,
        sets: NT,
        onPick: yT,
        onCreatorGames: xT
      } = TT;
      const {
        t: GT
      } = (0, YT.G)(), VT = (0, ZT.h)(wT), hT = (0, dT.useRef)(null), mT = `${NT.map((TT=>TT.scope)).join()}/${VT.length>0}`, {
        before: FT,
        after: RT
      } = (0, oT.f)(hT, "x", mT), ST = (TT, wT) => {
        const NT = hT.current,
          dT = TT * NT.clientWidth * .75,
          yT = (0, oT.b)(NT, "x", NT.scrollLeft + dT),
          rT = TT < 0 ? NT.firstElementChild : NT.lastElementChild;
        (TT < 0 ? !yT.before : !yT.after) && rT instanceof HTMLElement && document.activeElement === wT && wT.matches(":focus-visible") && rT.focus({
          preventScroll: !0
        }), NT.scrollBy({
          left: dT,
          behavior: "smooth"
        })
      };
      return (0, BT.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [FT && (0, BT.jsx)(tT, {
          direction: -1,
          onClick: ST
        }), (0, BT.jsxs)("div", {
          ref: hT,
          className: rT()("AchievementSetPicker", {
            FadeBefore: FT,
            FadeAfter: RT
          }),
          children: [NT.map((TT => {
            const NT = (0, CT.v)(wT, TT);
            return (0, BT.jsx)(QT, {
              name: (0, WT.u)(GT, TT.scope),
              count: GT("achievements:unlockedCount", {
                unlocked: NT.unlocked,
                total: NT.total
              }),
              toClaim: NT.toClaim,
              mastered: NT.mastered,
              onClick: () => {
                yT(TT.scope)
              }
            }, TT.scope)
          })), VT.length > 0 && (0, BT.jsx)(QT, {
            name: GT("achievements:creatorGames"),
            count: GT("achievements:creatorUnlockedCount", {
              count: VT.reduce(((TT, wT) => TT + wT.unlocked), 0)
            }),
            mastered: !1,
            onClick: xT
          })]
        }), RT && (0, BT.jsx)(tT, {
          direction: 1,
          onClick: ST
        })]
      })
    }));

    function tT(TT) {
      let {
        direction: wT,
        onClick: NT
      } = TT;
      const {
        t: dT
      } = (0, YT.G)();
      return (0, BT.jsx)("button", {
        type: "button",
        className: rT()("AchievementSetPickerArrow", wT < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": dT(wT < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: TT => {
          NT(wT, TT.currentTarget)
        },
        children: (0, BT.jsx)(GT.d, {
          name: wT < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function QT(TT) {
      let {
        name: wT,
        count: NT,
        toClaim: dT = 0,
        mastered: yT,
        onClick: xT
      } = TT;
      const {
        t: GT,
        selectedLanguage: oT
      } = (0, YT.G)(), VT = GT("achievements:toClaim", {
        count: dT.toLocaleString(oT.code)
      });
      return (0, BT.jsxs)("div", {
        ...(0, ST.ab)({
          focusOnClick: !1
        }),
        className: rT()("AchievementSetPickerChip", {
          Mastered: yT
        }),
        onClick: xT,
        children: [(0, BT.jsx)("span", {
          className: "AchievementSetPickerName",
          children: wT
        }), (0, BT.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: NT
        }), dT > 0 && (0, BT.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: VT,
          "aria-label": VT,
          children: dT.toLocaleString(oT.code)
        })]
      })
    }

    function HT(TT, wT, NT) {
      const dT = [...TT];
      return NT < dT.length ? [dT[wT], dT[NT]] = [dT[NT], dT[wT]] : dT.push(...dT.splice(wT, 1)), dT
    }

    function Tw(TT, wT, NT) {
      let dT;
      if ("shelf" === wT.from) {
        if (null === wT.badge.face.unlockedAt || "off" === NT) return null;
        dT = function(TT, wT, NT) {
          const dT = TT.findIndex((TT => (0, VT.b)(wT, TT))),
            yT = [...TT];
          return -1 !== dT ? (yT[dT] = wT.face.key, HT(yT, dT, NT)) : (NT < yT.length ? yT[NT] = wT.face.key : yT.push(wT.face.key), yT)
        }(TT, wT.badge, NT)
      } else {
        if (wT.index < 0 || wT.index >= TT.length) return null;
        const {
          index: yT
        } = wT;
        dT = "off" === NT ? TT.filter(((TT, wT) => wT !== yT)) : HT(TT, yT, NT)
      }
      return dT.length === TT.length && dT.every(((wT, NT) => wT === TT[NT])) || dT.length > xT.f ? null : dT
    }
    const ww = 400,
      Nw = 8,
      dw = 24,
      yw = 48,
      rw = .84,
      xw = 50,
      Yw = "data-achievement-drop",
      Gw = {
        phase: "idle"
      },
      ow = {
        type: "none"
      };

    function Vw(TT, wT) {
      return {
        state: TT,
        effect: wT
      }
    }

    function hw(TT) {
      return Vw(Gw, "dragging" === TT.phase ? {
        type: "cancel"
      } : "pending" === TT.phase ? {
        type: "release"
      } : ow)
    }

    function mw(TT, wT, NT) {
      return Math.hypot(wT - TT.startX, NT - TT.startY) > Nw
    }

    function Ww(TT) {
      return String(TT)
    }
    var Bw = NT(11603);
    const Fw = 600,
      Rw = 150;

    function Sw(TT, wT) {
      var NT, dT, yT;
      return "off" === (yT = null === (NT = document.elementFromPoint(TT, wT)) || void 0 === NT || null === (dT = NT.closest(`[${Yw}]`)) || void 0 === dT ? void 0 : dT.getAttribute(Yw)) || "row" === yT ? yT : null !== yT && void 0 !== yT && /^\d+$/.test(yT) ? Number(yT) : null
    }

    function Aw(TT) {
      const wT = new AbortController;
      window.addEventListener("click", (NT => {
        NT.target instanceof Node && TT.contains(NT.target) && (NT.preventDefault(), NT.stopPropagation()), wT.abort()
      }), {
        capture: !0,
        signal: wT.signal
      }), setTimeout((() => {
        wT.abort()
      }), Fw)
    }

    function Dw(TT, wT, NT, dT, yT, rT, xT) {
      let YT, GT = Gw,
        oT = 0,
        VT = 0,
        hT = null,
        mT = {
          x: TT.clientX,
          y: TT.clientY
        },
        WT = !1,
        BT = !1;
      const FT = new AbortController,
        RT = TT.target instanceof Node && TT.target !== wT ? TT.target : null;
      null === RT || void 0 === RT || RT.addEventListener("touchmove", yT, {
        passive: !1,
        signal: FT.signal
      });
      const ST = () => {
          if (null === hT) return null;
          const TT = (wT = mT.x, NT = mT.y, dT = hT.height, {
            x: wT,
            y: NT - dw - dT / 2
          });
          var wT, NT, dT;
          hT.moveTo(TT.x, TT.y);
          const yT = Sw(TT.x, TT.y);
          return BT = "number" === typeof yT || "row" === yT, "row" === yT ? null : yT
        },
        AT = (TT, wT) => {
          mT = {
            x: TT,
            y: wT
          }, rT().over(NT, ST())
        },
        DT = TT => {
          const wT = TT - VT;
          if (VT = TT, oT = requestAnimationFrame(DT), null === dT || !WT || BT) return;
          const NT = dT.getBoundingClientRect(),
            yT = dT.scrollTop;
          dT.scrollTop += function(TT, wT, NT, dT) {
            const yT = Math.min(yw, (NT - wT) / 3);
            if (yT <= 0) return 0;
            const rT = TT < wT + yT ? -(wT + yT - TT) : TT > NT - yT ? TT - (NT - yT) : 0;
            if (0 === rT) return 0;
            const xT = Math.ceil(rw * Math.min(dT, xw) * Math.min(1, Math.abs(rT) / yT));
            return Math.sign(rT) * xT
          }(mT.y, NT.top, NT.bottom, wT), dT.scrollTop !== yT && AT(mT.x, mT.y)
        },
        MT = TT => {
          var NT;
          clearTimeout(YT), cancelAnimationFrame(oT), FT.abort(), null === (NT = hT) || void 0 === NT || NT.remove(), hT = null, TT && Aw(wT), xT()
        },
        uT = TT => {
          switch (TT.type) {
            case "none":
              return;
            case "wait":
              return void(YT = setTimeout((() => {
                fT({
                  type: "hold"
                })
              }), ww));
            case "release":
              return void MT(!1);
            case "pickUp":
              return Bw.g.play("badgePickedUp"), hT = function(TT) {
                var wT, NT;
                const dT = null !== (wT = TT.querySelector(".AchievementIcon")) && void 0 !== wT ? wT : TT,
                  yT = document.createElement("div");
                yT.className = "AchievementShowcaseTouchDragBadge", yT.style.fontSize = getComputedStyle(TT).fontSize, yT.append(dT.cloneNode(!0)), (null !== (NT = TT.closest(".AchievementCabinetView")) && void 0 !== NT ? NT : document.body).append(yT);
                const rT = yT.getBoundingClientRect();
                return {
                  height: rT.height,
                  moveTo: (TT, wT) => {
                    yT.style.transform = `translate(${TT-rT.left-rT.width/2}px, ${wT-rT.top-rT.height/2}px)`
                  },
                  remove: () => {
                    yT.remove()
                  }
                }
              }(wT), rT().pickUp(NT), AT(TT.x, TT.y), void(oT = requestAnimationFrame((TT => {
                VT = TT, DT(TT)
              })));
            case "drag":
              return WT = TT.moved, void AT(TT.x, TT.y);
            case "drop": {
              mT = {
                x: TT.x,
                y: TT.y
              };
              const wT = ST();
              return MT(!0), void rT().drop(NT, wT)
            }
            case "cancel":
              return MT(!0), void rT().cancel();
            case "tap":
              return MT(!1), rT().cancel(), wT.click(), void Aw(wT)
          }
        },
        fT = TT => {
          const wT = function(TT, wT) {
            switch (wT.type) {
              case "press": {
                if ("idle" !== TT.phase) return Vw(TT, ow);
                const {
                  pointerId: NT,
                  x: dT,
                  y: yT
                } = wT;
                return Vw({
                  phase: "pending",
                  pointerId: NT,
                  startX: dT,
                  startY: yT,
                  x: dT,
                  y: yT
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === TT.phase || wT.pointerId === TT.pointerId ? Vw(TT, ow) : hw(TT);
              case "move": {
                if ("idle" === TT.phase || wT.pointerId !== TT.pointerId) return Vw(TT, ow);
                const {
                  x: NT,
                  y: dT
                } = wT;
                if ("pending" === TT.phase) return mw(TT, NT, dT) ? hw(TT) : Vw({
                  ...TT,
                  x: NT,
                  y: dT
                }, ow);
                const yT = TT.moved || mw(TT, NT, dT);
                return Vw({
                  ...TT,
                  moved: yT
                }, {
                  type: "drag",
                  x: NT,
                  y: dT,
                  moved: yT
                })
              }
              case "hold":
                return "pending" !== TT.phase ? Vw(TT, ow) : Vw({
                  phase: "dragging",
                  pointerId: TT.pointerId,
                  startX: TT.startX,
                  startY: TT.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: TT.x,
                  y: TT.y
                });
              case "up":
                return "idle" === TT.phase || wT.pointerId !== TT.pointerId ? Vw(TT, ow) : "pending" === TT.phase ? Vw(Gw, {
                  type: "release"
                }) : Vw(Gw, TT.moved || mw(TT, wT.x, wT.y) ? {
                  type: "drop",
                  x: wT.x,
                  y: wT.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === TT.phase || void 0 !== wT.pointerId && wT.pointerId !== TT.pointerId ? Vw(TT, ow) : hw(TT)
            }
          }(GT, TT);
          GT = wT.state, uT(wT.effect)
        },
        {
          signal: kT
        } = FT;
      return window.addEventListener("pointerdown", (TT => {
        fT({
          type: "pointerDown",
          pointerId: TT.pointerId
        })
      }), {
        capture: !0,
        signal: kT
      }), window.addEventListener("pointermove", (TT => {
        fT({
          type: "move",
          pointerId: TT.pointerId,
          x: TT.clientX,
          y: TT.clientY
        })
      }), {
        signal: kT
      }), window.addEventListener("pointerup", (TT => {
        fT({
          type: "up",
          pointerId: TT.pointerId,
          x: TT.clientX,
          y: TT.clientY
        })
      }), {
        signal: kT
      }), window.addEventListener("pointercancel", (TT => {
        fT({
          type: "cancel",
          pointerId: TT.pointerId
        })
      }), {
        signal: kT
      }), window.addEventListener("contextmenu", (TT => {
        TT.preventDefault()
      }), {
        capture: !0,
        signal: kT
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && fT({
          type: "cancel"
        })
      }), {
        signal: kT
      }), window.addEventListener("blur", (() => {
        fT({
          type: "cancel"
        })
      }), {
        signal: kT
      }), fT({
        type: "press",
        pointerId: TT.pointerId,
        x: TT.clientX,
        y: TT.clientY
      }), {
        dispatch: fT,
        dragging: () => "dragging" === GT.phase
      }
    }

    function Mw(TT, wT, NT) {
      const [yT, rT] = (0, dT.useState)(null), [xT, YT] = (0, dT.useState)(null), [GT, oT] = (0, dT.useState)((() => window.matchMedia("(pointer: fine)").matches)), VT = (0, dT.useRef)(void 0), hT = (0, dT.useCallback)((() => {
        clearTimeout(VT.current), rT(null), YT(null)
      }), []), mT = function(TT, wT) {
        const NT = (0, dT.useRef)(wT);
        NT.current = wT;
        const yT = (0, dT.useRef)(null),
          rT = (0, dT.useCallback)((() => {
            var TT;
            null === (TT = yT.current) || void 0 === TT || TT.dispatch({
              type: "cancel"
            })
          }), []);
        (0, dT.useEffect)((() => rT), [rT]);
        const xT = (0, dT.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, dT.useEffect)((() => {
          const wT = TT.current;
          if (null === wT) return;
          const NT = new AbortController,
            {
              signal: dT
            } = NT;
          return wT.addEventListener("scroll", (() => {
            xT.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: dT
          }), wT.addEventListener("pointercancel", (() => {
            xT.current.swiped = !0
          }), {
            signal: dT
          }), window.addEventListener("pointerup", (() => {
            xT.current.swiped = !1
          }), {
            signal: dT
          }), () => {
            NT.abort()
          }
        }), [TT]);
        const YT = (0, dT.useCallback)((TT => {
            var wT;
            null !== (wT = yT.current) && void 0 !== wT && wT.dragging() && TT.cancelable && TT.preventDefault()
          }), []),
          GT = (0, dT.useCallback)((TT => {
            null === TT || void 0 === TT || TT.addEventListener("touchmove", YT, {
              passive: !1
            })
          }), [YT]);
        return {
          press: (0, dT.useCallback)(((wT, dT, rT) => {
            if (!wT.isPrimary || null !== yT.current) return;
            if (xT.current.swiped && performance.now() - xT.current.lastScrollAt < Rw) return;
            const GT = Dw(wT, dT, rT, TT.current, YT, (() => NT.current), (() => {
              yT.current === GT && (yT.current = null)
            }));
            yT.current = GT
          }), [TT, YT]),
          cancel: rT,
          scrollBlocker: GT
        }
      }(NT, {
        pickUp: rT,
        over: (wT, NT) => {
          YT(null !== NT && null !== Tw(TT, wT, NT) ? NT : null)
        },
        drop: (NT, dT) => {
          const yT = null === dT ? null : Tw(TT, NT, dT);
          hT(), null !== yT && (null === wT || void 0 === wT || wT(yT))
        },
        cancel: hT
      }), WT = TT.join("\n"), {
        cancel: BT
      } = mT;
      (0, dT.useEffect)((() => {
        BT(), clearTimeout(VT.current), rT(null), YT(null)
      }), [WT, BT]);
      const FT = wT => null === yT ? null : Tw(TT, yT, wT),
        RT = TT => ({
          [Yw]: Ww(TT),
          onDragOver: wT => {
            wT.stopPropagation(), null !== FT(TT) ? (wT.preventDefault(), wT.dataTransfer.dropEffect = "move", YT(TT)) : YT(null)
          },
          onDragLeave: wT => {
            (function(TT) {
              const {
                relatedTarget: wT,
                currentTarget: NT,
                clientX: dT,
                clientY: yT
              } = TT;
              if (wT instanceof Node) return !NT.contains(wT);
              const rT = NT.getBoundingClientRect();
              return dT < rT.left || dT >= rT.right || yT < rT.top || yT >= rT.bottom
            })(wT) && YT((wT => wT === TT ? null : wT))
          },
          onDrop: NT => {
            NT.preventDefault(), NT.stopPropagation();
            const dT = FT(TT);
            hT(), null !== dT && (null === wT || void 0 === wT || wT(dT))
          }
        }),
        {
          press: ST,
          scrollBlocker: AT
        } = mT,
        DT = (0, dT.useCallback)((TT => ({
          ref: AT,
          draggable: GT,
          onPointerDown: wT => {
            oT("mouse" === wT.pointerType), "mouse" !== wT.pointerType && ST(wT.nativeEvent, wT.currentTarget, TT)
          },
          onDragStart: wT => {
            ! function(TT) {
              TT.dataTransfer.effectAllowed = "move", TT.dataTransfer.setData("text/plain", "")
            }(wT), clearTimeout(VT.current), VT.current = setTimeout((() => {
              rT(TT)
            }))
          },
          onDragEnd: hT
        })), [AT, GT, ST, hT]),
        MT = (0, dT.useMemo)((() => {
          const TT = new WeakMap;
          return wT => {
            let NT = TT.get(wT);
            return void 0 === NT && (NT = DT({
              from: "shelf",
              badge: wT
            }), TT.set(wT, NT)), NT
          }
        }), [DT]);
      return {
        shelfBadge: TT => null !== wT && null !== TT.face.unlockedAt ? MT(TT) : void 0,
        slot: (TT, NT) => ({
          props: null === wT ? {} : {
            ...NT ? DT({
              from: "showcase",
              index: TT
            }) : {},
            ...RT(TT)
          },
          dragged: "showcase" === (null === yT || void 0 === yT ? void 0 : yT.from) && yT.index === TT,
          target: null !== FT(TT),
          over: xT === TT
        }),
        row: () => null === wT ? {} : {
          [Yw]: Ww("row"),
          onDragOver: TT => {
            TT.stopPropagation(), YT(null)
          },
          onDrop: TT => {
            TT.stopPropagation()
          }
        },
        off: () => null === wT ? {} : RT("off")
      }
    }
    const uw = "(max-width: 600px)",
      fw = .6,
      kw = 120;

    function Xw(TT, wT) {
      return wT.offsetHeight + (parseFloat(getComputedStyle(TT).rowGap) || 0)
    }

    function Uw(TT) {
      let {
        snapshot: wT,
        context: NT,
        openOnKey: yT = null
      } = TT;
      const {
        t: hT,
        selectedLanguage: RT
      } = (0, YT.G)(), [ST, AT] = (0, dT.useState)(null), DT = (0, dT.useRef)(new Map), MT = (0, dT.useRef)(null), uT = (0, dT.useRef)(null), fT = (0, dT.useRef)(null), kT = (0, dT.useRef)(null), XT = (0, dT.useRef)(null), UT = (0, KT.s)(wT.shown.sets), lT = (0, dT.useMemo)((() => (0, VT.h)(wT, UT)), [wT, UT]), bT = lT.map((TT => TT.scope)).join(), gT = void 0 === wT.otherPlayer || null !== NT.saveShowcase, eT = function(TT, wT) {
        const [NT, yT] = (0, dT.useState)(null), rT = wT && !1 !== NT, {
          cabinet: xT,
          column: YT,
          showcase: GT,
          shelves: oT
        } = TT;
        (0, dT.useLayoutEffect)((() => {
          const TT = xT.current,
            wT = YT.current,
            NT = GT.current;
          if (null === TT || null === wT || null === NT) return;
          const dT = () => {
            const dT = window.matchMedia(uw).matches ? TT.clientHeight * fw : 0;
            yT(wT.clientHeight - dT - Xw(wT, NT) >= kw)
          };
          dT();
          const rT = new ResizeObserver(dT);
          return rT.observe(wT), rT.observe(NT), () => {
            rT.disconnect()
          }
        }), [xT, YT, GT, rT]);
        const VT = (0, dT.useRef)(null);
        return (0, dT.useLayoutEffect)((() => {
          if (null === NT) return;
          const TT = VT.current;
          if (VT.current = rT, !1 !== TT || !rT) return;
          const wT = YT.current,
            dT = GT.current,
            yT = oT.current,
            xT = null === yT || void 0 === yT ? void 0 : yT.querySelector(".AchievementCabinetBadge.Picked");
          if (wT && dT && yT && xT) {
            const TT = xT.getBoundingClientRect(),
              NT = yT.getBoundingClientRect().top - TT.top;
            NT > 0 && NT < Xw(wT, dT) + TT.height && (yT.scrollTop -= NT)
          }
        }), [YT, GT, oT, rT, NT]), rT
      }({
        cabinet: XT,
        column: fT,
        showcase: kT,
        shelves: uT
      }, gT && wT.showcase.length > 0), LT = (0, dT.useMemo)((() => (0, KT.h)(wT, UT)), [wT, UT]), {
        after: ET
      } = (0, oT.f)(uT, "y", `${bT}|${eT}|${LT.length>0}`), {
        saveShowcase: iT
      } = NT, cT = (0, jT.g)(), PT = Mw(wT.showcase, iT && !cT ? TT => {
        iT(TT).catch((TT => {
          console.warn("Couldn't save the achievement showcase", TT)
        }))
      } : null, uT), qT = (0, dT.useMemo)((() => lT.map((TT => ({
        set: TT,
        badges: (0, VT.o)(wT, TT, UT),
        mastered: (0, CT.v)(wT, TT, UT).mastered,
        retiresAtMs: (0, KT.q)(TT)
      })))), [wT, lT, UT]), aT = (0, dT.useMemo)((() => [...qT, ...LT].flatMap((TT => TT.badges))), [qT, LT]), [pT] = (0, dT.useState)((() => null !== yT && (0, VT.f)(aT, yT) ? yT : null)), [nT, vT] = (0, dT.useState)((() => {
        const TT = null === pT ? null : (0, VT.f)(aT, pT);
        return null === pT || null === TT || TT.face.key === pT ? null : {
          badgeKey: TT.key,
          tierKey: pT
        }
      })), [ZT, tT] = (0, dT.useState)(null !== pT), [QT, HT] = (0, dT.useState)((() => ({
        withRecord: wT.hasRecord,
        key: null !== pT && void 0 !== pT ? pT : (0, VT.m)(wT, qT[0].badges)
      })));
      !QT.withRecord && wT.hasRecord && HT({
        withRecord: !0,
        key: null !== pT && void 0 !== pT ? pT : (0, VT.m)(wT, qT[0].badges)
      }), (0, dT.useEffect)((() => {
        if (null === pT) return;
        const TT = requestAnimationFrame((() => {
          var TT;
          const wT = null === (TT = uT.current) || void 0 === TT ? void 0 : TT.querySelector(".AchievementCabinetBadge.Picked");
          null === wT || void 0 === wT || wT.scrollIntoView({
            block: window.matchMedia(uw).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(TT)
        }
      }), []);
      const Tw = null !== ST && void 0 !== ST ? ST : QT.key,
        ww = null === Tw ? null : (0, VT.f)(aT, Tw),
        Nw = (0, dT.useCallback)(((TT, wT) => {
          AT(TT), vT(null), tT(!0), null !== wT && window.matchMedia(uw).matches && requestAnimationFrame((() => {
            wT.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        dw = (0, dT.useCallback)((TT => {
          var wT, NT, dT;
          const yT = qT.find((wT => wT.set.scope === TT)).badges,
            rT = null !== (wT = (0, VT.i)(yT)) && void 0 !== wT ? wT : null === (NT = yT[0]) || void 0 === NT ? void 0 : NT.key;
          rT && (AT(rT), vT(null)), tT(!1), null === (dT = DT.current.get(TT)) || void 0 === dT || dT.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), [qT]),
        yw = (0, dT.useCallback)((() => {
          var TT;
          tT(!1), null === (TT = MT.current) || void 0 === TT || TT.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), []),
        rw = gT && (0, BT.jsxs)("div", {
          ...PT.row(),
          ref: kT,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: xT.f
          }, ((TT, NT) => {
            const dT = NT < wT.showcase.length ? (0, CT.d)(wT, wT.showcase[NT]) : null,
              yT = PT.slot(NT, null !== dT),
              xT = {
                ...yT.props,
                className: rT()("AchievementCabinetShowcaseSlot", {
                  Dragged: yT.dragged,
                  DropTarget: yT.target,
                  DropOver: yT.over
                })
              };
            return dT ? (0, BT.jsx)("button", {
              ...xT,
              type: "button",
              onClick: TT => {
                Nw(dT.key, eT ? null : TT.currentTarget)
              },
              children: (0, BT.jsx)(mT.d, {
                scope: dT.scope,
                id: dT.id,
                locked: !1
              })
            }, NT) : (0, BT.jsx)("span", {
              ...xT
            }, NT)
          })), (0, BT.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: hT("achievements:showcaseLabel")
          })]
        });
      return (0, BT.jsxs)("div", {
        ref: XT,
        className: rT()("AchievementCabinetView", {
          SheetOpen: ZT && null !== ww
        }),
        children: [(0, BT.jsx)(IT, {
          snapshot: wT,
          sets: lT,
          onPick: dw,
          onCreatorGames: yw
        }), (0, BT.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, BT.jsxs)("div", {
            ...PT.off(),
            ref: fT,
            className: "AchievementCabinetShelvesColumn",
            children: [eT && rw, (0, BT.jsxs)("div", {
              ref: uT,
              className: rT()("AchievementCabinetShelves", {
                MoreBelow: ET
              }),
              children: [!eT && rw, qT.map((TT => {
                let {
                  set: dT,
                  badges: yT,
                  mastered: rT,
                  retiresAtMs: xT
                } = TT;
                const YT = (0, CT.q)(wT, dT.scope),
                  oT = null === xT || rT ? null : (0, KT.b)(xT, UT);
                return (0, BT.jsxs)("section", {
                  ref: TT => {
                    TT ? DT.current.set(dT.scope, TT) : DT.current.delete(dT.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, BT.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [rT && (0, BT.jsx)(GT.d, {
                      name: "crown"
                    }), (0, BT.jsx)("span", {
                      children: (0, WT.u)(hT, dT.scope)
                    }), YT > 0 && (0, BT.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === YT ? hT("achievements:secretsEarnedOne") : hT("achievements:secretsEarnedMany", {
                        count: YT.toLocaleString(RT.code)
                      })
                    }), oT && (0, BT.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, WT.o)(hT, RT.code, oT)
                    })]
                  }), (0, BT.jsx)(zT.d, {
                    level: 3,
                    surface: "panel",
                    className: "AchievementCabinetShelfItems",
                    children: yT.map((TT => {
                      const wT = (0, KT.e)(TT, UT);
                      return (0, BT.jsx)(FT, {
                        badge: TT,
                        rarities: NT.rarities,
                        picked: TT === ww,
                        onPick: Nw,
                        dragProps: PT.shelfBadge(TT),
                        endsIn: null === wT || wT === xT ? null : (0, KT.b)(wT, UT)
                      }, TT.key)
                    }))
                  })]
                }, dT.scope)
              })), LT.length > 0 && (0, BT.jsx)(JT, {
                groups: LT,
                rarities: NT.rarities,
                picked: ww,
                onPick: Nw,
                dragProps: PT.shelfBadge
              }), (0, BT.jsx)("div", {
                ref: MT,
                children: (0, BT.jsx)(OT.e, {
                  snapshot: wT
                })
              }), (0, BT.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), ww && (0, BT.jsx)(sT, {
            badge: ww,
            snapshot: wT,
            context: NT,
            shownKey: (null === nT || void 0 === nT ? void 0 : nT.badgeKey) === ww.key ? nT.tierKey : null,
            onShowTier: TT => {
              vT({
                badgeKey: ww.key,
                tierKey: TT
              })
            },
            onClose: () => {
              tT(!1)
            },
            nowMs: UT
          }, ww.key)]
        })]
      })
    }
  },
  42312: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => hT,
      i: () => VT,
      j: () => oT
    });
    var dT = NT(78),
      yT = NT(1414),
      rT = NT(1828),
      xT = NT(42297),
      YT = NT(40056),
      GT = NT(1513);

    function oT(TT) {
      const [wT, NT] = (0, dT.useState)(null), [yT, rT] = (0, dT.useState)(null);
      return {
        claiming: wT === TT,
        failed: yT === TT,
        send: wT => {
          NT(TT), rT(null), wT().catch((wT => {
            console.warn("Couldn't claim achievements", wT), rT(TT)
          })).finally((() => {
            NT((wT => wT === TT ? null : wT))
          }))
        }
      }
    }

    function VT(TT) {
      let {
        badge: wT,
        claims: NT,
        className: dT,
        failedClassName: VT
      } = TT;
      const {
        t: hT,
        selectedLanguage: mT
      } = (0, yT.G)(), WT = oT(wT.key), BT = (0, xT.g)(wT);
      return BT ? BT.here ? (0, GT.jsxs)(GT.Fragment, {
        children: [(0, GT.jsx)(rT.m, {
          className: dT,
          disabled: WT.claiming,
          onClick: () => {
            WT.send((() => NT.claim(BT.keys)))
          },
          children: [hT("achievements:claim"), ...(0, YT.H)(hT, mT.code, BT.xp, BT.rewards)].join(" \xb7 ")
        }), WT.failed && (0, GT.jsx)("span", {
          className: VT,
          children: hT("achievements:claimFailed")
        })]
      }) : (0, GT.jsx)(rT.m, {
        className: dT,
        disabled: !0,
        children: hT("achievements:claimIn", {
          game: (0, YT.u)(hT, wT.face.scope)
        })
      }) : null
    }

    function hT(TT) {
      let {
        snapshot: wT,
        claims: NT,
        className: dT,
        failedClassName: xT
      } = TT;
      const {
        t: YT,
        selectedLanguage: VT
      } = (0, yT.G)(), hT = oT("all"), mT = wT.claimable.length;
      return 0 === mT ? null : (0, GT.jsxs)(GT.Fragment, {
        children: [(0, GT.jsx)(rT.m, {
          className: dT,
          disabled: hT.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(mT)
          },
          onClick: () => {
            hT.send(NT.claimAll)
          },
          children: YT("achievements:claimAll", {
            count: mT.toLocaleString(VT.code)
          })
        }), hT.failed && (0, GT.jsx)("span", {
          className: xT,
          children: YT("achievements:claimFailed")
        })]
      })
    }
  },
  42348: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      i: () => WT
    });
    NT(42354);
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(1501),
      GT = NT(40041),
      oT = NT(42333),
      VT = NT(40056),
      hT = NT(42356),
      mT = NT(1513);

    function WT() {
      const {
        t: TT
      } = (0, xT.G)();
      return (0, mT.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: TT("achievements:unverifiedHint"),
        children: TT("achievements:unverified")
      })
    }

    function BT(TT) {
      let {
        snapshot: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, xT.G)(), yT = dT.code, YT = (0, hT.h)(wT);
      return (0, mT.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, mT.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === YT.length ? NT("achievements:creatorGamesEmpty") : NT("achievements:creatorGamesNotice")
        }), YT.map((TT => (0, mT.jsxs)("section", {
          className: rT()("AchievementCreatorGame", {
            Current: TT.current
          }),
          children: [(0, mT.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, mT.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: TT.name
            }), (0, mT.jsx)(WT, {}), (0, mT.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === TT.total ? NT("achievements:creatorUnlockedCount", {
                count: TT.unlocked.toLocaleString(yT)
              }) : NT("achievements:unlockedCount", {
                unlocked: TT.unlocked.toLocaleString(yT),
                total: TT.total.toLocaleString(yT)
              })
            })]
          }), TT.achievements.map((TT => (0, mT.jsx)(RT, {
            view: TT
          }, TT.key)))]
        }, TT.scope)))]
      })
    }
    const FT = (0, dT.memo)((function(TT) {
      let {
        snapshot: wT
      } = TT;
      const {
        t: NT
      } = (0, xT.G)();
      return 0 === (0, hT.h)(wT).length ? null : (0, mT.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, mT.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: NT("achievements:creatorGames")
        }), (0, mT.jsx)(BT, {
          snapshot: wT
        })]
      })
    }));

    function RT(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, xT.G)(), yT = null === wT.unlockedAt;
      return (0, mT.jsxs)(YT.d, {
        level: 2,
        surface: yT ? "panel" : "card",
        className: rT()("AchievementRow", {
          Locked: yT
        }),
        children: [(0, mT.jsx)(GT.d, {
          className: "AchievementRowIcon",
          scope: wT.scope,
          id: wT.id,
          locked: yT
        }), (0, mT.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, mT.jsx)("span", {
            className: "AchievementRowTitle",
            children: wT.title
          }), (0, mT.jsx)("span", {
            className: "AchievementRowDescription",
            children: wT.description
          }), (0, mT.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [wT.progress && (0, mT.jsx)(oT.e, {
              value: wT.progress.value,
              target: wT.progress.target
            }), null !== wT.unlockedAt && (0, mT.jsx)("span", {
              children: NT("achievements:unlockedOn", {
                date: (0, VT.c)(dT.code, wT.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  42358: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(40076),
      xT = NT(1414),
      YT = NT(1763),
      GT = NT(40056),
      oT = NT(1513);

    function VT(TT) {
      let {
        level: wT,
        totalXp: NT,
        wide: dT = !1
      } = TT;
      const {
        t: VT,
        selectedLanguage: hT
      } = (0, xT.G)();
      if (!rT.b) return null;
      const mT = hT.code,
        WT = (0, GT.P)(VT, mT, wT);
      let BT;
      return dT ? BT = WT : void 0 !== NT && (BT = VT("achievements:xp", {
        xp: NT.toLocaleString(mT)
      })), (0, oT.jsxs)("div", {
        className: yT()("AchievementLevelChip", {
          Wide: dT
        }),
        title: WT,
        children: [(0, oT.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, rT.d)(wT.level)
          },
          children: [(0, oT.jsx)(YT.d, {
            name: "trophy"
          }), VT("achievements:accountLevel", {
            level: wT.level.toLocaleString(mT)
          })]
        }), (dT || void 0 !== BT) && (0, oT.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [dT && (0, oT.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, oT.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * wT.xpIntoLevel / wT.xpForNextLevel + "%"
              }
            })
          }), void 0 !== BT && (0, oT.jsx)("span", {
            className: "AchievementLevelChipText",
            children: BT
          })]
        })]
      })
    }
  },
  42368: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT
    });
    const dT = 64;
    var yT = NT(1876),
      rT = NT(1345),
      xT = NT(4994),
      YT = NT(40071);
    async function GT(TT) {
      const wT = await rT.userContextManager.getCurrentUserContext(),
        NT = [];
      try {
        for (let rT = 0; rT < TT.length; rT += dT) {
          const YT = {
              achKeys: TT.slice(rT, rT + dT)
            },
            GT = await yT.e.makeSocialApiRequest("/social/claim-achievements", wT, YT, {
              retries: 0
            });
          if (NT.push(...GT.achClaimed), GT.achPass) {
            const {
              achPassSeasonId: TT,
              achPassXp: NT,
              achPassGainedXp: dT
            } = GT.achPass;
            xT.b.noteClaimedXp(wT, TT, NT, dT)
          }
        }
      } finally {
        (0, YT.e)()
      }
      return NT
    }
  },
  42329: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => hT,
      g: () => VT
    });
    var dT = NT(78),
      yT = NT(1876),
      rT = NT(1345),
      xT = NT(40071);
    let YT = 0;
    const GT = new Set;

    function oT(TT) {
      YT = TT;
      for (const wT of GT) wT()
    }

    function VT() {
      const [TT, wT] = (0, dT.useState)(YT > 0);
      return (0, dT.useEffect)((() => {
        const TT = () => {
          wT(YT > 0)
        };
        return TT(), GT.add(TT), () => {
          GT.delete(TT)
        }
      }), []), TT
    }
    async function hT(TT) {
      oT(YT + 1);
      try {
        const wT = {
            achKeys: [...TT]
          },
          NT = await yT.e.makeSocialApiRequest("/social/set-achievement-showcase", await rT.userContextManager.getCurrentUserContext(), wT, {
            retries: 0
          });
        return (0, xT.e)(), NT.achShowcase
      } finally {
        oT(YT - 1)
      }
    }
  },
  42356: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      h: () => rT
    });
    var dT = NT(4253);

    function yT(TT, wT) {
      let NT = 0;
      for (const rT in TT.unlocks) {
        var yT;
        (null === (yT = (0, dT.l)(rT)) || void 0 === yT ? void 0 : yT.scope) === wT && NT++
      }
      return NT
    }

    function rT(TT) {
      const {
        creatorSet: wT
      } = TT, NT = [];
      if (wT) {
        const {
          scope: rT,
          name: xT
        } = wT.game, YT = wT.achievements.map((wT => {
          const NT = (0, dT.f)(rT, wT.id),
            yT = Object.hasOwn(TT.unlocks, NT) ? TT.unlocks[NT] : null,
            xT = Object.hasOwn(TT.counters, NT) ? TT.counters[NT] : 0;
          return {
            key: NT,
            scope: rT,
            id: wT.id,
            title: wT.title,
            description: wT.description,
            unlockedAt: yT,
            progress: null === yT && void 0 !== wT.target ? {
              value: Math.min(xT, wT.target),
              target: wT.target
            } : null
          }
        }));
        NT.push({
          scope: rT,
          name: xT,
          current: !0,
          unlocked: yT(TT, rT),
          total: YT.length,
          achievements: [...YT.filter((TT => null !== TT.unlockedAt)), ...YT.filter((TT => null === TT.unlockedAt))]
        })
      }
      for (const dT of TT.creatorGames) dT.scope !== (null === wT || void 0 === wT ? void 0 : wT.game.scope) && NT.push({
        scope: dT.scope,
        name: dT.name,
        current: !1,
        unlocked: yT(TT, dT.scope),
        total: null,
        achievements: []
      });
      return NT
    }

    function xT(TT, wT) {
      const NT = (0, dT.l)(wT);
      if (!NT || !(0, dT.h)(NT.scope)) return null;
      const [yT] = rT(TT), xT = null !== yT && void 0 !== yT && yT.current && yT.scope === NT.scope ? yT.achievements.find((TT => TT.key === wT)) : void 0;
      return xT ? {
        ...xT,
        gameName: yT.name
      } : null
    }
  },
  42321: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      g: () => GT
    });
    var dT = NT(78),
      yT = NT(1876),
      rT = NT(1337);
    const xT = 6e4;
    let YT = null;

    function GT() {
      const {
        userContext: TT,
        isUserContextUpdating: wT
      } = (0, rT.b)(), [NT, GT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        if (wT) return;
        let NT = !0;
        return GT(null),
          function(TT, wT) {
            var NT;
            if ((null === (NT = YT) || void 0 === NT ? void 0 : NT.userContext) === TT && wT - YT.requestedAtMs < xT) return YT.response;
            const dT = yT.e.makeSocialApiRequest("/social/get-friends-achievements", TT, {}),
              rT = {
                userContext: TT,
                response: dT,
                requestedAtMs: wT
              };
            return YT = rT, dT.catch((() => {
              YT === rT && (YT = null)
            })), dT
          }(TT, Date.now()).then((TT => {
            NT && null !== TT.achHeld && GT(TT)
          })).catch((TT => {
            console.error("Failed to load friends' achievements", TT)
          })), () => {
            NT = !1
          }
      }), [wT, TT]), NT
    }
    let oT = null;

    function VT(TT, wT) {
      if (oT) return oT(wT);
      const NT = {
        achKey: wT
      };
      return yT.e.makeSocialApiRequest("/social/get-achievement-friends", TT, NT).then((TT => TT.achFriends))
    }
  },
  42364: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      f: () => VT,
      h: () => hT
    });
    var dT = NT(78),
      yT = NT(40043),
      rT = NT(42263),
      xT = NT(42368),
      YT = NT(42329),
      GT = NT(42303);
    const oT = {
        saveShowcase: YT.c,
        claim: xT.b
      },
      VT = {
        achAll: !0
      };

    function hT(TT, wT) {
      const [NT, xT] = (0, dT.useState)(null), YT = (0, dT.useRef)(TT);
      (0, dT.useEffect)((() => {
        YT.current = TT
      }), [TT]);
      const oT = (0, dT.useMemo)((() => {
        var wT;
        if (null === TT || void 0 === TT || !TT.achView || !TT.achAll) return null;
        const dT = (null === NT || void 0 === NT ? void 0 : NT.over) === TT ? NT : null,
          xT = null === (wT = TT.achOwnClaimable) || void 0 === wT ? void 0 : wT.filter((TT => !(null !== dT && void 0 !== dT && dT.claimed.includes(TT))));
        let YT;
        if (xT && TT.achOwnAll) YT = function(TT, wT, NT) {
          var dT;
          const yT = {
            ...wT.achClaims
          };
          for (const rT of Object.keys(wT.achUnlocks)) Object.hasOwn(yT, rT) || NT.includes(rT) || (yT[rT] = 0);
          return (0, rT.c)({
            hasRecord: (null !== (dT = TT.achView.achXp) && void 0 !== dT ? dT : 0) > 0 || Object.keys(wT.achUnlocks).length > 0,
            releasedScopes: TT.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: wT.achUnlocks,
            claims: yT,
            counters: wT.achCounters,
            showcase: TT.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(TT, TT.achOwnAll, xT);
        else {
          const wT = (0, GT.b)(TT.achView, TT.achAll, TT.achReleasedScopes);
          YT = xT ? function(TT, wT) {
            const NT = {
              ...TT.claims
            };
            for (const yT of wT) delete NT[yT];
            const dT = wT.filter((TT => yT.f.isClaimableIn(TT, [])));
            return {
              ...TT,
              hasRecord: TT.xp > 0 || Object.keys(TT.unlocks).length > 0,
              claims: NT,
              unclaimed: wT,
              claimable: dT
            }
          }(wT, xT) : wT
        }
        return null !== dT && void 0 !== dT && dT.showcase ? {
          ...YT,
          showcase: dT.showcase
        } : YT
      }), [TT, NT]);
      if (!wT) return {
        snapshot: oT,
        saveShowcase: null,
        claims: null
      };
      const VT = TT => {
          const wT = YT.current;
          wT && xT((NT => TT((null === NT || void 0 === NT ? void 0 : NT.over) === wT ? NT : {
            over: wT,
            showcase: null,
            claimed: []
          })))
        },
        hT = async TT => {
          if (TT.length > 0) {
            const NT = await wT.claim(TT);
            VT((TT => ({
              ...TT,
              claimed: [...TT.claimed, ...NT]
            })))
          }
        };
      return {
        snapshot: oT,
        saveShowcase: async TT => {
          const NT = await wT.saveShowcase(TT);
          VT((TT => ({
            ...TT,
            showcase: NT
          })))
        },
        claims: {
          claim: hT,
          claimAll: () => {
            var TT;
            return hT(null !== (TT = null === oT || void 0 === oT ? void 0 : oT.claimable) && void 0 !== TT ? TT : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);