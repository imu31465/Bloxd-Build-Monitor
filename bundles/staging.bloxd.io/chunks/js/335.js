export const id = 335;
export const ids = [335];
export const modules = {
  43575: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => JY
    });
    var lY = bY(64),
      HY = bY(84),
      vY = bY(1391),
      qY = bY.n(vY),
      BY = bY(4343),
      VY = bY(41285),
      yY = bY(1517),
      pY = bY(38046),
      ZY = bY(6744),
      fY = bY(43577),
      CY = bY(43582),
      oY = bY(1900),
      FY = bY(1792),
      xY = bY(1813),
      KY = bY(43595),
      eY = bY(43601),
      DY = bY(43604),
      GY = bY(41260),
      AY = bY(43612),
      LY = bY(43619),
      mY = bY(43628),
      PY = bY(43634),
      rY = bY(41278),
      jY = bY(1587),
      cY = bY(1418);

    function hY(YY) {
      let {
        badge: QY,
        snapshot: bY,
        context: HY,
        shownKey: vY,
        onShowTier: BY,
        onClose: VY,
        nowMs: pY
      } = YY;
      const {
        t: fY,
        selectedLanguage: FY
      } = (0, yY.B)(), LY = (0, CY.x)(QY, vY), mY = (0, CY.u)(QY, LY), hY = null === LY.unlockedAt, iY = (0, rY.j)(fY, LY), uY = hY ? LY : QY.next, OY = null === uY || null === uY.countsIn || uY.hidden ? null : (0, rY.f)(fY, uY.countsIn, uY.scope, uY.countsInMaxPerMinute), WY = HY.rarities.get(LY.key), tY = hY || LY.toClaim ? (0, rY.R)(fY, FY.code, LY.xp) : null, EY = (0, AY.i)(fY, FY.code, LY, pY), UY = (0, lY.useRef)(null), NY = (0, lY.useRef)(null), {
        after: IY
      } = (0, ZY.f)(UY, "y", LY.key), sY = (0, lY.useRef)(!0);
      return (0, lY.useEffect)((() => {
        var YY;
        null === vY || sY.current || (null === (YY = NY.current) || void 0 === YY || YY.focus());
        sY.current = !1
      }), [vY]), (0, cY.jsxs)(jY.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: UY,
        className: qY()("AchievementCabinetDetail", (0, eY.d)(LY.difficulty), {
          MoreBelow: IY
        }),
        children: [(0, cY.jsx)(oY.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: fY("notifications:close"),
          onClick: VY,
          children: (0, cY.jsx)(xY.e, {
            name: "xmark"
          })
        }), (0, cY.jsxs)("div", {
          ref: NY,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, cY.jsx)(GY.b, {
            className: "AchievementCabinetDetailIcon",
            scope: LY.scope,
            id: LY.id,
            locked: hY,
            hidden: LY.hidden
          }), (0, cY.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, cY.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, rY.J)(fY, LY)
            }), (0, cY.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, cY.jsx)("span", {
                children: (0, rY.B)(fY, LY.scope)
              }), LY.tier && (0, cY.jsx)("span", {
                children: (0, rY.F)(fY, LY.tier)
              }), (0, cY.jsx)(eY.b, {
                difficulty: LY.difficulty
              }), null !== tY && (0, cY.jsx)("span", {
                children: tY
              }), LY.toClaim && (0, cY.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: fY("achievements:toClaimTag")
              }), null !== EY && (0, cY.jsx)("span", {
                children: EY
              })]
            })]
          })]
        }), (iY || null !== OY) && (0, cY.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [iY, null !== OY && (0, cY.jsx)(gY, {
            text: OY
          })]
        }), (0, cY.jsx)(wY, {
          view: LY
        }), WY && (0, cY.jsx)(PY.d, {
          rarity: WY
        }), null !== LY.companion && (0, cY.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, cY.jsx)(xY.e, {
            name: "user-group"
          }), fY("achievements:earnedWith", {
            name: LY.companion
          })]
        }), HY.friends && (0, cY.jsx)(DY.c, {
          friends: HY.friends,
          achievementKey: LY.key,
          companion: LY.companion
        }), (HY.claims || HY.saveShowcase) && (0, cY.jsxs)("div", {
          className: qY()("AchievementCabinetDetailActions", {
            Hidden: hY
          }),
          children: [HY.claims && (0, cY.jsx)(KY.g, {
            badge: QY,
            claims: HY.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== QY.face.unlockedAt && HY.saveShowcase && (0, cY.jsx)(zY, {
            badge: QY,
            snapshot: bY,
            save: HY.saveShowcase
          })]
        }), mY.length > 0 && (0, cY.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: mY.map((YY => (0, cY.jsx)("li", {
            children: (0, cY.jsx)(dY, {
              view: YY,
              next: YY === QY.next,
              onPick: () => {
                BY(YY.key)
              }
            })
          }, YY.key)))
        })]
      })
    }

    function wY(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, yY.B)();
      return null !== QY.unlockedAt ? (0, cY.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: QY.undated ? bY("achievements:earned") : bY("achievements:unlockedOn", {
          date: (0, rY.d)(lY.code, QY.unlockedAt)
        })
      }) : QY.hidden ? (0, cY.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: bY("achievements:secretProgress")
      }) : QY.progress && (0, cY.jsx)(mY.c, {
        value: QY.progress.value,
        target: QY.progress.target
      })
    }

    function dY(YY) {
      let {
        view: QY,
        next: bY,
        onPick: lY
      } = YY;
      const {
        t: HY,
        selectedLanguage: vY
      } = (0, yY.B)(), BY = null === QY.unlockedAt, VY = BY ? (0, rY.R)(HY, vY.code, QY.xp) : QY.undated ? HY("achievements:earned") : (0, rY.d)(vY.code, QY.unlockedAt);
      return (0, cY.jsxs)("button", {
        type: "button",
        className: qY()("AchievementCabinetTier", (0, eY.d)(QY.difficulty), {
          Locked: BY,
          Next: bY
        }),
        onClick: lY,
        children: [(0, cY.jsx)(GY.b, {
          scope: QY.scope,
          id: QY.id,
          locked: BY,
          hidden: QY.hidden,
          lockBadge: !1
        }), (0, cY.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, cY.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, cY.jsx)("span", {
              children: (0, rY.J)(HY, QY)
            }), (0, cY.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, cY.jsx)(eY.b, {
                difficulty: QY.difficulty
              }), null !== VY && (0, cY.jsxs)("span", {
                children: [VY, QY.toClaim && (0, cY.jsxs)(cY.Fragment, {
                  children: [" \xb7 ", (0, cY.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: HY("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, cY.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, rY.j)(HY, QY)
          }), bY && (0, cY.jsx)(wY, {
            view: QY
          })]
        })]
      })
    }

    function gY(YY) {
      let {
        text: QY
      } = YY;
      return (0, cY.jsx)(FY.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, cY.jsx)("div", {
          className: "CircleInfoTooltip",
          children: QY
        }),
        children: (0, cY.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": QY,
          children: (0, cY.jsx)(xY.e, {
            name: "circle-question"
          })
        })
      })
    }

    function zY(YY) {
      let {
        badge: QY,
        snapshot: bY,
        save: HY
      } = YY;
      const {
        t: vY
      } = (0, yY.B)(), [qY, BY] = (0, lY.useState)(!1), pY = (0, LY.i)(), [ZY, fY] = (0, lY.useState)(null), KY = YY => (0, CY.d)(QY, YY), eY = bY.showcase.some(KY), DY = !eY && bY.showcase.length >= VY.f;
      return (0, cY.jsxs)(cY.Fragment, {
        children: [(0, cY.jsx)(FY.g, {
          tooltipInner: vY("achievements:showcaseFull"),
          hideTooltip: !DY,
          children: (0, cY.jsxs)(oY.Y, {
            className: "AchievementCabinetDetailAction",
            active: eY,
            disabled: DY || qY || pY,
            onClick: () => {
              const YY = QY.face.key;
              BY(!0), fY(null), HY(eY ? bY.showcase.filter((YY => !KY(YY))) : [...bY.showcase, YY]).catch((QY => {
                console.warn("Couldn't save the achievement showcase", QY), fY(YY)
              })).finally((() => {
                BY(!1)
              }))
            },
            children: [(0, cY.jsx)(xY.e, {
              name: "star"
            }), vY(eY ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), ZY === QY.face.key && (0, cY.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: vY("achievements:showcaseFailed")
        })]
      })
    }
    var iY = bY(446);
    const uY = (0, lY.memo)((function(YY) {
      let {
        badge: QY,
        rarities: bY,
        picked: lY,
        onPick: HY,
        dragProps: vY,
        endsIn: BY = null,
        caption: VY = null
      } = YY;
      const {
        t: pY,
        selectedLanguage: ZY
      } = (0, yY.B)(), {
        face: fY
      } = QY, oY = QY.tiers.length > 1, FY = bY.get(fY.key), xY = (0, CY.l)(QY), KY = null !== xY, eY = [(0, rY.J)(pY, fY), ...FY ? [(0, rY.x)(pY, ZY.code, FY)] : [], ...KY ? [pY("achievements:toClaimTag")] : [], ...BY ? [(0, rY.r)(pY, ZY.code, BY)] : [], ...null !== VY ? [VY] : []].join(" \xb7 ");
      return (0, cY.jsxs)("button", {
        ...vY,
        type: "button",
        className: qY()("AchievementCabinetBadge", {
          Picked: lY,
          ToClaim: KY
        }),
        "aria-pressed": lY,
        title: eY,
        onClick: YY => {
          HY(QY.key, YY.currentTarget)
        },
        children: [(0, cY.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, cY.jsx)(GY.b, {
            scope: fY.scope,
            id: fY.id,
            locked: null === fY.unlockedAt,
            hidden: fY.hidden,
            lockBadge: !1
          }), xY && (0, cY.jsx)("span", {
            className: qY()("AchievementCabinetBadgeClaim", {
              Here: xY.here
            })
          }), BY && (0, cY.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, rY.H)(pY, ZY.code, BY)
          }), oY && (0, cY.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: QY.tiers.map((YY => (0, cY.jsx)("span", {
              className: qY()("AchievementCabinetBadgeTier", {
                Earned: null !== YY.unlockedAt,
                ToClaim: YY.toClaim
              })
            }, YY.key)))
          })]
        }), null !== VY && (0, cY.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: VY
        })]
      })
    }), OY);

    function OY(YY, QY) {
      let {
        endsIn: bY = null,
        ...lY
      } = YY, {
        endsIn: HY = null,
        ...vY
      } = QY;
      return (0, iY.Cd)(lY, vY) && (0, iY.Cd)(bY, HY)
    }
    var WY = bY(43587);

    function tY(YY) {
      let {
        snapshot: QY,
        set: bY,
        badges: lY,
        summary: HY,
        retiresAtMs: vY,
        nowMs: BY,
        rarities: VY,
        picked: pY,
        onPick: ZY,
        dragProps: fY,
        sectionRef: CY
      } = YY;
      const {
        t: oY,
        selectedLanguage: FY
      } = (0, yY.B)(), KY = FY.code, eY = (0, WY.u)(QY, bY.scope), DY = null === vY || HY.mastered ? null : (0, AY.d)(vY, BY), GY = oY("achievements:toClaim", {
        count: HY.toClaim.toLocaleString(KY)
      });
      return (0, cY.jsxs)("section", {
        ref: CY,
        className: "AchievementCabinetShelf",
        children: [(0, cY.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [HY.mastered && (0, cY.jsx)(xY.e, {
            name: "crown"
          }), (0, cY.jsx)("span", {
            children: (0, rY.B)(oY, bY.scope)
          }), eY > 0 && (0, cY.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === eY ? oY("achievements:secretsEarnedOne") : oY("achievements:secretsEarnedMany", {
              count: eY.toLocaleString(KY)
            })
          }), DY && (0, cY.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, rY.r)(oY, KY, DY)
          }), (0, cY.jsx)("span", {
            className: qY()("AchievementCabinetShelfCount", {
              Mastered: HY.mastered
            }),
            children: oY("achievements:unlockedCount", {
              unlocked: HY.unlocked,
              total: HY.total
            })
          }), HY.toClaim > 0 && (0, cY.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: GY,
            "aria-label": GY,
            children: HY.toClaim.toLocaleString(KY)
          })]
        }), (0, cY.jsx)(jY.c, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: lY.map((YY => {
            const QY = (0, AY.f)(YY, BY);
            return (0, cY.jsx)(uY, {
              badge: YY,
              rarities: VY,
              picked: YY === pY,
              onPick: ZY,
              dragProps: fY(YY),
              endsIn: null === QY || QY === vY ? null : (0, AY.d)(QY, BY)
            }, YY.key)
          }))
        })]
      })
    }

    function EY(YY) {
      let {
        groups: QY,
        rarities: bY,
        picked: lY,
        onPick: HY,
        dragProps: vY
      } = YY;
      const {
        t: qY,
        selectedLanguage: BY
      } = (0, yY.B)();
      return (0, cY.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, cY.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, cY.jsx)("span", {
            children: qY("achievements:limitedTime")
          })
        }), QY.map((YY => {
          var QY;
          let {
            set: VY,
            badges: yY
          } = YY;
          return (0, cY.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [VY && (0, cY.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, rY.B)(qY, VY.scope)
            }), (0, cY.jsx)(jY.c, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: yY.map((YY => {
                const QY = (0, AY.k)(YY.face.definition);
                return (0, cY.jsx)(uY, {
                  badge: YY,
                  rarities: bY,
                  picked: YY === lY,
                  onPick: HY,
                  dragProps: vY(YY),
                  caption: null === QY ? null : (0, rY.e)(BY.code, QY)
                }, YY.key)
              }))
            })]
          }, null !== (QY = null === VY || void 0 === VY ? void 0 : VY.scope) && void 0 !== QY ? QY : "")
        }))]
      })
    }
    var UY = bY(43638),
      NY = bY(38052);

    function IY(YY) {
      let {
        tabs: QY,
        onPick: bY
      } = YY;
      const HY = (0, lY.useRef)(null),
        vY = QY.map((YY => YY.value)).join(),
        {
          before: BY,
          after: VY
        } = (0, ZY.f)(HY, "x", vY),
        yY = (YY, QY) => {
          const bY = HY.current,
            lY = YY * bY.clientWidth * .75,
            vY = (0, ZY.d)(bY, "x", bY.scrollLeft + lY),
            qY = YY < 0 ? bY.firstElementChild : bY.lastElementChild;
          (YY < 0 ? !vY.before : !vY.after) && qY instanceof HTMLElement && document.activeElement === QY && QY.matches(":focus-visible") && qY.focus({
            preventScroll: !0
          }), bY.scrollBy({
            left: lY,
            behavior: "smooth"
          })
        };
      return (0, cY.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [BY && (0, cY.jsx)(sY, {
          direction: -1,
          onClick: yY
        }), (0, cY.jsx)("div", {
          ref: HY,
          className: qY()("AchievementSetPicker", {
            FadeBefore: BY,
            FadeAfter: VY
          }),
          children: QY.map((YY => (0, cY.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: oY.db,
            onClick: () => {
              bY(YY.value)
            },
            children: [(0, cY.jsx)(NY.c, {
              icon: YY.icon
            }), YY.label]
          }, YY.value)))
        }), VY && (0, cY.jsx)(sY, {
          direction: 1,
          onClick: yY
        })]
      })
    }

    function sY(YY) {
      let {
        direction: QY,
        onClick: bY
      } = YY;
      const {
        t: lY
      } = (0, yY.B)();
      return (0, cY.jsx)("button", {
        type: "button",
        className: qY()("AchievementSetPickerArrow", QY < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": lY(QY < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: YY => {
          bY(QY, YY.currentTarget)
        },
        children: (0, cY.jsx)(xY.e, {
          name: QY < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var nY = bY(43654),
      MY = bY(43662);
    const aY = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      XY = .6,
      TY = 120,
      RY = "creatorGames";

    function SY(YY, QY) {
      return QY.offsetHeight + (parseFloat(getComputedStyle(YY).rowGap) || 0)
    }

    function JY(YY) {
      let {
        snapshot: QY,
        context: bY,
        openOnKey: vY = null,
        tabsInMenuBar: oY
      } = YY;
      const {
        t: FY
      } = (0, yY.B)(), [xY, KY] = (0, lY.useState)(null), eY = (0, lY.useRef)(null), DY = (0, lY.useRef)(null), mY = (0, lY.useRef)(null), PY = (0, lY.useRef)(null), jY = (0, lY.useRef)(null), wY = (0, lY.useRef)(null), dY = (0, AY.n)(QY.shown.sets), gY = (0, lY.useMemo)((() => (0, CY.m)(QY, dY)), [QY, dY]), zY = gY.map((YY => YY.scope)).join(), iY = void 0 === QY.otherPlayer || null !== bY.saveShowcase, uY = function(YY, QY) {
        const [bY, HY] = (0, lY.useState)(null), vY = QY && !1 !== bY, {
          cabinet: qY,
          column: BY,
          showcase: VY,
          shelves: yY
        } = YY;
        (0, lY.useLayoutEffect)((() => {
          const YY = qY.current,
            QY = BY.current,
            bY = VY.current;
          if (null === YY || null === QY || null === bY) return;
          const lY = () => {
            const lY = window.matchMedia(aY).matches ? YY.clientHeight * XY : 0;
            HY(QY.clientHeight - lY - SY(QY, bY) >= TY)
          };
          lY();
          const vY = new ResizeObserver(lY);
          return vY.observe(QY), vY.observe(bY), () => {
            vY.disconnect()
          }
        }), [qY, BY, VY, vY]);
        const pY = (0, lY.useRef)(null);
        return (0, lY.useLayoutEffect)((() => {
          if (null === bY) return;
          const YY = pY.current;
          if (pY.current = vY, !1 !== YY || !vY) return;
          const QY = BY.current,
            lY = VY.current,
            HY = yY.current,
            qY = null === HY || void 0 === HY ? void 0 : HY.querySelector(".AchievementCabinetBadge.Picked");
          if (QY && lY && HY && qY) {
            const YY = qY.getBoundingClientRect(),
              bY = HY.getBoundingClientRect().top - YY.top;
            bY > 0 && bY < SY(QY, lY) + YY.height && (HY.scrollTop -= bY)
          }
        }), [BY, VY, yY, vY, bY]), vY
      }({
        cabinet: jY,
        column: mY,
        showcase: PY,
        shelves: eY
      }, iY && QY.showcase.length > 0), OY = (0, lY.useMemo)((() => (0, AY.h)(QY, dY)), [QY, dY]), {
        after: NY
      } = (0, ZY.f)(eY, "y", `${zY}|${uY}|${OY.length>0}`), {
        saveShowcase: sY
      } = bY, JY = (0, LY.i)(), kY = (0, MY.b)(QY.showcase, sY && !JY ? YY => {
        sY(YY).catch((YY => {
          console.warn("Couldn't save the achievement showcase", YY)
        }))
      } : null, eY), YQ = (0, lY.useMemo)((() => gY.map((YY => ({
        set: YY,
        badges: (0, CY.w)(QY, YY, dY),
        summary: (0, WY.y)(QY, YY, dY),
        retiresAtMs: (0, AY.l)(YY)
      })))), [QY, gY, dY]), QQ = (0, lY.useMemo)((() => [...YQ, ...OY].flatMap((YY => YY.badges))), [YQ, OY]), [bQ] = (0, lY.useState)((() => null !== vY && (0, CY.h)(QQ, vY) ? vY : null)), [lQ, HQ] = (0, lY.useState)((() => {
        const YY = null === bQ ? null : (0, CY.h)(QQ, bQ);
        return null === bQ || null === YY || YY.face.key === bQ ? null : {
          badgeKey: YY.key,
          tierKey: bQ
        }
      })), [vQ, qQ] = (0, lY.useState)(null !== bQ), [BQ, VQ] = (0, lY.useState)((() => ({
        withRecord: QY.hasRecord,
        key: null !== bQ && void 0 !== bQ ? bQ : (0, CY.r)(QY, YQ[0].badges)
      })));
      !BQ.withRecord && QY.hasRecord && VQ({
        withRecord: !0,
        key: null !== bQ && void 0 !== bQ ? bQ : (0, CY.r)(QY, YQ[0].badges)
      }), (0, lY.useEffect)((() => {
        if (null === bQ) return;
        const YY = requestAnimationFrame((() => {
          var YY;
          const QY = null === (YY = eY.current) || void 0 === YY ? void 0 : YY.querySelector(".AchievementCabinetBadge.Picked");
          null === QY || void 0 === QY || QY.scrollIntoView({
            block: window.matchMedia(aY).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(YY)
        }
      }), []);
      const yQ = null !== xY && void 0 !== xY ? xY : BQ.key,
        pQ = null === yQ ? null : (0, CY.h)(QQ, yQ),
        ZQ = (0, lY.useCallback)(((YY, QY) => {
          KY(YY), HQ(null), qQ(!0), null !== QY && window.matchMedia(aY).matches && requestAnimationFrame((() => {
            QY.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        fQ = YQ.map((YY => {
          let {
            set: QY,
            summary: bY
          } = YY;
          return {
            value: QY.scope,
            icon: bY.mastered ? "crown" : QY.scope === BY.bb ? "user" : "gamepad",
            label: (0, rY.B)(FY, QY.scope)
          }
        }));
      (0, nY.f)(QY).length > 0 && fQ.push({
        value: RY,
        icon: "hammer",
        label: FY("achievements:creatorGames")
      });
      const CQ = (0, fY.e)({
          pages: fQ.map((YY => YY.value)),
          bodyRef: eY,
          innerRef: DY,
          tabsRef: wY,
          mountedCount: fQ.length,
          lastMounted: null
        }),
        oQ = YY => {
          if (YY !== RY) {
            var QY, bY;
            const lY = YQ.find((QY => QY.set.scope === YY)).badges,
              HY = null !== (QY = (0, CY.o)(lY)) && void 0 !== QY ? QY : null === (bY = lY[0]) || void 0 === bY ? void 0 : bY.key;
            HY && (KY(HY), HQ(null))
          }(0, HY.flushSync)((() => {
            qQ(!1)
          })), CQ.jumpTo(YY)
        },
        FQ = iY && (0, cY.jsxs)("div", {
          ...kY.row(),
          ref: PY,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: VY.f
          }, ((YY, bY) => {
            const lY = bY < QY.showcase.length ? (0, WY.j)(QY, QY.showcase[bY]) : null,
              HY = kY.slot(bY, null !== lY),
              vY = {
                ...HY.props,
                className: qY()("AchievementCabinetShowcaseSlot", {
                  Dragged: HY.dragged,
                  DropTarget: HY.target,
                  DropOver: HY.over
                })
              };
            return lY ? (0, cY.jsx)("button", {
              ...vY,
              type: "button",
              onClick: YY => {
                ZQ(lY.key, uY ? null : YY.currentTarget)
              },
              children: (0, cY.jsx)(GY.b, {
                scope: lY.scope,
                id: lY.id,
                locked: !1
              })
            }, bY) : (0, cY.jsx)("span", {
              ...vY
            }, bY)
          })), (0, cY.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: FY("achievements:showcaseLabel")
          })]
        });
      return (0, cY.jsxs)("div", {
        ref: jY,
        className: qY()("AchievementCabinetView", {
          SheetOpen: vQ && null !== pQ
        }),
        children: [!oY && (0, cY.jsx)(IY, {
          tabs: fQ,
          onPick: oQ
        }), (0, cY.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, cY.jsxs)("div", {
            ...kY.off(),
            ref: mY,
            className: "AchievementCabinetShelvesColumn",
            children: [uY && FQ, (0, cY.jsx)("div", {
              ...CQ.scrollerProps,
              ref: eY,
              className: qY()("AchievementCabinetShelves", {
                MoreBelow: NY
              }),
              children: (0, cY.jsxs)("div", {
                ref: DY,
                className: "AchievementCabinetShelvesInner",
                children: [oY && (0, cY.jsx)(pY.c, {
                  tabs: fQ,
                  value: CQ.lit,
                  ariaLabel: FY("achievements:tab"),
                  reselectable: !0,
                  onChange: oQ,
                  rowRef: wY
                }), !uY && FQ, YQ.map((YY => {
                  let {
                    set: lY,
                    badges: HY,
                    summary: vY,
                    retiresAtMs: qY
                  } = YY;
                  return (0, cY.jsx)(tY, {
                    snapshot: QY,
                    set: lY,
                    badges: HY,
                    summary: vY,
                    retiresAtMs: qY,
                    nowMs: dY,
                    rarities: bY.rarities,
                    picked: pQ,
                    onPick: ZQ,
                    dragProps: kY.shelfBadge,
                    sectionRef: CQ.sectionRef(lY.scope)
                  }, lY.scope)
                })), OY.length > 0 && (0, cY.jsx)(EY, {
                  groups: OY,
                  rarities: bY.rarities,
                  picked: pQ,
                  onPick: ZQ,
                  dragProps: kY.shelfBadge
                }), (0, cY.jsx)("div", {
                  ref: CQ.sectionRef(RY),
                  children: (0, cY.jsx)(UY.e, {
                    snapshot: QY
                  })
                }), (0, cY.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), pQ && (0, cY.jsx)(hY, {
            badge: pQ,
            snapshot: QY,
            context: bY,
            shownKey: (null === lQ || void 0 === lQ ? void 0 : lQ.badgeKey) === pQ.key ? lQ.tierKey : null,
            onShowTier: YY => {
              HQ({
                badgeKey: pQ.key,
                tierKey: YY
              })
            },
            onClose: () => {
              qQ(!1)
            },
            nowMs: dY
          }, pQ.key)]
        })]
      })
    }
  },
  43577: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    var lY = bY(64);

    function HY(YY) {
      let {
        pages: QY,
        bodyRef: bY,
        innerRef: HY,
        tabsRef: vY,
        mountedCount: qY,
        lastMounted: BY,
        placeFocused: VY
      } = YY;
      const yY = (0, lY.useRef)(new Map),
        [pY, ZY] = (0, lY.useState)(null),
        fY = (0, lY.useRef)(pY),
        CY = (0, lY.useRef)(0),
        [oY, FY] = (0, lY.useState)(QY[0]),
        xY = null !== pY && void 0 !== pY ? pY : QY.includes(oY) ? oY : QY[0],
        KY = (0, lY.useRef)(VY);
      KY.current = VY;
      const eY = YY => {
          fY.current = YY, ZY(YY)
        },
        DY = YY => {
          var QY;
          const lY = bY.current,
            HY = yY.current.get(YY);
          void 0 !== HY && (!0 !== (null === (QY = KY.current) || void 0 === QY ? void 0 : QY.call(KY, HY)) && (null === HY.previousElementSibling ? lY.scrollTop = 0 : HY.scrollIntoView({
            block: "start"
          })), CY.current = lY.scrollTop)
        },
        GY = () => {
          null !== fY.current && DY(fY.current)
        },
        AY = () => {
          const YY = bY.current,
            lY = YY.getBoundingClientRect().top,
            HY = QY.map((YY => {
              var QY, bY;
              return (null !== (QY = null === (bY = yY.current.get(YY)) || void 0 === bY ? void 0 : bY.getBoundingClientRect().top) && void 0 !== QY ? QY : 1 / 0) - lY
            })),
            vY = null === BY && YY.scrollTop + YY.clientHeight >= YY.scrollHeight - 1;
          FY(QY[function(YY, QY) {
            if (QY) return YY.length - 1;
            const bY = YY.findLastIndex((YY => YY <= 1));
            return Math.max(0, bY)
          }(HY, vY)])
        },
        LY = () => {
          null !== fY.current && (eY(null), AY())
        };
      (0, lY.useLayoutEffect)((() => {
        null === fY.current || QY.includes(fY.current) || LY()
      })), (0, lY.useLayoutEffect)((() => {
        const YY = fY.current;
        null !== YY && (null === BY || QY.indexOf(BY) < QY.indexOf(YY)) && DY(YY)
      }), [qY]), (0, lY.useEffect)((() => {
        const YY = new ResizeObserver(GY);
        return YY.observe(bY.current), YY.observe(HY.current), () => {
          YY.disconnect()
        }
      }), []);
      const mY = (0, lY.useRef)(new Map);
      return {
        lit: xY,
        held: pY,
        jumpTo: YY => {
          eY(YY), DY(YY)
        },
        placeHeld: GY,
        sectionRef: YY => {
          let QY = mY.current.get(YY);
          return void 0 === QY && (QY = QY => {
            QY ? yY.current.set(YY, QY) : yY.current.delete(YY)
          }, mY.current.set(YY, QY)), QY
        },
        scrollerProps: {
          onScroll: () => {
            null === fY.current ? AY() : Math.abs(bY.current.scrollTop - CY.current) > 1 && LY()
          },
          onClick: YY => {
            var QY;
            null !== (QY = vY.current) && void 0 !== QY && QY.contains(YY.target) || LY()
          },
          onFocus: YY => {
            var QY;
            const bY = null === fY.current ? null : yY.current.get(fY.current);
            !bY || bY.contains(YY.target) || null !== (QY = vY.current) && void 0 !== QY && QY.contains(YY.target) || LY()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);