export const id = 102;
export const ids = [102, 247, 248];
export const modules = {
  37317: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(418),
      ns = Gs(37319);

    function cs(ss, ws, Gs) {
      const cs = Object.entries(ws).sort(((ss, ws) => ws[1] - ss[1])),
        Es = (0, us.Ab)(ss);
      Es.push(ss ? "\n\n" : "\n");
      for (const [ns, qs] of cs) {
        var Ks, bs, os;
        const ss = null !== (Ks = null === Gs || void 0 === Gs || null === (bs = Gs[ns]) || void 0 === bs ? void 0 : bs.icon) && void 0 !== Ks ? Ks : `${ns} Enchantment`;
        Es.push({
          icon: ss,
          style: {
            fontSize: "1.5rem"
          }
        }), Es.push({
          str: `${ns} ${null!==(os=(0,us.S)(qs))&&void 0!==os?os:qs}\n`
        })
      }
      Es.push({
        str: "\n"
      });
      for (const [us, qs] of cs) {
        var Zs, Us, Ps, xs;
        const ss = null !== (Zs = null === Gs || void 0 === Gs || null === (Us = Gs[us]) || void 0 === Us ? void 0 : Us.icon) && void 0 !== Zs ? Zs : `${us} Enchantment`,
          ws = null !== (Ps = null === Gs || void 0 === Gs || null === (xs = Gs[us]) || void 0 === xs ? void 0 : xs.description) && void 0 !== Ps ? Ps : (0, ns.m)(us);
        Es.push({
          icon: ss,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Es.push({
          str: ws,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Es.push({
          str: "\n"
        })
      }
      return Es
    }
  },
  37326: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      e: () => ls,
      i: () => Qs,
      j: () => bs,
      m: () => Ms,
      q: () => Zs,
      t: () => Ps,
      w: () => ks,
      y: () => Us
    });
    var us = Gs(405),
      ns = Gs(701),
      cs = Gs(418),
      Es = Gs(3591),
      Ks = Gs(37317);

    function bs(ss, ws) {
      var Gs;
      let {
        player: us,
        chestOrCreative: ns
      } = ss;
      var cs;
      return ws < us.length ? null !== (cs = us[ws]) && void 0 !== cs ? cs : null : null !== (Gs = ns[ws - us.length]) && void 0 !== Gs ? Gs : null
    }

    function os(ss) {
      var ws;
      return null !== (ws = ss.amount) && void 0 !== ws ? ws : 0
    }

    function Zs(ss) {
      return 0 === ss.button || void 0 === ss.button
    }

    function Us(ss) {
      return !!ss.shiftKey
    }

    function Ps(ss) {
      return "touches" in ss || "touch" === ss.pointerType || "pen" === ss.pointerType
    }
    const xs = new Set,
      qs = 50;

    function ks(ss, ws) {
      var Gs;
      const us = null === (Gs = ss[ws]) || void 0 === Gs ? void 0 : Gs.displayName;
      return (0, ns.H)(us) ? "string" !== typeof ws ? "" : (!xs.has(ws) && xs.size < qs && (xs.add(ws), console.warn(`No item called "${ws}", so its hover shows the name as given`)), ws) : us
    }

    function Qs(ss, ws, Gs) {
      var bs, os, Zs, Us, Ps, xs, qs, Qs, Ms, ls, Cs, ms, gs, rs;
      const Ds = ss.attributes,
        ys = null !== (bs = null === (os = ws[ss.name]) || void 0 === os ? void 0 : os.rootName) && void 0 !== bs ? bs : ss.name,
        Fs = null !== (Zs = null !== (Us = Ds.customDisplayName) && void 0 !== Us ? Us : null === (Ps = ws[ss.name]) || void 0 === Ps ? void 0 : Ps.displayName) && void 0 !== Zs ? Zs : ks(ws, ys);
      let zs = Fs;
      const Os = null === (xs = Ds.customAttributes) || void 0 === xs ? void 0 : xs.enchantmentTier;
      Os && (zs = (0, cs.Ab)(Fs, {
        colour: cs.wb[Os]
      }));
      const Is = null !== (qs = null !== (Qs = null !== (Ms = function(ss, ws) {
        var Gs;
        if (void 0 === ss || null !== (Gs = ws.customAttributes) && void 0 !== Gs && Gs.author) return ss;
        const ns = (0, us.gc)(ss);
        return ns.every((ss => "string" === typeof ss)) ? ss : ns.map((ss => "string" === typeof ss ? ss : {
          icon: ss.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Ds.customDescription, Ds)) && void 0 !== Ms ? Ms : null === (ls = ws[ss.name]) || void 0 === ls ? void 0 : ls.description) && void 0 !== Qs ? Qs : null === (Cs = ws[ys]) || void 0 === Cs ? void 0 : Cs.description) && void 0 !== qs ? qs : "";
      let es = Is;
      if (null !== (ms = Ds.customAttributes) && void 0 !== ms && ms.enchantments) es = (0, Ks.d)(Is, Ds.customAttributes.enchantments, Ds.customAttributes.enchantmentData);
      else if (Gs[ys]) es = (0, cs.Ab)(Is), es.push({
        str: "\n"
      }), es.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (gs = Ds.customAttributes) && void 0 !== gs && gs.mobSettings) {
        var Bs, Hs;
        const ss = Ds.customAttributes.mobSettings;
        var Ts, hs;
        if (es = [], (0, ns.H)(Ds.customAttributes.health) || (es.push({
            str: "\n"
          }), es.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), es.push({
            str: " "
          }), es.push({
            str: Ds.customAttributes.health.toString()
          }), (0, ns.H)(ss.maxHealth) || (es.push({
            str: "/"
          }), es.push({
            str: ss.maxHealth.toString()
          }))), !(0, ns.H)(ss.attackDamage) && ss.attackDamage > 0 && (es.push({
            str: "\n"
          }), es.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), es.push({
            str: " "
          }), es.push({
            str: ss.attackDamage.toString()
          })), !(0, ns.H)(ss.secondaryAttackDamage) && ss.secondaryAttackDamage > 0 && (es.push({
            str: "\n"
          }), es.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), es.push({
            str: " "
          }), es.push({
            str: ss.secondaryAttackDamage.toString()
          })), (0, ns.H)(ss.baseRunningSpeed) || (es.push({
            str: "\n"
          }), es.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), es.push({
            str: " "
          }), es.push({
            str: ss.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ss.metaInfo) es.push({
          str: "\n"
        }), es.push({
          str: {
            translationKey: "general:has"
          }
        }), es.push({
          str: " "
        }), es.push({
          icon: null !== (Ts = null === (hs = ss.tameInfo) || void 0 === hs ? void 0 : hs.saddleItemName) && void 0 !== Ts ? Ts : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (es.push({
            str: "\n"
          }), es.push({
            str: "\n"
          }), ss.petInfo && null !== (Bs = ss.tameInfo) && void 0 !== Bs && Bs.supportsFriendship) {
          const ws = Es.b.getIconsFromFriendshipPoints(ss.petInfo.friendshipPoints);
          for (const ss of ws) es.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          es.push({
            str: "\n"
          });
          const Gs = Es.b.getMobHungerLevel(ss.petInfo.lastFedAt);
          for (const ss of Es.b.hungerLevelIcons[Gs]) es.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          es.push({
            str: " "
          }), es.push({
            str: Es.b.hungerLevelTranslations[Gs],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ss.tameInfo && null !== (Hs = ss.tameInfo) && void 0 !== Hs && Hs.supportsFriendship) {
          var Ss, ts;
          let ws = null !== (Ss = ss.tameInfo.likedFoods) && void 0 !== Ss ? Ss : [];
          es.push({
            str: "\n"
          }), es.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Es.b.feedTextColours[Es.b.MobFoodType.Superliked]
            }
          }), es.push({
            str: " "
          }), null !== (ts = ss.petInfo) && void 0 !== ts && ts.superlikedFoodKnown ? (es.push({
            icon: ss.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), ws = ws.filter((ws => ws !== ss.petInfo.superlikedFood))) : es.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), es.push({
            str: "\n"
          }), es.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Es.b.feedTextColours[Es.b.MobFoodType.Liked]
            }
          }), es.push({
            str: " "
          });
          for (const ss of ws) es.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          es.push({
            str: "\n"
          }), es.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Es.b.feedTextColours[Es.b.MobFoodType.Neutral]
            }
          }), es.push({
            str: " "
          });
          for (const Gs of null !== (Rs = ss.tameInfo.neutralFoods) && void 0 !== Rs ? Rs : []) {
            var Rs;
            es.push({
              icon: Gs,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          es.push({
            str: "\n"
          }), es.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Es.b.feedTextColours[Es.b.MobFoodType.Disliked]
            }
          }), es.push({
            str: " "
          });
          for (const Gs of null !== (Ws = ss.tameInfo.dislikedFoods) && void 0 !== Ws ? Ws : []) {
            var Ws;
            es.push({
              icon: Gs,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        es.length > 0 ? (es.shift(), es.unshift(...(0, cs.Ab)(Is))) : es = (0, cs.Ab)(Is)
      }
      return {
        name: zs,
        desc: es,
        fontStyle: null !== (rs = Ds.customAttributes) && void 0 !== rs && rs.author ? "italic" : "normal"
      }
    }

    function Ms(ss, ws, Gs, us) {
      const ns = bs(ss, Gs),
        cs = bs(ss, us);
      if (!ns) return !1;
      const Es = ws[ns.name].armourReduction,
        Ks = ws[cs.name].armourReduction;
      if (Ks === Es) {
        var os, Zs, Us, Ps;
        const ss = null !== (os = null === (Zs = ns.attributes.customAttributes) || void 0 === Zs ? void 0 : Zs.enchantmentTier) && void 0 !== os ? os : "Tier 0",
          ws = null !== (Us = null === (Ps = cs.attributes.customAttributes) || void 0 === Ps ? void 0 : Ps.enchantmentTier) && void 0 !== Us ? Us : "Tier 0";
        return parseInt(ss.replace("Tier ", "")) >= parseInt(ws.replace("Tier ", ""))
      }
      return Es > Ks
    }

    function ls(ss) {
      let ws;
      if ("number" === typeof ss) {
        const Gs = document.querySelector(`[data-inven-idx="${ss}"]`);
        if (!Gs) return null;
        ws = Gs.getBoundingClientRect()
      } else ws = ss.getBoundingClientRect();
      return {
        x: ws.left + ws.width / 2,
        y: ws.top + ws.height / 2
      }
    }
  },
  37171: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps,
      e: () => xs,
      h: () => qs
    });
    var us = Gs(67),
      ns = Gs(37174),
      cs = Gs(1583),
      Es = Gs(6336),
      Ks = Gs(3832),
      bs = Gs(100),
      os = Gs(2365),
      Zs = Gs(1749),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        show: ws,
        onClose: Gs
      } = ss;
      const {
        requestedGameNameWithVariation: us,
        lobbyName: ns,
        shownLobbyName: cs
      } = (0, os.f)("connectedGame"), Ps = (0, Ks.e)(us, ns, !1);
      return bs.featureFlags.canUseInviteLinks && (0, Us.jsx)(Es.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: ws,
        close: Gs,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Us.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Us.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Us.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Us.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Ps ? (0, Us.jsx)(Zs.d, {}) : Ps, (0, Us.jsx)("br", {}), "Lobby Name: ", cs, (0, Us.jsx)("br", {}), (0, Us.jsx)("br", {}), (0, Us.jsx)("br", {}), (0, Us.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Us.jsx)(xs, {})]
        })
      })
    }

    function xs() {
      var ss;
      const ws = null !== (ss = qs(bs.featureFlags.canUseInviteLinks)) && void 0 !== ss ? ss : "Loading Link...";
      return bs.featureFlags.canUseInviteLinks && (0, Us.jsx)(ns.b, {
        text: ws
      })
    }

    function qs(ss) {
      const [ws, Gs] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        if (!ss) return;
        let ws = !0;
        return (0, cs.x)().then((ss => {
          ws && Gs(ss)
        })).catch((ss => {
          console.error("Failed to get invite link:", ss)
        })), () => {
          ws = !1
        }
      }), [ss]), ws
    }
  },
  37275: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(2365),
      Ks = Gs(1481);

    function bs(ss) {
      const ws = Math.floor(ss / 3600),
        Gs = Math.floor(ss % 3600 / 60),
        us = Math.floor(ss % 60),
        ns = `${Gs.toString().padStart(2,"0")}:${us.toString().padStart(2,"0")}`;
      return ws > 0 ? `${ws}:${ns}` : ns
    }
    const os = (0, us.memo)((function(ss) {
      let {
        className: ws
      } = ss;
      const {
        recording: Gs,
        seconds: us
      } = (0, Es.f)("replayRecorder");
      return Gs ? (0, Ks.jsxs)("div", {
        className: cs()("RecordingIndicator", ws),
        "data-camera-keeper": "",
        children: [(0, Ks.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Ks.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Ks.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: bs(us)
        })]
      }) : null
    }))
  },
  37451: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1481);
    const Es = 21,
      Ks = 2 * Math.PI * Es;

    function bs(ss) {
      let {
        tier: ws,
        state: Gs,
        progress: us,
        size: bs = "large"
      } = ss;
      const os = ns()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === bs,
        SeasonPassTierNodeLarge: "large" === bs,
        SeasonPassTierNodeReached: "reached" === Gs,
        SeasonPassTierNodeEarning: "earning" === Gs
      });
      if ("earning" !== Gs || "large" === bs) return (0, cs.jsx)("span", {
        className: os,
        children: (0, cs.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ws
        })
      });
      const Zs = Math.max(0, Math.min(1, us));
      return (0, cs.jsxs)("span", {
        className: os,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Zs),
        children: [(0, cs.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, cs.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, cs.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Es
          }), (0, cs.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Es,
            strokeDasharray: `${Zs*Ks} ${Ks}`,
            transform: "rotate(-90 28 28)"
          }), (0, cs.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, cs.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ws
        })]
      })
    }
  },
  37174: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs
    });
    var us = Gs(4814),
      ns = Gs(1389),
      cs = Gs(4865),
      Es = Gs(1733),
      Ks = Gs(1481);

    function bs(ss) {
      let {
        text: ws,
        shareLabel: Gs
      } = ss;
      const {
        t: bs
      } = (0, ns.B)(), [os, Zs] = (0, cs.h)(), Us = void 0 !== Gs && (0, cs.e)();
      return (0, Ks.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ks.jsx)("div", {
          className: "CopyTextRowText",
          children: ws
        }), (0, Ks.jsx)(Es.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            Us ? (0, cs.f)(ws, {
              useShareSheet: !0,
              onOutcome: ss => {
                "copied" === ss && Zs()
              }
            }) : ((0, us.f)(ws).catch((ss => {
              console.error("Failed to copy text:", ss)
            })), Zs())
          },
          disabled: os,
          children: os ? bs("general:copied") : Us ? Gs : bs("general:copy")
        })]
      })
    }
  },
  37456: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(67);

    function ns(ss, ws) {
      (0, us.useLayoutEffect)((() => {
        let ws, Gs;
        const us = requestAnimationFrame((() => {
          Gs = setTimeout((() => {
            Gs = void 0;
            const us = ss();
            ws = "function" === typeof us ? us : void 0
          }), 0)
        }));
        return () => {
          var ss;
          cancelAnimationFrame(us), clearTimeout(Gs), null === (ss = ws) || void 0 === ss || ss()
        }
      }), ws)
    }
  },
  8835: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(67),
      ns = Gs(41);

    function cs(ss, ws) {
      var Gs;
      const [cs, Es] = (0, us.useState)(null !== (Gs = ns.f.getItem(ss)) && void 0 !== Gs ? Gs : ws);
      return [cs, ws => {
        ns.f.setItem(ss, ws), Es(ws)
      }]
    }
  },
  37369: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      f: () => Us
    });
    var us = Gs(11312),
      ns = Gs(25),
      cs = Gs(1730),
      Es = Gs(37336),
      Ks = Gs(37357);
    const bs = "bedwarsShopKey";
    let os = null;

    function Zs(ss, ws) {
      const Gs = (0, Ks.t)(ss, (ss => (0, Es.h)(ws, ss, (0, us.e)(ss, null))));
      JSON.stringify(Gs) !== JSON.stringify(os) && (os = Gs, ns.j.bo(bs, Gs, !0))
    }

    function Us() {
      return (0, cs.k)(bs, os)
    }
  },
  37357: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      e: () => cs,
      h: () => bs,
      k: () => xs,
      l: () => os,
      p: () => Ks,
      q: () => qs,
      t: () => Qs,
      u: () => Ps,
      y: () => Us
    });
    var us = Gs(37361),
      ns = Gs(37336);
    const cs = {
        columns: 6,
        maxRows: 3
      },
      Es = {
        columns: 4,
        maxRows: 4
      };

    function Ks(ss) {
      return Object.keys(ss).some((ws => !!ss[ws].bedwars))
    }

    function bs(ss) {
      const ws = [],
        Gs = [];
      for (const us of (0, ns.n)(ss)) {
        const ns = ss[us].bedwars;
        ns ? ws.push({
          categoryKey: us,
          tab: ns.tab
        }) : Gs.push({
          categoryKey: us,
          tab: null
        })
      }
      return [...ws, ...Gs]
    }

    function os(ss) {
      return bs(ss).map((ss => {
        let {
          categoryKey: ws
        } = ss;
        return ws
      }))
    }

    function Zs(ss, ws) {
      var Gs, us;
      return null !== (Gs = null === (us = bs(ss).find((ss => ss.tab === ws))) || void 0 === us ? void 0 : us.categoryKey) && void 0 !== Gs ? Gs : null
    }

    function Us(ss, ws) {
      const Gs = ss.bedwars;
      return null !== Gs && void 0 !== Gs && Gs.lost ? "lost" : !1 === ss.canBuy || null !== Gs && void 0 !== Gs && Gs.tiers && Gs.tiers.owned >= Gs.tiers.total ? "done" : ws ? "buy" : "short"
    }

    function Ps(ss) {
      return (0, ns.n)(ss).filter((ws => {
        var Gs;
        return !(null !== (Gs = ss[ws].bedwars) && void 0 !== Gs && Gs.board)
      }))
    }

    function xs(ss) {
      const ws = [];
      for (const ns of us.f)
        for (const us in ss) {
          var Gs;
          (null === (Gs = ss[us].bedwars) || void 0 === Gs ? void 0 : Gs.board) === ns && ws.push({
            stat: ns,
            itemKey: us
          })
        }
      return ws
    }

    function qs(ss, ws) {
      let {
        columns: Gs
      } = ws, us = 1;
      for (const {
          categoryKey: ns,
          tab: cs
        }
        of bs(ss)) {
        if (null === cs) continue;
        const ws = ss[ns].items,
          Es = Math.ceil(Ps(ws).length / Gs);
        us = Math.max(us, xs(ws).length > 0 ? Es + 1 : Es)
      }
      return us
    }

    function ks(ss, ws) {
      const Gs = Zs(ss, "quickBuy");
      return null !== Gs && Object.values(ss[Gs].items).some(ws)
    }

    function Qs(ss, ws) {
      if (!Ks(ss)) return null;
      const Gs = function(ss) {
        return null !== Zs(ss, "quickBuy") ? "quickBuy" : null !== Zs(ss, "upgrades") ? "upgrades" : null
      }(ss);
      return {
        opens: Gs && Zs(ss, Gs),
        goldDot: ks(ss, ws)
      }
    }
  },
  37190: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => us
    });
    const us = "image/jpeg",
      ns = "jpg"
  },
  37197: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      f: () => os,
      h: () => Zs
    });
    var us = Gs(2045),
      ns = Gs(5548),
      cs = Gs(100),
      Es = Gs(2110),
      Ks = Gs(37190);

    function bs() {
      return !(0, cs.isMobileApp)() || us.appBridge.supports("photos")
    }
    async function os(ss) {
      var ws, Gs;
      if ((0, cs.isMobileApp)()) {
        const {
          saved: ws
        } = await us.appBridge.request("photos.save", {
          data: await (0, ns.d)(ss),
          mimeType: Ks.e
        });
        return ws ? "saved" : "denied"
      }
      return (0, cs.isIOS)() && null !== (ws = (Gs = navigator).canShare) && void 0 !== ws && ws.call(Gs, {
        files: [ss]
      }) ? Zs(ss) : ((0, Es.b)(ss, ss.name), "saved")
    }
    async function Zs(ss) {
      try {
        return await navigator.share({
          files: [ss]
        }), "shared"
      } catch (ws) {
        if (ws instanceof DOMException && "AbortError" === ws.name) return "Kc";
        if (ws instanceof DOMException && "NotAllowedError" === ws.name) return "needsTap";
        throw ws
      }
    }
  },
  37177: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => qs,
      d: () => ks,
      g: () => Qs,
      j: () => Ms
    });
    var us = Gs(22),
      ns = Gs(37145),
      cs = Gs(1935),
      Es = Gs(37182);
    const Ks = 64,
      bs = 8;
    async function os(ss) {
      try {
        const ws = await createImageBitmap(ss, {
          resizeWidth: Ks,
          resizeHeight: Ks,
          resizeQuality: "high"
        });
        try {
          const ss = document.createElement("canvas");
          ss.width = Ks, ss.height = Ks;
          const Gs = ss.getContext("2d", {
            willReadFrequently: !0
          });
          return Gs.drawImage(ws, 0, 0, Ks, Ks),
            function(ss) {
              for (let ws = 0; ws < ss.length; ws += 4)
                if (ss[ws] > bs || ss[ws + 1] > bs || ss[ws + 2] > bs) return !1;
              return !0
            }(Gs.getImageData(0, 0, Ks, Ks).data)
        } finally {
          ws.close()
        }
      } catch (ws) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", ws), !1
      }
    }
    var Zs = Gs(37190);
    const Us = 8294400,
      Ps = .92,
      xs = 3;
    class qs extends Error {
      constructor(ss) {
        super(`The photo came out blank ${ss} times`), this.name = "BlankPhotoError"
      }
    }

    function ks() {
      (0, cs.c)(), us.e.set({
        screenshotMode: !0
      })
    }

    function Qs() {
      us.e.set({
        screenshotMode: !1
      })
    }
    async function Ms() {
      const ss = performance.now(),
        ws = await async function(ss, ws) {
          let Gs = 0;
          for (; Gs < xs;) {
            let ns;
            try {
              ns = await ss()
            } catch (us) {
              if (0 === Gs) throw us;
              return {
                outcome: "failed",
                error: us,
                blanks: Gs
              }
            }
            if (!await ws(ns)) return {
              outcome: "saved",
              blob: ns,
              blanks: Gs
            };
            Gs++
          }
          return {
            outcome: "refused",
            blanks: Gs
          }
        }((async () => {
          const {
            width: ss,
            height: ws,
            scale: Gs
          } = function(ss, ws, Gs) {
            const us = Math.max(1, ss),
              ns = Math.max(1, ws),
              cs = Math.min(Math.max(1, Gs), Math.sqrt(Us / (us * ns)));
            return {
              width: Math.round(us * cs),
              height: Math.round(ns * cs),
              scale: cs
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await ns.devTools.capturePhoto(ss, ws, {
            scale: Gs,
            type: Zs.e,
            quality: Ps
          })).blob
        }), os);
      if (ws.blanks > 0) {
        const us = (0, Es.e)();
        Gs.e(353).then((() => Gs(45500))).then((Gs => {
          let {
            reportBlankPhoto: ns
          } = Gs;
          ns(ws.blanks, ws.outcome, ss, us)
        })).catch((ss => {
          console.warn("Screenshot mode: couldn't report a blank photo", ss)
        }))
      }
      switch (ws.outcome) {
        case "saved":
          return new File([ws.blob], function(ss) {
            const ws = ss => String(ss).padStart(2, "0"),
              Gs = `${ss.getFullYear()}${ws(ss.getMonth()+1)}${ws(ss.getDate())}`,
              us = `${ws(ss.getHours())}${ws(ss.getMinutes())}${ws(ss.getSeconds())}`;
            return `bloxd-${Gs}-${us}.${Zs.c}`
          }(new Date), {
            type: Zs.e
          });
        case "refused":
          throw new qs(ws.blanks);
        case "failed":
          throw ws.error
      }
    }
  },
  37336: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      h: () => cs,
      i: () => ns,
      l: () => bs,
      n: () => Es
    });
    var us = Gs(701);

    function ns(ss, ws) {
      return !(0, us.H)(ws) && !(0, us.H)(ss) && ws in ss
    }

    function cs(ss, ws, Gs) {
      var ns, cs;
      return (isNaN(Gs) || (0, us.H)(ws.currency) || !(0, us.H)(ss) && ws.currency in ss && Gs <= ss[ws.currency].amount) && (null === (ns = ws.canBuy) || void 0 === ns || ns) && !(null !== (cs = ws.hidden) && void 0 !== cs && cs)
    }

    function Es(ss) {
      return ss ? Object.keys(ss).sort(((ws, Gs) => {
        var us, ns, cs, Es;
        const Ks = (null !== (us = null === (ns = ss[Gs]) || void 0 === ns ? void 0 : ns.sortPriority) && void 0 !== us ? us : 0) - (null !== (cs = null === (Es = ss[ws]) || void 0 === Es ? void 0 : Es.sortPriority) && void 0 !== cs ? cs : 0);
        return 0 !== Ks ? Ks : ws.localeCompare(Gs)
      })) : []
    }
    const Ks = 3e3,
      bs = "openShopOnCategory"
  },
  37460: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      h: () => Ks
    });
    var us = Gs(67),
      ns = Gs(6932),
      cs = Gs(100),
      Es = Gs(2365);

    function Ks(ss, ws, Gs, Es) {
      (0, us.useEffect)((() => {
        var us;
        const Ks = (0, ns.e)();
        if (!ws || null === Ks || (0, cs.isMobileApp)()) return;
        const bs = null === (us = ss.current) || void 0 === us ? void 0 : us.querySelector(Gs);
        return bs ? Ks(bs, Es) : void 0
      }), [ss, ws, Gs, Es])
    }

    function bs(ss) {
      const ws = (0, us.useRef)(null);
      return Ks(ws, ss, ".InvenBody", (0, Es.e)("inventory", (ss => null !== ss.chest)) ? "chest" : "inventory"), ws
    }
  },
  6932: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      i: () => ns
    });
    let us = null;

    function ns(ss) {
      us = ss
    }

    function cs() {
      return us
    }
  },
  37408: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    const us = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ns = {
        ...us,
        radius: 33,
        target: [0, 3.9, 0]
      },
      cs = {
        player: us,
        store: ns,
        showcase: {
          ...ns,
          target: [0, 1.9, 0]
        }
      }
  },
  37154: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    const us = new Set(["chunkBorders"])
  },
  37145: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ALL_DEV_TOOLS: () => Es,
      coreDevTools: () => os,
      devTools: () => bs
    });
    var us = Gs(987),
      ns = Gs(1505),
      cs = Gs(37154);
    const Es = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Ks() {
      const {
        noaDevTools: ss
      } = await Gs.e(309).then((() => Gs(45495)));
      return ss
    }
    const bs = new class {
        constructor() {
          this.loadHost = Ks, this.tools = Es
        }
        setHost(ss) {
          this.tools = null === ss ? Es : ss.tools, this.loadHost = null === ss ? Ks : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, ws) {
          const Gs = await this.loadHost();
          await Gs.downloadScene(ss, ws)
        }
        async setAmbientLightIntensity(ss) {
          const ws = await this.loadHost();
          await ws.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, ws, Gs) {
          return (await this.loadHost()).capturePhoto(ss, ws, Gs)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      os = {
        tools: cs.c,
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
    us.B && bs.setHost(os), (0, ns.Z)((() => {
      bs.setHost(os)
    }))
  },
  37401: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => os
    });
    var us = Gs(1860),
      ns = Gs(37408);

    function cs(ss) {
      var ws;
      return {
        ...ns.e.store,
        yaw: ns.e.store.yaw + (null !== (ws = us.d[ss].previewYaw) && void 0 !== ws ? ws : 0)
      }
    }

    function Es(ss, ws) {
      ss instanceof Promise ? ss.then(ws).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ws(ss)
    }
    class Ks {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Es(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ws;
        this.view = ss, null === (ws = this.opened) || void 0 === ws || ws.show(ss)
      }
      resize(ss, ws) {
        var Gs;
        this.size = {
          width: ss,
          height: ws
        }, null === (Gs = this.opened) || void 0 === Gs || Gs.resize(ss, ws)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class bs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Es(ss, (ss => {
          if (this.closed) ss.close();
          else {
            this.opened = ss, null !== this.size && ss.resize(...this.size);
            for (const [ws, Gs] of this.cosmetics) ss.setCosmetic(ws, Gs);
            null !== this.armour && ss.setArmour(this.armour), this.still && ss.setStill(!0), this.parked && ss.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ws;
        return null !== (ss = null === (ws = this.opened) || void 0 === ws ? void 0 : ws.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ws) {
        var Gs;
        this.cosmetics.set(ss, ws), null === (Gs = this.opened) || void 0 === Gs || Gs.setCosmetic(ss, ws)
      }
      setNametag(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.setNametag(ss)
      }
      playEmote(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.playEmote(ss)
      }
      setArmour(ss) {
        var ws;
        this.armour = ss, null === (ws = this.opened) || void 0 === ws || ws.setArmour(ss)
      }
      setParked(ss) {
        var ws;
        this.parked = ss, null === (ws = this.opened) || void 0 === ws || ws.setParked(ss)
      }
      setStill(ss) {
        var ws;
        this.still = ss, null === (ws = this.opened) || void 0 === ws || ws.setStill(ss)
      }
      setOrbit(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ws;
        await this.ready, await (null === (ws = this.opened) || void 0 === ws ? void 0 : ws.untilDrawn(ss))
      }
      resize() {
        for (var ss, ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        this.size = Gs, null === (ss = this.opened) || void 0 === ss || ss.resize(...Gs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const os = new class {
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
        return new Ks(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Ks(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Ks(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ws) {
        return new bs(this.current().openCharacter(ss, ws))
      }
    }
  },
  37396: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us.c,
      f: () => Es,
      i: () => us.d
    });
    var us = Gs(37401);
    class ns {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class cs {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ns((() => Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(326), Gs.e(96), Gs.e(97), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), Gs.e(354), Gs.e(301), Gs.e(316), Gs.e(331), Gs.e(334), Gs.e(101), Gs.e(289), Gs.e(292), Gs.e(125), Gs.e(229), Gs.e(146), Gs.e(100), Gs.e(191)]).then((() => Gs(45521))))), this.characterScene = new ns((() => Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(326), Gs.e(96), Gs.e(97), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(180), Gs.e(325), Gs.e(354), Gs.e(301), Gs.e(316), Gs.e(331), Gs.e(334), Gs.e(101), Gs.e(251), Gs.e(289), Gs.e(292), Gs.e(280), Gs.e(125), Gs.e(229), Gs.e(146), Gs.e(100), Gs.e(317), Gs.e(190)]).then((() => Gs(45625)))))
      }
      openMob(ss) {
        return this.mobScene.run((ws => ws.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((ws => ws.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((ws => ws.openMobLineupPreview(ss)))
      }
      openCharacter(ss, ws) {
        return this.characterScene.run((Gs => Gs.openCharacterPreview(ss, ws)))
      }
    }

    function Es(ss) {
      return us.d.openMobLineup(ss)
    }
    us.d.setDefaultHost((() => new cs))
  },
  37182: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => ns
    });
    let us = null;

    function ns() {
      us = performance.now()
    }

    function cs() {
      return us
    }
  },
  37361: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      f: () => ns
    });
    const us = "bedwarsQuickBuy",
      ns = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);