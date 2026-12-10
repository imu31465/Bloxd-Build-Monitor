export const id = 314;
export const ids = [314];
export const modules = {
  42351: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => lW
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(40032),
      dr = or(1329),
      Rr = or(1644),
      gr = or(6318),
      Xr = or(42358),
      nr = or(40013),
      Sr = or(40026),
      Er = or(1425);

    function Br(rr) {
      let {
        badge: Wr,
        rarities: or,
        picked: mr,
        onPick: xr,
        dragProps: Zr,
        endsIn: Rr = null,
        caption: gr = null
      } = rr;
      const {
        t: Br,
        selectedLanguage: Nr
      } = (0, dr.v)(), {
        face: Ur
      } = Wr, zr = Wr.tiers.length > 1, Dr = or.get(Ur.key), pr = (0, Xr.m)(Wr), Kr = null !== pr, Lr = [(0, Sr.B)(Br, Ur), ...Dr ? [(0, Sr.n)(Br, Nr.code, Dr)] : [], ...Kr ? [Br("achievements:toClaimTag")] : [], ...Rr ? [(0, Sr.l)(Br, Nr.code, Rr)] : [], ...null !== gr ? [gr] : []].join(" \xb7 ");
      return (0, Er.jsxs)("button", {
        ...Zr,
        type: "button",
        className: Vr()("AchievementCabinetBadge", {
          Picked: mr,
          ToClaim: Kr
        }),
        "aria-pressed": mr,
        title: Lr,
        onClick: rr => {
          xr(rr.currentTarget)
        },
        children: [(0, Er.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, Er.jsx)(nr.c, {
            scope: Ur.scope,
            id: Ur.id,
            locked: null === Ur.unlockedAt,
            hidden: Ur.hidden,
            lockBadge: !1
          }), pr && (0, Er.jsx)("span", {
            className: Vr()("AchievementCabinetBadgeClaim", {
              Here: pr.here
            })
          }), Rr && (0, Er.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Sr.x)(Br, Nr.code, Rr)
          }), zr && (0, Er.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Wr.tiers.map((rr => (0, Er.jsx)("span", {
              className: Vr()("AchievementCabinetBadgeTier", {
                Earned: null !== rr.unlockedAt,
                ToClaim: rr.toClaim
              })
            }, rr.key)))
          })]
        }), null !== gr && (0, Er.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: gr
        })]
      })
    }
    var Nr = or(1733),
      Ur = or(1618),
      zr = or(42370),
      Dr = or(42374),
      pr = or(682),
      Kr = or(128);
    const Lr = 5;

    function lr(rr, Wr) {
      return null !== Wr && rr.achName.toLowerCase() === Wr.toLowerCase()
    }
    var Qr = or(5006),
      Fr = or(4503),
      ar = or(1267),
      Cr = or(1933),
      Ar = or(42379);

    function fr(rr) {
      let {
        friends: Wr,
        achievementKey: or,
        companion: xr
      } = rr;
      const {
        t: Zr,
        selectedLanguage: gr
      } = (0, dr.v)(), {
        userContext: Xr
      } = (0, ar.d)(), [nr, Sr] = (0, mr.useState)(null), [Br, Nr] = (0, mr.useState)(null), Ur = (0, mr.useRef)(!0);
      (0, mr.useEffect)((() => (Ur.current = !0, () => {
        Ur.current = !1
      })), []);
      const zr = function(rr, Wr, or) {
        const mr = (0, Kr.d)(rr.achHeld, Wr);
        if (!mr) return null;
        const xr = mr.achNamed.map((Wr => rr.achFriends[Wr]));
        null !== mr.achWith && (xr.push(rr.achFriends[mr.achWith]), xr.sort(((rr, Wr) => rr.achName.localeCompare(Wr.achName))));
        const Vr = rr => lr(rr, or),
          Zr = xr.some(Vr),
          dr = Zr ? mr.achCount - 1 : mr.achCount;
        return 0 === dr ? null : {
          count: dr,
          named: xr.filter((rr => !Vr(rr))).slice(0, Lr),
          others: Zr
        }
      }(Wr, or, xr);
      if (!zr) return null;
      const Dr = (null === nr || void 0 === nr ? void 0 : nr.key) === or ? function(rr, Wr) {
          return rr.filter((rr => !lr(rr, Wr)))
        }(nr.friends, xr) : null,
        pr = Dr && Dr.length > 0 ? Dr : null,
        Qr = null !== pr && void 0 !== pr ? pr : zr.named,
        Fr = pr ? 0 : zr.count - zr.named.length,
        fr = pr ? pr.length : zr.count;
      return (0, Er.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, Er.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, Er.jsx)(Rr.e, {
            name: "user-group"
          }), wr(Zr, fr.toLocaleString(gr.code), 1 === fr, zr.others)]
        }), Qr.length > 0 && (0, Er.jsxs)("span", {
          className: Vr()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== pr
          }),
          children: [Qr.map((rr => (0, Er.jsx)(Or, {
            friend: rr
          }, rr.achName))), Fr > 0 && (0, Er.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Br === or,
            onClick: () => {
              if (Br === or) return;
              const rr = or;
              Nr(rr), (0, Ar.d)(Xr, rr).then((Wr => {
                Ur.current && Wr && Wr.length > 0 && Sr({
                  key: rr,
                  friends: Wr
                })
              })).catch((rr => {
                console.error("Failed to load an achievement's friends", rr), Ur.current && Cr.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Ur.current && Nr((Wr => Wr === rr ? null : Wr))
              }))
            },
            children: Zr("achievements:friendsMore", {
              count: Fr.toLocaleString(gr.code)
            })
          })]
        })]
      })
    }

    function wr(rr, Wr, or, mr) {
      return mr ? or ? rr("achievements:otherFriendsHaveOne") : rr("achievements:otherFriendsHaveMany", {
        count: Wr
      }) : or ? rr("achievements:friendsHaveOne") : rr("achievements:friendsHaveMany", {
        count: Wr
      })
    }

    function Or(rr) {
      let {
        friend: Wr
      } = rr;
      const or = (0, mr.useRef)(null);
      return (0, mr.useEffect)((() => () => {
        Fr.c.release(or)
      }), []), (0, Er.jsx)("button", {
        ref: or,
        type: "button",
        className: "AchievementFriendName",
        [Fr.g]: !0,
        onClick: () => {
          const rr = (0, Qr.c)(Wr.achName);
          Fr.c.toggle(or, {
            playerSocialPreview: null !== rr && void 0 !== rr ? rr : kr(Wr),
            isFriend: !0,
            showLocation: void 0 !== rr,
            anchor: or.current
          })
        },
        children: Wr.achName
      })
    }

    function kr(rr) {
      return {
        isError: !1,
        name: rr.achName,
        urlId: rr.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: pr.e,
        location: {
          status: "offline"
        }
      }
    }
    var hr = or(42381),
      cr = or(42386),
      br = or(42388),
      Gr = or(42397);

    function tr(rr) {
      let {
        badge: Wr,
        snapshot: or,
        context: xr,
        shownKey: Zr,
        onShowTier: Br,
        onClose: Ur,
        nowMs: pr
      } = rr;
      const {
        t: Kr,
        selectedLanguage: Lr
      } = (0, dr.v)(), lr = (0, Xr.B)(Wr, Zr), Qr = (0, Xr.v)(Wr, lr), Fr = null === lr.unlockedAt, ar = (0, Sr.h)(Kr, lr), Cr = Fr ? lr : Wr.next, Ar = null === Cr || null === Cr.countsIn || Cr.hidden ? null : (0, Sr.f)(Kr, Cr.countsIn, Cr.scope, Cr.countsInMaxPerMinute), wr = xr.rarities.get(lr.key), Or = Fr || lr.toClaim ? (0, Sr.P)(Kr, Lr.code, lr.xp) : null, kr = (0, hr.j)(Kr, Lr.code, lr, pr), cr = (0, mr.useRef)(null), br = (0, mr.useRef)(null), {
        after: tr
      } = (0, gr.g)(cr, "y", lr.key), Jr = (0, mr.useRef)(!0);
      return (0, mr.useEffect)((() => {
        var rr;
        null === Zr || Jr.current || (null === (rr = br.current) || void 0 === rr || rr.focus());
        Jr.current = !1
      }), [Zr]), (0, Er.jsxs)("div", {
        ref: cr,
        className: Vr()("AchievementCabinetDetail", (0, Dr.d)(lr.difficulty), {
          MoreBelow: tr
        }),
        children: [(0, Er.jsx)(Nr.T, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Kr("notifications:close"),
          onClick: Ur,
          children: (0, Er.jsx)(Rr.e, {
            name: "xmark"
          })
        }), (0, Er.jsxs)("div", {
          ref: br,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, Er.jsx)(nr.c, {
            className: "AchievementCabinetDetailIcon",
            scope: lr.scope,
            id: lr.id,
            locked: Fr,
            hidden: lr.hidden
          }), (0, Er.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, Er.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Sr.B)(Kr, lr)
            }), (0, Er.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, Er.jsx)("span", {
                children: (0, Sr.r)(Kr, lr.scope)
              }), lr.tier && (0, Er.jsx)("span", {
                children: (0, Sr.u)(Kr, lr.tier)
              }), (0, Er.jsx)(Dr.c, {
                difficulty: lr.difficulty
              }), null !== Or && (0, Er.jsx)("span", {
                children: Or
              }), lr.toClaim && (0, Er.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Kr("achievements:toClaimTag")
              }), null !== kr && (0, Er.jsx)("span", {
                children: kr
              })]
            })]
          })]
        }), (ar || null !== Ar) && (0, Er.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [ar, null !== Ar && (0, Er.jsx)(vr, {
            text: Ar
          })]
        }), (0, Er.jsx)(er, {
          view: lr
        }), wr && (0, Er.jsx)(Gr.e, {
          rarity: wr
        }), null !== lr.companion && (0, Er.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, Er.jsx)(Rr.e, {
            name: "user-group"
          }), Kr("achievements:earnedWith", {
            name: lr.companion
          })]
        }), xr.friends && (0, Er.jsx)(fr, {
          friends: xr.friends,
          achievementKey: lr.key,
          companion: lr.companion
        }), (xr.claims || xr.saveShowcase) && (0, Er.jsxs)("div", {
          className: Vr()("AchievementCabinetDetailActions", {
            Hidden: Fr
          }),
          children: [xr.claims && (0, Er.jsx)(zr.d, {
            badge: Wr,
            claims: xr.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Wr.face.unlockedAt && xr.saveShowcase && (0, Er.jsx)(Mr, {
            badge: Wr,
            snapshot: or,
            save: xr.saveShowcase
          })]
        }), Qr.length > 0 && (0, Er.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Qr.map((rr => (0, Er.jsx)("li", {
            children: (0, Er.jsx)(Ir, {
              view: rr,
              next: rr === Wr.next,
              onPick: () => {
                Br(rr.key)
              }
            })
          }, rr.key)))
        })]
      })
    }

    function er(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, dr.v)();
      return null !== Wr.unlockedAt ? (0, Er.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Wr.undated ? or("achievements:earned") : or("achievements:unlockedOn", {
          date: (0, Sr.d)(mr.code, Wr.unlockedAt)
        })
      }) : Wr.hidden ? (0, Er.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: or("achievements:secretProgress")
      }) : Wr.progress && (0, Er.jsx)(br.b, {
        value: Wr.progress.value,
        target: Wr.progress.target
      })
    }

    function Ir(rr) {
      let {
        view: Wr,
        next: or,
        onPick: mr
      } = rr;
      const {
        t: xr,
        selectedLanguage: Zr
      } = (0, dr.v)(), Rr = null === Wr.unlockedAt, gr = Rr ? (0, Sr.P)(xr, Zr.code, Wr.xp) : Wr.undated ? xr("achievements:earned") : (0, Sr.d)(Zr.code, Wr.unlockedAt);
      return (0, Er.jsxs)("button", {
        type: "button",
        className: Vr()("AchievementCabinetTier", (0, Dr.d)(Wr.difficulty), {
          Locked: Rr,
          Next: or
        }),
        onClick: mr,
        children: [(0, Er.jsx)(nr.c, {
          scope: Wr.scope,
          id: Wr.id,
          locked: Rr,
          hidden: Wr.hidden,
          lockBadge: !1
        }), (0, Er.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, Er.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, Er.jsx)("span", {
              children: (0, Sr.B)(xr, Wr)
            }), (0, Er.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, Er.jsx)(Dr.c, {
                difficulty: Wr.difficulty
              }), null !== gr && (0, Er.jsxs)("span", {
                children: [gr, Wr.toClaim && (0, Er.jsxs)(Er.Fragment, {
                  children: [" \xb7 ", (0, Er.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: xr("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, Er.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Sr.h)(xr, Wr)
          }), or && (0, Er.jsx)(er, {
            view: Wr
          })]
        })]
      })
    }

    function vr(rr) {
      let {
        text: Wr
      } = rr;
      return (0, Er.jsx)(Ur.e, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, Er.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Wr
        }),
        children: (0, Er.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Wr,
          children: (0, Er.jsx)(Rr.e, {
            name: "circle-question"
          })
        })
      })
    }

    function Mr(rr) {
      let {
        badge: Wr,
        snapshot: or,
        save: xr
      } = rr;
      const {
        t: Vr
      } = (0, dr.v)(), [gr, nr] = (0, mr.useState)(!1), Sr = (0, cr.d)(), [Br, zr] = (0, mr.useState)(null), Dr = rr => (0, Xr.c)(Wr, rr), pr = or.showcase.some(Dr), Kr = !pr && or.showcase.length >= Zr.f;
      return (0, Er.jsxs)(Er.Fragment, {
        children: [(0, Er.jsx)(Ur.e, {
          tooltipInner: Vr("achievements:showcaseFull"),
          hideTooltip: !Kr,
          children: (0, Er.jsxs)(Nr.cb, {
            className: "AchievementCabinetDetailAction",
            active: pr,
            disabled: Kr || gr || Sr,
            onClick: () => {
              const rr = Wr.face.key;
              nr(!0), zr(null), xr(pr ? or.showcase.filter((rr => !Dr(rr))) : [...or.showcase, rr]).catch((Wr => {
                console.warn("Couldn't save the achievement showcase", Wr), zr(rr)
              })).finally((() => {
                nr(!1)
              }))
            },
            children: [(0, Er.jsx)(Rr.e, {
              name: "star"
            }), Vr(pr ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Br === Wr.face.key && (0, Er.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Vr("achievements:showcaseFailed")
        })]
      })
    }

    function Jr(rr) {
      let {
        groups: Wr,
        rarities: or,
        picked: mr,
        onPick: xr,
        dragProps: Vr
      } = rr;
      const {
        t: Zr,
        selectedLanguage: Rr
      } = (0, dr.v)();
      return (0, Er.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, Er.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, Er.jsx)("span", {
            children: Zr("achievements:limitedTime")
          })
        }), Wr.map((rr => {
          var Wr;
          let {
            set: dr,
            badges: gr
          } = rr;
          return (0, Er.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [dr && (0, Er.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Sr.r)(Zr, dr.scope)
            }), (0, Er.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: gr.map((rr => {
                const Wr = (0, hr.l)(rr.face.definition);
                return (0, Er.jsx)(Br, {
                  badge: rr,
                  rarities: or,
                  picked: rr === mr,
                  onPick: Wr => {
                    xr(rr.key, Wr)
                  },
                  dragProps: Vr(rr),
                  caption: null === Wr ? null : (0, Sr.e)(Rr.code, Wr)
                }, rr.key)
              }))
            })]
          }, null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.scope) && void 0 !== Wr ? Wr : "")
        }))]
      })
    }
    var qr = or(42405),
      Hr = or(42362),
      ur = or(42417);

    function Tr(rr) {
      let {
        snapshot: Wr,
        sets: or,
        onPick: xr,
        onCreatorGames: Zr
      } = rr;
      const {
        t: Rr
      } = (0, dr.v)(), Xr = (0, ur.d)(Wr), nr = (0, mr.useRef)(null), Br = `${or.map((rr=>rr.scope)).join()}/${Xr.length>0}`, {
        before: Nr,
        after: Ur
      } = (0, gr.g)(nr, "x", Br), zr = (rr, Wr) => {
        const or = nr.current,
          mr = rr * or.clientWidth * .75,
          xr = (0, gr.d)(or, "x", or.scrollLeft + mr),
          Vr = rr < 0 ? or.firstElementChild : or.lastElementChild;
        (rr < 0 ? !xr.before : !xr.after) && Vr instanceof HTMLElement && document.activeElement === Wr && Wr.matches(":focus-visible") && Vr.focus({
          preventScroll: !0
        }), or.scrollBy({
          left: mr,
          behavior: "smooth"
        })
      };
      return (0, Er.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Nr && (0, Er.jsx)(Yr, {
          direction: -1,
          onClick: zr
        }), (0, Er.jsxs)("div", {
          ref: nr,
          className: Vr()("AchievementSetPicker", {
            FadeBefore: Nr,
            FadeAfter: Ur
          }),
          children: [or.map((rr => {
            const or = (0, Hr.z)(Wr, rr);
            return (0, Er.jsx)(sr, {
              name: (0, Sr.r)(Rr, rr.scope),
              count: Rr("achievements:unlockedCount", {
                unlocked: or.unlocked,
                total: or.total
              }),
              toClaim: or.toClaim,
              mastered: or.mastered,
              onClick: () => {
                xr(rr.scope)
              }
            }, rr.scope)
          })), Xr.length > 0 && (0, Er.jsx)(sr, {
            name: Rr("achievements:creatorGames"),
            count: Rr("achievements:creatorUnlockedCount", {
              count: Xr.reduce(((rr, Wr) => rr + Wr.unlocked), 0)
            }),
            mastered: !1,
            onClick: Zr
          })]
        }), Ur && (0, Er.jsx)(Yr, {
          direction: 1,
          onClick: zr
        })]
      })
    }

    function Yr(rr) {
      let {
        direction: Wr,
        onClick: or
      } = rr;
      const {
        t: mr
      } = (0, dr.v)();
      return (0, Er.jsx)("button", {
        type: "button",
        className: Vr()("AchievementSetPickerArrow", Wr < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": mr(Wr < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: rr => {
          or(Wr, rr.currentTarget)
        },
        children: (0, Er.jsx)(Rr.e, {
          name: Wr < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function sr(rr) {
      let {
        name: Wr,
        count: or,
        toClaim: mr = 0,
        mastered: xr,
        onClick: Zr
      } = rr;
      const {
        t: Rr,
        selectedLanguage: gr
      } = (0, dr.v)(), Xr = Rr("achievements:toClaim", {
        count: mr.toLocaleString(gr.code)
      });
      return (0, Er.jsxs)("div", {
        ...(0, Nr.lb)({
          focusOnClick: !1
        }),
        className: Vr()("AchievementSetPickerChip", {
          Mastered: xr
        }),
        onClick: Zr,
        children: [(0, Er.jsx)("span", {
          className: "AchievementSetPickerName",
          children: Wr
        }), (0, Er.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: or
        }), mr > 0 && (0, Er.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: Xr,
          "aria-label": Xr,
          children: mr.toLocaleString(gr.code)
        })]
      })
    }

    function yr(rr, Wr, or) {
      const mr = [...rr];
      return or < mr.length ? [mr[Wr], mr[or]] = [mr[or], mr[Wr]] : mr.push(...mr.splice(Wr, 1)), mr
    }

    function ir(rr, Wr, or) {
      let mr;
      if ("shelf" === Wr.from) {
        if (null === Wr.badge.face.unlockedAt || "off" === or) return null;
        mr = function(rr, Wr, or) {
          const mr = rr.findIndex((rr => (0, Xr.c)(Wr, rr))),
            xr = [...rr];
          return -1 !== mr ? (xr[mr] = Wr.face.key, yr(xr, mr, or)) : (or < xr.length ? xr[or] = Wr.face.key : xr.push(Wr.face.key), xr)
        }(rr, Wr.badge, or)
      } else {
        if (Wr.index < 0 || Wr.index >= rr.length) return null;
        const {
          index: xr
        } = Wr;
        mr = "off" === or ? rr.filter(((rr, Wr) => Wr !== xr)) : yr(rr, xr, or)
      }
      return mr.length === rr.length && mr.every(((Wr, or) => Wr === rr[or])) || mr.length > Zr.f ? null : mr
    }
    const Pr = 400,
      jr = 8,
      rW = 24,
      WW = 48,
      oW = .84,
      mW = 50,
      xW = "data-achievement-drop",
      VW = {
        phase: "idle"
      },
      ZW = {
        type: "none"
      };

    function dW(rr, Wr) {
      return {
        state: rr,
        effect: Wr
      }
    }

    function RW(rr) {
      return dW(VW, "dragging" === rr.phase ? {
        type: "cancel"
      } : "pending" === rr.phase ? {
        type: "release"
      } : ZW)
    }

    function gW(rr, Wr, or) {
      return Math.hypot(Wr - rr.startX, or - rr.startY) > jr
    }

    function XW(rr) {
      return String(rr)
    }
    var nW = or(11425);
    const SW = 600,
      EW = 150;

    function BW(rr, Wr) {
      var or, mr, xr;
      return "off" === (xr = null === (or = document.elementFromPoint(rr, Wr)) || void 0 === or || null === (mr = or.closest(`[${xW}]`)) || void 0 === mr ? void 0 : mr.getAttribute(xW)) || "row" === xr ? xr : null !== xr && void 0 !== xr && /^\d+$/.test(xr) ? Number(xr) : null
    }

    function NW(rr) {
      const Wr = new AbortController;
      window.addEventListener("click", (or => {
        or.target instanceof Node && rr.contains(or.target) && (or.preventDefault(), or.stopPropagation()), Wr.abort()
      }), {
        capture: !0,
        signal: Wr.signal
      }), setTimeout((() => {
        Wr.abort()
      }), SW)
    }

    function UW(rr, Wr, or, mr, xr, Vr, Zr) {
      let dr, Rr = VW,
        gr = 0,
        Xr = 0,
        nr = null,
        Sr = {
          x: rr.clientX,
          y: rr.clientY
        },
        Er = !1,
        Br = !1;
      const Nr = new AbortController,
        Ur = rr.target instanceof Node && rr.target !== Wr ? rr.target : null;
      null === Ur || void 0 === Ur || Ur.addEventListener("touchmove", xr, {
        passive: !1,
        signal: Nr.signal
      });
      const zr = () => {
          if (null === nr) return null;
          const rr = (Wr = Sr.x, or = Sr.y, mr = nr.height, {
            x: Wr,
            y: or - rW - mr / 2
          });
          var Wr, or, mr;
          nr.moveTo(rr.x, rr.y);
          const xr = BW(rr.x, rr.y);
          return Br = "number" === typeof xr || "row" === xr, "row" === xr ? null : xr
        },
        Dr = (rr, Wr) => {
          Sr = {
            x: rr,
            y: Wr
          }, Vr().over(or, zr())
        },
        pr = rr => {
          const Wr = rr - Xr;
          if (Xr = rr, gr = requestAnimationFrame(pr), null === mr || !Er || Br) return;
          const or = mr.getBoundingClientRect(),
            xr = mr.scrollTop;
          mr.scrollTop += function(rr, Wr, or, mr) {
            const xr = Math.min(WW, (or - Wr) / 3);
            if (xr <= 0) return 0;
            const Vr = rr < Wr + xr ? -(Wr + xr - rr) : rr > or - xr ? rr - (or - xr) : 0;
            if (0 === Vr) return 0;
            const Zr = Math.ceil(oW * Math.min(mr, mW) * Math.min(1, Math.abs(Vr) / xr));
            return Math.sign(Vr) * Zr
          }(Sr.y, or.top, or.bottom, Wr), mr.scrollTop !== xr && Dr(Sr.x, Sr.y)
        },
        Kr = rr => {
          var or;
          clearTimeout(dr), cancelAnimationFrame(gr), Nr.abort(), null === (or = nr) || void 0 === or || or.remove(), nr = null, rr && NW(Wr), Zr()
        },
        Lr = rr => {
          switch (rr.type) {
            case "none":
              return;
            case "wait":
              return void(dr = setTimeout((() => {
                lr({
                  type: "hold"
                })
              }), Pr));
            case "release":
              return void Kr(!1);
            case "pickUp":
              return nW.f.play("badgePickedUp"), nr = function(rr) {
                var Wr, or;
                const mr = null !== (Wr = rr.querySelector(".AchievementIcon")) && void 0 !== Wr ? Wr : rr,
                  xr = document.createElement("div");
                xr.className = "AchievementShowcaseTouchDragBadge", xr.style.fontSize = getComputedStyle(rr).fontSize, xr.append(mr.cloneNode(!0)), (null !== (or = rr.closest(".AchievementCabinetView")) && void 0 !== or ? or : document.body).append(xr);
                const Vr = xr.getBoundingClientRect();
                return {
                  height: Vr.height,
                  moveTo: (rr, Wr) => {
                    xr.style.transform = `translate(${rr-Vr.left-Vr.width/2}px, ${Wr-Vr.top-Vr.height/2}px)`
                  },
                  remove: () => {
                    xr.remove()
                  }
                }
              }(Wr), Vr().pickUp(or), Dr(rr.x, rr.y), void(gr = requestAnimationFrame((rr => {
                Xr = rr, pr(rr)
              })));
            case "drag":
              return Er = rr.moved, void Dr(rr.x, rr.y);
            case "drop": {
              Sr = {
                x: rr.x,
                y: rr.y
              };
              const Wr = zr();
              return Kr(!0), void Vr().drop(or, Wr)
            }
            case "cancel":
              return Kr(!0), void Vr().cancel();
            case "tap":
              return Kr(!1), Vr().cancel(), Wr.click(), void NW(Wr)
          }
        },
        lr = rr => {
          const Wr = function(rr, Wr) {
            switch (Wr.type) {
              case "press": {
                if ("idle" !== rr.phase) return dW(rr, ZW);
                const {
                  pointerId: or,
                  x: mr,
                  y: xr
                } = Wr;
                return dW({
                  phase: "pending",
                  pointerId: or,
                  startX: mr,
                  startY: xr,
                  x: mr,
                  y: xr
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === rr.phase || Wr.pointerId === rr.pointerId ? dW(rr, ZW) : RW(rr);
              case "move": {
                if ("idle" === rr.phase || Wr.pointerId !== rr.pointerId) return dW(rr, ZW);
                const {
                  x: or,
                  y: mr
                } = Wr;
                if ("pending" === rr.phase) return gW(rr, or, mr) ? RW(rr) : dW({
                  ...rr,
                  x: or,
                  y: mr
                }, ZW);
                const xr = rr.moved || gW(rr, or, mr);
                return dW({
                  ...rr,
                  moved: xr
                }, {
                  type: "drag",
                  x: or,
                  y: mr,
                  moved: xr
                })
              }
              case "hold":
                return "pending" !== rr.phase ? dW(rr, ZW) : dW({
                  phase: "dragging",
                  pointerId: rr.pointerId,
                  startX: rr.startX,
                  startY: rr.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: rr.x,
                  y: rr.y
                });
              case "up":
                return "idle" === rr.phase || Wr.pointerId !== rr.pointerId ? dW(rr, ZW) : "pending" === rr.phase ? dW(VW, {
                  type: "release"
                }) : dW(VW, rr.moved || gW(rr, Wr.x, Wr.y) ? {
                  type: "drop",
                  x: Wr.x,
                  y: Wr.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === rr.phase || void 0 !== Wr.pointerId && Wr.pointerId !== rr.pointerId ? dW(rr, ZW) : RW(rr)
            }
          }(Rr, rr);
          Rr = Wr.state, Lr(Wr.effect)
        },
        {
          signal: Qr
        } = Nr;
      return window.addEventListener("pointerdown", (rr => {
        lr({
          type: "pointerDown",
          pointerId: rr.pointerId
        })
      }), {
        capture: !0,
        signal: Qr
      }), window.addEventListener("pointermove", (rr => {
        lr({
          type: "move",
          pointerId: rr.pointerId,
          x: rr.clientX,
          y: rr.clientY
        })
      }), {
        signal: Qr
      }), window.addEventListener("pointerup", (rr => {
        lr({
          type: "up",
          pointerId: rr.pointerId,
          x: rr.clientX,
          y: rr.clientY
        })
      }), {
        signal: Qr
      }), window.addEventListener("pointercancel", (rr => {
        lr({
          type: "cancel",
          pointerId: rr.pointerId
        })
      }), {
        signal: Qr
      }), window.addEventListener("contextmenu", (rr => {
        rr.preventDefault()
      }), {
        capture: !0,
        signal: Qr
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && lr({
          type: "cancel"
        })
      }), {
        signal: Qr
      }), window.addEventListener("blur", (() => {
        lr({
          type: "cancel"
        })
      }), {
        signal: Qr
      }), lr({
        type: "press",
        pointerId: rr.pointerId,
        x: rr.clientX,
        y: rr.clientY
      }), {
        dispatch: lr,
        dragging: () => "dragging" === Rr.phase
      }
    }

    function zW(rr, Wr, or) {
      const [xr, Vr] = (0, mr.useState)(null), [Zr, dr] = (0, mr.useState)(null), [Rr, gr] = (0, mr.useState)((() => window.matchMedia("(pointer: fine)").matches)), Xr = (0, mr.useRef)(void 0), nr = () => {
        clearTimeout(Xr.current), Vr(null), dr(null)
      }, Sr = function(rr, Wr) {
        const or = (0, mr.useRef)(Wr);
        or.current = Wr;
        const xr = (0, mr.useRef)(null),
          Vr = (0, mr.useCallback)((() => {
            var rr;
            null === (rr = xr.current) || void 0 === rr || rr.dispatch({
              type: "cancel"
            })
          }), []);
        (0, mr.useEffect)((() => Vr), [Vr]);
        const Zr = (0, mr.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, mr.useEffect)((() => {
          const Wr = rr.current;
          if (null === Wr) return;
          const or = new AbortController,
            {
              signal: mr
            } = or;
          return Wr.addEventListener("scroll", (() => {
            Zr.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: mr
          }), Wr.addEventListener("pointercancel", (() => {
            Zr.current.swiped = !0
          }), {
            signal: mr
          }), window.addEventListener("pointerup", (() => {
            Zr.current.swiped = !1
          }), {
            signal: mr
          }), () => {
            or.abort()
          }
        }), [rr]);
        const dr = (0, mr.useCallback)((rr => {
            var Wr;
            null !== (Wr = xr.current) && void 0 !== Wr && Wr.dragging() && rr.cancelable && rr.preventDefault()
          }), []),
          Rr = (0, mr.useCallback)((rr => {
            null === rr || void 0 === rr || rr.addEventListener("touchmove", dr, {
              passive: !1
            })
          }), [dr]);
        return {
          press: (Wr, mr, Vr) => {
            if (!Wr.isPrimary || null !== xr.current) return;
            if (Zr.current.swiped && performance.now() - Zr.current.lastScrollAt < EW) return;
            const Rr = UW(Wr, mr, Vr, rr.current, dr, (() => or.current), (() => {
              xr.current === Rr && (xr.current = null)
            }));
            xr.current = Rr
          },
          cancel: Vr,
          scrollBlocker: Rr
        }
      }(or, {
        pickUp: Vr,
        over: (Wr, or) => {
          dr(null !== or && null !== ir(rr, Wr, or) ? or : null)
        },
        drop: (or, mr) => {
          const xr = null === mr ? null : ir(rr, or, mr);
          nr(), null !== xr && (null === Wr || void 0 === Wr || Wr(xr))
        },
        cancel: nr
      }), Er = rr.join("\n"), {
        cancel: Br
      } = Sr;
      (0, mr.useEffect)((() => {
        Br(), clearTimeout(Xr.current), Vr(null), dr(null)
      }), [Er, Br]);
      const Nr = Wr => null === xr ? null : ir(rr, xr, Wr),
        Ur = rr => ({
          [xW]: XW(rr),
          onDragOver: Wr => {
            Wr.stopPropagation(), null !== Nr(rr) ? (Wr.preventDefault(), Wr.dataTransfer.dropEffect = "move", dr(rr)) : dr(null)
          },
          onDragLeave: Wr => {
            (function(rr) {
              const {
                relatedTarget: Wr,
                currentTarget: or,
                clientX: mr,
                clientY: xr
              } = rr;
              if (Wr instanceof Node) return !or.contains(Wr);
              const Vr = or.getBoundingClientRect();
              return mr < Vr.left || mr >= Vr.right || xr < Vr.top || xr >= Vr.bottom
            })(Wr) && dr((Wr => Wr === rr ? null : Wr))
          },
          onDrop: or => {
            or.preventDefault(), or.stopPropagation();
            const mr = Nr(rr);
            nr(), null !== mr && (null === Wr || void 0 === Wr || Wr(mr))
          }
        }),
        zr = rr => ({
          ref: Sr.scrollBlocker,
          draggable: Rr,
          onPointerDown: Wr => {
            gr("mouse" === Wr.pointerType), "mouse" !== Wr.pointerType && Sr.press(Wr.nativeEvent, Wr.currentTarget, rr)
          },
          onDragStart: Wr => {
            ! function(rr) {
              rr.dataTransfer.effectAllowed = "move", rr.dataTransfer.setData("text/plain", "")
            }(Wr), clearTimeout(Xr.current), Xr.current = setTimeout((() => {
              Vr(rr)
            }))
          },
          onDragEnd: nr
        });
      return {
        shelfBadge: rr => null !== Wr && null !== rr.face.unlockedAt ? zr({
          from: "shelf",
          badge: rr
        }) : void 0,
        slot: (rr, or) => ({
          props: null === Wr ? {} : {
            ...or ? zr({
              from: "showcase",
              index: rr
            }) : {},
            ...Ur(rr)
          },
          dragged: "showcase" === (null === xr || void 0 === xr ? void 0 : xr.from) && xr.index === rr,
          target: null !== Nr(rr),
          over: Zr === rr
        }),
        row: () => null === Wr ? {} : {
          [xW]: XW("row"),
          onDragOver: rr => {
            rr.stopPropagation(), dr(null)
          },
          onDrop: rr => {
            rr.stopPropagation()
          }
        },
        off: () => null === Wr ? {} : Ur("off")
      }
    }
    const DW = "(max-width: 600px)",
      pW = .6,
      KW = 120;

    function LW(rr, Wr) {
      return Wr.offsetHeight + (parseFloat(getComputedStyle(rr).rowGap) || 0)
    }

    function lW(rr) {
      let {
        snapshot: Wr,
        context: or,
        openOnKey: xr = null
      } = rr;
      const {
        t: Nr,
        selectedLanguage: Ur
      } = (0, dr.v)(), [zr, Dr] = (0, mr.useState)(null), pr = (0, mr.useRef)(new Map), Kr = (0, mr.useRef)(null), Lr = (0, mr.useRef)(null), lr = (0, mr.useRef)(null), Qr = (0, mr.useRef)(null), Fr = (0, mr.useRef)(null), ar = (0, hr.s)(Wr.shown.sets), Cr = (0, mr.useMemo)((() => (0, Xr.n)(Wr, ar)), [Wr, ar]), Ar = Cr.map((rr => rr.scope)).join(), fr = void 0 === Wr.otherPlayer || null !== or.saveShowcase, wr = function(rr, Wr) {
        const [or, xr] = (0, mr.useState)(null), Vr = Wr && !1 !== or, {
          cabinet: Zr,
          column: dr,
          showcase: Rr,
          shelves: gr
        } = rr;
        (0, mr.useLayoutEffect)((() => {
          const rr = Zr.current,
            Wr = dr.current,
            or = Rr.current;
          if (null === rr || null === Wr || null === or) return;
          const mr = () => {
            const mr = window.matchMedia(DW).matches ? rr.clientHeight * pW : 0;
            xr(Wr.clientHeight - mr - LW(Wr, or) >= KW)
          };
          mr();
          const Vr = new ResizeObserver(mr);
          return Vr.observe(Wr), Vr.observe(or), () => {
            Vr.disconnect()
          }
        }), [Zr, dr, Rr, Vr]);
        const Xr = (0, mr.useRef)(null);
        return (0, mr.useLayoutEffect)((() => {
          if (null === or) return;
          const rr = Xr.current;
          if (Xr.current = Vr, !1 !== rr || !Vr) return;
          const Wr = dr.current,
            mr = Rr.current,
            xr = gr.current,
            Zr = null === xr || void 0 === xr ? void 0 : xr.querySelector(".AchievementCabinetBadge.Picked");
          if (Wr && mr && xr && Zr) {
            const rr = Zr.getBoundingClientRect(),
              or = xr.getBoundingClientRect().top - rr.top;
            or > 0 && or < LW(Wr, mr) + rr.height && (xr.scrollTop -= or)
          }
        }), [dr, Rr, gr, Vr, or]), Vr
      }({
        cabinet: Fr,
        column: lr,
        showcase: Qr,
        shelves: Lr
      }, fr && Wr.showcase.length > 0), Or = (0, mr.useMemo)((() => (0, hr.f)(Wr, ar)), [Wr, ar]), {
        after: kr
      } = (0, gr.g)(Lr, "y", `${Ar}|${wr}|${Or.length>0}`), {
        saveShowcase: br
      } = or, Gr = (0, cr.d)(), er = zW(Wr.showcase, br && !Gr ? rr => {
        br(rr).catch((rr => {
          console.warn("Couldn't save the achievement showcase", rr)
        }))
      } : null, Lr), Ir = (0, mr.useMemo)((() => Cr.map((rr => ({
        set: rr,
        badges: (0, Xr.z)(Wr, rr, ar),
        mastered: (0, Hr.z)(Wr, rr, ar).mastered,
        retiresAtMs: (0, hr.o)(rr)
      })))), [Wr, Cr, ar]), vr = (0, mr.useMemo)((() => [...Ir, ...Or].flatMap((rr => rr.badges))), [Ir, Or]), [Mr] = (0, mr.useState)((() => null !== xr && (0, Xr.k)(vr, xr) ? xr : null)), [ur, Yr] = (0, mr.useState)((() => {
        const rr = null === Mr ? null : (0, Xr.k)(vr, Mr);
        return null === Mr || null === rr || rr.face.key === Mr ? null : {
          badgeKey: rr.key,
          tierKey: Mr
        }
      })), [sr, yr] = (0, mr.useState)(null !== Mr), [ir, Pr] = (0, mr.useState)((() => ({
        withRecord: Wr.hasRecord,
        key: null !== Mr && void 0 !== Mr ? Mr : (0, Xr.u)(Wr, Ir[0].badges)
      })));
      !ir.withRecord && Wr.hasRecord && Pr({
        withRecord: !0,
        key: null !== Mr && void 0 !== Mr ? Mr : (0, Xr.u)(Wr, Ir[0].badges)
      }), (0, mr.useEffect)((() => {
        if (null === Mr) return;
        const rr = requestAnimationFrame((() => {
          var rr;
          const Wr = null === (rr = Lr.current) || void 0 === rr ? void 0 : rr.querySelector(".AchievementCabinetBadge.Picked");
          null === Wr || void 0 === Wr || Wr.scrollIntoView({
            block: window.matchMedia(DW).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(rr)
        }
      }), []);
      const jr = null !== zr && void 0 !== zr ? zr : ir.key,
        rW = null === jr ? null : (0, Xr.k)(vr, jr),
        WW = (rr, Wr) => {
          Dr(rr), Yr(null), yr(!0), null !== Wr && window.matchMedia(DW).matches && requestAnimationFrame((() => {
            Wr.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        oW = fr && (0, Er.jsxs)("div", {
          ...er.row(),
          ref: Qr,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Zr.f
          }, ((rr, or) => {
            const mr = or < Wr.showcase.length ? (0, Hr.l)(Wr, Wr.showcase[or]) : null,
              xr = er.slot(or, null !== mr),
              Zr = {
                ...xr.props,
                className: Vr()("AchievementCabinetShowcaseSlot", {
                  Dragged: xr.dragged,
                  DropTarget: xr.target,
                  DropOver: xr.over
                })
              };
            return mr ? (0, Er.jsx)("button", {
              ...Zr,
              type: "button",
              onClick: rr => {
                WW(mr.key, wr ? null : rr.currentTarget)
              },
              children: (0, Er.jsx)(nr.c, {
                scope: mr.scope,
                id: mr.id,
                locked: !1
              })
            }, or) : (0, Er.jsx)("span", {
              ...Zr
            }, or)
          })), (0, Er.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Nr("achievements:showcaseLabel")
          })]
        });
      return (0, Er.jsxs)("div", {
        ref: Fr,
        className: Vr()("AchievementCabinetView", {
          SheetOpen: sr && null !== rW
        }),
        children: [(0, Er.jsx)(Tr, {
          snapshot: Wr,
          sets: Cr,
          onPick: rr => {
            var Wr, or, mr;
            const xr = Ir.find((Wr => Wr.set.scope === rr)).badges,
              Vr = null !== (Wr = (0, Xr.q)(xr)) && void 0 !== Wr ? Wr : null === (or = xr[0]) || void 0 === or ? void 0 : or.key;
            Vr && (Dr(Vr), Yr(null)), yr(!1), null === (mr = pr.current.get(rr)) || void 0 === mr || mr.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var rr;
            yr(!1), null === (rr = Kr.current) || void 0 === rr || rr.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, Er.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, Er.jsxs)("div", {
            ...er.off(),
            ref: lr,
            className: "AchievementCabinetShelvesColumn",
            children: [wr && oW, (0, Er.jsxs)("div", {
              ref: Lr,
              className: Vr()("AchievementCabinetShelves", {
                MoreBelow: kr
              }),
              children: [!wr && oW, Ir.map((rr => {
                let {
                  set: mr,
                  badges: xr,
                  mastered: Vr,
                  retiresAtMs: Zr
                } = rr;
                const dr = (0, Hr.u)(Wr, mr.scope),
                  gr = null === Zr || Vr ? null : (0, hr.b)(Zr, ar);
                return (0, Er.jsxs)("section", {
                  ref: rr => {
                    rr ? pr.current.set(mr.scope, rr) : pr.current.delete(mr.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, Er.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [Vr && (0, Er.jsx)(Rr.e, {
                      name: "crown"
                    }), (0, Er.jsx)("span", {
                      children: (0, Sr.r)(Nr, mr.scope)
                    }), dr > 0 && (0, Er.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === dr ? Nr("achievements:secretsEarnedOne") : Nr("achievements:secretsEarnedMany", {
                        count: dr.toLocaleString(Ur.code)
                      })
                    }), gr && (0, Er.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, Sr.l)(Nr, Ur.code, gr)
                    })]
                  }), (0, Er.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: xr.map((rr => {
                      const Wr = (0, hr.c)(rr, ar);
                      return (0, Er.jsx)(Br, {
                        badge: rr,
                        rarities: or.rarities,
                        picked: rr === rW,
                        onPick: Wr => {
                          WW(rr.key, Wr)
                        },
                        dragProps: er.shelfBadge(rr),
                        endsIn: null === Wr || Wr === Zr ? null : (0, hr.b)(Wr, ar)
                      }, rr.key)
                    }))
                  })]
                }, mr.scope)
              })), Or.length > 0 && (0, Er.jsx)(Jr, {
                groups: Or,
                rarities: or.rarities,
                picked: rW,
                onPick: WW,
                dragProps: er.shelfBadge
              }), (0, Er.jsx)("div", {
                ref: Kr,
                children: (0, Er.jsx)(qr.c, {
                  snapshot: Wr
                })
              }), (0, Er.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), rW && (0, Er.jsx)(tr, {
            badge: rW,
            snapshot: Wr,
            context: or,
            shownKey: (null === ur || void 0 === ur ? void 0 : ur.badgeKey) === rW.key ? ur.tierKey : null,
            onShowTier: rr => {
              Yr({
                badgeKey: rW.key,
                tierKey: rr
              })
            },
            onClose: () => {
              yr(!1)
            },
            nowMs: ar
          }, rW.key)]
        })]
      })
    }
  },
  42370: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => nr,
      d: () => Xr,
      e: () => gr
    });
    var mr = or(68),
      xr = or(1329),
      Vr = or(1733),
      Zr = or(42358),
      dr = or(40026),
      Rr = or(1425);

    function gr(rr) {
      const [Wr, or] = (0, mr.useState)(null), [xr, Vr] = (0, mr.useState)(null);
      return {
        claiming: Wr === rr,
        failed: xr === rr,
        send: Wr => {
          or(rr), Vr(null), Wr().catch((Wr => {
            console.warn("Couldn't claim achievements", Wr), Vr(rr)
          })).finally((() => {
            or((Wr => Wr === rr ? null : Wr))
          }))
        }
      }
    }

    function Xr(rr) {
      let {
        badge: Wr,
        claims: or,
        className: mr,
        failedClassName: Xr
      } = rr;
      const {
        t: nr,
        selectedLanguage: Sr
      } = (0, xr.v)(), Er = gr(Wr.key), Br = (0, Zr.m)(Wr);
      return Br ? Br.here ? (0, Rr.jsxs)(Rr.Fragment, {
        children: [(0, Rr.jsx)(Vr.n, {
          className: mr,
          disabled: Er.claiming,
          onClick: () => {
            Er.send((() => or.claim(Br.keys)))
          },
          children: [nr("achievements:claim"), ...(0, dr.H)(nr, Sr.code, Br.xp, Br.rewards)].join(" \xb7 ")
        }), Er.failed && (0, Rr.jsx)("span", {
          className: Xr,
          children: nr("achievements:claimFailed")
        })]
      }) : (0, Rr.jsx)(Vr.n, {
        className: mr,
        disabled: !0,
        children: nr("achievements:claimIn", {
          game: (0, dr.r)(nr, Wr.face.scope)
        })
      }) : null
    }

    function nr(rr) {
      let {
        snapshot: Wr,
        claims: or,
        className: mr,
        failedClassName: Zr
      } = rr;
      const {
        t: dr,
        selectedLanguage: Xr
      } = (0, xr.v)(), nr = gr("all"), Sr = Wr.claimable.length;
      return 0 === Sr ? null : (0, Rr.jsxs)(Rr.Fragment, {
        children: [(0, Rr.jsx)(Vr.n, {
          className: mr,
          disabled: nr.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Sr)
          },
          onClick: () => {
            nr.send(or.claimAll)
          },
          children: dr("achievements:claimAll", {
            count: Sr.toLocaleString(Xr.code)
          })
        }), nr.failed && (0, Rr.jsx)("span", {
          className: Zr,
          children: dr("achievements:claimFailed")
        })]
      })
    }
  },
  42405: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Er,
      d: () => nr
    });
    or(42408);
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(40013),
      dr = or(42388),
      Rr = or(40026),
      gr = or(42417),
      Xr = or(1425);

    function nr() {
      const {
        t: rr
      } = (0, Vr.v)();
      return (0, Xr.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: rr("achievements:unverifiedHint"),
        children: rr("achievements:unverified")
      })
    }

    function Sr(rr) {
      let {
        snapshot: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, Vr.v)(), Zr = mr.code, dr = (0, gr.d)(Wr);
      return (0, Xr.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Xr.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === dr.length ? or("achievements:creatorGamesEmpty") : or("achievements:creatorGamesNotice")
        }), dr.map((rr => (0, Xr.jsxs)("section", {
          className: xr()("AchievementCreatorGame", {
            Current: rr.current
          }),
          children: [(0, Xr.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Xr.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: rr.name
            }), (0, Xr.jsx)(nr, {}), (0, Xr.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === rr.total ? or("achievements:creatorUnlockedCount", {
                count: rr.unlocked.toLocaleString(Zr)
              }) : or("achievements:unlockedCount", {
                unlocked: rr.unlocked.toLocaleString(Zr),
                total: rr.total.toLocaleString(Zr)
              })
            })]
          }), rr.achievements.map((rr => (0, Xr.jsx)(Br, {
            view: rr
          }, rr.key)))]
        }, rr.scope)))]
      })
    }

    function Er(rr) {
      let {
        snapshot: Wr
      } = rr;
      const {
        t: or
      } = (0, Vr.v)();
      return 0 === (0, gr.d)(Wr).length ? null : (0, Xr.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Xr.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: or("achievements:creatorGames")
        }), (0, Xr.jsx)(Sr, {
          snapshot: Wr
        })]
      })
    }

    function Br(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, Vr.v)(), gr = null === Wr.unlockedAt;
      return (0, Xr.jsxs)("div", {
        className: xr()("AchievementRow", {
          Locked: gr
        }),
        children: [(0, Xr.jsx)(Zr.c, {
          className: "AchievementRowIcon",
          scope: Wr.scope,
          id: Wr.id,
          locked: gr
        }), (0, Xr.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Xr.jsx)("span", {
            className: "AchievementRowTitle",
            children: Wr.title
          }), (0, Xr.jsx)("span", {
            className: "AchievementRowDescription",
            children: Wr.description
          }), (0, Xr.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Wr.progress && (0, Xr.jsx)(dr.b, {
              value: Wr.progress.value,
              target: Wr.progress.target
            }), null !== Wr.unlockedAt && (0, Xr.jsx)("span", {
              children: or("achievements:unlockedOn", {
                date: (0, Rr.d)(mr.code, Wr.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  42425: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Xr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(40043),
      Zr = or(1329),
      dr = or(1644),
      Rr = or(40026),
      gr = or(1425);

    function Xr(rr) {
      let {
        level: Wr,
        totalXp: or,
        wide: mr = !1
      } = rr;
      const {
        t: Xr,
        selectedLanguage: nr
      } = (0, Zr.v)();
      if (!Vr.d) return null;
      const Sr = nr.code,
        Er = (0, Rr.T)(Xr, Sr, Wr);
      let Br;
      return mr ? Br = Er : void 0 !== or && (Br = Xr("achievements:xp", {
        xp: or.toLocaleString(Sr)
      })), (0, gr.jsxs)("div", {
        className: xr()("AchievementLevelChip", {
          Wide: mr
        }),
        title: Er,
        children: [(0, gr.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Vr.f)(Wr.level)
          },
          children: [(0, gr.jsx)(dr.e, {
            name: "trophy"
          }), Xr("achievements:accountLevel", {
            level: Wr.level.toLocaleString(Sr)
          })]
        }), (mr || void 0 !== Br) && (0, gr.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [mr && (0, gr.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, gr.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Wr.xpIntoLevel / Wr.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Br && (0, gr.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Br
          })]
        })]
      })
    }
  },
  42433: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr
    });
    const mr = 64;
    var xr = or(1793),
      Vr = or(1270),
      Zr = or(4859),
      dr = or(40036);
    async function Rr(rr) {
      const Wr = await Vr.userContextManager.getCurrentUserContext(),
        or = [];
      try {
        for (let Vr = 0; Vr < rr.length; Vr += mr) {
          const dr = {
              achKeys: rr.slice(Vr, Vr + mr)
            },
            Rr = await xr.e.makeSocialApiRequest("/social/claim-achievements", Wr, dr, {
              retries: 0
            });
          if (or.push(...Rr.achClaimed), Rr.achPass) {
            const {
              achPassSeasonId: rr,
              achPassXp: or,
              achPassGainedXp: mr
            } = Rr.achPass;
            Zr.d.noteClaimedXp(Wr, rr, or, mr)
          }
        }
      } finally {
        (0, dr.d)()
      }
      return or
    }
  },
  42386: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => nr,
      d: () => Xr
    });
    var mr = or(68),
      xr = or(1793),
      Vr = or(1270),
      Zr = or(40036);
    let dr = 0;
    const Rr = new Set;

    function gr(rr) {
      dr = rr;
      for (const Wr of Rr) Wr()
    }

    function Xr() {
      const [rr, Wr] = (0, mr.useState)(dr > 0);
      return (0, mr.useEffect)((() => {
        const rr = () => {
          Wr(dr > 0)
        };
        return rr(), Rr.add(rr), () => {
          Rr.delete(rr)
        }
      }), []), rr
    }
    async function nr(rr) {
      gr(dr + 1);
      try {
        const Wr = {
            achKeys: [...rr]
          },
          or = await xr.e.makeSocialApiRequest("/social/set-achievement-showcase", await Vr.userContextManager.getCurrentUserContext(), Wr, {
            retries: 0
          });
        return (0, Zr.d)(), or.achShowcase
      } finally {
        gr(dr - 1)
      }
    }
  },
  42417: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => Vr
    });
    var mr = or(4122);

    function xr(rr, Wr) {
      let or = 0;
      for (const Vr in rr.unlocks) {
        var xr;
        (null === (xr = (0, mr.k)(Vr)) || void 0 === xr ? void 0 : xr.scope) === Wr && or++
      }
      return or
    }

    function Vr(rr) {
      const {
        creatorSet: Wr
      } = rr, or = [];
      if (Wr) {
        const {
          scope: Vr,
          name: Zr
        } = Wr.game, dr = Wr.achievements.map((Wr => {
          const or = (0, mr.f)(Vr, Wr.id),
            xr = Object.hasOwn(rr.unlocks, or) ? rr.unlocks[or] : null,
            Zr = Object.hasOwn(rr.counters, or) ? rr.counters[or] : 0;
          return {
            key: or,
            scope: Vr,
            id: Wr.id,
            title: Wr.title,
            description: Wr.description,
            unlockedAt: xr,
            progress: null === xr && void 0 !== Wr.target ? {
              value: Math.min(Zr, Wr.target),
              target: Wr.target
            } : null
          }
        }));
        or.push({
          scope: Vr,
          name: Zr,
          current: !0,
          unlocked: xr(rr, Vr),
          total: dr.length,
          achievements: [...dr.filter((rr => null !== rr.unlockedAt)), ...dr.filter((rr => null === rr.unlockedAt))]
        })
      }
      for (const mr of rr.creatorGames) mr.scope !== (null === Wr || void 0 === Wr ? void 0 : Wr.game.scope) && or.push({
        scope: mr.scope,
        name: mr.name,
        current: !1,
        unlocked: xr(rr, mr.scope),
        total: null,
        achievements: []
      });
      return or
    }

    function Zr(rr, Wr) {
      const or = (0, mr.k)(Wr);
      if (!or || !(0, mr.j)(or.scope)) return null;
      const [xr] = Vr(rr), Zr = null !== xr && void 0 !== xr && xr.current && xr.scope === or.scope ? xr.achievements.find((rr => rr.key === Wr)) : void 0;
      return Zr ? {
        ...Zr,
        gameName: xr.name
      } : null
    }
  },
  42379: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Xr,
      g: () => Rr
    });
    var mr = or(68),
      xr = or(1793),
      Vr = or(1267);
    const Zr = 6e4;
    let dr = null;

    function Rr() {
      const {
        userContext: rr,
        isUserContextUpdating: Wr
      } = (0, Vr.d)(), [or, Rr] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        if (Wr) return;
        let or = !0;
        return Rr(null),
          function(rr, Wr) {
            var or;
            if ((null === (or = dr) || void 0 === or ? void 0 : or.userContext) === rr && Wr - dr.requestedAtMs < Zr) return dr.response;
            const mr = xr.e.makeSocialApiRequest("/social/get-friends-achievements", rr, {}),
              Vr = {
                userContext: rr,
                response: mr,
                requestedAtMs: Wr
              };
            return dr = Vr, mr.catch((() => {
              dr === Vr && (dr = null)
            })), mr
          }(rr, Date.now()).then((rr => {
            or && null !== rr.achHeld && Rr(rr)
          })).catch((rr => {
            console.error("Failed to load friends' achievements", rr)
          })), () => {
            or = !1
          }
      }), [Wr, rr]), or
    }
    let gr = null;

    function Xr(rr, Wr) {
      if (gr) return gr(Wr);
      const or = {
        achKey: Wr
      };
      return xr.e.makeSocialApiRequest("/social/get-achievement-friends", rr, or).then((rr => rr.achFriends))
    }
  },
  42427: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      i: () => Xr,
      j: () => nr
    });
    var mr = or(68),
      xr = or(40019),
      Vr = or(42320),
      Zr = or(42433),
      dr = or(42386),
      Rr = or(42362);
    const gr = {
        saveShowcase: dr.c,
        claim: Zr.b
      },
      Xr = {
        achAll: !0
      };

    function nr(rr, Wr) {
      const [or, Zr] = (0, mr.useState)(null), dr = (0, mr.useRef)(rr);
      (0, mr.useEffect)((() => {
        dr.current = rr
      }), [rr]);
      const gr = (0, mr.useMemo)((() => {
        var Wr;
        if (null === rr || void 0 === rr || !rr.achView || !rr.achAll) return null;
        const mr = (null === or || void 0 === or ? void 0 : or.over) === rr ? or : null,
          Zr = null === (Wr = rr.achOwnClaimable) || void 0 === Wr ? void 0 : Wr.filter((rr => !(null !== mr && void 0 !== mr && mr.claimed.includes(rr))));
        let dr;
        if (Zr && rr.achOwnAll) dr = function(rr, Wr, or) {
          var mr;
          const xr = {
            ...Wr.achClaims
          };
          for (const Vr of Object.keys(Wr.achUnlocks)) Object.hasOwn(xr, Vr) || or.includes(Vr) || (xr[Vr] = 0);
          return (0, Vr.e)({
            hasRecord: (null !== (mr = rr.achView.achXp) && void 0 !== mr ? mr : 0) > 0 || Object.keys(Wr.achUnlocks).length > 0,
            releasedScopes: rr.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: Wr.achUnlocks,
            claims: xr,
            counters: Wr.achCounters,
            showcase: rr.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(rr, rr.achOwnAll, Zr);
        else {
          const Wr = (0, Rr.d)(rr.achView, rr.achAll, rr.achReleasedScopes);
          dr = Zr ? function(rr, Wr) {
            const or = {
              ...rr.claims
            };
            for (const xr of Wr) delete or[xr];
            const mr = Wr.filter((rr => xr.h.isClaimableIn(rr, [])));
            return {
              ...rr,
              hasRecord: rr.xp > 0 || Object.keys(rr.unlocks).length > 0,
              claims: or,
              unclaimed: Wr,
              claimable: mr
            }
          }(Wr, Zr) : Wr
        }
        return null !== mr && void 0 !== mr && mr.showcase ? {
          ...dr,
          showcase: mr.showcase
        } : dr
      }), [rr, or]);
      if (!Wr) return {
        snapshot: gr,
        saveShowcase: null,
        claims: null
      };
      const Xr = rr => {
          const Wr = dr.current;
          Wr && Zr((or => rr((null === or || void 0 === or ? void 0 : or.over) === Wr ? or : {
            over: Wr,
            showcase: null,
            claimed: []
          })))
        },
        nr = async rr => {
          if (rr.length > 0) {
            const or = await Wr.claim(rr);
            Xr((rr => ({
              ...rr,
              claimed: [...rr.claimed, ...or]
            })))
          }
        };
      return {
        snapshot: gr,
        saveShowcase: async rr => {
          const or = await Wr.saveShowcase(rr);
          Xr((rr => ({
            ...rr,
            showcase: or
          })))
        },
        claims: {
          claim: nr,
          claimAll: () => {
            var rr;
            return nr(null !== (rr = null === gr || void 0 === gr ? void 0 : gr.claimable) && void 0 !== rr ? rr : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);