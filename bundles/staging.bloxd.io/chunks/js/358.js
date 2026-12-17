export const id = 358;
export const ids = [358];
export const modules = {
  44630: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => WD
    });
    var TO = MO(63),
      SO = MO(80),
      HO = MO(1348),
      IO = MO.n(HO),
      uO = MO(4412),
      kO = MO(41661),
      aO = MO(1489),
      QO = MO(4464),
      LO = MO(38733),
      gO = MO(7035),
      zO = MO(44632),
      EO = MO(44301),
      PO = MO(1940),
      xO = MO(1812),
      XO = MO(1844),
      pO = MO(44636),
      wO = MO(44296),
      CO = MO(654),
      ZO = MO(115);
    const KO = 5;

    function UO(OO, DO) {
      return null !== DO && OO.achName.toLowerCase() === DO.toLowerCase()
    }
    var sO = MO(5443),
      AO = MO(4853),
      RO = MO(1410),
      jO = MO(2160),
      eO = MO(44643),
      yO = MO(1386);

    function iO(OO) {
      let {
        friends: DO,
        achievementKey: MO,
        companion: SO
      } = OO;
      const {
        t: HO,
        selectedLanguage: uO
      } = (0, aO.E)(), {
        userContext: kO
      } = (0, RO.d)(), [QO, LO] = (0, TO.useState)(null), [gO, zO] = (0, TO.useState)(null), EO = (0, TO.useRef)(!0);
      (0, TO.useEffect)((() => (EO.current = !0, () => {
        EO.current = !1
      })), []);
      const PO = function(OO, DO, MO) {
        const TO = (0, ZO.e)(OO.achHeld, DO);
        if (!TO) return null;
        const SO = TO.achNamed.map((DO => OO.achFriends[DO]));
        null !== TO.achWith && (SO.push(OO.achFriends[TO.achWith]), SO.sort(((OO, DO) => OO.achName.localeCompare(DO.achName))));
        const HO = OO => UO(OO, MO),
          IO = SO.some(HO),
          uO = IO ? TO.achCount - 1 : TO.achCount;
        return 0 === uO ? null : {
          count: uO,
          named: SO.filter((OO => !HO(OO))).slice(0, KO),
          others: IO
        }
      }(DO, MO, SO);
      if (!PO) return null;
      const xO = (null === QO || void 0 === QO ? void 0 : QO.key) === MO ? function(OO, DO) {
          return OO.filter((OO => !UO(OO, DO)))
        }(QO.friends, SO) : null,
        pO = xO && xO.length > 0 ? xO : null,
        wO = null !== pO && void 0 !== pO ? pO : PO.named,
        CO = pO ? 0 : PO.count - PO.named.length,
        sO = pO ? pO.length : PO.count;
      return (0, yO.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, yO.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, yO.jsx)(XO.b, {
            name: "user-group"
          }), YO(HO, sO.toLocaleString(uO.code), 1 === sO, PO.others)]
        }), wO.length > 0 && (0, yO.jsxs)("span", {
          className: IO()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== pO
          }),
          children: [wO.map((OO => (0, yO.jsx)(WO, {
            friend: OO
          }, OO.achName))), CO > 0 && (0, yO.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: gO === MO,
            onClick: () => {
              if (gO === MO) return;
              const OO = MO;
              zO(OO), (0, eO.b)(kO, OO).then((DO => {
                EO.current && DO && DO.length > 0 && LO({
                  key: OO,
                  friends: DO
                })
              })).catch((OO => {
                console.error("Failed to load an achievement's friends", OO), EO.current && jO.g.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                EO.current && zO((DO => DO === OO ? null : DO))
              }))
            },
            children: HO("achievements:friendsMore", {
              count: CO.toLocaleString(uO.code)
            })
          })]
        })]
      })
    }

    function YO(OO, DO, MO, TO) {
      return TO ? MO ? OO("achievements:otherFriendsHaveOne") : OO("achievements:otherFriendsHaveMany", {
        count: DO
      }) : MO ? OO("achievements:friendsHaveOne") : OO("achievements:friendsHaveMany", {
        count: DO
      })
    }

    function WO(OO) {
      let {
        friend: DO
      } = OO;
      const MO = (0, TO.useRef)(null);
      return (0, TO.useEffect)((() => () => {
        AO.c.release(MO)
      }), []), (0, yO.jsx)("button", {
        ref: MO,
        type: "button",
        className: "AchievementFriendName",
        [AO.g]: !0,
        onClick: () => {
          const OO = (0, sO.c)(DO.achName);
          AO.c.toggle(MO, {
            playerSocialPreview: null !== OO && void 0 !== OO ? OO : fO(DO),
            isFriend: !0,
            showLocation: void 0 !== OO,
            anchor: MO.current
          })
        },
        children: DO.achName
      })
    }

    function fO(OO) {
      return {
        isError: !1,
        name: OO.achName,
        urlId: OO.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: CO.c,
        location: {
          status: "offline"
        }
      }
    }
    var NO = MO(38485),
      lO = MO(44299),
      dO = MO(44649),
      qO = MO(44284),
      hO = MO(44309),
      rO = MO(41655),
      cO = MO(1564);

    function JO(OO) {
      let {
        badge: DO,
        snapshot: MO,
        context: SO,
        shownKey: HO,
        onShowTier: uO,
        onClose: kO,
        nowMs: QO
      } = OO;
      const {
        t: LO,
        selectedLanguage: zO
      } = (0, aO.E)(), xO = (0, EO.A)(DO, HO), CO = (0, EO.v)(DO, xO), ZO = null === xO.unlockedAt, KO = (0, rO.m)(LO, xO), UO = ZO ? xO : DO.next, sO = null === UO || null === UO.countsIn || UO.hidden ? null : (0, rO.j)(LO, UO.countsIn, UO.scope, UO.countsInMaxPerMinute), AO = SO.rarities.get(xO.key), RO = ZO || xO.toClaim ? (0, rO.W)(LO, zO.code, xO.xp) : null, jO = (0, lO.k)(LO, zO.code, xO, QO), eO = (0, TO.useRef)(null), YO = (0, TO.useRef)(null), {
        after: WO
      } = (0, gO.e)(eO, "y", xO.key), fO = (0, TO.useRef)(!0);
      return (0, TO.useEffect)((() => {
        var OO;
        null === HO || fO.current || (null === (OO = YO.current) || void 0 === OO || OO.focus());
        fO.current = !1
      }), [HO]), (0, yO.jsxs)(cO.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: eO,
        className: IO()("AchievementCabinetDetail", (0, wO.d)(xO.difficulty), {
          MoreBelow: WO
        }),
        children: [(0, yO.jsx)(PO.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: LO("notifications:close"),
          onClick: kO,
          children: (0, yO.jsx)(XO.b, {
            name: "xmark"
          })
        }), (0, yO.jsxs)("div", {
          ref: YO,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, yO.jsx)(NO.c, {
            className: "AchievementCabinetDetailIcon",
            scope: xO.scope,
            id: xO.id,
            locked: ZO,
            hidden: xO.hidden
          }), (0, yO.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, yO.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, rO.I)(LO, xO)
            }), (0, yO.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, yO.jsx)("span", {
                children: (0, rO.z)(LO, xO.scope)
              }), xO.tier && (0, yO.jsx)("span", {
                children: (0, rO.C)(LO, xO.tier)
              }), (0, yO.jsx)(wO.c, {
                difficulty: xO.difficulty
              }), null !== RO && (0, yO.jsx)("span", {
                children: RO
              }), xO.toClaim && (0, yO.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: LO("achievements:toClaimTag")
              }), null !== jO && (0, yO.jsx)("span", {
                children: jO
              })]
            })]
          })]
        }), (KO || null !== sO) && (0, yO.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [KO, null !== sO && (0, yO.jsx)(FO, {
            text: sO
          })]
        }), (0, yO.jsx)(BO, {
          view: xO
        }), AO && (0, yO.jsx)(hO.b, {
          rarity: AO
        }), null !== xO.companion && (0, yO.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, yO.jsx)(XO.b, {
            name: "user-group"
          }), LO("achievements:earnedWith", {
            name: xO.companion
          })]
        }), SO.friends && (0, yO.jsx)(iO, {
          friends: SO.friends,
          achievementKey: xO.key,
          companion: xO.companion
        }), (SO.claims || SO.saveShowcase) && (0, yO.jsxs)("div", {
          className: IO()("AchievementCabinetDetailActions", {
            Hidden: ZO
          }),
          children: [SO.claims && (0, yO.jsx)(pO.c, {
            badge: DO,
            claims: SO.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== DO.face.unlockedAt && SO.saveShowcase && (0, yO.jsx)(tO, {
            badge: DO,
            snapshot: MO,
            save: SO.saveShowcase
          })]
        }), CO.length > 0 && (0, yO.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: CO.map((OO => (0, yO.jsx)("li", {
            children: (0, yO.jsx)(mO, {
              view: OO,
              next: OO === DO.next,
              onPick: () => {
                uO(OO.key)
              }
            })
          }, OO.key)))
        })]
      })
    }

    function BO(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, aO.E)();
      return null !== DO.unlockedAt ? (0, yO.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: DO.undated ? MO("achievements:earned") : MO("achievements:unlockedOn", {
          date: (0, rO.e)(TO.code, DO.unlockedAt)
        })
      }) : DO.hidden ? (0, yO.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: MO("achievements:secretProgress")
      }) : DO.progress && (0, yO.jsx)(qO.b, {
        value: DO.progress.value,
        target: DO.progress.target
      })
    }

    function mO(OO) {
      let {
        view: DO,
        next: MO,
        onPick: TO
      } = OO;
      const {
        t: SO,
        selectedLanguage: HO
      } = (0, aO.E)(), uO = null === DO.unlockedAt, kO = uO ? (0, rO.W)(SO, HO.code, DO.xp) : DO.undated ? SO("achievements:earned") : (0, rO.e)(HO.code, DO.unlockedAt);
      return (0, yO.jsxs)("button", {
        type: "button",
        className: IO()("AchievementCabinetTier", (0, wO.d)(DO.difficulty), {
          Locked: uO,
          Next: MO
        }),
        onClick: TO,
        children: [(0, yO.jsx)(NO.c, {
          scope: DO.scope,
          id: DO.id,
          locked: uO,
          hidden: DO.hidden,
          lockBadge: !1
        }), (0, yO.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, yO.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, yO.jsx)("span", {
              children: (0, rO.I)(SO, DO)
            }), (0, yO.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, yO.jsx)(wO.c, {
                difficulty: DO.difficulty
              }), null !== kO && (0, yO.jsxs)("span", {
                children: [kO, DO.toClaim && (0, yO.jsxs)(yO.Fragment, {
                  children: [" \xb7 ", (0, yO.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: SO("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, yO.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, rO.m)(SO, DO)
          }), MO && (0, yO.jsx)(BO, {
            view: DO
          })]
        })]
      })
    }

    function FO(OO) {
      let {
        text: DO
      } = OO;
      return (0, yO.jsx)(xO.d, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, yO.jsx)("div", {
          className: "CircleInfoTooltip",
          children: DO
        }),
        children: (0, yO.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": DO,
          children: (0, yO.jsx)(XO.b, {
            name: "circle-question"
          })
        })
      })
    }

    function tO(OO) {
      let {
        badge: DO,
        snapshot: MO,
        save: SO
      } = OO;
      const {
        t: HO
      } = (0, aO.E)(), [IO, uO] = (0, TO.useState)(!1), QO = (0, dO.f)(), [LO, gO] = (0, TO.useState)(null), zO = OO => (0, EO.b)(DO, OO), pO = MO.showcase.some(zO), wO = !pO && MO.showcase.length >= kO.d;
      return (0, yO.jsxs)(yO.Fragment, {
        children: [(0, yO.jsx)(xO.d, {
          tooltipInner: HO("achievements:showcaseFull"),
          hideTooltip: !wO,
          children: (0, yO.jsxs)(PO.X, {
            className: "AchievementCabinetDetailAction",
            active: pO,
            disabled: wO || IO || QO,
            onClick: () => {
              const OO = DO.face.key;
              uO(!0), gO(null), SO(pO ? MO.showcase.filter((OO => !zO(OO))) : [...MO.showcase, OO]).catch((DO => {
                console.warn("Couldn't save the achievement showcase", DO), gO(OO)
              })).finally((() => {
                uO(!1)
              }))
            },
            children: [(0, yO.jsx)(XO.b, {
              name: "star"
            }), HO(pO ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), LO === DO.face.key && (0, yO.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: HO("achievements:showcaseFailed")
        })]
      })
    }
    var oO = MO(390);
    const vO = (0, TO.memo)((function(OO) {
      let {
        badge: DO,
        rarities: MO,
        picked: TO,
        onPick: SO,
        dragProps: HO,
        endsIn: uO = null,
        caption: kO = null
      } = OO;
      const {
        t: QO,
        selectedLanguage: LO
      } = (0, aO.E)(), {
        face: gO
      } = DO, zO = DO.tiers.length > 1, PO = MO.get(gO.key), xO = (0, EO.j)(DO), XO = null !== xO, pO = [(0, rO.I)(QO, gO), ...PO ? [(0, rO.x)(QO, LO.code, PO)] : [], ...XO ? [QO("achievements:toClaimTag")] : [], ...uO ? [(0, rO.s)(QO, LO.code, uO)] : [], ...null !== kO ? [kO] : []].join(" \xb7 ");
      return (0, yO.jsxs)("button", {
        ...HO,
        type: "button",
        className: IO()("AchievementCabinetBadge", {
          Picked: TO,
          ToClaim: XO
        }),
        "aria-pressed": TO,
        title: pO,
        onClick: OO => {
          SO(DO.key, OO.currentTarget)
        },
        children: [(0, yO.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, yO.jsx)(NO.c, {
            scope: gO.scope,
            id: gO.id,
            locked: null === gO.unlockedAt,
            hidden: gO.hidden,
            lockBadge: !1
          }), xO && (0, yO.jsx)("span", {
            className: IO()("AchievementCabinetBadgeClaim", {
              Here: xO.here
            })
          }), uO && (0, yO.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, rO.F)(QO, LO.code, uO)
          }), zO && (0, yO.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: DO.tiers.map((OO => (0, yO.jsx)("span", {
              className: IO()("AchievementCabinetBadgeTier", {
                Earned: null !== OO.unlockedAt,
                ToClaim: OO.toClaim
              })
            }, OO.key)))
          })]
        }), null !== kO && (0, yO.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: kO
        })]
      })
    }), VO);

    function VO(OO, DO) {
      let {
        endsIn: MO = null,
        ...TO
      } = OO, {
        endsIn: SO = null,
        ...HO
      } = DO;
      return (0, oO.Ad)(TO, HO) && (0, oO.Ad)(MO, SO)
    }
    var bO = MO(44304);

    function GO(OO) {
      let {
        snapshot: DO,
        set: MO,
        badges: TO,
        summary: SO,
        retiresAtMs: HO,
        nowMs: uO,
        rarities: kO,
        picked: QO,
        onPick: LO,
        dragProps: gO,
        sectionRef: zO
      } = OO;
      const {
        t: EO,
        selectedLanguage: PO
      } = (0, aO.E)(), xO = PO.code, pO = (0, bO.t)(DO, MO.scope), wO = null === HO || SO.mastered ? null : (0, lO.b)(HO, uO), CO = EO("achievements:toClaim", {
        count: SO.toClaim.toLocaleString(xO)
      });
      return (0, yO.jsxs)("section", {
        ref: zO,
        className: "AchievementCabinetShelf",
        children: [(0, yO.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [SO.mastered && (0, yO.jsx)(XO.b, {
            name: "crown"
          }), (0, yO.jsx)("span", {
            children: (0, rO.z)(EO, MO.scope)
          }), pO > 0 && (0, yO.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === pO ? EO("achievements:secretsEarnedOne") : EO("achievements:secretsEarnedMany", {
              count: pO.toLocaleString(xO)
            })
          }), wO && (0, yO.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, rO.s)(EO, xO, wO)
          }), (0, yO.jsx)("span", {
            className: IO()("AchievementCabinetShelfCount", {
              Mastered: SO.mastered
            }),
            children: EO("achievements:unlockedCount", {
              unlocked: SO.unlocked,
              total: SO.total
            })
          }), SO.toClaim > 0 && (0, yO.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: CO,
            "aria-label": CO,
            children: SO.toClaim.toLocaleString(xO)
          })]
        }), (0, yO.jsx)(cO.b, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: TO.map((OO => {
            const DO = (0, lO.e)(OO, uO);
            return (0, yO.jsx)(vO, {
              badge: OO,
              rarities: kO,
              picked: OO === QO,
              onPick: LO,
              dragProps: gO(OO),
              endsIn: null === DO || DO === HO ? null : (0, lO.b)(DO, uO)
            }, OO.key)
          }))
        })]
      })
    }

    function nO(OO) {
      let {
        groups: DO,
        rarities: MO,
        picked: TO,
        onPick: SO,
        dragProps: HO
      } = OO;
      const {
        t: IO,
        selectedLanguage: uO
      } = (0, aO.E)();
      return (0, yO.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, yO.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, yO.jsx)("span", {
            children: IO("achievements:limitedTime")
          })
        }), DO.map((OO => {
          var DO;
          let {
            set: kO,
            badges: aO
          } = OO;
          return (0, yO.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [kO && (0, yO.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, rO.z)(IO, kO.scope)
            }), (0, yO.jsx)(cO.b, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: aO.map((OO => {
                const DO = (0, lO.n)(OO.face.definition);
                return (0, yO.jsx)(vO, {
                  badge: OO,
                  rarities: MO,
                  picked: OO === TO,
                  onPick: SO,
                  dragProps: HO(OO),
                  caption: null === DO ? null : (0, rO.f)(uO.code, DO)
                }, OO.key)
              }))
            })]
          }, null !== (DO = null === kO || void 0 === kO ? void 0 : kO.scope) && void 0 !== DO ? DO : "")
        }))]
      })
    }
    var OD = MO(44656),
      DD = MO(38739);

    function MD(OO) {
      let {
        tabs: DO,
        onPick: MO
      } = OO;
      const SO = (0, TO.useRef)(null),
        HO = DO.map((OO => OO.value)).join(),
        {
          before: uO,
          after: kO
        } = (0, gO.e)(SO, "x", HO),
        aO = (OO, DO) => {
          const MO = SO.current,
            TO = OO * MO.clientWidth * .75,
            HO = (0, gO.c)(MO, "x", MO.scrollLeft + TO),
            IO = OO < 0 ? MO.firstElementChild : MO.lastElementChild;
          (OO < 0 ? !HO.before : !HO.after) && IO instanceof HTMLElement && document.activeElement === DO && DO.matches(":focus-visible") && IO.focus({
            preventScroll: !0
          }), MO.scrollBy({
            left: TO,
            behavior: "smooth"
          })
        };
      return (0, yO.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [uO && (0, yO.jsx)(TD, {
          direction: -1,
          onClick: aO
        }), (0, yO.jsx)("div", {
          ref: SO,
          className: IO()("AchievementSetPicker", {
            FadeBefore: uO,
            FadeAfter: kO
          }),
          children: DO.map((OO => (0, yO.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: PO.gb,
            onClick: () => {
              MO(OO.value)
            },
            children: [(0, yO.jsx)(DD.b, {
              icon: OO.icon
            }), OO.label]
          }, OO.value)))
        }), kO && (0, yO.jsx)(TD, {
          direction: 1,
          onClick: aO
        })]
      })
    }

    function TD(OO) {
      let {
        direction: DO,
        onClick: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, yO.jsx)("button", {
        type: "button",
        className: IO()("AchievementSetPickerArrow", DO < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": TO(DO < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: OO => {
          MO(DO, OO.currentTarget)
        },
        children: (0, yO.jsx)(XO.b, {
          name: DO < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var SD = MO(44665);

    function HD(OO, DO, MO) {
      const TO = [...OO];
      return MO < TO.length ? [TO[DO], TO[MO]] = [TO[MO], TO[DO]] : TO.push(...TO.splice(DO, 1)), TO
    }

    function ID(OO, DO, MO) {
      let TO;
      if ("shelf" === DO.from) {
        if (null === DO.badge.face.unlockedAt || "off" === MO) return null;
        TO = function(OO, DO, MO) {
          const TO = OO.findIndex((OO => (0, EO.b)(DO, OO))),
            SO = [...OO];
          return -1 !== TO ? (SO[TO] = DO.face.key, HD(SO, TO, MO)) : (MO < SO.length ? SO[MO] = DO.face.key : SO.push(DO.face.key), SO)
        }(OO, DO.badge, MO)
      } else {
        if (DO.index < 0 || DO.index >= OO.length) return null;
        const {
          index: SO
        } = DO;
        TO = "off" === MO ? OO.filter(((OO, DO) => DO !== SO)) : HD(OO, SO, MO)
      }
      return TO.length === OO.length && TO.every(((DO, MO) => DO === OO[MO])) || TO.length > kO.d ? null : TO
    }
    const uD = 400,
      kD = 8,
      aD = 24,
      QD = 48,
      LD = .84,
      gD = 50,
      zD = "data-achievement-drop",
      ED = {
        phase: "idle"
      },
      PD = {
        type: "none"
      };

    function xD(OO, DO) {
      return {
        state: OO,
        effect: DO
      }
    }

    function XD(OO) {
      return xD(ED, "dragging" === OO.phase ? {
        type: "cancel"
      } : "pending" === OO.phase ? {
        type: "release"
      } : PD)
    }

    function pD(OO, DO, MO) {
      return Math.hypot(DO - OO.startX, MO - OO.startY) > kD
    }

    function wD(OO) {
      return String(OO)
    }
    var CD = MO(12777);
    const ZD = 600,
      KD = 150;

    function UD(OO, DO) {
      var MO, TO, SO;
      return "off" === (SO = null === (MO = document.elementFromPoint(OO, DO)) || void 0 === MO || null === (TO = MO.closest(`[${zD}]`)) || void 0 === TO ? void 0 : TO.getAttribute(zD)) || "row" === SO ? SO : null !== SO && void 0 !== SO && /^\d+$/.test(SO) ? Number(SO) : null
    }

    function sD(OO) {
      const DO = new AbortController;
      window.addEventListener("click", (MO => {
        MO.target instanceof Node && OO.contains(MO.target) && (MO.preventDefault(), MO.stopPropagation()), DO.abort()
      }), {
        capture: !0,
        signal: DO.signal
      }), setTimeout((() => {
        DO.abort()
      }), ZD)
    }

    function AD(OO, DO, MO, TO, SO, HO, IO) {
      let uO, kO = ED,
        aO = 0,
        QO = 0,
        LO = null,
        gO = {
          x: OO.clientX,
          y: OO.clientY
        },
        zO = !1,
        EO = !1;
      const PO = new AbortController,
        xO = OO.target instanceof Node && OO.target !== DO ? OO.target : null;
      null === xO || void 0 === xO || xO.addEventListener("touchmove", SO, {
        passive: !1,
        signal: PO.signal
      });
      const XO = () => {
          if (null === LO) return null;
          const OO = (DO = gO.x, MO = gO.y, TO = LO.height, {
            x: DO,
            y: MO - aD - TO / 2
          });
          var DO, MO, TO;
          LO.moveTo(OO.x, OO.y);
          const SO = UD(OO.x, OO.y);
          return EO = "number" === typeof SO || "row" === SO, "row" === SO ? null : SO
        },
        pO = (OO, DO) => {
          gO = {
            x: OO,
            y: DO
          }, HO().over(MO, XO())
        },
        wO = OO => {
          const DO = OO - QO;
          if (QO = OO, aO = requestAnimationFrame(wO), null === TO || !zO || EO) return;
          const MO = TO.getBoundingClientRect(),
            SO = TO.scrollTop;
          TO.scrollTop += function(OO, DO, MO, TO) {
            const SO = Math.min(QD, (MO - DO) / 3);
            if (SO <= 0) return 0;
            const HO = OO < DO + SO ? -(DO + SO - OO) : OO > MO - SO ? OO - (MO - SO) : 0;
            if (0 === HO) return 0;
            const IO = Math.ceil(LD * Math.min(TO, gD) * Math.min(1, Math.abs(HO) / SO));
            return Math.sign(HO) * IO
          }(gO.y, MO.top, MO.bottom, DO), TO.scrollTop !== SO && pO(gO.x, gO.y)
        },
        CO = OO => {
          var MO;
          clearTimeout(uO), cancelAnimationFrame(aO), PO.abort(), null === (MO = LO) || void 0 === MO || MO.remove(), LO = null, OO && sD(DO), IO()
        },
        ZO = OO => {
          switch (OO.type) {
            case "none":
              return;
            case "wait":
              return void(uO = setTimeout((() => {
                KO({
                  type: "hold"
                })
              }), uD));
            case "release":
              return void CO(!1);
            case "pickUp":
              return CD.f.play("badgePickedUp"), LO = function(OO) {
                var DO, MO;
                const TO = null !== (DO = OO.querySelector(".AchievementIcon")) && void 0 !== DO ? DO : OO,
                  SO = document.createElement("div");
                SO.className = "AchievementShowcaseTouchDragBadge", SO.style.fontSize = getComputedStyle(OO).fontSize, SO.append(TO.cloneNode(!0)), (null !== (MO = OO.closest(".AchievementCabinetView")) && void 0 !== MO ? MO : document.body).append(SO);
                const HO = SO.getBoundingClientRect();
                return {
                  height: HO.height,
                  moveTo: (OO, DO) => {
                    SO.style.transform = `translate(${OO-HO.left-HO.width/2}px, ${DO-HO.top-HO.height/2}px)`
                  },
                  remove: () => {
                    SO.remove()
                  }
                }
              }(DO), HO().pickUp(MO), pO(OO.x, OO.y), void(aO = requestAnimationFrame((OO => {
                QO = OO, wO(OO)
              })));
            case "drag":
              return zO = OO.moved, void pO(OO.x, OO.y);
            case "drop": {
              gO = {
                x: OO.x,
                y: OO.y
              };
              const DO = XO();
              return CO(!0), void HO().drop(MO, DO)
            }
            case "cancel":
              return CO(!0), void HO().cancel();
            case "tap":
              return CO(!1), HO().cancel(), DO.click(), void sD(DO)
          }
        },
        KO = OO => {
          const DO = function(OO, DO) {
            switch (DO.type) {
              case "press": {
                if ("idle" !== OO.phase) return xD(OO, PD);
                const {
                  pointerId: MO,
                  x: TO,
                  y: SO
                } = DO;
                return xD({
                  phase: "pending",
                  pointerId: MO,
                  startX: TO,
                  startY: SO,
                  x: TO,
                  y: SO
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === OO.phase || DO.pointerId === OO.pointerId ? xD(OO, PD) : XD(OO);
              case "move": {
                if ("idle" === OO.phase || DO.pointerId !== OO.pointerId) return xD(OO, PD);
                const {
                  x: MO,
                  y: TO
                } = DO;
                if ("pending" === OO.phase) return pD(OO, MO, TO) ? XD(OO) : xD({
                  ...OO,
                  x: MO,
                  y: TO
                }, PD);
                const SO = OO.moved || pD(OO, MO, TO);
                return xD({
                  ...OO,
                  moved: SO
                }, {
                  type: "drag",
                  x: MO,
                  y: TO,
                  moved: SO
                })
              }
              case "hold":
                return "pending" !== OO.phase ? xD(OO, PD) : xD({
                  phase: "dragging",
                  pointerId: OO.pointerId,
                  startX: OO.startX,
                  startY: OO.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: OO.x,
                  y: OO.y
                });
              case "up":
                return "idle" === OO.phase || DO.pointerId !== OO.pointerId ? xD(OO, PD) : "pending" === OO.phase ? xD(ED, {
                  type: "release"
                }) : xD(ED, OO.moved || pD(OO, DO.x, DO.y) ? {
                  type: "drop",
                  x: DO.x,
                  y: DO.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === OO.phase || void 0 !== DO.pointerId && DO.pointerId !== OO.pointerId ? xD(OO, PD) : XD(OO)
            }
          }(kO, OO);
          kO = DO.state, ZO(DO.effect)
        },
        {
          signal: UO
        } = PO;
      return window.addEventListener("pointerdown", (OO => {
        KO({
          type: "pointerDown",
          pointerId: OO.pointerId
        })
      }), {
        capture: !0,
        signal: UO
      }), window.addEventListener("pointermove", (OO => {
        KO({
          type: "move",
          pointerId: OO.pointerId,
          x: OO.clientX,
          y: OO.clientY
        })
      }), {
        signal: UO
      }), window.addEventListener("pointerup", (OO => {
        KO({
          type: "up",
          pointerId: OO.pointerId,
          x: OO.clientX,
          y: OO.clientY
        })
      }), {
        signal: UO
      }), window.addEventListener("pointercancel", (OO => {
        KO({
          type: "cancel",
          pointerId: OO.pointerId
        })
      }), {
        signal: UO
      }), window.addEventListener("contextmenu", (OO => {
        OO.preventDefault()
      }), {
        capture: !0,
        signal: UO
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && KO({
          type: "cancel"
        })
      }), {
        signal: UO
      }), window.addEventListener("blur", (() => {
        KO({
          type: "cancel"
        })
      }), {
        signal: UO
      }), KO({
        type: "press",
        pointerId: OO.pointerId,
        x: OO.clientX,
        y: OO.clientY
      }), {
        dispatch: KO,
        dragging: () => "dragging" === kO.phase
      }
    }

    function RD(OO, DO, MO) {
      const [SO, HO] = (0, TO.useState)(null), [IO, uO] = (0, TO.useState)(null), [kO, aO] = (0, TO.useState)((() => window.matchMedia("(pointer: fine)").matches)), QO = (0, TO.useRef)(void 0), LO = (0, TO.useCallback)((() => {
        clearTimeout(QO.current), HO(null), uO(null)
      }), []), gO = function(OO, DO) {
        const MO = (0, TO.useRef)(DO);
        MO.current = DO;
        const SO = (0, TO.useRef)(null),
          HO = (0, TO.useCallback)((() => {
            var OO;
            null === (OO = SO.current) || void 0 === OO || OO.dispatch({
              type: "cancel"
            })
          }), []);
        (0, TO.useEffect)((() => HO), [HO]);
        const IO = (0, TO.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, TO.useEffect)((() => {
          const DO = OO.current;
          if (null === DO) return;
          const MO = new AbortController,
            {
              signal: TO
            } = MO;
          return DO.addEventListener("scroll", (() => {
            IO.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: TO
          }), DO.addEventListener("pointercancel", (() => {
            IO.current.swiped = !0
          }), {
            signal: TO
          }), window.addEventListener("pointerup", (() => {
            IO.current.swiped = !1
          }), {
            signal: TO
          }), () => {
            MO.abort()
          }
        }), [OO]);
        const uO = (0, TO.useCallback)((OO => {
            var DO;
            null !== (DO = SO.current) && void 0 !== DO && DO.dragging() && OO.cancelable && OO.preventDefault()
          }), []),
          kO = (0, TO.useCallback)((OO => {
            null === OO || void 0 === OO || OO.addEventListener("touchmove", uO, {
              passive: !1
            })
          }), [uO]);
        return {
          press: (0, TO.useCallback)(((DO, TO, HO) => {
            if (!DO.isPrimary || null !== SO.current) return;
            if (IO.current.swiped && performance.now() - IO.current.lastScrollAt < KD) return;
            const kO = AD(DO, TO, HO, OO.current, uO, (() => MO.current), (() => {
              SO.current === kO && (SO.current = null)
            }));
            SO.current = kO
          }), [OO, uO]),
          cancel: HO,
          scrollBlocker: kO
        }
      }(MO, {
        pickUp: HO,
        over: (DO, MO) => {
          uO(null !== MO && null !== ID(OO, DO, MO) ? MO : null)
        },
        drop: (MO, TO) => {
          const SO = null === TO ? null : ID(OO, MO, TO);
          LO(), null !== SO && (null === DO || void 0 === DO || DO(SO))
        },
        cancel: LO
      }), zO = OO.join("\n"), {
        cancel: EO
      } = gO;
      (0, TO.useEffect)((() => {
        EO(), clearTimeout(QO.current), HO(null), uO(null)
      }), [zO, EO]);
      const PO = DO => null === SO ? null : ID(OO, SO, DO),
        xO = OO => ({
          [zD]: wD(OO),
          onDragOver: DO => {
            DO.currentTarget.contains(DO.target) && (DO.stopPropagation(), null !== PO(OO) ? (DO.preventDefault(), DO.dataTransfer.dropEffect = "move", uO(OO)) : uO(null))
          },
          onDragLeave: DO => {
            (function(OO) {
              const {
                relatedTarget: DO,
                currentTarget: MO,
                clientX: TO,
                clientY: SO
              } = OO;
              if (DO instanceof Node) return !MO.contains(DO);
              const HO = MO.getBoundingClientRect();
              return TO < HO.left || TO >= HO.right || SO < HO.top || SO >= HO.bottom
            })(DO) && uO((DO => DO === OO ? null : DO))
          },
          onDrop: MO => {
            MO.preventDefault(), MO.stopPropagation();
            const TO = PO(OO);
            LO(), null !== TO && (null === DO || void 0 === DO || DO(TO))
          }
        }),
        {
          press: XO,
          scrollBlocker: pO
        } = gO,
        wO = (0, TO.useCallback)((OO => ({
          ref: pO,
          draggable: kO,
          onPointerDown: DO => {
            aO("mouse" === DO.pointerType), "mouse" !== DO.pointerType && XO(DO.nativeEvent, DO.currentTarget, OO)
          },
          onDragStart: DO => {
            ! function(OO) {
              OO.dataTransfer.effectAllowed = "move", OO.dataTransfer.setData("text/plain", "")
            }(DO), clearTimeout(QO.current), QO.current = setTimeout((() => {
              HO(OO)
            }))
          },
          onDragEnd: LO
        })), [pO, kO, XO, LO]),
        CO = (0, TO.useMemo)((() => {
          const OO = new WeakMap;
          return DO => {
            let MO = OO.get(DO);
            return void 0 === MO && (MO = wO({
              from: "shelf",
              badge: DO
            }), OO.set(DO, MO)), MO
          }
        }), [wO]);
      return {
        shelfBadge: OO => null !== DO && null !== OO.face.unlockedAt ? CO(OO) : void 0,
        slot: (OO, MO) => ({
          props: null === DO ? {} : {
            ...MO ? wO({
              from: "showcase",
              index: OO
            }) : {},
            ...xO(OO)
          },
          dragged: "showcase" === (null === SO || void 0 === SO ? void 0 : SO.from) && SO.index === OO,
          target: null !== PO(OO),
          over: IO === OO
        }),
        row: () => null === DO ? {} : {
          [zD]: wD("row"),
          onDragOver: OO => {
            OO.stopPropagation(), uO(null)
          },
          onDrop: OO => {
            OO.stopPropagation()
          }
        },
        off: () => null === DO ? {} : xO("off")
      }
    }
    const jD = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      eD = .6,
      yD = 120,
      iD = "creatorGames";

    function YD(OO, DO) {
      return DO.offsetHeight + (parseFloat(getComputedStyle(OO).rowGap) || 0)
    }

    function WD(OO) {
      let {
        snapshot: DO,
        context: MO,
        openOnKey: HO = null,
        tabsInMenuBar: PO
      } = OO;
      const {
        t: xO
      } = (0, aO.E)(), [XO, pO] = (0, TO.useState)(null), wO = (0, TO.useRef)(null), CO = (0, TO.useRef)(null), ZO = (0, TO.useRef)(null), KO = (0, TO.useRef)(null), UO = (0, TO.useRef)(null), sO = (0, TO.useRef)(null), AO = (0, lO.r)(DO.shown.sets), RO = (0, TO.useMemo)((() => (0, EO.m)(DO, AO)), [DO, AO]), jO = RO.map((OO => OO.scope)).join(), eO = void 0 === DO.otherPlayer || null !== MO.saveShowcase, iO = function(OO, DO) {
        const [MO, SO] = (0, TO.useState)(null), HO = DO && !1 !== MO, {
          cabinet: IO,
          column: uO,
          showcase: kO,
          shelves: aO
        } = OO;
        (0, TO.useLayoutEffect)((() => {
          const OO = IO.current,
            DO = uO.current,
            MO = kO.current;
          if (null === OO || null === DO || null === MO) return;
          const TO = () => {
            const TO = window.matchMedia(jD).matches ? OO.clientHeight * eD : 0;
            SO(DO.clientHeight - TO - YD(DO, MO) >= yD)
          };
          TO();
          const HO = new ResizeObserver(TO);
          return HO.observe(DO), HO.observe(MO), () => {
            HO.disconnect()
          }
        }), [IO, uO, kO, HO]);
        const QO = (0, TO.useRef)(null);
        return (0, TO.useLayoutEffect)((() => {
          if (null === MO) return;
          const OO = QO.current;
          if (QO.current = HO, !1 !== OO || !HO) return;
          const DO = uO.current,
            TO = kO.current,
            SO = aO.current,
            IO = null === SO || void 0 === SO ? void 0 : SO.querySelector(".AchievementCabinetBadge.Picked");
          if (DO && TO && SO && IO) {
            const OO = IO.getBoundingClientRect(),
              MO = SO.getBoundingClientRect().top - OO.top;
            MO > 0 && MO < YD(DO, TO) + OO.height && (SO.scrollTop -= MO)
          }
        }), [uO, kO, aO, HO, MO]), HO
      }({
        cabinet: UO,
        column: ZO,
        showcase: KO,
        shelves: wO
      }, eO && DO.showcase.length > 0), YO = (0, TO.useMemo)((() => (0, lO.i)(DO, AO)), [DO, AO]), {
        after: WO
      } = (0, gO.e)(wO, "y", `${jO}|${iO}|${YO.length>0}`), {
        saveShowcase: fO
      } = MO, qO = (0, dO.f)(), hO = RD(DO.showcase, fO && !qO ? OO => {
        fO(OO).catch((OO => {
          console.warn("Couldn't save the achievement showcase", OO)
        }))
      } : null, wO), cO = (0, TO.useMemo)((() => RO.map((OO => ({
        set: OO,
        badges: (0, EO.y)(DO, OO, AO),
        summary: (0, bO.w)(DO, OO, AO),
        retiresAtMs: (0, lO.o)(OO)
      })))), [DO, RO, AO]), BO = (0, TO.useMemo)((() => [...cO, ...YO].flatMap((OO => OO.badges))), [cO, YO]), [mO] = (0, TO.useState)((() => null !== HO && (0, EO.f)(BO, HO) ? HO : null)), [FO, tO] = (0, TO.useState)((() => {
        const OO = null === mO ? null : (0, EO.f)(BO, mO);
        return null === mO || null === OO || OO.face.key === mO ? null : {
          badgeKey: OO.key,
          tierKey: mO
        }
      })), [oO, vO] = (0, TO.useState)(null !== mO), [VO, DD] = (0, TO.useState)((() => ({
        withRecord: DO.hasRecord,
        key: null !== mO && void 0 !== mO ? mO : (0, EO.r)(DO, cO[0].badges)
      })));
      !VO.withRecord && DO.hasRecord && DD({
        withRecord: !0,
        key: null !== mO && void 0 !== mO ? mO : (0, EO.r)(DO, cO[0].badges)
      }), (0, TO.useEffect)((() => {
        if (null === mO) return;
        const OO = requestAnimationFrame((() => {
          var OO;
          const DO = null === (OO = wO.current) || void 0 === OO ? void 0 : OO.querySelector(".AchievementCabinetBadge.Picked");
          null === DO || void 0 === DO || DO.scrollIntoView({
            block: window.matchMedia(jD).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(OO)
        }
      }), []);
      const TD = null !== XO && void 0 !== XO ? XO : VO.key,
        HD = null === TD ? null : (0, EO.f)(BO, TD),
        ID = (0, TO.useCallback)(((OO, DO) => {
          pO(OO), tO(null), vO(!0), null !== DO && window.matchMedia(jD).matches && requestAnimationFrame((() => {
            var OO;
            !0 === (null === (OO = (0, QO.n)()) || void 0 === OO ? void 0 : OO.badgePickScrollsOnlyUnderSheet) ? function(OO, DO) {
              const MO = null === DO || void 0 === DO ? void 0 : DO.querySelector(".AchievementCabinetDetail");
              if (!DO || !MO) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
              const TO = DO.getBoundingClientRect().bottom - MO.offsetHeight,
                SO = OO.getBoundingClientRect().bottom + 8 - TO;
              var HO;
              SO > 0 && (null === (HO = OO.closest(".AchievementCabinetShelves")) || void 0 === HO || HO.scrollBy({
                top: SO,
                behavior: "smooth"
              }))
            }(DO, UO.current) : DO.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        uD = cO.map((OO => {
          let {
            set: DO,
            summary: MO
          } = OO;
          return {
            value: DO.scope,
            icon: MO.mastered ? "crown" : DO.scope === uO.ab ? "user" : "gamepad",
            label: (0, rO.z)(xO, DO.scope)
          }
        }));
      (0, SD.c)(DO).length > 0 && uD.push({
        value: iD,
        icon: "hammer",
        label: xO("achievements:creatorGames")
      });
      const kD = (0, zO.e)({
          pages: uD.map((OO => OO.value)),
          bodyRef: wO,
          innerRef: CO,
          tabsRef: sO,
          mountedCount: uD.length,
          lastMounted: null
        }),
        aD = OO => {
          if (OO !== iD) {
            var DO, MO;
            const TO = cO.find((DO => DO.set.scope === OO)).badges,
              SO = null !== (DO = (0, EO.p)(TO)) && void 0 !== DO ? DO : null === (MO = TO[0]) || void 0 === MO ? void 0 : MO.key;
            SO && (pO(SO), tO(null))
          }(0, SO.flushSync)((() => {
            vO(!1)
          })), kD.jumpTo(OO)
        },
        QD = eO && (0, yO.jsxs)("div", {
          ...hO.row(),
          ref: KO,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: kO.d
          }, ((OO, MO) => {
            const TO = MO < DO.showcase.length ? (0, bO.h)(DO, DO.showcase[MO]) : null,
              SO = hO.slot(MO, null !== TO),
              HO = {
                ...SO.props,
                className: IO()("AchievementCabinetShowcaseSlot", {
                  Dragged: SO.dragged,
                  DropTarget: SO.target,
                  DropOver: SO.over
                })
              };
            return TO ? (0, yO.jsx)("button", {
              ...HO,
              type: "button",
              onClick: OO => {
                ID(TO.key, iO ? null : OO.currentTarget)
              },
              children: (0, yO.jsx)(NO.c, {
                scope: TO.scope,
                id: TO.id,
                locked: !1
              })
            }, MO) : (0, yO.jsx)("span", {
              ...HO
            }, MO)
          })), (0, yO.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: xO("achievements:showcaseLabel")
          })]
        });
      return (0, yO.jsxs)("div", {
        ref: UO,
        className: IO()("AchievementCabinetView", {
          SheetOpen: oO && null !== HD
        }),
        children: [!PO && (0, yO.jsx)(MD, {
          tabs: uD,
          onPick: aD
        }), (0, yO.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, yO.jsxs)("div", {
            ...hO.off(),
            ref: ZO,
            className: "AchievementCabinetShelvesColumn",
            children: [iO && QD, (0, yO.jsx)("div", {
              ...kD.scrollerProps,
              ref: wO,
              className: IO()("AchievementCabinetShelves", {
                MoreBelow: WO
              }),
              children: (0, yO.jsxs)("div", {
                ref: CO,
                className: "AchievementCabinetShelvesInner",
                children: [PO && (0, yO.jsx)(LO.b, {
                  tabs: uD,
                  value: kD.lit,
                  ariaLabel: xO("achievements:tab"),
                  reselectable: !0,
                  onChange: aD,
                  rowRef: sO
                }), !iO && QD, cO.map((OO => {
                  let {
                    set: TO,
                    badges: SO,
                    summary: HO,
                    retiresAtMs: IO
                  } = OO;
                  return (0, yO.jsx)(GO, {
                    snapshot: DO,
                    set: TO,
                    badges: SO,
                    summary: HO,
                    retiresAtMs: IO,
                    nowMs: AO,
                    rarities: MO.rarities,
                    picked: HD,
                    onPick: ID,
                    dragProps: hO.shelfBadge,
                    sectionRef: kD.sectionRef(TO.scope)
                  }, TO.scope)
                })), YO.length > 0 && (0, yO.jsx)(nO, {
                  groups: YO,
                  rarities: MO.rarities,
                  picked: HD,
                  onPick: ID,
                  dragProps: hO.shelfBadge
                }), (0, yO.jsx)("div", {
                  ref: kD.sectionRef(iD),
                  children: (0, yO.jsx)(OD.c, {
                    snapshot: DO
                  })
                }), (0, yO.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), HD && (0, yO.jsx)(JO, {
            badge: HD,
            snapshot: DO,
            context: MO,
            shownKey: (null === FO || void 0 === FO ? void 0 : FO.badgeKey) === HD.key ? FO.tierKey : null,
            onShowTier: OO => {
              tO({
                badgeKey: HD.key,
                tierKey: OO
              })
            },
            onClose: () => {
              vO(!1)
            },
            nowMs: AO
          }, HD.key)]
        })]
      })
    }
  },
  44636: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO,
      c: () => QO,
      f: () => aO
    });
    var TO = MO(63),
      SO = MO(1489),
      HO = MO(1940),
      IO = MO(44301),
      uO = MO(41655),
      kO = MO(1386);

    function aO(OO) {
      const [DO, MO] = (0, TO.useState)(null), [SO, HO] = (0, TO.useState)(null);
      return {
        claiming: DO === OO,
        failed: SO === OO,
        send: DO => {
          MO(OO), HO(null), DO().catch((DO => {
            console.warn("Couldn't claim achievements", DO), HO(OO)
          })).finally((() => {
            MO((DO => DO === OO ? null : DO))
          }))
        }
      }
    }

    function QO(OO) {
      let {
        badge: DO,
        claims: MO,
        className: TO,
        failedClassName: QO
      } = OO;
      const {
        t: LO,
        selectedLanguage: gO
      } = (0, SO.E)(), zO = aO(DO.key), EO = (0, IO.j)(DO);
      return EO ? EO.here ? (0, kO.jsxs)(kO.Fragment, {
        children: [(0, kO.jsx)(HO.m, {
          className: TO,
          disabled: zO.claiming,
          onClick: () => {
            zO.send((() => MO.claim(EO.keys)))
          },
          children: [LO("achievements:claim"), ...(0, uO.O)(LO, gO.code, EO.xp, EO.rewards)].join(" \xb7 ")
        }), zO.failed && (0, kO.jsx)("span", {
          className: QO,
          children: LO("achievements:claimFailed")
        })]
      }) : (0, kO.jsx)(HO.m, {
        className: TO,
        disabled: !0,
        children: LO("achievements:claimIn", {
          game: (0, uO.z)(LO, DO.face.scope)
        })
      }) : null
    }

    function LO(OO) {
      let {
        snapshot: DO,
        claims: MO,
        className: TO,
        failedClassName: IO
      } = OO;
      const {
        t: uO,
        selectedLanguage: QO
      } = (0, SO.E)(), LO = aO("all"), gO = DO.claimable.length;
      return 0 === gO ? null : (0, kO.jsxs)(kO.Fragment, {
        children: [(0, kO.jsx)(HO.m, {
          className: TO,
          disabled: LO.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(gO)
          },
          onClick: () => {
            LO.send(MO.claimAll)
          },
          children: uO("achievements:claimAll", {
            count: gO.toLocaleString(QO.code)
          })
        }), LO.failed && (0, kO.jsx)("span", {
          className: IO,
          children: uO("achievements:claimFailed")
        })]
      })
    }
  },
  44656: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => PO,
      e: () => zO
    });
    MO(44287);
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1564),
      kO = MO(38485),
      aO = MO(44284),
      QO = MO(41655),
      LO = MO(44665),
      gO = MO(1386);

    function zO() {
      const {
        t: OO
      } = (0, IO.E)();
      return (0, gO.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: OO("achievements:unverifiedHint"),
        children: OO("achievements:unverified")
      })
    }

    function EO(OO) {
      let {
        snapshot: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, IO.E)(), SO = TO.code, uO = (0, LO.c)(DO);
      return (0, gO.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, gO.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === uO.length ? MO("achievements:creatorGamesEmpty") : MO((0, QO.$)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), uO.map((OO => (0, gO.jsxs)("section", {
          className: HO()("AchievementCreatorGame", {
            Current: OO.current
          }),
          children: [(0, gO.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, gO.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: OO.name
            }), (0, gO.jsx)(zO, {}), (0, gO.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === OO.total ? MO("achievements:creatorUnlockedCount", {
                count: OO.unlocked.toLocaleString(SO)
              }) : MO("achievements:unlockedCount", {
                unlocked: OO.unlocked.toLocaleString(SO),
                total: OO.total.toLocaleString(SO)
              })
            })]
          }), OO.achievements.map((OO => (0, gO.jsx)(xO, {
            view: OO
          }, OO.key)))]
        }, OO.scope)))]
      })
    }
    const PO = (0, TO.memo)((function(OO) {
      let {
        snapshot: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)();
      return 0 === (0, LO.c)(DO).length ? null : (0, gO.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, gO.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: MO("achievements:creatorGames")
        }), (0, gO.jsx)(EO, {
          snapshot: DO
        })]
      })
    }));

    function xO(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, IO.E)(), SO = null === DO.unlockedAt;
      return (0, gO.jsxs)(uO.b, {
        level: 2,
        surface: SO ? "panel" : "card",
        className: HO()("AchievementRow", {
          Locked: SO
        }),
        children: [(0, gO.jsx)(kO.c, {
          className: "AchievementRowIcon",
          scope: DO.scope,
          id: DO.id,
          locked: SO
        }), (0, gO.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, gO.jsx)("span", {
            className: "AchievementRowTitle",
            children: DO.title
          }), (0, gO.jsx)("span", {
            className: "AchievementRowDescription",
            children: DO.description
          }), (0, gO.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [DO.progress && (0, gO.jsx)(aO.b, {
              value: DO.progress.value,
              target: DO.progress.target
            }), null !== DO.unlockedAt && (0, gO.jsx)("span", {
              children: MO("achievements:unlockedOn", {
                date: (0, QO.e)(TO.code, DO.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44670: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => QO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(41257),
      IO = MO(1489),
      uO = MO(1844),
      kO = MO(41655),
      aO = MO(1386);

    function QO(OO) {
      let {
        level: DO,
        totalXp: MO,
        wide: TO = !1
      } = OO;
      const {
        t: QO,
        selectedLanguage: LO
      } = (0, IO.E)();
      if (!HO.b) return null;
      const gO = LO.code,
        zO = (0, kO.Z)(QO, gO, DO);
      let EO;
      return TO ? EO = zO : void 0 !== MO && (EO = QO("achievements:xp", {
        xp: MO.toLocaleString(gO)
      })), (0, aO.jsxs)("div", {
        className: SO()("AchievementLevelChip", {
          Wide: TO
        }),
        title: zO,
        children: [(0, aO.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, HO.i)(DO.level)
          },
          children: [(0, aO.jsx)(uO.b, {
            name: "trophy"
          }), QO("achievements:accountLevel", {
            level: DO.level.toLocaleString(gO)
          })]
        }), (TO || void 0 !== EO) && (0, aO.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [TO && (0, aO.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, aO.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * DO.xpIntoLevel / DO.xpForNextLevel + "%"
              }
            })
          }), void 0 !== EO && (0, aO.jsx)("span", {
            className: "AchievementLevelChipText",
            children: EO
          })]
        })]
      })
    }
  },
  44678: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO
    });
    const TO = 64;
    var SO = MO(1989),
      HO = MO(1415),
      IO = MO(5257),
      uO = MO(41666);
    async function kO(OO) {
      const DO = await HO.userContextManager.getCurrentUserContext(),
        MO = [];
      try {
        for (let HO = 0; HO < OO.length; HO += TO) {
          const uO = {
              achKeys: OO.slice(HO, HO + TO)
            },
            kO = await SO.d.makeSocialApiRequest("/social/claim-achievements", DO, uO, {
              retries: 0
            });
          if (MO.push(...kO.achClaimed), kO.achPass) {
            const {
              achPassSeasonId: OO,
              achPassXp: MO,
              achPassGainedXp: TO
            } = kO.achPass;
            IO.c.noteClaimedXp(DO, OO, MO, TO)
          }
        }
      } finally {
        (0, uO.g)()
      }
      return MO
    }
  },
  44649: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      f: () => QO
    });
    var TO = MO(63),
      SO = MO(1989),
      HO = MO(1415),
      IO = MO(41666);
    let uO = 0;
    const kO = new Set;

    function aO(OO) {
      uO = OO;
      for (const DO of kO) DO()
    }

    function QO() {
      const [OO, DO] = (0, TO.useState)(uO > 0);
      return (0, TO.useEffect)((() => {
        const OO = () => {
          DO(uO > 0)
        };
        return OO(), kO.add(OO), () => {
          kO.delete(OO)
        }
      }), []), OO
    }
    async function LO(OO) {
      aO(uO + 1);
      try {
        const DO = {
            achKeys: [...OO]
          },
          MO = await SO.d.makeSocialApiRequest("/social/set-achievement-showcase", await HO.userContextManager.getCurrentUserContext(), DO, {
            retries: 0
          });
        return (0, IO.g)(), MO.achShowcase
      } finally {
        aO(uO - 1)
      }
    }
  },
  44665: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      c: () => HO
    });
    var TO = MO(4406);

    function SO(OO, DO) {
      let MO = 0;
      for (const HO in OO.unlocks) {
        var SO;
        (null === (SO = (0, TO.m)(HO)) || void 0 === SO ? void 0 : SO.scope) === DO && MO++
      }
      return MO
    }

    function HO(OO) {
      const {
        creatorSet: DO
      } = OO, MO = [];
      if (DO) {
        const {
          scope: HO,
          name: IO
        } = DO.game, uO = DO.achievements.map((DO => {
          const MO = (0, TO.g)(HO, DO.id),
            SO = Object.hasOwn(OO.unlocks, MO) ? OO.unlocks[MO] : null,
            IO = Object.hasOwn(OO.counters, MO) ? OO.counters[MO] : 0;
          return {
            key: MO,
            scope: HO,
            id: DO.id,
            title: DO.title,
            description: DO.description,
            unlockedAt: SO,
            progress: null === SO && void 0 !== DO.target ? {
              value: Math.min(IO, DO.target),
              target: DO.target
            } : null
          }
        }));
        MO.push({
          scope: HO,
          name: IO,
          current: !0,
          unlocked: SO(OO, HO),
          total: uO.length,
          achievements: [...uO.filter((OO => null !== OO.unlockedAt)), ...uO.filter((OO => null === OO.unlockedAt))]
        })
      }
      for (const TO of OO.creatorGames) TO.scope !== (null === DO || void 0 === DO ? void 0 : DO.game.scope) && MO.push({
        scope: TO.scope,
        name: TO.name,
        current: !1,
        unlocked: SO(OO, TO.scope),
        total: null,
        achievements: []
      });
      return MO
    }

    function IO(OO, DO) {
      const MO = (0, TO.m)(DO);
      if (!MO || !(0, TO.j)(MO.scope)) return null;
      const [SO] = HO(OO), IO = null !== SO && void 0 !== SO && SO.current && SO.scope === MO.scope ? SO.achievements.find((OO => OO.key === DO)) : void 0;
      return IO ? {
        ...IO,
        gameName: SO.name
      } : null
    }
  },
  44643: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      e: () => kO
    });
    var TO = MO(63),
      SO = MO(1989),
      HO = MO(1410);
    const IO = 6e4;
    let uO = null;

    function kO() {
      const {
        userContext: OO,
        isUserContextUpdating: DO
      } = (0, HO.d)(), [MO, kO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        if (DO) return;
        let MO = !0;
        return kO(null),
          function(OO, DO) {
            var MO;
            if ((null === (MO = uO) || void 0 === MO ? void 0 : MO.userContext) === OO && DO - uO.requestedAtMs < IO) return uO.response;
            const TO = SO.d.makeSocialApiRequest("/social/get-friends-achievements", OO, {}),
              HO = {
                userContext: OO,
                response: TO,
                requestedAtMs: DO
              };
            return uO = HO, TO.catch((() => {
              uO === HO && (uO = null)
            })), TO
          }(OO, Date.now()).then((OO => {
            MO && null !== OO.achHeld && kO(OO)
          })).catch((OO => {
            console.error("Failed to load friends' achievements", OO)
          })), () => {
            MO = !1
          }
      }), [DO, OO]), MO
    }
    let aO = null;

    function QO(OO, DO) {
      if (aO) return aO(DO);
      const MO = {
        achKey: DO
      };
      return SO.d.makeSocialApiRequest("/social/get-achievement-friends", OO, MO).then((OO => OO.achFriends))
    }
  },
  44673: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      i: () => LO,
      m: () => gO
    });
    var TO = MO(63),
      SO = MO(38497),
      HO = MO(44231),
      IO = MO(44678),
      uO = MO(44649),
      kO = MO(44304),
      aO = MO(44684);
    const QO = {
        saveShowcase: uO.e,
        claim: IO.c
      },
      LO = {
        achAll: !0
      };

    function gO(OO, DO) {
      const [MO, IO] = (0, TO.useState)(null), uO = (0, TO.useRef)(OO);
      (0, TO.useEffect)((() => {
        uO.current = OO
      }), [OO]);
      const QO = (0, aO.e)(),
        LO = (0, TO.useMemo)((() => {
          var DO;
          if (null === OO || void 0 === OO || !OO.achView || !OO.achAll) return null;
          const TO = (null === MO || void 0 === MO ? void 0 : MO.over) === OO ? MO : null,
            IO = null === (DO = OO.achOwnClaimable) || void 0 === DO ? void 0 : DO.filter((OO => !(null !== TO && void 0 !== TO && TO.claimed.includes(OO))));
          let uO;
          if (IO && OO.achOwnAll) uO = function(OO, DO, MO, TO) {
            var IO;
            const uO = {
              ...DO.achClaims
            };
            for (const SO of Object.keys(DO.achUnlocks)) Object.hasOwn(uO, SO) || MO.includes(SO) || (uO[SO] = 0);
            return (0, HO.b)({
              hasRecord: (null !== (IO = OO.achView.achXp) && void 0 !== IO ? IO : 0) > 0 || Object.keys(DO.achUnlocks).length > 0,
              releasedScopes: OO.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: DO.achUnlocks,
              claims: uO,
              counters: DO.achCounters,
              showcase: OO.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, SO.d, TO)
          }(OO, OO.achOwnAll, IO, QO);
          else {
            const DO = (0, kO.c)(OO.achView, OO.achAll, OO.achReleasedScopes);
            uO = IO ? function(OO, DO, MO) {
              const TO = {
                ...OO.claims
              };
              for (const SO of DO) delete TO[SO];
              const HO = DO.filter((OO => SO.d.givesClaimAt(OO, MO))),
                IO = HO.filter((OO => SO.d.isClaimableIn(OO, [])));
              return {
                ...OO,
                hasRecord: OO.xp > 0 || Object.keys(OO.unlocks).length > 0,
                claims: TO,
                unclaimed: HO,
                claimable: IO
              }
            }(DO, IO, QO) : DO
          }
          return null !== TO && void 0 !== TO && TO.showcase ? {
            ...uO,
            showcase: TO.showcase
          } : uO
        }), [OO, MO, QO]);
      if (!DO) return {
        snapshot: LO,
        saveShowcase: null,
        claims: null
      };
      const gO = OO => {
          const DO = uO.current;
          DO && IO((MO => OO((null === MO || void 0 === MO ? void 0 : MO.over) === DO ? MO : {
            over: DO,
            showcase: null,
            claimed: []
          })))
        },
        zO = async OO => {
          if (OO.length > 0) {
            const MO = await DO.claim(OO);
            gO((OO => ({
              ...OO,
              claimed: [...OO.claimed, ...MO]
            })))
          }
        };
      return {
        snapshot: LO,
        saveShowcase: async OO => {
          const MO = await DO.saveShowcase(OO);
          gO((OO => ({
            ...OO,
            showcase: MO
          })))
        },
        claims: {
          claim: zO,
          claimAll: () => {
            var OO;
            return zO(null !== (OO = null === LO || void 0 === LO ? void 0 : LO.claimable) && void 0 !== OO ? OO : [])
          }
        }
      }
    }
  },
  44684: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(63),
      SO = MO(44277),
      HO = MO(5044);

    function IO() {
      const [OO, DO] = (0, TO.useState)(HO.t);
      return (0, TO.useEffect)((() => (0, SO.b)((() => {
        DO((0, HO.t)())
      }))), []), OO
    }
  },
  44632: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(63);

    function SO(OO) {
      let {
        pages: DO,
        bodyRef: MO,
        innerRef: SO,
        tabsRef: HO,
        mountedCount: IO,
        lastMounted: uO,
        placeFocused: kO
      } = OO;
      const aO = (0, TO.useRef)(new Map),
        [QO, LO] = (0, TO.useState)(null),
        gO = (0, TO.useRef)(QO),
        zO = (0, TO.useRef)(0),
        [EO, PO] = (0, TO.useState)(DO[0]),
        xO = null !== QO && void 0 !== QO ? QO : DO.includes(EO) ? EO : DO[0],
        XO = (0, TO.useRef)(kO);
      XO.current = kO;
      const pO = OO => {
          gO.current = OO, LO(OO)
        },
        wO = OO => {
          var DO;
          const TO = MO.current,
            SO = aO.current.get(OO);
          void 0 !== SO && (!0 !== (null === (DO = XO.current) || void 0 === DO ? void 0 : DO.call(XO, SO)) && (null === SO.previousElementSibling ? TO.scrollTop = 0 : SO.scrollIntoView({
            block: "start"
          })), zO.current = TO.scrollTop)
        },
        CO = () => {
          null !== gO.current && wO(gO.current)
        },
        ZO = () => {
          const OO = MO.current,
            TO = OO.getBoundingClientRect().top,
            SO = DO.map((OO => {
              var DO, MO;
              return (null !== (DO = null === (MO = aO.current.get(OO)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().top) && void 0 !== DO ? DO : 1 / 0) - TO
            })),
            HO = null === uO && OO.scrollTop + OO.clientHeight >= OO.scrollHeight - 1;
          PO(DO[function(OO, DO) {
            if (DO) return OO.length - 1;
            const MO = OO.findLastIndex((OO => OO <= 1));
            return Math.max(0, MO)
          }(SO, HO)])
        },
        KO = () => {
          null !== gO.current && (pO(null), ZO())
        };
      (0, TO.useLayoutEffect)((() => {
        null === gO.current || DO.includes(gO.current) || KO()
      })), (0, TO.useLayoutEffect)((() => {
        const OO = gO.current;
        null !== OO && (null === uO || DO.indexOf(uO) < DO.indexOf(OO)) && wO(OO)
      }), [IO]), (0, TO.useEffect)((() => {
        const OO = new ResizeObserver(CO);
        return OO.observe(MO.current), OO.observe(SO.current), () => {
          OO.disconnect()
        }
      }), []);
      const UO = (0, TO.useRef)(new Map);
      return {
        lit: xO,
        held: QO,
        jumpTo: OO => {
          pO(OO), wO(OO)
        },
        placeHeld: CO,
        sectionRef: OO => {
          let DO = UO.current.get(OO);
          return void 0 === DO && (DO = DO => {
            DO ? aO.current.set(OO, DO) : aO.current.delete(OO)
          }, UO.current.set(OO, DO)), DO
        },
        scrollerProps: {
          onScroll: () => {
            null === gO.current ? ZO() : Math.abs(MO.current.scrollTop - zO.current) > 1 && KO()
          },
          onClick: OO => {
            var DO;
            null !== (DO = HO.current) && void 0 !== DO && DO.contains(OO.target) || KO()
          },
          onFocus: OO => {
            var DO;
            const MO = null === gO.current ? null : aO.current.get(gO.current);
            !MO || MO.contains(OO.target) || null !== (DO = HO.current) && void 0 !== DO && DO.contains(OO.target) || KO()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);