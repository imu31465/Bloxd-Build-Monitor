export const id = 151;
export const ids = [151, 223, 224];
export const modules = {
  35716: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(351),
      ws = fs(35723);

    function Ds(ss, Qs, fs) {
      const Ds = Object.entries(Qs).sort(((ss, Qs) => Qs[1] - ss[1])),
        Ks = (0, Ts.Gb)(ss);
      Ks.push(ss ? "\n\n" : "\n");
      for (const [ws, Os] of Ds) {
        var ls, Fs, vs;
        const ss = null !== (ls = null === fs || void 0 === fs || null === (Fs = fs[ws]) || void 0 === Fs ? void 0 : Fs.icon) && void 0 !== ls ? ls : `${ws} Enchantment`;
        Ks.push({
          icon: ss,
          style: {
            fontSize: "1.5rem"
          }
        }), Ks.push({
          str: `${ws} ${null!==(vs=(0,Ts.U)(Os))&&void 0!==vs?vs:Os}\n`
        })
      }
      Ks.push({
        str: "\n"
      });
      for (const [Ts, Os] of Ds) {
        var Us, Hs, as, Bs;
        const ss = null !== (Us = null === fs || void 0 === fs || null === (Hs = fs[Ts]) || void 0 === Hs ? void 0 : Hs.icon) && void 0 !== Us ? Us : `${Ts} Enchantment`,
          Qs = null !== (as = null === fs || void 0 === fs || null === (Bs = fs[Ts]) || void 0 === Bs ? void 0 : Bs.description) && void 0 !== as ? as : (0, ws.j)(Ts);
        Ks.push({
          icon: ss,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Ks.push({
          str: Qs,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Ks.push({
          str: "\n"
        })
      }
      return Ks
    }
  },
  35728: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs,
      i: () => es,
      j: () => Ms,
      l: () => Fs,
      m: () => ys,
      n: () => Us,
      r: () => as,
      u: () => As,
      v: () => Hs
    });
    var Ts = fs(340),
      ws = fs(641),
      Ds = fs(351),
      Ks = fs(3040),
      ls = fs(35716);

    function Fs(ss, Qs) {
      var fs;
      let {
        player: Ts,
        chestOrCreative: ws
      } = ss;
      var Ds;
      return Qs < Ts.length ? null !== (Ds = Ts[Qs]) && void 0 !== Ds ? Ds : null : null !== (fs = ws[Qs - Ts.length]) && void 0 !== fs ? fs : null
    }

    function vs(ss) {
      var Qs;
      return null !== (Qs = ss.amount) && void 0 !== Qs ? Qs : 0
    }

    function Us(ss) {
      return 0 === ss.button || void 0 === ss.button
    }

    function Hs(ss) {
      return !!ss.shiftKey
    }

    function as(ss) {
      return "touches" in ss || "touch" === ss.pointerType || "pen" === ss.pointerType
    }
    const Bs = new Set,
      Os = 50;

    function As(ss, Qs) {
      var fs;
      const Ts = null === (fs = ss[Qs]) || void 0 === fs ? void 0 : fs.displayName;
      return (0, ws.O)(Ts) ? "string" !== typeof Qs ? "" : (!Bs.has(Qs) && Bs.size < Os && (Bs.add(Qs), console.warn(`No item called "${Qs}", so its hover shows the name as given`)), Qs) : Ts
    }

    function Ms(ss, Qs, fs) {
      var Fs, vs, Us, Hs, as, Bs, Os, Ms, ys, es, ns, Ns, cs, Gs;
      const Cs = ss.attributes,
        ks = null !== (Fs = null === (vs = Qs[ss.name]) || void 0 === vs ? void 0 : vs.rootName) && void 0 !== Fs ? Fs : ss.name,
        hs = null !== (Us = null !== (Hs = Cs.customDisplayName) && void 0 !== Hs ? Hs : null === (as = Qs[ss.name]) || void 0 === as ? void 0 : as.displayName) && void 0 !== Us ? Us : As(Qs, ks);
      let Zs = hs;
      const Ls = null === (Bs = Cs.customAttributes) || void 0 === Bs ? void 0 : Bs.enchantmentTier;
      Ls && (Zs = (0, Ds.Gb)(hs, {
        colour: Ds.yb[Ls]
      }));
      const ds = null !== (Os = null !== (Ms = null !== (ys = function(ss, Qs) {
        var fs;
        if (void 0 === ss || null !== (fs = Qs.customAttributes) && void 0 !== fs && fs.author) return ss;
        const ws = (0, Ts.sc)(ss);
        return ws.every((ss => "string" === typeof ss)) ? ss : ws.map((ss => "string" === typeof ss ? ss : {
          icon: ss.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Cs.customDescription, Cs)) && void 0 !== ys ? ys : null === (es = Qs[ss.name]) || void 0 === es ? void 0 : es.description) && void 0 !== Ms ? Ms : null === (ns = Qs[ks]) || void 0 === ns ? void 0 : ns.description) && void 0 !== Os ? Os : "";
      let ts = ds;
      if (null !== (Ns = Cs.customAttributes) && void 0 !== Ns && Ns.enchantments) ts = (0, ls.d)(ds, Cs.customAttributes.enchantments, Cs.customAttributes.enchantmentData);
      else if (fs[ks]) ts = (0, Ds.Gb)(ds), ts.push({
        str: "\n"
      }), ts.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (cs = Cs.customAttributes) && void 0 !== cs && cs.mobSettings) {
        var rs, us;
        const ss = Cs.customAttributes.mobSettings;
        var Is, ps;
        if (ts = [], (0, ws.O)(Cs.customAttributes.health) || (ts.push({
            str: "\n"
          }), ts.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), ts.push({
            str: " "
          }), ts.push({
            str: Cs.customAttributes.health.toString()
          }), (0, ws.O)(ss.maxHealth) || (ts.push({
            str: "/"
          }), ts.push({
            str: ss.maxHealth.toString()
          }))), !(0, ws.O)(ss.attackDamage) && ss.attackDamage > 0 && (ts.push({
            str: "\n"
          }), ts.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), ts.push({
            str: " "
          }), ts.push({
            str: ss.attackDamage.toString()
          })), !(0, ws.O)(ss.secondaryAttackDamage) && ss.secondaryAttackDamage > 0 && (ts.push({
            str: "\n"
          }), ts.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), ts.push({
            str: " "
          }), ts.push({
            str: ss.secondaryAttackDamage.toString()
          })), (0, ws.O)(ss.baseRunningSpeed) || (ts.push({
            str: "\n"
          }), ts.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), ts.push({
            str: " "
          }), ts.push({
            str: ss.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ss.metaInfo) ts.push({
          str: "\n"
        }), ts.push({
          str: {
            translationKey: "general:has"
          }
        }), ts.push({
          str: " "
        }), ts.push({
          icon: null !== (Is = null === (ps = ss.tameInfo) || void 0 === ps ? void 0 : ps.saddleItemName) && void 0 !== Is ? Is : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (ts.push({
            str: "\n"
          }), ts.push({
            str: "\n"
          }), ss.petInfo && null !== (rs = ss.tameInfo) && void 0 !== rs && rs.supportsFriendship) {
          const Qs = Ks.b.getIconsFromFriendshipPoints(ss.petInfo.friendshipPoints);
          for (const ss of Qs) ts.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          ts.push({
            str: "\n"
          });
          const fs = Ks.b.getMobHungerLevel(ss.petInfo.lastFedAt);
          for (const ss of Ks.b.hungerLevelIcons[fs]) ts.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          ts.push({
            str: " "
          }), ts.push({
            str: Ks.b.hungerLevelTranslations[fs],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ss.tameInfo && null !== (us = ss.tameInfo) && void 0 !== us && us.supportsFriendship) {
          var xs, qs;
          let Qs = null !== (xs = ss.tameInfo.likedFoods) && void 0 !== xs ? xs : [];
          ts.push({
            str: "\n"
          }), ts.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ks.b.feedTextColours[Ks.b.MobFoodType.Superliked]
            }
          }), ts.push({
            str: " "
          }), null !== (qs = ss.petInfo) && void 0 !== qs && qs.superlikedFoodKnown ? (ts.push({
            icon: ss.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Qs = Qs.filter((Qs => Qs !== ss.petInfo.superlikedFood))) : ts.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), ts.push({
            str: "\n"
          }), ts.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ks.b.feedTextColours[Ks.b.MobFoodType.Liked]
            }
          }), ts.push({
            str: " "
          });
          for (const ss of Qs) ts.push({
            icon: ss,
            style: {
              fontSize: "1.5em"
            }
          });
          ts.push({
            str: "\n"
          }), ts.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ks.b.feedTextColours[Ks.b.MobFoodType.Neutral]
            }
          }), ts.push({
            str: " "
          });
          for (const fs of null !== (ms = ss.tameInfo.neutralFoods) && void 0 !== ms ? ms : []) {
            var ms;
            ts.push({
              icon: fs,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          ts.push({
            str: "\n"
          }), ts.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ks.b.feedTextColours[Ks.b.MobFoodType.Disliked]
            }
          }), ts.push({
            str: " "
          });
          for (const fs of null !== (is = ss.tameInfo.dislikedFoods) && void 0 !== is ? is : []) {
            var is;
            ts.push({
              icon: fs,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        ts.length > 0 ? (ts.shift(), ts.unshift(...(0, Ds.Gb)(ds))) : ts = (0, Ds.Gb)(ds)
      }
      return {
        name: Zs,
        desc: ts,
        fontStyle: null !== (Gs = Cs.customAttributes) && void 0 !== Gs && Gs.author ? "italic" : "normal"
      }
    }

    function ys(ss, Qs, fs, Ts) {
      const ws = Fs(ss, fs),
        Ds = Fs(ss, Ts);
      if (!ws) return !1;
      const Ks = Qs[ws.name].armourReduction,
        ls = Qs[Ds.name].armourReduction;
      if (ls === Ks) {
        var vs, Us, Hs, as;
        const ss = null !== (vs = null === (Us = ws.attributes.customAttributes) || void 0 === Us ? void 0 : Us.enchantmentTier) && void 0 !== vs ? vs : "Tier 0",
          Qs = null !== (Hs = null === (as = Ds.attributes.customAttributes) || void 0 === as ? void 0 : as.enchantmentTier) && void 0 !== Hs ? Hs : "Tier 0";
        return parseInt(ss.replace("Tier ", "")) >= parseInt(Qs.replace("Tier ", ""))
      }
      return Ks > ls
    }

    function es(ss) {
      let Qs;
      if ("number" === typeof ss) {
        const fs = document.querySelector(`[data-inven-idx="${ss}"]`);
        if (!fs) return null;
        Qs = fs.getBoundingClientRect()
      } else Qs = ss.getBoundingClientRect();
      return {
        x: Qs.left + Qs.width / 2,
        y: Qs.top + Qs.height / 2
      }
    }
  },
  35608: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ms,
      g: () => ys,
      k: () => es
    });
    var Ts = fs(53),
      ws = fs(5364),
      Ds = fs(1260),
      Ks = fs(3907),
      ls = fs(1602),
      Fs = fs(1357);

    function vs(ss) {
      let {
        text: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ds.D)(), [Ts, vs] = (0, Ks.f)();
      return (0, Fs.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Fs.jsx)("div", {
          className: "CopyTextRowText",
          children: Qs
        }), (0, Fs.jsx)(ls.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, ws.d)(Qs).catch((ss => {
              console.error("Failed to copy text:", ss)
            })), vs()
          },
          disabled: Ts,
          children: fs(Ts ? "general:copied" : "general:copy")
        })]
      })
    }
    var Us = fs(1452),
      Hs = fs(5582),
      as = fs(3400),
      Bs = fs(101),
      Os = fs(2192),
      As = fs(1491);

    function Ms(ss) {
      let {
        show: Qs,
        onClose: fs
      } = ss;
      const {
        requestedGameNameWithVariation: Ts,
        lobbyName: ws,
        shownLobbyName: Ds
      } = (0, Os.f)("connectedGame"), Ks = (0, as.e)(Ts, ws, !1);
      return Bs.featureFlags.canUseInviteLinks && (0, Fs.jsx)(Hs.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Qs,
        close: fs,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Fs.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Fs.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Fs.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Fs.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Ks ? (0, Fs.jsx)(As.c, {}) : Ks, (0, Fs.jsx)("br", {}), "Lobby Name: ", Ds, (0, Fs.jsx)("br", {}), (0, Fs.jsx)("br", {}), (0, Fs.jsx)("br", {}), (0, Fs.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Fs.jsx)(ys, {})]
        })
      })
    }

    function ys() {
      var ss;
      const Qs = null !== (ss = es(Bs.featureFlags.canUseInviteLinks)) && void 0 !== ss ? ss : "Loading Link...";
      return Bs.featureFlags.canUseInviteLinks && (0, Fs.jsx)(vs, {
        text: Qs
      })
    }

    function es(ss) {
      const [Qs, fs] = (0, Ts.useState)(null);
      return (0, Ts.useEffect)((() => {
        if (!ss) return;
        let Qs = !0;
        return (0, Us.w)().then((ss => {
          Qs && fs(ss)
        })).catch((ss => {
          console.error("Failed to get invite link:", ss)
        })), () => {
          Qs = !1
        }
      }), [ss]), Qs
    }
  },
  35819: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => xs,
      f: () => qs,
      j: () => is,
      l: () => ms
    });
    var Ts = fs(53),
      ws = fs(340),
      Ds = fs(3519),
      Ks = fs(1602),
      ls = fs(1500),
      Fs = fs(1260),
      vs = fs(20),
      Us = fs(2192),
      Hs = fs(5218),
      as = fs(35821),
      Bs = fs(35842);
    const Os = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function As(ss, Qs) {
      const fs = 0 === ss.kills ? null : Qs(1 === ss.kills && ss.finalKill ? "postMatch:potgFinalKill" : Os[Math.min(ss.kills, Os.length - 1)]);
      if (0 === ss.beds) return null !== fs && void 0 !== fs ? fs : "";
      if (null === fs) return 1 === ss.beds ? Qs("postMatch:potgBedBreak") : Qs("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      const Ts = 1 === ss.beds ? Qs("postMatch:potgBedBreakJoined") : Qs("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      return Qs("postMatch:potgKillsAndBeds", {
        kills: fs,
        beds: Ts
      })
    }
    var Ms = fs(35848),
      ys = fs(1600),
      es = fs(35856),
      ns = fs(3648),
      Ns = fs(5249),
      cs = fs(28);
    const Gs = "--below-hud",
      Cs = `.InGameUi .${es.i}`,
      ks = [`${Cs} .UiRequests`, `${Cs} .${Ns.b}`, ".InGameUi .ChatInputWrapper"],
      hs = [".InGameUi .Chat"],
      Zs = "data-hidden-under-hud";

    function Ls(ss, Qs) {
      (0, Ts.useLayoutEffect)((() => {
        const fs = ss.current;
        if (!Qs || null === fs) return;
        const Ts = new ResizeObserver((() => {
          Ks()
        }));
        let ws = [];

        function Ds(ss) {
          return ss.map((ss => document.querySelector(ss))).filter((ss => null !== ss))
        }

        function Ks() {
          var ss;
          const Qs = function() {
              const ss = Ds(ks),
                Qs = [...ss, ...Ds(hs)];
              for (const fs of Qs) ws.includes(fs) || Ts.observe(fs);
              for (const fs of ws) Qs.includes(fs) || Ts.unobserve(fs);
              return ws = Qs, ss
            }(),
            Ks = fs.offsetParent;
          if (fs.style.removeProperty(Gs), fs.removeAttribute(Zs), null === Ks) return;
          const ls = fs.getBoundingClientRect(),
            Fs = Ks.getBoundingClientRect(),
            vs = function(ss, Qs, fs) {
              const Ts = Qs.filter((Qs => Qs.height > 0 && Qs.left < ss.right && Qs.right > ss.left));
              let ws = ss.top,
                Ds = !1;
              for (let Ks = 0; Ks <= Ts.length; Ks++) {
                const Qs = ws + ss.height,
                  fs = Ts.filter((ss => ss.top < Qs && ss.bottom + es.d > ws));
                if (0 === fs.length) break;
                ws = Math.max(...fs.map((ss => ss.bottom + es.d))), Ds = !0
              }
              return Ds ? Math.ceil(ws - fs.top) : null
            }(ls, Qs.map((ss => ss.getBoundingClientRect())), Fs);
          if (null === vs) return;
          fs.style.setProperty(Gs, `${vs}px`);
          const Us = null === (ss = document.querySelector(".InGameUi .JoystickBase")) || void 0 === ss ? void 0 : ss.getBoundingClientRect(),
            Hs = Fs.top + vs;
          (void 0 !== Us && Us.height > 0 && Us.left < ls.right && Us.right > ls.left && Us.top < Hs + ls.height && Us.bottom > Hs || vs + ls.height > .5 * Fs.height + es.d) && fs.setAttribute(Zs, "")
        }
        Ts.observe(fs);
        const ls = document.querySelector(Cs);
        null !== ls && Ts.observe(ls), Ks();
        const Fs = setInterval(Ks, 1e3);
        window.addEventListener("resize", Ks);
        const vs = (0, cs.m)(ns.f, Ks);
        return () => {
          Ts.disconnect(), clearInterval(Fs), window.removeEventListener("resize", Ks), vs(), fs.style.removeProperty(Gs), fs.removeAttribute(Zs)
        }
      }), [ss, Qs])
    }
    fs(2205);
    var ds = fs(1357);
    let ts = null;
    const rs = new Set;

    function us(ss) {
      ts = ss;
      for (const Qs of rs) Qs()
    }

    function Is() {
      const ss = ms(),
        Qs = function() {
          const [ss, Qs] = (0, Ts.useState)(ts);
          return (0, Ts.useEffect)((() => {
            const ss = () => {
              Qs(ts)
            };
            return rs.add(ss), ss(), () => {
              rs.delete(ss)
            }
          }), []), ss
        }(),
        fs = (0, Ms.h)(),
        ws = (0, Hs.n)(),
        Ds = null !== (0, Us.f)("replay"),
        {
          isUiHidden: Ks
        } = (0, vs.o)(["isUiHidden"]);
      return null === ss || Qs === ss.key || fs || ws || Ds || Ks ? null : ss
    }

    function ps() {
      const {
        isTouchScreen: ss,
        openEverythingMenuName: Qs
      } = (0, vs.o)(["isTouchScreen", "openEverythingMenuName"]);
      return !ss && null !== Qs && Qs !== ws.p.SHOP
    }
    const xs = (0, Ts.memo)((function() {
      const ss = Is(),
        Qs = ps(),
        fs = null !== ss && !Qs,
        ws = (0, Ts.useRef)(null);
      return Ls(ws, fs), fs ? (0, ds.jsx)("div", {
        ref: ws,
        className: "MatchReplayCardStandalone",
        children: (0, ds.jsx)(is, {
          offer: ss,
          escHint: !0,
          close: () => {
            us(ss.key)
          }
        })
      }) : null
    }));

    function qs() {
      const ss = Is(),
        Qs = ps(),
        {
          crosshairGameView: fs
        } = (0, vs.o)(["crosshairGameView"]);
      return null === ss || !Qs || fs ? null : (0, ds.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, ds.jsx)(is, {
          offer: ss,
          close: () => {
            us(ss.key)
          }
        })
      })
    }

    function ms() {
      const ss = (0, Ds.i)("matchReplay");
      return null !== ss && (0, as.c)(ss.key) ? null : ss
    }

    function is(ss) {
      let {
        offer: Qs,
        close: fs,
        escHint: Ts = !1
      } = ss;
      const {
        t: ws
      } = (0, Fs.D)(), Ds = (0, ys.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: Us
      } = (0, vs.o)(["isTouchScreen"]);
      return (0, ds.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== Qs.play && (0, ds.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, ds.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: ws("postMatch:playOfTheGame", {
              name: Qs.play.name
            })
          }), (0, ds.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: As(Qs.play, ws)
          })]
        }), (0, ds.jsxs)(Ks.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, as.g)(Qs.key).catch(Bs.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [Ts && Ds && !Us && (0, ds.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, ds.jsx)(ls.e, {
            name: "play"
          }), " ", null !== Qs.play ? ws("postMatch:watch") : ws("postMatch:watchMatch")]
        }), void 0 !== fs && (0, ds.jsx)(Ks.l, {
          className: "MatchReplayCardClose",
          onClick: fs,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  35848: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs,
      h: () => ls
    });
    var Ts = fs(53),
      ws = fs(1377);
    let Ds = !1;
    const Ks = new ws.d;

    function ls() {
      const [ss, Qs] = (0, Ts.useState)(Ds);
      return (0, Ts.useEffect)((() => (Qs(Ds), Ks.add(Qs))), []), ss
    }

    function Fs(ss) {
      ss !== Ds && (Ds = ss, Ks.forEach((Qs => {
        Qs(ss)
      })))
    }
  },
  35694: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(2192),
      ls = fs(1357);

    function Fs(ss) {
      const Qs = Math.floor(ss / 3600),
        fs = Math.floor(ss % 3600 / 60),
        Ts = Math.floor(ss % 60),
        ws = `${fs.toString().padStart(2,"0")}:${Ts.toString().padStart(2,"0")}`;
      return Qs > 0 ? `${Qs}:${ws}` : ws
    }
    const vs = (0, Ts.memo)((function(ss) {
      let {
        className: Qs
      } = ss;
      const {
        recording: fs,
        clipping: Ts,
        seconds: ws
      } = (0, Ks.f)("replayRecorder");
      return fs || Ts ? (0, ls.jsxs)("div", {
        className: Ds()("RecordingIndicator", {
          RecordingIndicatorClipping: !fs
        }, Qs),
        "data-camera-keeper": "",
        children: [(0, ls.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, ls.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: fs ? "REC" : "CLIP"
        }), fs && (0, ls.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Fs(ws)
        })]
      }) : null
    }))
  },
  35838: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(2147),
      ws = fs(1521);
    async function Ds() {
      if (null === Ts.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await ws.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  35842: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ls,
      j: () => Ks
    });
    var Ts = fs(1521),
      ws = fs(10361);
    const Ds = "Failed to load recording";

    function Ks(ss, Qs, fs) {
      var Ds;
      console.error(Qs), Ts.NotificationProvider.showAlertPopup({
        title: ss,
        subtitle: null !== (Ds = (0, ws.g)(Qs)) && void 0 !== Ds ? Ds : fs,
        confirmText: "OK"
      })
    }

    function ls(ss) {
      Ks(Ds, ss, ws.b.cantOpen.text)
    }
  },
  35827: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => as,
      f: () => Hs,
      j: () => Bs
    });
    var Ts = fs(53),
      ws = fs(2147),
      Ds = fs(35831),
      Ks = fs(351);
    const ls = "Someone";
    class Fs {
      constructor(ss, Qs) {
        this.found = ss, this.scope = Qs, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ss.me, this.myTeam = null === ss.me ? void 0 : ss.teams.get(ss.me), this.subject = ss.ownRecording || "me" === Qs ? ss.me : null
      }
      shows(ss) {
        const {
          me: Qs,
          myTeam: fs
        } = this, Ts = "me" === this.scope;
        switch (ss.kind) {
          case "kill":
            return !Ts || ss.killer === Qs || ss.victim === Qs;
          case "death":
            return !Ts || ss.victim === Qs;
          case "bed":
            return !Ts || ss.breaker === Qs || ss.team === fs;
          case "feed":
            return !Ts || ss.actor === Qs || ss.targetId === Qs;
          case "armour":
            return !Ts && !this.found.ownRecording || ss.player === Qs;
          case "upgrade":
            return !Ts && !this.found.ownRecording || ss.team === fs
        }
      }
      marker(ss) {
        const {
          subject: Qs
        } = this, fs = null === Qs ? void 0 : this.myTeam;
        switch (ss.kind) {
          case "kill": {
            const fs = ss.streak > 0 ? ` \xb7 ${ss.streak} kill streak` : "",
              Ts = `${ss.finalKill?"Final kill: ":""}${this.name(ss.killer)} eliminated ${this.name(ss.victim,"you")}${fs}`;
            if (ss.victim === Qs) return {
              kH: ss.kH,
              icon: "skull",
              tone: "bad",
              label: Ts
            };
            const ws = ss.finalKill ? "star" : ss.streak > 0 ? "fire" : "swords";
            return {
              kH: ss.kH,
              icon: ws,
              tone: ss.killer === Qs ? "good" : "neutral",
              label: Ts
            }
          }
          case "death":
            return {
              kH: ss.kH, icon: "skull", tone: ss.victim === Qs ? "bad" : "neutral", label: `${this.name(ss.victim)} died`
            };
          case "bed": {
            var Ts;
            const ws = null === ss.breaker ? null !== (Ts = ss.breakerName) && void 0 !== Ts ? Ts : "Something" : this.name(ss.breaker),
              Ds = ss.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Ks.Q)(ss.team)} bed`,
              ls = ss.team === fs ? "bad" : ss.breaker === Qs && null !== Qs ? "good" : "neutral";
            return {
              kH: ss.kH,
              icon: "hammer",
              tone: ls,
              label: `${ws} broke ${Ds}`
            }
          }
          case "feed": {
            const Qs = null === ss.targetId ? ss.targetName : this.name(ss.targetId, "you"),
              fs = null === Qs ? "" : ` \u2192 ${Qs}`,
              Ts = "" === ss.withItem ? "" : ` (${ss.withItem})`;
            return {
              kH: ss.kH,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ss.actor)}${fs}${Ts}`
            }
          }
          case "armour":
            return {
              kH: ss.kH, icon: "shield", tone: ss.player === Qs ? "good" : "neutral", label: `${this.name(ss.player)} got ${ss.material} armour`
            };
          case "upgrade": {
            const Qs = ss.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Ks.Q)(ss.team)} team`;
            return {
              kH: ss.kH,
              icon: "angles-up",
              tone: ss.team === fs ? "good" : "neutral",
              label: `${Qs} upgraded armour to ${ss.tier}`
            }
          }
        }
      }
      name(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ss === this.me && this.found.ownRecording ? Qs : this.found.names.get(ss) || ls
      }
    }
    var vs = fs(1377);
    const Us = new class {
      constructor(ss, Qs, fs) {
        this.scan = ss, this.replayId = Qs, this.playbackMark = fs, this.listeners = new vs.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ss, Qs) {
        var fs, Ts;
        const ws = ++this.opens;
        this.opening.add(ws), this.crop = null;
        const Ds = this.startScan(ss, ws);
        try {
          await Qs()
        } catch (vs) {
          var Ks;
          throw this.opening.delete(ws), null === (Ks = this.scanning.get(ws)) || void 0 === Ks || Ks.abort(), this.showSettled(), vs
        }
        this.opening.delete(ws);
        const ls = this.replayId(),
          Fs = this.playbackMark();
        null !== ls && ws > (null !== (fs = null === (Ts = this.settled) || void 0 === Ts ? void 0 : Ts.open) && void 0 !== fs ? fs : this.shownOpen) && (this.settled = {
          open: ws,
          replayId: ls,
          scan: Ds,
          openedMark: Fs
        }), this.showSettled()
      }
      noteCrop(ss, Qs, fs) {
        var Ts;
        const ws = (null === (Ts = this.shown) || void 0 === Ts ? void 0 : Ts.replayId) === ss ? this.shown : null;
        this.crop = ws && {
          fromId: ss,
          scan: ws.scan,
          crops: [...ws.crops, {
            start: Qs,
            end: fs
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ss) {
        const {
          crop: Qs
        } = this;
        null !== Qs && null !== ss && ss !== Qs.fromId && (this.crop = null, this.show(ss, Qs.scan, Qs.crops, null))
      }
      momentsFor(ss) {
        return null !== this.shown && this.shown.replayId === ss ? this.shown.moments : null
      }
      scopeFor(ss) {
        return null !== this.shown && this.shown.replayId === ss ? this.shown.scan.scope : null
      }
      openedMarkFor(ss) {
        return null !== this.shown && this.shown.replayId === ss ? this.shown.openedMark : null
      }
      chooseScope(ss, Qs) {
        var fs;
        (null === (fs = this.shown) || void 0 === fs ? void 0 : fs.replayId) === ss && (this.shown.scan.scope = Qs, this.changed())
      }
      subscribe(ss) {
        return this.listeners.add(ss)
      }
      startScan(ss, Qs) {
        const fs = {
            found: null,
            scope: null
          },
          Ts = new AbortController;
        return this.scanning.set(Qs, Ts), this.scan(ss, Ts.signal).then((ss => {
          var Qs;
          fs.found = ss, (null === (Qs = this.shown) || void 0 === Qs ? void 0 : Qs.scan) === fs && this.show(this.shown.replayId, fs, this.shown.crops, this.shown.openedMark)
        }), (ss => {
          console.error(ss)
        })).finally((() => {
          this.scanning.delete(Qs)
        })), fs
      }
      showSettled() {
        const {
          settled: ss
        } = this;
        if (null !== ss && ![...this.opening].some((Qs => Qs > ss.open)) && (this.settled = null, this.replayId() === ss.replayId)) {
          for (const [Qs, fs] of this.scanning) Qs < ss.open && fs.abort();
          this.shownOpen = ss.open, this.show(ss.replayId, ss.scan, [], ss.openedMark)
        }
      }
      show(ss, Qs, fs, Ts) {
        const ws = Qs.found && fs.reduce(((ss, Qs) => function(ss, Qs, fs) {
          const Ts = ss.moments.filter((ss => ss.kH >= Qs && ss.kH <= fs)).map((ss => ({
            ...ss,
            kH: ss.kH - Qs
          })));
          return {
            ...ss,
            moments: Ts
          }
        }(ss, Qs.start, Qs.end)), Qs.found);
        this.shown = {
          replayId: ss,
          scan: Qs,
          crops: fs,
          moments: ws,
          openedMark: Ts
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ss => {
          ss()
        }))
      }
    }((async function(ss, Qs) {
      var Ts;
      if (ss.byteLength > (null !== (Ts = (0, Ds.e)().maxBytes) && void 0 !== Ts ? Ts : 1 / 0)) return null;
      const ws = ss.slice(),
        Ks = await fs.e(242).then((() => fs(43405)));
      if (Qs.aborted) return null;
      const ls = new Ks.default;
      return new Promise(((ss, fs) => {
        Qs.addEventListener("abort", (() => {
          ls.terminate(), ss(null)
        })), ls.onmessage = Qs => {
          ls.terminate(), ss(Qs.data)
        }, ls.onerror = ss => {
          ls.terminate(), fs(new Error(`Reading the replay's moments failed: ${ss.message}`))
        }, ls.postMessage(ws, [ws.buffer])
      }))
    }), (() => {
      var ss, Qs;
      return null !== (ss = null === (Qs = ws.gameBridge.latest("replay")) || void 0 === Qs ? void 0 : Qs.id) && void 0 !== ss ? ss : null
    }), (() => {
      var ss, Qs;
      return null !== (ss = null === (Qs = ws.gameBridge.latest("replayEdits")) || void 0 === Qs ? void 0 : Qs.playbackMark) && void 0 !== ss ? ss : null
    }));

    function Hs(ss, Qs) {
      return Us.open(ss, (() => (0, Ds.e)().open(ss, Qs)))
    }

    function as(ss, Qs, fs) {
      Us.noteCrop(ss, Qs, fs)
    }

    function Bs(ss) {
      const [, Qs] = (0, Ts.useReducer)((ss => ss + 1), 0);
      (0, Ts.useEffect)((() => (Qs(), Us.subscribe(Qs))), []), (0, Ts.useEffect)((() => {
        Us.noteReplayId(ss)
      }), [ss]);
      const fs = Us.momentsFor(ss),
        ws = Us.openedMarkFor(ss),
        Ds = Us.scopeFor(ss),
        Ks = null === fs || null === fs.me ? "all" : null !== Ds && void 0 !== Ds ? Ds : fs.ownRecording ? "me" : "all",
        vs = (0, Ts.useMemo)((() => null === fs ? [] : function(ss, Qs) {
          const fs = new Fs(ss, null === ss.me ? "all" : Qs);
          return ss.moments.filter((ss => fs.shows(ss))).map((ss => fs.marker(ss)))
        }(fs, Ks)), [fs, Ks]),
        Hs = (0, Ts.useCallback)((Qs => {
          null !== ss && Us.chooseScope(ss, Qs)
        }), [ss]);
      return (0, Ts.useMemo)((() => {
        if (null === fs || 0 === fs.moments.length) return null;
        const ss = null === fs.me ? null : fs.ownRecording ? "Me" : fs.names.get(fs.me) || ls,
          Qs = fs.ownRecording ? null : ws;
        return {
          markers: vs,
          followed: ss,
          scope: Ks,
          onScopeChange: Hs,
          gameMark: Qs
        }
      }), [fs, vs, Hs, ws, Ks])
    }
  },
  35821: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Os,
      e: () => As,
      g: () => Ms
    });
    var Ts = fs(2147),
      ws = fs(2169),
      Ds = fs(10352),
      Ks = fs(10361),
      ls = fs(5218),
      Fs = fs(35827),
      vs = fs(35838),
      Us = fs(35840),
      Hs = fs(1794);
    let as = !1;
    const Bs = new Set;

    function Os(ss) {
      return Bs.has(ss)
    }
    async function As(ss) {
      await ns(await (0, Ds.e)(ss))
    }
    async function Ms(ss) {
      if (!as && ys(ss)) {
        as = !0;
        try {
          if (!await (0, vs.e)() || !ys(ss)) return;
          const fs = await (0, Ds.e)(ss).catch((Qs => {
            var fs;
            Qs instanceof Error && Qs.message === Ks.b.matchNotKept.text && (Bs.add(ss), (null === (fs = ws.b.values.matchReplay) || void 0 === fs ? void 0 : fs.key) === ss && ws.b.apply({
              matchReplay: null
            }));
            throw Qs
          }));
          if (!ys(ss)) return;
          (0, Hs.c)();
          const {
            pathname: Ts,
            search: ls
          } = window.location;
          Ts.startsWith("/play/") && (0, Us.f)(Ts + ls);
          try {
            await ns(fs)
          } catch (Qs) {
            throw es() && (0, Us.f)("/"), Qs
          }
        } finally {
          as = !1
        }
      }
    }

    function ys(ss) {
      var Qs;
      return (null === (Qs = ws.b.values.matchReplay) || void 0 === Qs ? void 0 : Qs.key) === ss && es() && !(0, ls.g)()
    }

    function es() {
      const {
        websocketUrl: ss,
        replay: Qs
      } = Ts.gameBridge.latest("connectedGame");
      return null !== ss && !Qs
    }
    async function ns(ss) {
      (0, ls.k)(!0), await (0, Fs.f)(ss.bytes, ss.source), Ts.gameBridge.send("setReplayPlaying", !0)
    }
  },
  35817: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1357);
    const Ks = 21,
      ls = 2 * Math.PI * Ks;

    function Fs(ss) {
      let {
        tier: Qs,
        state: fs,
        progress: Ts,
        size: Fs = "large"
      } = ss;
      const vs = ws()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Fs,
        SeasonPassTierNodeLarge: "large" === Fs,
        SeasonPassTierNodeReached: "reached" === fs,
        SeasonPassTierNodeEarning: "earning" === fs
      });
      if ("earning" !== fs || "large" === Fs) return (0, Ds.jsx)("span", {
        className: vs,
        children: (0, Ds.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Qs
        })
      });
      const Us = Math.max(0, Math.min(1, Ts));
      return (0, Ds.jsxs)("span", {
        className: vs,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Us),
        children: [(0, Ds.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Ds.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Ds.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Ks
          }), (0, Ds.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Ks,
            strokeDasharray: `${Us*ls} ${ls}`,
            transform: "rotate(-90 28 28)"
          }), (0, Ds.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Ds.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Qs
        })]
      })
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  35856: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Fs,
      i: () => vs,
      m: () => Us,
      n: () => Os
    });
    var Ts = fs(53),
      ws = fs(4531),
      Ds = fs(3648),
      Ks = fs(28);
    const ls = 8,
      Fs = "InGameHeaderContainer",
      vs = "TopRightElements";

    function Us(ss) {
      const [Qs] = (0, ws.c)(), [fs, Ds] = (0, Ts.useState)(!1);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Qs = document.querySelector(`.${Fs}`),
          fs = document.querySelector(`.${vs}`),
          Ts = () => {
            const Ts = ss.getBoundingClientRect(),
              ws = Qs ? Qs.getBoundingClientRect().right : 0,
              Ks = fs ? fs.getBoundingClientRect().left : window.innerWidth,
              Fs = Ts.left < ws + ls,
              vs = Ts.right > Ks - ls;
            Ds(Fs || vs)
          };
        Ts();
        const ws = new ResizeObserver(Ts);
        return ws.observe(ss), Qs && ws.observe(Qs), fs && ws.observe(fs), () => {
          ws.disconnect()
        }
      }), [ss, Qs]), fs
    }
    const Hs = `.InGameUi .${Fs}`,
      as = [Hs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Bs = 1e3;

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [ws, Fs] = (0, Ts.useState)(null);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Ts = new ResizeObserver((() => {
          vs()
        }));
        Ts.observe(ss), Qs && Qs !== ss && Ts.observe(Qs);
        let ws = [];

        function vs() {
          var Ds, Ks, vs;
          const Us = ss.getBoundingClientRect(),
            Bs = function() {
              const ss = as.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Qs of ss) ws.includes(Qs) || Ts.observe(Qs);
              for (const Qs of ws) ss.includes(Qs) || Ts.unobserve(Qs);
              return ws = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Qs = ss.getBoundingClientRect();
              return Qs.width > 0 && Qs.height > 0 && Us.left < Qs.right + ls && Us.right > Qs.left - ls
            }));
          if (0 === Os.length && !fs) return void Fs(null);
          const As = Bs.find((ss => ss.matches(Hs))),
            Ms = Math.max(null !== (Ds = null === As || void 0 === As ? void 0 : As.getBoundingClientRect().bottom) && void 0 !== Ds ? Ds : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ys = null !== (Ks = null === Qs || void 0 === Qs || null === (vs = Qs.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== Ks ? Ks : 0;
          Fs(Math.ceil(Ms + ls / 2) - Math.round(ys))
        }
        const Us = setInterval(vs, Bs);
        vs(), window.addEventListener("resize", vs);
        const Os = (0, Ks.m)(Ds.f, vs);
        return () => {
          Ts.disconnect(), clearInterval(Us), window.removeEventListener("resize", vs), Os()
        }
      }), [ss, Qs, fs]), ws
    }
  },
  7740: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = fs(53),
      ws = fs(34);

    function Ds(ss, Qs) {
      var fs;
      const [Ds, Ks] = (0, Ts.useState)(null !== (fs = ws.k.getItem(ss)) && void 0 !== fs ? fs : Qs);
      return [Ds, Qs => {
        ws.k.setItem(ss, Qs), Ks(Qs)
      }]
    }
  },
  35625: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      f: () => Ts
    });
    const Ts = "image/jpeg",
      ws = "jpg"
  },
  35632: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      c: () => vs,
      e: () => Us
    });
    var Ts = fs(1854),
      ws = fs(4663),
      Ds = fs(101),
      Ks = fs(1932),
      ls = fs(35625);

    function Fs() {
      return !(0, Ds.isMobileApp)() || Ts.e.supports("photos")
    }
    async function vs(ss) {
      var Qs, fs;
      if ((0, Ds.isMobileApp)()) {
        const {
          saved: Qs
        } = await Ts.e.request("photos.save", {
          data: await (0, ws.f)(ss),
          mimeType: ls.f
        });
        return Qs ? "saved" : "denied"
      }
      return (0, Ds.isIOS)() && null !== (Qs = (fs = navigator).canShare) && void 0 !== Qs && Qs.call(fs, {
        files: [ss]
      }) ? Us(ss) : ((0, Ks.c)(ss, ss.name), "saved")
    }
    async function Us(ss) {
      try {
        return await navigator.share({
          files: [ss]
        }), "shared"
      } catch (Qs) {
        if (Qs instanceof DOMException && "AbortError" === Qs.name) return "wQ";
        if (Qs instanceof DOMException && "NotAllowedError" === Qs.name) return "needsTap";
        throw Qs
      }
    }
  },
  35613: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Os,
      c: () => As,
      f: () => Ms,
      h: () => ys
    });
    var Ts = fs(20),
      ws = fs(35590),
      Ds = fs(1794),
      Ks = fs(35618);
    const ls = 64,
      Fs = 8;
    async function vs(ss) {
      try {
        const Qs = await createImageBitmap(ss, {
          resizeWidth: ls,
          resizeHeight: ls,
          resizeQuality: "high"
        });
        try {
          const ss = document.createElement("canvas");
          ss.width = ls, ss.height = ls;
          const fs = ss.getContext("2d", {
            willReadFrequently: !0
          });
          return fs.drawImage(Qs, 0, 0, ls, ls),
            function(ss) {
              for (let Qs = 0; Qs < ss.length; Qs += 4)
                if (ss[Qs] > Fs || ss[Qs + 1] > Fs || ss[Qs + 2] > Fs) return !1;
              return !0
            }(fs.getImageData(0, 0, ls, ls).data)
        } finally {
          Qs.close()
        }
      } catch (Qs) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Qs), !1
      }
    }
    var Us = fs(35625);
    const Hs = 8294400,
      as = .92,
      Bs = 3;
    class Os extends Error {
      constructor(ss) {
        super(`The photo came out blank ${ss} times`), this.name = "BlankPhotoError"
      }
    }

    function As() {
      (0, Ds.c)(), Ts.d.set({
        screenshotMode: !0
      })
    }

    function Ms() {
      Ts.d.set({
        screenshotMode: !1
      })
    }
    async function ys() {
      const ss = performance.now(),
        Qs = await async function(ss, Qs) {
          let fs = 0;
          for (; fs < Bs;) {
            let ws;
            try {
              ws = await ss()
            } catch (Ts) {
              if (0 === fs) throw Ts;
              return {
                outcome: "failed",
                error: Ts,
                blanks: fs
              }
            }
            if (!await Qs(ws)) return {
              outcome: "saved",
              blob: ws,
              blanks: fs
            };
            fs++
          }
          return {
            outcome: "refused",
            blanks: fs
          }
        }((async () => {
          const {
            width: ss,
            height: Qs,
            scale: fs
          } = function(ss, Qs, fs) {
            const Ts = Math.max(1, ss),
              ws = Math.max(1, Qs),
              Ds = Math.min(Math.max(1, fs), Math.sqrt(Hs / (Ts * ws)));
            return {
              width: Math.round(Ts * Ds),
              height: Math.round(ws * Ds),
              scale: Ds
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await ws.devTools.capturePhoto(ss, Qs, {
            scale: fs,
            type: Us.f,
            quality: as
          })).blob
        }), vs);
      if (Qs.blanks > 0) {
        const Ts = (0, Ks.c)();
        fs.e(315).then((() => fs(43288))).then((fs => {
          let {
            reportBlankPhoto: ws
          } = fs;
          ws(Qs.blanks, Qs.outcome, ss, Ts)
        })).catch((ss => {
          console.warn("Screenshot mode: couldn't report a blank photo", ss)
        }))
      }
      switch (Qs.outcome) {
        case "saved":
          return new File([Qs.blob], function(ss) {
            const Qs = ss => String(ss).padStart(2, "0"),
              fs = `${ss.getFullYear()}${Qs(ss.getMonth()+1)}${Qs(ss.getDate())}`,
              Ts = `${Qs(ss.getHours())}${Qs(ss.getMinutes())}${Qs(ss.getSeconds())}`;
            return `bloxd-${fs}-${Ts}.${Us.b}`
          }(new Date), {
            type: Us.f
          });
        case "refused":
          throw new Os(Qs.blanks);
        case "failed":
          throw Qs.error
      }
    }
  },
  10352: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => As,
      f: () => Os,
      h: () => Bs,
      l: () => as
    });
    const Ts = {
      reason: "matchNotKept"
    };
    const ws = "replays/m/",
      Ds = "A-Za-z0-9_",
      Ks = new RegExp(`^${ws.replace(/\//g,"\\/")}\\d{8}\\/[${Ds}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var ls = fs(155),
      Fs = fs(1653),
      vs = fs(106),
      Us = fs(1192),
      Hs = fs(10361);

    function as() {
      const ss = vs.currentUrl.getSearchParam(vs.MATCH_REPLAY_PARAM);
      return null === ss ? null : (vs.currentUrl.removeSearchParam(vs.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && Ks.test(ss)
      }(ss) ? ss : null)
    }

    function Bs() {
      return vs.currentUrl.getSearchParam(vs.MATCH_REPLAY_PARAM)
    }

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs();
      if (null === Qs) return ss;
      const fs = new URL(ss, window.location.origin);
      return fs.searchParams.set(vs.MATCH_REPLAY_PARAM, Qs), fs.pathname + fs.search + fs.hash
    }
    async function As(ss) {
      (0, Hs.e)(Hs.b.matchDownloading);
      try {
        return {
          bytes: await Fs.c.getMatchReplay(await Us.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (fs) {
        const ss = fs instanceof ls.d && 435 === fs.httpCode && ("object" === typeof(Qs = fs.responseBody) && null !== Qs && Qs.reason === Ts.reason) ? Hs.b.matchNotKept : Hs.b.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: fs
        })
      } finally {
        (0, Hs.c)(Hs.b.matchDownloading)
      }
      var Qs
    }
  },
  35594: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    const Ts = new Set(["chunkBorders"])
  },
  35590: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      ALL_DEV_TOOLS: () => Ks,
      coreDevTools: () => vs,
      devTools: () => Fs
    });
    var Ts = fs(676),
      ws = fs(1380),
      Ds = fs(35594);
    const Ks = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function ls() {
      const {
        noaDevTools: ss
      } = await fs.e(277).then((() => fs(43281)));
      return ss
    }
    const Fs = new class {
        constructor() {
          this.loadHost = ls, this.tools = Ks
        }
        setHost(ss) {
          this.tools = null === ss ? Ks : ss.tools, this.loadHost = null === ss ? ls : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, Qs) {
          const fs = await this.loadHost();
          await fs.downloadScene(ss, Qs)
        }
        async setAmbientLightIntensity(ss) {
          const Qs = await this.loadHost();
          await Qs.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, Qs, fs) {
          return (await this.loadHost()).capturePhoto(ss, Qs, fs)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      vs = {
        tools: Ds.d,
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
    Ts.G && Fs.setHost(vs), (0, ws.P)((() => {
      Fs.setHost(vs)
    }))
  },
  35797: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      h: () => ws,
      i: () => Hs
    });
    var Ts = fs(1721);

    function ws(ss) {
      var Qs;
      return {
        ...ls.store,
        yaw: ls.store.yaw + (null !== (Qs = Ts.e[ss].previewYaw) && void 0 !== Qs ? Qs : 0)
      }
    }
    const Ds = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ks = {
        ...Ds,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ls = {
        player: Ds,
        store: Ks,
        showcase: {
          ...Ks,
          target: [0, 1.9, 0]
        }
      };

    function Fs(ss, Qs) {
      ss instanceof Promise ? ss.then(Qs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Qs(ss)
    }
    class vs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Qs;
        this.view = ss, null === (Qs = this.opened) || void 0 === Qs || Qs.show(ss)
      }
      resize(ss, Qs) {
        var fs;
        this.size = {
          width: ss,
          height: Qs
        }, null === (fs = this.opened) || void 0 === fs || fs.resize(ss, Qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class Us {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Qs) {
        var fs;
        null === (fs = this.opened) || void 0 === fs || fs.setCosmetic(ss, Qs)
      }
      setNametag(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setNametag(ss)
      }
      playEmote(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.playEmote(ss)
      }
      setOrbit(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Qs;
        await this.ready, await (null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        this.size = fs, null === (ss = this.opened) || void 0 === ss || ss.resize(...fs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Hs = new class {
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
        return new vs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new vs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new vs(this.current().openMobLineup(ss))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Qs) {
        return new Us(this.current().openCharacter(ss, Qs))
      }
    }
  },
  35793: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.e,
      e: () => Ts.h,
      f: () => Ts.i
    });
    var Ts = fs(35797);
    class ws {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Ds {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new ws((() => Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(296), fs.e(114), fs.e(297), fs.e(90), fs.e(87), fs.e(294), fs.e(88), fs.e(89), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(316), fs.e(268), fs.e(285), fs.e(299), fs.e(302), fs.e(92), fs.e(261), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(91), fs.e(181)]).then((() => fs(43307))))), this.characterScene = new ws((() => Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(296), fs.e(114), fs.e(297), fs.e(90), fs.e(87), fs.e(294), fs.e(88), fs.e(89), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(316), fs.e(173), fs.e(268), fs.e(285), fs.e(299), fs.e(302), fs.e(92), fs.e(227), fs.e(261), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(91), fs.e(286), fs.e(180)]).then((() => fs(43391)))))
      }
      openMob(ss) {
        return this.mobScene.run((Qs => Qs.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Qs => Qs.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Qs => Qs.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Qs) {
        return this.characterScene.run((fs => fs.openCharacterPreview(ss, Qs)))
      }
    }
    Ts.i.setDefaultHost((() => new Ds))
  },
  7827: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      e: () => Ds
    });
    var Ts = fs(34);
    const ws = "shaderPack";
    async function Ds() {
      var ss;
      let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ss = await Ts.g.getItem(ws, Qs)) && void 0 !== ss ? ss : null
    }
  },
  35840: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      e: () => Ds,
      f: () => ws
    });
    let Ts = "/";

    function ws(ss) {
      Ts = ss
    }

    function Ds() {
      return Ts
    }
    let Ks = !1;
    async function ls(ss, Qs) {
      if (!Ks) {
        Ks = !0;
        try {
          const [{
            reloadBloxd: Ts
          }, {
            NotificationProvider: ws
          }] = await Promise.all([Promise.resolve().then((() => fs(1921))), Promise.resolve().then((() => fs(1521)))]);
          if (!ss || !0 === await ws.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Ts(Qs)
        } catch (Ts) {
          console.error("Leaving the replay failed", Ts)
        }
        Ks = !1
      }
    }
  },
  35618: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      g: () => ws
    });
    let Ts = null;

    function ws() {
      Ts = performance.now()
    }

    function Ds() {
      return Ts
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);