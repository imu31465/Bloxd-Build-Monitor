export const id = 345;
export const ids = [345];
export const modules = {
  44487: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => CO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(40964),
      dO = EO(1358),
      BO = EO(1674),
      HO = EO(6556),
      QO = EO(43289),
      hO = EO(404),
      VO = EO(40940),
      tO = EO(40957),
      gO = EO(1265);
    const wO = (0, kO.memo)((function(OO) {
      let {
        badge: yO,
        rarities: EO,
        picked: kO,
        onPick: LO,
        dragProps: nO,
        endsIn: BO = null,
        caption: HO = null
      } = OO;
      const {
        t: hO,
        selectedLanguage: wO
      } = (0, dO.B)(), {
        face: bO
      } = yO, DO = yO.tiers.length > 1, UO = EO.get(bO.key), RO = (0, QO.h)(yO), KO = null !== RO, cO = [(0, tO.J)(hO, bO), ...UO ? [(0, tO.v)(hO, wO.code, UO)] : [], ...KO ? [hO("achievements:toClaimTag")] : [], ...BO ? [(0, tO.p)(hO, wO.code, BO)] : [], ...null !== HO ? [HO] : []].join(" \xb7 ");
      return (0, gO.jsxs)("button", {
        ...nO,
        type: "button",
        className: zO()("AchievementCabinetBadge", {
          Picked: kO,
          ToClaim: KO
        }),
        "aria-pressed": kO,
        title: cO,
        onClick: OO => {
          LO(yO.key, OO.currentTarget)
        },
        children: [(0, gO.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, gO.jsx)(VO.d, {
            scope: bO.scope,
            id: bO.id,
            locked: null === bO.unlockedAt,
            hidden: bO.hidden,
            lockBadge: !1
          }), RO && (0, gO.jsx)("span", {
            className: zO()("AchievementCabinetBadgeClaim", {
              Here: RO.here
            })
          }), BO && (0, gO.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, tO.F)(hO, wO.code, BO)
          }), DO && (0, gO.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: yO.tiers.map((OO => (0, gO.jsx)("span", {
              className: zO()("AchievementCabinetBadgeTier", {
                Earned: null !== OO.unlockedAt,
                ToClaim: OO.toClaim
              })
            }, OO.key)))
          })]
        }), null !== HO && (0, gO.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: HO
        })]
      })
    }), bO);

    function bO(OO, yO) {
      let {
        endsIn: EO = null,
        ...kO
      } = OO, {
        endsIn: LO = null,
        ...zO
      } = yO;
      return (0, hO.dd)(kO, zO) && (0, hO.dd)(EO, LO)
    }
    var DO = EO(1768),
      UO = EO(1643),
      RO = EO(43298),
      KO = EO(43301),
      cO = EO(43303),
      FO = EO(43321),
      fO = EO(43328),
      GO = EO(43330),
      ZO = EO(43339),
      vO = EO(1431);

    function JO(OO) {
      let {
        badge: yO,
        snapshot: EO,
        context: LO,
        shownKey: nO,
        onShowTier: hO,
        onClose: wO,
        nowMs: bO
      } = OO;
      const {
        t: UO,
        selectedLanguage: fO
      } = (0, dO.B)(), GO = (0, QO.z)(yO, nO), JO = (0, QO.r)(yO, GO), oO = null === GO.unlockedAt, iO = (0, tO.l)(UO, GO), lO = oO ? GO : yO.next, TO = null === lO || null === lO.countsIn || lO.hidden ? null : (0, tO.i)(UO, lO.countsIn, lO.scope, lO.countsInMaxPerMinute), uO = LO.rarities.get(GO.key), qO = oO || GO.toClaim ? (0, tO.V)(UO, fO.code, GO.xp) : null, xO = (0, FO.m)(UO, fO.code, GO, bO), NO = (0, kO.useRef)(null), IO = (0, kO.useRef)(null), {
        after: YO
      } = (0, HO.f)(NO, "y", GO.key), XO = (0, kO.useRef)(!0);
      return (0, kO.useEffect)((() => {
        var OO;
        null === nO || XO.current || (null === (OO = IO.current) || void 0 === OO || OO.focus());
        XO.current = !1
      }), [nO]), (0, gO.jsxs)(vO.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: NO,
        className: zO()("AchievementCabinetDetail", (0, KO.i)(GO.difficulty), {
          MoreBelow: YO
        }),
        children: [(0, gO.jsx)(DO.N, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: UO("notifications:close"),
          onClick: wO,
          children: (0, gO.jsx)(BO.c, {
            name: "xmark"
          })
        }), (0, gO.jsxs)("div", {
          ref: IO,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, gO.jsx)(VO.d, {
            className: "AchievementCabinetDetailIcon",
            scope: GO.scope,
            id: GO.id,
            locked: oO,
            hidden: GO.hidden
          }), (0, gO.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, gO.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, tO.J)(UO, GO)
            }), (0, gO.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, gO.jsx)("span", {
                children: (0, tO.x)(UO, GO.scope)
              }), GO.tier && (0, gO.jsx)("span", {
                children: (0, tO.B)(UO, GO.tier)
              }), (0, gO.jsx)(KO.e, {
                difficulty: GO.difficulty
              }), null !== qO && (0, gO.jsx)("span", {
                children: qO
              }), GO.toClaim && (0, gO.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: UO("achievements:toClaimTag")
              }), null !== xO && (0, gO.jsx)("span", {
                children: xO
              })]
            })]
          })]
        }), (iO || null !== TO) && (0, gO.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [iO, null !== TO && (0, gO.jsx)(jO, {
            text: TO
          })]
        }), (0, gO.jsx)(pO, {
          view: GO
        }), uO && (0, gO.jsx)(ZO.b, {
          rarity: uO
        }), null !== GO.companion && (0, gO.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, gO.jsx)(BO.c, {
            name: "user-group"
          }), UO("achievements:earnedWith", {
            name: GO.companion
          })]
        }), LO.friends && (0, gO.jsx)(cO.e, {
          friends: LO.friends,
          achievementKey: GO.key,
          companion: GO.companion
        }), (LO.claims || LO.saveShowcase) && (0, gO.jsxs)("div", {
          className: zO()("AchievementCabinetDetailActions", {
            Hidden: oO
          }),
          children: [LO.claims && (0, gO.jsx)(RO.h, {
            badge: yO,
            claims: LO.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== yO.face.unlockedAt && LO.saveShowcase && (0, gO.jsx)(sO, {
            badge: yO,
            snapshot: EO,
            save: LO.saveShowcase
          })]
        }), JO.length > 0 && (0, gO.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: JO.map((OO => (0, gO.jsx)("li", {
            children: (0, gO.jsx)(mO, {
              view: OO,
              next: OO === yO.next,
              onPick: () => {
                hO(OO.key)
              }
            })
          }, OO.key)))
        })]
      })
    }

    function pO(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, dO.B)();
      return null !== yO.unlockedAt ? (0, gO.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: yO.undated ? EO("achievements:earned") : EO("achievements:unlockedOn", {
          date: (0, tO.d)(kO.code, yO.unlockedAt)
        })
      }) : yO.hidden ? (0, gO.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: EO("achievements:secretProgress")
      }) : yO.progress && (0, gO.jsx)(GO.b, {
        value: yO.progress.value,
        target: yO.progress.target
      })
    }

    function mO(OO) {
      let {
        view: yO,
        next: EO,
        onPick: kO
      } = OO;
      const {
        t: LO,
        selectedLanguage: nO
      } = (0, dO.B)(), BO = null === yO.unlockedAt, HO = BO ? (0, tO.V)(LO, nO.code, yO.xp) : yO.undated ? LO("achievements:earned") : (0, tO.d)(nO.code, yO.unlockedAt);
      return (0, gO.jsxs)("button", {
        type: "button",
        className: zO()("AchievementCabinetTier", (0, KO.i)(yO.difficulty), {
          Locked: BO,
          Next: EO
        }),
        onClick: kO,
        children: [(0, gO.jsx)(VO.d, {
          scope: yO.scope,
          id: yO.id,
          locked: BO,
          hidden: yO.hidden,
          lockBadge: !1
        }), (0, gO.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, gO.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, gO.jsx)("span", {
              children: (0, tO.J)(LO, yO)
            }), (0, gO.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, gO.jsx)(KO.e, {
                difficulty: yO.difficulty
              }), null !== HO && (0, gO.jsxs)("span", {
                children: [HO, yO.toClaim && (0, gO.jsxs)(gO.Fragment, {
                  children: [" \xb7 ", (0, gO.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: LO("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, gO.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, tO.l)(LO, yO)
          }), EO && (0, gO.jsx)(pO, {
            view: yO
          })]
        })]
      })
    }

    function jO(OO) {
      let {
        text: yO
      } = OO;
      return (0, gO.jsx)(UO.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, gO.jsx)("div", {
          className: "CircleInfoTooltip",
          children: yO
        }),
        children: (0, gO.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": yO,
          children: (0, gO.jsx)(BO.c, {
            name: "circle-question"
          })
        })
      })
    }

    function sO(OO) {
      let {
        badge: yO,
        snapshot: EO,
        save: LO
      } = OO;
      const {
        t: zO
      } = (0, dO.B)(), [HO, hO] = (0, kO.useState)(!1), VO = (0, fO.f)(), [tO, wO] = (0, kO.useState)(null), bO = OO => (0, QO.e)(yO, OO), RO = EO.showcase.some(bO), KO = !RO && EO.showcase.length >= nO.d;
      return (0, gO.jsxs)(gO.Fragment, {
        children: [(0, gO.jsx)(UO.g, {
          tooltipInner: zO("achievements:showcaseFull"),
          hideTooltip: !KO,
          children: (0, gO.jsxs)(DO.X, {
            className: "AchievementCabinetDetailAction",
            active: RO,
            disabled: KO || HO || VO,
            onClick: () => {
              const OO = yO.face.key;
              hO(!0), wO(null), LO(RO ? EO.showcase.filter((OO => !bO(OO))) : [...EO.showcase, OO]).catch((yO => {
                console.warn("Couldn't save the achievement showcase", yO), wO(OO)
              })).finally((() => {
                hO(!1)
              }))
            },
            children: [(0, gO.jsx)(BO.c, {
              name: "star"
            }), zO(RO ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), tO === yO.face.key && (0, gO.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: zO("achievements:showcaseFailed")
        })]
      })
    }

    function oO(OO) {
      let {
        groups: yO,
        rarities: EO,
        picked: kO,
        onPick: LO,
        dragProps: zO
      } = OO;
      const {
        t: nO,
        selectedLanguage: BO
      } = (0, dO.B)();
      return (0, gO.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, gO.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, gO.jsx)("span", {
            children: nO("achievements:limitedTime")
          })
        }), yO.map((OO => {
          var yO;
          let {
            set: dO,
            badges: HO
          } = OO;
          return (0, gO.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [dO && (0, gO.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, tO.x)(nO, dO.scope)
            }), (0, gO.jsx)(vO.b, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: HO.map((OO => {
                const yO = (0, FO.n)(OO.face.definition);
                return (0, gO.jsx)(wO, {
                  badge: OO,
                  rarities: EO,
                  picked: OO === kO,
                  onPick: LO,
                  dragProps: zO(OO),
                  caption: null === yO ? null : (0, tO.e)(BO.code, yO)
                }, OO.key)
              }))
            })]
          }, null !== (yO = null === dO || void 0 === dO ? void 0 : dO.scope) && void 0 !== yO ? yO : "")
        }))]
      })
    }
    var iO = EO(43341),
      lO = EO(43291),
      TO = EO(43355);
    const uO = (0, kO.memo)((function(OO) {
      let {
        snapshot: yO,
        sets: EO,
        onPick: LO,
        onCreatorGames: nO
      } = OO;
      const {
        t: BO
      } = (0, dO.B)(), QO = (0, TO.f)(yO), hO = (0, kO.useRef)(null), VO = `${EO.map((OO=>OO.scope)).join()}/${QO.length>0}`, {
        before: wO,
        after: bO
      } = (0, HO.f)(hO, "x", VO), DO = (OO, yO) => {
        const EO = hO.current,
          kO = OO * EO.clientWidth * .75,
          LO = (0, HO.d)(EO, "x", EO.scrollLeft + kO),
          zO = OO < 0 ? EO.firstElementChild : EO.lastElementChild;
        (OO < 0 ? !LO.before : !LO.after) && zO instanceof HTMLElement && document.activeElement === yO && yO.matches(":focus-visible") && zO.focus({
          preventScroll: !0
        }), EO.scrollBy({
          left: kO,
          behavior: "smooth"
        })
      };
      return (0, gO.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [wO && (0, gO.jsx)(qO, {
          direction: -1,
          onClick: DO
        }), (0, gO.jsxs)("div", {
          ref: hO,
          className: zO()("AchievementSetPicker", {
            FadeBefore: wO,
            FadeAfter: bO
          }),
          children: [EO.map((OO => {
            const EO = (0, lO.w)(yO, OO);
            return (0, gO.jsx)(xO, {
              name: (0, tO.x)(BO, OO.scope),
              count: BO("achievements:unlockedCount", {
                unlocked: EO.unlocked,
                total: EO.total
              }),
              toClaim: EO.toClaim,
              mastered: EO.mastered,
              onClick: () => {
                LO(OO.scope)
              }
            }, OO.scope)
          })), QO.length > 0 && (0, gO.jsx)(xO, {
            name: BO("achievements:creatorGames"),
            count: BO("achievements:creatorUnlockedCount", {
              count: QO.reduce(((OO, yO) => OO + yO.unlocked), 0)
            }),
            mastered: !1,
            onClick: nO
          })]
        }), bO && (0, gO.jsx)(qO, {
          direction: 1,
          onClick: DO
        })]
      })
    }));

    function qO(OO) {
      let {
        direction: yO,
        onClick: EO
      } = OO;
      const {
        t: kO
      } = (0, dO.B)();
      return (0, gO.jsx)("button", {
        type: "button",
        className: zO()("AchievementSetPickerArrow", yO < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": kO(yO < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: OO => {
          EO(yO, OO.currentTarget)
        },
        children: (0, gO.jsx)(BO.c, {
          name: yO < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function xO(OO) {
      let {
        name: yO,
        count: EO,
        toClaim: kO = 0,
        mastered: LO,
        onClick: nO
      } = OO;
      const {
        t: BO,
        selectedLanguage: HO
      } = (0, dO.B)(), QO = BO("achievements:toClaim", {
        count: kO.toLocaleString(HO.code)
      });
      return (0, gO.jsxs)("div", {
        ...(0, DO.gb)({
          focusOnClick: !1
        }),
        className: zO()("AchievementSetPickerChip", {
          Mastered: LO
        }),
        onClick: nO,
        children: [(0, gO.jsx)("span", {
          className: "AchievementSetPickerName",
          children: yO
        }), (0, gO.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: EO
        }), kO > 0 && (0, gO.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: QO,
          "aria-label": QO,
          children: kO.toLocaleString(HO.code)
        })]
      })
    }
    var NO = EO(43359);
    const IO = "(max-width: 600px)",
      YO = .6,
      XO = 120;

    function aO(OO, yO) {
      return yO.offsetHeight + (parseFloat(getComputedStyle(OO).rowGap) || 0)
    }

    function CO(OO) {
      let {
        snapshot: yO,
        context: EO,
        openOnKey: LO = null
      } = OO;
      const {
        t: hO,
        selectedLanguage: bO
      } = (0, dO.B)(), [DO, UO] = (0, kO.useState)(null), RO = (0, kO.useRef)(new Map), KO = (0, kO.useRef)(null), cO = (0, kO.useRef)(null), GO = (0, kO.useRef)(null), ZO = (0, kO.useRef)(null), pO = (0, kO.useRef)(null), mO = (0, FO.q)(yO.shown.sets), jO = (0, kO.useMemo)((() => (0, QO.l)(yO, mO)), [yO, mO]), sO = jO.map((OO => OO.scope)).join(), TO = void 0 === yO.otherPlayer || null !== EO.saveShowcase, qO = function(OO, yO) {
        const [EO, LO] = (0, kO.useState)(null), zO = yO && !1 !== EO, {
          cabinet: nO,
          column: dO,
          showcase: BO,
          shelves: HO
        } = OO;
        (0, kO.useLayoutEffect)((() => {
          const OO = nO.current,
            yO = dO.current,
            EO = BO.current;
          if (null === OO || null === yO || null === EO) return;
          const kO = () => {
            const kO = window.matchMedia(IO).matches ? OO.clientHeight * YO : 0;
            LO(yO.clientHeight - kO - aO(yO, EO) >= XO)
          };
          kO();
          const zO = new ResizeObserver(kO);
          return zO.observe(yO), zO.observe(EO), () => {
            zO.disconnect()
          }
        }), [nO, dO, BO, zO]);
        const QO = (0, kO.useRef)(null);
        return (0, kO.useLayoutEffect)((() => {
          if (null === EO) return;
          const OO = QO.current;
          if (QO.current = zO, !1 !== OO || !zO) return;
          const yO = dO.current,
            kO = BO.current,
            LO = HO.current,
            nO = null === LO || void 0 === LO ? void 0 : LO.querySelector(".AchievementCabinetBadge.Picked");
          if (yO && kO && LO && nO) {
            const OO = nO.getBoundingClientRect(),
              EO = LO.getBoundingClientRect().top - OO.top;
            EO > 0 && EO < aO(yO, kO) + OO.height && (LO.scrollTop -= EO)
          }
        }), [dO, BO, HO, zO, EO]), zO
      }({
        cabinet: pO,
        column: GO,
        showcase: ZO,
        shelves: cO
      }, TO && yO.showcase.length > 0), xO = (0, kO.useMemo)((() => (0, FO.i)(yO, mO)), [yO, mO]), {
        after: CO
      } = (0, HO.f)(cO, "y", `${sO}|${qO}|${xO.length>0}`), {
        saveShowcase: PO
      } = EO, rO = (0, fO.f)(), WO = (0, NO.c)(yO.showcase, PO && !rO ? OO => {
        PO(OO).catch((OO => {
          console.warn("Couldn't save the achievement showcase", OO)
        }))
      } : null, cO), AO = (0, kO.useMemo)((() => jO.map((OO => ({
        set: OO,
        badges: (0, QO.v)(yO, OO, mO),
        mastered: (0, lO.w)(yO, OO, mO).mastered,
        retiresAtMs: (0, FO.o)(OO)
      })))), [yO, jO, mO]), eO = (0, kO.useMemo)((() => [...AO, ...xO].flatMap((OO => OO.badges))), [AO, xO]), [SO] = (0, kO.useState)((() => null !== LO && (0, QO.g)(eO, LO) ? LO : null)), [MO, Oy] = (0, kO.useState)((() => {
        const OO = null === SO ? null : (0, QO.g)(eO, SO);
        return null === SO || null === OO || OO.face.key === SO ? null : {
          badgeKey: OO.key,
          tierKey: SO
        }
      })), [yy, Ey] = (0, kO.useState)(null !== SO), [ky, Ly] = (0, kO.useState)((() => ({
        withRecord: yO.hasRecord,
        key: null !== SO && void 0 !== SO ? SO : (0, QO.o)(yO, AO[0].badges)
      })));
      !ky.withRecord && yO.hasRecord && Ly({
        withRecord: !0,
        key: null !== SO && void 0 !== SO ? SO : (0, QO.o)(yO, AO[0].badges)
      }), (0, kO.useEffect)((() => {
        if (null === SO) return;
        const OO = requestAnimationFrame((() => {
          var OO;
          const yO = null === (OO = cO.current) || void 0 === OO ? void 0 : OO.querySelector(".AchievementCabinetBadge.Picked");
          null === yO || void 0 === yO || yO.scrollIntoView({
            block: window.matchMedia(IO).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(OO)
        }
      }), []);
      const zy = null !== DO && void 0 !== DO ? DO : ky.key,
        ny = null === zy ? null : (0, QO.g)(eO, zy),
        dy = (0, kO.useCallback)(((OO, yO) => {
          UO(OO), Oy(null), Ey(!0), null !== yO && window.matchMedia(IO).matches && requestAnimationFrame((() => {
            yO.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        By = (0, kO.useCallback)((OO => {
          var yO, EO, kO;
          const LO = AO.find((yO => yO.set.scope === OO)).badges,
            zO = null !== (yO = (0, QO.m)(LO)) && void 0 !== yO ? yO : null === (EO = LO[0]) || void 0 === EO ? void 0 : EO.key;
          zO && (UO(zO), Oy(null)), Ey(!1), null === (kO = RO.current.get(OO)) || void 0 === kO || kO.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), [AO]),
        Hy = (0, kO.useCallback)((() => {
          var OO;
          Ey(!1), null === (OO = KO.current) || void 0 === OO || OO.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), []),
        Qy = TO && (0, gO.jsxs)("div", {
          ...WO.row(),
          ref: ZO,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: nO.d
          }, ((OO, EO) => {
            const kO = EO < yO.showcase.length ? (0, lO.h)(yO, yO.showcase[EO]) : null,
              LO = WO.slot(EO, null !== kO),
              nO = {
                ...LO.props,
                className: zO()("AchievementCabinetShowcaseSlot", {
                  Dragged: LO.dragged,
                  DropTarget: LO.target,
                  DropOver: LO.over
                })
              };
            return kO ? (0, gO.jsx)("button", {
              ...nO,
              type: "button",
              onClick: OO => {
                dy(kO.key, qO ? null : OO.currentTarget)
              },
              children: (0, gO.jsx)(VO.d, {
                scope: kO.scope,
                id: kO.id,
                locked: !1
              })
            }, EO) : (0, gO.jsx)("span", {
              ...nO
            }, EO)
          })), (0, gO.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: hO("achievements:showcaseLabel")
          })]
        });
      return (0, gO.jsxs)("div", {
        ref: pO,
        className: zO()("AchievementCabinetView", {
          SheetOpen: yy && null !== ny
        }),
        children: [(0, gO.jsx)(uO, {
          snapshot: yO,
          sets: jO,
          onPick: By,
          onCreatorGames: Hy
        }), (0, gO.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, gO.jsxs)("div", {
            ...WO.off(),
            ref: GO,
            className: "AchievementCabinetShelvesColumn",
            children: [qO && Qy, (0, gO.jsxs)("div", {
              ref: cO,
              className: zO()("AchievementCabinetShelves", {
                MoreBelow: CO
              }),
              children: [!qO && Qy, AO.map((OO => {
                let {
                  set: kO,
                  badges: LO,
                  mastered: zO,
                  retiresAtMs: nO
                } = OO;
                const dO = (0, lO.q)(yO, kO.scope),
                  HO = null === nO || zO ? null : (0, FO.b)(nO, mO);
                return (0, gO.jsxs)("section", {
                  ref: OO => {
                    OO ? RO.current.set(kO.scope, OO) : RO.current.delete(kO.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, gO.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [zO && (0, gO.jsx)(BO.c, {
                      name: "crown"
                    }), (0, gO.jsx)("span", {
                      children: (0, tO.x)(hO, kO.scope)
                    }), dO > 0 && (0, gO.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === dO ? hO("achievements:secretsEarnedOne") : hO("achievements:secretsEarnedMany", {
                        count: dO.toLocaleString(bO.code)
                      })
                    }), HO && (0, gO.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, tO.p)(hO, bO.code, HO)
                    })]
                  }), (0, gO.jsx)(vO.b, {
                    level: 3,
                    surface: "panel",
                    className: "AchievementCabinetShelfItems",
                    children: LO.map((OO => {
                      const yO = (0, FO.f)(OO, mO);
                      return (0, gO.jsx)(wO, {
                        badge: OO,
                        rarities: EO.rarities,
                        picked: OO === ny,
                        onPick: dy,
                        dragProps: WO.shelfBadge(OO),
                        endsIn: null === yO || yO === nO ? null : (0, FO.b)(yO, mO)
                      }, OO.key)
                    }))
                  })]
                }, kO.scope)
              })), xO.length > 0 && (0, gO.jsx)(oO, {
                groups: xO,
                rarities: EO.rarities,
                picked: ny,
                onPick: dy,
                dragProps: WO.shelfBadge
              }), (0, gO.jsx)("div", {
                ref: KO,
                children: (0, gO.jsx)(iO.d, {
                  snapshot: yO
                })
              }), (0, gO.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), ny && (0, gO.jsx)(JO, {
            badge: ny,
            snapshot: yO,
            context: EO,
            shownKey: (null === MO || void 0 === MO ? void 0 : MO.badgeKey) === ny.key ? MO.tierKey : null,
            onShowTier: OO => {
              Oy({
                badgeKey: ny.key,
                tierKey: OO
              })
            },
            onClose: () => {
              Ey(!1)
            },
            nowMs: mO
          }, ny.key)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);