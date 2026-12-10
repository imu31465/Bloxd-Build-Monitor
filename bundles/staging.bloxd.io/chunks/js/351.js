export const id = 351;
export const ids = [351];
export const modules = {
  45677: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => Jn
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(40249),
      KN = eN(1441),
      HN = eN(1709),
      FN = eN(6550),
      fN = eN(45683),
      rN = eN(40221),
      dN = eN(40242),
      LN = eN(1521);

    function BN(NN) {
      let {
        badge: nN,
        rarities: eN,
        picked: tN,
        onPick: ON,
        dragProps: uN,
        endsIn: HN = null,
        caption: FN = null
      } = NN;
      const {
        t: BN,
        selectedLanguage: jN
      } = (0, KN.D)(), {
        face: TN
      } = nN, hN = nN.tiers.length > 1, RN = eN.get(TN.key), XN = (0, fN.g)(nN), YN = null !== XN, gN = [(0, dN.F)(BN, TN), ...RN ? [(0, dN.s)(BN, jN.code, RN)] : [], ...YN ? [BN("achievements:toClaimTag")] : [], ...HN ? [(0, dN.m)(BN, jN.code, HN)] : [], ...null !== FN ? [FN] : []].join(" \xb7 ");
      return (0, LN.jsxs)("button", {
        ...uN,
        type: "button",
        className: VN()("AchievementCabinetBadge", {
          Picked: tN,
          ToClaim: YN
        }),
        "aria-pressed": tN,
        title: gN,
        onClick: NN => {
          ON(NN.currentTarget)
        },
        children: [(0, LN.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, LN.jsx)(rN.d, {
            scope: TN.scope,
            id: TN.id,
            locked: null === TN.unlockedAt,
            hidden: TN.hidden,
            lockBadge: !1
          }), XN && (0, LN.jsx)("span", {
            className: VN()("AchievementCabinetBadgeClaim", {
              Here: XN.here
            })
          }), HN && (0, LN.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, dN.D)(BN, jN.code, HN)
          }), hN && (0, LN.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: nN.tiers.map((NN => (0, LN.jsx)("span", {
              className: VN()("AchievementCabinetBadgeTier", {
                Earned: null !== NN.unlockedAt,
                ToClaim: NN.toClaim
              })
            }, NN.key)))
          })]
        }), null !== FN && (0, LN.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: FN
        })]
      })
    }
    var jN = eN(1797),
      TN = eN(1676),
      hN = eN(45691),
      RN = eN(45697),
      XN = eN(728),
      YN = eN(145);
    const gN = 5;

    function JN(NN, nN) {
      return null !== nN && NN.achName.toLowerCase() === nN.toLowerCase()
    }
    var iN = eN(5074),
      wN = eN(4560),
      ZN = eN(1373),
      bN = eN(2017),
      GN = eN(45706);

    function sN(NN) {
      let {
        friends: nN,
        achievementKey: eN,
        companion: ON
      } = NN;
      const {
        t: uN,
        selectedLanguage: FN
      } = (0, KN.D)(), {
        userContext: fN
      } = (0, ZN.b)(), [rN, dN] = (0, tN.useState)(null), [BN, jN] = (0, tN.useState)(null), TN = (0, tN.useRef)(!0);
      (0, tN.useEffect)((() => (TN.current = !0, () => {
        TN.current = !1
      })), []);
      const hN = function(NN, nN, eN) {
        const tN = (0, YN.c)(NN.achHeld, nN);
        if (!tN) return null;
        const ON = tN.achNamed.map((nN => NN.achFriends[nN]));
        null !== tN.achWith && (ON.push(NN.achFriends[tN.achWith]), ON.sort(((NN, nN) => NN.achName.localeCompare(nN.achName))));
        const VN = NN => JN(NN, eN),
          uN = ON.some(VN),
          KN = uN ? tN.achCount - 1 : tN.achCount;
        return 0 === KN ? null : {
          count: KN,
          named: ON.filter((NN => !VN(NN))).slice(0, gN),
          others: uN
        }
      }(nN, eN, ON);
      if (!hN) return null;
      const RN = (null === rN || void 0 === rN ? void 0 : rN.key) === eN ? function(NN, nN) {
          return NN.filter((NN => !JN(NN, nN)))
        }(rN.friends, ON) : null,
        XN = RN && RN.length > 0 ? RN : null,
        iN = null !== XN && void 0 !== XN ? XN : hN.named,
        wN = XN ? 0 : hN.count - hN.named.length,
        sN = XN ? XN.length : hN.count;
      return (0, LN.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, LN.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, LN.jsx)(HN.d, {
            name: "user-group"
          }), cN(uN, sN.toLocaleString(FN.code), 1 === sN, hN.others)]
        }), iN.length > 0 && (0, LN.jsxs)("span", {
          className: VN()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== XN
          }),
          children: [iN.map((NN => (0, LN.jsx)(oN, {
            friend: NN
          }, NN.achName))), wN > 0 && (0, LN.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: BN === eN,
            onClick: () => {
              if (BN === eN) return;
              const NN = eN;
              jN(NN), (0, GN.e)(fN, NN).then((nN => {
                TN.current && nN && nN.length > 0 && dN({
                  key: NN,
                  friends: nN
                })
              })).catch((NN => {
                console.error("Failed to load an achievement's friends", NN), TN.current && bN.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                TN.current && jN((nN => nN === NN ? null : nN))
              }))
            },
            children: uN("achievements:friendsMore", {
              count: wN.toLocaleString(FN.code)
            })
          })]
        })]
      })
    }

    function cN(NN, nN, eN, tN) {
      return tN ? eN ? NN("achievements:otherFriendsHaveOne") : NN("achievements:otherFriendsHaveMany", {
        count: nN
      }) : eN ? NN("achievements:friendsHaveOne") : NN("achievements:friendsHaveMany", {
        count: nN
      })
    }

    function oN(NN) {
      let {
        friend: nN
      } = NN;
      const eN = (0, tN.useRef)(null);
      return (0, tN.useEffect)((() => () => {
        wN.d.release(eN)
      }), []), (0, LN.jsx)("button", {
        ref: eN,
        type: "button",
        className: "AchievementFriendName",
        [wN.g]: !0,
        onClick: () => {
          const NN = (0, iN.c)(nN.achName);
          wN.d.toggle(eN, {
            playerSocialPreview: null !== NN && void 0 !== NN ? NN : yN(nN),
            isFriend: !0,
            showLocation: void 0 !== NN,
            anchor: eN.current
          })
        },
        children: nN.achName
      })
    }

    function yN(NN) {
      return {
        isError: !1,
        name: NN.achName,
        urlId: NN.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: XN.d,
        location: {
          status: "offline"
        }
      }
    }
    var CN = eN(45708),
      MN = eN(45710),
      DN = eN(45717),
      pN = eN(45726);

    function vN(NN) {
      let {
        badge: nN,
        snapshot: eN,
        context: ON,
        shownKey: uN,
        onShowTier: BN,
        onClose: TN,
        nowMs: XN
      } = NN;
      const {
        t: YN,
        selectedLanguage: gN
      } = (0, KN.D)(), JN = (0, fN.v)(nN, uN), iN = (0, fN.q)(nN, JN), wN = null === JN.unlockedAt, ZN = (0, dN.k)(YN, JN), bN = wN ? JN : nN.next, GN = null === bN || null === bN.countsIn || bN.hidden ? null : (0, dN.i)(YN, bN.countsIn, bN.scope, bN.countsInMaxPerMinute), cN = ON.rarities.get(JN.key), oN = wN || JN.toClaim ? (0, dN.S)(YN, gN.code, JN.xp) : null, yN = (0, CN.k)(YN, gN.code, JN, XN), MN = (0, tN.useRef)(null), DN = (0, tN.useRef)(null), {
        after: vN
      } = (0, FN.g)(MN, "y", JN.key), QN = (0, tN.useRef)(!0);
      return (0, tN.useEffect)((() => {
        var NN;
        null === uN || QN.current || (null === (NN = DN.current) || void 0 === NN || NN.focus());
        QN.current = !1
      }), [uN]), (0, LN.jsxs)("div", {
        ref: MN,
        className: VN()("AchievementCabinetDetail", (0, RN.h)(JN.difficulty), {
          MoreBelow: vN
        }),
        children: [(0, LN.jsx)(jN.T, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: YN("notifications:close"),
          onClick: TN,
          children: (0, LN.jsx)(HN.d, {
            name: "xmark"
          })
        }), (0, LN.jsxs)("div", {
          ref: DN,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, LN.jsx)(rN.d, {
            className: "AchievementCabinetDetailIcon",
            scope: JN.scope,
            id: JN.id,
            locked: wN,
            hidden: JN.hidden
          }), (0, LN.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, LN.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, dN.F)(YN, JN)
            }), (0, LN.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, LN.jsx)("span", {
                children: (0, dN.w)(YN, JN.scope)
              }), JN.tier && (0, LN.jsx)("span", {
                children: (0, dN.z)(YN, JN.tier)
              }), (0, LN.jsx)(RN.d, {
                difficulty: JN.difficulty
              }), null !== oN && (0, LN.jsx)("span", {
                children: oN
              }), JN.toClaim && (0, LN.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: YN("achievements:toClaimTag")
              }), null !== yN && (0, LN.jsx)("span", {
                children: yN
              })]
            })]
          })]
        }), (ZN || null !== GN) && (0, LN.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [ZN, null !== GN && (0, LN.jsx)(kN, {
            text: GN
          })]
        }), (0, LN.jsx)(IN, {
          view: JN
        }), cN && (0, LN.jsx)(pN.c, {
          rarity: cN
        }), null !== JN.companion && (0, LN.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, LN.jsx)(HN.d, {
            name: "user-group"
          }), YN("achievements:earnedWith", {
            name: JN.companion
          })]
        }), ON.friends && (0, LN.jsx)(sN, {
          friends: ON.friends,
          achievementKey: JN.key,
          companion: JN.companion
        }), (ON.claims || ON.saveShowcase) && (0, LN.jsxs)("div", {
          className: VN()("AchievementCabinetDetailActions", {
            Hidden: wN
          }),
          children: [ON.claims && (0, LN.jsx)(hN.h, {
            badge: nN,
            claims: ON.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== nN.face.unlockedAt && ON.saveShowcase && (0, LN.jsx)(UN, {
            badge: nN,
            snapshot: eN,
            save: ON.saveShowcase
          })]
        }), iN.length > 0 && (0, LN.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: iN.map((NN => (0, LN.jsx)("li", {
            children: (0, LN.jsx)(SN, {
              view: NN,
              next: NN === nN.next,
              onPick: () => {
                BN(NN.key)
              }
            })
          }, NN.key)))
        })]
      })
    }

    function IN(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, KN.D)();
      return null !== nN.unlockedAt ? (0, LN.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: nN.undated ? eN("achievements:earned") : eN("achievements:unlockedOn", {
          date: (0, dN.d)(tN.code, nN.unlockedAt)
        })
      }) : nN.hidden ? (0, LN.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: eN("achievements:secretProgress")
      }) : nN.progress && (0, LN.jsx)(DN.d, {
        value: nN.progress.value,
        target: nN.progress.target
      })
    }

    function SN(NN) {
      let {
        view: nN,
        next: eN,
        onPick: tN
      } = NN;
      const {
        t: ON,
        selectedLanguage: uN
      } = (0, KN.D)(), HN = null === nN.unlockedAt, FN = HN ? (0, dN.S)(ON, uN.code, nN.xp) : nN.undated ? ON("achievements:earned") : (0, dN.d)(uN.code, nN.unlockedAt);
      return (0, LN.jsxs)("button", {
        type: "button",
        className: VN()("AchievementCabinetTier", (0, RN.h)(nN.difficulty), {
          Locked: HN,
          Next: eN
        }),
        onClick: tN,
        children: [(0, LN.jsx)(rN.d, {
          scope: nN.scope,
          id: nN.id,
          locked: HN,
          hidden: nN.hidden,
          lockBadge: !1
        }), (0, LN.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, LN.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, LN.jsx)("span", {
              children: (0, dN.F)(ON, nN)
            }), (0, LN.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, LN.jsx)(RN.d, {
                difficulty: nN.difficulty
              }), null !== FN && (0, LN.jsxs)("span", {
                children: [FN, nN.toClaim && (0, LN.jsxs)(LN.Fragment, {
                  children: [" \xb7 ", (0, LN.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: ON("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, LN.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, dN.k)(ON, nN)
          }), eN && (0, LN.jsx)(IN, {
            view: nN
          })]
        })]
      })
    }

    function kN(NN) {
      let {
        text: nN
      } = NN;
      return (0, LN.jsx)(TN.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, LN.jsx)("div", {
          className: "CircleInfoTooltip",
          children: nN
        }),
        children: (0, LN.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": nN,
          children: (0, LN.jsx)(HN.d, {
            name: "circle-question"
          })
        })
      })
    }

    function UN(NN) {
      let {
        badge: nN,
        snapshot: eN,
        save: ON
      } = NN;
      const {
        t: VN
      } = (0, KN.D)(), [FN, rN] = (0, tN.useState)(!1), dN = (0, MN.g)(), [BN, hN] = (0, tN.useState)(null), RN = NN => (0, fN.d)(nN, NN), XN = eN.showcase.some(RN), YN = !XN && eN.showcase.length >= uN.h;
      return (0, LN.jsxs)(LN.Fragment, {
        children: [(0, LN.jsx)(TN.g, {
          tooltipInner: VN("achievements:showcaseFull"),
          hideTooltip: !YN,
          children: (0, LN.jsxs)(jN.bb, {
            className: "AchievementCabinetDetailAction",
            active: XN,
            disabled: YN || FN || dN,
            onClick: () => {
              const NN = nN.face.key;
              rN(!0), hN(null), ON(XN ? eN.showcase.filter((NN => !RN(NN))) : [...eN.showcase, NN]).catch((nN => {
                console.warn("Couldn't save the achievement showcase", nN), hN(NN)
              })).finally((() => {
                rN(!1)
              }))
            },
            children: [(0, LN.jsx)(HN.d, {
              name: "star"
            }), VN(XN ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), BN === nN.face.key && (0, LN.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: VN("achievements:showcaseFailed")
        })]
      })
    }

    function QN(NN) {
      let {
        groups: nN,
        rarities: eN,
        picked: tN,
        onPick: ON,
        dragProps: VN
      } = NN;
      const {
        t: uN,
        selectedLanguage: HN
      } = (0, KN.D)();
      return (0, LN.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, LN.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, LN.jsx)("span", {
            children: uN("achievements:limitedTime")
          })
        }), nN.map((NN => {
          var nN;
          let {
            set: KN,
            badges: FN
          } = NN;
          return (0, LN.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [KN && (0, LN.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, dN.w)(uN, KN.scope)
            }), (0, LN.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: FN.map((NN => {
                const nN = (0, CN.n)(NN.face.definition);
                return (0, LN.jsx)(BN, {
                  badge: NN,
                  rarities: eN,
                  picked: NN === tN,
                  onPick: nN => {
                    ON(NN.key, nN)
                  },
                  dragProps: VN(NN),
                  caption: null === nN ? null : (0, dN.g)(HN.code, nN)
                }, NN.key)
              }))
            })]
          }, null !== (nN = null === KN || void 0 === KN ? void 0 : KN.scope) && void 0 !== nN ? nN : "")
        }))]
      })
    }
    var lN = eN(45734),
      xN = eN(45688),
      aN = eN(45741);

    function PN(NN) {
      let {
        snapshot: nN,
        sets: eN,
        onPick: ON,
        onCreatorGames: uN
      } = NN;
      const {
        t: HN
      } = (0, KN.D)(), fN = (0, aN.f)(nN), rN = (0, tN.useRef)(null), BN = `${eN.map((NN=>NN.scope)).join()}/${fN.length>0}`, {
        before: jN,
        after: TN
      } = (0, FN.g)(rN, "x", BN), hN = (NN, nN) => {
        const eN = rN.current,
          tN = NN * eN.clientWidth * .75,
          ON = (0, FN.d)(eN, "x", eN.scrollLeft + tN),
          VN = NN < 0 ? eN.firstElementChild : eN.lastElementChild;
        (NN < 0 ? !ON.before : !ON.after) && VN instanceof HTMLElement && document.activeElement === nN && nN.matches(":focus-visible") && VN.focus({
          preventScroll: !0
        }), eN.scrollBy({
          left: tN,
          behavior: "smooth"
        })
      };
      return (0, LN.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [jN && (0, LN.jsx)(EN, {
          direction: -1,
          onClick: hN
        }), (0, LN.jsxs)("div", {
          ref: rN,
          className: VN()("AchievementSetPicker", {
            FadeBefore: jN,
            FadeAfter: TN
          }),
          children: [eN.map((NN => {
            const eN = (0, xN.t)(nN, NN);
            return (0, LN.jsx)(mN, {
              name: (0, dN.w)(HN, NN.scope),
              count: HN("achievements:unlockedCount", {
                unlocked: eN.unlocked,
                total: eN.total
              }),
              toClaim: eN.toClaim,
              mastered: eN.mastered,
              onClick: () => {
                ON(NN.scope)
              }
            }, NN.scope)
          })), fN.length > 0 && (0, LN.jsx)(mN, {
            name: HN("achievements:creatorGames"),
            count: HN("achievements:creatorUnlockedCount", {
              count: fN.reduce(((NN, nN) => NN + nN.unlocked), 0)
            }),
            mastered: !1,
            onClick: uN
          })]
        }), TN && (0, LN.jsx)(EN, {
          direction: 1,
          onClick: hN
        })]
      })
    }

    function EN(NN) {
      let {
        direction: nN,
        onClick: eN
      } = NN;
      const {
        t: tN
      } = (0, KN.D)();
      return (0, LN.jsx)("button", {
        type: "button",
        className: VN()("AchievementSetPickerArrow", nN < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": tN(nN < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: NN => {
          eN(nN, NN.currentTarget)
        },
        children: (0, LN.jsx)(HN.d, {
          name: nN < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function mN(NN) {
      let {
        name: nN,
        count: eN,
        toClaim: tN = 0,
        mastered: ON,
        onClick: uN
      } = NN;
      const {
        t: HN,
        selectedLanguage: FN
      } = (0, KN.D)(), fN = HN("achievements:toClaim", {
        count: tN.toLocaleString(FN.code)
      });
      return (0, LN.jsxs)("div", {
        ...(0, jN.kb)({
          focusOnClick: !1
        }),
        className: VN()("AchievementSetPickerChip", {
          Mastered: ON
        }),
        onClick: uN,
        children: [(0, LN.jsx)("span", {
          className: "AchievementSetPickerName",
          children: nN
        }), (0, LN.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: eN
        }), tN > 0 && (0, LN.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: fN,
          "aria-label": fN,
          children: tN.toLocaleString(FN.code)
        })]
      })
    }

    function WN(NN, nN, eN) {
      const tN = [...NN];
      return eN < tN.length ? [tN[nN], tN[eN]] = [tN[eN], tN[nN]] : tN.push(...tN.splice(nN, 1)), tN
    }

    function zN(NN, nN, eN) {
      let tN;
      if ("shelf" === nN.from) {
        if (null === nN.badge.face.unlockedAt || "off" === eN) return null;
        tN = function(NN, nN, eN) {
          const tN = NN.findIndex((NN => (0, fN.d)(nN, NN))),
            ON = [...NN];
          return -1 !== tN ? (ON[tN] = nN.face.key, WN(ON, tN, eN)) : (eN < ON.length ? ON[eN] = nN.face.key : ON.push(nN.face.key), ON)
        }(NN, nN.badge, eN)
      } else {
        if (nN.index < 0 || nN.index >= NN.length) return null;
        const {
          index: ON
        } = nN;
        tN = "off" === eN ? NN.filter(((NN, nN) => nN !== ON)) : WN(NN, ON, eN)
      }
      return tN.length === NN.length && tN.every(((nN, eN) => nN === NN[eN])) || tN.length > uN.h ? null : tN
    }
    const qN = 400,
      AN = 8,
      Nn = 24,
      nn = 48,
      en = .84,
      tn = 50,
      On = "data-achievement-drop",
      Vn = {
        phase: "idle"
      },
      un = {
        type: "none"
      };

    function Kn(NN, nN) {
      return {
        state: NN,
        effect: nN
      }
    }

    function Hn(NN) {
      return Kn(Vn, "dragging" === NN.phase ? {
        type: "cancel"
      } : "pending" === NN.phase ? {
        type: "release"
      } : un)
    }

    function Fn(NN, nN, eN) {
      return Math.hypot(nN - NN.startX, eN - NN.startY) > AN
    }

    function fn(NN) {
      return String(NN)
    }
    var rn = eN(11707);
    const dn = 600,
      Ln = 150;

    function Bn(NN, nN) {
      var eN, tN, ON;
      return "off" === (ON = null === (eN = document.elementFromPoint(NN, nN)) || void 0 === eN || null === (tN = eN.closest(`[${On}]`)) || void 0 === tN ? void 0 : tN.getAttribute(On)) || "row" === ON ? ON : null !== ON && void 0 !== ON && /^\d+$/.test(ON) ? Number(ON) : null
    }

    function jn(NN) {
      const nN = new AbortController;
      window.addEventListener("click", (eN => {
        eN.target instanceof Node && NN.contains(eN.target) && (eN.preventDefault(), eN.stopPropagation()), nN.abort()
      }), {
        capture: !0,
        signal: nN.signal
      }), setTimeout((() => {
        nN.abort()
      }), dn)
    }

    function Tn(NN, nN, eN, tN, ON, VN, uN) {
      let KN, HN = Vn,
        FN = 0,
        fN = 0,
        rN = null,
        dN = {
          x: NN.clientX,
          y: NN.clientY
        },
        LN = !1,
        BN = !1;
      const jN = new AbortController,
        TN = NN.target instanceof Node && NN.target !== nN ? NN.target : null;
      null === TN || void 0 === TN || TN.addEventListener("touchmove", ON, {
        passive: !1,
        signal: jN.signal
      });
      const hN = () => {
          if (null === rN) return null;
          const NN = (nN = dN.x, eN = dN.y, tN = rN.height, {
            x: nN,
            y: eN - Nn - tN / 2
          });
          var nN, eN, tN;
          rN.moveTo(NN.x, NN.y);
          const ON = Bn(NN.x, NN.y);
          return BN = "number" === typeof ON || "row" === ON, "row" === ON ? null : ON
        },
        RN = (NN, nN) => {
          dN = {
            x: NN,
            y: nN
          }, VN().over(eN, hN())
        },
        XN = NN => {
          const nN = NN - fN;
          if (fN = NN, FN = requestAnimationFrame(XN), null === tN || !LN || BN) return;
          const eN = tN.getBoundingClientRect(),
            ON = tN.scrollTop;
          tN.scrollTop += function(NN, nN, eN, tN) {
            const ON = Math.min(nn, (eN - nN) / 3);
            if (ON <= 0) return 0;
            const VN = NN < nN + ON ? -(nN + ON - NN) : NN > eN - ON ? NN - (eN - ON) : 0;
            if (0 === VN) return 0;
            const uN = Math.ceil(en * Math.min(tN, tn) * Math.min(1, Math.abs(VN) / ON));
            return Math.sign(VN) * uN
          }(dN.y, eN.top, eN.bottom, nN), tN.scrollTop !== ON && RN(dN.x, dN.y)
        },
        YN = NN => {
          var eN;
          clearTimeout(KN), cancelAnimationFrame(FN), jN.abort(), null === (eN = rN) || void 0 === eN || eN.remove(), rN = null, NN && jn(nN), uN()
        },
        gN = NN => {
          switch (NN.type) {
            case "none":
              return;
            case "wait":
              return void(KN = setTimeout((() => {
                JN({
                  type: "hold"
                })
              }), qN));
            case "release":
              return void YN(!1);
            case "pickUp":
              return rn.g.play("badgePickedUp"), rN = function(NN) {
                var nN, eN;
                const tN = null !== (nN = NN.querySelector(".AchievementIcon")) && void 0 !== nN ? nN : NN,
                  ON = document.createElement("div");
                ON.className = "AchievementShowcaseTouchDragBadge", ON.style.fontSize = getComputedStyle(NN).fontSize, ON.append(tN.cloneNode(!0)), (null !== (eN = NN.closest(".AchievementCabinetView")) && void 0 !== eN ? eN : document.body).append(ON);
                const VN = ON.getBoundingClientRect();
                return {
                  height: VN.height,
                  moveTo: (NN, nN) => {
                    ON.style.transform = `translate(${NN-VN.left-VN.width/2}px, ${nN-VN.top-VN.height/2}px)`
                  },
                  remove: () => {
                    ON.remove()
                  }
                }
              }(nN), VN().pickUp(eN), RN(NN.x, NN.y), void(FN = requestAnimationFrame((NN => {
                fN = NN, XN(NN)
              })));
            case "drag":
              return LN = NN.moved, void RN(NN.x, NN.y);
            case "drop": {
              dN = {
                x: NN.x,
                y: NN.y
              };
              const nN = hN();
              return YN(!0), void VN().drop(eN, nN)
            }
            case "cancel":
              return YN(!0), void VN().cancel();
            case "tap":
              return YN(!1), VN().cancel(), nN.click(), void jn(nN)
          }
        },
        JN = NN => {
          const nN = function(NN, nN) {
            switch (nN.type) {
              case "press": {
                if ("idle" !== NN.phase) return Kn(NN, un);
                const {
                  pointerId: eN,
                  x: tN,
                  y: ON
                } = nN;
                return Kn({
                  phase: "pending",
                  pointerId: eN,
                  startX: tN,
                  startY: ON,
                  x: tN,
                  y: ON
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === NN.phase || nN.pointerId === NN.pointerId ? Kn(NN, un) : Hn(NN);
              case "move": {
                if ("idle" === NN.phase || nN.pointerId !== NN.pointerId) return Kn(NN, un);
                const {
                  x: eN,
                  y: tN
                } = nN;
                if ("pending" === NN.phase) return Fn(NN, eN, tN) ? Hn(NN) : Kn({
                  ...NN,
                  x: eN,
                  y: tN
                }, un);
                const ON = NN.moved || Fn(NN, eN, tN);
                return Kn({
                  ...NN,
                  moved: ON
                }, {
                  type: "drag",
                  x: eN,
                  y: tN,
                  moved: ON
                })
              }
              case "hold":
                return "pending" !== NN.phase ? Kn(NN, un) : Kn({
                  phase: "dragging",
                  pointerId: NN.pointerId,
                  startX: NN.startX,
                  startY: NN.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: NN.x,
                  y: NN.y
                });
              case "up":
                return "idle" === NN.phase || nN.pointerId !== NN.pointerId ? Kn(NN, un) : "pending" === NN.phase ? Kn(Vn, {
                  type: "release"
                }) : Kn(Vn, NN.moved || Fn(NN, nN.x, nN.y) ? {
                  type: "drop",
                  x: nN.x,
                  y: nN.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === NN.phase || void 0 !== nN.pointerId && nN.pointerId !== NN.pointerId ? Kn(NN, un) : Hn(NN)
            }
          }(HN, NN);
          HN = nN.state, gN(nN.effect)
        },
        {
          signal: iN
        } = jN;
      return window.addEventListener("pointerdown", (NN => {
        JN({
          type: "pointerDown",
          pointerId: NN.pointerId
        })
      }), {
        capture: !0,
        signal: iN
      }), window.addEventListener("pointermove", (NN => {
        JN({
          type: "move",
          pointerId: NN.pointerId,
          x: NN.clientX,
          y: NN.clientY
        })
      }), {
        signal: iN
      }), window.addEventListener("pointerup", (NN => {
        JN({
          type: "up",
          pointerId: NN.pointerId,
          x: NN.clientX,
          y: NN.clientY
        })
      }), {
        signal: iN
      }), window.addEventListener("pointercancel", (NN => {
        JN({
          type: "cancel",
          pointerId: NN.pointerId
        })
      }), {
        signal: iN
      }), window.addEventListener("contextmenu", (NN => {
        NN.preventDefault()
      }), {
        capture: !0,
        signal: iN
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && JN({
          type: "cancel"
        })
      }), {
        signal: iN
      }), window.addEventListener("blur", (() => {
        JN({
          type: "cancel"
        })
      }), {
        signal: iN
      }), JN({
        type: "press",
        pointerId: NN.pointerId,
        x: NN.clientX,
        y: NN.clientY
      }), {
        dispatch: JN,
        dragging: () => "dragging" === HN.phase
      }
    }

    function hn(NN, nN, eN) {
      const [ON, VN] = (0, tN.useState)(null), [uN, KN] = (0, tN.useState)(null), [HN, FN] = (0, tN.useState)((() => window.matchMedia("(pointer: fine)").matches)), fN = (0, tN.useRef)(void 0), rN = () => {
        clearTimeout(fN.current), VN(null), KN(null)
      }, dN = function(NN, nN) {
        const eN = (0, tN.useRef)(nN);
        eN.current = nN;
        const ON = (0, tN.useRef)(null),
          VN = (0, tN.useCallback)((() => {
            var NN;
            null === (NN = ON.current) || void 0 === NN || NN.dispatch({
              type: "cancel"
            })
          }), []);
        (0, tN.useEffect)((() => VN), [VN]);
        const uN = (0, tN.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, tN.useEffect)((() => {
          const nN = NN.current;
          if (null === nN) return;
          const eN = new AbortController,
            {
              signal: tN
            } = eN;
          return nN.addEventListener("scroll", (() => {
            uN.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: tN
          }), nN.addEventListener("pointercancel", (() => {
            uN.current.swiped = !0
          }), {
            signal: tN
          }), window.addEventListener("pointerup", (() => {
            uN.current.swiped = !1
          }), {
            signal: tN
          }), () => {
            eN.abort()
          }
        }), [NN]);
        const KN = (0, tN.useCallback)((NN => {
            var nN;
            null !== (nN = ON.current) && void 0 !== nN && nN.dragging() && NN.cancelable && NN.preventDefault()
          }), []),
          HN = (0, tN.useCallback)((NN => {
            null === NN || void 0 === NN || NN.addEventListener("touchmove", KN, {
              passive: !1
            })
          }), [KN]);
        return {
          press: (nN, tN, VN) => {
            if (!nN.isPrimary || null !== ON.current) return;
            if (uN.current.swiped && performance.now() - uN.current.lastScrollAt < Ln) return;
            const HN = Tn(nN, tN, VN, NN.current, KN, (() => eN.current), (() => {
              ON.current === HN && (ON.current = null)
            }));
            ON.current = HN
          },
          cancel: VN,
          scrollBlocker: HN
        }
      }(eN, {
        pickUp: VN,
        over: (nN, eN) => {
          KN(null !== eN && null !== zN(NN, nN, eN) ? eN : null)
        },
        drop: (eN, tN) => {
          const ON = null === tN ? null : zN(NN, eN, tN);
          rN(), null !== ON && (null === nN || void 0 === nN || nN(ON))
        },
        cancel: rN
      }), LN = NN.join("\n"), {
        cancel: BN
      } = dN;
      (0, tN.useEffect)((() => {
        BN(), clearTimeout(fN.current), VN(null), KN(null)
      }), [LN, BN]);
      const jN = nN => null === ON ? null : zN(NN, ON, nN),
        TN = NN => ({
          [On]: fn(NN),
          onDragOver: nN => {
            nN.stopPropagation(), null !== jN(NN) ? (nN.preventDefault(), nN.dataTransfer.dropEffect = "move", KN(NN)) : KN(null)
          },
          onDragLeave: nN => {
            (function(NN) {
              const {
                relatedTarget: nN,
                currentTarget: eN,
                clientX: tN,
                clientY: ON
              } = NN;
              if (nN instanceof Node) return !eN.contains(nN);
              const VN = eN.getBoundingClientRect();
              return tN < VN.left || tN >= VN.right || ON < VN.top || ON >= VN.bottom
            })(nN) && KN((nN => nN === NN ? null : nN))
          },
          onDrop: eN => {
            eN.preventDefault(), eN.stopPropagation();
            const tN = jN(NN);
            rN(), null !== tN && (null === nN || void 0 === nN || nN(tN))
          }
        }),
        hN = NN => ({
          ref: dN.scrollBlocker,
          draggable: HN,
          onPointerDown: nN => {
            FN("mouse" === nN.pointerType), "mouse" !== nN.pointerType && dN.press(nN.nativeEvent, nN.currentTarget, NN)
          },
          onDragStart: nN => {
            ! function(NN) {
              NN.dataTransfer.effectAllowed = "move", NN.dataTransfer.setData("text/plain", "")
            }(nN), clearTimeout(fN.current), fN.current = setTimeout((() => {
              VN(NN)
            }))
          },
          onDragEnd: rN
        });
      return {
        shelfBadge: NN => null !== nN && null !== NN.face.unlockedAt ? hN({
          from: "shelf",
          badge: NN
        }) : void 0,
        slot: (NN, eN) => ({
          props: null === nN ? {} : {
            ...eN ? hN({
              from: "showcase",
              index: NN
            }) : {},
            ...TN(NN)
          },
          dragged: "showcase" === (null === ON || void 0 === ON ? void 0 : ON.from) && ON.index === NN,
          target: null !== jN(NN),
          over: uN === NN
        }),
        row: () => null === nN ? {} : {
          [On]: fn("row"),
          onDragOver: NN => {
            NN.stopPropagation(), KN(null)
          },
          onDrop: NN => {
            NN.stopPropagation()
          }
        },
        off: () => null === nN ? {} : TN("off")
      }
    }
    const Rn = "(max-width: 600px)",
      Xn = .6,
      Yn = 120;

    function gn(NN, nN) {
      return nN.offsetHeight + (parseFloat(getComputedStyle(NN).rowGap) || 0)
    }

    function Jn(NN) {
      let {
        snapshot: nN,
        context: eN,
        openOnKey: ON = null
      } = NN;
      const {
        t: jN,
        selectedLanguage: TN
      } = (0, KN.D)(), [hN, RN] = (0, tN.useState)(null), XN = (0, tN.useRef)(new Map), YN = (0, tN.useRef)(null), gN = (0, tN.useRef)(null), JN = (0, tN.useRef)(null), iN = (0, tN.useRef)(null), wN = (0, tN.useRef)(null), ZN = (0, CN.s)(nN.shown.sets), bN = (0, tN.useMemo)((() => (0, fN.j)(nN, ZN)), [nN, ZN]), GN = bN.map((NN => NN.scope)).join(), sN = void 0 === nN.otherPlayer || null !== eN.saveShowcase, cN = function(NN, nN) {
        const [eN, ON] = (0, tN.useState)(null), VN = nN && !1 !== eN, {
          cabinet: uN,
          column: KN,
          showcase: HN,
          shelves: FN
        } = NN;
        (0, tN.useLayoutEffect)((() => {
          const NN = uN.current,
            nN = KN.current,
            eN = HN.current;
          if (null === NN || null === nN || null === eN) return;
          const tN = () => {
            const tN = window.matchMedia(Rn).matches ? NN.clientHeight * Xn : 0;
            ON(nN.clientHeight - tN - gn(nN, eN) >= Yn)
          };
          tN();
          const VN = new ResizeObserver(tN);
          return VN.observe(nN), VN.observe(eN), () => {
            VN.disconnect()
          }
        }), [uN, KN, HN, VN]);
        const fN = (0, tN.useRef)(null);
        return (0, tN.useLayoutEffect)((() => {
          if (null === eN) return;
          const NN = fN.current;
          if (fN.current = VN, !1 !== NN || !VN) return;
          const nN = KN.current,
            tN = HN.current,
            ON = FN.current,
            uN = null === ON || void 0 === ON ? void 0 : ON.querySelector(".AchievementCabinetBadge.Picked");
          if (nN && tN && ON && uN) {
            const NN = uN.getBoundingClientRect(),
              eN = ON.getBoundingClientRect().top - NN.top;
            eN > 0 && eN < gn(nN, tN) + NN.height && (ON.scrollTop -= eN)
          }
        }), [KN, HN, FN, VN, eN]), VN
      }({
        cabinet: wN,
        column: JN,
        showcase: iN,
        shelves: gN
      }, sN && nN.showcase.length > 0), oN = (0, tN.useMemo)((() => (0, CN.g)(nN, ZN)), [nN, ZN]), {
        after: yN
      } = (0, FN.g)(gN, "y", `${GN}|${cN}|${oN.length>0}`), {
        saveShowcase: DN
      } = eN, pN = (0, MN.g)(), IN = hn(nN.showcase, DN && !pN ? NN => {
        DN(NN).catch((NN => {
          console.warn("Couldn't save the achievement showcase", NN)
        }))
      } : null, gN), SN = (0, tN.useMemo)((() => bN.map((NN => ({
        set: NN,
        badges: (0, fN.s)(nN, NN, ZN),
        mastered: (0, xN.t)(nN, NN, ZN).mastered,
        retiresAtMs: (0, CN.r)(NN)
      })))), [nN, bN, ZN]), kN = (0, tN.useMemo)((() => [...SN, ...oN].flatMap((NN => NN.badges))), [SN, oN]), [UN] = (0, tN.useState)((() => null !== ON && (0, fN.f)(kN, ON) ? ON : null)), [aN, EN] = (0, tN.useState)((() => {
        const NN = null === UN ? null : (0, fN.f)(kN, UN);
        return null === UN || null === NN || NN.face.key === UN ? null : {
          badgeKey: NN.key,
          tierKey: UN
        }
      })), [mN, WN] = (0, tN.useState)(null !== UN), [zN, qN] = (0, tN.useState)((() => ({
        withRecord: nN.hasRecord,
        key: null !== UN && void 0 !== UN ? UN : (0, fN.o)(nN, SN[0].badges)
      })));
      !zN.withRecord && nN.hasRecord && qN({
        withRecord: !0,
        key: null !== UN && void 0 !== UN ? UN : (0, fN.o)(nN, SN[0].badges)
      }), (0, tN.useEffect)((() => {
        if (null === UN) return;
        const NN = requestAnimationFrame((() => {
          var NN;
          const nN = null === (NN = gN.current) || void 0 === NN ? void 0 : NN.querySelector(".AchievementCabinetBadge.Picked");
          null === nN || void 0 === nN || nN.scrollIntoView({
            block: window.matchMedia(Rn).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(NN)
        }
      }), []);
      const AN = null !== hN && void 0 !== hN ? hN : zN.key,
        Nn = null === AN ? null : (0, fN.f)(kN, AN),
        nn = (NN, nN) => {
          RN(NN), EN(null), WN(!0), null !== nN && window.matchMedia(Rn).matches && requestAnimationFrame((() => {
            nN.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        en = sN && (0, LN.jsxs)("div", {
          ...IN.row(),
          ref: iN,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: uN.h
          }, ((NN, eN) => {
            const tN = eN < nN.showcase.length ? (0, xN.f)(nN, nN.showcase[eN]) : null,
              ON = IN.slot(eN, null !== tN),
              uN = {
                ...ON.props,
                className: VN()("AchievementCabinetShowcaseSlot", {
                  Dragged: ON.dragged,
                  DropTarget: ON.target,
                  DropOver: ON.over
                })
              };
            return tN ? (0, LN.jsx)("button", {
              ...uN,
              type: "button",
              onClick: NN => {
                nn(tN.key, cN ? null : NN.currentTarget)
              },
              children: (0, LN.jsx)(rN.d, {
                scope: tN.scope,
                id: tN.id,
                locked: !1
              })
            }, eN) : (0, LN.jsx)("span", {
              ...uN
            }, eN)
          })), (0, LN.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: jN("achievements:showcaseLabel")
          })]
        });
      return (0, LN.jsxs)("div", {
        ref: wN,
        className: VN()("AchievementCabinetView", {
          SheetOpen: mN && null !== Nn
        }),
        children: [(0, LN.jsx)(PN, {
          snapshot: nN,
          sets: bN,
          onPick: NN => {
            var nN, eN, tN;
            const ON = SN.find((nN => nN.set.scope === NN)).badges,
              VN = null !== (nN = (0, fN.n)(ON)) && void 0 !== nN ? nN : null === (eN = ON[0]) || void 0 === eN ? void 0 : eN.key;
            VN && (RN(VN), EN(null)), WN(!1), null === (tN = XN.current.get(NN)) || void 0 === tN || tN.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var NN;
            WN(!1), null === (NN = YN.current) || void 0 === NN || NN.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, LN.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, LN.jsxs)("div", {
            ...IN.off(),
            ref: JN,
            className: "AchievementCabinetShelvesColumn",
            children: [cN && en, (0, LN.jsxs)("div", {
              ref: gN,
              className: VN()("AchievementCabinetShelves", {
                MoreBelow: yN
              }),
              children: [!cN && en, SN.map((NN => {
                let {
                  set: tN,
                  badges: ON,
                  mastered: VN,
                  retiresAtMs: uN
                } = NN;
                const KN = (0, xN.r)(nN, tN.scope),
                  FN = null === uN || VN ? null : (0, CN.b)(uN, ZN);
                return (0, LN.jsxs)("section", {
                  ref: NN => {
                    NN ? XN.current.set(tN.scope, NN) : XN.current.delete(tN.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, LN.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [VN && (0, LN.jsx)(HN.d, {
                      name: "crown"
                    }), (0, LN.jsx)("span", {
                      children: (0, dN.w)(jN, tN.scope)
                    }), KN > 0 && (0, LN.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === KN ? jN("achievements:secretsEarnedOne") : jN("achievements:secretsEarnedMany", {
                        count: KN.toLocaleString(TN.code)
                      })
                    }), FN && (0, LN.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, dN.m)(jN, TN.code, FN)
                    })]
                  }), (0, LN.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: ON.map((NN => {
                      const nN = (0, CN.d)(NN, ZN);
                      return (0, LN.jsx)(BN, {
                        badge: NN,
                        rarities: eN.rarities,
                        picked: NN === Nn,
                        onPick: nN => {
                          nn(NN.key, nN)
                        },
                        dragProps: IN.shelfBadge(NN),
                        endsIn: null === nN || nN === uN ? null : (0, CN.b)(nN, ZN)
                      }, NN.key)
                    }))
                  })]
                }, tN.scope)
              })), oN.length > 0 && (0, LN.jsx)(QN, {
                groups: oN,
                rarities: eN.rarities,
                picked: Nn,
                onPick: nn,
                dragProps: IN.shelfBadge
              }), (0, LN.jsx)("div", {
                ref: YN,
                children: (0, LN.jsx)(lN.b, {
                  snapshot: nN
                })
              }), (0, LN.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), Nn && (0, LN.jsx)(vN, {
            badge: Nn,
            snapshot: nN,
            context: eN,
            shownKey: (null === aN || void 0 === aN ? void 0 : aN.badgeKey) === Nn.key ? aN.tierKey : null,
            onShowTier: NN => {
              EN({
                badgeKey: Nn.key,
                tierKey: NN
              })
            },
            onClose: () => {
              WN(!1)
            },
            nowMs: ZN
          }, Nn.key)]
        })]
      })
    }
  },
  45691: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN,
      h: () => fN,
      l: () => FN
    });
    var tN = eN(77),
      ON = eN(1441),
      VN = eN(1797),
      uN = eN(45683),
      KN = eN(40242),
      HN = eN(1521);

    function FN(NN) {
      const [nN, eN] = (0, tN.useState)(null), [ON, VN] = (0, tN.useState)(null);
      return {
        claiming: nN === NN,
        failed: ON === NN,
        send: nN => {
          eN(NN), VN(null), nN().catch((nN => {
            console.warn("Couldn't claim achievements", nN), VN(NN)
          })).finally((() => {
            eN((nN => nN === NN ? null : nN))
          }))
        }
      }
    }

    function fN(NN) {
      let {
        badge: nN,
        claims: eN,
        className: tN,
        failedClassName: fN
      } = NN;
      const {
        t: rN,
        selectedLanguage: dN
      } = (0, ON.D)(), LN = FN(nN.key), BN = (0, uN.g)(nN);
      return BN ? BN.here ? (0, HN.jsxs)(HN.Fragment, {
        children: [(0, HN.jsx)(VN.m, {
          className: tN,
          disabled: LN.claiming,
          onClick: () => {
            LN.send((() => eN.claim(BN.keys)))
          },
          children: [rN("achievements:claim"), ...(0, KN.L)(rN, dN.code, BN.xp, BN.rewards)].join(" \xb7 ")
        }), LN.failed && (0, HN.jsx)("span", {
          className: fN,
          children: rN("achievements:claimFailed")
        })]
      }) : (0, HN.jsx)(VN.m, {
        className: tN,
        disabled: !0,
        children: rN("achievements:claimIn", {
          game: (0, KN.w)(rN, nN.face.scope)
        })
      }) : null
    }

    function rN(NN) {
      let {
        snapshot: nN,
        claims: eN,
        className: tN,
        failedClassName: uN
      } = NN;
      const {
        t: KN,
        selectedLanguage: fN
      } = (0, ON.D)(), rN = FN("all"), dN = nN.claimable.length;
      return 0 === dN ? null : (0, HN.jsxs)(HN.Fragment, {
        children: [(0, HN.jsx)(VN.m, {
          className: tN,
          disabled: rN.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(dN)
          },
          onClick: () => {
            rN.send(eN.claimAll)
          },
          children: KN("achievements:claimAll", {
            count: dN.toLocaleString(fN.code)
          })
        }), rN.failed && (0, HN.jsx)("span", {
          className: uN,
          children: KN("achievements:claimFailed")
        })]
      })
    }
  },
  45734: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => LN,
      e: () => rN
    });
    eN(45739);
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(40221),
      KN = eN(45717),
      HN = eN(40242),
      FN = eN(45741),
      fN = eN(1521);

    function rN() {
      const {
        t: NN
      } = (0, VN.D)();
      return (0, fN.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: NN("achievements:unverifiedHint"),
        children: NN("achievements:unverified")
      })
    }

    function dN(NN) {
      let {
        snapshot: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, VN.D)(), uN = tN.code, KN = (0, FN.f)(nN);
      return (0, fN.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, fN.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === KN.length ? eN("achievements:creatorGamesEmpty") : eN("achievements:creatorGamesNotice")
        }), KN.map((NN => (0, fN.jsxs)("section", {
          className: ON()("AchievementCreatorGame", {
            Current: NN.current
          }),
          children: [(0, fN.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, fN.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: NN.name
            }), (0, fN.jsx)(rN, {}), (0, fN.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === NN.total ? eN("achievements:creatorUnlockedCount", {
                count: NN.unlocked.toLocaleString(uN)
              }) : eN("achievements:unlockedCount", {
                unlocked: NN.unlocked.toLocaleString(uN),
                total: NN.total.toLocaleString(uN)
              })
            })]
          }), NN.achievements.map((NN => (0, fN.jsx)(BN, {
            view: NN
          }, NN.key)))]
        }, NN.scope)))]
      })
    }

    function LN(NN) {
      let {
        snapshot: nN
      } = NN;
      const {
        t: eN
      } = (0, VN.D)();
      return 0 === (0, FN.f)(nN).length ? null : (0, fN.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, fN.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: eN("achievements:creatorGames")
        }), (0, fN.jsx)(dN, {
          snapshot: nN
        })]
      })
    }

    function BN(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, VN.D)(), FN = null === nN.unlockedAt;
      return (0, fN.jsxs)("div", {
        className: ON()("AchievementRow", {
          Locked: FN
        }),
        children: [(0, fN.jsx)(uN.d, {
          className: "AchievementRowIcon",
          scope: nN.scope,
          id: nN.id,
          locked: FN
        }), (0, fN.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, fN.jsx)("span", {
            className: "AchievementRowTitle",
            children: nN.title
          }), (0, fN.jsx)("span", {
            className: "AchievementRowDescription",
            children: nN.description
          }), (0, fN.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [nN.progress && (0, fN.jsx)(KN.d, {
              value: nN.progress.value,
              target: nN.progress.target
            }), null !== nN.unlockedAt && (0, fN.jsx)("span", {
              children: eN("achievements:unlockedOn", {
                date: (0, HN.d)(tN.code, nN.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45745: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(40266),
      uN = eN(1441),
      KN = eN(1709),
      HN = eN(40242),
      FN = eN(1521);

    function fN(NN) {
      let {
        level: nN,
        totalXp: eN,
        wide: tN = !1
      } = NN;
      const {
        t: fN,
        selectedLanguage: rN
      } = (0, uN.D)();
      if (!VN.e) return null;
      const dN = rN.code,
        LN = (0, HN.W)(fN, dN, nN);
      let BN;
      return tN ? BN = LN : void 0 !== eN && (BN = fN("achievements:xp", {
        xp: eN.toLocaleString(dN)
      })), (0, FN.jsxs)("div", {
        className: ON()("AchievementLevelChip", {
          Wide: tN
        }),
        title: LN,
        children: [(0, FN.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, VN.i)(nN.level)
          },
          children: [(0, FN.jsx)(KN.d, {
            name: "trophy"
          }), fN("achievements:accountLevel", {
            level: nN.level.toLocaleString(dN)
          })]
        }), (tN || void 0 !== BN) && (0, FN.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [tN && (0, FN.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, FN.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * nN.xpIntoLevel / nN.xpForNextLevel + "%"
              }
            })
          }), void 0 !== BN && (0, FN.jsx)("span", {
            className: "AchievementLevelChipText",
            children: BN
          })]
        })]
      })
    }
  },
  45753: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    const tN = 64;
    var ON = eN(1862),
      VN = eN(1375),
      uN = eN(4906),
      KN = eN(40255);
    async function HN(NN) {
      const nN = await VN.userContextManager.getCurrentUserContext(),
        eN = [];
      try {
        for (let VN = 0; VN < NN.length; VN += tN) {
          const KN = {
              achKeys: NN.slice(VN, VN + tN)
            },
            HN = await ON.d.makeSocialApiRequest("/social/claim-achievements", nN, KN, {
              retries: 0
            });
          if (eN.push(...HN.achClaimed), HN.achPass) {
            const {
              achPassSeasonId: NN,
              achPassXp: eN,
              achPassGainedXp: tN
            } = HN.achPass;
            uN.c.noteClaimedXp(nN, NN, eN, tN)
          }
        }
      } finally {
        (0, KN.i)()
      }
      return eN
    }
  },
  45710: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN,
      g: () => fN
    });
    var tN = eN(77),
      ON = eN(1862),
      VN = eN(1375),
      uN = eN(40255);
    let KN = 0;
    const HN = new Set;

    function FN(NN) {
      KN = NN;
      for (const nN of HN) nN()
    }

    function fN() {
      const [NN, nN] = (0, tN.useState)(KN > 0);
      return (0, tN.useEffect)((() => {
        const NN = () => {
          nN(KN > 0)
        };
        return NN(), HN.add(NN), () => {
          HN.delete(NN)
        }
      }), []), NN
    }
    async function rN(NN) {
      FN(KN + 1);
      try {
        const nN = {
            achKeys: [...NN]
          },
          eN = await ON.d.makeSocialApiRequest("/social/set-achievement-showcase", await VN.userContextManager.getCurrentUserContext(), nN, {
            retries: 0
          });
        return (0, uN.i)(), eN.achShowcase
      } finally {
        FN(KN - 1)
      }
    }
  },
  45741: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      f: () => VN
    });
    var tN = eN(4177);

    function ON(NN, nN) {
      let eN = 0;
      for (const VN in NN.unlocks) {
        var ON;
        (null === (ON = (0, tN.l)(VN)) || void 0 === ON ? void 0 : ON.scope) === nN && eN++
      }
      return eN
    }

    function VN(NN) {
      const {
        creatorSet: nN
      } = NN, eN = [];
      if (nN) {
        const {
          scope: VN,
          name: uN
        } = nN.game, KN = nN.achievements.map((nN => {
          const eN = (0, tN.h)(VN, nN.id),
            ON = Object.hasOwn(NN.unlocks, eN) ? NN.unlocks[eN] : null,
            uN = Object.hasOwn(NN.counters, eN) ? NN.counters[eN] : 0;
          return {
            key: eN,
            scope: VN,
            id: nN.id,
            title: nN.title,
            description: nN.description,
            unlockedAt: ON,
            progress: null === ON && void 0 !== nN.target ? {
              value: Math.min(uN, nN.target),
              target: nN.target
            } : null
          }
        }));
        eN.push({
          scope: VN,
          name: uN,
          current: !0,
          unlocked: ON(NN, VN),
          total: KN.length,
          achievements: [...KN.filter((NN => null !== NN.unlockedAt)), ...KN.filter((NN => null === NN.unlockedAt))]
        })
      }
      for (const tN of NN.creatorGames) tN.scope !== (null === nN || void 0 === nN ? void 0 : nN.game.scope) && eN.push({
        scope: tN.scope,
        name: tN.name,
        current: !1,
        unlocked: ON(NN, tN.scope),
        total: null,
        achievements: []
      });
      return eN
    }

    function uN(NN, nN) {
      const eN = (0, tN.l)(nN);
      if (!eN || !(0, tN.j)(eN.scope)) return null;
      const [ON] = VN(NN), uN = null !== ON && void 0 !== ON && ON.current && ON.scope === eN.scope ? ON.achievements.find((NN => NN.key === nN)) : void 0;
      return uN ? {
        ...uN,
        gameName: ON.name
      } : null
    }
  },
  45706: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => HN
    });
    var tN = eN(77),
      ON = eN(1862),
      VN = eN(1373);
    const uN = 6e4;
    let KN = null;

    function HN() {
      const {
        userContext: NN,
        isUserContextUpdating: nN
      } = (0, VN.b)(), [eN, HN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (nN) return;
        let eN = !0;
        return HN(null),
          function(NN, nN) {
            var eN;
            if ((null === (eN = KN) || void 0 === eN ? void 0 : eN.userContext) === NN && nN - KN.requestedAtMs < uN) return KN.response;
            const tN = ON.d.makeSocialApiRequest("/social/get-friends-achievements", NN, {}),
              VN = {
                userContext: NN,
                response: tN,
                requestedAtMs: nN
              };
            return KN = VN, tN.catch((() => {
              KN === VN && (KN = null)
            })), tN
          }(NN, Date.now()).then((NN => {
            eN && null !== NN.achHeld && HN(NN)
          })).catch((NN => {
            console.error("Failed to load friends' achievements", NN)
          })), () => {
            eN = !1
          }
      }), [nN, NN]), eN
    }
    let FN = null;

    function fN(NN, nN) {
      if (FN) return FN(nN);
      const eN = {
        achKey: nN
      };
      return ON.d.makeSocialApiRequest("/social/get-achievement-friends", NN, eN).then((NN => NN.achFriends))
    }
  },
  45750: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      c: () => fN,
      e: () => rN
    });
    var tN = eN(77),
      ON = eN(40229),
      VN = eN(45649),
      uN = eN(45753),
      KN = eN(45710),
      HN = eN(45688);
    const FN = {
        saveShowcase: KN.c,
        claim: uN.d
      },
      fN = {
        achAll: !0
      };

    function rN(NN, nN) {
      const [eN, uN] = (0, tN.useState)(null), KN = (0, tN.useRef)(NN);
      (0, tN.useEffect)((() => {
        KN.current = NN
      }), [NN]);
      const FN = (0, tN.useMemo)((() => {
        var nN;
        if (null === NN || void 0 === NN || !NN.achView || !NN.achAll) return null;
        const tN = (null === eN || void 0 === eN ? void 0 : eN.over) === NN ? eN : null,
          uN = null === (nN = NN.achOwnClaimable) || void 0 === nN ? void 0 : nN.filter((NN => !(null !== tN && void 0 !== tN && tN.claimed.includes(NN))));
        let KN;
        if (uN && NN.achOwnAll) KN = function(NN, nN, eN) {
          var tN;
          const ON = {
            ...nN.achClaims
          };
          for (const VN of Object.keys(nN.achUnlocks)) Object.hasOwn(ON, VN) || eN.includes(VN) || (ON[VN] = 0);
          return (0, VN.e)({
            hasRecord: (null !== (tN = NN.achView.achXp) && void 0 !== tN ? tN : 0) > 0 || Object.keys(nN.achUnlocks).length > 0,
            releasedScopes: NN.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: nN.achUnlocks,
            claims: ON,
            counters: nN.achCounters,
            showcase: NN.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(NN, NN.achOwnAll, uN);
        else {
          const nN = (0, HN.b)(NN.achView, NN.achAll, NN.achReleasedScopes);
          KN = uN ? function(NN, nN) {
            const eN = {
              ...NN.claims
            };
            for (const ON of nN) delete eN[ON];
            const tN = nN.filter((NN => ON.c.isClaimableIn(NN, [])));
            return {
              ...NN,
              hasRecord: NN.xp > 0 || Object.keys(NN.unlocks).length > 0,
              claims: eN,
              unclaimed: nN,
              claimable: tN
            }
          }(nN, uN) : nN
        }
        return null !== tN && void 0 !== tN && tN.showcase ? {
          ...KN,
          showcase: tN.showcase
        } : KN
      }), [NN, eN]);
      if (!nN) return {
        snapshot: FN,
        saveShowcase: null,
        claims: null
      };
      const fN = NN => {
          const nN = KN.current;
          nN && uN((eN => NN((null === eN || void 0 === eN ? void 0 : eN.over) === nN ? eN : {
            over: nN,
            showcase: null,
            claimed: []
          })))
        },
        rN = async NN => {
          if (NN.length > 0) {
            const eN = await nN.claim(NN);
            fN((NN => ({
              ...NN,
              claimed: [...NN.claimed, ...eN]
            })))
          }
        };
      return {
        snapshot: FN,
        saveShowcase: async NN => {
          const eN = await nN.saveShowcase(NN);
          fN((NN => ({
            ...NN,
            showcase: eN
          })))
        },
        claims: {
          claim: rN,
          claimAll: () => {
            var NN;
            return rN(null !== (NN = null === FN || void 0 === FN ? void 0 : FN.claimable) && void 0 !== NN ? NN : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);