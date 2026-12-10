export const id = 314;
export const ids = [314];
export const modules = {
  42312: (ff, tf, If) => {
    If.d(tf, {
      c: () => Kt
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(40044),
      Ef = If(1379),
      af = If(1686),
      df = If(6326),
      sf = If(42319),
      Df = If(40014),
      zf = If(40035),
      uf = If(1474);

    function Xf(ff) {
      let {
        badge: tf,
        rarities: If,
        picked: bf,
        onPick: ef,
        dragProps: nf,
        endsIn: af = null,
        caption: df = null
      } = ff;
      const {
        t: Xf,
        selectedLanguage: of
      } = (0, Ef.B)(), {
        face: Cf
      } = tf, wf = tf.tiers.length > 1, Uf = If.get(Cf.key), Jf = (0, sf.o)(tf), rf = null !== Jf, Tf = [(0, zf.B)(Xf, Cf), ...Uf ? [(0, zf.s)(Xf, of.code, Uf)] : [], ...rf ? [Xf("achievements:toClaimTag")] : [], ...af ? [(0, zf.n)(Xf, of.code, af)] : [], ...null !== df ? [df] : []].join(" \xb7 ");
      return (0, uf.jsxs)("button", {
        ...nf,
        type: "button",
        className: Lf()("AchievementCabinetBadge", {
          Picked: bf,
          ToClaim: rf
        }),
        "aria-pressed": bf,
        title: Tf,
        onClick: ff => {
          ef(ff.currentTarget)
        },
        children: [(0, uf.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, uf.jsx)(Df.e, {
            scope: Cf.scope,
            id: Cf.id,
            locked: null === Cf.unlockedAt,
            hidden: Cf.hidden,
            lockBadge: !1
          }), Jf && (0, uf.jsx)("span", {
            className: Lf()("AchievementCabinetBadgeClaim", {
              Here: Jf.here
            })
          }), af && (0, uf.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, zf.y)(Xf, of.code, af)
          }), wf && (0, uf.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: tf.tiers.map((ff => (0, uf.jsx)("span", {
              className: Lf()("AchievementCabinetBadgeTier", {
                Earned: null !== ff.unlockedAt,
                ToClaim: ff.toClaim
              })
            }, ff.key)))
          })]
        }), null !== df && (0, uf.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: df
        })]
      })
    }
    var of = If(1768), Cf = If(1651), wf = If(42332), Uf = If(42334), Jf = If(716), rf = If(125);
    const Tf = 5;

    function Of(ff, tf) {
      return null !== tf && ff.achName.toLowerCase() === tf.toLowerCase()
    }
    var kf = If(4994),
      Kf = If(4475),
      lf = If(1299),
      Bf = If(1990),
      Qf = If(42342);

    function Yf(ff) {
      let {
        friends: tf,
        achievementKey: If,
        companion: ef
      } = ff;
      const {
        t: nf,
        selectedLanguage: df
      } = (0, Ef.B)(), {
        userContext: sf
      } = (0, lf.c)(), [Df, zf] = (0, bf.useState)(null), [Xf, of] = (0, bf.useState)(null), Cf = (0, bf.useRef)(!0);
      (0, bf.useEffect)((() => (Cf.current = !0, () => {
        Cf.current = !1
      })), []);
      const wf = function(ff, tf, If) {
        const bf = (0, rf.c)(ff.achHeld, tf);
        if (!bf) return null;
        const ef = bf.achNamed.map((tf => ff.achFriends[tf]));
        null !== bf.achWith && (ef.push(ff.achFriends[bf.achWith]), ef.sort(((ff, tf) => ff.achName.localeCompare(tf.achName))));
        const Lf = ff => Of(ff, If),
          nf = ef.some(Lf),
          Ef = nf ? bf.achCount - 1 : bf.achCount;
        return 0 === Ef ? null : {
          count: Ef,
          named: ef.filter((ff => !Lf(ff))).slice(0, Tf),
          others: nf
        }
      }(tf, If, ef);
      if (!wf) return null;
      const Uf = (null === Df || void 0 === Df ? void 0 : Df.key) === If ? function(ff, tf) {
          return ff.filter((ff => !Of(ff, tf)))
        }(Df.friends, ef) : null,
        Jf = Uf && Uf.length > 0 ? Uf : null,
        kf = null !== Jf && void 0 !== Jf ? Jf : wf.named,
        Kf = Jf ? 0 : wf.count - wf.named.length,
        Yf = Jf ? Jf.length : wf.count;
      return (0, uf.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, uf.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, uf.jsx)(af.b, {
            name: "user-group"
          }), Af(nf, Yf.toLocaleString(df.code), 1 === Yf, wf.others)]
        }), kf.length > 0 && (0, uf.jsxs)("span", {
          className: Lf()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Jf
          }),
          children: [kf.map((ff => (0, uf.jsx)(Sf, {
            friend: ff
          }, ff.achName))), Kf > 0 && (0, uf.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Xf === If,
            onClick: () => {
              if (Xf === If) return;
              const ff = If;
              of(ff), (0, Qf.d)(sf, ff).then((tf => {
                Cf.current && tf && tf.length > 0 && zf({
                  key: ff,
                  friends: tf
                })
              })).catch((ff => {
                console.error("Failed to load an achievement's friends", ff), Cf.current && Bf.j.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Cf.current && of((tf => tf === ff ? null : tf))
              }))
            },
            children: nf("achievements:friendsMore", {
              count: Kf.toLocaleString(df.code)
            })
          })]
        })]
      })
    }

    function Af(ff, tf, If, bf) {
      return bf ? If ? ff("achievements:otherFriendsHaveOne") : ff("achievements:otherFriendsHaveMany", {
        count: tf
      }) : If ? ff("achievements:friendsHaveOne") : ff("achievements:friendsHaveMany", {
        count: tf
      })
    }

    function Sf(ff) {
      let {
        friend: tf
      } = ff;
      const If = (0, bf.useRef)(null);
      return (0, bf.useEffect)((() => () => {
        Kf.d.release(If)
      }), []), (0, uf.jsx)("button", {
        ref: If,
        type: "button",
        className: "AchievementFriendName",
        [Kf.g]: !0,
        onClick: () => {
          const ff = (0, kf.e)(tf.achName);
          Kf.d.toggle(If, {
            playerSocialPreview: null !== ff && void 0 !== ff ? ff : Vf(tf),
            isFriend: !0,
            showLocation: void 0 !== ff,
            anchor: If.current
          })
        },
        children: tf.achName
      })
    }

    function Vf(ff) {
      return {
        isError: !1,
        name: ff.achName,
        urlId: ff.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Jf.d,
        location: {
          status: "offline"
        }
      }
    }
    var jf = If(42346),
      Rf = If(42352),
      Pf = If(42354),
      yf = If(42358);

    function mf(ff) {
      let {
        badge: tf,
        snapshot: If,
        context: ef,
        shownKey: nf,
        onShowTier: Xf,
        onClose: Cf,
        nowMs: Jf
      } = ff;
      const {
        t: rf,
        selectedLanguage: Tf
      } = (0, Ef.B)(), Of = (0, sf.E)(tf, nf), kf = (0, sf.z)(tf, Of), Kf = null === Of.unlockedAt, lf = (0, zf.h)(rf, Of), Bf = Kf ? Of : tf.next, Qf = null === Bf || null === Bf.countsIn || Bf.hidden ? null : (0, zf.e)(rf, Bf.countsIn, Bf.scope, Bf.countsInMaxPerMinute), Af = ef.rarities.get(Of.key), Sf = Kf || Of.toClaim ? (0, zf.M)(rf, Tf.code, Of.xp) : null, Vf = (0, jf.j)(rf, Tf.code, Of, Jf), Rf = (0, bf.useRef)(null), Pf = (0, bf.useRef)(null), {
        after: mf
      } = (0, df.i)(Rf, "y", Of.key), Zf = (0, bf.useRef)(!0);
      return (0, bf.useEffect)((() => {
        var ff;
        null === nf || Zf.current || (null === (ff = Pf.current) || void 0 === ff || ff.focus());
        Zf.current = !1
      }), [nf]), (0, uf.jsxs)("div", {
        ref: Rf,
        className: Lf()("AchievementCabinetDetail", (0, Uf.g)(Of.difficulty), {
          MoreBelow: mf
        }),
        children: [(0, uf.jsx)(of.V, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: rf("notifications:close"),
          onClick: Cf,
          children: (0, uf.jsx)(af.b, {
            name: "xmark"
          })
        }), (0, uf.jsxs)("div", {
          ref: Pf,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, uf.jsx)(Df.e, {
            className: "AchievementCabinetDetailIcon",
            scope: Of.scope,
            id: Of.id,
            locked: Kf,
            hidden: Of.hidden
          }), (0, uf.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, uf.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, zf.B)(rf, Of)
            }), (0, uf.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, uf.jsx)("span", {
                children: (0, zf.u)(rf, Of.scope)
              }), Of.tier && (0, uf.jsx)("span", {
                children: (0, zf.x)(rf, Of.tier)
              }), (0, uf.jsx)(Uf.e, {
                difficulty: Of.difficulty
              }), null !== Sf && (0, uf.jsx)("span", {
                children: Sf
              }), Of.toClaim && (0, uf.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: rf("achievements:toClaimTag")
              }), null !== Vf && (0, uf.jsx)("span", {
                children: Vf
              })]
            })]
          })]
        }), (lf || null !== Qf) && (0, uf.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [lf, null !== Qf && (0, uf.jsx)(Nf, {
            text: Qf
          })]
        }), (0, uf.jsx)(hf, {
          view: Of
        }), Af && (0, uf.jsx)(yf.d, {
          rarity: Af
        }), null !== Of.companion && (0, uf.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, uf.jsx)(af.b, {
            name: "user-group"
          }), rf("achievements:earnedWith", {
            name: Of.companion
          })]
        }), ef.friends && (0, uf.jsx)(Yf, {
          friends: ef.friends,
          achievementKey: Of.key,
          companion: Of.companion
        }), (ef.claims || ef.saveShowcase) && (0, uf.jsxs)("div", {
          className: Lf()("AchievementCabinetDetailActions", {
            Hidden: Kf
          }),
          children: [ef.claims && (0, uf.jsx)(wf.f, {
            badge: tf,
            claims: ef.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== tf.face.unlockedAt && ef.saveShowcase && (0, uf.jsx)(Gf, {
            badge: tf,
            snapshot: If,
            save: ef.saveShowcase
          })]
        }), kf.length > 0 && (0, uf.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: kf.map((ff => (0, uf.jsx)("li", {
            children: (0, uf.jsx)(vf, {
              view: ff,
              next: ff === tf.next,
              onPick: () => {
                Xf(ff.key)
              }
            })
          }, ff.key)))
        })]
      })
    }

    function hf(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, Ef.B)();
      return null !== tf.unlockedAt ? (0, uf.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: tf.undated ? If("achievements:earned") : If("achievements:unlockedOn", {
          date: (0, zf.c)(bf.code, tf.unlockedAt)
        })
      }) : tf.hidden ? (0, uf.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: If("achievements:secretProgress")
      }) : tf.progress && (0, uf.jsx)(Pf.b, {
        value: tf.progress.value,
        target: tf.progress.target
      })
    }

    function vf(ff) {
      let {
        view: tf,
        next: If,
        onPick: bf
      } = ff;
      const {
        t: ef,
        selectedLanguage: nf
      } = (0, Ef.B)(), af = null === tf.unlockedAt, df = af ? (0, zf.M)(ef, nf.code, tf.xp) : tf.undated ? ef("achievements:earned") : (0, zf.c)(nf.code, tf.unlockedAt);
      return (0, uf.jsxs)("button", {
        type: "button",
        className: Lf()("AchievementCabinetTier", (0, Uf.g)(tf.difficulty), {
          Locked: af,
          Next: If
        }),
        onClick: bf,
        children: [(0, uf.jsx)(Df.e, {
          scope: tf.scope,
          id: tf.id,
          locked: af,
          hidden: tf.hidden,
          lockBadge: !1
        }), (0, uf.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, uf.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, uf.jsx)("span", {
              children: (0, zf.B)(ef, tf)
            }), (0, uf.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, uf.jsx)(Uf.e, {
                difficulty: tf.difficulty
              }), null !== df && (0, uf.jsxs)("span", {
                children: [df, tf.toClaim && (0, uf.jsxs)(uf.Fragment, {
                  children: [" \xb7 ", (0, uf.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: ef("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, uf.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, zf.h)(ef, tf)
          }), If && (0, uf.jsx)(hf, {
            view: tf
          })]
        })]
      })
    }

    function Nf(ff) {
      let {
        text: tf
      } = ff;
      return (0, uf.jsx)(Cf.c, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, uf.jsx)("div", {
          className: "CircleInfoTooltip",
          children: tf
        }),
        children: (0, uf.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": tf,
          children: (0, uf.jsx)(af.b, {
            name: "circle-question"
          })
        })
      })
    }

    function Gf(ff) {
      let {
        badge: tf,
        snapshot: If,
        save: ef
      } = ff;
      const {
        t: Lf
      } = (0, Ef.B)(), [df, Df] = (0, bf.useState)(!1), zf = (0, Rf.g)(), [Xf, wf] = (0, bf.useState)(null), Uf = ff => (0, sf.e)(tf, ff), Jf = If.showcase.some(Uf), rf = !Jf && If.showcase.length >= nf.e;
      return (0, uf.jsxs)(uf.Fragment, {
        children: [(0, uf.jsx)(Cf.c, {
          tooltipInner: Lf("achievements:showcaseFull"),
          hideTooltip: !rf,
          children: (0, uf.jsxs)(of.db, {
            className: "AchievementCabinetDetailAction",
            active: Jf,
            disabled: rf || df || zf,
            onClick: () => {
              const ff = tf.face.key;
              Df(!0), wf(null), ef(Jf ? If.showcase.filter((ff => !Uf(ff))) : [...If.showcase, ff]).catch((tf => {
                console.warn("Couldn't save the achievement showcase", tf), wf(ff)
              })).finally((() => {
                Df(!1)
              }))
            },
            children: [(0, uf.jsx)(af.b, {
              name: "star"
            }), Lf(Jf ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Xf === tf.face.key && (0, uf.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Lf("achievements:showcaseFailed")
        })]
      })
    }

    function Zf(ff) {
      let {
        groups: tf,
        rarities: If,
        picked: bf,
        onPick: ef,
        dragProps: Lf
      } = ff;
      const {
        t: nf,
        selectedLanguage: af
      } = (0, Ef.B)();
      return (0, uf.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, uf.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, uf.jsx)("span", {
            children: nf("achievements:limitedTime")
          })
        }), tf.map((ff => {
          var tf;
          let {
            set: Ef,
            badges: df
          } = ff;
          return (0, uf.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Ef && (0, uf.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, zf.u)(nf, Ef.scope)
            }), (0, uf.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: df.map((ff => {
                const tf = (0, jf.n)(ff.face.definition);
                return (0, uf.jsx)(Xf, {
                  badge: ff,
                  rarities: If,
                  picked: ff === bf,
                  onPick: tf => {
                    ef(ff.key, tf)
                  },
                  dragProps: Lf(ff),
                  caption: null === tf ? null : (0, zf.d)(af.code, tf)
                }, ff.key)
              }))
            })]
          }, null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.scope) && void 0 !== tf ? tf : "")
        }))]
      })
    }
    var xf = If(42367),
      Mf = If(42328),
      Wf = If(42378);

    function qf(ff) {
      let {
        snapshot: tf,
        sets: If,
        onPick: ef,
        onCreatorGames: nf
      } = ff;
      const {
        t: af
      } = (0, Ef.B)(), sf = (0, Wf.e)(tf), Df = (0, bf.useRef)(null), Xf = `${If.map((ff=>ff.scope)).join()}/${sf.length>0}`, {
        before: of,
        after: Cf
      } = (0, df.i)(Df, "x", Xf), wf = (ff, tf) => {
        const If = Df.current,
          bf = ff * If.clientWidth * .75,
          ef = (0, df.e)(If, "x", If.scrollLeft + bf),
          Lf = ff < 0 ? If.firstElementChild : If.lastElementChild;
        (ff < 0 ? !ef.before : !ef.after) && Lf instanceof HTMLElement && document.activeElement === tf && tf.matches(":focus-visible") && Lf.focus({
          preventScroll: !0
        }), If.scrollBy({
          left: bf,
          behavior: "smooth"
        })
      };
      return (0, uf.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [of && (0, uf.jsx)(gf, {
          direction: -1,
          onClick: wf
        }), (0, uf.jsxs)("div", {
          ref: Df,
          className: Lf()("AchievementSetPicker", {
            FadeBefore: of,
            FadeAfter: Cf
          }),
          children: [If.map((ff => {
            const If = (0, Mf.s)(tf, ff);
            return (0, uf.jsx)(pf, {
              name: (0, zf.u)(af, ff.scope),
              count: af("achievements:unlockedCount", {
                unlocked: If.unlocked,
                total: If.total
              }),
              toClaim: If.toClaim,
              mastered: If.mastered,
              onClick: () => {
                ef(ff.scope)
              }
            }, ff.scope)
          })), sf.length > 0 && (0, uf.jsx)(pf, {
            name: af("achievements:creatorGames"),
            count: af("achievements:creatorUnlockedCount", {
              count: sf.reduce(((ff, tf) => ff + tf.unlocked), 0)
            }),
            mastered: !1,
            onClick: nf
          })]
        }), Cf && (0, uf.jsx)(gf, {
          direction: 1,
          onClick: wf
        })]
      })
    }

    function gf(ff) {
      let {
        direction: tf,
        onClick: If
      } = ff;
      const {
        t: bf
      } = (0, Ef.B)();
      return (0, uf.jsx)("button", {
        type: "button",
        className: Lf()("AchievementSetPickerArrow", tf < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": bf(tf < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ff => {
          If(tf, ff.currentTarget)
        },
        children: (0, uf.jsx)(af.b, {
          name: tf < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function pf(ff) {
      let {
        name: tf,
        count: If,
        toClaim: bf = 0,
        mastered: ef,
        onClick: nf
      } = ff;
      const {
        t: af,
        selectedLanguage: df
      } = (0, Ef.B)(), sf = af("achievements:toClaim", {
        count: bf.toLocaleString(df.code)
      });
      return (0, uf.jsxs)("div", {
        ...(0, of.mb)({
          focusOnClick: !1
        }),
        className: Lf()("AchievementSetPickerChip", {
          Mastered: ef
        }),
        onClick: nf,
        children: [(0, uf.jsx)("span", {
          className: "AchievementSetPickerName",
          children: tf
        }), (0, uf.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: If
        }), bf > 0 && (0, uf.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: sf,
          "aria-label": sf,
          children: bf.toLocaleString(df.code)
        })]
      })
    }

    function Ff(ff, tf, If) {
      const bf = [...ff];
      return If < bf.length ? [bf[tf], bf[If]] = [bf[If], bf[tf]] : bf.push(...bf.splice(tf, 1)), bf
    }

    function Hf(ff, tf, If) {
      let bf;
      if ("shelf" === tf.from) {
        if (null === tf.badge.face.unlockedAt || "off" === If) return null;
        bf = function(ff, tf, If) {
          const bf = ff.findIndex((ff => (0, sf.e)(tf, ff))),
            ef = [...ff];
          return -1 !== bf ? (ef[bf] = tf.face.key, Ff(ef, bf, If)) : (If < ef.length ? ef[If] = tf.face.key : ef.push(tf.face.key), ef)
        }(ff, tf.badge, If)
      } else {
        if (tf.index < 0 || tf.index >= ff.length) return null;
        const {
          index: ef
        } = tf;
        bf = "off" === If ? ff.filter(((ff, tf) => tf !== ef)) : Ff(ff, ef, If)
      }
      return bf.length === ff.length && bf.every(((tf, If) => tf === ff[If])) || bf.length > nf.e ? null : bf
    }
    const ft = 400,
      tt = 8,
      It = 24,
      bt = 48,
      et = .84,
      Lt = 50,
      nt = "data-achievement-drop",
      Et = {
        phase: "idle"
      },
      dt = {
        type: "none"
      };

    function ct(ff, tf) {
      return {
        state: ff,
        effect: tf
      }
    }

    function st(ff) {
      return ct(Et, "dragging" === ff.phase ? {
        type: "cancel"
      } : "pending" === ff.phase ? {
        type: "release"
      } : dt)
    }

    function Dt(ff, tf, If) {
      return Math.hypot(tf - ff.startX, If - ff.startY) > tt
    }

    function zt(ff) {
      return String(ff)
    }
    var ut = If(11398);
    const Xt = 600,
      ot = 150;

    function Ct(ff, tf) {
      var If, bf, ef;
      return "off" === (ef = null === (If = document.elementFromPoint(ff, tf)) || void 0 === If || null === (bf = If.closest(`[${nt}]`)) || void 0 === bf ? void 0 : bf.getAttribute(nt)) || "row" === ef ? ef : null !== ef && void 0 !== ef && /^\d+$/.test(ef) ? Number(ef) : null
    }

    function wt(ff) {
      const tf = new AbortController;
      window.addEventListener("click", (If => {
        If.target instanceof Node && ff.contains(If.target) && (If.preventDefault(), If.stopPropagation()), tf.abort()
      }), {
        capture: !0,
        signal: tf.signal
      }), setTimeout((() => {
        tf.abort()
      }), Xt)
    }

    function Ut(ff, tf, If, bf, ef, Lf, nf) {
      let Ef, af = Et,
        df = 0,
        sf = 0,
        Df = null,
        zf = {
          x: ff.clientX,
          y: ff.clientY
        },
        uf = !1,
        Xf = !1;
      const of = new AbortController, Cf = ff.target instanceof Node && ff.target !== tf ? ff.target : null;
      null === Cf || void 0 === Cf || Cf.addEventListener("touchmove", ef, {
        passive: !1,
        signal: of.signal
      });
      const wf = () => {
          if (null === Df) return null;
          const ff = (tf = zf.x, If = zf.y, bf = Df.height, {
            x: tf,
            y: If - It - bf / 2
          });
          var tf, If, bf;
          Df.moveTo(ff.x, ff.y);
          const ef = Ct(ff.x, ff.y);
          return Xf = "number" === typeof ef || "row" === ef, "row" === ef ? null : ef
        },
        Uf = (ff, tf) => {
          zf = {
            x: ff,
            y: tf
          }, Lf().over(If, wf())
        },
        Jf = ff => {
          const tf = ff - sf;
          if (sf = ff, df = requestAnimationFrame(Jf), null === bf || !uf || Xf) return;
          const If = bf.getBoundingClientRect(),
            ef = bf.scrollTop;
          bf.scrollTop += function(ff, tf, If, bf) {
            const ef = Math.min(bt, (If - tf) / 3);
            if (ef <= 0) return 0;
            const Lf = ff < tf + ef ? -(tf + ef - ff) : ff > If - ef ? ff - (If - ef) : 0;
            if (0 === Lf) return 0;
            const nf = Math.ceil(et * Math.min(bf, Lt) * Math.min(1, Math.abs(Lf) / ef));
            return Math.sign(Lf) * nf
          }(zf.y, If.top, If.bottom, tf), bf.scrollTop !== ef && Uf(zf.x, zf.y)
        },
        rf = ff => {
          var If;
          clearTimeout(Ef), cancelAnimationFrame(df), of.abort(), null === (If = Df) || void 0 === If || If.remove(), Df = null, ff && wt(tf), nf()
        },
        Tf = ff => {
          switch (ff.type) {
            case "none":
              return;
            case "wait":
              return void(Ef = setTimeout((() => {
                Of({
                  type: "hold"
                })
              }), ft));
            case "release":
              return void rf(!1);
            case "pickUp":
              return ut.e.play("badgePickedUp"), Df = function(ff) {
                var tf, If;
                const bf = null !== (tf = ff.querySelector(".AchievementIcon")) && void 0 !== tf ? tf : ff,
                  ef = document.createElement("div");
                ef.className = "AchievementShowcaseTouchDragBadge", ef.style.fontSize = getComputedStyle(ff).fontSize, ef.append(bf.cloneNode(!0)), (null !== (If = ff.closest(".AchievementCabinetView")) && void 0 !== If ? If : document.body).append(ef);
                const Lf = ef.getBoundingClientRect();
                return {
                  height: Lf.height,
                  moveTo: (ff, tf) => {
                    ef.style.transform = `translate(${ff-Lf.left-Lf.width/2}px, ${tf-Lf.top-Lf.height/2}px)`
                  },
                  remove: () => {
                    ef.remove()
                  }
                }
              }(tf), Lf().pickUp(If), Uf(ff.x, ff.y), void(df = requestAnimationFrame((ff => {
                sf = ff, Jf(ff)
              })));
            case "drag":
              return uf = ff.moved, void Uf(ff.x, ff.y);
            case "drop": {
              zf = {
                x: ff.x,
                y: ff.y
              };
              const tf = wf();
              return rf(!0), void Lf().drop(If, tf)
            }
            case "cancel":
              return rf(!0), void Lf().cancel();
            case "tap":
              return rf(!1), Lf().cancel(), tf.click(), void wt(tf)
          }
        },
        Of = ff => {
          const tf = function(ff, tf) {
            switch (tf.type) {
              case "press": {
                if ("idle" !== ff.phase) return ct(ff, dt);
                const {
                  pointerId: If,
                  x: bf,
                  y: ef
                } = tf;
                return ct({
                  phase: "pending",
                  pointerId: If,
                  startX: bf,
                  startY: ef,
                  x: bf,
                  y: ef
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ff.phase || tf.pointerId === ff.pointerId ? ct(ff, dt) : st(ff);
              case "move": {
                if ("idle" === ff.phase || tf.pointerId !== ff.pointerId) return ct(ff, dt);
                const {
                  x: If,
                  y: bf
                } = tf;
                if ("pending" === ff.phase) return Dt(ff, If, bf) ? st(ff) : ct({
                  ...ff,
                  x: If,
                  y: bf
                }, dt);
                const ef = ff.moved || Dt(ff, If, bf);
                return ct({
                  ...ff,
                  moved: ef
                }, {
                  type: "drag",
                  x: If,
                  y: bf,
                  moved: ef
                })
              }
              case "hold":
                return "pending" !== ff.phase ? ct(ff, dt) : ct({
                  phase: "dragging",
                  pointerId: ff.pointerId,
                  startX: ff.startX,
                  startY: ff.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: ff.x,
                  y: ff.y
                });
              case "up":
                return "idle" === ff.phase || tf.pointerId !== ff.pointerId ? ct(ff, dt) : "pending" === ff.phase ? ct(Et, {
                  type: "release"
                }) : ct(Et, ff.moved || Dt(ff, tf.x, tf.y) ? {
                  type: "drop",
                  x: tf.x,
                  y: tf.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ff.phase || void 0 !== tf.pointerId && tf.pointerId !== ff.pointerId ? ct(ff, dt) : st(ff)
            }
          }(af, ff);
          af = tf.state, Tf(tf.effect)
        },
        {
          signal: kf
        } = of;
      return window.addEventListener("pointerdown", (ff => {
        Of({
          type: "pointerDown",
          pointerId: ff.pointerId
        })
      }), {
        capture: !0,
        signal: kf
      }), window.addEventListener("pointermove", (ff => {
        Of({
          type: "move",
          pointerId: ff.pointerId,
          x: ff.clientX,
          y: ff.clientY
        })
      }), {
        signal: kf
      }), window.addEventListener("pointerup", (ff => {
        Of({
          type: "up",
          pointerId: ff.pointerId,
          x: ff.clientX,
          y: ff.clientY
        })
      }), {
        signal: kf
      }), window.addEventListener("pointercancel", (ff => {
        Of({
          type: "cancel",
          pointerId: ff.pointerId
        })
      }), {
        signal: kf
      }), window.addEventListener("contextmenu", (ff => {
        ff.preventDefault()
      }), {
        capture: !0,
        signal: kf
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Of({
          type: "cancel"
        })
      }), {
        signal: kf
      }), window.addEventListener("blur", (() => {
        Of({
          type: "cancel"
        })
      }), {
        signal: kf
      }), Of({
        type: "press",
        pointerId: ff.pointerId,
        x: ff.clientX,
        y: ff.clientY
      }), {
        dispatch: Of,
        dragging: () => "dragging" === af.phase
      }
    }

    function Jt(ff, tf, If) {
      const [ef, Lf] = (0, bf.useState)(null), [nf, Ef] = (0, bf.useState)(null), [af, df] = (0, bf.useState)((() => window.matchMedia("(pointer: fine)").matches)), sf = (0, bf.useRef)(void 0), Df = () => {
        clearTimeout(sf.current), Lf(null), Ef(null)
      }, zf = function(ff, tf) {
        const If = (0, bf.useRef)(tf);
        If.current = tf;
        const ef = (0, bf.useRef)(null),
          Lf = (0, bf.useCallback)((() => {
            var ff;
            null === (ff = ef.current) || void 0 === ff || ff.dispatch({
              type: "cancel"
            })
          }), []);
        (0, bf.useEffect)((() => Lf), [Lf]);
        const nf = (0, bf.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, bf.useEffect)((() => {
          const tf = ff.current;
          if (null === tf) return;
          const If = new AbortController,
            {
              signal: bf
            } = If;
          return tf.addEventListener("scroll", (() => {
            nf.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: bf
          }), tf.addEventListener("pointercancel", (() => {
            nf.current.swiped = !0
          }), {
            signal: bf
          }), window.addEventListener("pointerup", (() => {
            nf.current.swiped = !1
          }), {
            signal: bf
          }), () => {
            If.abort()
          }
        }), [ff]);
        const Ef = (0, bf.useCallback)((ff => {
            var tf;
            null !== (tf = ef.current) && void 0 !== tf && tf.dragging() && ff.cancelable && ff.preventDefault()
          }), []),
          af = (0, bf.useCallback)((ff => {
            null === ff || void 0 === ff || ff.addEventListener("touchmove", Ef, {
              passive: !1
            })
          }), [Ef]);
        return {
          press: (tf, bf, Lf) => {
            if (!tf.isPrimary || null !== ef.current) return;
            if (nf.current.swiped && performance.now() - nf.current.lastScrollAt < ot) return;
            const af = Ut(tf, bf, Lf, ff.current, Ef, (() => If.current), (() => {
              ef.current === af && (ef.current = null)
            }));
            ef.current = af
          },
          cancel: Lf,
          scrollBlocker: af
        }
      }(If, {
        pickUp: Lf,
        over: (tf, If) => {
          Ef(null !== If && null !== Hf(ff, tf, If) ? If : null)
        },
        drop: (If, bf) => {
          const ef = null === bf ? null : Hf(ff, If, bf);
          Df(), null !== ef && (null === tf || void 0 === tf || tf(ef))
        },
        cancel: Df
      }), uf = ff.join("\n"), {
        cancel: Xf
      } = zf;
      (0, bf.useEffect)((() => {
        Xf(), clearTimeout(sf.current), Lf(null), Ef(null)
      }), [uf, Xf]);
      const of = tf => null === ef ? null : Hf(ff, ef, tf), Cf = ff => ({
        [nt]: zt(ff),
        onDragOver: tf => {
          tf.stopPropagation(), null !== of(ff) ? (tf.preventDefault(), tf.dataTransfer.dropEffect = "move", Ef(ff)) : Ef(null)
        },
        onDragLeave: tf => {
          (function(ff) {
            const {
              relatedTarget: tf,
              currentTarget: If,
              clientX: bf,
              clientY: ef
            } = ff;
            if (tf instanceof Node) return !If.contains(tf);
            const Lf = If.getBoundingClientRect();
            return bf < Lf.left || bf >= Lf.right || ef < Lf.top || ef >= Lf.bottom
          })(tf) && Ef((tf => tf === ff ? null : tf))
        },
        onDrop: If => {
          If.preventDefault(), If.stopPropagation();
          const bf = of(ff);
          Df(), null !== bf && (null === tf || void 0 === tf || tf(bf))
        }
      }), wf = ff => ({
        ref: zf.scrollBlocker,
        draggable: af,
        onPointerDown: tf => {
          df("mouse" === tf.pointerType), "mouse" !== tf.pointerType && zf.press(tf.nativeEvent, tf.currentTarget, ff)
        },
        onDragStart: tf => {
          ! function(ff) {
            ff.dataTransfer.effectAllowed = "move", ff.dataTransfer.setData("text/plain", "")
          }(tf), clearTimeout(sf.current), sf.current = setTimeout((() => {
            Lf(ff)
          }))
        },
        onDragEnd: Df
      });
      return {
        shelfBadge: ff => null !== tf && null !== ff.face.unlockedAt ? wf({
          from: "shelf",
          badge: ff
        }) : void 0,
        slot: (ff, If) => ({
          props: null === tf ? {} : {
            ...If ? wf({
              from: "showcase",
              index: ff
            }) : {},
            ...Cf(ff)
          },
          dragged: "showcase" === (null === ef || void 0 === ef ? void 0 : ef.from) && ef.index === ff,
          target: null !== of(ff),
          over: nf === ff
        }),
        row: () => null === tf ? {} : {
          [nt]: zt("row"),
          onDragOver: ff => {
            ff.stopPropagation(), Ef(null)
          },
          onDrop: ff => {
            ff.stopPropagation()
          }
        },
        off: () => null === tf ? {} : Cf("off")
      }
    }
    const rt = "(max-width: 600px)",
      Tt = .6,
      Ot = 120;

    function kt(ff, tf) {
      return tf.offsetHeight + (parseFloat(getComputedStyle(ff).rowGap) || 0)
    }

    function Kt(ff) {
      let {
        snapshot: tf,
        context: If,
        openOnKey: ef = null
      } = ff;
      const {
        t: of,
        selectedLanguage: Cf
      } = (0, Ef.B)(), [wf, Uf] = (0, bf.useState)(null), Jf = (0, bf.useRef)(new Map), rf = (0, bf.useRef)(null), Tf = (0, bf.useRef)(null), Of = (0, bf.useRef)(null), kf = (0, bf.useRef)(null), Kf = (0, bf.useRef)(null), lf = (0, jf.s)(tf.shown.sets), Bf = (0, bf.useMemo)((() => (0, sf.p)(tf, lf)), [tf, lf]), Qf = Bf.map((ff => ff.scope)).join(), Yf = void 0 === tf.otherPlayer || null !== If.saveShowcase, Af = function(ff, tf) {
        const [If, ef] = (0, bf.useState)(null), Lf = tf && !1 !== If, {
          cabinet: nf,
          column: Ef,
          showcase: af,
          shelves: df
        } = ff;
        (0, bf.useLayoutEffect)((() => {
          const ff = nf.current,
            tf = Ef.current,
            If = af.current;
          if (null === ff || null === tf || null === If) return;
          const bf = () => {
            const bf = window.matchMedia(rt).matches ? ff.clientHeight * Tt : 0;
            ef(tf.clientHeight - bf - kt(tf, If) >= Ot)
          };
          bf();
          const Lf = new ResizeObserver(bf);
          return Lf.observe(tf), Lf.observe(If), () => {
            Lf.disconnect()
          }
        }), [nf, Ef, af, Lf]);
        const sf = (0, bf.useRef)(null);
        return (0, bf.useLayoutEffect)((() => {
          if (null === If) return;
          const ff = sf.current;
          if (sf.current = Lf, !1 !== ff || !Lf) return;
          const tf = Ef.current,
            bf = af.current,
            ef = df.current,
            nf = null === ef || void 0 === ef ? void 0 : ef.querySelector(".AchievementCabinetBadge.Picked");
          if (tf && bf && ef && nf) {
            const ff = nf.getBoundingClientRect(),
              If = ef.getBoundingClientRect().top - ff.top;
            If > 0 && If < kt(tf, bf) + ff.height && (ef.scrollTop -= If)
          }
        }), [Ef, af, df, Lf, If]), Lf
      }({
        cabinet: Kf,
        column: Of,
        showcase: kf,
        shelves: Tf
      }, Yf && tf.showcase.length > 0), Sf = (0, bf.useMemo)((() => (0, jf.f)(tf, lf)), [tf, lf]), {
        after: Vf
      } = (0, df.i)(Tf, "y", `${Qf}|${Af}|${Sf.length>0}`), {
        saveShowcase: Pf
      } = If, yf = (0, Rf.g)(), hf = Jt(tf.showcase, Pf && !yf ? ff => {
        Pf(ff).catch((ff => {
          console.warn("Couldn't save the achievement showcase", ff)
        }))
      } : null, Tf), vf = (0, bf.useMemo)((() => Bf.map((ff => ({
        set: ff,
        badges: (0, sf.C)(tf, ff, lf),
        mastered: (0, Mf.s)(tf, ff, lf).mastered,
        retiresAtMs: (0, jf.q)(ff)
      })))), [tf, Bf, lf]), Nf = (0, bf.useMemo)((() => [...vf, ...Sf].flatMap((ff => ff.badges))), [vf, Sf]), [Gf] = (0, bf.useState)((() => null !== ef && (0, sf.k)(Nf, ef) ? ef : null)), [Wf, gf] = (0, bf.useState)((() => {
        const ff = null === Gf ? null : (0, sf.k)(Nf, Gf);
        return null === Gf || null === ff || ff.face.key === Gf ? null : {
          badgeKey: ff.key,
          tierKey: Gf
        }
      })), [pf, Ff] = (0, bf.useState)(null !== Gf), [Hf, ft] = (0, bf.useState)((() => ({
        withRecord: tf.hasRecord,
        key: null !== Gf && void 0 !== Gf ? Gf : (0, sf.v)(tf, vf[0].badges)
      })));
      !Hf.withRecord && tf.hasRecord && ft({
        withRecord: !0,
        key: null !== Gf && void 0 !== Gf ? Gf : (0, sf.v)(tf, vf[0].badges)
      }), (0, bf.useEffect)((() => {
        if (null === Gf) return;
        const ff = requestAnimationFrame((() => {
          var ff;
          const tf = null === (ff = Tf.current) || void 0 === ff ? void 0 : ff.querySelector(".AchievementCabinetBadge.Picked");
          null === tf || void 0 === tf || tf.scrollIntoView({
            block: window.matchMedia(rt).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ff)
        }
      }), []);
      const tt = null !== wf && void 0 !== wf ? wf : Hf.key,
        It = null === tt ? null : (0, sf.k)(Nf, tt),
        bt = (ff, tf) => {
          Uf(ff), gf(null), Ff(!0), null !== tf && window.matchMedia(rt).matches && requestAnimationFrame((() => {
            tf.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        et = Yf && (0, uf.jsxs)("div", {
          ...hf.row(),
          ref: kf,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: nf.e
          }, ((ff, If) => {
            const bf = If < tf.showcase.length ? (0, Mf.h)(tf, tf.showcase[If]) : null,
              ef = hf.slot(If, null !== bf),
              nf = {
                ...ef.props,
                className: Lf()("AchievementCabinetShowcaseSlot", {
                  Dragged: ef.dragged,
                  DropTarget: ef.target,
                  DropOver: ef.over
                })
              };
            return bf ? (0, uf.jsx)("button", {
              ...nf,
              type: "button",
              onClick: ff => {
                bt(bf.key, Af ? null : ff.currentTarget)
              },
              children: (0, uf.jsx)(Df.e, {
                scope: bf.scope,
                id: bf.id,
                locked: !1
              })
            }, If) : (0, uf.jsx)("span", {
              ...nf
            }, If)
          })), (0, uf.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: of("achievements:showcaseLabel")
          })]
        });
      return (0, uf.jsxs)("div", {
        ref: Kf,
        className: Lf()("AchievementCabinetView", {
          SheetOpen: pf && null !== It
        }),
        children: [(0, uf.jsx)(qf, {
          snapshot: tf,
          sets: Bf,
          onPick: ff => {
            var tf, If, bf;
            const ef = vf.find((tf => tf.set.scope === ff)).badges,
              Lf = null !== (tf = (0, sf.s)(ef)) && void 0 !== tf ? tf : null === (If = ef[0]) || void 0 === If ? void 0 : If.key;
            Lf && (Uf(Lf), gf(null)), Ff(!1), null === (bf = Jf.current.get(ff)) || void 0 === bf || bf.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var ff;
            Ff(!1), null === (ff = rf.current) || void 0 === ff || ff.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, uf.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, uf.jsxs)("div", {
            ...hf.off(),
            ref: Of,
            className: "AchievementCabinetShelvesColumn",
            children: [Af && et, (0, uf.jsxs)("div", {
              ref: Tf,
              className: Lf()("AchievementCabinetShelves", {
                MoreBelow: Vf
              }),
              children: [!Af && et, vf.map((ff => {
                let {
                  set: bf,
                  badges: ef,
                  mastered: Lf,
                  retiresAtMs: nf
                } = ff;
                const Ef = (0, Mf.m)(tf, bf.scope),
                  df = null === nf || Lf ? null : (0, jf.b)(nf, lf);
                return (0, uf.jsxs)("section", {
                  ref: ff => {
                    ff ? Jf.current.set(bf.scope, ff) : Jf.current.delete(bf.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, uf.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [Lf && (0, uf.jsx)(af.b, {
                      name: "crown"
                    }), (0, uf.jsx)("span", {
                      children: (0, zf.u)(of, bf.scope)
                    }), Ef > 0 && (0, uf.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === Ef ? of("achievements:secretsEarnedOne") : of("achievements:secretsEarnedMany", {
                        count: Ef.toLocaleString(Cf.code)
                      })
                    }), df && (0, uf.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, zf.n)(of, Cf.code, df)
                    })]
                  }), (0, uf.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: ef.map((ff => {
                      const tf = (0, jf.e)(ff, lf);
                      return (0, uf.jsx)(Xf, {
                        badge: ff,
                        rarities: If.rarities,
                        picked: ff === It,
                        onPick: tf => {
                          bt(ff.key, tf)
                        },
                        dragProps: hf.shelfBadge(ff),
                        endsIn: null === tf || tf === nf ? null : (0, jf.b)(tf, lf)
                      }, ff.key)
                    }))
                  })]
                }, bf.scope)
              })), Sf.length > 0 && (0, uf.jsx)(Zf, {
                groups: Sf,
                rarities: If.rarities,
                picked: It,
                onPick: bt,
                dragProps: hf.shelfBadge
              }), (0, uf.jsx)("div", {
                ref: rf,
                children: (0, uf.jsx)(xf.c, {
                  snapshot: tf
                })
              }), (0, uf.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), It && (0, uf.jsx)(mf, {
            badge: It,
            snapshot: tf,
            context: If,
            shownKey: (null === Wf || void 0 === Wf ? void 0 : Wf.badgeKey) === It.key ? Wf.tierKey : null,
            onShowTier: ff => {
              gf({
                badgeKey: It.key,
                tierKey: ff
              })
            },
            onClose: () => {
              Ff(!1)
            },
            nowMs: lf
          }, It.key)]
        })]
      })
    }
  },
  42332: (ff, tf, If) => {
    If.d(tf, {
      d: () => Df,
      f: () => sf,
      g: () => df
    });
    var bf = If(77),
      ef = If(1379),
      Lf = If(1768),
      nf = If(42319),
      Ef = If(40035),
      af = If(1474);

    function df(ff) {
      const [tf, If] = (0, bf.useState)(null), [ef, Lf] = (0, bf.useState)(null);
      return {
        claiming: tf === ff,
        failed: ef === ff,
        send: tf => {
          If(ff), Lf(null), tf().catch((tf => {
            console.warn("Couldn't claim achievements", tf), Lf(ff)
          })).finally((() => {
            If((tf => tf === ff ? null : tf))
          }))
        }
      }
    }

    function sf(ff) {
      let {
        badge: tf,
        claims: If,
        className: bf,
        failedClassName: sf
      } = ff;
      const {
        t: Df,
        selectedLanguage: zf
      } = (0, ef.B)(), uf = df(tf.key), Xf = (0, nf.o)(tf);
      return Xf ? Xf.here ? (0, af.jsxs)(af.Fragment, {
        children: [(0, af.jsx)(Lf.q, {
          className: bf,
          disabled: uf.claiming,
          onClick: () => {
            uf.send((() => If.claim(Xf.keys)))
          },
          children: [Df("achievements:claim"), ...(0, Ef.G)(Df, zf.code, Xf.xp, Xf.rewards)].join(" \xb7 ")
        }), uf.failed && (0, af.jsx)("span", {
          className: sf,
          children: Df("achievements:claimFailed")
        })]
      }) : (0, af.jsx)(Lf.q, {
        className: bf,
        disabled: !0,
        children: Df("achievements:claimIn", {
          game: (0, Ef.u)(Df, tf.face.scope)
        })
      }) : null
    }

    function Df(ff) {
      let {
        snapshot: tf,
        claims: If,
        className: bf,
        failedClassName: nf
      } = ff;
      const {
        t: Ef,
        selectedLanguage: sf
      } = (0, ef.B)(), Df = df("all"), zf = tf.claimable.length;
      return 0 === zf ? null : (0, af.jsxs)(af.Fragment, {
        children: [(0, af.jsx)(Lf.q, {
          className: bf,
          disabled: Df.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(zf)
          },
          onClick: () => {
            Df.send(If.claimAll)
          },
          children: Ef("achievements:claimAll", {
            count: zf.toLocaleString(sf.code)
          })
        }), Df.failed && (0, af.jsx)("span", {
          className: nf,
          children: Ef("achievements:claimFailed")
        })]
      })
    }
  },
  42367: (ff, tf, If) => {
    If.d(tf, {
      c: () => uf,
      d: () => Df
    });
    If(42374);
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(40014),
      Ef = If(42354),
      af = If(40035),
      df = If(42378),
      sf = If(1474);

    function Df() {
      const {
        t: ff
      } = (0, Lf.B)();
      return (0, sf.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ff("achievements:unverifiedHint"),
        children: ff("achievements:unverified")
      })
    }

    function zf(ff) {
      let {
        snapshot: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, Lf.B)(), nf = bf.code, Ef = (0, df.e)(tf);
      return (0, sf.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, sf.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Ef.length ? If("achievements:creatorGamesEmpty") : If("achievements:creatorGamesNotice")
        }), Ef.map((ff => (0, sf.jsxs)("section", {
          className: ef()("AchievementCreatorGame", {
            Current: ff.current
          }),
          children: [(0, sf.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, sf.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ff.name
            }), (0, sf.jsx)(Df, {}), (0, sf.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ff.total ? If("achievements:creatorUnlockedCount", {
                count: ff.unlocked.toLocaleString(nf)
              }) : If("achievements:unlockedCount", {
                unlocked: ff.unlocked.toLocaleString(nf),
                total: ff.total.toLocaleString(nf)
              })
            })]
          }), ff.achievements.map((ff => (0, sf.jsx)(Xf, {
            view: ff
          }, ff.key)))]
        }, ff.scope)))]
      })
    }

    function uf(ff) {
      let {
        snapshot: tf
      } = ff;
      const {
        t: If
      } = (0, Lf.B)();
      return 0 === (0, df.e)(tf).length ? null : (0, sf.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, sf.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: If("achievements:creatorGames")
        }), (0, sf.jsx)(zf, {
          snapshot: tf
        })]
      })
    }

    function Xf(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, Lf.B)(), df = null === tf.unlockedAt;
      return (0, sf.jsxs)("div", {
        className: ef()("AchievementRow", {
          Locked: df
        }),
        children: [(0, sf.jsx)(nf.e, {
          className: "AchievementRowIcon",
          scope: tf.scope,
          id: tf.id,
          locked: df
        }), (0, sf.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, sf.jsx)("span", {
            className: "AchievementRowTitle",
            children: tf.title
          }), (0, sf.jsx)("span", {
            className: "AchievementRowDescription",
            children: tf.description
          }), (0, sf.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [tf.progress && (0, sf.jsx)(Ef.b, {
              value: tf.progress.value,
              target: tf.progress.target
            }), null !== tf.unlockedAt && (0, sf.jsx)("span", {
              children: If("achievements:unlockedOn", {
                date: (0, af.c)(bf.code, tf.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  42387: (ff, tf, If) => {
    If.d(tf, {
      c: () => sf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(40063),
      nf = If(1379),
      Ef = If(1686),
      af = If(40035),
      df = If(1474);

    function sf(ff) {
      let {
        level: tf,
        totalXp: If,
        wide: bf = !1
      } = ff;
      const {
        t: sf,
        selectedLanguage: Df
      } = (0, nf.B)();
      if (!Lf.d) return null;
      const zf = Df.code,
        uf = (0, af.O)(sf, zf, tf);
      let Xf;
      return bf ? Xf = uf : void 0 !== If && (Xf = sf("achievements:xp", {
        xp: If.toLocaleString(zf)
      })), (0, df.jsxs)("div", {
        className: ef()("AchievementLevelChip", {
          Wide: bf
        }),
        title: uf,
        children: [(0, df.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Lf.e)(tf.level)
          },
          children: [(0, df.jsx)(Ef.b, {
            name: "trophy"
          }), sf("achievements:accountLevel", {
            level: tf.level.toLocaleString(zf)
          })]
        }), (bf || void 0 !== Xf) && (0, df.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [bf && (0, df.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, df.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * tf.xpIntoLevel / tf.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Xf && (0, df.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Xf
          })]
        })]
      })
    }
  },
  42402: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    const bf = 64;
    var ef = If(1827),
      Lf = If(1303),
      nf = If(4820),
      Ef = If(40050);
    async function af(ff) {
      const tf = await Lf.userContextManager.getCurrentUserContext(),
        If = [];
      try {
        for (let Lf = 0; Lf < ff.length; Lf += bf) {
          const Ef = {
              achKeys: ff.slice(Lf, Lf + bf)
            },
            af = await ef.d.makeSocialApiRequest("/social/claim-achievements", tf, Ef, {
              retries: 0
            });
          if (If.push(...af.achClaimed), af.achPass) {
            const {
              achPassSeasonId: ff,
              achPassXp: If,
              achPassGainedXp: bf
            } = af.achPass;
            nf.c.noteClaimedXp(tf, ff, If, bf)
          }
        }
      } finally {
        (0, Ef.g)()
      }
      return If
    }
  },
  42352: (ff, tf, If) => {
    If.d(tf, {
      e: () => Df,
      g: () => sf
    });
    var bf = If(77),
      ef = If(1827),
      Lf = If(1303),
      nf = If(40050);
    let Ef = 0;
    const af = new Set;

    function df(ff) {
      Ef = ff;
      for (const tf of af) tf()
    }

    function sf() {
      const [ff, tf] = (0, bf.useState)(Ef > 0);
      return (0, bf.useEffect)((() => {
        const ff = () => {
          tf(Ef > 0)
        };
        return ff(), af.add(ff), () => {
          af.delete(ff)
        }
      }), []), ff
    }
    async function Df(ff) {
      df(Ef + 1);
      try {
        const tf = {
            achKeys: [...ff]
          },
          If = await ef.d.makeSocialApiRequest("/social/set-achievement-showcase", await Lf.userContextManager.getCurrentUserContext(), tf, {
            retries: 0
          });
        return (0, nf.g)(), If.achShowcase
      } finally {
        df(Ef - 1)
      }
    }
  },
  42378: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => Lf
    });
    var bf = If(4145);

    function ef(ff, tf) {
      let If = 0;
      for (const Lf in ff.unlocks) {
        var ef;
        (null === (ef = (0, bf.o)(Lf)) || void 0 === ef ? void 0 : ef.scope) === tf && If++
      }
      return If
    }

    function Lf(ff) {
      const {
        creatorSet: tf
      } = ff, If = [];
      if (tf) {
        const {
          scope: Lf,
          name: nf
        } = tf.game, Ef = tf.achievements.map((tf => {
          const If = (0, bf.i)(Lf, tf.id),
            ef = Object.hasOwn(ff.unlocks, If) ? ff.unlocks[If] : null,
            nf = Object.hasOwn(ff.counters, If) ? ff.counters[If] : 0;
          return {
            key: If,
            scope: Lf,
            id: tf.id,
            title: tf.title,
            description: tf.description,
            unlockedAt: ef,
            progress: null === ef && void 0 !== tf.target ? {
              value: Math.min(nf, tf.target),
              target: tf.target
            } : null
          }
        }));
        If.push({
          scope: Lf,
          name: nf,
          current: !0,
          unlocked: ef(ff, Lf),
          total: Ef.length,
          achievements: [...Ef.filter((ff => null !== ff.unlockedAt)), ...Ef.filter((ff => null === ff.unlockedAt))]
        })
      }
      for (const bf of ff.creatorGames) bf.scope !== (null === tf || void 0 === tf ? void 0 : tf.game.scope) && If.push({
        scope: bf.scope,
        name: bf.name,
        current: !1,
        unlocked: ef(ff, bf.scope),
        total: null,
        achievements: []
      });
      return If
    }

    function nf(ff, tf) {
      const If = (0, bf.o)(tf);
      if (!If || !(0, bf.m)(If.scope)) return null;
      const [ef] = Lf(ff), nf = null !== ef && void 0 !== ef && ef.current && ef.scope === If.scope ? ef.achievements.find((ff => ff.key === tf)) : void 0;
      return nf ? {
        ...nf,
        gameName: ef.name
      } : null
    }
  },
  42342: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      g: () => af
    });
    var bf = If(77),
      ef = If(1827),
      Lf = If(1299);
    const nf = 6e4;
    let Ef = null;

    function af() {
      const {
        userContext: ff,
        isUserContextUpdating: tf
      } = (0, Lf.c)(), [If, af] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        if (tf) return;
        let If = !0;
        return af(null),
          function(ff, tf) {
            var If;
            if ((null === (If = Ef) || void 0 === If ? void 0 : If.userContext) === ff && tf - Ef.requestedAtMs < nf) return Ef.response;
            const bf = ef.d.makeSocialApiRequest("/social/get-friends-achievements", ff, {}),
              Lf = {
                userContext: ff,
                response: bf,
                requestedAtMs: tf
              };
            return Ef = Lf, bf.catch((() => {
              Ef === Lf && (Ef = null)
            })), bf
          }(ff, Date.now()).then((ff => {
            If && null !== ff.achHeld && af(ff)
          })).catch((ff => {
            console.error("Failed to load friends' achievements", ff)
          })), () => {
            If = !1
          }
      }), [tf, ff]), If
    }
    let df = null;

    function sf(ff, tf) {
      if (df) return df(tf);
      const If = {
        achKey: tf
      };
      return ef.d.makeSocialApiRequest("/social/get-achievement-friends", ff, If).then((ff => ff.achFriends))
    }
  },
  42393: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      e: () => sf,
      f: () => Df
    });
    var bf = If(77),
      ef = If(40019),
      Lf = If(42284),
      nf = If(42402),
      Ef = If(42352),
      af = If(42328);
    const df = {
        saveShowcase: Ef.e,
        claim: nf.e
      },
      sf = {
        achAll: !0
      };

    function Df(ff, tf) {
      const [If, nf] = (0, bf.useState)(null), Ef = (0, bf.useRef)(ff);
      (0, bf.useEffect)((() => {
        Ef.current = ff
      }), [ff]);
      const df = (0, bf.useMemo)((() => {
        var tf;
        if (null === ff || void 0 === ff || !ff.achView || !ff.achAll) return null;
        const bf = (null === If || void 0 === If ? void 0 : If.over) === ff ? If : null,
          nf = null === (tf = ff.achOwnClaimable) || void 0 === tf ? void 0 : tf.filter((ff => !(null !== bf && void 0 !== bf && bf.claimed.includes(ff))));
        let Ef;
        if (nf && ff.achOwnAll) Ef = function(ff, tf, If) {
          var bf;
          const ef = {
            ...tf.achClaims
          };
          for (const Lf of Object.keys(tf.achUnlocks)) Object.hasOwn(ef, Lf) || If.includes(Lf) || (ef[Lf] = 0);
          return (0, Lf.e)({
            hasRecord: (null !== (bf = ff.achView.achXp) && void 0 !== bf ? bf : 0) > 0 || Object.keys(tf.achUnlocks).length > 0,
            releasedScopes: ff.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: tf.achUnlocks,
            claims: ef,
            counters: tf.achCounters,
            showcase: ff.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(ff, ff.achOwnAll, nf);
        else {
          const tf = (0, af.b)(ff.achView, ff.achAll, ff.achReleasedScopes);
          Ef = nf ? function(ff, tf) {
            const If = {
              ...ff.claims
            };
            for (const ef of tf) delete If[ef];
            const bf = tf.filter((ff => ef.g.isClaimableIn(ff, [])));
            return {
              ...ff,
              hasRecord: ff.xp > 0 || Object.keys(ff.unlocks).length > 0,
              claims: If,
              unclaimed: tf,
              claimable: bf
            }
          }(tf, nf) : tf
        }
        return null !== bf && void 0 !== bf && bf.showcase ? {
          ...Ef,
          showcase: bf.showcase
        } : Ef
      }), [ff, If]);
      if (!tf) return {
        snapshot: df,
        saveShowcase: null,
        claims: null
      };
      const sf = ff => {
          const tf = Ef.current;
          tf && nf((If => ff((null === If || void 0 === If ? void 0 : If.over) === tf ? If : {
            over: tf,
            showcase: null,
            claimed: []
          })))
        },
        Df = async ff => {
          if (ff.length > 0) {
            const If = await tf.claim(ff);
            sf((ff => ({
              ...ff,
              claimed: [...ff.claimed, ...If]
            })))
          }
        };
      return {
        snapshot: df,
        saveShowcase: async ff => {
          const If = await tf.saveShowcase(ff);
          sf((ff => ({
            ...ff,
            showcase: If
          })))
        },
        claims: {
          claim: Df,
          claimAll: () => {
            var ff;
            return Df(null !== (ff = null === df || void 0 === df ? void 0 : df.claimable) && void 0 !== ff ? ff : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);