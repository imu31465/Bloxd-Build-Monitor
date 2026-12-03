export const id = 338;
export const ids = [338];
export const modules = {
  44556: (II, RI, sI) => {
    sI.d(RI, {
      c: () => XR
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(39382),
      gI = sI(1468),
      MI = sI(1747),
      OI = sI(6069),
      lI = sI(44564),
      AI = sI(39358),
      cI = sI(39373),
      zI = sI(1575);

    function JI(II) {
      let {
        badge: RI,
        rarities: sI,
        picked: WI,
        onPick: QI,
        dragProps: eI
      } = II;
      const {
        t: MI,
        selectedLanguage: OI
      } = (0, gI.H)(), {
        face: JI
      } = RI, qI = RI.tiers.length > 1, XI = sI.get(JI.key), wI = (0, lI.i)(RI), EI = null !== wI, kI = [(0, cI.B)(MI, JI), ...XI ? [(0, cI.p)(MI, OI.code, XI)] : [], ...EI ? [MI("achievements:toClaimTag")] : []].join(" \xb7 ");
      return (0, zI.jsxs)("button", {
        ...eI,
        type: "button",
        className: TI()("AchievementCabinetBadge", {
          Picked: WI,
          ToClaim: EI
        }),
        "aria-pressed": WI,
        title: kI,
        onClick: II => {
          QI(II.currentTarget)
        },
        children: [(0, zI.jsx)(AI.c, {
          scope: JI.scope,
          id: JI.id,
          locked: null === JI.unlockedAt,
          hidden: JI.hidden,
          lockBadge: !1
        }), wI && (0, zI.jsx)("span", {
          className: TI()("AchievementCabinetBadgeClaim", {
            Here: wI.here
          })
        }), qI && (0, zI.jsx)("span", {
          className: "AchievementCabinetBadgeTiers",
          children: RI.tiers.map((II => (0, zI.jsx)("span", {
            className: TI()("AchievementCabinetBadgeTier", {
              Earned: null !== II.unlockedAt,
              ToClaim: II.toClaim
            })
          }, II.key)))
        })]
      })
    }
    var qI = sI(1829),
      XI = sI(1714),
      wI = sI(44571),
      EI = sI(44573),
      kI = sI(724),
      bI = sI(252);
    const xI = 5;
    var SI = sI(4316),
      HI = sI(4164);

    function pI(II) {
      let {
        friends: RI,
        achievementKey: sI,
        companion: WI
      } = II;
      const {
        t: QI,
        selectedLanguage: TI
      } = (0, gI.H)(), eI = function(II, RI, sI) {
        const WI = (0, bI.c)(II.achHeld, RI);
        if (!WI) return null;
        const QI = WI.achNamed.map((RI => II.achFriends[RI]));
        null !== WI.achWith && (QI.push(II.achFriends[WI.achWith]), QI.sort(((II, RI) => II.achName.localeCompare(RI.achName))));
        const TI = II => null !== sI && II.achName.toLowerCase() === sI.toLowerCase(),
          eI = QI.some(TI),
          gI = eI ? WI.achCount - 1 : WI.achCount;
        return 0 === gI ? null : {
          count: gI,
          named: QI.filter((II => !TI(II))).slice(0, xI),
          others: eI
        }
      }(RI, sI, WI);
      if (!eI) return null;
      const OI = eI.count - eI.named.length;
      return (0, zI.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, zI.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, zI.jsx)(MI.b, {
            name: "user-group"
          }), vI(QI, eI.count.toLocaleString(TI.code), 1 === eI.count, eI.others)]
        }), eI.named.length > 0 && (0, zI.jsxs)("span", {
          className: "AchievementFriendsLineNames",
          children: [eI.named.map((II => (0, zI.jsx)(KI, {
            friend: II
          }, II.achName))), OI > 0 && (0, zI.jsx)("span", {
            children: QI("achievements:friendsMore", {
              count: OI.toLocaleString(TI.code)
            })
          })]
        })]
      })
    }

    function vI(II, RI, sI, WI) {
      return WI ? sI ? II("achievements:otherFriendsHaveOne") : II("achievements:otherFriendsHaveMany", {
        count: RI
      }) : sI ? II("achievements:friendsHaveOne") : II("achievements:friendsHaveMany", {
        count: RI
      })
    }

    function KI(II) {
      let {
        friend: RI
      } = II;
      const sI = (0, WI.useRef)(null);
      return (0, WI.useEffect)((() => () => {
        HI.c.release(sI)
      }), []), (0, zI.jsx)("button", {
        ref: sI,
        type: "button",
        className: "AchievementFriendName",
        [HI.f]: !0,
        onClick: () => {
          const II = (0, SI.e)(RI.achName);
          HI.c.toggle(sI, {
            playerSocialPreview: null !== II && void 0 !== II ? II : rI(RI),
            isFriend: !0,
            showLocation: void 0 !== II,
            anchor: sI.current
          })
        },
        children: RI.achName
      })
    }

    function rI(II) {
      return {
        isError: !1,
        name: II.achName,
        urlId: II.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: kI.c,
        location: {
          status: "offline"
        }
      }
    }
    var dI = sI(44579),
      jI = sI(44587),
      nI = sI(44596),
      ZI = sI(44605);

    function LI(II) {
      let {
        badge: RI,
        snapshot: sI,
        context: QI,
        shownKey: eI,
        onShowTier: JI,
        onClose: XI
      } = II;
      const {
        t: kI,
        selectedLanguage: bI
      } = (0, gI.H)(), xI = (0, lI.w)(RI, eI), SI = (0, lI.r)(RI, xI), HI = null === xI.unlockedAt, vI = (0, cI.e)(kI, xI), KI = QI.rarities.get(xI.key), rI = HI || xI.toClaim ? (0, cI.K)(kI, bI.code, xI.xp) : null, dI = (0, WI.useRef)(null), jI = (0, WI.useRef)(null), {
        after: LI
      } = (0, OI.f)(dI, "y", xI.key);
      return (0, WI.useEffect)((() => {
        var II;
        null !== eI && (null === (II = jI.current) || void 0 === II || II.focus())
      }), [eI]), (0, zI.jsxs)("div", {
        ref: dI,
        className: TI()("AchievementCabinetDetail", (0, EI.g)(xI.difficulty), {
          MoreBelow: LI
        }),
        children: [(0, zI.jsx)(qI.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: kI("notifications:close"),
          onClick: XI,
          children: (0, zI.jsx)(MI.b, {
            name: "xmark"
          })
        }), (0, zI.jsxs)("div", {
          ref: jI,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, zI.jsx)(AI.c, {
            className: "AchievementCabinetDetailIcon",
            scope: xI.scope,
            id: xI.id,
            locked: HI,
            hidden: xI.hidden
          }), (0, zI.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, zI.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, cI.B)(kI, xI)
            }), (0, zI.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, zI.jsx)("span", {
                children: (0, cI.t)(kI, xI.scope)
              }), xI.tier && (0, zI.jsx)("span", {
                children: (0, cI.x)(kI, xI.tier)
              }), (0, zI.jsx)(EI.d, {
                difficulty: xI.difficulty
              }), null !== rI && (0, zI.jsx)("span", {
                children: rI
              }), xI.toClaim && (0, zI.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: kI("achievements:toClaimTag")
              })]
            })]
          })]
        }), vI && (0, zI.jsx)("p", {
          className: "AchievementCabinetDetailDescription",
          children: vI
        }), (0, zI.jsx)(ZI.e, {
          view: xI,
          className: "AchievementCabinetDetailNote"
        }), (0, zI.jsx)(CI, {
          view: xI
        }), KI && (0, zI.jsx)(nI.b, {
          rarity: KI
        }), null !== xI.companion && (0, zI.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, zI.jsx)(MI.b, {
            name: "user-group"
          }), kI("achievements:earnedWith", {
            name: xI.companion
          })]
        }), QI.friends && (0, zI.jsx)(pI, {
          friends: QI.friends,
          achievementKey: xI.key,
          companion: xI.companion
        }), (QI.claims || QI.saveShowcase) && (0, zI.jsxs)("div", {
          className: TI()("AchievementCabinetDetailActions", {
            Hidden: HI
          }),
          children: [QI.claims && (0, zI.jsx)(wI.h, {
            badge: RI,
            claims: QI.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== RI.face.unlockedAt && QI.saveShowcase && (0, zI.jsx)(iI, {
            badge: RI,
            snapshot: sI,
            save: QI.saveShowcase
          })]
        }), SI.length > 0 && (0, zI.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: SI.map((II => (0, zI.jsx)("li", {
            children: (0, zI.jsx)(FI, {
              view: II,
              next: II === RI.next,
              onPick: () => {
                JI(II.key)
              }
            })
          }, II.key)))
        })]
      })
    }

    function CI(II) {
      let {
        view: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, gI.H)();
      return null !== RI.unlockedAt ? (0, zI.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: RI.undated ? sI("achievements:earned") : sI("achievements:unlockedOn", {
          date: (0, cI.b)(WI.code, RI.unlockedAt)
        })
      }) : RI.hidden ? (0, zI.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: sI("achievements:secretProgress")
      }) : RI.progress && (0, zI.jsx)(jI.e, {
        value: RI.progress.value,
        target: RI.progress.target
      })
    }

    function FI(II) {
      let {
        view: RI,
        next: sI,
        onPick: WI
      } = II;
      const {
        t: QI,
        selectedLanguage: eI
      } = (0, gI.H)(), MI = null === RI.unlockedAt, OI = MI ? (0, cI.K)(QI, eI.code, RI.xp) : RI.undated ? QI("achievements:earned") : (0, cI.b)(eI.code, RI.unlockedAt);
      return (0, zI.jsxs)("button", {
        type: "button",
        className: TI()("AchievementCabinetTier", (0, EI.g)(RI.difficulty), {
          Locked: MI,
          Next: sI
        }),
        onClick: WI,
        children: [(0, zI.jsx)(AI.c, {
          scope: RI.scope,
          id: RI.id,
          locked: MI,
          hidden: RI.hidden,
          lockBadge: !1
        }), (0, zI.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, zI.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, zI.jsx)("span", {
              children: (0, cI.B)(QI, RI)
            }), (0, zI.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, zI.jsx)(EI.d, {
                difficulty: RI.difficulty
              }), null !== OI && (0, zI.jsxs)("span", {
                children: [OI, RI.toClaim && (0, zI.jsxs)(zI.Fragment, {
                  children: [" \xb7 ", (0, zI.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: QI("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, zI.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, cI.e)(QI, RI)
          }), sI && (0, zI.jsxs)(zI.Fragment, {
            children: [(0, zI.jsx)(ZI.e, {
              view: RI
            }), (0, zI.jsx)(CI, {
              view: RI
            })]
          })]
        })]
      })
    }

    function iI(II) {
      let {
        badge: RI,
        snapshot: sI,
        save: QI
      } = II;
      const {
        t: TI
      } = (0, gI.H)(), [OI, AI] = (0, WI.useState)(!1), cI = (0, dI.e)(), [JI, wI] = (0, WI.useState)(null), EI = II => (0, lI.c)(RI, II), kI = sI.showcase.some(EI), bI = !kI && sI.showcase.length >= eI.e;
      return (0, zI.jsxs)(zI.Fragment, {
        children: [(0, zI.jsx)(XI.g, {
          tooltipInner: TI("achievements:showcaseFull"),
          hideTooltip: !bI,
          children: (0, zI.jsxs)(qI.V, {
            className: "AchievementCabinetDetailAction",
            active: kI,
            disabled: bI || OI || cI,
            onClick: () => {
              const II = RI.face.key;
              AI(!0), wI(null), QI(kI ? sI.showcase.filter((II => !EI(II))) : [...sI.showcase, II]).catch((RI => {
                console.warn("Couldn't save the achievement showcase", RI), wI(II)
              })).finally((() => {
                AI(!1)
              }))
            },
            children: [(0, zI.jsx)(MI.b, {
              name: "star"
            }), TI(kI ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), JI === RI.face.key && (0, zI.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: TI("achievements:showcaseFailed")
        })]
      })
    }
    var mI = sI(44609),
      VI = sI(44568),
      DI = sI(44622);

    function BI(II) {
      let {
        snapshot: RI,
        sets: sI,
        onPick: QI,
        onCreatorGames: eI
      } = II;
      const {
        t: MI
      } = (0, gI.H)(), lI = (0, DI.e)(RI), AI = (0, WI.useRef)(null), JI = `${sI.map((II=>II.scope)).join()}/${lI.length>0}`, {
        before: qI,
        after: XI
      } = (0, OI.f)(AI, "x", JI), wI = (II, RI) => {
        const sI = AI.current,
          WI = II * sI.clientWidth * .75,
          QI = (0, OI.d)(sI, "x", sI.scrollLeft + WI),
          TI = II < 0 ? sI.firstElementChild : sI.lastElementChild;
        (II < 0 ? !QI.before : !QI.after) && TI instanceof HTMLElement && document.activeElement === RI && RI.matches(":focus-visible") && TI.focus({
          preventScroll: !0
        }), sI.scrollBy({
          left: WI,
          behavior: "smooth"
        })
      };
      return (0, zI.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [qI && (0, zI.jsx)(tI, {
          direction: -1,
          onClick: wI
        }), (0, zI.jsxs)("div", {
          ref: AI,
          className: TI()("AchievementSetPicker", {
            FadeBefore: qI,
            FadeAfter: XI
          }),
          children: [sI.map((II => {
            const sI = (0, VI.s)(RI, II);
            return (0, zI.jsx)(fI, {
              name: (0, cI.t)(MI, II.scope),
              count: MI("achievements:unlockedCount", {
                unlocked: sI.unlocked,
                total: sI.total
              }),
              toClaim: sI.toClaim,
              mastered: sI.mastered,
              onClick: () => {
                QI(II.scope)
              }
            }, II.scope)
          })), lI.length > 0 && (0, zI.jsx)(fI, {
            name: MI("achievements:creatorGames"),
            count: MI("achievements:creatorUnlockedCount", {
              count: lI.reduce(((II, RI) => II + RI.unlocked), 0)
            }),
            mastered: !1,
            onClick: eI
          })]
        }), XI && (0, zI.jsx)(tI, {
          direction: 1,
          onClick: wI
        })]
      })
    }

    function tI(II) {
      let {
        direction: RI,
        onClick: sI
      } = II;
      const {
        t: WI
      } = (0, gI.H)();
      return (0, zI.jsx)("button", {
        type: "button",
        className: TI()("AchievementSetPickerArrow", RI < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": WI(RI < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: II => {
          sI(RI, II.currentTarget)
        },
        children: (0, zI.jsx)(MI.b, {
          name: RI < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function fI(II) {
      let {
        name: RI,
        count: sI,
        toClaim: WI = 0,
        mastered: QI,
        onClick: eI
      } = II;
      const {
        t: MI,
        selectedLanguage: OI
      } = (0, gI.H)(), lI = MI("achievements:toClaim", {
        count: WI.toLocaleString(OI.code)
      });
      return (0, zI.jsxs)("div", {
        ...(0, qI._)({
          focusOnClick: !1
        }),
        className: TI()("AchievementSetPickerChip", {
          Mastered: QI
        }),
        onClick: eI,
        children: [(0, zI.jsx)("span", {
          className: "AchievementSetPickerName",
          children: RI
        }), (0, zI.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: sI
        }), WI > 0 && (0, zI.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: lI,
          "aria-label": lI,
          children: WI.toLocaleString(OI.code)
        })]
      })
    }

    function YI(II, RI, sI) {
      const WI = [...II];
      return sI < WI.length ? [WI[RI], WI[sI]] = [WI[sI], WI[RI]] : WI.push(...WI.splice(RI, 1)), WI
    }

    function UI(II, RI, sI) {
      let WI;
      if ("shelf" === RI.from) {
        if (null === RI.badge.face.unlockedAt || "off" === sI) return null;
        WI = function(II, RI, sI) {
          const WI = II.findIndex((II => (0, lI.c)(RI, II))),
            QI = [...II];
          return -1 !== WI ? (QI[WI] = RI.face.key, YI(QI, WI, sI)) : (sI < QI.length ? QI[sI] = RI.face.key : QI.push(RI.face.key), QI)
        }(II, RI.badge, sI)
      } else {
        if (RI.index < 0 || RI.index >= II.length) return null;
        const {
          index: QI
        } = RI;
        WI = "off" === sI ? II.filter(((II, RI) => RI !== QI)) : YI(II, QI, sI)
      }
      return WI.length === II.length && WI.every(((RI, sI) => RI === II[sI])) || WI.length > eI.e ? null : WI
    }
    const GI = 400,
      uI = 8,
      NI = 24,
      aI = 48,
      oI = .84,
      PI = 50,
      yI = "data-achievement-drop",
      hI = {
        phase: "idle"
      },
      IR = {
        type: "none"
      };

    function RR(II, RI) {
      return {
        state: II,
        effect: RI
      }
    }

    function sR(II) {
      return RR(hI, "dragging" === II.phase ? {
        type: "cancel"
      } : "pending" === II.phase ? {
        type: "release"
      } : IR)
    }

    function WR(II, RI, sI) {
      return Math.hypot(RI - II.startX, sI - II.startY) > uI
    }

    function QR(II) {
      return String(II)
    }
    var TR = sI(10886);
    const eR = 600,
      gR = 150;

    function MR(II, RI) {
      var sI, WI, QI;
      return "off" === (QI = null === (sI = document.elementFromPoint(II, RI)) || void 0 === sI || null === (WI = sI.closest(`[${yI}]`)) || void 0 === WI ? void 0 : WI.getAttribute(yI)) || "row" === QI ? QI : null !== QI && void 0 !== QI && /^\d+$/.test(QI) ? Number(QI) : null
    }

    function OR(II) {
      const RI = new AbortController;
      window.addEventListener("click", (sI => {
        sI.target instanceof Node && II.contains(sI.target) && (sI.preventDefault(), sI.stopPropagation()), RI.abort()
      }), {
        capture: !0,
        signal: RI.signal
      }), setTimeout((() => {
        RI.abort()
      }), eR)
    }

    function lR(II, RI, sI, WI, QI, TI, eI) {
      let gI, MI = hI,
        OI = 0,
        lI = 0,
        AI = null,
        cI = {
          x: II.clientX,
          y: II.clientY
        },
        zI = !1,
        JI = !1;
      const qI = new AbortController,
        XI = II.target instanceof Node && II.target !== RI ? II.target : null;
      null === XI || void 0 === XI || XI.addEventListener("touchmove", QI, {
        passive: !1,
        signal: qI.signal
      });
      const wI = () => {
          if (null === AI) return null;
          const II = (RI = cI.x, sI = cI.y, WI = AI.height, {
            x: RI,
            y: sI - NI - WI / 2
          });
          var RI, sI, WI;
          AI.moveTo(II.x, II.y);
          const QI = MR(II.x, II.y);
          return JI = "number" === typeof QI || "row" === QI, "row" === QI ? null : QI
        },
        EI = (II, RI) => {
          cI = {
            x: II,
            y: RI
          }, TI().over(sI, wI())
        },
        kI = II => {
          const RI = II - lI;
          if (lI = II, OI = requestAnimationFrame(kI), null === WI || !zI || JI) return;
          const sI = WI.getBoundingClientRect(),
            QI = WI.scrollTop;
          WI.scrollTop += function(II, RI, sI, WI) {
            const QI = Math.min(aI, (sI - RI) / 3);
            if (QI <= 0) return 0;
            const TI = II < RI + QI ? -(RI + QI - II) : II > sI - QI ? II - (sI - QI) : 0;
            if (0 === TI) return 0;
            const eI = Math.ceil(oI * Math.min(WI, PI) * Math.min(1, Math.abs(TI) / QI));
            return Math.sign(TI) * eI
          }(cI.y, sI.top, sI.bottom, RI), WI.scrollTop !== QI && EI(cI.x, cI.y)
        },
        bI = II => {
          var sI;
          clearTimeout(gI), cancelAnimationFrame(OI), qI.abort(), null === (sI = AI) || void 0 === sI || sI.remove(), AI = null, II && OR(RI), eI()
        },
        xI = II => {
          switch (II.type) {
            case "none":
              return;
            case "wait":
              return void(gI = setTimeout((() => {
                SI({
                  type: "hold"
                })
              }), GI));
            case "release":
              return void bI(!1);
            case "pickUp":
              return TR.d.play("badgePickedUp"), AI = function(II) {
                var RI, sI;
                const WI = null !== (RI = II.querySelector(".AchievementIcon")) && void 0 !== RI ? RI : II,
                  QI = document.createElement("div");
                QI.className = "AchievementShowcaseTouchDragBadge", QI.style.fontSize = getComputedStyle(II).fontSize, QI.append(WI.cloneNode(!0)), (null !== (sI = II.closest(".AchievementCabinetView")) && void 0 !== sI ? sI : document.body).append(QI);
                const TI = QI.getBoundingClientRect();
                return {
                  height: TI.height,
                  moveTo: (II, RI) => {
                    QI.style.transform = `translate(${II-TI.left-TI.width/2}px, ${RI-TI.top-TI.height/2}px)`
                  },
                  remove: () => {
                    QI.remove()
                  }
                }
              }(RI), TI().pickUp(sI), EI(II.x, II.y), void(OI = requestAnimationFrame((II => {
                lI = II, kI(II)
              })));
            case "drag":
              return zI = II.moved, void EI(II.x, II.y);
            case "drop": {
              cI = {
                x: II.x,
                y: II.y
              };
              const RI = wI();
              return bI(!0), void TI().drop(sI, RI)
            }
            case "cancel":
              return bI(!0), void TI().cancel();
            case "tap":
              return bI(!1), TI().cancel(), RI.click(), void OR(RI)
          }
        },
        SI = II => {
          const RI = function(II, RI) {
            switch (RI.type) {
              case "press": {
                if ("idle" !== II.phase) return RR(II, IR);
                const {
                  pointerId: sI,
                  x: WI,
                  y: QI
                } = RI;
                return RR({
                  phase: "pending",
                  pointerId: sI,
                  startX: WI,
                  startY: QI,
                  x: WI,
                  y: QI
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === II.phase || RI.pointerId === II.pointerId ? RR(II, IR) : sR(II);
              case "move": {
                if ("idle" === II.phase || RI.pointerId !== II.pointerId) return RR(II, IR);
                const {
                  x: sI,
                  y: WI
                } = RI;
                if ("pending" === II.phase) return WR(II, sI, WI) ? sR(II) : RR({
                  ...II,
                  x: sI,
                  y: WI
                }, IR);
                const QI = II.moved || WR(II, sI, WI);
                return RR({
                  ...II,
                  moved: QI
                }, {
                  type: "drag",
                  x: sI,
                  y: WI,
                  moved: QI
                })
              }
              case "hold":
                return "pending" !== II.phase ? RR(II, IR) : RR({
                  phase: "dragging",
                  pointerId: II.pointerId,
                  startX: II.startX,
                  startY: II.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: II.x,
                  y: II.y
                });
              case "up":
                return "idle" === II.phase || RI.pointerId !== II.pointerId ? RR(II, IR) : "pending" === II.phase ? RR(hI, {
                  type: "release"
                }) : RR(hI, II.moved || WR(II, RI.x, RI.y) ? {
                  type: "drop",
                  x: RI.x,
                  y: RI.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === II.phase || void 0 !== RI.pointerId && RI.pointerId !== II.pointerId ? RR(II, IR) : sR(II)
            }
          }(MI, II);
          MI = RI.state, xI(RI.effect)
        },
        {
          signal: HI
        } = qI;
      return window.addEventListener("pointerdown", (II => {
        SI({
          type: "pointerDown",
          pointerId: II.pointerId
        })
      }), {
        capture: !0,
        signal: HI
      }), window.addEventListener("pointermove", (II => {
        SI({
          type: "move",
          pointerId: II.pointerId,
          x: II.clientX,
          y: II.clientY
        })
      }), {
        signal: HI
      }), window.addEventListener("pointerup", (II => {
        SI({
          type: "up",
          pointerId: II.pointerId,
          x: II.clientX,
          y: II.clientY
        })
      }), {
        signal: HI
      }), window.addEventListener("pointercancel", (II => {
        SI({
          type: "cancel",
          pointerId: II.pointerId
        })
      }), {
        signal: HI
      }), window.addEventListener("contextmenu", (II => {
        II.preventDefault()
      }), {
        capture: !0,
        signal: HI
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && SI({
          type: "cancel"
        })
      }), {
        signal: HI
      }), window.addEventListener("blur", (() => {
        SI({
          type: "cancel"
        })
      }), {
        signal: HI
      }), SI({
        type: "press",
        pointerId: II.pointerId,
        x: II.clientX,
        y: II.clientY
      }), {
        dispatch: SI,
        dragging: () => "dragging" === MI.phase
      }
    }

    function AR(II, RI, sI) {
      const [QI, TI] = (0, WI.useState)(null), [eI, gI] = (0, WI.useState)(null), [MI, OI] = (0, WI.useState)((() => window.matchMedia("(pointer: fine)").matches)), lI = (0, WI.useRef)(void 0), AI = () => {
        clearTimeout(lI.current), TI(null), gI(null)
      }, cI = function(II, RI) {
        const sI = (0, WI.useRef)(RI);
        sI.current = RI;
        const QI = (0, WI.useRef)(null),
          TI = (0, WI.useCallback)((() => {
            var II;
            null === (II = QI.current) || void 0 === II || II.dispatch({
              type: "cancel"
            })
          }), []);
        (0, WI.useEffect)((() => TI), [TI]);
        const eI = (0, WI.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, WI.useEffect)((() => {
          const RI = II.current;
          if (null === RI) return;
          const sI = new AbortController,
            {
              signal: WI
            } = sI;
          return RI.addEventListener("scroll", (() => {
            eI.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: WI
          }), RI.addEventListener("pointercancel", (() => {
            eI.current.swiped = !0
          }), {
            signal: WI
          }), window.addEventListener("pointerup", (() => {
            eI.current.swiped = !1
          }), {
            signal: WI
          }), () => {
            sI.abort()
          }
        }), [II]);
        const gI = (0, WI.useCallback)((II => {
            var RI;
            null !== (RI = QI.current) && void 0 !== RI && RI.dragging() && II.cancelable && II.preventDefault()
          }), []),
          MI = (0, WI.useCallback)((II => {
            null === II || void 0 === II || II.addEventListener("touchmove", gI, {
              passive: !1
            })
          }), [gI]);
        return {
          press: (RI, WI, TI) => {
            if (!RI.isPrimary || null !== QI.current) return;
            if (eI.current.swiped && performance.now() - eI.current.lastScrollAt < gR) return;
            const MI = lR(RI, WI, TI, II.current, gI, (() => sI.current), (() => {
              QI.current === MI && (QI.current = null)
            }));
            QI.current = MI
          },
          cancel: TI,
          scrollBlocker: MI
        }
      }(sI, {
        pickUp: TI,
        over: (RI, sI) => {
          gI(null !== sI && null !== UI(II, RI, sI) ? sI : null)
        },
        drop: (sI, WI) => {
          const QI = null === WI ? null : UI(II, sI, WI);
          AI(), null !== QI && (null === RI || void 0 === RI || RI(QI))
        },
        cancel: AI
      }), zI = II.join("\n"), {
        cancel: JI
      } = cI;
      (0, WI.useEffect)((() => {
        JI(), clearTimeout(lI.current), TI(null), gI(null)
      }), [zI, JI]);
      const qI = RI => null === QI ? null : UI(II, QI, RI),
        XI = II => ({
          [yI]: QR(II),
          onDragOver: RI => {
            RI.stopPropagation(), null !== qI(II) ? (RI.preventDefault(), RI.dataTransfer.dropEffect = "move", gI(II)) : gI(null)
          },
          onDragLeave: RI => {
            (function(II) {
              const {
                relatedTarget: RI,
                currentTarget: sI,
                clientX: WI,
                clientY: QI
              } = II;
              if (RI instanceof Node) return !sI.contains(RI);
              const TI = sI.getBoundingClientRect();
              return WI < TI.left || WI >= TI.right || QI < TI.top || QI >= TI.bottom
            })(RI) && gI((RI => RI === II ? null : RI))
          },
          onDrop: sI => {
            sI.preventDefault(), sI.stopPropagation();
            const WI = qI(II);
            AI(), null !== WI && (null === RI || void 0 === RI || RI(WI))
          }
        }),
        wI = II => ({
          ref: cI.scrollBlocker,
          draggable: MI,
          onPointerDown: RI => {
            OI("mouse" === RI.pointerType), "mouse" !== RI.pointerType && cI.press(RI.nativeEvent, RI.currentTarget, II)
          },
          onDragStart: RI => {
            ! function(II) {
              II.dataTransfer.effectAllowed = "move", II.dataTransfer.setData("text/plain", "")
            }(RI), clearTimeout(lI.current), lI.current = setTimeout((() => {
              TI(II)
            }))
          },
          onDragEnd: AI
        });
      return {
        shelfBadge: II => null !== RI && null !== II.face.unlockedAt ? wI({
          from: "shelf",
          badge: II
        }) : void 0,
        slot: (II, sI) => ({
          props: null === RI ? {} : {
            ...sI ? wI({
              from: "showcase",
              index: II
            }) : {},
            ...XI(II)
          },
          dragged: "showcase" === (null === QI || void 0 === QI ? void 0 : QI.from) && QI.index === II,
          target: null !== qI(II),
          over: eI === II
        }),
        row: () => null === RI ? {} : {
          [yI]: QR("row"),
          onDragOver: II => {
            II.stopPropagation(), gI(null)
          },
          onDrop: II => {
            II.stopPropagation()
          }
        },
        off: () => null === RI ? {} : XI("off")
      }
    }
    const cR = "(max-width: 600px)",
      zR = .6,
      JR = 120;

    function qR(II, RI) {
      return RI.offsetHeight + (parseFloat(getComputedStyle(II).rowGap) || 0)
    }

    function XR(II) {
      let {
        snapshot: RI,
        context: sI,
        openOnKey: QI = null
      } = II;
      const {
        t: qI,
        selectedLanguage: XI
      } = (0, gI.H)(), [wI, EI] = (0, WI.useState)(null), [kI, bI] = (0, WI.useState)(null), xI = (0, WI.useRef)(new Map), SI = (0, WI.useRef)(null), HI = (0, WI.useRef)(null), pI = (0, WI.useRef)(null), vI = (0, WI.useRef)(null), KI = (0, WI.useRef)(null), rI = (0, WI.useMemo)((() => (0, lI.m)(RI)), [RI]), jI = rI.map((II => II.scope)).join(), nI = void 0 === RI.otherPlayer || null !== sI.saveShowcase, ZI = function(II, RI) {
        const [sI, QI] = (0, WI.useState)(null), TI = RI && !1 !== sI, {
          cabinet: eI,
          column: gI,
          showcase: MI,
          shelves: OI
        } = II;
        (0, WI.useLayoutEffect)((() => {
          const II = eI.current,
            RI = gI.current,
            sI = MI.current;
          if (null === II || null === RI || null === sI) return;
          const WI = () => {
            const WI = window.matchMedia(cR).matches ? II.clientHeight * zR : 0;
            QI(RI.clientHeight - WI - qR(RI, sI) >= JR)
          };
          WI();
          const TI = new ResizeObserver(WI);
          return TI.observe(RI), TI.observe(sI), () => {
            TI.disconnect()
          }
        }), [eI, gI, MI, TI]);
        const lI = (0, WI.useRef)(null);
        return (0, WI.useLayoutEffect)((() => {
          if (null === sI) return;
          const II = lI.current;
          if (lI.current = TI, !1 !== II || !TI) return;
          const RI = gI.current,
            WI = MI.current,
            QI = OI.current,
            eI = null === QI || void 0 === QI ? void 0 : QI.querySelector(".AchievementCabinetBadge.Picked");
          if (RI && WI && QI && eI) {
            const II = eI.getBoundingClientRect(),
              sI = QI.getBoundingClientRect().top - II.top;
            sI > 0 && sI < qR(RI, WI) + II.height && (QI.scrollTop -= sI)
          }
        }), [gI, MI, OI, TI, sI]), TI
      }({
        cabinet: KI,
        column: pI,
        showcase: vI,
        shelves: HI
      }, nI && RI.showcase.length > 0), {
        after: CI
      } = (0, OI.f)(HI, "y", `${jI}|${ZI}`), {
        saveShowcase: FI
      } = sI, iI = (0, dI.e)(), DI = AR(RI.showcase, FI && !iI ? II => {
        FI(II).catch((II => {
          console.warn("Couldn't save the achievement showcase", II)
        }))
      } : null, HI), tI = (0, WI.useMemo)((() => rI.map((II => ({
        set: II,
        badges: (0, lI.s)(RI, II),
        mastered: (0, VI.s)(RI, II).mastered
      })))), [RI, rI]), fI = (0, WI.useMemo)((() => tI.flatMap((II => II.badges))), [tI]), [YI] = (0, WI.useState)((() => null !== QI && (0, lI.f)(fI, QI) ? QI : null)), [UI, GI] = (0, WI.useState)(null !== YI), [uI, NI] = (0, WI.useState)((() => ({
        withRecord: RI.hasRecord,
        key: null !== YI && void 0 !== YI ? YI : (0, lI.p)(RI, tI[0].badges)
      })));
      !uI.withRecord && RI.hasRecord && NI({
        withRecord: !0,
        key: null !== YI && void 0 !== YI ? YI : (0, lI.p)(RI, tI[0].badges)
      }), (0, WI.useEffect)((() => {
        if (null === YI) return;
        const II = requestAnimationFrame((() => {
          var II;
          const RI = null === (II = HI.current) || void 0 === II ? void 0 : II.querySelector(".AchievementCabinetBadge.Picked");
          null === RI || void 0 === RI || RI.scrollIntoView({
            block: window.matchMedia(cR).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(II)
        }
      }), []);
      const aI = null !== wI && void 0 !== wI ? wI : uI.key,
        oI = null === aI ? null : (0, lI.f)(fI, aI),
        PI = (II, RI) => {
          EI(II), bI(null), GI(!0), null !== RI && window.matchMedia(cR).matches && requestAnimationFrame((() => {
            RI.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        yI = nI && (0, zI.jsxs)("div", {
          ...DI.row(),
          ref: vI,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: eI.e
          }, ((II, sI) => {
            const WI = sI < RI.showcase.length ? (0, VI.i)(RI, RI.showcase[sI]) : null,
              QI = DI.slot(sI, null !== WI),
              eI = {
                ...QI.props,
                className: TI()("AchievementCabinetShowcaseSlot", {
                  Dragged: QI.dragged,
                  DropTarget: QI.target,
                  DropOver: QI.over
                })
              };
            return WI ? (0, zI.jsx)("button", {
              ...eI,
              type: "button",
              onClick: II => {
                PI(WI.key, ZI ? null : II.currentTarget)
              },
              children: (0, zI.jsx)(AI.c, {
                scope: WI.scope,
                id: WI.id,
                locked: !1
              })
            }, sI) : (0, zI.jsx)("span", {
              ...eI
            }, sI)
          })), (0, zI.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: qI("achievements:showcaseLabel")
          })]
        });
      return (0, zI.jsxs)("div", {
        ref: KI,
        className: TI()("AchievementCabinetView", {
          SheetOpen: UI && null !== oI
        }),
        children: [(0, zI.jsx)(BI, {
          snapshot: RI,
          sets: rI,
          onPick: II => {
            var RI, sI, WI;
            const QI = tI.find((RI => RI.set.scope === II)).badges,
              TI = null !== (RI = (0, lI.o)(QI)) && void 0 !== RI ? RI : null === (sI = QI[0]) || void 0 === sI ? void 0 : sI.key;
            TI && (EI(TI), bI(null)), GI(!1), null === (WI = xI.current.get(II)) || void 0 === WI || WI.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var II;
            GI(!1), null === (II = SI.current) || void 0 === II || II.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, zI.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, zI.jsxs)("div", {
            ...DI.off(),
            ref: pI,
            className: "AchievementCabinetShelvesColumn",
            children: [ZI && yI, (0, zI.jsxs)("div", {
              ref: HI,
              className: TI()("AchievementCabinetShelves", {
                MoreBelow: CI
              }),
              children: [!ZI && yI, tI.map((II => {
                let {
                  set: WI,
                  badges: QI,
                  mastered: TI
                } = II;
                const eI = (0, VI.n)(RI, WI.scope);
                return (0, zI.jsxs)("section", {
                  ref: II => {
                    II ? xI.current.set(WI.scope, II) : xI.current.delete(WI.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, zI.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [TI && (0, zI.jsx)(MI.b, {
                      name: "crown"
                    }), (0, zI.jsx)("span", {
                      children: (0, cI.t)(qI, WI.scope)
                    }), eI > 0 && (0, zI.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === eI ? qI("achievements:secretsEarnedOne") : qI("achievements:secretsEarnedMany", {
                        count: eI.toLocaleString(XI.code)
                      })
                    })]
                  }), (0, zI.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: QI.map((II => (0, zI.jsx)(JI, {
                      badge: II,
                      rarities: sI.rarities,
                      picked: II === oI,
                      onPick: RI => {
                        PI(II.key, RI)
                      },
                      dragProps: DI.shelfBadge(II)
                    }, II.key)))
                  })]
                }, WI.scope)
              })), (0, zI.jsx)("div", {
                ref: SI,
                children: (0, zI.jsx)(mI.c, {
                  snapshot: RI
                })
              }), (0, zI.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), oI && (0, zI.jsx)(LI, {
            badge: oI,
            snapshot: RI,
            context: sI,
            shownKey: (null === kI || void 0 === kI ? void 0 : kI.badgeKey) === oI.key ? kI.tierKey : null,
            onShowTier: II => {
              bI({
                badgeKey: oI.key,
                tierKey: II
              })
            },
            onClose: () => {
              GI(!1)
            }
          }, oI.key)]
        })]
      })
    }
  },
  44571: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI,
      h: () => lI,
      j: () => OI
    });
    var WI = sI(73),
      QI = sI(1468),
      TI = sI(1829),
      eI = sI(44564),
      gI = sI(39373),
      MI = sI(1575);

    function OI(II) {
      const [RI, sI] = (0, WI.useState)(null), [QI, TI] = (0, WI.useState)(null);
      return {
        claiming: RI === II,
        failed: QI === II,
        send: RI => {
          sI(II), TI(null), RI().catch((RI => {
            console.warn("Couldn't claim achievements", RI), TI(II)
          })).finally((() => {
            sI((RI => RI === II ? null : RI))
          }))
        }
      }
    }

    function lI(II) {
      let {
        badge: RI,
        claims: sI,
        className: WI,
        failedClassName: lI
      } = II;
      const {
        t: AI,
        selectedLanguage: cI
      } = (0, QI.H)(), zI = OI(RI.key), JI = (0, eI.i)(RI);
      return JI ? JI.here ? (0, MI.jsxs)(MI.Fragment, {
        children: [(0, MI.jsx)(TI.s, {
          className: WI,
          disabled: zI.claiming,
          onClick: () => {
            zI.send((() => sI.claim(JI.keys)))
          },
          children: [AI("achievements:claim"), ...(0, gI.H)(AI, cI.code, JI.xp, JI.rewards)].join(" \xb7 ")
        }), zI.failed && (0, MI.jsx)("span", {
          className: lI,
          children: AI("achievements:claimFailed")
        })]
      }) : (0, MI.jsx)(TI.s, {
        className: WI,
        disabled: !0,
        children: AI("achievements:claimIn", {
          game: (0, gI.t)(AI, RI.face.scope)
        })
      }) : null
    }

    function AI(II) {
      let {
        snapshot: RI,
        claims: sI,
        className: WI,
        failedClassName: eI
      } = II;
      const {
        t: gI,
        selectedLanguage: lI
      } = (0, QI.H)(), AI = OI("all"), cI = RI.claimable.length;
      return 0 === cI ? null : (0, MI.jsxs)(MI.Fragment, {
        children: [(0, MI.jsx)(TI.s, {
          className: WI,
          disabled: AI.claiming,
          onClick: () => {
            AI.send(sI.claimAll)
          },
          children: gI("achievements:claimAll", {
            count: cI.toLocaleString(lI.code)
          })
        }), AI.failed && (0, MI.jsx)("span", {
          className: eI,
          children: gI("achievements:claimFailed")
        })]
      })
    }
  },
  44609: (II, RI, sI) => {
    sI.d(RI, {
      c: () => zI,
      e: () => AI
    });
    sI(44618);
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(39358),
      gI = sI(44587),
      MI = sI(39373),
      OI = sI(44622),
      lI = sI(1575);

    function AI() {
      const {
        t: II
      } = (0, TI.H)();
      return (0, lI.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: II("achievements:unverifiedHint"),
        children: II("achievements:unverified")
      })
    }

    function cI(II) {
      let {
        snapshot: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, TI.H)(), eI = WI.code, gI = (0, OI.e)(RI);
      return (0, lI.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, lI.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === gI.length ? sI("achievements:creatorGamesEmpty") : sI("achievements:creatorGamesNotice")
        }), gI.map((II => (0, lI.jsxs)("section", {
          className: QI()("AchievementCreatorGame", {
            Current: II.current
          }),
          children: [(0, lI.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, lI.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: II.name
            }), (0, lI.jsx)(AI, {}), (0, lI.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === II.total ? sI("achievements:creatorUnlockedCount", {
                count: II.unlocked.toLocaleString(eI)
              }) : sI("achievements:unlockedCount", {
                unlocked: II.unlocked.toLocaleString(eI),
                total: II.total.toLocaleString(eI)
              })
            })]
          }), II.achievements.map((II => (0, lI.jsx)(JI, {
            view: II
          }, II.key)))]
        }, II.scope)))]
      })
    }

    function zI(II) {
      let {
        snapshot: RI
      } = II;
      const {
        t: sI
      } = (0, TI.H)();
      return 0 === (0, OI.e)(RI).length ? null : (0, lI.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, lI.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: sI("achievements:creatorGames")
        }), (0, lI.jsx)(cI, {
          snapshot: RI
        })]
      })
    }

    function JI(II) {
      let {
        view: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, TI.H)(), OI = null === RI.unlockedAt;
      return (0, lI.jsxs)("div", {
        className: QI()("AchievementRow", {
          Locked: OI
        }),
        children: [(0, lI.jsx)(eI.c, {
          className: "AchievementRowIcon",
          scope: RI.scope,
          id: RI.id,
          locked: OI
        }), (0, lI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, lI.jsx)("span", {
            className: "AchievementRowTitle",
            children: RI.title
          }), (0, lI.jsx)("span", {
            className: "AchievementRowDescription",
            children: RI.description
          }), (0, lI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [RI.progress && (0, lI.jsx)(gI.e, {
              value: RI.progress.value,
              target: RI.progress.target
            }), null !== RI.unlockedAt && (0, lI.jsx)("span", {
              children: sI("achievements:unlockedOn", {
                date: (0, MI.b)(WI.code, RI.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44628: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(39407),
      eI = sI(1468),
      gI = sI(1747),
      MI = sI(39373),
      OI = sI(1575);

    function lI(II) {
      let {
        level: RI,
        totalXp: sI,
        wide: WI = !1
      } = II;
      const {
        t: lI,
        selectedLanguage: AI
      } = (0, eI.H)();
      if (!TI.d) return null;
      const cI = AI.code,
        zI = (0, MI.M)(lI, cI, RI);
      let JI;
      return WI ? JI = zI : void 0 !== sI && (JI = lI("achievements:xp", {
        xp: sI.toLocaleString(cI)
      })), (0, OI.jsxs)("div", {
        className: QI()("AchievementLevelChip", {
          Wide: WI
        }),
        title: zI,
        children: [(0, OI.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, TI.h)(RI.level)
          },
          children: [(0, OI.jsx)(gI.b, {
            name: "trophy"
          }), lI("achievements:accountLevel", {
            level: RI.level.toLocaleString(cI)
          })]
        }), (WI || void 0 !== JI) && (0, OI.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [WI && (0, OI.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, OI.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * RI.xpIntoLevel / RI.xpForNextLevel + "%"
              }
            })
          }), void 0 !== JI && (0, OI.jsx)("span", {
            className: "AchievementLevelChipText",
            children: JI
          })]
        })]
      })
    }
  },
  44564: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => JI,
      i: () => gI,
      m: () => lI,
      o: () => qI,
      p: () => XI,
      r: () => zI,
      s: () => OI,
      w: () => cI
    });
    var WI = sI(39360),
      QI = sI(44513),
      TI = sI(44568);

    function eI(II) {
      var RI, sI;
      const WI = II.filter((II => null !== II.unlockedAt)),
        QI = null !== (RI = WI.at(-1)) && void 0 !== RI ? RI : II[0],
        TI = null !== (sI = II.slice(null === QI.unlockedAt ? 0 : II.indexOf(QI) + 1).find((II => null === II.unlockedAt))) && void 0 !== sI ? sI : null,
        eI = WI.filter((II => II.toClaim));
      return {
        key: II[0].key,
        tiers: II,
        face: QI,
        next: TI,
        toClaim: eI
      }
    }

    function gI(II) {
      if (0 === II.toClaim.length) return null;
      const RI = II.toClaim.filter((II => II.claimableHere)),
        sI = RI.length > 0 ? RI : II.toClaim;
      let WI = 0;
      for (const QI of sI) WI += QI.xp;
      return {
        keys: RI.map((II => II.key)),
        xp: WI,
        rewards: (0, QI.j)(sI.map((II => II.reward))),
        here: RI.length > 0
      }
    }

    function MI(II) {
      let RI = null;
      for (const sI of II.toClaim) sI.claimableHere && (null === RI || sI.unlockedAt > RI) && (RI = sI.unlockedAt);
      return RI
    }

    function OI(II, RI) {
      const sI = (0, TI.m)(II, RI),
        QI = new Map(sI.map((II => [II.id, II]))),
        gI = new Map;
      for (const TI of (0, WI.Y)(RI)) {
        const II = TI.ids.flatMap((II => {
          var RI;
          return null !== (RI = QI.get(II)) && void 0 !== RI ? RI : []
        }));
        for (const RI of TI.ids) gI.set(RI, II)
      }
      const MI = [];
      for (const WI of sI) {
        const II = gI.get(WI.id);
        II ? II[0] === WI && MI.push(eI(II)) : MI.push(eI([WI]))
      }
      return MI
    }

    function lI(II) {
      const RI = II.scopes.filter((II => II !== WI.ab)),
        sI = II => {
          if (II.scope === WI.ab) return RI.length;
          const sI = RI.indexOf(II.scope);
          return -1 === sI ? RI.length + 1 : sI
        };
      return [...II.shown.sets].sort(((II, RI) => sI(II) - sI(RI)))
    }

    function AI(II, RI) {
      return II.tiers.some((II => II.key === RI))
    }

    function cI(II, RI) {
      var sI;
      return null !== (sI = II.tiers.find((II => II.key === RI))) && void 0 !== sI ? sI : II.face
    }

    function zI(II, RI) {
      return II.tiers.filter((II => II !== RI))
    }

    function JI(II, RI) {
      var sI;
      return null !== (sI = II.find((II => AI(II, RI)))) && void 0 !== sI ? sI : null
    }

    function qI(II) {
      var RI, sI;
      let WI = null;
      for (const eI of II) {
        var QI;
        const {
          next: II
        } = eI;
        if (!II || !(0, TI.q)(II)) continue;
        const RI = null === (QI = WI) || void 0 === QI ? void 0 : QI.next;
        (!RI || (0, TI.h)(II, RI) < 0) && (WI = eI)
      }
      return null !== (RI = null === (sI = WI) || void 0 === sI ? void 0 : sI.key) && void 0 !== RI ? RI : null
    }

    function XI(II, RI) {
      var sI, WI, QI, eI, gI;
      let OI = null;
      for (const TI of RI) {
        const II = MI(TI);
        null !== II && (null === OI || II > OI.at) && (OI = {
          key: TI.key,
          at: II
        })
      }
      if (OI) return OI.key;
      const lI = null === (sI = RI[0]) || void 0 === sI ? void 0 : sI.face.scope,
        AI = void 0 !== lI && II.scopes.includes(lI) ? qI(RI) : null;
      if (null !== AI) return AI;
      const cI = null !== (WI = null !== (QI = null !== (eI = RI.find((II => {
        let {
          next: RI
        } = II;
        return null !== RI && (0, TI.q)(RI)
      }))) && void 0 !== eI ? eI : RI.find((II => {
        let {
          next: RI
        } = II;
        return null !== RI && !RI.hidden
      }))) && void 0 !== QI ? QI : RI.find((II => {
        let {
          next: RI
        } = II;
        return null !== RI
      }))) && void 0 !== WI ? WI : RI[0];
      return null !== (gI = null === cI || void 0 === cI ? void 0 : cI.key) && void 0 !== gI ? gI : null
    }
  },
  44641: (II, RI, sI) => {
    sI.d(RI, {
      e: () => MI
    });
    const WI = 64;
    var QI = sI(1895),
      TI = sI(1394),
      eI = sI(5587),
      gI = sI(39398);
    async function MI(II) {
      const RI = await TI.userContextManager.getCurrentUserContext(),
        sI = [];
      try {
        for (let TI = 0; TI < II.length; TI += WI) {
          const gI = {
              achKeys: II.slice(TI, TI + WI)
            },
            MI = await QI.c.makeSocialApiRequest("/social/claim-achievements", RI, gI, {
              retries: 0
            });
          if (sI.push(...MI.achClaimed), MI.achPass) {
            const {
              achPassSeasonId: II,
              achPassXp: sI,
              achPassGainedXp: WI
            } = MI.achPass;
            eI.c.noteClaimedXp(RI, II, sI, WI)
          }
        }
      } finally {
        (0, gI.c)()
      }
      return sI
    }
  },
  44579: (II, RI, sI) => {
    sI.d(RI, {
      b: () => AI,
      e: () => lI
    });
    var WI = sI(73),
      QI = sI(1895),
      TI = sI(1394),
      eI = sI(39398);
    let gI = 0;
    const MI = new Set;

    function OI(II) {
      gI = II;
      for (const RI of MI) RI()
    }

    function lI() {
      const [II, RI] = (0, WI.useState)(gI > 0);
      return (0, WI.useEffect)((() => {
        const II = () => {
          RI(gI > 0)
        };
        return II(), MI.add(II), () => {
          MI.delete(II)
        }
      }), []), II
    }
    async function AI(II) {
      OI(gI + 1);
      try {
        const RI = {
            achKeys: [...II]
          },
          sI = await QI.c.makeSocialApiRequest("/social/set-achievement-showcase", await TI.userContextManager.getCurrentUserContext(), RI, {
            retries: 0
          });
        return (0, eI.c)(), sI.achShowcase
      } finally {
        OI(gI - 1)
      }
    }
  },
  44622: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      e: () => TI
    });
    var WI = sI(39371);

    function QI(II, RI) {
      let sI = 0;
      for (const TI in II.unlocks) {
        var QI;
        (null === (QI = (0, WI.m)(TI)) || void 0 === QI ? void 0 : QI.scope) === RI && sI++
      }
      return sI
    }

    function TI(II) {
      const {
        creatorSet: RI
      } = II, sI = [];
      if (RI) {
        const {
          scope: TI,
          name: eI
        } = RI.game, gI = RI.achievements.map((RI => {
          const sI = (0, WI.g)(TI, RI.id),
            QI = Object.hasOwn(II.unlocks, sI) ? II.unlocks[sI] : null,
            eI = Object.hasOwn(II.counters, sI) ? II.counters[sI] : 0;
          return {
            key: sI,
            scope: TI,
            id: RI.id,
            title: RI.title,
            description: RI.description,
            unlockedAt: QI,
            progress: null === QI && void 0 !== RI.target ? {
              value: Math.min(eI, RI.target),
              target: RI.target
            } : null
          }
        }));
        sI.push({
          scope: TI,
          name: eI,
          current: !0,
          unlocked: QI(II, TI),
          total: gI.length,
          achievements: [...gI.filter((II => null !== II.unlockedAt)), ...gI.filter((II => null === II.unlockedAt))]
        })
      }
      for (const WI of II.creatorGames) WI.scope !== (null === RI || void 0 === RI ? void 0 : RI.game.scope) && sI.push({
        scope: WI.scope,
        name: WI.name,
        current: !1,
        unlocked: QI(II, WI.scope),
        total: null,
        achievements: []
      });
      return sI
    }

    function eI(II, RI) {
      const sI = (0, WI.m)(RI);
      if (!sI || !(0, WI.i)(sI.scope)) return null;
      const [QI] = TI(II), eI = null !== QI && void 0 !== QI && QI.current && QI.scope === sI.scope ? QI.achievements.find((II => II.key === RI)) : void 0;
      return eI ? {
        ...eI,
        gameName: QI.name
      } : null
    }
  },
  44637: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI,
      f: () => lI
    });
    var WI = sI(73),
      QI = sI(39369),
      TI = sI(44521),
      eI = sI(44641),
      gI = sI(44579),
      MI = sI(44568);
    const OI = {
      saveShowcase: gI.b,
      claim: eI.e
    };

    function lI(II, RI) {
      const [sI, eI] = (0, WI.useState)(null), gI = (0, WI.useRef)(II);
      (0, WI.useEffect)((() => {
        gI.current = II
      }), [II]);
      const OI = (0, WI.useMemo)((() => {
        var RI;
        if (null === II || void 0 === II || !II.achView || !II.achAll) return null;
        const WI = (null === sI || void 0 === sI ? void 0 : sI.over) === II ? sI : null,
          eI = null === (RI = II.achOwnClaimable) || void 0 === RI ? void 0 : RI.filter((II => !(null !== WI && void 0 !== WI && WI.claimed.includes(II))));
        let gI;
        if (eI && II.achOwnAll) gI = function(II, RI, sI) {
          var WI;
          const QI = {
            ...RI.achClaims
          };
          for (const TI of Object.keys(RI.achUnlocks)) Object.hasOwn(QI, TI) || sI.includes(TI) || (QI[TI] = 0);
          return (0, TI.b)({
            hasRecord: (null !== (WI = II.achView.achXp) && void 0 !== WI ? WI : 0) > 0 || Object.keys(RI.achUnlocks).length > 0,
            releasedScopes: II.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: RI.achUnlocks,
            claims: QI,
            counters: RI.achCounters,
            showcase: II.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(II, II.achOwnAll, eI);
        else {
          const RI = (0, MI.d)(II.achView, II.achAll, II.achReleasedScopes);
          gI = eI ? function(II, RI) {
            const sI = {
              ...II.claims
            };
            for (const QI of RI) delete sI[QI];
            const WI = RI.filter((II => QI.i.isClaimableIn(II, [])));
            return {
              ...II,
              hasRecord: II.xp > 0 || Object.keys(II.unlocks).length > 0,
              claims: sI,
              unclaimed: RI,
              claimable: WI
            }
          }(RI, eI) : RI
        }
        return null !== WI && void 0 !== WI && WI.showcase ? {
          ...gI,
          showcase: WI.showcase
        } : gI
      }), [II, sI]);
      if (!RI) return {
        snapshot: OI,
        saveShowcase: null,
        claims: null
      };
      const lI = II => {
          const RI = gI.current;
          RI && eI((sI => II((null === sI || void 0 === sI ? void 0 : sI.over) === RI ? sI : {
            over: RI,
            showcase: null,
            claimed: []
          })))
        },
        AI = async II => {
          if (II.length > 0) {
            const sI = await RI.claim(II);
            lI((II => ({
              ...II,
              claimed: [...II.claimed, ...sI]
            })))
          }
        };
      return {
        snapshot: OI,
        saveShowcase: async II => {
          const sI = await RI.saveShowcase(II);
          lI((II => ({
            ...II,
            showcase: sI
          })))
        },
        claims: {
          claim: AI,
          claimAll: () => {
            var II;
            return AI(null !== (II = null === OI || void 0 === OI ? void 0 : OI.claimable) && void 0 !== II ? II : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);