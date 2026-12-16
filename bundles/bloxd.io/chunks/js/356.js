export const id = 356;
export const ids = [356];
export const modules = {
  44475: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => wP
    });
    var Fw = Uw(76),
      Dw = Uw(97),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(4506),
      ow = Uw(41611),
      Lw = Uw(1527),
      Kw = Uw(4564),
      tw = Uw(38293),
      ew = Uw(7036),
      Qw = Uw(44478),
      hw = Uw(44480),
      Ew = Uw(1943),
      Zw = Uw(1825),
      gw = Uw(1853),
      Ww = Uw(44485),
      nw = Uw(44488),
      sw = Uw(44497),
      aw = Uw(38027),
      Aw = Uw(44508),
      lw = Uw(44516),
      dw = Uw(44524),
      Hw = Uw(44528),
      qw = Uw(41606),
      Mw = Uw(1597),
      mw = Uw(1428);

    function fw(ww) {
      let {
        badge: Pw,
        snapshot: Uw,
        context: Dw,
        shownKey: uw,
        onShowTier: pw,
        onClose: ow,
        nowMs: Kw
      } = ww;
      const {
        t: tw,
        selectedLanguage: Qw
      } = (0, Lw.F)(), Zw = (0, hw.C)(Pw, uw), lw = (0, hw.u)(Pw, Zw), dw = null === Zw.unlockedAt, fw = (0, qw.k)(tw, Zw), iw = dw ? Zw : Pw.next, kw = null === iw || null === iw.countsIn || iw.hidden ? null : (0, qw.j)(tw, iw.countsIn, iw.scope, iw.countsInMaxPerMinute), xw = Dw.rarities.get(Zw.key), Gw = dw || Zw.toClaim ? (0, qw.U)(tw, Qw.code, Zw.xp) : null, vw = (0, Aw.m)(tw, Qw.code, Zw, Kw), Cw = (0, Fw.useRef)(null), yw = (0, Fw.useRef)(null), {
        after: Rw
      } = (0, ew.g)(Cw, "y", Zw.key), Ow = (0, Fw.useRef)(!0);
      return (0, Fw.useEffect)((() => {
        var ww;
        null === uw || Ow.current || (null === (ww = yw.current) || void 0 === ww || ww.focus());
        Ow.current = !1
      }), [uw]), (0, mw.jsxs)(Mw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: Cw,
        className: jw()("AchievementCabinetDetail", (0, nw.d)(Zw.difficulty), {
          MoreBelow: Rw
        }),
        children: [(0, mw.jsx)(Ew.P, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: tw("notifications:close"),
          onClick: ow,
          children: (0, mw.jsx)(gw.b, {
            name: "xmark"
          })
        }), (0, mw.jsxs)("div", {
          ref: yw,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, mw.jsx)(aw.d, {
            className: "AchievementCabinetDetailIcon",
            scope: Zw.scope,
            id: Zw.id,
            locked: dw,
            hidden: Zw.hidden
          }), (0, mw.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, mw.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, qw.H)(tw, Zw)
            }), (0, mw.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, mw.jsx)("span", {
                children: (0, qw.y)(tw, Zw.scope)
              }), Zw.tier && (0, mw.jsx)("span", {
                children: (0, qw.C)(tw, Zw.tier)
              }), (0, mw.jsx)(nw.b, {
                difficulty: Zw.difficulty
              }), null !== Gw && (0, mw.jsx)("span", {
                children: Gw
              }), Zw.toClaim && (0, mw.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: tw("achievements:toClaimTag")
              }), null !== vw && (0, mw.jsx)("span", {
                children: vw
              })]
            })]
          })]
        }), (fw || null !== kw) && (0, mw.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [fw, null !== kw && (0, mw.jsx)(Yw, {
            text: kw
          })]
        }), (0, mw.jsx)(Bw, {
          view: Zw
        }), xw && (0, mw.jsx)(Hw.d, {
          rarity: xw
        }), null !== Zw.companion && (0, mw.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, mw.jsx)(gw.b, {
            name: "user-group"
          }), tw("achievements:earnedWith", {
            name: Zw.companion
          })]
        }), Dw.friends && (0, mw.jsx)(sw.b, {
          friends: Dw.friends,
          achievementKey: Zw.key,
          companion: Zw.companion
        }), (Dw.claims || Dw.saveShowcase) && (0, mw.jsxs)("div", {
          className: jw()("AchievementCabinetDetailActions", {
            Hidden: dw
          }),
          children: [Dw.claims && (0, mw.jsx)(Ww.e, {
            badge: Pw,
            claims: Dw.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Pw.face.unlockedAt && Dw.saveShowcase && (0, mw.jsx)(Sw, {
            badge: Pw,
            snapshot: Uw,
            save: Dw.saveShowcase
          })]
        }), lw.length > 0 && (0, mw.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: lw.map((ww => (0, mw.jsx)("li", {
            children: (0, mw.jsx)(zw, {
              view: ww,
              next: ww === Pw.next,
              onPick: () => {
                pw(ww.key)
              }
            })
          }, ww.key)))
        })]
      })
    }

    function Bw(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, Lw.F)();
      return null !== Pw.unlockedAt ? (0, mw.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Pw.undated ? Uw("achievements:earned") : Uw("achievements:unlockedOn", {
          date: (0, qw.e)(Fw.code, Pw.unlockedAt)
        })
      }) : Pw.hidden ? (0, mw.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Uw("achievements:secretProgress")
      }) : Pw.progress && (0, mw.jsx)(dw.d, {
        value: Pw.progress.value,
        target: Pw.progress.target
      })
    }

    function zw(ww) {
      let {
        view: Pw,
        next: Uw,
        onPick: Fw
      } = ww;
      const {
        t: Dw,
        selectedLanguage: uw
      } = (0, Lw.F)(), pw = null === Pw.unlockedAt, ow = pw ? (0, qw.U)(Dw, uw.code, Pw.xp) : Pw.undated ? Dw("achievements:earned") : (0, qw.e)(uw.code, Pw.unlockedAt);
      return (0, mw.jsxs)("button", {
        type: "button",
        className: jw()("AchievementCabinetTier", (0, nw.d)(Pw.difficulty), {
          Locked: pw,
          Next: Uw
        }),
        onClick: Fw,
        children: [(0, mw.jsx)(aw.d, {
          scope: Pw.scope,
          id: Pw.id,
          locked: pw,
          hidden: Pw.hidden,
          lockBadge: !1
        }), (0, mw.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, mw.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, mw.jsx)("span", {
              children: (0, qw.H)(Dw, Pw)
            }), (0, mw.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, mw.jsx)(nw.b, {
                difficulty: Pw.difficulty
              }), null !== ow && (0, mw.jsxs)("span", {
                children: [ow, Pw.toClaim && (0, mw.jsxs)(mw.Fragment, {
                  children: [" \xb7 ", (0, mw.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Dw("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, mw.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, qw.k)(Dw, Pw)
          }), Uw && (0, mw.jsx)(Bw, {
            view: Pw
          })]
        })]
      })
    }

    function Yw(ww) {
      let {
        text: Pw
      } = ww;
      return (0, mw.jsx)(Zw.f, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, mw.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Pw
        }),
        children: (0, mw.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Pw,
          children: (0, mw.jsx)(gw.b, {
            name: "circle-question"
          })
        })
      })
    }

    function Sw(ww) {
      let {
        badge: Pw,
        snapshot: Uw,
        save: Dw
      } = ww;
      const {
        t: uw
      } = (0, Lw.F)(), [jw, pw] = (0, Fw.useState)(!1), Kw = (0, lw.e)(), [tw, ew] = (0, Fw.useState)(null), Qw = ww => (0, hw.b)(Pw, ww), Ww = Uw.showcase.some(Qw), nw = !Ww && Uw.showcase.length >= ow.d;
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, mw.jsx)(Zw.f, {
          tooltipInner: uw("achievements:showcaseFull"),
          hideTooltip: !nw,
          children: (0, mw.jsxs)(Ew.W, {
            className: "AchievementCabinetDetailAction",
            active: Ww,
            disabled: nw || jw || Kw,
            onClick: () => {
              const ww = Pw.face.key;
              pw(!0), ew(null), Dw(Ww ? Uw.showcase.filter((ww => !Qw(ww))) : [...Uw.showcase, ww]).catch((Pw => {
                console.warn("Couldn't save the achievement showcase", Pw), ew(ww)
              })).finally((() => {
                pw(!1)
              }))
            },
            children: [(0, mw.jsx)(gw.b, {
              name: "star"
            }), uw(Ww ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), tw === Pw.face.key && (0, mw.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: uw("achievements:showcaseFailed")
        })]
      })
    }
    var iw = Uw(472);
    const kw = (0, Fw.memo)((function(ww) {
      let {
        badge: Pw,
        rarities: Uw,
        picked: Fw,
        onPick: Dw,
        dragProps: uw,
        endsIn: pw = null,
        caption: ow = null
      } = ww;
      const {
        t: Kw,
        selectedLanguage: tw
      } = (0, Lw.F)(), {
        face: ew
      } = Pw, Qw = Pw.tiers.length > 1, Ew = Uw.get(ew.key), Zw = (0, hw.j)(Pw), gw = null !== Zw, Ww = [(0, qw.H)(Kw, ew), ...Ew ? [(0, qw.u)(Kw, tw.code, Ew)] : [], ...gw ? [Kw("achievements:toClaimTag")] : [], ...pw ? [(0, qw.n)(Kw, tw.code, pw)] : [], ...null !== ow ? [ow] : []].join(" \xb7 ");
      return (0, mw.jsxs)("button", {
        ...uw,
        type: "button",
        className: jw()("AchievementCabinetBadge", {
          Picked: Fw,
          ToClaim: gw
        }),
        "aria-pressed": Fw,
        title: Ww,
        onClick: ww => {
          Dw(Pw.key, ww.currentTarget)
        },
        children: [(0, mw.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, mw.jsx)(aw.d, {
            scope: ew.scope,
            id: ew.id,
            locked: null === ew.unlockedAt,
            hidden: ew.hidden,
            lockBadge: !1
          }), Zw && (0, mw.jsx)("span", {
            className: jw()("AchievementCabinetBadgeClaim", {
              Here: Zw.here
            })
          }), pw && (0, mw.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, qw.G)(Kw, tw.code, pw)
          }), Qw && (0, mw.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Pw.tiers.map((ww => (0, mw.jsx)("span", {
              className: jw()("AchievementCabinetBadgeTier", {
                Earned: null !== ww.unlockedAt,
                ToClaim: ww.toClaim
              })
            }, ww.key)))
          })]
        }), null !== ow && (0, mw.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: ow
        })]
      })
    }), xw);

    function xw(ww, Pw) {
      let {
        endsIn: Uw = null,
        ...Fw
      } = ww, {
        endsIn: Dw = null,
        ...uw
      } = Pw;
      return (0, iw.rd)(Fw, uw) && (0, iw.rd)(Uw, Dw)
    }
    var Gw = Uw(44483);

    function vw(ww) {
      let {
        snapshot: Pw,
        set: Uw,
        badges: Fw,
        summary: Dw,
        retiresAtMs: uw,
        nowMs: pw,
        rarities: ow,
        picked: Kw,
        onPick: tw,
        dragProps: ew,
        sectionRef: Qw
      } = ww;
      const {
        t: hw,
        selectedLanguage: Ew
      } = (0, Lw.F)(), Zw = Ew.code, Ww = (0, Gw.o)(Pw, Uw.scope), nw = null === uw || Dw.mastered ? null : (0, Aw.d)(uw, pw), sw = hw("achievements:toClaim", {
        count: Dw.toClaim.toLocaleString(Zw)
      });
      return (0, mw.jsxs)("section", {
        ref: Qw,
        className: "AchievementCabinetShelf",
        children: [(0, mw.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [Dw.mastered && (0, mw.jsx)(gw.b, {
            name: "crown"
          }), (0, mw.jsx)("span", {
            children: (0, qw.y)(hw, Uw.scope)
          }), Ww > 0 && (0, mw.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === Ww ? hw("achievements:secretsEarnedOne") : hw("achievements:secretsEarnedMany", {
              count: Ww.toLocaleString(Zw)
            })
          }), nw && (0, mw.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, qw.n)(hw, Zw, nw)
          }), (0, mw.jsx)("span", {
            className: jw()("AchievementCabinetShelfCount", {
              Mastered: Dw.mastered
            }),
            children: hw("achievements:unlockedCount", {
              unlocked: Dw.unlocked,
              total: Dw.total
            })
          }), Dw.toClaim > 0 && (0, mw.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: sw,
            "aria-label": sw,
            children: Dw.toClaim.toLocaleString(Zw)
          })]
        }), (0, mw.jsx)(Mw.d, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: Fw.map((ww => {
            const Pw = (0, Aw.g)(ww, pw);
            return (0, mw.jsx)(kw, {
              badge: ww,
              rarities: ow,
              picked: ww === Kw,
              onPick: tw,
              dragProps: ew(ww),
              endsIn: null === Pw || Pw === uw ? null : (0, Aw.d)(Pw, pw)
            }, ww.key)
          }))
        })]
      })
    }

    function Cw(ww) {
      let {
        groups: Pw,
        rarities: Uw,
        picked: Fw,
        onPick: Dw,
        dragProps: uw
      } = ww;
      const {
        t: jw,
        selectedLanguage: pw
      } = (0, Lw.F)();
      return (0, mw.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, mw.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, mw.jsx)("span", {
            children: jw("achievements:limitedTime")
          })
        }), Pw.map((ww => {
          var Pw;
          let {
            set: ow,
            badges: Lw
          } = ww;
          return (0, mw.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [ow && (0, mw.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, qw.y)(jw, ow.scope)
            }), (0, mw.jsx)(Mw.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Lw.map((ww => {
                const Pw = (0, Aw.o)(ww.face.definition);
                return (0, mw.jsx)(kw, {
                  badge: ww,
                  rarities: Uw,
                  picked: ww === Fw,
                  onPick: Dw,
                  dragProps: uw(ww),
                  caption: null === Pw ? null : (0, qw.f)(pw.code, Pw)
                }, ww.key)
              }))
            })]
          }, null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.scope) && void 0 !== Pw ? Pw : "")
        }))]
      })
    }
    var yw = Uw(44530),
      Rw = Uw(38300);

    function Ow(ww) {
      let {
        tabs: Pw,
        onPick: Uw
      } = ww;
      const Dw = (0, Fw.useRef)(null),
        uw = Pw.map((ww => ww.value)).join(),
        {
          before: pw,
          after: ow
        } = (0, ew.g)(Dw, "x", uw),
        Lw = (ww, Pw) => {
          const Uw = Dw.current,
            Fw = ww * Uw.clientWidth * .75,
            uw = (0, ew.e)(Uw, "x", Uw.scrollLeft + Fw),
            jw = ww < 0 ? Uw.firstElementChild : Uw.lastElementChild;
          (ww < 0 ? !uw.before : !uw.after) && jw instanceof HTMLElement && document.activeElement === Pw && Pw.matches(":focus-visible") && jw.focus({
            preventScroll: !0
          }), Uw.scrollBy({
            left: Fw,
            behavior: "smooth"
          })
        };
      return (0, mw.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [pw && (0, mw.jsx)(Tw, {
          direction: -1,
          onClick: Lw
        }), (0, mw.jsx)("div", {
          ref: Dw,
          className: jw()("AchievementSetPicker", {
            FadeBefore: pw,
            FadeAfter: ow
          }),
          children: Pw.map((ww => (0, mw.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: Ew.fb,
            onClick: () => {
              Uw(ww.value)
            },
            children: [(0, mw.jsx)(Rw.c, {
              icon: ww.icon
            }), ww.label]
          }, ww.value)))
        }), ow && (0, mw.jsx)(Tw, {
          direction: 1,
          onClick: Lw
        })]
      })
    }

    function Tw(ww) {
      let {
        direction: Pw,
        onClick: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Lw.F)();
      return (0, mw.jsx)("button", {
        type: "button",
        className: jw()("AchievementSetPickerArrow", Pw < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Fw(Pw < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ww => {
          Uw(Pw, ww.currentTarget)
        },
        children: (0, mw.jsx)(gw.b, {
          name: Pw < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Jw = Uw(44542),
      Vw = Uw(44544);
    const rw = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      Iw = .6,
      Xw = 120,
      Nw = "creatorGames";

    function bw(ww, Pw) {
      return Pw.offsetHeight + (parseFloat(getComputedStyle(ww).rowGap) || 0)
    }

    function wP(ww) {
      let {
        snapshot: Pw,
        context: Uw,
        openOnKey: uw = null,
        tabsInMenuBar: Ew
      } = ww;
      const {
        t: Zw
      } = (0, Lw.F)(), [gw, Ww] = (0, Fw.useState)(null), nw = (0, Fw.useRef)(null), sw = (0, Fw.useRef)(null), dw = (0, Fw.useRef)(null), Hw = (0, Fw.useRef)(null), Mw = (0, Fw.useRef)(null), Bw = (0, Fw.useRef)(null), zw = (0, Aw.s)(Pw.shown.sets), Yw = (0, Fw.useMemo)((() => (0, hw.m)(Pw, zw)), [Pw, zw]), Sw = Yw.map((ww => ww.scope)).join(), iw = void 0 === Pw.otherPlayer || null !== Uw.saveShowcase, kw = function(ww, Pw) {
        const [Uw, Dw] = (0, Fw.useState)(null), uw = Pw && !1 !== Uw, {
          cabinet: jw,
          column: pw,
          showcase: ow,
          shelves: Lw
        } = ww;
        (0, Fw.useLayoutEffect)((() => {
          const ww = jw.current,
            Pw = pw.current,
            Uw = ow.current;
          if (null === ww || null === Pw || null === Uw) return;
          const Fw = () => {
            const Fw = window.matchMedia(rw).matches ? ww.clientHeight * Iw : 0;
            Dw(Pw.clientHeight - Fw - bw(Pw, Uw) >= Xw)
          };
          Fw();
          const uw = new ResizeObserver(Fw);
          return uw.observe(Pw), uw.observe(Uw), () => {
            uw.disconnect()
          }
        }), [jw, pw, ow, uw]);
        const Kw = (0, Fw.useRef)(null);
        return (0, Fw.useLayoutEffect)((() => {
          if (null === Uw) return;
          const ww = Kw.current;
          if (Kw.current = uw, !1 !== ww || !uw) return;
          const Pw = pw.current,
            Fw = ow.current,
            Dw = Lw.current,
            jw = null === Dw || void 0 === Dw ? void 0 : Dw.querySelector(".AchievementCabinetBadge.Picked");
          if (Pw && Fw && Dw && jw) {
            const ww = jw.getBoundingClientRect(),
              Uw = Dw.getBoundingClientRect().top - ww.top;
            Uw > 0 && Uw < bw(Pw, Fw) + ww.height && (Dw.scrollTop -= Uw)
          }
        }), [pw, ow, Lw, uw, Uw]), uw
      }({
        cabinet: Mw,
        column: dw,
        showcase: Hw,
        shelves: nw
      }, iw && Pw.showcase.length > 0), xw = (0, Fw.useMemo)((() => (0, Aw.k)(Pw, zw)), [Pw, zw]), {
        after: Rw
      } = (0, ew.g)(nw, "y", `${Sw}|${kw}|${xw.length>0}`), {
        saveShowcase: Tw
      } = Uw, wP = (0, lw.e)(), PP = (0, Vw.b)(Pw.showcase, Tw && !wP ? ww => {
        Tw(ww).catch((ww => {
          console.warn("Couldn't save the achievement showcase", ww)
        }))
      } : null, nw), UP = (0, Fw.useMemo)((() => Yw.map((ww => ({
        set: ww,
        badges: (0, hw.y)(Pw, ww, zw),
        summary: (0, Gw.t)(Pw, ww, zw),
        retiresAtMs: (0, Aw.q)(ww)
      })))), [Pw, Yw, zw]), FP = (0, Fw.useMemo)((() => [...UP, ...xw].flatMap((ww => ww.badges))), [UP, xw]), [DP] = (0, Fw.useState)((() => null !== uw && (0, hw.f)(FP, uw) ? uw : null)), [uP, jP] = (0, Fw.useState)((() => {
        const ww = null === DP ? null : (0, hw.f)(FP, DP);
        return null === DP || null === ww || ww.face.key === DP ? null : {
          badgeKey: ww.key,
          tierKey: DP
        }
      })), [pP, oP] = (0, Fw.useState)(null !== DP), [LP, KP] = (0, Fw.useState)((() => ({
        withRecord: Pw.hasRecord,
        key: null !== DP && void 0 !== DP ? DP : (0, hw.r)(Pw, UP[0].badges)
      })));
      !LP.withRecord && Pw.hasRecord && KP({
        withRecord: !0,
        key: null !== DP && void 0 !== DP ? DP : (0, hw.r)(Pw, UP[0].badges)
      }), (0, Fw.useEffect)((() => {
        if (null === DP) return;
        const ww = requestAnimationFrame((() => {
          var ww;
          const Pw = null === (ww = nw.current) || void 0 === ww ? void 0 : ww.querySelector(".AchievementCabinetBadge.Picked");
          null === Pw || void 0 === Pw || Pw.scrollIntoView({
            block: window.matchMedia(rw).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ww)
        }
      }), []);
      const tP = null !== gw && void 0 !== gw ? gw : LP.key,
        eP = null === tP ? null : (0, hw.f)(FP, tP),
        QP = (0, Fw.useCallback)(((ww, Pw) => {
          Ww(ww), jP(null), oP(!0), null !== Pw && window.matchMedia(rw).matches && requestAnimationFrame((() => {
            var ww;
            !0 === (null === (ww = (0, Kw.k)()) || void 0 === ww ? void 0 : ww.badgePickScrollsOnlyUnderSheet) ? function(ww, Pw) {
              const Uw = null === Pw || void 0 === Pw ? void 0 : Pw.querySelector(".AchievementCabinetDetail");
              if (!Pw || !Uw) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
              const Fw = Pw.getBoundingClientRect().bottom - Uw.offsetHeight,
                Dw = ww.getBoundingClientRect().bottom + 8 - Fw;
              var uw;
              Dw > 0 && (null === (uw = ww.closest(".AchievementCabinetShelves")) || void 0 === uw || uw.scrollBy({
                top: Dw,
                behavior: "smooth"
              }))
            }(Pw, Mw.current) : Pw.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        hP = UP.map((ww => {
          let {
            set: Pw,
            summary: Uw
          } = ww;
          return {
            value: Pw.scope,
            icon: Uw.mastered ? "crown" : Pw.scope === pw.cb ? "user" : "gamepad",
            label: (0, qw.y)(Zw, Pw.scope)
          }
        }));
      (0, Jw.g)(Pw).length > 0 && hP.push({
        value: Nw,
        icon: "hammer",
        label: Zw("achievements:creatorGames")
      });
      const EP = (0, Qw.c)({
          pages: hP.map((ww => ww.value)),
          bodyRef: nw,
          innerRef: sw,
          tabsRef: Bw,
          mountedCount: hP.length,
          lastMounted: null
        }),
        ZP = ww => {
          if (ww !== Nw) {
            var Pw, Uw;
            const Fw = UP.find((Pw => Pw.set.scope === ww)).badges,
              Dw = null !== (Pw = (0, hw.q)(Fw)) && void 0 !== Pw ? Pw : null === (Uw = Fw[0]) || void 0 === Uw ? void 0 : Uw.key;
            Dw && (Ww(Dw), jP(null))
          }(0, Dw.flushSync)((() => {
            oP(!1)
          })), EP.jumpTo(ww)
        },
        gP = iw && (0, mw.jsxs)("div", {
          ...PP.row(),
          ref: Hw,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: ow.d
          }, ((ww, Uw) => {
            const Fw = Uw < Pw.showcase.length ? (0, Gw.i)(Pw, Pw.showcase[Uw]) : null,
              Dw = PP.slot(Uw, null !== Fw),
              uw = {
                ...Dw.props,
                className: jw()("AchievementCabinetShowcaseSlot", {
                  Dragged: Dw.dragged,
                  DropTarget: Dw.target,
                  DropOver: Dw.over
                })
              };
            return Fw ? (0, mw.jsx)("button", {
              ...uw,
              type: "button",
              onClick: ww => {
                QP(Fw.key, kw ? null : ww.currentTarget)
              },
              children: (0, mw.jsx)(aw.d, {
                scope: Fw.scope,
                id: Fw.id,
                locked: !1
              })
            }, Uw) : (0, mw.jsx)("span", {
              ...uw
            }, Uw)
          })), (0, mw.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Zw("achievements:showcaseLabel")
          })]
        });
      return (0, mw.jsxs)("div", {
        ref: Mw,
        className: jw()("AchievementCabinetView", {
          SheetOpen: pP && null !== eP
        }),
        children: [!Ew && (0, mw.jsx)(Ow, {
          tabs: hP,
          onPick: ZP
        }), (0, mw.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, mw.jsxs)("div", {
            ...PP.off(),
            ref: dw,
            className: "AchievementCabinetShelvesColumn",
            children: [kw && gP, (0, mw.jsx)("div", {
              ...EP.scrollerProps,
              ref: nw,
              className: jw()("AchievementCabinetShelves", {
                MoreBelow: Rw
              }),
              children: (0, mw.jsxs)("div", {
                ref: sw,
                className: "AchievementCabinetShelvesInner",
                children: [Ew && (0, mw.jsx)(tw.e, {
                  tabs: hP,
                  value: EP.lit,
                  ariaLabel: Zw("achievements:tab"),
                  reselectable: !0,
                  onChange: ZP,
                  rowRef: Bw
                }), !kw && gP, UP.map((ww => {
                  let {
                    set: Fw,
                    badges: Dw,
                    summary: uw,
                    retiresAtMs: jw
                  } = ww;
                  return (0, mw.jsx)(vw, {
                    snapshot: Pw,
                    set: Fw,
                    badges: Dw,
                    summary: uw,
                    retiresAtMs: jw,
                    nowMs: zw,
                    rarities: Uw.rarities,
                    picked: eP,
                    onPick: QP,
                    dragProps: PP.shelfBadge,
                    sectionRef: EP.sectionRef(Fw.scope)
                  }, Fw.scope)
                })), xw.length > 0 && (0, mw.jsx)(Cw, {
                  groups: xw,
                  rarities: Uw.rarities,
                  picked: eP,
                  onPick: QP,
                  dragProps: PP.shelfBadge
                }), (0, mw.jsx)("div", {
                  ref: EP.sectionRef(Nw),
                  children: (0, mw.jsx)(yw.c, {
                    snapshot: Pw
                  })
                }), (0, mw.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), eP && (0, mw.jsx)(fw, {
            badge: eP,
            snapshot: Pw,
            context: Uw,
            shownKey: (null === uP || void 0 === uP ? void 0 : uP.badgeKey) === eP.key ? uP.tierKey : null,
            onShowTier: ww => {
              jP({
                badgeKey: eP.key,
                tierKey: ww
              })
            },
            onClose: () => {
              oP(!1)
            },
            nowMs: zw
          }, eP.key)]
        })]
      })
    }
  },
  44478: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(76);

    function Dw(ww) {
      let {
        pages: Pw,
        bodyRef: Uw,
        innerRef: Dw,
        tabsRef: uw,
        mountedCount: jw,
        lastMounted: pw,
        placeFocused: ow
      } = ww;
      const Lw = (0, Fw.useRef)(new Map),
        [Kw, tw] = (0, Fw.useState)(null),
        ew = (0, Fw.useRef)(Kw),
        Qw = (0, Fw.useRef)(0),
        [hw, Ew] = (0, Fw.useState)(Pw[0]),
        Zw = null !== Kw && void 0 !== Kw ? Kw : Pw.includes(hw) ? hw : Pw[0],
        gw = (0, Fw.useRef)(ow);
      gw.current = ow;
      const Ww = ww => {
          ew.current = ww, tw(ww)
        },
        nw = ww => {
          var Pw;
          const Fw = Uw.current,
            Dw = Lw.current.get(ww);
          void 0 !== Dw && (!0 !== (null === (Pw = gw.current) || void 0 === Pw ? void 0 : Pw.call(gw, Dw)) && (null === Dw.previousElementSibling ? Fw.scrollTop = 0 : Dw.scrollIntoView({
            block: "start"
          })), Qw.current = Fw.scrollTop)
        },
        sw = () => {
          null !== ew.current && nw(ew.current)
        },
        aw = () => {
          const ww = Uw.current,
            Fw = ww.getBoundingClientRect().top,
            Dw = Pw.map((ww => {
              var Pw, Uw;
              return (null !== (Pw = null === (Uw = Lw.current.get(ww)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().top) && void 0 !== Pw ? Pw : 1 / 0) - Fw
            })),
            uw = null === pw && ww.scrollTop + ww.clientHeight >= ww.scrollHeight - 1;
          Ew(Pw[function(ww, Pw) {
            if (Pw) return ww.length - 1;
            const Uw = ww.findLastIndex((ww => ww <= 1));
            return Math.max(0, Uw)
          }(Dw, uw)])
        },
        Aw = () => {
          null !== ew.current && (Ww(null), aw())
        };
      (0, Fw.useLayoutEffect)((() => {
        null === ew.current || Pw.includes(ew.current) || Aw()
      })), (0, Fw.useLayoutEffect)((() => {
        const ww = ew.current;
        null !== ww && (null === pw || Pw.indexOf(pw) < Pw.indexOf(ww)) && nw(ww)
      }), [jw]), (0, Fw.useEffect)((() => {
        const ww = new ResizeObserver(sw);
        return ww.observe(Uw.current), ww.observe(Dw.current), () => {
          ww.disconnect()
        }
      }), []);
      const lw = (0, Fw.useRef)(new Map);
      return {
        lit: Zw,
        held: Kw,
        jumpTo: ww => {
          Ww(ww), nw(ww)
        },
        placeHeld: sw,
        sectionRef: ww => {
          let Pw = lw.current.get(ww);
          return void 0 === Pw && (Pw = Pw => {
            Pw ? Lw.current.set(ww, Pw) : Lw.current.delete(ww)
          }, lw.current.set(ww, Pw)), Pw
        },
        scrollerProps: {
          onScroll: () => {
            null === ew.current ? aw() : Math.abs(Uw.current.scrollTop - Qw.current) > 1 && Aw()
          },
          onClick: ww => {
            var Pw;
            null !== (Pw = uw.current) && void 0 !== Pw && Pw.contains(ww.target) || Aw()
          },
          onFocus: ww => {
            var Pw;
            const Uw = null === ew.current ? null : Lw.current.get(ew.current);
            !Uw || Uw.contains(ww.target) || null !== (Pw = uw.current) && void 0 !== Pw && Pw.contains(ww.target) || Aw()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);