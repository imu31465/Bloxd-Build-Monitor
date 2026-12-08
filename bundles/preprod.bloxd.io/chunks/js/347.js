export const id = 347;
export const ids = [347];
export const modules = {
  45480: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => DJ
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(39937),
      GP = RP(1442),
      lP = RP(1706),
      wP = RP(6228),
      IP = RP(45487),
      gP = RP(39917),
      jP = RP(39930),
      vP = RP(1536);

    function yP(PP) {
      let {
        badge: JP,
        rarities: RP,
        picked: AP,
        onPick: fP,
        dragProps: SP,
        endsIn: lP = null,
        caption: wP = null
      } = PP;
      const {
        t: yP,
        selectedLanguage: zP
      } = (0, GP.A)(), {
        face: pP
      } = JP, xP = JP.tiers.length > 1, LP = RP.get(pP.key), HP = (0, IP.j)(JP), ZP = null !== HP, nP = [(0, jP.J)(yP, pP), ...LP ? [(0, jP.w)(yP, zP.code, LP)] : [], ...ZP ? [yP("achievements:toClaimTag")] : [], ...lP ? [(0, jP.p)(yP, zP.code, lP)] : [], ...null !== wP ? [wP] : []].join(" \xb7 ");
      return (0, vP.jsxs)("button", {
        ...SP,
        type: "button",
        className: sP()("AchievementCabinetBadge", {
          Picked: AP,
          ToClaim: ZP
        }),
        "aria-pressed": AP,
        title: nP,
        onClick: PP => {
          fP(PP.currentTarget)
        },
        children: [(0, vP.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, vP.jsx)(gP.b, {
            scope: pP.scope,
            id: pP.id,
            locked: null === pP.unlockedAt,
            hidden: pP.hidden,
            lockBadge: !1
          }), HP && (0, vP.jsx)("span", {
            className: sP()("AchievementCabinetBadgeClaim", {
              Here: HP.here
            })
          }), lP && (0, vP.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, jP.G)(yP, zP.code, lP)
          }), xP && (0, vP.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: JP.tiers.map((PP => (0, vP.jsx)("span", {
              className: sP()("AchievementCabinetBadgeTier", {
                Earned: null !== PP.unlockedAt,
                ToClaim: PP.toClaim
              })
            }, PP.key)))
          })]
        }), null !== wP && (0, vP.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: wP
        })]
      })
    }
    var zP = RP(1784),
      pP = RP(1673),
      xP = RP(45495),
      LP = RP(45504),
      HP = RP(752),
      ZP = RP(151);
    const nP = 5;

    function DP(PP, JP) {
      return null !== JP && PP.achName.toLowerCase() === JP.toLowerCase()
    }
    var TP = RP(4866),
      hP = RP(4421),
      aP = RP(1357),
      YP = RP(2e3),
      iP = RP(45510);

    function WP(PP) {
      let {
        friends: JP,
        achievementKey: RP,
        companion: fP
      } = PP;
      const {
        t: SP,
        selectedLanguage: wP
      } = (0, GP.A)(), {
        userContext: IP
      } = (0, aP.e)(), [gP, jP] = (0, AP.useState)(null), [yP, zP] = (0, AP.useState)(null), pP = (0, AP.useRef)(!0);
      (0, AP.useEffect)((() => (pP.current = !0, () => {
        pP.current = !1
      })), []);
      const xP = function(PP, JP, RP) {
        const AP = (0, ZP.b)(PP.achHeld, JP);
        if (!AP) return null;
        const fP = AP.achNamed.map((JP => PP.achFriends[JP]));
        null !== AP.achWith && (fP.push(PP.achFriends[AP.achWith]), fP.sort(((PP, JP) => PP.achName.localeCompare(JP.achName))));
        const sP = PP => DP(PP, RP),
          SP = fP.some(sP),
          GP = SP ? AP.achCount - 1 : AP.achCount;
        return 0 === GP ? null : {
          count: GP,
          named: fP.filter((PP => !sP(PP))).slice(0, nP),
          others: SP
        }
      }(JP, RP, fP);
      if (!xP) return null;
      const LP = (null === gP || void 0 === gP ? void 0 : gP.key) === RP ? function(PP, JP) {
          return PP.filter((PP => !DP(PP, JP)))
        }(gP.friends, fP) : null,
        HP = LP && LP.length > 0 ? LP : null,
        TP = null !== HP && void 0 !== HP ? HP : xP.named,
        hP = HP ? 0 : xP.count - xP.named.length,
        WP = HP ? HP.length : xP.count;
      return (0, vP.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, vP.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, vP.jsx)(lP.b, {
            name: "user-group"
          }), mP(SP, WP.toLocaleString(wP.code), 1 === WP, xP.others)]
        }), TP.length > 0 && (0, vP.jsxs)("span", {
          className: sP()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== HP
          }),
          children: [TP.map((PP => (0, vP.jsx)(OP, {
            friend: PP
          }, PP.achName))), hP > 0 && (0, vP.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: yP === RP,
            onClick: () => {
              if (yP === RP) return;
              const PP = RP;
              zP(PP), (0, iP.e)(IP, PP).then((JP => {
                pP.current && JP && JP.length > 0 && jP({
                  key: PP,
                  friends: JP
                })
              })).catch((PP => {
                console.error("Failed to load an achievement's friends", PP), pP.current && YP.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                pP.current && zP((JP => JP === PP ? null : JP))
              }))
            },
            children: SP("achievements:friendsMore", {
              count: hP.toLocaleString(wP.code)
            })
          })]
        })]
      })
    }

    function mP(PP, JP, RP, AP) {
      return AP ? RP ? PP("achievements:otherFriendsHaveOne") : PP("achievements:otherFriendsHaveMany", {
        count: JP
      }) : RP ? PP("achievements:friendsHaveOne") : PP("achievements:friendsHaveMany", {
        count: JP
      })
    }

    function OP(PP) {
      let {
        friend: JP
      } = PP;
      const RP = (0, AP.useRef)(null);
      return (0, AP.useEffect)((() => () => {
        hP.c.release(RP)
      }), []), (0, vP.jsx)("button", {
        ref: RP,
        type: "button",
        className: "AchievementFriendName",
        [hP.d]: !0,
        onClick: () => {
          const PP = (0, TP.d)(JP.achName);
          hP.c.toggle(RP, {
            playerSocialPreview: null !== PP && void 0 !== PP ? PP : rP(JP),
            isFriend: !0,
            showLocation: void 0 !== PP,
            anchor: RP.current
          })
        },
        children: JP.achName
      })
    }

    function rP(PP) {
      return {
        isError: !1,
        name: PP.achName,
        urlId: PP.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: HP.b,
        location: {
          status: "offline"
        }
      }
    }
    var XP = RP(45518),
      oP = RP(45521),
      NP = RP(45524),
      cP = RP(45527);

    function FP(PP) {
      let {
        badge: JP,
        snapshot: RP,
        context: fP,
        shownKey: SP,
        onShowTier: yP,
        onClose: pP,
        nowMs: HP
      } = PP;
      const {
        t: ZP,
        selectedLanguage: nP
      } = (0, GP.A)(), DP = (0, IP.r)(JP, SP), TP = (0, IP.n)(JP, DP), hP = null === DP.unlockedAt, aP = (0, jP.l)(ZP, DP), YP = hP ? DP : JP.next, iP = null === YP || null === YP.countsIn || YP.hidden ? null : (0, jP.h)(ZP, YP.countsIn, YP.scope, YP.countsInMaxPerMinute), mP = fP.rarities.get(DP.key), OP = hP || DP.toClaim ? (0, jP.P)(ZP, nP.code, DP.xp) : null, rP = (0, XP.g)(ZP, nP.code, DP, HP), oP = (0, AP.useRef)(null), NP = (0, AP.useRef)(null), {
        after: FP
      } = (0, wP.g)(oP, "y", DP.key), KP = (0, AP.useRef)(!0);
      return (0, AP.useEffect)((() => {
        var PP;
        null === SP || KP.current || (null === (PP = NP.current) || void 0 === PP || PP.focus());
        KP.current = !1
      }), [SP]), (0, vP.jsxs)("div", {
        ref: oP,
        className: sP()("AchievementCabinetDetail", (0, LP.e)(DP.difficulty), {
          MoreBelow: FP
        }),
        children: [(0, vP.jsx)(zP.J, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: ZP("notifications:close"),
          onClick: pP,
          children: (0, vP.jsx)(lP.b, {
            name: "xmark"
          })
        }), (0, vP.jsxs)("div", {
          ref: NP,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, vP.jsx)(gP.b, {
            className: "AchievementCabinetDetailIcon",
            scope: DP.scope,
            id: DP.id,
            locked: hP,
            hidden: DP.hidden
          }), (0, vP.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, vP.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, jP.J)(ZP, DP)
            }), (0, vP.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, vP.jsx)("span", {
                children: (0, jP.A)(ZP, DP.scope)
              }), DP.tier && (0, vP.jsx)("span", {
                children: (0, jP.E)(ZP, DP.tier)
              }), (0, vP.jsx)(LP.d, {
                difficulty: DP.difficulty
              }), null !== OP && (0, vP.jsx)("span", {
                children: OP
              }), DP.toClaim && (0, vP.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: ZP("achievements:toClaimTag")
              }), null !== rP && (0, vP.jsx)("span", {
                children: rP
              })]
            })]
          })]
        }), (aP || null !== iP) && (0, vP.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [aP, null !== iP && (0, vP.jsx)(eP, {
            text: iP
          })]
        }), (0, vP.jsx)(kP, {
          view: DP
        }), mP && (0, vP.jsx)(cP.c, {
          rarity: mP
        }), null !== DP.companion && (0, vP.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, vP.jsx)(lP.b, {
            name: "user-group"
          }), ZP("achievements:earnedWith", {
            name: DP.companion
          })]
        }), fP.friends && (0, vP.jsx)(WP, {
          friends: fP.friends,
          achievementKey: DP.key,
          companion: DP.companion
        }), (fP.claims || fP.saveShowcase) && (0, vP.jsxs)("div", {
          className: sP()("AchievementCabinetDetailActions", {
            Hidden: hP
          }),
          children: [fP.claims && (0, vP.jsx)(xP.i, {
            badge: JP,
            claims: fP.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== JP.face.unlockedAt && fP.saveShowcase && (0, vP.jsx)(dP, {
            badge: JP,
            snapshot: RP,
            save: fP.saveShowcase
          })]
        }), TP.length > 0 && (0, vP.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: TP.map((PP => (0, vP.jsx)("li", {
            children: (0, vP.jsx)(qP, {
              view: PP,
              next: PP === JP.next,
              onPick: () => {
                yP(PP.key)
              }
            })
          }, PP.key)))
        })]
      })
    }

    function kP(PP) {
      let {
        view: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, GP.A)();
      return null !== JP.unlockedAt ? (0, vP.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: JP.undated ? RP("achievements:earned") : RP("achievements:unlockedOn", {
          date: (0, jP.c)(AP.code, JP.unlockedAt)
        })
      }) : JP.hidden ? (0, vP.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: RP("achievements:secretProgress")
      }) : JP.progress && (0, vP.jsx)(NP.b, {
        value: JP.progress.value,
        target: JP.progress.target
      })
    }

    function qP(PP) {
      let {
        view: JP,
        next: RP,
        onPick: AP
      } = PP;
      const {
        t: fP,
        selectedLanguage: SP
      } = (0, GP.A)(), lP = null === JP.unlockedAt, wP = lP ? (0, jP.P)(fP, SP.code, JP.xp) : JP.undated ? fP("achievements:earned") : (0, jP.c)(SP.code, JP.unlockedAt);
      return (0, vP.jsxs)("button", {
        type: "button",
        className: sP()("AchievementCabinetTier", (0, LP.e)(JP.difficulty), {
          Locked: lP,
          Next: RP
        }),
        onClick: AP,
        children: [(0, vP.jsx)(gP.b, {
          scope: JP.scope,
          id: JP.id,
          locked: lP,
          hidden: JP.hidden,
          lockBadge: !1
        }), (0, vP.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, vP.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, vP.jsx)("span", {
              children: (0, jP.J)(fP, JP)
            }), (0, vP.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, vP.jsx)(LP.d, {
                difficulty: JP.difficulty
              }), null !== wP && (0, vP.jsxs)("span", {
                children: [wP, JP.toClaim && (0, vP.jsxs)(vP.Fragment, {
                  children: [" \xb7 ", (0, vP.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: fP("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, vP.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, jP.l)(fP, JP)
          }), RP && (0, vP.jsx)(kP, {
            view: JP
          })]
        })]
      })
    }

    function eP(PP) {
      let {
        text: JP
      } = PP;
      return (0, vP.jsx)(pP.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, vP.jsx)("div", {
          className: "CircleInfoTooltip",
          children: JP
        }),
        children: (0, vP.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": JP,
          children: (0, vP.jsx)(lP.b, {
            name: "circle-question"
          })
        })
      })
    }

    function dP(PP) {
      let {
        badge: JP,
        snapshot: RP,
        save: fP
      } = PP;
      const {
        t: sP
      } = (0, GP.A)(), [wP, gP] = (0, AP.useState)(!1), jP = (0, oP.f)(), [yP, xP] = (0, AP.useState)(null), LP = PP => (0, IP.b)(JP, PP), HP = RP.showcase.some(LP), ZP = !HP && RP.showcase.length >= SP.d;
      return (0, vP.jsxs)(vP.Fragment, {
        children: [(0, vP.jsx)(pP.g, {
          tooltipInner: sP("achievements:showcaseFull"),
          hideTooltip: !ZP,
          children: (0, vP.jsxs)(zP.O, {
            className: "AchievementCabinetDetailAction",
            active: HP,
            disabled: ZP || wP || jP,
            onClick: () => {
              const PP = JP.face.key;
              gP(!0), xP(null), fP(HP ? RP.showcase.filter((PP => !LP(PP))) : [...RP.showcase, PP]).catch((JP => {
                console.warn("Couldn't save the achievement showcase", JP), xP(PP)
              })).finally((() => {
                gP(!1)
              }))
            },
            children: [(0, vP.jsx)(lP.b, {
              name: "star"
            }), sP(HP ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), yP === JP.face.key && (0, vP.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: sP("achievements:showcaseFailed")
        })]
      })
    }

    function KP(PP) {
      let {
        groups: JP,
        rarities: RP,
        picked: AP,
        onPick: fP,
        dragProps: sP
      } = PP;
      const {
        t: SP,
        selectedLanguage: lP
      } = (0, GP.A)();
      return (0, vP.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, vP.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, vP.jsx)("span", {
            children: SP("achievements:limitedTime")
          })
        }), JP.map((PP => {
          var JP;
          let {
            set: GP,
            badges: wP
          } = PP;
          return (0, vP.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [GP && (0, vP.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, jP.A)(SP, GP.scope)
            }), (0, vP.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: wP.map((PP => {
                const JP = (0, XP.j)(PP.face.definition);
                return (0, vP.jsx)(yP, {
                  badge: PP,
                  rarities: RP,
                  picked: PP === AP,
                  onPick: JP => {
                    fP(PP.key, JP)
                  },
                  dragProps: sP(PP),
                  caption: null === JP ? null : (0, jP.d)(lP.code, JP)
                }, PP.key)
              }))
            })]
          }, null !== (JP = null === GP || void 0 === GP ? void 0 : GP.scope) && void 0 !== JP ? JP : "")
        }))]
      })
    }
    var BP = RP(45535),
      QP = RP(45493),
      CP = RP(45545);

    function MP(PP) {
      let {
        snapshot: JP,
        sets: RP,
        onPick: fP,
        onCreatorGames: SP
      } = PP;
      const {
        t: lP
      } = (0, GP.A)(), IP = (0, CP.e)(JP), gP = (0, AP.useRef)(null), yP = `${RP.map((PP=>PP.scope)).join()}/${IP.length>0}`, {
        before: zP,
        after: pP
      } = (0, wP.g)(gP, "x", yP), xP = (PP, JP) => {
        const RP = gP.current,
          AP = PP * RP.clientWidth * .75,
          fP = (0, wP.c)(RP, "x", RP.scrollLeft + AP),
          sP = PP < 0 ? RP.firstElementChild : RP.lastElementChild;
        (PP < 0 ? !fP.before : !fP.after) && sP instanceof HTMLElement && document.activeElement === JP && JP.matches(":focus-visible") && sP.focus({
          preventScroll: !0
        }), RP.scrollBy({
          left: AP,
          behavior: "smooth"
        })
      };
      return (0, vP.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [zP && (0, vP.jsx)(UP, {
          direction: -1,
          onClick: xP
        }), (0, vP.jsxs)("div", {
          ref: gP,
          className: sP()("AchievementSetPicker", {
            FadeBefore: zP,
            FadeAfter: pP
          }),
          children: [RP.map((PP => {
            const RP = (0, QP.s)(JP, PP);
            return (0, vP.jsx)(tP, {
              name: (0, jP.A)(lP, PP.scope),
              count: lP("achievements:unlockedCount", {
                unlocked: RP.unlocked,
                total: RP.total
              }),
              toClaim: RP.toClaim,
              mastered: RP.mastered,
              onClick: () => {
                fP(PP.scope)
              }
            }, PP.scope)
          })), IP.length > 0 && (0, vP.jsx)(tP, {
            name: lP("achievements:creatorGames"),
            count: lP("achievements:creatorUnlockedCount", {
              count: IP.reduce(((PP, JP) => PP + JP.unlocked), 0)
            }),
            mastered: !1,
            onClick: SP
          })]
        }), pP && (0, vP.jsx)(UP, {
          direction: 1,
          onClick: xP
        })]
      })
    }

    function UP(PP) {
      let {
        direction: JP,
        onClick: RP
      } = PP;
      const {
        t: AP
      } = (0, GP.A)();
      return (0, vP.jsx)("button", {
        type: "button",
        className: sP()("AchievementSetPickerArrow", JP < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": AP(JP < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: PP => {
          RP(JP, PP.currentTarget)
        },
        children: (0, vP.jsx)(lP.b, {
          name: JP < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function tP(PP) {
      let {
        name: JP,
        count: RP,
        toClaim: AP = 0,
        mastered: fP,
        onClick: SP
      } = PP;
      const {
        t: lP,
        selectedLanguage: wP
      } = (0, GP.A)(), IP = lP("achievements:toClaim", {
        count: AP.toLocaleString(wP.code)
      });
      return (0, vP.jsxs)("div", {
        ...(0, zP.X)({
          focusOnClick: !1
        }),
        className: sP()("AchievementSetPickerChip", {
          Mastered: fP
        }),
        onClick: SP,
        children: [(0, vP.jsx)("span", {
          className: "AchievementSetPickerName",
          children: JP
        }), (0, vP.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: RP
        }), AP > 0 && (0, vP.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: IP,
          "aria-label": IP,
          children: AP.toLocaleString(wP.code)
        })]
      })
    }

    function bP(PP, JP, RP) {
      const AP = [...PP];
      return RP < AP.length ? [AP[JP], AP[RP]] = [AP[RP], AP[JP]] : AP.push(...AP.splice(JP, 1)), AP
    }

    function VP(PP, JP, RP) {
      let AP;
      if ("shelf" === JP.from) {
        if (null === JP.badge.face.unlockedAt || "off" === RP) return null;
        AP = function(PP, JP, RP) {
          const AP = PP.findIndex((PP => (0, IP.b)(JP, PP))),
            fP = [...PP];
          return -1 !== AP ? (fP[AP] = JP.face.key, bP(fP, AP, RP)) : (RP < fP.length ? fP[RP] = JP.face.key : fP.push(JP.face.key), fP)
        }(PP, JP.badge, RP)
      } else {
        if (JP.index < 0 || JP.index >= PP.length) return null;
        const {
          index: fP
        } = JP;
        AP = "off" === RP ? PP.filter(((PP, JP) => JP !== fP)) : bP(PP, fP, RP)
      }
      return AP.length === PP.length && AP.every(((JP, RP) => JP === PP[RP])) || AP.length > SP.d ? null : AP
    }
    const EP = 400,
      uP = 8,
      PJ = 24,
      JJ = 48,
      RJ = .84,
      AJ = 50,
      fJ = "data-achievement-drop",
      sJ = {
        phase: "idle"
      },
      SJ = {
        type: "none"
      };

    function GJ(PP, JP) {
      return {
        state: PP,
        effect: JP
      }
    }

    function lJ(PP) {
      return GJ(sJ, "dragging" === PP.phase ? {
        type: "cancel"
      } : "pending" === PP.phase ? {
        type: "release"
      } : SJ)
    }

    function wJ(PP, JP, RP) {
      return Math.hypot(JP - PP.startX, RP - PP.startY) > uP
    }

    function IJ(PP) {
      return String(PP)
    }
    var gJ = RP(11235);
    const jJ = 600,
      vJ = 150;

    function yJ(PP, JP) {
      var RP, AP, fP;
      return "off" === (fP = null === (RP = document.elementFromPoint(PP, JP)) || void 0 === RP || null === (AP = RP.closest(`[${fJ}]`)) || void 0 === AP ? void 0 : AP.getAttribute(fJ)) || "row" === fP ? fP : null !== fP && void 0 !== fP && /^\d+$/.test(fP) ? Number(fP) : null
    }

    function zJ(PP) {
      const JP = new AbortController;
      window.addEventListener("click", (RP => {
        RP.target instanceof Node && PP.contains(RP.target) && (RP.preventDefault(), RP.stopPropagation()), JP.abort()
      }), {
        capture: !0,
        signal: JP.signal
      }), setTimeout((() => {
        JP.abort()
      }), jJ)
    }

    function pJ(PP, JP, RP, AP, fP, sP, SP) {
      let GP, lP = sJ,
        wP = 0,
        IP = 0,
        gP = null,
        jP = {
          x: PP.clientX,
          y: PP.clientY
        },
        vP = !1,
        yP = !1;
      const zP = new AbortController,
        pP = PP.target instanceof Node && PP.target !== JP ? PP.target : null;
      null === pP || void 0 === pP || pP.addEventListener("touchmove", fP, {
        passive: !1,
        signal: zP.signal
      });
      const xP = () => {
          if (null === gP) return null;
          const PP = (JP = jP.x, RP = jP.y, AP = gP.height, {
            x: JP,
            y: RP - PJ - AP / 2
          });
          var JP, RP, AP;
          gP.moveTo(PP.x, PP.y);
          const fP = yJ(PP.x, PP.y);
          return yP = "number" === typeof fP || "row" === fP, "row" === fP ? null : fP
        },
        LP = (PP, JP) => {
          jP = {
            x: PP,
            y: JP
          }, sP().over(RP, xP())
        },
        HP = PP => {
          const JP = PP - IP;
          if (IP = PP, wP = requestAnimationFrame(HP), null === AP || !vP || yP) return;
          const RP = AP.getBoundingClientRect(),
            fP = AP.scrollTop;
          AP.scrollTop += function(PP, JP, RP, AP) {
            const fP = Math.min(JJ, (RP - JP) / 3);
            if (fP <= 0) return 0;
            const sP = PP < JP + fP ? -(JP + fP - PP) : PP > RP - fP ? PP - (RP - fP) : 0;
            if (0 === sP) return 0;
            const SP = Math.ceil(RJ * Math.min(AP, AJ) * Math.min(1, Math.abs(sP) / fP));
            return Math.sign(sP) * SP
          }(jP.y, RP.top, RP.bottom, JP), AP.scrollTop !== fP && LP(jP.x, jP.y)
        },
        ZP = PP => {
          var RP;
          clearTimeout(GP), cancelAnimationFrame(wP), zP.abort(), null === (RP = gP) || void 0 === RP || RP.remove(), gP = null, PP && zJ(JP), SP()
        },
        nP = PP => {
          switch (PP.type) {
            case "none":
              return;
            case "wait":
              return void(GP = setTimeout((() => {
                DP({
                  type: "hold"
                })
              }), EP));
            case "release":
              return void ZP(!1);
            case "pickUp":
              return gJ.h.play("badgePickedUp"), gP = function(PP) {
                var JP, RP;
                const AP = null !== (JP = PP.querySelector(".AchievementIcon")) && void 0 !== JP ? JP : PP,
                  fP = document.createElement("div");
                fP.className = "AchievementShowcaseTouchDragBadge", fP.style.fontSize = getComputedStyle(PP).fontSize, fP.append(AP.cloneNode(!0)), (null !== (RP = PP.closest(".AchievementCabinetView")) && void 0 !== RP ? RP : document.body).append(fP);
                const sP = fP.getBoundingClientRect();
                return {
                  height: sP.height,
                  moveTo: (PP, JP) => {
                    fP.style.transform = `translate(${PP-sP.left-sP.width/2}px, ${JP-sP.top-sP.height/2}px)`
                  },
                  remove: () => {
                    fP.remove()
                  }
                }
              }(JP), sP().pickUp(RP), LP(PP.x, PP.y), void(wP = requestAnimationFrame((PP => {
                IP = PP, HP(PP)
              })));
            case "drag":
              return vP = PP.moved, void LP(PP.x, PP.y);
            case "drop": {
              jP = {
                x: PP.x,
                y: PP.y
              };
              const JP = xP();
              return ZP(!0), void sP().drop(RP, JP)
            }
            case "cancel":
              return ZP(!0), void sP().cancel();
            case "tap":
              return ZP(!1), sP().cancel(), JP.click(), void zJ(JP)
          }
        },
        DP = PP => {
          const JP = function(PP, JP) {
            switch (JP.type) {
              case "press": {
                if ("idle" !== PP.phase) return GJ(PP, SJ);
                const {
                  pointerId: RP,
                  x: AP,
                  y: fP
                } = JP;
                return GJ({
                  phase: "pending",
                  pointerId: RP,
                  startX: AP,
                  startY: fP,
                  x: AP,
                  y: fP
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === PP.phase || JP.pointerId === PP.pointerId ? GJ(PP, SJ) : lJ(PP);
              case "move": {
                if ("idle" === PP.phase || JP.pointerId !== PP.pointerId) return GJ(PP, SJ);
                const {
                  x: RP,
                  y: AP
                } = JP;
                if ("pending" === PP.phase) return wJ(PP, RP, AP) ? lJ(PP) : GJ({
                  ...PP,
                  x: RP,
                  y: AP
                }, SJ);
                const fP = PP.moved || wJ(PP, RP, AP);
                return GJ({
                  ...PP,
                  moved: fP
                }, {
                  type: "drag",
                  x: RP,
                  y: AP,
                  moved: fP
                })
              }
              case "hold":
                return "pending" !== PP.phase ? GJ(PP, SJ) : GJ({
                  phase: "dragging",
                  pointerId: PP.pointerId,
                  startX: PP.startX,
                  startY: PP.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: PP.x,
                  y: PP.y
                });
              case "up":
                return "idle" === PP.phase || JP.pointerId !== PP.pointerId ? GJ(PP, SJ) : "pending" === PP.phase ? GJ(sJ, {
                  type: "release"
                }) : GJ(sJ, PP.moved || wJ(PP, JP.x, JP.y) ? {
                  type: "drop",
                  x: JP.x,
                  y: JP.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === PP.phase || void 0 !== JP.pointerId && JP.pointerId !== PP.pointerId ? GJ(PP, SJ) : lJ(PP)
            }
          }(lP, PP);
          lP = JP.state, nP(JP.effect)
        },
        {
          signal: TP
        } = zP;
      return window.addEventListener("pointerdown", (PP => {
        DP({
          type: "pointerDown",
          pointerId: PP.pointerId
        })
      }), {
        capture: !0,
        signal: TP
      }), window.addEventListener("pointermove", (PP => {
        DP({
          type: "move",
          pointerId: PP.pointerId,
          x: PP.clientX,
          y: PP.clientY
        })
      }), {
        signal: TP
      }), window.addEventListener("pointerup", (PP => {
        DP({
          type: "up",
          pointerId: PP.pointerId,
          x: PP.clientX,
          y: PP.clientY
        })
      }), {
        signal: TP
      }), window.addEventListener("pointercancel", (PP => {
        DP({
          type: "cancel",
          pointerId: PP.pointerId
        })
      }), {
        signal: TP
      }), window.addEventListener("contextmenu", (PP => {
        PP.preventDefault()
      }), {
        capture: !0,
        signal: TP
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && DP({
          type: "cancel"
        })
      }), {
        signal: TP
      }), window.addEventListener("blur", (() => {
        DP({
          type: "cancel"
        })
      }), {
        signal: TP
      }), DP({
        type: "press",
        pointerId: PP.pointerId,
        x: PP.clientX,
        y: PP.clientY
      }), {
        dispatch: DP,
        dragging: () => "dragging" === lP.phase
      }
    }

    function xJ(PP, JP, RP) {
      const [fP, sP] = (0, AP.useState)(null), [SP, GP] = (0, AP.useState)(null), [lP, wP] = (0, AP.useState)((() => window.matchMedia("(pointer: fine)").matches)), IP = (0, AP.useRef)(void 0), gP = () => {
        clearTimeout(IP.current), sP(null), GP(null)
      }, jP = function(PP, JP) {
        const RP = (0, AP.useRef)(JP);
        RP.current = JP;
        const fP = (0, AP.useRef)(null),
          sP = (0, AP.useCallback)((() => {
            var PP;
            null === (PP = fP.current) || void 0 === PP || PP.dispatch({
              type: "cancel"
            })
          }), []);
        (0, AP.useEffect)((() => sP), [sP]);
        const SP = (0, AP.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, AP.useEffect)((() => {
          const JP = PP.current;
          if (null === JP) return;
          const RP = new AbortController,
            {
              signal: AP
            } = RP;
          return JP.addEventListener("scroll", (() => {
            SP.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: AP
          }), JP.addEventListener("pointercancel", (() => {
            SP.current.swiped = !0
          }), {
            signal: AP
          }), window.addEventListener("pointerup", (() => {
            SP.current.swiped = !1
          }), {
            signal: AP
          }), () => {
            RP.abort()
          }
        }), [PP]);
        const GP = (0, AP.useCallback)((PP => {
            var JP;
            null !== (JP = fP.current) && void 0 !== JP && JP.dragging() && PP.cancelable && PP.preventDefault()
          }), []),
          lP = (0, AP.useCallback)((PP => {
            null === PP || void 0 === PP || PP.addEventListener("touchmove", GP, {
              passive: !1
            })
          }), [GP]);
        return {
          press: (JP, AP, sP) => {
            if (!JP.isPrimary || null !== fP.current) return;
            if (SP.current.swiped && performance.now() - SP.current.lastScrollAt < vJ) return;
            const lP = pJ(JP, AP, sP, PP.current, GP, (() => RP.current), (() => {
              fP.current === lP && (fP.current = null)
            }));
            fP.current = lP
          },
          cancel: sP,
          scrollBlocker: lP
        }
      }(RP, {
        pickUp: sP,
        over: (JP, RP) => {
          GP(null !== RP && null !== VP(PP, JP, RP) ? RP : null)
        },
        drop: (RP, AP) => {
          const fP = null === AP ? null : VP(PP, RP, AP);
          gP(), null !== fP && (null === JP || void 0 === JP || JP(fP))
        },
        cancel: gP
      }), vP = PP.join("\n"), {
        cancel: yP
      } = jP;
      (0, AP.useEffect)((() => {
        yP(), clearTimeout(IP.current), sP(null), GP(null)
      }), [vP, yP]);
      const zP = JP => null === fP ? null : VP(PP, fP, JP),
        pP = PP => ({
          [fJ]: IJ(PP),
          onDragOver: JP => {
            JP.stopPropagation(), null !== zP(PP) ? (JP.preventDefault(), JP.dataTransfer.dropEffect = "move", GP(PP)) : GP(null)
          },
          onDragLeave: JP => {
            (function(PP) {
              const {
                relatedTarget: JP,
                currentTarget: RP,
                clientX: AP,
                clientY: fP
              } = PP;
              if (JP instanceof Node) return !RP.contains(JP);
              const sP = RP.getBoundingClientRect();
              return AP < sP.left || AP >= sP.right || fP < sP.top || fP >= sP.bottom
            })(JP) && GP((JP => JP === PP ? null : JP))
          },
          onDrop: RP => {
            RP.preventDefault(), RP.stopPropagation();
            const AP = zP(PP);
            gP(), null !== AP && (null === JP || void 0 === JP || JP(AP))
          }
        }),
        xP = PP => ({
          ref: jP.scrollBlocker,
          draggable: lP,
          onPointerDown: JP => {
            wP("mouse" === JP.pointerType), "mouse" !== JP.pointerType && jP.press(JP.nativeEvent, JP.currentTarget, PP)
          },
          onDragStart: JP => {
            ! function(PP) {
              PP.dataTransfer.effectAllowed = "move", PP.dataTransfer.setData("text/plain", "")
            }(JP), clearTimeout(IP.current), IP.current = setTimeout((() => {
              sP(PP)
            }))
          },
          onDragEnd: gP
        });
      return {
        shelfBadge: PP => null !== JP && null !== PP.face.unlockedAt ? xP({
          from: "shelf",
          badge: PP
        }) : void 0,
        slot: (PP, RP) => ({
          props: null === JP ? {} : {
            ...RP ? xP({
              from: "showcase",
              index: PP
            }) : {},
            ...pP(PP)
          },
          dragged: "showcase" === (null === fP || void 0 === fP ? void 0 : fP.from) && fP.index === PP,
          target: null !== zP(PP),
          over: SP === PP
        }),
        row: () => null === JP ? {} : {
          [fJ]: IJ("row"),
          onDragOver: PP => {
            PP.stopPropagation(), GP(null)
          },
          onDrop: PP => {
            PP.stopPropagation()
          }
        },
        off: () => null === JP ? {} : pP("off")
      }
    }
    const LJ = "(max-width: 600px)",
      HJ = .6,
      ZJ = 120;

    function nJ(PP, JP) {
      return JP.offsetHeight + (parseFloat(getComputedStyle(PP).rowGap) || 0)
    }

    function DJ(PP) {
      let {
        snapshot: JP,
        context: RP,
        openOnKey: fP = null
      } = PP;
      const {
        t: zP,
        selectedLanguage: pP
      } = (0, GP.A)(), [xP, LP] = (0, AP.useState)(null), HP = (0, AP.useRef)(new Map), ZP = (0, AP.useRef)(null), nP = (0, AP.useRef)(null), DP = (0, AP.useRef)(null), TP = (0, AP.useRef)(null), hP = (0, AP.useRef)(null), aP = (0, XP.l)(JP.shown.sets), YP = (0, AP.useMemo)((() => (0, IP.k)(JP, aP)), [JP, aP]), iP = YP.map((PP => PP.scope)).join(), WP = void 0 === JP.otherPlayer || null !== RP.saveShowcase, mP = function(PP, JP) {
        const [RP, fP] = (0, AP.useState)(null), sP = JP && !1 !== RP, {
          cabinet: SP,
          column: GP,
          showcase: lP,
          shelves: wP
        } = PP;
        (0, AP.useLayoutEffect)((() => {
          const PP = SP.current,
            JP = GP.current,
            RP = lP.current;
          if (null === PP || null === JP || null === RP) return;
          const AP = () => {
            const AP = window.matchMedia(LJ).matches ? PP.clientHeight * HJ : 0;
            fP(JP.clientHeight - AP - nJ(JP, RP) >= ZJ)
          };
          AP();
          const sP = new ResizeObserver(AP);
          return sP.observe(JP), sP.observe(RP), () => {
            sP.disconnect()
          }
        }), [SP, GP, lP, sP]);
        const IP = (0, AP.useRef)(null);
        return (0, AP.useLayoutEffect)((() => {
          if (null === RP) return;
          const PP = IP.current;
          if (IP.current = sP, !1 !== PP || !sP) return;
          const JP = GP.current,
            AP = lP.current,
            fP = wP.current,
            SP = null === fP || void 0 === fP ? void 0 : fP.querySelector(".AchievementCabinetBadge.Picked");
          if (JP && AP && fP && SP) {
            const PP = SP.getBoundingClientRect(),
              RP = fP.getBoundingClientRect().top - PP.top;
            RP > 0 && RP < nJ(JP, AP) + PP.height && (fP.scrollTop -= RP)
          }
        }), [GP, lP, wP, sP, RP]), sP
      }({
        cabinet: hP,
        column: DP,
        showcase: TP,
        shelves: nP
      }, WP && JP.showcase.length > 0), OP = (0, AP.useMemo)((() => (0, XP.f)(JP, aP)), [JP, aP]), {
        after: rP
      } = (0, wP.g)(nP, "y", `${iP}|${mP}|${OP.length>0}`), {
        saveShowcase: NP
      } = RP, cP = (0, oP.f)(), kP = xJ(JP.showcase, NP && !cP ? PP => {
        NP(PP).catch((PP => {
          console.warn("Couldn't save the achievement showcase", PP)
        }))
      } : null, nP), qP = (0, AP.useMemo)((() => YP.map((PP => ({
        set: PP,
        badges: (0, IP.p)(JP, PP, aP),
        mastered: (0, QP.s)(JP, PP, aP).mastered,
        retiresAtMs: (0, XP.k)(PP)
      })))), [JP, YP, aP]), eP = (0, AP.useMemo)((() => [...qP, ...OP].flatMap((PP => PP.badges))), [qP, OP]), [dP] = (0, AP.useState)((() => null !== fP && (0, IP.i)(eP, fP) ? fP : null)), [CP, UP] = (0, AP.useState)((() => {
        const PP = null === dP ? null : (0, IP.i)(eP, dP);
        return null === dP || null === PP || PP.face.key === dP ? null : {
          badgeKey: PP.key,
          tierKey: dP
        }
      })), [tP, bP] = (0, AP.useState)(null !== dP), [VP, EP] = (0, AP.useState)((() => ({
        withRecord: JP.hasRecord,
        key: null !== dP && void 0 !== dP ? dP : (0, IP.m)(JP, qP[0].badges)
      })));
      !VP.withRecord && JP.hasRecord && EP({
        withRecord: !0,
        key: null !== dP && void 0 !== dP ? dP : (0, IP.m)(JP, qP[0].badges)
      }), (0, AP.useEffect)((() => {
        if (null === dP) return;
        const PP = requestAnimationFrame((() => {
          var PP;
          const JP = null === (PP = nP.current) || void 0 === PP ? void 0 : PP.querySelector(".AchievementCabinetBadge.Picked");
          null === JP || void 0 === JP || JP.scrollIntoView({
            block: window.matchMedia(LJ).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(PP)
        }
      }), []);
      const uP = null !== xP && void 0 !== xP ? xP : VP.key,
        PJ = null === uP ? null : (0, IP.i)(eP, uP),
        JJ = (PP, JP) => {
          LP(PP), UP(null), bP(!0), null !== JP && window.matchMedia(LJ).matches && requestAnimationFrame((() => {
            JP.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        RJ = WP && (0, vP.jsxs)("div", {
          ...kP.row(),
          ref: TP,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: SP.d
          }, ((PP, RP) => {
            const AP = RP < JP.showcase.length ? (0, QP.d)(JP, JP.showcase[RP]) : null,
              fP = kP.slot(RP, null !== AP),
              SP = {
                ...fP.props,
                className: sP()("AchievementCabinetShowcaseSlot", {
                  Dragged: fP.dragged,
                  DropTarget: fP.target,
                  DropOver: fP.over
                })
              };
            return AP ? (0, vP.jsx)("button", {
              ...SP,
              type: "button",
              onClick: PP => {
                JJ(AP.key, mP ? null : PP.currentTarget)
              },
              children: (0, vP.jsx)(gP.b, {
                scope: AP.scope,
                id: AP.id,
                locked: !1
              })
            }, RP) : (0, vP.jsx)("span", {
              ...SP
            }, RP)
          })), (0, vP.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: zP("achievements:showcaseLabel")
          })]
        });
      return (0, vP.jsxs)("div", {
        ref: hP,
        className: sP()("AchievementCabinetView", {
          SheetOpen: tP && null !== PJ
        }),
        children: [(0, vP.jsx)(MP, {
          snapshot: JP,
          sets: YP,
          onPick: PP => {
            var JP, RP, AP;
            const fP = qP.find((JP => JP.set.scope === PP)).badges,
              sP = null !== (JP = (0, IP.l)(fP)) && void 0 !== JP ? JP : null === (RP = fP[0]) || void 0 === RP ? void 0 : RP.key;
            sP && (LP(sP), UP(null)), bP(!1), null === (AP = HP.current.get(PP)) || void 0 === AP || AP.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var PP;
            bP(!1), null === (PP = ZP.current) || void 0 === PP || PP.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, vP.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, vP.jsxs)("div", {
            ...kP.off(),
            ref: DP,
            className: "AchievementCabinetShelvesColumn",
            children: [mP && RJ, (0, vP.jsxs)("div", {
              ref: nP,
              className: sP()("AchievementCabinetShelves", {
                MoreBelow: rP
              }),
              children: [!mP && RJ, qP.map((PP => {
                let {
                  set: AP,
                  badges: fP,
                  mastered: sP,
                  retiresAtMs: SP
                } = PP;
                const GP = (0, QP.p)(JP, AP.scope),
                  wP = null === SP || sP ? null : (0, XP.b)(SP, aP);
                return (0, vP.jsxs)("section", {
                  ref: PP => {
                    PP ? HP.current.set(AP.scope, PP) : HP.current.delete(AP.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, vP.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [sP && (0, vP.jsx)(lP.b, {
                      name: "crown"
                    }), (0, vP.jsx)("span", {
                      children: (0, jP.A)(zP, AP.scope)
                    }), GP > 0 && (0, vP.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === GP ? zP("achievements:secretsEarnedOne") : zP("achievements:secretsEarnedMany", {
                        count: GP.toLocaleString(pP.code)
                      })
                    }), wP && (0, vP.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, jP.p)(zP, pP.code, wP)
                    })]
                  }), (0, vP.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: fP.map((PP => {
                      const JP = (0, XP.c)(PP, aP);
                      return (0, vP.jsx)(yP, {
                        badge: PP,
                        rarities: RP.rarities,
                        picked: PP === PJ,
                        onPick: JP => {
                          JJ(PP.key, JP)
                        },
                        dragProps: kP.shelfBadge(PP),
                        endsIn: null === JP || JP === SP ? null : (0, XP.b)(JP, aP)
                      }, PP.key)
                    }))
                  })]
                }, AP.scope)
              })), OP.length > 0 && (0, vP.jsx)(KP, {
                groups: OP,
                rarities: RP.rarities,
                picked: PJ,
                onPick: JJ,
                dragProps: kP.shelfBadge
              }), (0, vP.jsx)("div", {
                ref: ZP,
                children: (0, vP.jsx)(BP.d, {
                  snapshot: JP
                })
              }), (0, vP.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), PJ && (0, vP.jsx)(FP, {
            badge: PJ,
            snapshot: JP,
            context: RP,
            shownKey: (null === CP || void 0 === CP ? void 0 : CP.badgeKey) === PJ.key ? CP.tierKey : null,
            onShowTier: PP => {
              UP({
                badgeKey: PJ.key,
                tierKey: PP
              })
            },
            onClose: () => {
              bP(!1)
            },
            nowMs: aP
          }, PJ.key)]
        })]
      })
    }
  },
  45495: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => gP,
      i: () => IP,
      m: () => wP
    });
    var AP = RP(71),
      fP = RP(1442),
      sP = RP(1784),
      SP = RP(45487),
      GP = RP(39930),
      lP = RP(1536);

    function wP(PP) {
      const [JP, RP] = (0, AP.useState)(null), [fP, sP] = (0, AP.useState)(null);
      return {
        claiming: JP === PP,
        failed: fP === PP,
        send: JP => {
          RP(PP), sP(null), JP().catch((JP => {
            console.warn("Couldn't claim achievements", JP), sP(PP)
          })).finally((() => {
            RP((JP => JP === PP ? null : JP))
          }))
        }
      }
    }

    function IP(PP) {
      let {
        badge: JP,
        claims: RP,
        className: AP,
        failedClassName: IP
      } = PP;
      const {
        t: gP,
        selectedLanguage: jP
      } = (0, fP.A)(), vP = wP(JP.key), yP = (0, SP.j)(JP);
      return yP ? yP.here ? (0, lP.jsxs)(lP.Fragment, {
        children: [(0, lP.jsx)(sP.j, {
          className: AP,
          disabled: vP.claiming,
          onClick: () => {
            vP.send((() => RP.claim(yP.keys)))
          },
          children: [gP("achievements:claim"), ...(0, GP.M)(gP, jP.code, yP.xp, yP.rewards)].join(" \xb7 ")
        }), vP.failed && (0, lP.jsx)("span", {
          className: IP,
          children: gP("achievements:claimFailed")
        })]
      }) : (0, lP.jsx)(sP.j, {
        className: AP,
        disabled: !0,
        children: gP("achievements:claimIn", {
          game: (0, GP.A)(gP, JP.face.scope)
        })
      }) : null
    }

    function gP(PP) {
      let {
        snapshot: JP,
        claims: RP,
        className: AP,
        failedClassName: SP
      } = PP;
      const {
        t: GP,
        selectedLanguage: IP
      } = (0, fP.A)(), gP = wP("all"), jP = JP.claimable.length;
      return 0 === jP ? null : (0, lP.jsxs)(lP.Fragment, {
        children: [(0, lP.jsx)(sP.j, {
          className: AP,
          disabled: gP.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(jP)
          },
          onClick: () => {
            gP.send(RP.claimAll)
          },
          children: GP("achievements:claimAll", {
            count: jP.toLocaleString(IP.code)
          })
        }), gP.failed && (0, lP.jsx)("span", {
          className: SP,
          children: GP("achievements:claimFailed")
        })]
      })
    }
  },
  45535: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => vP,
      e: () => gP
    });
    RP(45539);
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(39917),
      GP = RP(45524),
      lP = RP(39930),
      wP = RP(45545),
      IP = RP(1536);

    function gP() {
      const {
        t: PP
      } = (0, sP.A)();
      return (0, IP.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: PP("achievements:unverifiedHint"),
        children: PP("achievements:unverified")
      })
    }

    function jP(PP) {
      let {
        snapshot: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, sP.A)(), SP = AP.code, GP = (0, wP.e)(JP);
      return (0, IP.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, IP.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === GP.length ? RP("achievements:creatorGamesEmpty") : RP("achievements:creatorGamesNotice")
        }), GP.map((PP => (0, IP.jsxs)("section", {
          className: fP()("AchievementCreatorGame", {
            Current: PP.current
          }),
          children: [(0, IP.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, IP.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: PP.name
            }), (0, IP.jsx)(gP, {}), (0, IP.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === PP.total ? RP("achievements:creatorUnlockedCount", {
                count: PP.unlocked.toLocaleString(SP)
              }) : RP("achievements:unlockedCount", {
                unlocked: PP.unlocked.toLocaleString(SP),
                total: PP.total.toLocaleString(SP)
              })
            })]
          }), PP.achievements.map((PP => (0, IP.jsx)(yP, {
            view: PP
          }, PP.key)))]
        }, PP.scope)))]
      })
    }

    function vP(PP) {
      let {
        snapshot: JP
      } = PP;
      const {
        t: RP
      } = (0, sP.A)();
      return 0 === (0, wP.e)(JP).length ? null : (0, IP.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, IP.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: RP("achievements:creatorGames")
        }), (0, IP.jsx)(jP, {
          snapshot: JP
        })]
      })
    }

    function yP(PP) {
      let {
        view: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, sP.A)(), wP = null === JP.unlockedAt;
      return (0, IP.jsxs)("div", {
        className: fP()("AchievementRow", {
          Locked: wP
        }),
        children: [(0, IP.jsx)(SP.b, {
          className: "AchievementRowIcon",
          scope: JP.scope,
          id: JP.id,
          locked: wP
        }), (0, IP.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, IP.jsx)("span", {
            className: "AchievementRowTitle",
            children: JP.title
          }), (0, IP.jsx)("span", {
            className: "AchievementRowDescription",
            children: JP.description
          }), (0, IP.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JP.progress && (0, IP.jsx)(GP.b, {
              value: JP.progress.value,
              target: JP.progress.target
            }), null !== JP.unlockedAt && (0, IP.jsx)("span", {
              children: RP("achievements:unlockedOn", {
                date: (0, lP.c)(AP.code, JP.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45547: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(39953),
      SP = RP(1442),
      GP = RP(1706),
      lP = RP(39930),
      wP = RP(1536);

    function IP(PP) {
      let {
        level: JP,
        totalXp: RP,
        wide: AP = !1
      } = PP;
      const {
        t: IP,
        selectedLanguage: gP
      } = (0, SP.A)();
      if (!sP.d) return null;
      const jP = gP.code,
        vP = (0, lP.Q)(IP, jP, JP);
      let yP;
      return AP ? yP = vP : void 0 !== RP && (yP = IP("achievements:xp", {
        xp: RP.toLocaleString(jP)
      })), (0, wP.jsxs)("div", {
        className: fP()("AchievementLevelChip", {
          Wide: AP
        }),
        title: vP,
        children: [(0, wP.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, sP.h)(JP.level)
          },
          children: [(0, wP.jsx)(GP.b, {
            name: "trophy"
          }), IP("achievements:accountLevel", {
            level: JP.level.toLocaleString(jP)
          })]
        }), (AP || void 0 !== yP) && (0, wP.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [AP && (0, wP.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, wP.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * JP.xpIntoLevel / JP.xpForNextLevel + "%"
              }
            })
          }), void 0 !== yP && (0, wP.jsx)("span", {
            className: "AchievementLevelChipText",
            children: yP
          })]
        })]
      })
    }
  },
  45555: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP
    });
    const AP = 64;
    var fP = RP(1843),
      sP = RP(1364),
      SP = RP(4731),
      GP = RP(39941);
    async function lP(PP) {
      const JP = await sP.userContextManager.getCurrentUserContext(),
        RP = [];
      try {
        for (let sP = 0; sP < PP.length; sP += AP) {
          const GP = {
              achKeys: PP.slice(sP, sP + AP)
            },
            lP = await fP.e.makeSocialApiRequest("/social/claim-achievements", JP, GP, {
              retries: 0
            });
          if (RP.push(...lP.achClaimed), lP.achPass) {
            const {
              achPassSeasonId: PP,
              achPassXp: RP,
              achPassGainedXp: AP
            } = lP.achPass;
            SP.d.noteClaimedXp(JP, PP, RP, AP)
          }
        }
      } finally {
        (0, GP.d)()
      }
      return RP
    }
  },
  45521: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => gP,
      f: () => IP
    });
    var AP = RP(71),
      fP = RP(1843),
      sP = RP(1364),
      SP = RP(39941);
    let GP = 0;
    const lP = new Set;

    function wP(PP) {
      GP = PP;
      for (const JP of lP) JP()
    }

    function IP() {
      const [PP, JP] = (0, AP.useState)(GP > 0);
      return (0, AP.useEffect)((() => {
        const PP = () => {
          JP(GP > 0)
        };
        return PP(), lP.add(PP), () => {
          lP.delete(PP)
        }
      }), []), PP
    }
    async function gP(PP) {
      wP(GP + 1);
      try {
        const JP = {
            achKeys: [...PP]
          },
          RP = await fP.e.makeSocialApiRequest("/social/set-achievement-showcase", await sP.userContextManager.getCurrentUserContext(), JP, {
            retries: 0
          });
        return (0, SP.d)(), RP.achShowcase
      } finally {
        wP(GP - 1)
      }
    }
  },
  45545: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      e: () => sP
    });
    var AP = RP(4063);

    function fP(PP, JP) {
      let RP = 0;
      for (const sP in PP.unlocks) {
        var fP;
        (null === (fP = (0, AP.i)(sP)) || void 0 === fP ? void 0 : fP.scope) === JP && RP++
      }
      return RP
    }

    function sP(PP) {
      const {
        creatorSet: JP
      } = PP, RP = [];
      if (JP) {
        const {
          scope: sP,
          name: SP
        } = JP.game, GP = JP.achievements.map((JP => {
          const RP = (0, AP.d)(sP, JP.id),
            fP = Object.hasOwn(PP.unlocks, RP) ? PP.unlocks[RP] : null,
            SP = Object.hasOwn(PP.counters, RP) ? PP.counters[RP] : 0;
          return {
            key: RP,
            scope: sP,
            id: JP.id,
            title: JP.title,
            description: JP.description,
            unlockedAt: fP,
            progress: null === fP && void 0 !== JP.target ? {
              value: Math.min(SP, JP.target),
              target: JP.target
            } : null
          }
        }));
        RP.push({
          scope: sP,
          name: SP,
          current: !0,
          unlocked: fP(PP, sP),
          total: GP.length,
          achievements: [...GP.filter((PP => null !== PP.unlockedAt)), ...GP.filter((PP => null === PP.unlockedAt))]
        })
      }
      for (const AP of PP.creatorGames) AP.scope !== (null === JP || void 0 === JP ? void 0 : JP.game.scope) && RP.push({
        scope: AP.scope,
        name: AP.name,
        current: !1,
        unlocked: fP(PP, AP.scope),
        total: null,
        achievements: []
      });
      return RP
    }

    function SP(PP, JP) {
      const RP = (0, AP.i)(JP);
      if (!RP || !(0, AP.g)(RP.scope)) return null;
      const [fP] = sP(PP), SP = null !== fP && void 0 !== fP && fP.current && fP.scope === RP.scope ? fP.achievements.find((PP => PP.key === JP)) : void 0;
      return SP ? {
        ...SP,
        gameName: fP.name
      } : null
    }
  },
  45510: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      h: () => lP
    });
    var AP = RP(71),
      fP = RP(1843),
      sP = RP(1357);
    const SP = 6e4;
    let GP = null;

    function lP() {
      const {
        userContext: PP,
        isUserContextUpdating: JP
      } = (0, sP.e)(), [RP, lP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (JP) return;
        let RP = !0;
        return lP(null),
          function(PP, JP) {
            var RP;
            if ((null === (RP = GP) || void 0 === RP ? void 0 : RP.userContext) === PP && JP - GP.requestedAtMs < SP) return GP.response;
            const AP = fP.e.makeSocialApiRequest("/social/get-friends-achievements", PP, {}),
              sP = {
                userContext: PP,
                response: AP,
                requestedAtMs: JP
              };
            return GP = sP, AP.catch((() => {
              GP === sP && (GP = null)
            })), AP
          }(PP, Date.now()).then((PP => {
            RP && null !== PP.achHeld && lP(PP)
          })).catch((PP => {
            console.error("Failed to load friends' achievements", PP)
          })), () => {
            RP = !1
          }
      }), [JP, PP]), RP
    }
    let wP = null;

    function IP(PP, JP) {
      if (wP) return wP(JP);
      const RP = {
        achKey: JP
      };
      return fP.e.makeSocialApiRequest("/social/get-achievement-friends", PP, RP).then((PP => PP.achFriends))
    }
  },
  45553: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      e: () => IP,
      h: () => gP
    });
    var AP = RP(71),
      fP = RP(39921),
      sP = RP(45442),
      SP = RP(45555),
      GP = RP(45521),
      lP = RP(45493);
    const wP = {
        saveShowcase: GP.c,
        claim: SP.e
      },
      IP = {
        achAll: !0
      };

    function gP(PP, JP) {
      const [RP, SP] = (0, AP.useState)(null), GP = (0, AP.useRef)(PP);
      (0, AP.useEffect)((() => {
        GP.current = PP
      }), [PP]);
      const wP = (0, AP.useMemo)((() => {
        var JP;
        if (null === PP || void 0 === PP || !PP.achView || !PP.achAll) return null;
        const AP = (null === RP || void 0 === RP ? void 0 : RP.over) === PP ? RP : null,
          SP = null === (JP = PP.achOwnClaimable) || void 0 === JP ? void 0 : JP.filter((PP => !(null !== AP && void 0 !== AP && AP.claimed.includes(PP))));
        let GP;
        if (SP && PP.achOwnAll) GP = function(PP, JP, RP) {
          var AP;
          const fP = {
            ...JP.achClaims
          };
          for (const sP of Object.keys(JP.achUnlocks)) Object.hasOwn(fP, sP) || RP.includes(sP) || (fP[sP] = 0);
          return (0, sP.c)({
            hasRecord: (null !== (AP = PP.achView.achXp) && void 0 !== AP ? AP : 0) > 0 || Object.keys(JP.achUnlocks).length > 0,
            releasedScopes: PP.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: JP.achUnlocks,
            claims: fP,
            counters: JP.achCounters,
            showcase: PP.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(PP, PP.achOwnAll, SP);
        else {
          const JP = (0, lP.b)(PP.achView, PP.achAll, PP.achReleasedScopes);
          GP = SP ? function(PP, JP) {
            const RP = {
              ...PP.claims
            };
            for (const fP of JP) delete RP[fP];
            const AP = JP.filter((PP => fP.g.isClaimableIn(PP, [])));
            return {
              ...PP,
              hasRecord: PP.xp > 0 || Object.keys(PP.unlocks).length > 0,
              claims: RP,
              unclaimed: JP,
              claimable: AP
            }
          }(JP, SP) : JP
        }
        return null !== AP && void 0 !== AP && AP.showcase ? {
          ...GP,
          showcase: AP.showcase
        } : GP
      }), [PP, RP]);
      if (!JP) return {
        snapshot: wP,
        saveShowcase: null,
        claims: null
      };
      const IP = PP => {
          const JP = GP.current;
          JP && SP((RP => PP((null === RP || void 0 === RP ? void 0 : RP.over) === JP ? RP : {
            over: JP,
            showcase: null,
            claimed: []
          })))
        },
        gP = async PP => {
          if (PP.length > 0) {
            const RP = await JP.claim(PP);
            IP((PP => ({
              ...PP,
              claimed: [...PP.claimed, ...RP]
            })))
          }
        };
      return {
        snapshot: wP,
        saveShowcase: async PP => {
          const RP = await JP.saveShowcase(PP);
          IP((PP => ({
            ...PP,
            showcase: RP
          })))
        },
        claims: {
          claim: gP,
          claimAll: () => {
            var PP;
            return gP(null !== (PP = null === wP || void 0 === wP ? void 0 : wP.claimable) && void 0 !== PP ? PP : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);