export const id = 155;
export const ids = [155, 238, 239];
export const modules = {
  36420: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    var Ps = qs(450),
      as = qs(36423);

    function Ys(ss, Ms, qs) {
      const Ys = Object.entries(Ms).sort(((ss, Ms) => Ms[1] - ss[1])),
        bs = (0, Ps.Hb)(ss);
      bs.push(ss ? "\n\n" : "\n");
      for (const [as, Bs] of Ys) {
        var gs, vs, Fs;
        const ss = null !== (gs = null === qs || void 0 === qs || null === (vs = qs[as]) || void 0 === vs ? void 0 : vs.icon) && void 0 !== gs ? gs : `${as} Enchantment`;
        bs.push({
          icon: ss,
          style: {
            fontSize: "1.5rem"
          }
        }), bs.push({
          str: `${as} ${null!==(Fs=(0,Ps.R)(Bs))&&void 0!==Fs?Fs:Bs}\n`
        })
      }
      bs.push({
        str: "\n"
      });
      for (const [Ps, Bs] of Ys) {
        var zs, Xs, ds, os;
        const ss = null !== (zs = null === qs || void 0 === qs || null === (Xs = qs[Ps]) || void 0 === Xs ? void 0 : Xs.icon) && void 0 !== zs ? zs : `${Ps} Enchantment`,
          Ms = null !== (ds = null === qs || void 0 === qs || null === (os = qs[Ps]) || void 0 === os ? void 0 : os.description) && void 0 !== ds ? ds : (0, as.m)(Ps);
        bs.push({
          icon: ss,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), bs.push({
          str: Ms,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), bs.push({
          str: "\n"
        })
      }
      return bs
    }
  },
  36429: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => Xs,
      c: () => Fs,
      g: () => ts,
      k: () => is,
      n: () => vs,
      r: () => Ds,
      v: () => zs,
      w: () => ds,
      y: () => Os
    });
    var Ps = qs(436),
      as = qs(766),
      Ys = qs(450),
      bs = qs(3365),
      gs = qs(36420);

    function vs(ss, Ms) {
      var qs;
      let {
        player: Ps,
        chestOrCreative: as
      } = ss;
      var Ys;
      return Ms < Ps.length ? null !== (Ys = Ps[Ms]) && void 0 !== Ys ? Ys : null : null !== (qs = as[Ms - Ps.length]) && void 0 !== qs ? qs : null
    }

    function Fs(ss) {
      var Ms;
      return null !== (Ms = ss.amount) && void 0 !== Ms ? Ms : 0
    }

    function zs(ss) {
      return 0 === ss.button || void 0 === ss.button
    }

    function Xs(ss) {
      return !!ss.shiftKey
    }

    function ds(ss) {
      return "touches" in ss || "touch" === ss.pointerType || "pen" === ss.pointerType
    }
    const os = new Set,
      Bs = 50;

    function Os(ss, Ms) {
      var qs;
      const Ps = null === (qs = ss[Ms]) || void 0 === qs ? void 0 : qs.displayName;
      return (0, as.F)(Ps) ? "string" !== typeof Ms ? "" : (!os.has(Ms) && os.size < Bs && (os.add(Ms), console.warn(`No item called "${Ms}", so its hover shows the name as given`)), Ms) : Ps
    }

    function is(ss, Ms, qs) {
      var vs, Fs, zs, Xs, ds, os, Bs, is, Ds, ts, Gs, Zs, Us, Qs;
      const Ws = ss.attributes,
        Es = null !== (vs = null === (Fs = Ms[ss.name]) || void 0 === Fs ? void 0 : Fs.rootName) && void 0 !== vs ? vs : ss.name,
        cs = null !== (zs = null !== (Xs = Ws.customDisplayName) && void 0 !== Xs ? Xs : null === (ds = Ms[ss.name]) || void 0 === ds ? void 0 : ds.displayName) && void 0 !== zs ? zs : Os(Ms, Es);
      let Ss = cs;
      const ps = null === (os = Ws.customAttributes) || void 0 === os ? void 0 : os.enchantmentTier;
      ps && (Ss = (0, Ys.Hb)(cs, {
        colour: Ys.yb[ps]
      }));
      const Hs = null !== (Bs = null !== (is = null !== (Ds = function(ss, Ms) {
        var qs;
        if (void 0 === ss || null !== (qs = Ms.customAttributes) && void 0 !== qs && qs.author) return ss;
        const as = (0, Ps.qc)(ss);
        return as.every((ss => "string" === typeof ss)) ? ss : as.map((ss => "string" === typeof ss ? ss : {
          icon: ss.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Ws.customDescription, Ws)) && void 0 !== Ds ? Ds : null === (ts = Ms[ss.name]) || void 0 === ts ? void 0 : ts.description) && void 0 !== is ? is : null === (Gs = Ms[Es]) || void 0 === Gs ? void 0 : Gs.description) && void 0 !== Bs ? Bs : "";
      let Ks = Hs;
      if (null !== (Zs = Ws.customAttributes) && void 0 !== Zs && Zs.enchantments) Ks = (0, gs.c)(Hs, Ws.customAttributes.enchantments, Ws.customAttributes.enchantmentData);
      else if (qs[Es]) Ks = (0, Ys.Hb)(Hs), Ks.push({
        str: "\n"
      }), Ks.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (Us = Ws.customAttributes) && void 0 !== Us && Us.mobSettings) {
        var ns, Is;
        const ss = Ws.customAttributes.mobSettings;
        var ks, xs;
        if (Ks = [], (0, as.F)(Ws.customAttributes.health) || (Ks.push({
            str: "\n"
          }), Ks.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Ks.push({
            str: " "
          }), Ks.push({
            str: Ws.customAttributes.health.toString()
          }), (0, as.F)(ss.maxHealth) || (Ks.push({
            str: "/"
          }), Ks.push({
            str: ss.maxHealth.toString()
          }))), !(0, as.F)(ss.attackDamage) && ss.attackDamage > 0 && (Ks.push({
            str: "\n"
          }), Ks.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Ks.push({
            str: " "
          }), Ks.push({
            str: ss.attackDamage.toString()
          })), !(0, as.F)(ss.secondaryAttackDamage) && ss.secondaryAttackDamage > 0 && (Ks.push({
            str: "\n"
          }), Ks.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Ks.push({
            str: " "
          }), Ks.push({
            str: ss.secondaryAttackDamage.toString()
          })), (0, as.F)(ss.baseRunningSpeed) || (Ks.push({
            str: "\n"
          }), Ks.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Ks.push({
            str: " "
          }), Ks.push({
            str: ss.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ss.metaInfo) Ks.push({
          str: "\n"
        }), Ks.push({
          str: {
            translationKey: "general:has"
          }
        }), Ks.push({
          str: " "
        }), Ks.push({
          icon: null !== (ks = null === (xs = ss.tameInfo) || void 0 === xs ? void 0 : xs.saddleItemName) && void 0 !== ks ? ks : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Ks.push({
            str: "\n"
          }), Ks.push({
            str: "\n"
          }), ss.petInfo && null !== (ns = ss.tameInfo) && void 0 !== ns && ns.supportsFriendship) {
          const Ms = bs.c.getIconsFromFriendshipPoints(ss.petInfo.friendshipPoints);
          for (const ss of Ms) Ks.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          Ks.push({
            str: "\n"
          });
          const qs = bs.c.getMobHungerLevel(ss.petInfo.lastFedAt);
          for (const ss of bs.c.hungerLevelIcons[qs]) Ks.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          Ks.push({
            str: " "
          }), Ks.push({
            str: bs.c.hungerLevelTranslations[qs],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ss.tameInfo && null !== (Is = ss.tameInfo) && void 0 !== Is && Is.supportsFriendship) {
          var Ls, Ts;
          let Ms = null !== (Ls = ss.tameInfo.likedFoods) && void 0 !== Ls ? Ls : [];
          Ks.push({
            str: "\n"
          }), Ks.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bs.c.feedTextColours[bs.c.MobFoodType.Superliked]
            }
          }), Ks.push({
            str: " "
          }), null !== (Ts = ss.petInfo) && void 0 !== Ts && Ts.superlikedFoodKnown ? (Ks.push({
            icon: ss.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Ms = Ms.filter((Ms => Ms !== ss.petInfo.superlikedFood))) : Ks.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Ks.push({
            str: "\n"
          }), Ks.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bs.c.feedTextColours[bs.c.MobFoodType.Liked]
            }
          }), Ks.push({
            str: " "
          });
          for (const ss of Ms) Ks.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          Ks.push({
            str: "\n"
          }), Ks.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bs.c.feedTextColours[bs.c.MobFoodType.Neutral]
            }
          }), Ks.push({
            str: " "
          });
          for (const qs of null !== (ls = ss.tameInfo.neutralFoods) && void 0 !== ls ? ls : []) {
            var ls;
            Ks.push({
              icon: qs,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Ks.push({
            str: "\n"
          }), Ks.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bs.c.feedTextColours[bs.c.MobFoodType.Disliked]
            }
          }), Ks.push({
            str: " "
          });
          for (const qs of null !== (As = ss.tameInfo.dislikedFoods) && void 0 !== As ? As : []) {
            var As;
            Ks.push({
              icon: qs,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Ks.length > 0 ? (Ks.shift(), Ks.unshift(...(0, Ys.Hb)(Hs))) : Ks = (0, Ys.Hb)(Hs)
      }
      return {
        name: Ss,
        desc: Ks,
        fontStyle: null !== (Qs = Ws.customAttributes) && void 0 !== Qs && Qs.author ? "italic" : "normal"
      }
    }

    function Ds(ss, Ms, qs, Ps) {
      const as = vs(ss, qs),
        Ys = vs(ss, Ps);
      if (!as) return !1;
      const bs = Ms[as.name].armourReduction,
        gs = Ms[Ys.name].armourReduction;
      if (gs === bs) {
        var Fs, zs, Xs, ds;
        const ss = null !== (Fs = null === (zs = as.attributes.customAttributes) || void 0 === zs ? void 0 : zs.enchantmentTier) && void 0 !== Fs ? Fs : "Tier 0",
          Ms = null !== (Xs = null === (ds = Ys.attributes.customAttributes) || void 0 === ds ? void 0 : ds.enchantmentTier) && void 0 !== Xs ? Xs : "Tier 0";
        return parseInt(ss.replace("Tier ", "")) >= parseInt(Ms.replace("Tier ", ""))
      }
      return bs > gs
    }

    function ts(ss) {
      let Ms;
      if ("number" === typeof ss) {
        const qs = document.querySelector(`[data-inven-idx="${ss}"]`);
        if (!qs) return null;
        Ms = qs.getBoundingClientRect()
      } else Ms = ss.getBoundingClientRect();
      return {
        x: Ms.left + Ms.width / 2,
        y: Ms.top + Ms.height / 2
      }
    }
  },
  36313: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => is,
      h: () => Ds,
      l: () => ts
    });
    var Ps = qs(60),
      as = qs(5649),
      Ys = qs(1467),
      bs = qs(4198),
      gs = qs(1785),
      vs = qs(1552);

    function Fs(ss) {
      let {
        text: Ms
      } = ss;
      const {
        t: qs
      } = (0, Ys.H)(), [Ps, Fs] = (0, bs.h)();
      return (0, vs.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, vs.jsx)("div", {
          className: "CopyTextRowText",
          children: Ms
        }), (0, vs.jsx)(gs.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, as.d)(Ms).catch((ss => {
              console.error("Failed to copy text:", ss)
            })), Fs()
          },
          disabled: Ps,
          children: qs(Ps ? "general:copied" : "general:copy")
        })]
      })
    }
    var zs = qs(1644),
      Xs = qs(5876),
      ds = qs(3719),
      os = qs(90),
      Bs = qs(2431),
      Os = qs(1796);

    function is(ss) {
      let {
        show: Ms,
        onClose: qs
      } = ss;
      const {
        requestedGameNameWithVariation: Ps,
        lobbyName: as,
        shownLobbyName: Ys
      } = (0, Bs.h)("connectedGame"), bs = (0, ds.d)(Ps, as, !1);
      return os.featureFlags.canUseInviteLinks && (0, vs.jsx)(Xs.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Ms,
        close: qs,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, vs.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, vs.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, vs.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, vs.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === bs ? (0, vs.jsx)(Os.c, {}) : bs, (0, vs.jsx)("br", {}), "Lobby Name: ", Ys, (0, vs.jsx)("br", {}), (0, vs.jsx)("br", {}), (0, vs.jsx)("br", {}), (0, vs.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, vs.jsx)(Ds, {})]
        })
      })
    }

    function Ds() {
      var ss;
      const Ms = null !== (ss = ts(os.featureFlags.canUseInviteLinks)) && void 0 !== ss ? ss : "Loading Link...";
      return os.featureFlags.canUseInviteLinks && (0, vs.jsx)(Fs, {
        text: Ms
      })
    }

    function ts(ss) {
      const [Ms, qs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (!ss) return;
        let Ms = !0;
        return (0, zs.B)().then((ss => {
          Ms && qs(ss)
        })).catch((ss => {
          console.error("Failed to get invite link:", ss)
        })), () => {
          Ms = !1
        }
      }), [ss]), Ms
    }
  },
  36400: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(2431),
      gs = qs(1552);

    function vs(ss) {
      const Ms = Math.floor(ss / 3600),
        qs = Math.floor(ss % 3600 / 60),
        Ps = Math.floor(ss % 60),
        as = `${qs.toString().padStart(2,"0")}:${Ps.toString().padStart(2,"0")}`;
      return Ms > 0 ? `${Ms}:${as}` : as
    }
    const Fs = (0, Ps.memo)((function(ss) {
      let {
        className: Ms
      } = ss;
      const {
        recording: qs,
        clipping: Ps,
        seconds: as
      } = (0, bs.h)("replayRecorder");
      return qs || Ps ? (0, gs.jsxs)("div", {
        className: Ys()("RecordingIndicator", {
          RecordingIndicatorClipping: !qs
        }, Ms),
        "data-camera-keeper": "",
        children: [(0, gs.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, gs.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: qs ? "REC" : "CLIP"
        }), qs && (0, gs.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: vs(as)
        })]
      }) : null
    }))
  },
  36558: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1552);
    const bs = 21,
      gs = 2 * Math.PI * bs;

    function vs(ss) {
      let {
        tier: Ms,
        state: qs,
        progress: Ps,
        size: vs = "large"
      } = ss;
      const Fs = as()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === vs,
        SeasonPassTierNodeLarge: "large" === vs,
        SeasonPassTierNodeReached: "reached" === qs,
        SeasonPassTierNodeEarning: "earning" === qs
      });
      if ("earning" !== qs || "large" === vs) return (0, Ys.jsx)("span", {
        className: Fs,
        children: (0, Ys.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Ms
        })
      });
      const zs = Math.max(0, Math.min(1, Ps));
      return (0, Ys.jsxs)("span", {
        className: Fs,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * zs),
        children: [(0, Ys.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Ys.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Ys.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: bs
          }), (0, Ys.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: bs,
            strokeDasharray: `${zs*gs} ${gs}`,
            transform: "rotate(-90 28 28)"
          }), (0, Ys.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Ys.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Ms
        })]
      })
    }
  },
  8289: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(60),
      as = qs(36);

    function Ys(ss, Ms) {
      var qs;
      const [Ys, bs] = (0, Ps.useState)(null !== (qs = as.h.getItem(ss)) && void 0 !== qs ? qs : Ms);
      return [Ys, Ms => {
        as.h.setItem(ss, Ms), bs(Ms)
      }]
    }
  },
  36473: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      e: () => Xs
    });
    var Ps = qs(10728),
      as = qs(28),
      Ys = qs(1777),
      bs = qs(36444),
      gs = qs(36460);
    const vs = "bedwarsShopKey";
    let Fs = null;

    function zs(ss, Ms) {
      const qs = (0, gs.o)(ss, (ss => (0, bs.d)(Ms, ss, (0, Ps.e)(ss, null))));
      JSON.stringify(qs) !== JSON.stringify(Fs) && (Fs = qs, as.l.ez(vs, qs, !0))
    }

    function Xs() {
      return (0, Ys.i)(vs, Fs)
    }
  },
  36460: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys,
      f: () => vs,
      g: () => os,
      h: () => Fs,
      k: () => gs,
      m: () => Bs,
      o: () => is,
      p: () => ds,
      q: () => Xs
    });
    var Ps = qs(36469),
      as = qs(36444);
    const Ys = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      bs = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function gs(ss) {
      return Object.keys(ss).some((Ms => !!ss[Ms].bedwars))
    }

    function vs(ss) {
      const Ms = [],
        qs = [];
      for (const Ps of (0, as.n)(ss)) {
        const as = ss[Ps].bedwars;
        as ? Ms.push({
          categoryKey: Ps,
          tab: as.tab
        }) : qs.push({
          categoryKey: Ps,
          tab: null
        })
      }
      return [...Ms, ...qs]
    }

    function Fs(ss) {
      return vs(ss).map((ss => {
        let {
          categoryKey: Ms
        } = ss;
        return Ms
      }))
    }

    function zs(ss, Ms) {
      var qs, Ps;
      return null !== (qs = null === (Ps = vs(ss).find((ss => ss.tab === Ms))) || void 0 === Ps ? void 0 : Ps.categoryKey) && void 0 !== qs ? qs : null
    }

    function Xs(ss, Ms) {
      const qs = ss.bedwars;
      return null !== qs && void 0 !== qs && qs.lost ? "lost" : !1 === ss.canBuy || null !== qs && void 0 !== qs && qs.tiers && qs.tiers.owned >= qs.tiers.total ? "done" : Ms ? "buy" : "short"
    }

    function ds(ss) {
      return (0, as.n)(ss).filter((Ms => {
        var qs;
        return !(null !== (qs = ss[Ms].bedwars) && void 0 !== qs && qs.board)
      }))
    }

    function os(ss) {
      const Ms = [];
      for (const as of Ps.f)
        for (const Ps in ss) {
          var qs;
          (null === (qs = ss[Ps].bedwars) || void 0 === qs ? void 0 : qs.board) === as && Ms.push({
            stat: as,
            itemKey: Ps
          })
        }
      return Ms
    }

    function Bs(ss, Ms) {
      let {
        columns: qs,
        boardRows: Ps
      } = Ms, as = 1;
      for (const {
          categoryKey: Ys,
          tab: bs
        }
        of vs(ss)) {
        if (null === bs) continue;
        const Ms = ss[Ys].items,
          gs = Math.ceil(ds(Ms).length / qs);
        as = Math.max(as, os(Ms).length > 0 ? gs + Ps : gs)
      }
      return as
    }

    function Os(ss, Ms) {
      const qs = zs(ss, "quickBuy");
      return null !== qs && Object.values(ss[qs].items).some(Ms)
    }

    function is(ss, Ms) {
      if (!gs(ss)) return null;
      const qs = function(ss) {
        return null !== zs(ss, "quickBuy") ? "quickBuy" : null !== zs(ss, "upgrades") ? "upgrades" : null
      }(ss);
      return {
        opens: qs && zs(ss, qs),
        goldDot: Os(ss, Ms)
      }
    }
  },
  36322: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      c: () => Ps
    });
    const Ps = "image/jpeg",
      as = "jpg"
  },
  36331: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      e: () => Fs,
      h: () => zs
    });
    var Ps = qs(2059),
      as = qs(5046),
      Ys = qs(90),
      bs = qs(2126),
      gs = qs(36322);

    function vs() {
      return !(0, Ys.isMobileApp)() || Ps.appBridge.supports("photos")
    }
    async function Fs(ss) {
      var Ms, qs;
      if ((0, Ys.isMobileApp)()) {
        const {
          saved: Ms
        } = await Ps.appBridge.request("photos.save", {
          data: await (0, as.f)(ss),
          mimeType: gs.c
        });
        return Ms ? "saved" : "denied"
      }
      return (0, Ys.isIOS)() && null !== (Ms = (qs = navigator).canShare) && void 0 !== Ms && Ms.call(qs, {
        files: [ss]
      }) ? zs(ss) : ((0, bs.d)(ss, ss.name), "saved")
    }
    async function zs(ss) {
      try {
        return await navigator.share({
          files: [ss]
        }), "shared"
      } catch (Ms) {
        if (Ms instanceof DOMException && "AbortError" === Ms.name) return "PM";
        if (Ms instanceof DOMException && "NotAllowedError" === Ms.name) return "needsTap";
        throw Ms
      }
    }
  },
  36317: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Bs,
      e: () => Os,
      i: () => is,
      k: () => Ds
    });
    var Ps = qs(25),
      as = qs(36286),
      Ys = qs(1985),
      bs = qs(36320);
    const gs = 64,
      vs = 8;
    async function Fs(ss) {
      try {
        const Ms = await createImageBitmap(ss, {
          resizeWidth: gs,
          resizeHeight: gs,
          resizeQuality: "high"
        });
        try {
          const ss = document.createElement("canvas");
          ss.width = gs, ss.height = gs;
          const qs = ss.getContext("2d", {
            willReadFrequently: !0
          });
          return qs.drawImage(Ms, 0, 0, gs, gs),
            function(ss) {
              for (let Ms = 0; Ms < ss.length; Ms += 4)
                if (ss[Ms] > vs || ss[Ms + 1] > vs || ss[Ms + 2] > vs) return !1;
              return !0
            }(qs.getImageData(0, 0, gs, gs).data)
        } finally {
          Ms.close()
        }
      } catch (Ms) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Ms), !1
      }
    }
    var zs = qs(36322);
    const Xs = 8294400,
      ds = .92,
      os = 3;
    class Bs extends Error {
      constructor(ss) {
        super(`The photo came out blank ${ss} times`), this.name = "BlankPhotoError"
      }
    }

    function Os() {
      (0, Ys.f)(), Ps.d.set({
        screenshotMode: !0
      })
    }

    function is() {
      Ps.d.set({
        screenshotMode: !1
      })
    }
    async function Ds() {
      const ss = performance.now(),
        Ms = await async function(ss, Ms) {
          let qs = 0;
          for (; qs < os;) {
            let as;
            try {
              as = await ss()
            } catch (Ps) {
              if (0 === qs) throw Ps;
              return {
                outcome: "failed",
                error: Ps,
                blanks: qs
              }
            }
            if (!await Ms(as)) return {
              outcome: "saved",
              blob: as,
              blanks: qs
            };
            qs++
          }
          return {
            outcome: "refused",
            blanks: qs
          }
        }((async () => {
          const {
            width: ss,
            height: Ms,
            scale: qs
          } = function(ss, Ms, qs) {
            const Ps = Math.max(1, ss),
              as = Math.max(1, Ms),
              Ys = Math.min(Math.max(1, qs), Math.sqrt(Xs / (Ps * as)));
            return {
              width: Math.round(Ps * Ys),
              height: Math.round(as * Ys),
              scale: Ys
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await as.devTools.capturePhoto(ss, Ms, {
            scale: qs,
            type: zs.c,
            quality: ds
          })).blob
        }), Fs);
      if (Ms.blanks > 0) {
        const Ps = (0, bs.b)();
        qs.e(339).then((() => qs(44542))).then((qs => {
          let {
            reportBlankPhoto: as
          } = qs;
          as(Ms.blanks, Ms.outcome, ss, Ps)
        })).catch((ss => {
          console.warn("Screenshot mode: couldn't report a blank photo", ss)
        }))
      }
      switch (Ms.outcome) {
        case "saved":
          return new File([Ms.blob], function(ss) {
            const Ms = ss => String(ss).padStart(2, "0"),
              qs = `${ss.getFullYear()}${Ms(ss.getMonth()+1)}${Ms(ss.getDate())}`,
              Ps = `${Ms(ss.getHours())}${Ms(ss.getMinutes())}${Ms(ss.getSeconds())}`;
            return `bloxd-${qs}-${Ps}.${zs.b}`
          }(new Date), {
            type: zs.c
          });
        case "refused":
          throw new Bs(Ms.blanks);
        case "failed":
          throw Ms.error
      }
    }
  },
  36444: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      d: () => Ys,
      g: () => as,
      j: () => vs,
      n: () => bs
    });
    var Ps = qs(766);

    function as(ss, Ms) {
      return !(0, Ps.F)(Ms) && !(0, Ps.F)(ss) && Ms in ss
    }

    function Ys(ss, Ms, qs) {
      var as, Ys;
      return (isNaN(qs) || (0, Ps.F)(Ms.currency) || !(0, Ps.F)(ss) && Ms.currency in ss && qs <= ss[Ms.currency].amount) && (null === (as = Ms.canBuy) || void 0 === as || as) && !(null !== (Ys = Ms.hidden) && void 0 !== Ys && Ys)
    }

    function bs(ss) {
      return ss ? Object.keys(ss).sort(((Ms, qs) => {
        var Ps, as, Ys, bs;
        const gs = (null !== (Ps = null === (as = ss[qs]) || void 0 === as ? void 0 : as.sortPriority) && void 0 !== Ps ? Ps : 0) - (null !== (Ys = null === (bs = ss[Ms]) || void 0 === bs ? void 0 : bs.sortPriority) && void 0 !== Ys ? Ys : 0);
        return 0 !== gs ? gs : Ms.localeCompare(qs)
      })) : []
    }
    const gs = 3e3,
      vs = "openShopOnCategory"
  },
  36511: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    const Ps = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      as = {
        ...Ps,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ys = {
        player: Ps,
        store: as,
        showcase: {
          ...as,
          target: [0, 1.9, 0]
        }
      }
  },
  36294: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    const Ps = new Set(["chunkBorders"])
  },
  36286: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      ALL_DEV_TOOLS: () => bs,
      coreDevTools: () => Fs,
      devTools: () => vs
    });
    var Ps = qs(1048),
      as = qs(1576),
      Ys = qs(36294);
    const bs = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function gs() {
      const {
        noaDevTools: ss
      } = await qs.e(296).then((() => qs(44539)));
      return ss
    }
    const vs = new class {
        constructor() {
          this.loadHost = gs, this.tools = bs
        }
        setHost(ss) {
          this.tools = null === ss ? bs : ss.tools, this.loadHost = null === ss ? gs : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, Ms) {
          const qs = await this.loadHost();
          await qs.downloadScene(ss, Ms)
        }
        async setAmbientLightIntensity(ss) {
          const Ms = await this.loadHost();
          await Ms.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, Ms, qs) {
          return (await this.loadHost()).capturePhoto(ss, Ms, qs)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Fs = {
        tools: Ys.c,
        downloadScene: async () => {
          throw new Error("This client can't download the scene")
        },
        setAmbientLightIntensity: async () => {
          throw new Error("This client can't set the ambient light")
        },
        capturePhoto: async () => {
          throw new Error("No game is drawing yet")
        },
        snapshotNextFrame: async () => {
          throw new Error("No game is drawing yet")
        }
      };
    Ps.J && vs.setHost(Fs), (0, as.P)((() => {
      vs.setHost(Fs)
    }))
  },
  36505: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as.b,
      e: () => Ys,
      g: () => Fs
    });
    var Ps = qs(1900),
      as = qs(36511);

    function Ys(ss) {
      var Ms;
      return {
        ...as.b.store,
        yaw: as.b.store.yaw + (null !== (Ms = Ps.b[ss].previewYaw) && void 0 !== Ms ? Ms : 0)
      }
    }

    function bs(ss, Ms) {
      ss instanceof Promise ? ss.then(Ms).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Ms(ss)
    }
    class gs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Ms;
        this.view = ss, null === (Ms = this.opened) || void 0 === Ms || Ms.show(ss)
      }
      resize(ss, Ms) {
        var qs;
        this.size = {
          width: ss,
          height: Ms
        }, null === (qs = this.opened) || void 0 === qs || qs.resize(ss, Ms)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class vs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Ms) {
        var qs;
        null === (qs = this.opened) || void 0 === qs || qs.setCosmetic(ss, Ms)
      }
      setNametag(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setNametag(ss)
      }
      playEmote(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.playEmote(ss)
      }
      setOrbit(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Ms;
        await this.ready, await (null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.untilDrawn(ss))
      }
      resize() {
        for (var ss, Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        this.size = qs, null === (ss = this.opened) || void 0 === ss || ss.resize(...qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Fs = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ss) {
        this.host = ss
      }
      setDefaultHost(ss) {
        this.makeDefault = ss
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ss) {
        return new gs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new gs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new gs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Ms) {
        return new vs(this.current().openCharacter(ss, Ms))
      }
    }
  },
  36498: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps.c,
      e: () => Ps.e,
      h: () => Ps.g
    });
    var Ps = qs(36505);
    class as {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Ys {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new as((() => Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(315), qs.e(123), qs.e(316), qs.e(96), qs.e(93), qs.e(97), qs.e(313), qs.e(94), qs.e(95), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(340), qs.e(287), qs.e(303), qs.e(318), qs.e(321), qs.e(99), qs.e(280), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(98), qs.e(186)]).then((() => qs(44557))))), this.characterScene = new as((() => Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(315), qs.e(123), qs.e(316), qs.e(96), qs.e(93), qs.e(97), qs.e(313), qs.e(94), qs.e(95), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(340), qs.e(176), qs.e(287), qs.e(303), qs.e(318), qs.e(321), qs.e(99), qs.e(242), qs.e(280), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(269), qs.e(98), qs.e(304), qs.e(184)]).then((() => qs(44660)))))
      }
      openMob(ss) {
        return this.mobScene.run((Ms => Ms.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Ms => Ms.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Ms => Ms.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Ms) {
        return this.characterScene.run((qs => qs.openCharacterPreview(ss, Ms)))
      }
    }
    Ps.g.setDefaultHost((() => new Ys))
  },
  36320: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => as
    });
    let Ps = null;

    function as() {
      Ps = performance.now()
    }

    function Ys() {
      return Ps
    }
  },
  36550: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ds,
      d: () => zs,
      e: () => Xs,
      g: () => Fs,
      j: () => vs
    });
    var Ps = qs(789),
      as = qs(4016),
      Ys = qs(1900);
    const bs = Ps.t.filter((ss => !Ys.g.includes(ss)));

    function gs(ss, Ms) {
      return bs.includes(ss) && "string" === typeof Ms && (0, as.f)(ss, Ms)
    }

    function vs(ss) {
      const Ms = {};
      for (const qs of bs) {
        const Ps = ss[qs];
        void 0 !== Ps && gs(qs, Ps) && (Ms[qs] = Ps)
      }
      return Ms
    }

    function Fs(ss) {
      return 0 === Object.keys(ss).length
    }

    function zs(ss, Ms) {
      return Object.entries(ss).every((ss => {
        let [qs, Ps] = ss;
        return Ms[qs] === Ps
      }))
    }

    function Xs(ss, Ms) {
      return zs(ss, Ms) && zs(Ms, ss)
    }

    function ds(ss, Ms, qs) {
      return ss.some(((ss, Ps) => Ps !== qs && !Fs(ss) && Xs(ss, Ms)))
    }
  },
  36469: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      f: () => as
    });
    const Ps = "bedwarsQuickBuy",
      as = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);