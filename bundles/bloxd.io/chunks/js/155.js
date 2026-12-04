export const id = 155;
export const ids = [155, 238, 239];
export const modules = {
  36668: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(456),
      Bs = xs(36673);

    function Gs(ss, ds, xs) {
      const Gs = Object.entries(ds).sort(((ss, ds) => ds[1] - ss[1])),
        Ys = (0, fs.Sb)(ss);
      Ys.push(ss ? "\n\n" : "\n");
      for (const [Bs, Ls] of Gs) {
        var Xs, rs, Es;
        const ss = null !== (Xs = null === xs || void 0 === xs || null === (rs = xs[Bs]) || void 0 === rs ? void 0 : rs.icon) && void 0 !== Xs ? Xs : `${Bs} Enchantment`;
        Ys.push({
          icon: ss,
          style: {
            fontSize: "1.5rem"
          }
        }), Ys.push({
          str: `${Bs} ${null!==(Es=(0,fs.X)(Ls))&&void 0!==Es?Es:Ls}\n`
        })
      }
      Ys.push({
        str: "\n"
      });
      for (const [fs, Ls] of Gs) {
        var qs, Ns, Ks, ws;
        const ss = null !== (qs = null === xs || void 0 === xs || null === (Ns = xs[fs]) || void 0 === Ns ? void 0 : Ns.icon) && void 0 !== qs ? qs : `${fs} Enchantment`,
          ds = null !== (Ks = null === xs || void 0 === xs || null === (ws = xs[fs]) || void 0 === ws ? void 0 : ws.description) && void 0 !== Ks ? Ks : (0, Bs.k)(fs);
        Ys.push({
          icon: ss,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Ys.push({
          str: ds,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Ys.push({
          str: "\n"
        })
      }
      return Ys
    }
  },
  36676: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es,
      d: () => Os,
      h: () => Fs,
      l: () => rs,
      m: () => is,
      n: () => qs,
      q: () => Ks,
      r: () => Vs,
      u: () => Ns
    });
    var fs = xs(447),
      Bs = xs(744),
      Gs = xs(456),
      Ys = xs(3398),
      Xs = xs(36668);

    function rs(ss, ds) {
      var xs;
      let {
        player: fs,
        chestOrCreative: Bs
      } = ss;
      var Gs;
      return ds < fs.length ? null !== (Gs = fs[ds]) && void 0 !== Gs ? Gs : null : null !== (xs = Bs[ds - fs.length]) && void 0 !== xs ? xs : null
    }

    function Es(ss) {
      var ds;
      return null !== (ds = ss.amount) && void 0 !== ds ? ds : 0
    }

    function qs(ss) {
      return 0 === ss.button || void 0 === ss.button
    }

    function Ns(ss) {
      return !!ss.shiftKey
    }

    function Ks(ss) {
      return "touches" in ss || "touch" === ss.pointerType || "pen" === ss.pointerType
    }
    const ws = new Set,
      Ls = 50;

    function Vs(ss, ds) {
      var xs;
      const fs = null === (xs = ss[ds]) || void 0 === xs ? void 0 : xs.displayName;
      return (0, Bs.P)(fs) ? "string" !== typeof ds ? "" : (!ws.has(ds) && ws.size < Ls && (ws.add(ds), console.warn(`No item called "${ds}", so its hover shows the name as given`)), ds) : fs
    }

    function Fs(ss, ds, xs) {
      var rs, Es, qs, Ns, Ks, ws, Ls, Fs, is, Os, ps, us, gs, es;
      const Rs = ss.attributes,
        Ss = null !== (rs = null === (Es = ds[ss.name]) || void 0 === Es ? void 0 : Es.rootName) && void 0 !== rs ? rs : ss.name,
        bs = null !== (qs = null !== (Ns = Rs.customDisplayName) && void 0 !== Ns ? Ns : null === (Ks = ds[ss.name]) || void 0 === Ks ? void 0 : Ks.displayName) && void 0 !== qs ? qs : Vs(ds, Ss);
      let Ws = bs;
      const cs = null === (ws = Rs.customAttributes) || void 0 === ws ? void 0 : ws.enchantmentTier;
      cs && (Ws = (0, Gs.Sb)(bs, {
        colour: Gs.Kb[cs]
      }));
      const Hs = null !== (Ls = null !== (Fs = null !== (is = function(ss, ds) {
        var xs;
        if (void 0 === ss || null !== (xs = ds.customAttributes) && void 0 !== xs && xs.author) return ss;
        const Bs = (0, fs.Fc)(ss);
        return Bs.every((ss => "string" === typeof ss)) ? ss : Bs.map((ss => "string" === typeof ss ? ss : {
          icon: ss.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Rs.customDescription, Rs)) && void 0 !== is ? is : null === (Os = ds[ss.name]) || void 0 === Os ? void 0 : Os.description) && void 0 !== Fs ? Fs : null === (ps = ds[Ss]) || void 0 === ps ? void 0 : ps.description) && void 0 !== Ls ? Ls : "";
      let vs = Hs;
      if (null !== (us = Rs.customAttributes) && void 0 !== us && us.enchantments) vs = (0, Xs.c)(Hs, Rs.customAttributes.enchantments, Rs.customAttributes.enchantmentData);
      else if (xs[Ss]) vs = (0, Gs.Sb)(Hs), vs.push({
        str: "\n"
      }), vs.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (gs = Rs.customAttributes) && void 0 !== gs && gs.mobSettings) {
        var Us, Ts;
        const ss = Rs.customAttributes.mobSettings;
        var ys, Zs;
        if (vs = [], (0, Bs.P)(Rs.customAttributes.health) || (vs.push({
            str: "\n"
          }), vs.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), vs.push({
            str: " "
          }), vs.push({
            str: Rs.customAttributes.health.toString()
          }), (0, Bs.P)(ss.maxHealth) || (vs.push({
            str: "/"
          }), vs.push({
            str: ss.maxHealth.toString()
          }))), !(0, Bs.P)(ss.attackDamage) && ss.attackDamage > 0 && (vs.push({
            str: "\n"
          }), vs.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), vs.push({
            str: " "
          }), vs.push({
            str: ss.attackDamage.toString()
          })), !(0, Bs.P)(ss.secondaryAttackDamage) && ss.secondaryAttackDamage > 0 && (vs.push({
            str: "\n"
          }), vs.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), vs.push({
            str: " "
          }), vs.push({
            str: ss.secondaryAttackDamage.toString()
          })), (0, Bs.P)(ss.baseRunningSpeed) || (vs.push({
            str: "\n"
          }), vs.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), vs.push({
            str: " "
          }), vs.push({
            str: ss.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ss.metaInfo) vs.push({
          str: "\n"
        }), vs.push({
          str: {
            translationKey: "general:has"
          }
        }), vs.push({
          str: " "
        }), vs.push({
          icon: null !== (ys = null === (Zs = ss.tameInfo) || void 0 === Zs ? void 0 : Zs.saddleItemName) && void 0 !== ys ? ys : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (vs.push({
            str: "\n"
          }), vs.push({
            str: "\n"
          }), ss.petInfo && null !== (Us = ss.tameInfo) && void 0 !== Us && Us.supportsFriendship) {
          const ds = Ys.d.getIconsFromFriendshipPoints(ss.petInfo.friendshipPoints);
          for (const ss of ds) vs.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          vs.push({
            str: "\n"
          });
          const xs = Ys.d.getMobHungerLevel(ss.petInfo.lastFedAt);
          for (const ss of Ys.d.hungerLevelIcons[xs]) vs.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          vs.push({
            str: " "
          }), vs.push({
            str: Ys.d.hungerLevelTranslations[xs],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ss.tameInfo && null !== (Ts = ss.tameInfo) && void 0 !== Ts && Ts.supportsFriendship) {
          var Cs, As;
          let ds = null !== (Cs = ss.tameInfo.likedFoods) && void 0 !== Cs ? Cs : [];
          vs.push({
            str: "\n"
          }), vs.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ys.d.feedTextColours[Ys.d.MobFoodType.Superliked]
            }
          }), vs.push({
            str: " "
          }), null !== (As = ss.petInfo) && void 0 !== As && As.superlikedFoodKnown ? (vs.push({
            icon: ss.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), ds = ds.filter((ds => ds !== ss.petInfo.superlikedFood))) : vs.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), vs.push({
            str: "\n"
          }), vs.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ys.d.feedTextColours[Ys.d.MobFoodType.Liked]
            }
          }), vs.push({
            str: " "
          });
          for (const ss of ds) vs.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          vs.push({
            str: "\n"
          }), vs.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ys.d.feedTextColours[Ys.d.MobFoodType.Neutral]
            }
          }), vs.push({
            str: " "
          });
          for (const xs of null !== (zs = ss.tameInfo.neutralFoods) && void 0 !== zs ? zs : []) {
            var zs;
            vs.push({
              icon: xs,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          vs.push({
            str: "\n"
          }), vs.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ys.d.feedTextColours[Ys.d.MobFoodType.Disliked]
            }
          }), vs.push({
            str: " "
          });
          for (const xs of null !== (as = ss.tameInfo.dislikedFoods) && void 0 !== as ? as : []) {
            var as;
            vs.push({
              icon: xs,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        vs.length > 0 ? (vs.shift(), vs.unshift(...(0, Gs.Sb)(Hs))) : vs = (0, Gs.Sb)(Hs)
      }
      return {
        name: Ws,
        desc: vs,
        fontStyle: null !== (es = Rs.customAttributes) && void 0 !== es && es.author ? "italic" : "normal"
      }
    }

    function is(ss, ds, xs, fs) {
      const Bs = rs(ss, xs),
        Gs = rs(ss, fs);
      if (!Bs) return !1;
      const Ys = ds[Bs.name].armourReduction,
        Xs = ds[Gs.name].armourReduction;
      if (Xs === Ys) {
        var Es, qs, Ns, Ks;
        const ss = null !== (Es = null === (qs = Bs.attributes.customAttributes) || void 0 === qs ? void 0 : qs.enchantmentTier) && void 0 !== Es ? Es : "Tier 0",
          ds = null !== (Ns = null === (Ks = Gs.attributes.customAttributes) || void 0 === Ks ? void 0 : Ks.enchantmentTier) && void 0 !== Ns ? Ns : "Tier 0";
        return parseInt(ss.replace("Tier ", "")) >= parseInt(ds.replace("Tier ", ""))
      }
      return Ys > Xs
    }

    function Os(ss) {
      let ds;
      if ("number" === typeof ss) {
        const xs = document.querySelector(`[data-inven-idx="${ss}"]`);
        if (!xs) return null;
        ds = xs.getBoundingClientRect()
      } else ds = ss.getBoundingClientRect();
      return {
        x: ds.left + ds.width / 2,
        y: ds.top + ds.height / 2
      }
    }
  },
  36527: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Fs,
      e: () => is,
      g: () => Os
    });
    var fs = xs(66),
      Bs = xs(5689),
      Gs = xs(1418),
      Ys = xs(4228),
      Xs = xs(1774),
      rs = xs(1518);

    function Es(ss) {
      let {
        text: ds
      } = ss;
      const {
        t: xs
      } = (0, Gs.I)(), [fs, Es] = (0, Ys.j)();
      return (0, rs.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, rs.jsx)("div", {
          className: "CopyTextRowText",
          children: ds
        }), (0, rs.jsx)(Xs.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, Bs.e)(ds).catch((ss => {
              console.error("Failed to copy text:", ss)
            })), Es()
          },
          disabled: fs,
          children: xs(fs ? "general:copied" : "general:copy")
        })]
      })
    }
    var qs = xs(1607),
      Ns = xs(5944),
      Ks = xs(3730),
      ws = xs(117),
      Ls = xs(2421),
      Vs = xs(1787);

    function Fs(ss) {
      let {
        show: ds,
        onClose: xs
      } = ss;
      const {
        requestedGameNameWithVariation: fs,
        lobbyName: Bs,
        shownLobbyName: Gs
      } = (0, Ls.j)("connectedGame"), Ys = (0, Ks.c)(fs, Bs, !1);
      return ws.featureFlags.canUseInviteLinks && (0, rs.jsx)(Ns.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: ds,
        close: xs,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, rs.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, rs.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, rs.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, rs.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Ys ? (0, rs.jsx)(Vs.d, {}) : Ys, (0, rs.jsx)("br", {}), "Lobby Name: ", Gs, (0, rs.jsx)("br", {}), (0, rs.jsx)("br", {}), (0, rs.jsx)("br", {}), (0, rs.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, rs.jsx)(is, {})]
        })
      })
    }

    function is() {
      var ss;
      const ds = null !== (ss = Os(ws.featureFlags.canUseInviteLinks)) && void 0 !== ss ? ss : "Loading Link...";
      return ws.featureFlags.canUseInviteLinks && (0, rs.jsx)(Es, {
        text: ds
      })
    }

    function Os(ss) {
      const [ds, xs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (!ss) return;
        let ds = !0;
        return (0, qs.D)().then((ss => {
          ds && xs(ss)
        })).catch((ss => {
          console.error("Failed to get invite link:", ss)
        })), () => {
          ds = !1
        }
      }), [ss]), ds
    }
  },
  36630: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(2421),
      Xs = xs(1518);

    function rs(ss) {
      const ds = Math.floor(ss / 3600),
        xs = Math.floor(ss % 3600 / 60),
        fs = Math.floor(ss % 60),
        Bs = `${xs.toString().padStart(2,"0")}:${fs.toString().padStart(2,"0")}`;
      return ds > 0 ? `${ds}:${Bs}` : Bs
    }
    const Es = (0, fs.memo)((function(ss) {
      let {
        className: ds
      } = ss;
      const {
        recording: xs,
        clipping: fs,
        seconds: Bs
      } = (0, Ys.j)("replayRecorder");
      return xs || fs ? (0, Xs.jsxs)("div", {
        className: Gs()("RecordingIndicator", {
          RecordingIndicatorClipping: !xs
        }, ds),
        "data-camera-keeper": "",
        children: [(0, Xs.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Xs.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: xs ? "REC" : "CLIP"
        }), xs && (0, Xs.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: rs(Bs)
        })]
      }) : null
    }))
  },
  36810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1518);
    const Ys = 21,
      Xs = 2 * Math.PI * Ys;

    function rs(ss) {
      let {
        tier: ds,
        state: xs,
        progress: fs,
        size: rs = "large"
      } = ss;
      const Es = Bs()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === rs,
        SeasonPassTierNodeLarge: "large" === rs,
        SeasonPassTierNodeReached: "reached" === xs,
        SeasonPassTierNodeEarning: "earning" === xs
      });
      if ("earning" !== xs || "large" === rs) return (0, Gs.jsx)("span", {
        className: Es,
        children: (0, Gs.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ds
        })
      });
      const qs = Math.max(0, Math.min(1, fs));
      return (0, Gs.jsxs)("span", {
        className: Es,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * qs),
        children: [(0, Gs.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Gs.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Gs.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Ys
          }), (0, Gs.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Ys,
            strokeDasharray: `${qs*Xs} ${Xs}`,
            transform: "rotate(-90 28 28)"
          }), (0, Gs.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Gs.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ds
        })]
      })
    }
  },
  8358: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(66),
      Bs = xs(31);

    function Gs(ss, ds) {
      var xs;
      const [Gs, Ys] = (0, fs.useState)(null !== (xs = Bs.i.getItem(ss)) && void 0 !== xs ? xs : ds);
      return [Gs, ds => {
        Bs.i.setItem(ss, ds), Ys(ds)
      }]
    }
  },
  36713: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => qs,
      i: () => Ns
    });
    var fs = xs(10837),
      Bs = xs(19),
      Gs = xs(1765),
      Ys = xs(36685),
      Xs = xs(36702);
    const rs = "bedwarsShopKey";
    let Es = null;

    function qs(ss, ds) {
      const xs = (0, Xs.y)(ss, (ss => (0, Ys.g)(ds, ss, (0, fs.e)(ss, null))));
      JSON.stringify(xs) !== JSON.stringify(Es) && (Es = xs, Bs.k.EE(rs, xs, !0))
    }

    function Ns() {
      return (0, Gs.f)(rs, Es)
    }
  },
  36702: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Ks,
      D: () => Ns,
      e: () => Ys,
      h: () => Gs,
      j: () => rs,
      m: () => ws,
      n: () => Es,
      q: () => Xs,
      u: () => Ls,
      y: () => Fs
    });
    var fs = xs(36710),
      Bs = xs(36685);
    const Gs = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      Ys = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function Xs(ss) {
      return Object.keys(ss).some((ds => !!ss[ds].bedwars))
    }

    function rs(ss) {
      const ds = [],
        xs = [];
      for (const fs of (0, Bs.p)(ss)) {
        const Bs = ss[fs].bedwars;
        Bs ? ds.push({
          categoryKey: fs,
          tab: Bs.tab
        }) : xs.push({
          categoryKey: fs,
          tab: null
        })
      }
      return [...ds, ...xs]
    }

    function Es(ss) {
      return rs(ss).map((ss => {
        let {
          categoryKey: ds
        } = ss;
        return ds
      }))
    }

    function qs(ss, ds) {
      var xs, fs;
      return null !== (xs = null === (fs = rs(ss).find((ss => ss.tab === ds))) || void 0 === fs ? void 0 : fs.categoryKey) && void 0 !== xs ? xs : null
    }

    function Ns(ss, ds) {
      const xs = ss.bedwars;
      return null !== xs && void 0 !== xs && xs.lost ? "lost" : !1 === ss.canBuy || null !== xs && void 0 !== xs && xs.tiers && xs.tiers.owned >= xs.tiers.total ? "done" : ds ? "buy" : "short"
    }

    function Ks(ss) {
      return (0, Bs.p)(ss).filter((ds => {
        var xs;
        return !(null !== (xs = ss[ds].bedwars) && void 0 !== xs && xs.board)
      }))
    }

    function ws(ss) {
      const ds = [];
      for (const Bs of fs.h)
        for (const fs in ss) {
          var xs;
          (null === (xs = ss[fs].bedwars) || void 0 === xs ? void 0 : xs.board) === Bs && ds.push({
            stat: Bs,
            itemKey: fs
          })
        }
      return ds
    }

    function Ls(ss, ds) {
      let {
        columns: xs,
        boardRows: fs
      } = ds, Bs = 1;
      for (const {
          categoryKey: Gs,
          tab: Ys
        }
        of rs(ss)) {
        if (null === Ys) continue;
        const ds = ss[Gs].items,
          Xs = Math.ceil(Ks(ds).length / xs);
        Bs = Math.max(Bs, ws(ds).length > 0 ? Xs + fs : Xs)
      }
      return Bs
    }

    function Vs(ss, ds) {
      const xs = qs(ss, "quickBuy");
      return null !== xs && Object.values(ss[xs].items).some(ds)
    }

    function Fs(ss, ds) {
      if (!Xs(ss)) return null;
      const xs = function(ss) {
        return null !== qs(ss, "quickBuy") ? "quickBuy" : null !== qs(ss, "upgrades") ? "upgrades" : null
      }(ss);
      return {
        opens: xs && qs(ss, xs),
        goldDot: Vs(ss, ds)
      }
    }
  },
  36540: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      c: () => fs
    });
    const fs = "image/jpeg",
      Bs = "jpg"
  },
  36546: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      d: () => Es,
      g: () => qs
    });
    var fs = xs(2037),
      Bs = xs(5090),
      Gs = xs(117),
      Ys = xs(2116),
      Xs = xs(36540);

    function rs() {
      return !(0, Gs.isMobileApp)() || fs.appBridge.supports("photos")
    }
    async function Es(ss) {
      var ds, xs;
      if ((0, Gs.isMobileApp)()) {
        const {
          saved: ds
        } = await fs.appBridge.request("photos.save", {
          data: await (0, Bs.e)(ss),
          mimeType: Xs.c
        });
        return ds ? "saved" : "denied"
      }
      return (0, Gs.isIOS)() && null !== (ds = (xs = navigator).canShare) && void 0 !== ds && ds.call(xs, {
        files: [ss]
      }) ? qs(ss) : ((0, Ys.d)(ss, ss.name), "saved")
    }
    async function qs(ss) {
      try {
        return await navigator.share({
          files: [ss]
        }), "shared"
      } catch (ds) {
        if (ds instanceof DOMException && "AbortError" === ds.name) return "Wj";
        if (ds instanceof DOMException && "NotAllowedError" === ds.name) return "needsTap";
        throw ds
      }
    }
  },
  36535: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls,
      g: () => Vs,
      h: () => Fs,
      k: () => is
    });
    var fs = xs(16),
      Bs = xs(36508),
      Gs = xs(1956),
      Ys = xs(36538);
    const Xs = 64,
      rs = 8;
    async function Es(ss) {
      try {
        const ds = await createImageBitmap(ss, {
          resizeWidth: Xs,
          resizeHeight: Xs,
          resizeQuality: "high"
        });
        try {
          const ss = document.createElement("canvas");
          ss.width = Xs, ss.height = Xs;
          const xs = ss.getContext("2d", {
            willReadFrequently: !0
          });
          return xs.drawImage(ds, 0, 0, Xs, Xs),
            function(ss) {
              for (let ds = 0; ds < ss.length; ds += 4)
                if (ss[ds] > rs || ss[ds + 1] > rs || ss[ds + 2] > rs) return !1;
              return !0
            }(xs.getImageData(0, 0, Xs, Xs).data)
        } finally {
          ds.close()
        }
      } catch (ds) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", ds), !1
      }
    }
    var qs = xs(36540);
    const Ns = 8294400,
      Ks = .92,
      ws = 3;
    class Ls extends Error {
      constructor(ss) {
        super(`The photo came out blank ${ss} times`), this.name = "BlankPhotoError"
      }
    }

    function Vs() {
      (0, Gs.f)(), fs.c.set({
        screenshotMode: !0
      })
    }

    function Fs() {
      fs.c.set({
        screenshotMode: !1
      })
    }
    async function is() {
      const ss = performance.now(),
        ds = await async function(ss, ds) {
          let xs = 0;
          for (; xs < ws;) {
            let Bs;
            try {
              Bs = await ss()
            } catch (fs) {
              if (0 === xs) throw fs;
              return {
                outcome: "failed",
                error: fs,
                blanks: xs
              }
            }
            if (!await ds(Bs)) return {
              outcome: "saved",
              blob: Bs,
              blanks: xs
            };
            xs++
          }
          return {
            outcome: "refused",
            blanks: xs
          }
        }((async () => {
          const {
            width: ss,
            height: ds,
            scale: xs
          } = function(ss, ds, xs) {
            const fs = Math.max(1, ss),
              Bs = Math.max(1, ds),
              Gs = Math.min(Math.max(1, xs), Math.sqrt(Ns / (fs * Bs)));
            return {
              width: Math.round(fs * Gs),
              height: Math.round(Bs * Gs),
              scale: Gs
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Bs.devTools.capturePhoto(ss, ds, {
            scale: xs,
            type: qs.c,
            quality: Ks
          })).blob
        }), Es);
      if (ds.blanks > 0) {
        const fs = (0, Ys.b)();
        xs.e(340).then((() => xs(44789))).then((xs => {
          let {
            reportBlankPhoto: Bs
          } = xs;
          Bs(ds.blanks, ds.outcome, ss, fs)
        })).catch((ss => {
          console.warn("Screenshot mode: couldn't report a blank photo", ss)
        }))
      }
      switch (ds.outcome) {
        case "saved":
          return new File([ds.blob], function(ss) {
            const ds = ss => String(ss).padStart(2, "0"),
              xs = `${ss.getFullYear()}${ds(ss.getMonth()+1)}${ds(ss.getDate())}`,
              fs = `${ds(ss.getHours())}${ds(ss.getMinutes())}${ds(ss.getSeconds())}`;
            return `bloxd-${xs}-${fs}.${qs.b}`
          }(new Date), {
            type: qs.c
          });
        case "refused":
          throw new Ls(ds.blanks);
        case "failed":
          throw ds.error
      }
    }
  },
  36685: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      g: () => Gs,
      j: () => Bs,
      l: () => rs,
      p: () => Ys
    });
    var fs = xs(744);

    function Bs(ss, ds) {
      return !(0, fs.P)(ds) && !(0, fs.P)(ss) && ds in ss
    }

    function Gs(ss, ds, xs) {
      var Bs, Gs;
      return (isNaN(xs) || (0, fs.P)(ds.currency) || !(0, fs.P)(ss) && ds.currency in ss && xs <= ss[ds.currency].amount) && (null === (Bs = ds.canBuy) || void 0 === Bs || Bs) && !(null !== (Gs = ds.hidden) && void 0 !== Gs && Gs)
    }

    function Ys(ss) {
      return ss ? Object.keys(ss).sort(((ds, xs) => {
        var fs, Bs, Gs, Ys;
        const Xs = (null !== (fs = null === (Bs = ss[xs]) || void 0 === Bs ? void 0 : Bs.sortPriority) && void 0 !== fs ? fs : 0) - (null !== (Gs = null === (Ys = ss[ds]) || void 0 === Ys ? void 0 : Ys.sortPriority) && void 0 !== Gs ? Gs : 0);
        return 0 !== Xs ? Xs : ds.localeCompare(xs)
      })) : []
    }
    const Xs = 3e3,
      rs = "openShopOnCategory"
  },
  36745: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    const fs = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Bs = {
        ...fs,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Gs = {
        player: fs,
        store: Bs,
        showcase: {
          ...Bs,
          target: [0, 1.9, 0]
        }
      }
  },
  36512: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    const fs = new Set(["chunkBorders"])
  },
  36508: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      ALL_DEV_TOOLS: () => Ys,
      coreDevTools: () => Es,
      devTools: () => rs
    });
    var fs = xs(1015),
      Bs = xs(1536),
      Gs = xs(36512);
    const Ys = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Xs() {
      const {
        noaDevTools: ss
      } = await xs.e(297).then((() => xs(44785)));
      return ss
    }
    const rs = new class {
        constructor() {
          this.loadHost = Xs, this.tools = Ys
        }
        setHost(ss) {
          this.tools = null === ss ? Ys : ss.tools, this.loadHost = null === ss ? Xs : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, ds) {
          const xs = await this.loadHost();
          await xs.downloadScene(ss, ds)
        }
        async setAmbientLightIntensity(ss) {
          const ds = await this.loadHost();
          await ds.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, ds, xs) {
          return (await this.loadHost()).capturePhoto(ss, ds, xs)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Es = {
        tools: Gs.c,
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
    fs.D && rs.setHost(Es), (0, Bs.U)((() => {
      rs.setHost(Es)
    }))
  },
  36742: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs.d,
      f: () => Gs,
      h: () => Es
    });
    var fs = xs(1890),
      Bs = xs(36745);

    function Gs(ss) {
      var ds;
      return {
        ...Bs.d.store,
        yaw: Bs.d.store.yaw + (null !== (ds = fs.d[ss].previewYaw) && void 0 !== ds ? ds : 0)
      }
    }

    function Ys(ss, ds) {
      ss instanceof Promise ? ss.then(ds).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ds(ss)
    }
    class Xs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ds;
        this.view = ss, null === (ds = this.opened) || void 0 === ds || ds.show(ss)
      }
      resize(ss, ds) {
        var xs;
        this.size = {
          width: ss,
          height: ds
        }, null === (xs = this.opened) || void 0 === xs || xs.resize(ss, ds)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class rs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ds;
        return null !== (ss = null === (ds = this.opened) || void 0 === ds ? void 0 : ds.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ds) {
        var xs;
        null === (xs = this.opened) || void 0 === xs || xs.setCosmetic(ss, ds)
      }
      setNametag(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setNametag(ss)
      }
      playEmote(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.playEmote(ss)
      }
      setOrbit(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ds;
        await this.ready, await (null === (ds = this.opened) || void 0 === ds ? void 0 : ds.untilDrawn(ss))
      }
      resize() {
        for (var ss, ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        this.size = xs, null === (ss = this.opened) || void 0 === ss || ss.resize(...xs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Es = new class {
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
        return new Xs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Xs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Xs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ds) {
        return new rs(this.current().openCharacter(ss, ds))
      }
    }
  },
  36740: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs.e,
      f: () => fs.f,
      j: () => fs.h
    });
    var fs = xs(36742);
    class Bs {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Gs {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Bs((() => Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(316), xs.e(123), xs.e(317), xs.e(96), xs.e(93), xs.e(97), xs.e(314), xs.e(94), xs.e(95), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(341), xs.e(288), xs.e(304), xs.e(319), xs.e(322), xs.e(99), xs.e(281), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(98), xs.e(186)]).then((() => xs(44802))))), this.characterScene = new Bs((() => Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(316), xs.e(123), xs.e(317), xs.e(96), xs.e(93), xs.e(97), xs.e(314), xs.e(94), xs.e(95), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(341), xs.e(176), xs.e(288), xs.e(304), xs.e(319), xs.e(322), xs.e(99), xs.e(242), xs.e(281), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(269), xs.e(98), xs.e(305), xs.e(184)]).then((() => xs(44916)))))
      }
      openMob(ss) {
        return this.mobScene.run((ds => ds.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((ds => ds.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((ds => ds.openMobLineupPreview(ss)))
      }
      openCharacter(ss, ds) {
        return this.characterScene.run((xs => xs.openCharacterPreview(ss, ds)))
      }
    }
    fs.h.setDefaultHost((() => new Gs))
  },
  36538: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      c: () => Bs
    });
    let fs = null;

    function Bs() {
      fs = performance.now()
    }

    function Gs() {
      return fs
    }
  },
  36802: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ks,
      g: () => qs,
      j: () => Ns,
      m: () => Es,
      q: () => rs
    });
    var fs = xs(776),
      Bs = xs(4029),
      Gs = xs(1890);
    const Ys = fs.v.filter((ss => !Gs.g.includes(ss)));

    function Xs(ss, ds) {
      return Ys.includes(ss) && "string" === typeof ds && (0, Bs.d)(ss, ds)
    }

    function rs(ss) {
      const ds = {};
      for (const xs of Ys) {
        const fs = ss[xs];
        void 0 !== fs && Xs(xs, fs) && (ds[xs] = fs)
      }
      return ds
    }

    function Es(ss) {
      return 0 === Object.keys(ss).length
    }

    function qs(ss, ds) {
      return Object.entries(ss).every((ss => {
        let [xs, fs] = ss;
        return ds[xs] === fs
      }))
    }

    function Ns(ss, ds) {
      return qs(ss, ds) && qs(ds, ss)
    }

    function Ks(ss, ds, xs) {
      return ss.some(((ss, fs) => fs !== xs && !Es(ss) && Ns(ss, ds)))
    }
  },
  36710: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      h: () => Bs
    });
    const fs = "bedwarsQuickBuy",
      Bs = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);