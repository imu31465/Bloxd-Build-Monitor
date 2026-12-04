export const id = 337;
export const ids = [337];
export const modules = {
  44331: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => Sc
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(39266),
      iF = IF(1393),
      bF = IF(1625),
      oF = IF(5901),
      rF = IF(44334),
      GF = IF(39237),
      kF = IF(39262),
      QF = IF(1490);

    function YF(FF) {
      let {
        badge: cF,
        rarities: IF,
        picked: KF,
        onPick: sF,
        dragProps: uF,
        endsIn: bF = null,
        caption: oF = null
      } = FF;
      const {
        t: YF,
        selectedLanguage: zF
      } = (0, iF.F)(), {
        face: BF
      } = cF, JF = cF.tiers.length > 1, SF = IF.get(BF.key), VF = (0, rF.n)(cF), tF = null !== VF, RF = [(0, kF.B)(YF, BF), ...SF ? [(0, kF.s)(YF, zF.code, SF)] : [], ...tF ? [YF("achievements:toClaimTag")] : [], ...bF ? [(0, kF.l)(YF, zF.code, bF)] : [], ...null !== oF ? [oF] : []].join(" \xb7 ");
      return (0, QF.jsxs)("button", {
        ...uF,
        type: "button",
        className: AF()("AchievementCabinetBadge", {
          Picked: KF,
          ToClaim: tF
        }),
        "aria-pressed": KF,
        title: RF,
        onClick: FF => {
          sF(FF.currentTarget)
        },
        children: [(0, QF.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, QF.jsx)(GF.d, {
            scope: BF.scope,
            id: BF.id,
            locked: null === BF.unlockedAt,
            hidden: BF.hidden,
            lockBadge: !1
          }), VF && (0, QF.jsx)("span", {
            className: AF()("AchievementCabinetBadgeClaim", {
              Here: VF.here
            })
          }), bF && (0, QF.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, kF.z)(YF, zF.code, bF)
          }), JF && (0, QF.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: cF.tiers.map((FF => (0, QF.jsx)("span", {
              className: AF()("AchievementCabinetBadgeTier", {
                Earned: null !== FF.unlockedAt,
                ToClaim: FF.toClaim
              })
            }, FF.key)))
          })]
        }), null !== oF && (0, QF.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: oF
        })]
      })
    }
    var zF = IF(1714),
      BF = IF(1600),
      JF = IF(44345),
      SF = IF(44353),
      VF = IF(718),
      tF = IF(147);
    const RF = 5;
    var pF = IF(4235),
      fF = IF(4075);

    function MF(FF) {
      let {
        friends: cF,
        achievementKey: IF,
        companion: KF
      } = FF;
      const {
        t: sF,
        selectedLanguage: AF
      } = (0, iF.F)(), uF = function(FF, cF, IF) {
        const KF = (0, tF.d)(FF.achHeld, cF);
        if (!KF) return null;
        const sF = KF.achNamed.map((cF => FF.achFriends[cF]));
        null !== KF.achWith && (sF.push(FF.achFriends[KF.achWith]), sF.sort(((FF, cF) => FF.achName.localeCompare(cF.achName))));
        const AF = FF => null !== IF && FF.achName.toLowerCase() === IF.toLowerCase(),
          uF = sF.some(AF),
          iF = uF ? KF.achCount - 1 : KF.achCount;
        return 0 === iF ? null : {
          count: iF,
          named: sF.filter((FF => !AF(FF))).slice(0, RF),
          others: uF
        }
      }(cF, IF, KF);
      if (!uF) return null;
      const oF = uF.count - uF.named.length;
      return (0, QF.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, QF.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, QF.jsx)(bF.b, {
            name: "user-group"
          }), eF(sF, uF.count.toLocaleString(AF.code), 1 === uF.count, uF.others)]
        }), uF.named.length > 0 && (0, QF.jsxs)("span", {
          className: "AchievementFriendsLineNames",
          children: [uF.named.map((FF => (0, QF.jsx)(DF, {
            friend: FF
          }, FF.achName))), oF > 0 && (0, QF.jsx)("span", {
            children: sF("achievements:friendsMore", {
              count: oF.toLocaleString(AF.code)
            })
          })]
        })]
      })
    }

    function eF(FF, cF, IF, KF) {
      return KF ? IF ? FF("achievements:otherFriendsHaveOne") : FF("achievements:otherFriendsHaveMany", {
        count: cF
      }) : IF ? FF("achievements:friendsHaveOne") : FF("achievements:friendsHaveMany", {
        count: cF
      })
    }

    function DF(FF) {
      let {
        friend: cF
      } = FF;
      const IF = (0, KF.useRef)(null);
      return (0, KF.useEffect)((() => () => {
        fF.c.release(IF)
      }), []), (0, QF.jsx)("button", {
        ref: IF,
        type: "button",
        className: "AchievementFriendName",
        [fF.g]: !0,
        onClick: () => {
          const FF = (0, pF.b)(cF.achName);
          fF.c.toggle(IF, {
            playerSocialPreview: null !== FF && void 0 !== FF ? FF : LF(cF),
            isFriend: !0,
            showLocation: void 0 !== FF,
            anchor: IF.current
          })
        },
        children: cF.achName
      })
    }

    function LF(FF) {
      return {
        isError: !1,
        name: FF.achName,
        urlId: FF.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: VF.e,
        location: {
          status: "offline"
        }
      }
    }
    var CF = IF(44362),
      xF = IF(44370),
      aF = IF(44372),
      qF = IF(44378),
      PF = IF(44383);

    function TF(FF) {
      let {
        badge: cF,
        snapshot: IF,
        context: sF,
        shownKey: uF,
        onShowTier: YF,
        onClose: BF,
        nowMs: VF
      } = FF;
      const {
        t: tF,
        selectedLanguage: RF
      } = (0, iF.F)(), pF = (0, rF.C)(cF, uF), fF = (0, rF.y)(cF, pF), eF = null === pF.unlockedAt, DF = (0, kF.g)(tF, pF), LF = sF.rarities.get(pF.key), xF = eF || pF.toClaim ? (0, kF.H)(tF, RF.code, pF.xp) : null, aF = (0, CF.k)(tF, RF.code, pF, VF), TF = (0, KF.useRef)(null), lF = (0, KF.useRef)(null), {
        after: HF
      } = (0, oF.f)(TF, "y", pF.key);
      return (0, KF.useEffect)((() => {
        var FF;
        null !== uF && (null === (FF = lF.current) || void 0 === FF || FF.focus())
      }), [uF]), (0, QF.jsxs)("div", {
        ref: TF,
        className: AF()("AchievementCabinetDetail", (0, SF.g)(pF.difficulty), {
          MoreBelow: HF
        }),
        children: [(0, QF.jsx)(zF.J, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: tF("notifications:close"),
          onClick: BF,
          children: (0, QF.jsx)(bF.b, {
            name: "xmark"
          })
        }), (0, QF.jsxs)("div", {
          ref: lF,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, QF.jsx)(GF.d, {
            className: "AchievementCabinetDetailIcon",
            scope: pF.scope,
            id: pF.id,
            locked: eF,
            hidden: pF.hidden
          }), (0, QF.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, QF.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, kF.B)(tF, pF)
            }), (0, QF.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, QF.jsx)("span", {
                children: (0, kF.t)(tF, pF.scope)
              }), pF.tier && (0, QF.jsx)("span", {
                children: (0, kF.x)(tF, pF.tier)
              }), (0, QF.jsx)(SF.d, {
                difficulty: pF.difficulty
              }), null !== xF && (0, QF.jsx)("span", {
                children: xF
              }), pF.toClaim && (0, QF.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: tF("achievements:toClaimTag")
              }), null !== aF && (0, QF.jsx)("span", {
                children: aF
              })]
            })]
          })]
        }), DF && (0, QF.jsx)("p", {
          className: "AchievementCabinetDetailDescription",
          children: DF
        }), (0, QF.jsx)(PF.b, {
          view: pF,
          className: "AchievementCabinetDetailNote"
        }), (0, QF.jsx)(dF, {
          view: pF
        }), LF && (0, QF.jsx)(qF.c, {
          rarity: LF
        }), null !== pF.companion && (0, QF.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, QF.jsx)(bF.b, {
            name: "user-group"
          }), tF("achievements:earnedWith", {
            name: pF.companion
          })]
        }), sF.friends && (0, QF.jsx)(MF, {
          friends: sF.friends,
          achievementKey: pF.key,
          companion: pF.companion
        }), (sF.claims || sF.saveShowcase) && (0, QF.jsxs)("div", {
          className: AF()("AchievementCabinetDetailActions", {
            Hidden: eF
          }),
          children: [sF.claims && (0, QF.jsx)(JF.e, {
            badge: cF,
            claims: sF.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== cF.face.unlockedAt && sF.saveShowcase && (0, QF.jsx)(yF, {
            badge: cF,
            snapshot: IF,
            save: sF.saveShowcase
          })]
        }), fF.length > 0 && (0, QF.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: fF.map((FF => (0, QF.jsx)("li", {
            children: (0, QF.jsx)(XF, {
              view: FF,
              next: FF === cF.next,
              onPick: () => {
                YF(FF.key)
              }
            })
          }, FF.key)))
        })]
      })
    }

    function dF(FF) {
      let {
        view: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, iF.F)();
      return null !== cF.unlockedAt ? (0, QF.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: cF.undated ? IF("achievements:earned") : IF("achievements:unlockedOn", {
          date: (0, kF.c)(KF.code, cF.unlockedAt)
        })
      }) : cF.hidden ? (0, QF.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: IF("achievements:secretProgress")
      }) : cF.progress && (0, QF.jsx)(aF.b, {
        value: cF.progress.value,
        target: cF.progress.target
      })
    }

    function XF(FF) {
      let {
        view: cF,
        next: IF,
        onPick: KF
      } = FF;
      const {
        t: sF,
        selectedLanguage: uF
      } = (0, iF.F)(), bF = null === cF.unlockedAt, oF = bF ? (0, kF.H)(sF, uF.code, cF.xp) : cF.undated ? sF("achievements:earned") : (0, kF.c)(uF.code, cF.unlockedAt);
      return (0, QF.jsxs)("button", {
        type: "button",
        className: AF()("AchievementCabinetTier", (0, SF.g)(cF.difficulty), {
          Locked: bF,
          Next: IF
        }),
        onClick: KF,
        children: [(0, QF.jsx)(GF.d, {
          scope: cF.scope,
          id: cF.id,
          locked: bF,
          hidden: cF.hidden,
          lockBadge: !1
        }), (0, QF.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, QF.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, QF.jsx)("span", {
              children: (0, kF.B)(sF, cF)
            }), (0, QF.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, QF.jsx)(SF.d, {
                difficulty: cF.difficulty
              }), null !== oF && (0, QF.jsxs)("span", {
                children: [oF, cF.toClaim && (0, QF.jsxs)(QF.Fragment, {
                  children: [" \xb7 ", (0, QF.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: sF("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, QF.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, kF.g)(sF, cF)
          }), IF && (0, QF.jsxs)(QF.Fragment, {
            children: [(0, QF.jsx)(PF.b, {
              view: cF
            }), (0, QF.jsx)(dF, {
              view: cF
            })]
          })]
        })]
      })
    }

    function yF(FF) {
      let {
        badge: cF,
        snapshot: IF,
        save: sF
      } = FF;
      const {
        t: AF
      } = (0, iF.F)(), [oF, GF] = (0, KF.useState)(!1), kF = (0, xF.g)(), [YF, JF] = (0, KF.useState)(null), SF = FF => (0, rF.d)(cF, FF), VF = IF.showcase.some(SF), tF = !VF && IF.showcase.length >= uF.g;
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)(BF.h, {
          tooltipInner: AF("achievements:showcaseFull"),
          hideTooltip: !tF,
          children: (0, QF.jsxs)(zF.T, {
            className: "AchievementCabinetDetailAction",
            active: VF,
            disabled: tF || oF || kF,
            onClick: () => {
              const FF = cF.face.key;
              GF(!0), JF(null), sF(VF ? IF.showcase.filter((FF => !SF(FF))) : [...IF.showcase, FF]).catch((cF => {
                console.warn("Couldn't save the achievement showcase", cF), JF(FF)
              })).finally((() => {
                GF(!1)
              }))
            },
            children: [(0, QF.jsx)(bF.b, {
              name: "star"
            }), AF(VF ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), YF === cF.face.key && (0, QF.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: AF("achievements:showcaseFailed")
        })]
      })
    }

    function lF(FF) {
      let {
        groups: cF,
        rarities: IF,
        picked: KF,
        onPick: sF,
        dragProps: AF
      } = FF;
      const {
        t: uF,
        selectedLanguage: bF
      } = (0, iF.F)();
      return (0, QF.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, QF.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, QF.jsx)("span", {
            children: uF("achievements:limitedTime")
          })
        }), cF.map((FF => {
          var cF;
          let {
            set: iF,
            badges: oF
          } = FF;
          return (0, QF.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [iF && (0, QF.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, kF.t)(uF, iF.scope)
            }), (0, QF.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: oF.map((FF => {
                const cF = (0, CF.n)(FF.face.definition);
                return (0, QF.jsx)(YF, {
                  badge: FF,
                  rarities: IF,
                  picked: FF === KF,
                  onPick: cF => {
                    sF(FF.key, cF)
                  },
                  dragProps: AF(FF),
                  caption: null === cF ? null : (0, kF.d)(bF.code, cF)
                }, FF.key)
              }))
            })]
          }, null !== (cF = null === iF || void 0 === iF ? void 0 : iF.scope) && void 0 !== cF ? cF : "")
        }))]
      })
    }
    var HF = IF(44388),
      OF = IF(44340),
      UF = IF(44394);

    function hF(FF) {
      let {
        snapshot: cF,
        sets: IF,
        onPick: sF,
        onCreatorGames: uF
      } = FF;
      const {
        t: bF
      } = (0, iF.F)(), rF = (0, UF.h)(cF), GF = (0, KF.useRef)(null), YF = `${IF.map((FF=>FF.scope)).join()}/${rF.length>0}`, {
        before: zF,
        after: BF
      } = (0, oF.f)(GF, "x", YF), JF = (FF, cF) => {
        const IF = GF.current,
          KF = FF * IF.clientWidth * .75,
          sF = (0, oF.e)(IF, "x", IF.scrollLeft + KF),
          AF = FF < 0 ? IF.firstElementChild : IF.lastElementChild;
        (FF < 0 ? !sF.before : !sF.after) && AF instanceof HTMLElement && document.activeElement === cF && cF.matches(":focus-visible") && AF.focus({
          preventScroll: !0
        }), IF.scrollBy({
          left: KF,
          behavior: "smooth"
        })
      };
      return (0, QF.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [zF && (0, QF.jsx)(mF, {
          direction: -1,
          onClick: JF
        }), (0, QF.jsxs)("div", {
          ref: GF,
          className: AF()("AchievementSetPicker", {
            FadeBefore: zF,
            FadeAfter: BF
          }),
          children: [IF.map((FF => {
            const IF = (0, OF.r)(cF, FF);
            return (0, QF.jsx)(nF, {
              name: (0, kF.t)(bF, FF.scope),
              count: bF("achievements:unlockedCount", {
                unlocked: IF.unlocked,
                total: IF.total
              }),
              toClaim: IF.toClaim,
              mastered: IF.mastered,
              onClick: () => {
                sF(FF.scope)
              }
            }, FF.scope)
          })), rF.length > 0 && (0, QF.jsx)(nF, {
            name: bF("achievements:creatorGames"),
            count: bF("achievements:creatorUnlockedCount", {
              count: rF.reduce(((FF, cF) => FF + cF.unlocked), 0)
            }),
            mastered: !1,
            onClick: uF
          })]
        }), BF && (0, QF.jsx)(mF, {
          direction: 1,
          onClick: JF
        })]
      })
    }

    function mF(FF) {
      let {
        direction: cF,
        onClick: IF
      } = FF;
      const {
        t: KF
      } = (0, iF.F)();
      return (0, QF.jsx)("button", {
        type: "button",
        className: AF()("AchievementSetPickerArrow", cF < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": KF(cF < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: FF => {
          IF(cF, FF.currentTarget)
        },
        children: (0, QF.jsx)(bF.b, {
          name: cF < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function nF(FF) {
      let {
        name: cF,
        count: IF,
        toClaim: KF = 0,
        mastered: sF,
        onClick: uF
      } = FF;
      const {
        t: bF,
        selectedLanguage: oF
      } = (0, iF.F)(), rF = bF("achievements:toClaim", {
        count: KF.toLocaleString(oF.code)
      });
      return (0, QF.jsxs)("div", {
        ...(0, zF.Y)({
          focusOnClick: !1
        }),
        className: AF()("AchievementSetPickerChip", {
          Mastered: sF
        }),
        onClick: uF,
        children: [(0, QF.jsx)("span", {
          className: "AchievementSetPickerName",
          children: cF
        }), (0, QF.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: IF
        }), KF > 0 && (0, QF.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: rF,
          "aria-label": rF,
          children: KF.toLocaleString(oF.code)
        })]
      })
    }

    function ZF(FF, cF, IF) {
      const KF = [...FF];
      return IF < KF.length ? [KF[cF], KF[IF]] = [KF[IF], KF[cF]] : KF.push(...KF.splice(cF, 1)), KF
    }

    function jF(FF, cF, IF) {
      let KF;
      if ("shelf" === cF.from) {
        if (null === cF.badge.face.unlockedAt || "off" === IF) return null;
        KF = function(FF, cF, IF) {
          const KF = FF.findIndex((FF => (0, rF.d)(cF, FF))),
            sF = [...FF];
          return -1 !== KF ? (sF[KF] = cF.face.key, ZF(sF, KF, IF)) : (IF < sF.length ? sF[IF] = cF.face.key : sF.push(cF.face.key), sF)
        }(FF, cF.badge, IF)
      } else {
        if (cF.index < 0 || cF.index >= FF.length) return null;
        const {
          index: sF
        } = cF;
        KF = "off" === IF ? FF.filter(((FF, cF) => cF !== sF)) : ZF(FF, sF, IF)
      }
      return KF.length === FF.length && KF.every(((cF, IF) => cF === FF[IF])) || KF.length > uF.g ? null : KF
    }
    const NF = 400,
      wF = 8,
      EF = 24,
      gF = 48,
      WF = .84,
      vF = 50,
      Fc = "data-achievement-drop",
      cc = {
        phase: "idle"
      },
      Ic = {
        type: "none"
      };

    function Kc(FF, cF) {
      return {
        state: FF,
        effect: cF
      }
    }

    function sc(FF) {
      return Kc(cc, "dragging" === FF.phase ? {
        type: "cancel"
      } : "pending" === FF.phase ? {
        type: "release"
      } : Ic)
    }

    function Ac(FF, cF, IF) {
      return Math.hypot(cF - FF.startX, IF - FF.startY) > wF
    }

    function uc(FF) {
      return String(FF)
    }
    var ic = IF(10880);
    const bc = 600,
      oc = 150;

    function rc(FF, cF) {
      var IF, KF, sF;
      return "off" === (sF = null === (IF = document.elementFromPoint(FF, cF)) || void 0 === IF || null === (KF = IF.closest(`[${Fc}]`)) || void 0 === KF ? void 0 : KF.getAttribute(Fc)) || "row" === sF ? sF : null !== sF && void 0 !== sF && /^\d+$/.test(sF) ? Number(sF) : null
    }

    function Gc(FF) {
      const cF = new AbortController;
      window.addEventListener("click", (IF => {
        IF.target instanceof Node && FF.contains(IF.target) && (IF.preventDefault(), IF.stopPropagation()), cF.abort()
      }), {
        capture: !0,
        signal: cF.signal
      }), setTimeout((() => {
        cF.abort()
      }), bc)
    }

    function kc(FF, cF, IF, KF, sF, AF, uF) {
      let iF, bF = cc,
        oF = 0,
        rF = 0,
        GF = null,
        kF = {
          x: FF.clientX,
          y: FF.clientY
        },
        QF = !1,
        YF = !1;
      const zF = new AbortController,
        BF = FF.target instanceof Node && FF.target !== cF ? FF.target : null;
      null === BF || void 0 === BF || BF.addEventListener("touchmove", sF, {
        passive: !1,
        signal: zF.signal
      });
      const JF = () => {
          if (null === GF) return null;
          const FF = (cF = kF.x, IF = kF.y, KF = GF.height, {
            x: cF,
            y: IF - EF - KF / 2
          });
          var cF, IF, KF;
          GF.moveTo(FF.x, FF.y);
          const sF = rc(FF.x, FF.y);
          return YF = "number" === typeof sF || "row" === sF, "row" === sF ? null : sF
        },
        SF = (FF, cF) => {
          kF = {
            x: FF,
            y: cF
          }, AF().over(IF, JF())
        },
        VF = FF => {
          const cF = FF - rF;
          if (rF = FF, oF = requestAnimationFrame(VF), null === KF || !QF || YF) return;
          const IF = KF.getBoundingClientRect(),
            sF = KF.scrollTop;
          KF.scrollTop += function(FF, cF, IF, KF) {
            const sF = Math.min(gF, (IF - cF) / 3);
            if (sF <= 0) return 0;
            const AF = FF < cF + sF ? -(cF + sF - FF) : FF > IF - sF ? FF - (IF - sF) : 0;
            if (0 === AF) return 0;
            const uF = Math.ceil(WF * Math.min(KF, vF) * Math.min(1, Math.abs(AF) / sF));
            return Math.sign(AF) * uF
          }(kF.y, IF.top, IF.bottom, cF), KF.scrollTop !== sF && SF(kF.x, kF.y)
        },
        tF = FF => {
          var IF;
          clearTimeout(iF), cancelAnimationFrame(oF), zF.abort(), null === (IF = GF) || void 0 === IF || IF.remove(), GF = null, FF && Gc(cF), uF()
        },
        RF = FF => {
          switch (FF.type) {
            case "none":
              return;
            case "wait":
              return void(iF = setTimeout((() => {
                pF({
                  type: "hold"
                })
              }), NF));
            case "release":
              return void tF(!1);
            case "pickUp":
              return ic.h.play("badgePickedUp"), GF = function(FF) {
                var cF, IF;
                const KF = null !== (cF = FF.querySelector(".AchievementIcon")) && void 0 !== cF ? cF : FF,
                  sF = document.createElement("div");
                sF.className = "AchievementShowcaseTouchDragBadge", sF.style.fontSize = getComputedStyle(FF).fontSize, sF.append(KF.cloneNode(!0)), (null !== (IF = FF.closest(".AchievementCabinetView")) && void 0 !== IF ? IF : document.body).append(sF);
                const AF = sF.getBoundingClientRect();
                return {
                  height: AF.height,
                  moveTo: (FF, cF) => {
                    sF.style.transform = `translate(${FF-AF.left-AF.width/2}px, ${cF-AF.top-AF.height/2}px)`
                  },
                  remove: () => {
                    sF.remove()
                  }
                }
              }(cF), AF().pickUp(IF), SF(FF.x, FF.y), void(oF = requestAnimationFrame((FF => {
                rF = FF, VF(FF)
              })));
            case "drag":
              return QF = FF.moved, void SF(FF.x, FF.y);
            case "drop": {
              kF = {
                x: FF.x,
                y: FF.y
              };
              const cF = JF();
              return tF(!0), void AF().drop(IF, cF)
            }
            case "cancel":
              return tF(!0), void AF().cancel();
            case "tap":
              return tF(!1), AF().cancel(), cF.click(), void Gc(cF)
          }
        },
        pF = FF => {
          const cF = function(FF, cF) {
            switch (cF.type) {
              case "press": {
                if ("idle" !== FF.phase) return Kc(FF, Ic);
                const {
                  pointerId: IF,
                  x: KF,
                  y: sF
                } = cF;
                return Kc({
                  phase: "pending",
                  pointerId: IF,
                  startX: KF,
                  startY: sF,
                  x: KF,
                  y: sF
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === FF.phase || cF.pointerId === FF.pointerId ? Kc(FF, Ic) : sc(FF);
              case "move": {
                if ("idle" === FF.phase || cF.pointerId !== FF.pointerId) return Kc(FF, Ic);
                const {
                  x: IF,
                  y: KF
                } = cF;
                if ("pending" === FF.phase) return Ac(FF, IF, KF) ? sc(FF) : Kc({
                  ...FF,
                  x: IF,
                  y: KF
                }, Ic);
                const sF = FF.moved || Ac(FF, IF, KF);
                return Kc({
                  ...FF,
                  moved: sF
                }, {
                  type: "drag",
                  x: IF,
                  y: KF,
                  moved: sF
                })
              }
              case "hold":
                return "pending" !== FF.phase ? Kc(FF, Ic) : Kc({
                  phase: "dragging",
                  pointerId: FF.pointerId,
                  startX: FF.startX,
                  startY: FF.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: FF.x,
                  y: FF.y
                });
              case "up":
                return "idle" === FF.phase || cF.pointerId !== FF.pointerId ? Kc(FF, Ic) : "pending" === FF.phase ? Kc(cc, {
                  type: "release"
                }) : Kc(cc, FF.moved || Ac(FF, cF.x, cF.y) ? {
                  type: "drop",
                  x: cF.x,
                  y: cF.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === FF.phase || void 0 !== cF.pointerId && cF.pointerId !== FF.pointerId ? Kc(FF, Ic) : sc(FF)
            }
          }(bF, FF);
          bF = cF.state, RF(cF.effect)
        },
        {
          signal: fF
        } = zF;
      return window.addEventListener("pointerdown", (FF => {
        pF({
          type: "pointerDown",
          pointerId: FF.pointerId
        })
      }), {
        capture: !0,
        signal: fF
      }), window.addEventListener("pointermove", (FF => {
        pF({
          type: "move",
          pointerId: FF.pointerId,
          x: FF.clientX,
          y: FF.clientY
        })
      }), {
        signal: fF
      }), window.addEventListener("pointerup", (FF => {
        pF({
          type: "up",
          pointerId: FF.pointerId,
          x: FF.clientX,
          y: FF.clientY
        })
      }), {
        signal: fF
      }), window.addEventListener("pointercancel", (FF => {
        pF({
          type: "cancel",
          pointerId: FF.pointerId
        })
      }), {
        signal: fF
      }), window.addEventListener("contextmenu", (FF => {
        FF.preventDefault()
      }), {
        capture: !0,
        signal: fF
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && pF({
          type: "cancel"
        })
      }), {
        signal: fF
      }), window.addEventListener("blur", (() => {
        pF({
          type: "cancel"
        })
      }), {
        signal: fF
      }), pF({
        type: "press",
        pointerId: FF.pointerId,
        x: FF.clientX,
        y: FF.clientY
      }), {
        dispatch: pF,
        dragging: () => "dragging" === bF.phase
      }
    }

    function Qc(FF, cF, IF) {
      const [sF, AF] = (0, KF.useState)(null), [uF, iF] = (0, KF.useState)(null), [bF, oF] = (0, KF.useState)((() => window.matchMedia("(pointer: fine)").matches)), rF = (0, KF.useRef)(void 0), GF = () => {
        clearTimeout(rF.current), AF(null), iF(null)
      }, kF = function(FF, cF) {
        const IF = (0, KF.useRef)(cF);
        IF.current = cF;
        const sF = (0, KF.useRef)(null),
          AF = (0, KF.useCallback)((() => {
            var FF;
            null === (FF = sF.current) || void 0 === FF || FF.dispatch({
              type: "cancel"
            })
          }), []);
        (0, KF.useEffect)((() => AF), [AF]);
        const uF = (0, KF.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, KF.useEffect)((() => {
          const cF = FF.current;
          if (null === cF) return;
          const IF = new AbortController,
            {
              signal: KF
            } = IF;
          return cF.addEventListener("scroll", (() => {
            uF.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: KF
          }), cF.addEventListener("pointercancel", (() => {
            uF.current.swiped = !0
          }), {
            signal: KF
          }), window.addEventListener("pointerup", (() => {
            uF.current.swiped = !1
          }), {
            signal: KF
          }), () => {
            IF.abort()
          }
        }), [FF]);
        const iF = (0, KF.useCallback)((FF => {
            var cF;
            null !== (cF = sF.current) && void 0 !== cF && cF.dragging() && FF.cancelable && FF.preventDefault()
          }), []),
          bF = (0, KF.useCallback)((FF => {
            null === FF || void 0 === FF || FF.addEventListener("touchmove", iF, {
              passive: !1
            })
          }), [iF]);
        return {
          press: (cF, KF, AF) => {
            if (!cF.isPrimary || null !== sF.current) return;
            if (uF.current.swiped && performance.now() - uF.current.lastScrollAt < oc) return;
            const bF = kc(cF, KF, AF, FF.current, iF, (() => IF.current), (() => {
              sF.current === bF && (sF.current = null)
            }));
            sF.current = bF
          },
          cancel: AF,
          scrollBlocker: bF
        }
      }(IF, {
        pickUp: AF,
        over: (cF, IF) => {
          iF(null !== IF && null !== jF(FF, cF, IF) ? IF : null)
        },
        drop: (IF, KF) => {
          const sF = null === KF ? null : jF(FF, IF, KF);
          GF(), null !== sF && (null === cF || void 0 === cF || cF(sF))
        },
        cancel: GF
      }), QF = FF.join("\n"), {
        cancel: YF
      } = kF;
      (0, KF.useEffect)((() => {
        YF(), clearTimeout(rF.current), AF(null), iF(null)
      }), [QF, YF]);
      const zF = cF => null === sF ? null : jF(FF, sF, cF),
        BF = FF => ({
          [Fc]: uc(FF),
          onDragOver: cF => {
            cF.stopPropagation(), null !== zF(FF) ? (cF.preventDefault(), cF.dataTransfer.dropEffect = "move", iF(FF)) : iF(null)
          },
          onDragLeave: cF => {
            (function(FF) {
              const {
                relatedTarget: cF,
                currentTarget: IF,
                clientX: KF,
                clientY: sF
              } = FF;
              if (cF instanceof Node) return !IF.contains(cF);
              const AF = IF.getBoundingClientRect();
              return KF < AF.left || KF >= AF.right || sF < AF.top || sF >= AF.bottom
            })(cF) && iF((cF => cF === FF ? null : cF))
          },
          onDrop: IF => {
            IF.preventDefault(), IF.stopPropagation();
            const KF = zF(FF);
            GF(), null !== KF && (null === cF || void 0 === cF || cF(KF))
          }
        }),
        JF = FF => ({
          ref: kF.scrollBlocker,
          draggable: bF,
          onPointerDown: cF => {
            oF("mouse" === cF.pointerType), "mouse" !== cF.pointerType && kF.press(cF.nativeEvent, cF.currentTarget, FF)
          },
          onDragStart: cF => {
            ! function(FF) {
              FF.dataTransfer.effectAllowed = "move", FF.dataTransfer.setData("text/plain", "")
            }(cF), clearTimeout(rF.current), rF.current = setTimeout((() => {
              AF(FF)
            }))
          },
          onDragEnd: GF
        });
      return {
        shelfBadge: FF => null !== cF && null !== FF.face.unlockedAt ? JF({
          from: "shelf",
          badge: FF
        }) : void 0,
        slot: (FF, IF) => ({
          props: null === cF ? {} : {
            ...IF ? JF({
              from: "showcase",
              index: FF
            }) : {},
            ...BF(FF)
          },
          dragged: "showcase" === (null === sF || void 0 === sF ? void 0 : sF.from) && sF.index === FF,
          target: null !== zF(FF),
          over: uF === FF
        }),
        row: () => null === cF ? {} : {
          [Fc]: uc("row"),
          onDragOver: FF => {
            FF.stopPropagation(), iF(null)
          },
          onDrop: FF => {
            FF.stopPropagation()
          }
        },
        off: () => null === cF ? {} : BF("off")
      }
    }
    const Yc = "(max-width: 600px)",
      zc = .6,
      Bc = 120;

    function Jc(FF, cF) {
      return cF.offsetHeight + (parseFloat(getComputedStyle(FF).rowGap) || 0)
    }

    function Sc(FF) {
      let {
        snapshot: cF,
        context: IF,
        openOnKey: sF = null
      } = FF;
      const {
        t: zF,
        selectedLanguage: BF
      } = (0, iF.F)(), [JF, SF] = (0, KF.useState)(null), [VF, tF] = (0, KF.useState)(null), RF = (0, KF.useRef)(new Map), pF = (0, KF.useRef)(null), fF = (0, KF.useRef)(null), MF = (0, KF.useRef)(null), eF = (0, KF.useRef)(null), DF = (0, KF.useRef)(null), LF = (0, CF.s)(cF.shown.sets), aF = (0, KF.useMemo)((() => (0, rF.q)(cF, LF)), [cF, LF]), qF = aF.map((FF => FF.scope)).join(), PF = void 0 === cF.otherPlayer || null !== IF.saveShowcase, dF = function(FF, cF) {
        const [IF, sF] = (0, KF.useState)(null), AF = cF && !1 !== IF, {
          cabinet: uF,
          column: iF,
          showcase: bF,
          shelves: oF
        } = FF;
        (0, KF.useLayoutEffect)((() => {
          const FF = uF.current,
            cF = iF.current,
            IF = bF.current;
          if (null === FF || null === cF || null === IF) return;
          const KF = () => {
            const KF = window.matchMedia(Yc).matches ? FF.clientHeight * zc : 0;
            sF(cF.clientHeight - KF - Jc(cF, IF) >= Bc)
          };
          KF();
          const AF = new ResizeObserver(KF);
          return AF.observe(cF), AF.observe(IF), () => {
            AF.disconnect()
          }
        }), [uF, iF, bF, AF]);
        const rF = (0, KF.useRef)(null);
        return (0, KF.useLayoutEffect)((() => {
          if (null === IF) return;
          const FF = rF.current;
          if (rF.current = AF, !1 !== FF || !AF) return;
          const cF = iF.current,
            KF = bF.current,
            sF = oF.current,
            uF = null === sF || void 0 === sF ? void 0 : sF.querySelector(".AchievementCabinetBadge.Picked");
          if (cF && KF && sF && uF) {
            const FF = uF.getBoundingClientRect(),
              IF = sF.getBoundingClientRect().top - FF.top;
            IF > 0 && IF < Jc(cF, KF) + FF.height && (sF.scrollTop -= IF)
          }
        }), [iF, bF, oF, AF, IF]), AF
      }({
        cabinet: DF,
        column: MF,
        showcase: eF,
        shelves: fF
      }, PF && cF.showcase.length > 0), XF = (0, KF.useMemo)((() => (0, CF.i)(cF, LF)), [cF, LF]), {
        after: yF
      } = (0, oF.f)(fF, "y", `${qF}|${dF}|${XF.length>0}`), {
        saveShowcase: UF
      } = IF, mF = (0, xF.g)(), nF = Qc(cF.showcase, UF && !mF ? FF => {
        UF(FF).catch((FF => {
          console.warn("Couldn't save the achievement showcase", FF)
        }))
      } : null, fF), ZF = (0, KF.useMemo)((() => aF.map((FF => ({
        set: FF,
        badges: (0, rF.z)(cF, FF, LF),
        mastered: (0, OF.r)(cF, FF, LF).mastered,
        retiresAtMs: (0, CF.q)(FF)
      })))), [cF, aF, LF]), jF = (0, KF.useMemo)((() => [...ZF, ...XF].flatMap((FF => FF.badges))), [ZF, XF]), [NF] = (0, KF.useState)((() => null !== sF && (0, rF.j)(jF, sF) ? sF : null)), [wF, EF] = (0, KF.useState)(null !== NF), [gF, WF] = (0, KF.useState)((() => ({
        withRecord: cF.hasRecord,
        key: null !== NF && void 0 !== NF ? NF : (0, rF.w)(cF, ZF[0].badges)
      })));
      !gF.withRecord && cF.hasRecord && WF({
        withRecord: !0,
        key: null !== NF && void 0 !== NF ? NF : (0, rF.w)(cF, ZF[0].badges)
      }), (0, KF.useEffect)((() => {
        if (null === NF) return;
        const FF = requestAnimationFrame((() => {
          var FF;
          const cF = null === (FF = fF.current) || void 0 === FF ? void 0 : FF.querySelector(".AchievementCabinetBadge.Picked");
          null === cF || void 0 === cF || cF.scrollIntoView({
            block: window.matchMedia(Yc).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(FF)
        }
      }), []);
      const vF = null !== JF && void 0 !== JF ? JF : gF.key,
        Fc = null === vF ? null : (0, rF.j)(jF, vF),
        cc = (FF, cF) => {
          SF(FF), tF(null), EF(!0), null !== cF && window.matchMedia(Yc).matches && requestAnimationFrame((() => {
            cF.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        Ic = PF && (0, QF.jsxs)("div", {
          ...nF.row(),
          ref: eF,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: uF.g
          }, ((FF, IF) => {
            const KF = IF < cF.showcase.length ? (0, OF.f)(cF, cF.showcase[IF]) : null,
              sF = nF.slot(IF, null !== KF),
              uF = {
                ...sF.props,
                className: AF()("AchievementCabinetShowcaseSlot", {
                  Dragged: sF.dragged,
                  DropTarget: sF.target,
                  DropOver: sF.over
                })
              };
            return KF ? (0, QF.jsx)("button", {
              ...uF,
              type: "button",
              onClick: FF => {
                cc(KF.key, dF ? null : FF.currentTarget)
              },
              children: (0, QF.jsx)(GF.d, {
                scope: KF.scope,
                id: KF.id,
                locked: !1
              })
            }, IF) : (0, QF.jsx)("span", {
              ...uF
            }, IF)
          })), (0, QF.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: zF("achievements:showcaseLabel")
          })]
        });
      return (0, QF.jsxs)("div", {
        ref: DF,
        className: AF()("AchievementCabinetView", {
          SheetOpen: wF && null !== Fc
        }),
        children: [(0, QF.jsx)(hF, {
          snapshot: cF,
          sets: aF,
          onPick: FF => {
            var cF, IF, KF;
            const sF = ZF.find((cF => cF.set.scope === FF)).badges,
              AF = null !== (cF = (0, rF.s)(sF)) && void 0 !== cF ? cF : null === (IF = sF[0]) || void 0 === IF ? void 0 : IF.key;
            AF && (SF(AF), tF(null)), EF(!1), null === (KF = RF.current.get(FF)) || void 0 === KF || KF.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var FF;
            EF(!1), null === (FF = pF.current) || void 0 === FF || FF.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, QF.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, QF.jsxs)("div", {
            ...nF.off(),
            ref: MF,
            className: "AchievementCabinetShelvesColumn",
            children: [dF && Ic, (0, QF.jsxs)("div", {
              ref: fF,
              className: AF()("AchievementCabinetShelves", {
                MoreBelow: yF
              }),
              children: [!dF && Ic, ZF.map((FF => {
                let {
                  set: KF,
                  badges: sF,
                  mastered: AF,
                  retiresAtMs: uF
                } = FF;
                const iF = (0, OF.p)(cF, KF.scope),
                  oF = null === uF || AF ? null : (0, CF.e)(uF, LF);
                return (0, QF.jsxs)("section", {
                  ref: FF => {
                    FF ? RF.current.set(KF.scope, FF) : RF.current.delete(KF.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, QF.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [AF && (0, QF.jsx)(bF.b, {
                      name: "crown"
                    }), (0, QF.jsx)("span", {
                      children: (0, kF.t)(zF, KF.scope)
                    }), iF > 0 && (0, QF.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === iF ? zF("achievements:secretsEarnedOne") : zF("achievements:secretsEarnedMany", {
                        count: iF.toLocaleString(BF.code)
                      })
                    }), oF && (0, QF.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, kF.l)(zF, BF.code, oF)
                    })]
                  }), (0, QF.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: sF.map((FF => {
                      const cF = (0, CF.g)(FF, LF);
                      return (0, QF.jsx)(YF, {
                        badge: FF,
                        rarities: IF.rarities,
                        picked: FF === Fc,
                        onPick: cF => {
                          cc(FF.key, cF)
                        },
                        dragProps: nF.shelfBadge(FF),
                        endsIn: null === cF || cF === uF ? null : (0, CF.e)(cF, LF)
                      }, FF.key)
                    }))
                  })]
                }, KF.scope)
              })), XF.length > 0 && (0, QF.jsx)(lF, {
                groups: XF,
                rarities: IF.rarities,
                picked: Fc,
                onPick: cc,
                dragProps: nF.shelfBadge
              }), (0, QF.jsx)("div", {
                ref: pF,
                children: (0, QF.jsx)(HF.c, {
                  snapshot: cF
                })
              }), (0, QF.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), Fc && (0, QF.jsx)(TF, {
            badge: Fc,
            snapshot: cF,
            context: IF,
            shownKey: (null === VF || void 0 === VF ? void 0 : VF.badgeKey) === Fc.key ? VF.tierKey : null,
            onShowTier: FF => {
              tF({
                badgeKey: Fc.key,
                tierKey: FF
              })
            },
            onClose: () => {
              EF(!1)
            },
            nowMs: LF
          }, Fc.key)]
        })]
      })
    }
  },
  44345: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => GF,
      e: () => rF,
      h: () => oF
    });
    var KF = IF(83),
      sF = IF(1393),
      AF = IF(1714),
      uF = IF(44334),
      iF = IF(39262),
      bF = IF(1490);

    function oF(FF) {
      const [cF, IF] = (0, KF.useState)(null), [sF, AF] = (0, KF.useState)(null);
      return {
        claiming: cF === FF,
        failed: sF === FF,
        send: cF => {
          IF(FF), AF(null), cF().catch((cF => {
            console.warn("Couldn't claim achievements", cF), AF(FF)
          })).finally((() => {
            IF((cF => cF === FF ? null : cF))
          }))
        }
      }
    }

    function rF(FF) {
      let {
        badge: cF,
        claims: IF,
        className: KF,
        failedClassName: rF
      } = FF;
      const {
        t: GF,
        selectedLanguage: kF
      } = (0, sF.F)(), QF = oF(cF.key), YF = (0, uF.n)(cF);
      return YF ? YF.here ? (0, bF.jsxs)(bF.Fragment, {
        children: [(0, bF.jsx)(AF.m, {
          className: KF,
          disabled: QF.claiming,
          onClick: () => {
            QF.send((() => IF.claim(YF.keys)))
          },
          children: [GF("achievements:claim"), ...(0, iF.F)(GF, kF.code, YF.xp, YF.rewards)].join(" \xb7 ")
        }), QF.failed && (0, bF.jsx)("span", {
          className: rF,
          children: GF("achievements:claimFailed")
        })]
      }) : (0, bF.jsx)(AF.m, {
        className: KF,
        disabled: !0,
        children: GF("achievements:claimIn", {
          game: (0, iF.t)(GF, cF.face.scope)
        })
      }) : null
    }

    function GF(FF) {
      let {
        snapshot: cF,
        claims: IF,
        className: KF,
        failedClassName: uF
      } = FF;
      const {
        t: iF,
        selectedLanguage: rF
      } = (0, sF.F)(), GF = oF("all"), kF = cF.claimable.length;
      return 0 === kF ? null : (0, bF.jsxs)(bF.Fragment, {
        children: [(0, bF.jsx)(AF.m, {
          className: KF,
          disabled: GF.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(kF)
          },
          onClick: () => {
            GF.send(IF.claimAll)
          },
          children: iF("achievements:claimAll", {
            count: kF.toLocaleString(rF.code)
          })
        }), GF.failed && (0, bF.jsx)("span", {
          className: uF,
          children: iF("achievements:claimFailed")
        })]
      })
    }
  },
  44388: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => QF,
      g: () => GF
    });
    IF(44392);
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(39237),
      iF = IF(44372),
      bF = IF(39262),
      oF = IF(44394),
      rF = IF(1490);

    function GF() {
      const {
        t: FF
      } = (0, AF.F)();
      return (0, rF.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: FF("achievements:unverifiedHint"),
        children: FF("achievements:unverified")
      })
    }

    function kF(FF) {
      let {
        snapshot: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, AF.F)(), uF = KF.code, iF = (0, oF.h)(cF);
      return (0, rF.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, rF.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === iF.length ? IF("achievements:creatorGamesEmpty") : IF("achievements:creatorGamesNotice")
        }), iF.map((FF => (0, rF.jsxs)("section", {
          className: sF()("AchievementCreatorGame", {
            Current: FF.current
          }),
          children: [(0, rF.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, rF.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: FF.name
            }), (0, rF.jsx)(GF, {}), (0, rF.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === FF.total ? IF("achievements:creatorUnlockedCount", {
                count: FF.unlocked.toLocaleString(uF)
              }) : IF("achievements:unlockedCount", {
                unlocked: FF.unlocked.toLocaleString(uF),
                total: FF.total.toLocaleString(uF)
              })
            })]
          }), FF.achievements.map((FF => (0, rF.jsx)(YF, {
            view: FF
          }, FF.key)))]
        }, FF.scope)))]
      })
    }

    function QF(FF) {
      let {
        snapshot: cF
      } = FF;
      const {
        t: IF
      } = (0, AF.F)();
      return 0 === (0, oF.h)(cF).length ? null : (0, rF.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, rF.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: IF("achievements:creatorGames")
        }), (0, rF.jsx)(kF, {
          snapshot: cF
        })]
      })
    }

    function YF(FF) {
      let {
        view: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, AF.F)(), oF = null === cF.unlockedAt;
      return (0, rF.jsxs)("div", {
        className: sF()("AchievementRow", {
          Locked: oF
        }),
        children: [(0, rF.jsx)(uF.d, {
          className: "AchievementRowIcon",
          scope: cF.scope,
          id: cF.id,
          locked: oF
        }), (0, rF.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, rF.jsx)("span", {
            className: "AchievementRowTitle",
            children: cF.title
          }), (0, rF.jsx)("span", {
            className: "AchievementRowDescription",
            children: cF.description
          }), (0, rF.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [cF.progress && (0, rF.jsx)(iF.b, {
              value: cF.progress.value,
              target: cF.progress.target
            }), null !== cF.unlockedAt && (0, rF.jsx)("span", {
              children: IF("achievements:unlockedOn", {
                date: (0, bF.c)(KF.code, cF.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44396: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(39293),
      uF = IF(1393),
      iF = IF(1625),
      bF = IF(39262),
      oF = IF(1490);

    function rF(FF) {
      let {
        level: cF,
        totalXp: IF,
        wide: KF = !1
      } = FF;
      const {
        t: rF,
        selectedLanguage: GF
      } = (0, uF.F)();
      if (!AF.e) return null;
      const kF = GF.code,
        QF = (0, bF.J)(rF, kF, cF);
      let YF;
      return KF ? YF = QF : void 0 !== IF && (YF = rF("achievements:xp", {
        xp: IF.toLocaleString(kF)
      })), (0, oF.jsxs)("div", {
        className: sF()("AchievementLevelChip", {
          Wide: KF
        }),
        title: QF,
        children: [(0, oF.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, AF.h)(cF.level)
          },
          children: [(0, oF.jsx)(iF.b, {
            name: "trophy"
          }), rF("achievements:accountLevel", {
            level: cF.level.toLocaleString(kF)
          })]
        }), (KF || void 0 !== YF) && (0, oF.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [KF && (0, oF.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, oF.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * cF.xpIntoLevel / cF.xpForNextLevel + "%"
              }
            })
          }), void 0 !== YF && (0, oF.jsx)("span", {
            className: "AchievementLevelChipText",
            children: YF
          })]
        })]
      })
    }
  },
  44405: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF
    });
    const KF = 64;
    var sF = IF(1756),
      AF = IF(1322),
      uF = IF(5414),
      iF = IF(39278);
    async function bF(FF) {
      const cF = await AF.userContextManager.getCurrentUserContext(),
        IF = [];
      try {
        for (let AF = 0; AF < FF.length; AF += KF) {
          const iF = {
              achKeys: FF.slice(AF, AF + KF)
            },
            bF = await sF.d.makeSocialApiRequest("/social/claim-achievements", cF, iF, {
              retries: 0
            });
          if (IF.push(...bF.achClaimed), bF.achPass) {
            const {
              achPassSeasonId: FF,
              achPassXp: IF,
              achPassGainedXp: KF
            } = bF.achPass;
            uF.e.noteClaimedXp(cF, FF, IF, KF)
          }
        }
      } finally {
        (0, iF.g)()
      }
      return IF
    }
  },
  44370: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => GF,
      g: () => rF
    });
    var KF = IF(83),
      sF = IF(1756),
      AF = IF(1322),
      uF = IF(39278);
    let iF = 0;
    const bF = new Set;

    function oF(FF) {
      iF = FF;
      for (const cF of bF) cF()
    }

    function rF() {
      const [FF, cF] = (0, KF.useState)(iF > 0);
      return (0, KF.useEffect)((() => {
        const FF = () => {
          cF(iF > 0)
        };
        return FF(), bF.add(FF), () => {
          bF.delete(FF)
        }
      }), []), FF
    }
    async function GF(FF) {
      oF(iF + 1);
      try {
        const cF = {
            achKeys: [...FF]
          },
          IF = await sF.d.makeSocialApiRequest("/social/set-achievement-showcase", await AF.userContextManager.getCurrentUserContext(), cF, {
            retries: 0
          });
        return (0, uF.g)(), IF.achShowcase
      } finally {
        oF(iF - 1)
      }
    }
  },
  44394: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      h: () => AF
    });
    var KF = IF(39251);

    function sF(FF, cF) {
      let IF = 0;
      for (const AF in FF.unlocks) {
        var sF;
        (null === (sF = (0, KF.l)(AF)) || void 0 === sF ? void 0 : sF.scope) === cF && IF++
      }
      return IF
    }

    function AF(FF) {
      const {
        creatorSet: cF
      } = FF, IF = [];
      if (cF) {
        const {
          scope: AF,
          name: uF
        } = cF.game, iF = cF.achievements.map((cF => {
          const IF = (0, KF.d)(AF, cF.id),
            sF = Object.hasOwn(FF.unlocks, IF) ? FF.unlocks[IF] : null,
            uF = Object.hasOwn(FF.counters, IF) ? FF.counters[IF] : 0;
          return {
            key: IF,
            scope: AF,
            id: cF.id,
            title: cF.title,
            description: cF.description,
            unlockedAt: sF,
            progress: null === sF && void 0 !== cF.target ? {
              value: Math.min(uF, cF.target),
              target: cF.target
            } : null
          }
        }));
        IF.push({
          scope: AF,
          name: uF,
          current: !0,
          unlocked: sF(FF, AF),
          total: iF.length,
          achievements: [...iF.filter((FF => null !== FF.unlockedAt)), ...iF.filter((FF => null === FF.unlockedAt))]
        })
      }
      for (const KF of FF.creatorGames) KF.scope !== (null === cF || void 0 === cF ? void 0 : cF.game.scope) && IF.push({
        scope: KF.scope,
        name: KF.name,
        current: !1,
        unlocked: sF(FF, KF.scope),
        total: null,
        achievements: []
      });
      return IF
    }

    function uF(FF, cF) {
      const IF = (0, KF.l)(cF);
      if (!IF || !(0, KF.h)(IF.scope)) return null;
      const [sF] = AF(FF), uF = null !== sF && void 0 !== sF && sF.current && sF.scope === IF.scope ? sF.achievements.find((FF => FF.key === cF)) : void 0;
      return uF ? {
        ...uF,
        gameName: sF.name
      } : null
    }
  },
  44400: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      i: () => rF,
      k: () => GF
    });
    var KF = IF(83),
      sF = IF(39247),
      AF = IF(44305),
      uF = IF(44405),
      iF = IF(44370),
      bF = IF(44340);
    const oF = {
        saveShowcase: iF.c,
        claim: uF.c
      },
      rF = {
        achAll: !0
      };

    function GF(FF, cF) {
      const [IF, uF] = (0, KF.useState)(null), iF = (0, KF.useRef)(FF);
      (0, KF.useEffect)((() => {
        iF.current = FF
      }), [FF]);
      const oF = (0, KF.useMemo)((() => {
        var cF;
        if (null === FF || void 0 === FF || !FF.achView || !FF.achAll) return null;
        const KF = (null === IF || void 0 === IF ? void 0 : IF.over) === FF ? IF : null,
          uF = null === (cF = FF.achOwnClaimable) || void 0 === cF ? void 0 : cF.filter((FF => !(null !== KF && void 0 !== KF && KF.claimed.includes(FF))));
        let iF;
        if (uF && FF.achOwnAll) iF = function(FF, cF, IF) {
          var KF;
          const sF = {
            ...cF.achClaims
          };
          for (const AF of Object.keys(cF.achUnlocks)) Object.hasOwn(sF, AF) || IF.includes(AF) || (sF[AF] = 0);
          return (0, AF.b)({
            hasRecord: (null !== (KF = FF.achView.achXp) && void 0 !== KF ? KF : 0) > 0 || Object.keys(cF.achUnlocks).length > 0,
            releasedScopes: FF.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: cF.achUnlocks,
            claims: sF,
            counters: cF.achCounters,
            showcase: FF.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(FF, FF.achOwnAll, uF);
        else {
          const cF = (0, bF.b)(FF.achView, FF.achAll, FF.achReleasedScopes);
          iF = uF ? function(FF, cF) {
            const IF = {
              ...FF.claims
            };
            for (const sF of cF) delete IF[sF];
            const KF = cF.filter((FF => sF.e.isClaimableIn(FF, [])));
            return {
              ...FF,
              hasRecord: FF.xp > 0 || Object.keys(FF.unlocks).length > 0,
              claims: IF,
              unclaimed: cF,
              claimable: KF
            }
          }(cF, uF) : cF
        }
        return null !== KF && void 0 !== KF && KF.showcase ? {
          ...iF,
          showcase: KF.showcase
        } : iF
      }), [FF, IF]);
      if (!cF) return {
        snapshot: oF,
        saveShowcase: null,
        claims: null
      };
      const rF = FF => {
          const cF = iF.current;
          cF && uF((IF => FF((null === IF || void 0 === IF ? void 0 : IF.over) === cF ? IF : {
            over: cF,
            showcase: null,
            claimed: []
          })))
        },
        GF = async FF => {
          if (FF.length > 0) {
            const IF = await cF.claim(FF);
            rF((FF => ({
              ...FF,
              claimed: [...FF.claimed, ...IF]
            })))
          }
        };
      return {
        snapshot: oF,
        saveShowcase: async FF => {
          const IF = await cF.saveShowcase(FF);
          rF((FF => ({
            ...FF,
            showcase: IF
          })))
        },
        claims: {
          claim: GF,
          claimAll: () => {
            var FF;
            return GF(null !== (FF = null === oF || void 0 === oF ? void 0 : oF.claimable) && void 0 !== FF ? FF : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);