export const id = 155;
export const ids = [155, 238, 239];
export const modules = {
  36513: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(404),
      os = ts(36519);

    function Es(ss, Cs, ts) {
      const Es = Object.entries(Cs).sort(((ss, Cs) => Cs[1] - ss[1])),
        Ps = (0, ks.Qb)(ss);
      Ps.push(ss ? "\n\n" : "\n");
      for (const [os, fs] of Es) {
        var Os, zs, hs;
        const ss = null !== (Os = null === ts || void 0 === ts || null === (zs = ts[os]) || void 0 === zs ? void 0 : zs.icon) && void 0 !== Os ? Os : `${os} Enchantment`;
        Ps.push({
          icon: ss,
          style: {
            fontSize: "1.5rem"
          }
        }), Ps.push({
          str: `${os} ${null!==(hs=(0,ks.T)(fs))&&void 0!==hs?hs:fs}\n`
        })
      }
      Ps.push({
        str: "\n"
      });
      for (const [ks, fs] of Es) {
        var ps, xs, Ds, qs;
        const ss = null !== (ps = null === ts || void 0 === ts || null === (xs = ts[ks]) || void 0 === xs ? void 0 : xs.icon) && void 0 !== ps ? ps : `${ks} Enchantment`,
          Cs = null !== (Ds = null === ts || void 0 === ts || null === (qs = ts[ks]) || void 0 === qs ? void 0 : qs.description) && void 0 !== Ds ? Ds : (0, os.g)(ks);
        Ps.push({
          icon: ss,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Ps.push({
          str: Cs,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Ps.push({
          str: "\n"
        })
      }
      return Ps
    }
  },
  36528: (ss, Cs, ts) => {
    ts.d(Cs, {
      D: () => xs,
      e: () => hs,
      h: () => ws,
      l: () => Ts,
      n: () => zs,
      r: () => Ms,
      t: () => ps,
      x: () => Ds,
      z: () => Hs
    });
    var ks = ts(392),
      os = ts(707),
      Es = ts(404),
      Ps = ts(3387),
      Os = ts(36513);

    function zs(ss, Cs) {
      var ts;
      let {
        player: ks,
        chestOrCreative: os
      } = ss;
      var Es;
      return Cs < ks.length ? null !== (Es = ks[Cs]) && void 0 !== Es ? Es : null : null !== (ts = os[Cs - ks.length]) && void 0 !== ts ? ts : null
    }

    function hs(ss) {
      var Cs;
      return null !== (Cs = ss.amount) && void 0 !== Cs ? Cs : 0
    }

    function ps(ss) {
      return 0 === ss.button || void 0 === ss.button
    }

    function xs(ss) {
      return !!ss.shiftKey
    }

    function Ds(ss) {
      return "touches" in ss || "touch" === ss.pointerType || "pen" === ss.pointerType
    }
    const qs = new Set,
      fs = 50;

    function Hs(ss, Cs) {
      var ts;
      const ks = null === (ts = ss[Cs]) || void 0 === ts ? void 0 : ts.displayName;
      return (0, os.N)(ks) ? "string" !== typeof Cs ? "" : (!qs.has(Cs) && qs.size < fs && (qs.add(Cs), console.warn(`No item called "${Cs}", so its hover shows the name as given`)), Cs) : ks
    }

    function Ts(ss, Cs, ts) {
      var zs, hs, ps, xs, Ds, qs, fs, Ts, Ms, ws, Xs, As, Ss, us;
      const ns = ss.attributes,
        vs = null !== (zs = null === (hs = Cs[ss.name]) || void 0 === hs ? void 0 : hs.rootName) && void 0 !== zs ? zs : ss.name,
        ls = null !== (ps = null !== (xs = ns.customDisplayName) && void 0 !== xs ? xs : null === (Ds = Cs[ss.name]) || void 0 === Ds ? void 0 : Ds.displayName) && void 0 !== ps ? ps : Hs(Cs, vs);
      let Vs = ls;
      const Gs = null === (qs = ns.customAttributes) || void 0 === qs ? void 0 : qs.enchantmentTier;
      Gs && (Vs = (0, Es.Qb)(ls, {
        colour: Es.Eb[Gs]
      }));
      const as = null !== (fs = null !== (Ts = null !== (Ms = function(ss, Cs) {
        var ts;
        if (void 0 === ss || null !== (ts = Cs.customAttributes) && void 0 !== ts && ts.author) return ss;
        const os = (0, ks.pc)(ss);
        return os.every((ss => "string" === typeof ss)) ? ss : os.map((ss => "string" === typeof ss ? ss : {
          icon: ss.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(ns.customDescription, ns)) && void 0 !== Ms ? Ms : null === (ws = Cs[ss.name]) || void 0 === ws ? void 0 : ws.description) && void 0 !== Ts ? Ts : null === (Xs = Cs[vs]) || void 0 === Xs ? void 0 : Xs.description) && void 0 !== fs ? fs : "";
      let Fs = as;
      if (null !== (As = ns.customAttributes) && void 0 !== As && As.enchantments) Fs = (0, Os.b)(as, ns.customAttributes.enchantments, ns.customAttributes.enchantmentData);
      else if (ts[vs]) Fs = (0, Es.Qb)(as), Fs.push({
        str: "\n"
      }), Fs.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (Ss = ns.customAttributes) && void 0 !== Ss && Ss.mobSettings) {
        var Bs, bs;
        const ss = ns.customAttributes.mobSettings;
        var cs, Ks;
        if (Fs = [], (0, os.N)(ns.customAttributes.health) || (Fs.push({
            str: "\n"
          }), Fs.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Fs.push({
            str: " "
          }), Fs.push({
            str: ns.customAttributes.health.toString()
          }), (0, os.N)(ss.maxHealth) || (Fs.push({
            str: "/"
          }), Fs.push({
            str: ss.maxHealth.toString()
          }))), !(0, os.N)(ss.attackDamage) && ss.attackDamage > 0 && (Fs.push({
            str: "\n"
          }), Fs.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Fs.push({
            str: " "
          }), Fs.push({
            str: ss.attackDamage.toString()
          })), !(0, os.N)(ss.secondaryAttackDamage) && ss.secondaryAttackDamage > 0 && (Fs.push({
            str: "\n"
          }), Fs.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Fs.push({
            str: " "
          }), Fs.push({
            str: ss.secondaryAttackDamage.toString()
          })), (0, os.N)(ss.baseRunningSpeed) || (Fs.push({
            str: "\n"
          }), Fs.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Fs.push({
            str: " "
          }), Fs.push({
            str: ss.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ss.metaInfo) Fs.push({
          str: "\n"
        }), Fs.push({
          str: {
            translationKey: "general:has"
          }
        }), Fs.push({
          str: " "
        }), Fs.push({
          icon: null !== (cs = null === (Ks = ss.tameInfo) || void 0 === Ks ? void 0 : Ks.saddleItemName) && void 0 !== cs ? cs : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Fs.push({
            str: "\n"
          }), Fs.push({
            str: "\n"
          }), ss.petInfo && null !== (Bs = ss.tameInfo) && void 0 !== Bs && Bs.supportsFriendship) {
          const Cs = Ps.d.getIconsFromFriendshipPoints(ss.petInfo.friendshipPoints);
          for (const ss of Cs) Fs.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          Fs.push({
            str: "\n"
          });
          const ts = Ps.d.getMobHungerLevel(ss.petInfo.lastFedAt);
          for (const ss of Ps.d.hungerLevelIcons[ts]) Fs.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          Fs.push({
            str: " "
          }), Fs.push({
            str: Ps.d.hungerLevelTranslations[ts],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ss.tameInfo && null !== (bs = ss.tameInfo) && void 0 !== bs && bs.supportsFriendship) {
          var Rs, Ls;
          let Cs = null !== (Rs = ss.tameInfo.likedFoods) && void 0 !== Rs ? Rs : [];
          Fs.push({
            str: "\n"
          }), Fs.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ps.d.feedTextColours[Ps.d.MobFoodType.Superliked]
            }
          }), Fs.push({
            str: " "
          }), null !== (Ls = ss.petInfo) && void 0 !== Ls && Ls.superlikedFoodKnown ? (Fs.push({
            icon: ss.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Cs = Cs.filter((Cs => Cs !== ss.petInfo.superlikedFood))) : Fs.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Fs.push({
            str: "\n"
          }), Fs.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ps.d.feedTextColours[Ps.d.MobFoodType.Liked]
            }
          }), Fs.push({
            str: " "
          });
          for (const ss of Cs) Fs.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          Fs.push({
            str: "\n"
          }), Fs.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ps.d.feedTextColours[Ps.d.MobFoodType.Neutral]
            }
          }), Fs.push({
            str: " "
          });
          for (const ts of null !== (gs = ss.tameInfo.neutralFoods) && void 0 !== gs ? gs : []) {
            var gs;
            Fs.push({
              icon: ts,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Fs.push({
            str: "\n"
          }), Fs.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ps.d.feedTextColours[Ps.d.MobFoodType.Disliked]
            }
          }), Fs.push({
            str: " "
          });
          for (const ts of null !== (Us = ss.tameInfo.dislikedFoods) && void 0 !== Us ? Us : []) {
            var Us;
            Fs.push({
              icon: ts,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Fs.length > 0 ? (Fs.shift(), Fs.unshift(...(0, Es.Qb)(as))) : Fs = (0, Es.Qb)(as)
      }
      return {
        name: Vs,
        desc: Fs,
        fontStyle: null !== (us = ns.customAttributes) && void 0 !== us && us.author ? "italic" : "normal"
      }
    }

    function Ms(ss, Cs, ts, ks) {
      const os = zs(ss, ts),
        Es = zs(ss, ks);
      if (!os) return !1;
      const Ps = Cs[os.name].armourReduction,
        Os = Cs[Es.name].armourReduction;
      if (Os === Ps) {
        var hs, ps, xs, Ds;
        const ss = null !== (hs = null === (ps = os.attributes.customAttributes) || void 0 === ps ? void 0 : ps.enchantmentTier) && void 0 !== hs ? hs : "Tier 0",
          Cs = null !== (xs = null === (Ds = Es.attributes.customAttributes) || void 0 === Ds ? void 0 : Ds.enchantmentTier) && void 0 !== xs ? xs : "Tier 0";
        return parseInt(ss.replace("Tier ", "")) >= parseInt(Cs.replace("Tier ", ""))
      }
      return Ps > Os
    }

    function ws(ss) {
      let Cs;
      if ("number" === typeof ss) {
        const ts = document.querySelector(`[data-inven-idx="${ss}"]`);
        if (!ts) return null;
        Cs = ts.getBoundingClientRect()
      } else Cs = ss.getBoundingClientRect();
      return {
        x: Cs.left + Cs.width / 2,
        y: Cs.top + Cs.height / 2
      }
    }
  },
  36378: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ts,
      g: () => Ms,
      i: () => ws
    });
    var ks = ts(49),
      os = ts(5742),
      Es = ts(1428),
      Ps = ts(4248),
      Os = ts(1766),
      zs = ts(1516);

    function hs(ss) {
      let {
        text: Cs
      } = ss;
      const {
        t: ts
      } = (0, Es.F)(), [ks, hs] = (0, Ps.g)();
      return (0, zs.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, zs.jsx)("div", {
          className: "CopyTextRowText",
          children: Cs
        }), (0, zs.jsx)(Os.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, os.e)(Cs).catch((ss => {
              console.error("Failed to copy text:", ss)
            })), hs()
          },
          disabled: ks,
          children: ts(ks ? "general:copied" : "general:copy")
        })]
      })
    }
    var ps = ts(1610),
      xs = ts(5972),
      Ds = ts(3727),
      qs = ts(91),
      fs = ts(2418),
      Hs = ts(1778);

    function Ts(ss) {
      let {
        show: Cs,
        onClose: ts
      } = ss;
      const {
        requestedGameNameWithVariation: ks,
        lobbyName: os,
        shownLobbyName: Es
      } = (0, fs.g)("connectedGame"), Ps = (0, Ds.e)(ks, os, !1);
      return qs.featureFlags.canUseInviteLinks && (0, zs.jsx)(xs.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Cs,
        close: ts,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, zs.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, zs.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, zs.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, zs.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Ps ? (0, zs.jsx)(Hs.b, {}) : Ps, (0, zs.jsx)("br", {}), "Lobby Name: ", Es, (0, zs.jsx)("br", {}), (0, zs.jsx)("br", {}), (0, zs.jsx)("br", {}), (0, zs.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, zs.jsx)(Ms, {})]
        })
      })
    }

    function Ms() {
      var ss;
      const Cs = null !== (ss = ws(qs.featureFlags.canUseInviteLinks)) && void 0 !== ss ? ss : "Loading Link...";
      return qs.featureFlags.canUseInviteLinks && (0, zs.jsx)(hs, {
        text: Cs
      })
    }

    function ws(ss) {
      const [Cs, ts] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        if (!ss) return;
        let Cs = !0;
        return (0, ps.v)().then((ss => {
          Cs && ts(ss)
        })).catch((ss => {
          console.error("Failed to get invite link:", ss)
        })), () => {
          Cs = !1
        }
      }), [ss]), Cs
    }
  },
  36482: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(2418),
      Os = ts(1516);

    function zs(ss) {
      const Cs = Math.floor(ss / 3600),
        ts = Math.floor(ss % 3600 / 60),
        ks = Math.floor(ss % 60),
        os = `${ts.toString().padStart(2,"0")}:${ks.toString().padStart(2,"0")}`;
      return Cs > 0 ? `${Cs}:${os}` : os
    }
    const hs = (0, ks.memo)((function(ss) {
      let {
        className: Cs
      } = ss;
      const {
        recording: ts,
        clipping: ks,
        seconds: os
      } = (0, Ps.g)("replayRecorder");
      return ts || ks ? (0, Os.jsxs)("div", {
        className: Es()("RecordingIndicator", {
          RecordingIndicatorClipping: !ts
        }, Cs),
        "data-camera-keeper": "",
        children: [(0, Os.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Os.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: ts ? "REC" : "CLIP"
        }), ts && (0, Os.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: zs(os)
        })]
      }) : null
    }))
  },
  36660: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => zs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1516);
    const Ps = 21,
      Os = 2 * Math.PI * Ps;

    function zs(ss) {
      let {
        tier: Cs,
        state: ts,
        progress: ks,
        size: zs = "large"
      } = ss;
      const hs = os()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === zs,
        SeasonPassTierNodeLarge: "large" === zs,
        SeasonPassTierNodeReached: "reached" === ts,
        SeasonPassTierNodeEarning: "earning" === ts
      });
      if ("earning" !== ts || "large" === zs) return (0, Es.jsx)("span", {
        className: hs,
        children: (0, Es.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Cs
        })
      });
      const ps = Math.max(0, Math.min(1, ks));
      return (0, Es.jsxs)("span", {
        className: hs,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * ps),
        children: [(0, Es.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Es.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Es.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Ps
          }), (0, Es.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Ps,
            strokeDasharray: `${ps*Os} ${Os}`,
            transform: "rotate(-90 28 28)"
          }), (0, Es.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Es.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Cs
        })]
      })
    }
  },
  8504: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(49),
      os = ts(21);

    function Es(ss, Cs) {
      var ts;
      const [Es, Ps] = (0, ks.useState)(null !== (ts = os.i.getItem(ss)) && void 0 !== ts ? ts : Cs);
      return [Es, Cs => {
        os.i.setItem(ss, Cs), Ps(Cs)
      }]
    }
  },
  36568: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      g: () => xs
    });
    var ks = ts(10961),
      os = ts(14),
      Es = ts(1762),
      Ps = ts(36535),
      Os = ts(36558);
    const zs = "bedwarsShopKey";
    let hs = null;

    function ps(ss, Cs) {
      const ts = (0, Os.y)(ss, (ss => (0, Ps.c)(Cs, ss, (0, ks.d)(ss, null))));
      JSON.stringify(ts) !== JSON.stringify(hs) && (hs = ts, os.j.vx(zs, ts, !0))
    }

    function xs() {
      return (0, Es.g)(zs, hs)
    }
  },
  36558: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => Ds,
      C: () => xs,
      d: () => Ps,
      e: () => Es,
      i: () => zs,
      l: () => qs,
      n: () => hs,
      r: () => Os,
      u: () => fs,
      y: () => Ts
    });
    var ks = ts(36561),
      os = ts(36535);
    const Es = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      Ps = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function Os(ss) {
      return Object.keys(ss).some((Cs => !!ss[Cs].bedwars))
    }

    function zs(ss) {
      const Cs = [],
        ts = [];
      for (const ks of (0, os.l)(ss)) {
        const os = ss[ks].bedwars;
        os ? Cs.push({
          categoryKey: ks,
          tab: os.tab
        }) : ts.push({
          categoryKey: ks,
          tab: null
        })
      }
      return [...Cs, ...ts]
    }

    function hs(ss) {
      return zs(ss).map((ss => {
        let {
          categoryKey: Cs
        } = ss;
        return Cs
      }))
    }

    function ps(ss, Cs) {
      var ts, ks;
      return null !== (ts = null === (ks = zs(ss).find((ss => ss.tab === Cs))) || void 0 === ks ? void 0 : ks.categoryKey) && void 0 !== ts ? ts : null
    }

    function xs(ss, Cs) {
      const ts = ss.bedwars;
      return null !== ts && void 0 !== ts && ts.lost ? "lost" : !1 === ss.canBuy || null !== ts && void 0 !== ts && ts.tiers && ts.tiers.owned >= ts.tiers.total ? "done" : Cs ? "buy" : "short"
    }

    function Ds(ss) {
      return (0, os.l)(ss).filter((Cs => {
        var ts;
        return !(null !== (ts = ss[Cs].bedwars) && void 0 !== ts && ts.board)
      }))
    }

    function qs(ss) {
      const Cs = [];
      for (const os of ks.h)
        for (const ks in ss) {
          var ts;
          (null === (ts = ss[ks].bedwars) || void 0 === ts ? void 0 : ts.board) === os && Cs.push({
            stat: os,
            itemKey: ks
          })
        }
      return Cs
    }

    function fs(ss, Cs) {
      let {
        columns: ts,
        boardRows: ks
      } = Cs, os = 1;
      for (const {
          categoryKey: Es,
          tab: Ps
        }
        of zs(ss)) {
        if (null === Ps) continue;
        const Cs = ss[Es].items,
          Os = Math.ceil(Ds(Cs).length / ts);
        os = Math.max(os, qs(Cs).length > 0 ? Os + ks : Os)
      }
      return os
    }

    function Hs(ss, Cs) {
      const ts = ps(ss, "quickBuy");
      return null !== ts && Object.values(ss[ts].items).some(Cs)
    }

    function Ts(ss, Cs) {
      if (!Os(ss)) return null;
      const ts = function(ss) {
        return null !== ps(ss, "quickBuy") ? "quickBuy" : null !== ps(ss, "upgrades") ? "upgrades" : null
      }(ss);
      return {
        opens: ts && ps(ss, ts),
        goldDot: Hs(ss, Cs)
      }
    }
  },
  36396: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      e: () => ks
    });
    const ks = "image/jpeg",
      os = "jpg"
  },
  36401: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      g: () => hs,
      h: () => ps
    });
    var ks = ts(2030),
      os = ts(5144),
      Es = ts(91),
      Ps = ts(2097),
      Os = ts(36396);

    function zs() {
      return !(0, Es.isMobileApp)() || ks.appBridge.supports("photos")
    }
    async function hs(ss) {
      var Cs, ts;
      if ((0, Es.isMobileApp)()) {
        const {
          saved: Cs
        } = await ks.appBridge.request("photos.save", {
          data: await (0, os.d)(ss),
          mimeType: Os.e
        });
        return Cs ? "saved" : "denied"
      }
      return (0, Es.isIOS)() && null !== (Cs = (ts = navigator).canShare) && void 0 !== Cs && Cs.call(ts, {
        files: [ss]
      }) ? ps(ss) : ((0, Ps.c)(ss, ss.name), "saved")
    }
    async function ps(ss) {
      try {
        return await navigator.share({
          files: [ss]
        }), "shared"
      } catch (Cs) {
        if (Cs instanceof DOMException && "AbortError" === Cs.name) return "kC";
        if (Cs instanceof DOMException && "NotAllowedError" === Cs.name) return "needsTap";
        throw Cs
      }
    }
  },
  36387: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => fs,
      f: () => Hs,
      j: () => Ts,
      n: () => Ms
    });
    var ks = ts(12),
      os = ts(36361),
      Es = ts(1974),
      Ps = ts(36394);
    const Os = 64,
      zs = 8;
    async function hs(ss) {
      try {
        const Cs = await createImageBitmap(ss, {
          resizeWidth: Os,
          resizeHeight: Os,
          resizeQuality: "high"
        });
        try {
          const ss = document.createElement("canvas");
          ss.width = Os, ss.height = Os;
          const ts = ss.getContext("2d", {
            willReadFrequently: !0
          });
          return ts.drawImage(Cs, 0, 0, Os, Os),
            function(ss) {
              for (let Cs = 0; Cs < ss.length; Cs += 4)
                if (ss[Cs] > zs || ss[Cs + 1] > zs || ss[Cs + 2] > zs) return !1;
              return !0
            }(ts.getImageData(0, 0, Os, Os).data)
        } finally {
          Cs.close()
        }
      } catch (Cs) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Cs), !1
      }
    }
    var ps = ts(36396);
    const xs = 8294400,
      Ds = .92,
      qs = 3;
    class fs extends Error {
      constructor(ss) {
        super(`The photo came out blank ${ss} times`), this.name = "BlankPhotoError"
      }
    }

    function Hs() {
      (0, Es.e)(), ks.c.set({
        screenshotMode: !0
      })
    }

    function Ts() {
      ks.c.set({
        screenshotMode: !1
      })
    }
    async function Ms() {
      const ss = performance.now(),
        Cs = await async function(ss, Cs) {
          let ts = 0;
          for (; ts < qs;) {
            let os;
            try {
              os = await ss()
            } catch (ks) {
              if (0 === ts) throw ks;
              return {
                outcome: "failed",
                error: ks,
                blanks: ts
              }
            }
            if (!await Cs(os)) return {
              outcome: "saved",
              blob: os,
              blanks: ts
            };
            ts++
          }
          return {
            outcome: "refused",
            blanks: ts
          }
        }((async () => {
          const {
            width: ss,
            height: Cs,
            scale: ts
          } = function(ss, Cs, ts) {
            const ks = Math.max(1, ss),
              os = Math.max(1, Cs),
              Es = Math.min(Math.max(1, ts), Math.sqrt(xs / (ks * os)));
            return {
              width: Math.round(ks * Es),
              height: Math.round(os * Es),
              scale: Es
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await os.devTools.capturePhoto(ss, Cs, {
            scale: ts,
            type: ps.e,
            quality: Ds
          })).blob
        }), hs);
      if (Cs.blanks > 0) {
        const ks = (0, Ps.b)();
        ts.e(339).then((() => ts(44597))).then((ts => {
          let {
            reportBlankPhoto: os
          } = ts;
          os(Cs.blanks, Cs.outcome, ss, ks)
        })).catch((ss => {
          console.warn("Screenshot mode: couldn't report a blank photo", ss)
        }))
      }
      switch (Cs.outcome) {
        case "saved":
          return new File([Cs.blob], function(ss) {
            const Cs = ss => String(ss).padStart(2, "0"),
              ts = `${ss.getFullYear()}${Cs(ss.getMonth()+1)}${Cs(ss.getDate())}`,
              ks = `${Cs(ss.getHours())}${Cs(ss.getMinutes())}${Cs(ss.getSeconds())}`;
            return `bloxd-${ts}-${ks}.${ps.c}`
          }(new Date), {
            type: ps.e
          });
        case "refused":
          throw new fs(Cs.blanks);
        case "failed":
          throw Cs.error
      }
    }
  },
  36535: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      c: () => Es,
      f: () => os,
      j: () => zs,
      l: () => Ps
    });
    var ks = ts(707);

    function os(ss, Cs) {
      return !(0, ks.N)(Cs) && !(0, ks.N)(ss) && Cs in ss
    }

    function Es(ss, Cs, ts) {
      var os, Es;
      return (isNaN(ts) || (0, ks.N)(Cs.currency) || !(0, ks.N)(ss) && Cs.currency in ss && ts <= ss[Cs.currency].amount) && (null === (os = Cs.canBuy) || void 0 === os || os) && !(null !== (Es = Cs.hidden) && void 0 !== Es && Es)
    }

    function Ps(ss) {
      return ss ? Object.keys(ss).sort(((Cs, ts) => {
        var ks, os, Es, Ps;
        const Os = (null !== (ks = null === (os = ss[ts]) || void 0 === os ? void 0 : os.sortPriority) && void 0 !== ks ? ks : 0) - (null !== (Es = null === (Ps = ss[Cs]) || void 0 === Ps ? void 0 : Ps.sortPriority) && void 0 !== Es ? Es : 0);
        return 0 !== Os ? Os : Cs.localeCompare(ts)
      })) : []
    }
    const Os = 3e3,
      zs = "openShopOnCategory"
  },
  36610: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    const ks = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      os = {
        ...ks,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Es = {
        player: ks,
        store: os,
        showcase: {
          ...os,
          target: [0, 1.9, 0]
        }
      }
  },
  36368: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    const ks = new Set(["chunkBorders"])
  },
  36361: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      ALL_DEV_TOOLS: () => Ps,
      coreDevTools: () => hs,
      devTools: () => zs
    });
    var ks = ts(994),
      os = ts(1540),
      Es = ts(36368);
    const Ps = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Os() {
      const {
        noaDevTools: ss
      } = await ts.e(296).then((() => ts(44593)));
      return ss
    }
    const zs = new class {
        constructor() {
          this.loadHost = Os, this.tools = Ps
        }
        setHost(ss) {
          this.tools = null === ss ? Ps : ss.tools, this.loadHost = null === ss ? Os : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, Cs) {
          const ts = await this.loadHost();
          await ts.downloadScene(ss, Cs)
        }
        async setAmbientLightIntensity(ss) {
          const Cs = await this.loadHost();
          await Cs.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, Cs, ts) {
          return (await this.loadHost()).capturePhoto(ss, Cs, ts)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      hs = {
        tools: Es.b,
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
    ks.G && zs.setHost(hs), (0, os.O)((() => {
      zs.setHost(hs)
    }))
  },
  36605: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os.d,
      d: () => Es,
      e: () => hs
    });
    var ks = ts(1902),
      os = ts(36610);

    function Es(ss) {
      var Cs;
      return {
        ...os.d.store,
        yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
      }
    }

    function Ps(ss, Cs) {
      ss instanceof Promise ? ss.then(Cs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Cs(ss)
    }
    class Os {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Cs;
        this.view = ss, null === (Cs = this.opened) || void 0 === Cs || Cs.show(ss)
      }
      resize(ss, Cs) {
        var ts;
        this.size = {
          width: ss,
          height: Cs
        }, null === (ts = this.opened) || void 0 === ts || ts.resize(ss, Cs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class zs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Cs) {
        var ts;
        null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
      }
      setNametag(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setNametag(ss)
      }
      playEmote(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.playEmote(ss)
      }
      setOrbit(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Cs;
        await this.ready, await (null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        this.size = ts, null === (ss = this.opened) || void 0 === ss || ss.resize(...ts)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const hs = new class {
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
        return new Os(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Os(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Os(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Cs) {
        return new zs(this.current().openCharacter(ss, Cs))
      }
    }
  },
  36597: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks.b,
      f: () => ks.d,
      g: () => ks.e
    });
    var ks = ts(36605);
    class os {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Es {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(340), ts.e(287), ts.e(303), ts.e(318), ts.e(321), ts.e(99), ts.e(280), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(98), ts.e(186)]).then((() => ts(44609))))), this.characterScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(340), ts.e(176), ts.e(287), ts.e(303), ts.e(318), ts.e(321), ts.e(99), ts.e(242), ts.e(280), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(269), ts.e(98), ts.e(304), ts.e(184)]).then((() => ts(44712)))))
      }
      openMob(ss) {
        return this.mobScene.run((Cs => Cs.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Cs => Cs.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Cs => Cs.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Cs) {
        return this.characterScene.run((ts => ts.openCharacterPreview(ss, Cs)))
      }
    }
    ks.e.setDefaultHost((() => new Es))
  },
  36394: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      e: () => os
    });
    let ks = null;

    function os() {
      ks = performance.now()
    }

    function Es() {
      return ks
    }
  },
  36646: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      h: () => ps,
      l: () => xs,
      o: () => hs,
      q: () => zs
    });
    var ks = ts(727),
      os = ts(4059),
      Es = ts(1902);
    const Ps = ks.z.filter((ss => !Es.i.includes(ss)));

    function Os(ss, Cs) {
      return Ps.includes(ss) && "string" === typeof Cs && (0, os.i)(ss, Cs)
    }

    function zs(ss) {
      const Cs = {};
      for (const ts of Ps) {
        const ks = ss[ts];
        void 0 !== ks && Os(ts, ks) && (Cs[ts] = ks)
      }
      return Cs
    }

    function hs(ss) {
      return 0 === Object.keys(ss).length
    }

    function ps(ss, Cs) {
      return Object.entries(ss).every((ss => {
        let [ts, ks] = ss;
        return Cs[ts] === ks
      }))
    }

    function xs(ss, Cs) {
      return ps(ss, Cs) && ps(Cs, ss)
    }

    function Ds(ss, Cs, ts) {
      return ss.some(((ss, ks) => ks !== ts && !hs(ss) && xs(ss, Cs)))
    }
  },
  36561: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => os
    });
    const ks = "bedwarsQuickBuy",
      os = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);