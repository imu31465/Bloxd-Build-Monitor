export const id = 160;
export const ids = [160, 240, 241];
export const modules = {
  36807: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(445),
      Vb = Qb(36812);

    function Hb(bb, Lb, Qb) {
      const Hb = Object.entries(Lb).sort(((bb, Lb) => Lb[1] - bb[1])),
        Sb = (0, Yb.Ab)(bb);
      Sb.push(bb ? "\n\n" : "\n");
      for (const [Vb, Gb] of Hb) {
        var rb, fb, mb;
        const bb = null !== (rb = null === Qb || void 0 === Qb || null === (fb = Qb[Vb]) || void 0 === fb ? void 0 : fb.icon) && void 0 !== rb ? rb : `${Vb} Enchantment`;
        Sb.push({
          icon: bb,
          style: {
            fontSize: "1.5rem"
          }
        }), Sb.push({
          str: `${Vb} ${null!==(mb=(0,Yb.R)(Gb))&&void 0!==mb?mb:Gb}\n`
        })
      }
      Sb.push({
        str: "\n"
      });
      for (const [Yb, Gb] of Hb) {
        var Ab, Fb, wb, Xb;
        const bb = null !== (Ab = null === Qb || void 0 === Qb || null === (Fb = Qb[Yb]) || void 0 === Fb ? void 0 : Fb.icon) && void 0 !== Ab ? Ab : `${Yb} Enchantment`,
          Lb = null !== (wb = null === Qb || void 0 === Qb || null === (Xb = Qb[Yb]) || void 0 === Xb ? void 0 : Xb.description) && void 0 !== wb ? wb : (0, Vb.j)(Yb);
        Sb.push({
          icon: bb,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Sb.push({
          str: Lb,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Sb.push({
          str: "\n"
        })
      }
      return Sb
    }
  },
  36817: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Fb,
      b: () => mb,
      e: () => ab,
      i: () => kb,
      l: () => fb,
      m: () => ib,
      q: () => Ab,
      t: () => wb,
      w: () => Tb
    });
    var Yb = Qb(430),
      Vb = Qb(745),
      Hb = Qb(445),
      Sb = Qb(3517),
      rb = Qb(36807);

    function fb(bb, Lb) {
      var Qb;
      let {
        player: Yb,
        chestOrCreative: Vb
      } = bb;
      var Hb;
      return Lb < Yb.length ? null !== (Hb = Yb[Lb]) && void 0 !== Hb ? Hb : null : null !== (Qb = Vb[Lb - Yb.length]) && void 0 !== Qb ? Qb : null
    }

    function mb(bb) {
      var Lb;
      return null !== (Lb = bb.amount) && void 0 !== Lb ? Lb : 0
    }

    function Ab(bb) {
      return 0 === bb.button || void 0 === bb.button
    }

    function Fb(bb) {
      return !!bb.shiftKey
    }

    function wb(bb) {
      return "touches" in bb || "touch" === bb.pointerType || "pen" === bb.pointerType
    }
    const Xb = new Set,
      Gb = 50;

    function Tb(bb, Lb) {
      var Qb;
      const Yb = null === (Qb = bb[Lb]) || void 0 === Qb ? void 0 : Qb.displayName;
      return (0, Vb.I)(Yb) ? "string" !== typeof Lb ? "" : (!Xb.has(Lb) && Xb.size < Gb && (Xb.add(Lb), console.warn(`No item called "${Lb}", so its hover shows the name as given`)), Lb) : Yb
    }

    function kb(bb, Lb, Qb) {
      var fb, mb, Ab, Fb, wb, Xb, Gb, kb, ib, ab, lb, Nb, sb, xb;
      const zb = bb.attributes,
        Pb = null !== (fb = null === (mb = Lb[bb.name]) || void 0 === mb ? void 0 : mb.rootName) && void 0 !== fb ? fb : bb.name,
        gb = null !== (Ab = null !== (Fb = zb.customDisplayName) && void 0 !== Fb ? Fb : null === (wb = Lb[bb.name]) || void 0 === wb ? void 0 : wb.displayName) && void 0 !== Ab ? Ab : Tb(Lb, Pb);
      let Jb = gb;
      const eb = null === (Xb = zb.customAttributes) || void 0 === Xb ? void 0 : Xb.enchantmentTier;
      eb && (Jb = (0, Hb.Ab)(gb, {
        colour: Hb.tb[eb]
      }));
      const Kb = null !== (Gb = null !== (kb = null !== (ib = function(bb, Lb) {
        var Qb;
        if (void 0 === bb || null !== (Qb = Lb.customAttributes) && void 0 !== Qb && Qb.author) return bb;
        const Vb = (0, Yb.lc)(bb);
        return Vb.every((bb => "string" === typeof bb)) ? bb : Vb.map((bb => "string" === typeof bb ? bb : {
          icon: bb.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(zb.customDescription, zb)) && void 0 !== ib ? ib : null === (ab = Lb[bb.name]) || void 0 === ab ? void 0 : ab.description) && void 0 !== kb ? kb : null === (lb = Lb[Pb]) || void 0 === lb ? void 0 : lb.description) && void 0 !== Gb ? Gb : "";
      let pb = Kb;
      if (null !== (Nb = zb.customAttributes) && void 0 !== Nb && Nb.enchantments) pb = (0, rb.c)(Kb, zb.customAttributes.enchantments, zb.customAttributes.enchantmentData);
      else if (Qb[Pb]) pb = (0, Hb.Ab)(Kb), pb.push({
        str: "\n"
      }), pb.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (sb = zb.customAttributes) && void 0 !== sb && sb.mobSettings) {
        var Mb, ob;
        const bb = zb.customAttributes.mobSettings;
        var jb, Ib;
        if (pb = [], (0, Vb.I)(zb.customAttributes.health) || (pb.push({
            str: "\n"
          }), pb.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), pb.push({
            str: " "
          }), pb.push({
            str: zb.customAttributes.health.toString()
          }), (0, Vb.I)(bb.maxHealth) || (pb.push({
            str: "/"
          }), pb.push({
            str: bb.maxHealth.toString()
          }))), !(0, Vb.I)(bb.attackDamage) && bb.attackDamage > 0 && (pb.push({
            str: "\n"
          }), pb.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), pb.push({
            str: " "
          }), pb.push({
            str: bb.attackDamage.toString()
          })), !(0, Vb.I)(bb.secondaryAttackDamage) && bb.secondaryAttackDamage > 0 && (pb.push({
            str: "\n"
          }), pb.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), pb.push({
            str: " "
          }), pb.push({
            str: bb.secondaryAttackDamage.toString()
          })), (0, Vb.I)(bb.baseRunningSpeed) || (pb.push({
            str: "\n"
          }), pb.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), pb.push({
            str: " "
          }), pb.push({
            str: bb.baseRunningSpeed.toFixed(2)
          })), "Saddled" === bb.metaInfo) pb.push({
          str: "\n"
        }), pb.push({
          str: {
            translationKey: "general:has"
          }
        }), pb.push({
          str: " "
        }), pb.push({
          icon: null !== (jb = null === (Ib = bb.tameInfo) || void 0 === Ib ? void 0 : Ib.saddleItemName) && void 0 !== jb ? jb : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (pb.push({
            str: "\n"
          }), pb.push({
            str: "\n"
          }), bb.petInfo && null !== (Mb = bb.tameInfo) && void 0 !== Mb && Mb.supportsFriendship) {
          const Lb = Sb.d.getIconsFromFriendshipPoints(bb.petInfo.friendshipPoints);
          for (const bb of Lb) pb.push({
            icon: bb,
            style: {
              fontSize: "1.5em"
            }
          });
          pb.push({
            str: "\n"
          });
          const Qb = Sb.d.getMobHungerLevel(bb.petInfo.lastFedAt);
          for (const bb of Sb.d.hungerLevelIcons[Qb]) pb.push({
            icon: bb,
            style: {
              fontSize: "1.5em"
            }
          });
          pb.push({
            str: " "
          }), pb.push({
            str: Sb.d.hungerLevelTranslations[Qb],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (bb.tameInfo && null !== (ob = bb.tameInfo) && void 0 !== ob && ob.supportsFriendship) {
          var Eb, Ob;
          let Lb = null !== (Eb = bb.tameInfo.likedFoods) && void 0 !== Eb ? Eb : [];
          pb.push({
            str: "\n"
          }), pb.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Sb.d.feedTextColours[Sb.d.MobFoodType.Superliked]
            }
          }), pb.push({
            str: " "
          }), null !== (Ob = bb.petInfo) && void 0 !== Ob && Ob.superlikedFoodKnown ? (pb.push({
            icon: bb.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Lb = Lb.filter((Lb => Lb !== bb.petInfo.superlikedFood))) : pb.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), pb.push({
            str: "\n"
          }), pb.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Sb.d.feedTextColours[Sb.d.MobFoodType.Liked]
            }
          }), pb.push({
            str: " "
          });
          for (const bb of Lb) pb.push({
            icon: bb,
            style: {
              fontSize: "1.5em"
            }
          });
          pb.push({
            str: "\n"
          }), pb.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Sb.d.feedTextColours[Sb.d.MobFoodType.Neutral]
            }
          }), pb.push({
            str: " "
          });
          for (const Qb of null !== (Bb = bb.tameInfo.neutralFoods) && void 0 !== Bb ? Bb : []) {
            var Bb;
            pb.push({
              icon: Qb,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          pb.push({
            str: "\n"
          }), pb.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Sb.d.feedTextColours[Sb.d.MobFoodType.Disliked]
            }
          }), pb.push({
            str: " "
          });
          for (const Qb of null !== (hb = bb.tameInfo.dislikedFoods) && void 0 !== hb ? hb : []) {
            var hb;
            pb.push({
              icon: Qb,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        pb.length > 0 ? (pb.shift(), pb.unshift(...(0, Hb.Ab)(Kb))) : pb = (0, Hb.Ab)(Kb)
      }
      return {
        name: Jb,
        desc: pb,
        fontStyle: null !== (xb = zb.customAttributes) && void 0 !== xb && xb.author ? "italic" : "normal"
      }
    }

    function ib(bb, Lb, Qb, Yb) {
      const Vb = fb(bb, Qb),
        Hb = fb(bb, Yb);
      if (!Vb) return !1;
      const Sb = Lb[Vb.name].armourReduction,
        rb = Lb[Hb.name].armourReduction;
      if (rb === Sb) {
        var mb, Ab, Fb, wb;
        const bb = null !== (mb = null === (Ab = Vb.attributes.customAttributes) || void 0 === Ab ? void 0 : Ab.enchantmentTier) && void 0 !== mb ? mb : "Tier 0",
          Lb = null !== (Fb = null === (wb = Hb.attributes.customAttributes) || void 0 === wb ? void 0 : wb.enchantmentTier) && void 0 !== Fb ? Fb : "Tier 0";
        return parseInt(bb.replace("Tier ", "")) >= parseInt(Lb.replace("Tier ", ""))
      }
      return Sb > rb
    }

    function ab(bb) {
      let Lb;
      if ("number" === typeof bb) {
        const Qb = document.querySelector(`[data-inven-idx="${bb}"]`);
        if (!Qb) return null;
        Lb = Qb.getBoundingClientRect()
      } else Lb = bb.getBoundingClientRect();
      return {
        x: Lb.left + Lb.width / 2,
        y: Lb.top + Lb.height / 2
      }
    }
  },
  36664: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      e: () => Xb,
      h: () => Gb
    });
    var Yb = Qb(73),
      Vb = Qb(36673),
      Hb = Qb(1664),
      Sb = Qb(6106),
      rb = Qb(3764),
      fb = Qb(111),
      mb = Qb(2476),
      Ab = Qb(1821),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        show: Lb,
        onClose: Qb
      } = bb;
      const {
        requestedGameNameWithVariation: Yb,
        lobbyName: Vb,
        shownLobbyName: Hb
      } = (0, mb.g)("connectedGame"), wb = (0, rb.c)(Yb, Vb, !1);
      return fb.featureFlags.canUseInviteLinks && (0, Fb.jsx)(Sb.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Lb,
        close: Qb,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Fb.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Fb.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Fb.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Fb.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === wb ? (0, Fb.jsx)(Ab.c, {}) : wb, (0, Fb.jsx)("br", {}), "Lobby Name: ", Hb, (0, Fb.jsx)("br", {}), (0, Fb.jsx)("br", {}), (0, Fb.jsx)("br", {}), (0, Fb.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Fb.jsx)(Xb, {})]
        })
      })
    }

    function Xb() {
      var bb;
      const Lb = null !== (bb = Gb(fb.featureFlags.canUseInviteLinks)) && void 0 !== bb ? bb : "Loading Link...";
      return fb.featureFlags.canUseInviteLinks && (0, Fb.jsx)(Vb.c, {
        text: Lb
      })
    }

    function Gb(bb) {
      const [Lb, Qb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (!bb) return;
        let Lb = !0;
        return (0, Hb.E)().then((bb => {
          Lb && Qb(bb)
        })).catch((bb => {
          console.error("Failed to get invite link:", bb)
        })), () => {
          Lb = !1
        }
      }), [bb]), Lb
    }
  },
  36778: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(2476),
      rb = Qb(1569);

    function fb(bb) {
      const Lb = Math.floor(bb / 3600),
        Qb = Math.floor(bb % 3600 / 60),
        Yb = Math.floor(bb % 60),
        Vb = `${Qb.toString().padStart(2,"0")}:${Yb.toString().padStart(2,"0")}`;
      return Lb > 0 ? `${Lb}:${Vb}` : Vb
    }
    const mb = (0, Yb.memo)((function(bb) {
      let {
        className: Lb
      } = bb;
      const {
        recording: Qb,
        clipping: Yb,
        seconds: Vb
      } = (0, Sb.g)("replayRecorder");
      return Qb || Yb ? (0, rb.jsxs)("div", {
        className: Hb()("RecordingIndicator", {
          RecordingIndicatorClipping: !Qb
        }, Lb),
        "data-camera-keeper": "",
        children: [(0, rb.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, rb.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: Qb ? "REC" : "CLIP"
        }), Qb && (0, rb.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: fb(Vb)
        })]
      }) : null
    }))
  },
  36943: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1569);
    const Sb = 21,
      rb = 2 * Math.PI * Sb;

    function fb(bb) {
      let {
        tier: Lb,
        state: Qb,
        progress: Yb,
        size: fb = "large"
      } = bb;
      const mb = Vb()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === fb,
        SeasonPassTierNodeLarge: "large" === fb,
        SeasonPassTierNodeReached: "reached" === Qb,
        SeasonPassTierNodeEarning: "earning" === Qb
      });
      if ("earning" !== Qb || "large" === fb) return (0, Hb.jsx)("span", {
        className: mb,
        children: (0, Hb.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Lb
        })
      });
      const Ab = Math.max(0, Math.min(1, Yb));
      return (0, Hb.jsxs)("span", {
        className: mb,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Ab),
        children: [(0, Hb.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Hb.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Hb.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Sb
          }), (0, Hb.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Sb,
            strokeDasharray: `${Ab*rb} ${rb}`,
            transform: "rotate(-90 28 28)"
          }), (0, Hb.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Hb.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Lb
        })]
      })
    }
  },
  36673: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb
    });
    var Yb = Qb(5872),
      Vb = Qb(1477),
      Hb = Qb(4687),
      Sb = Qb(1811),
      rb = Qb(1569);

    function fb(bb) {
      let {
        text: Lb,
        shareLabel: Qb
      } = bb;
      const {
        t: fb
      } = (0, Vb.F)(), [mb, Ab] = (0, Hb.k)(), Fb = void 0 !== Qb && (0, Hb.c)();
      return (0, rb.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, rb.jsx)("div", {
          className: "CopyTextRowText",
          children: Lb
        }), (0, rb.jsx)(Sb.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            Fb ? (0, Hb.g)(Lb, {
              useShareSheet: !0,
              onOutcome: bb => {
                "copied" === bb && Ab()
              }
            }) : ((0, Yb.c)(Lb).catch((bb => {
              console.error("Failed to copy text:", bb)
            })), Ab())
          },
          disabled: mb,
          children: mb ? fb("general:copied") : Fb ? Qb : fb("general:copy")
        })]
      })
    }
  },
  36949: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(73);

    function Vb(bb, Lb) {
      (0, Yb.useLayoutEffect)((() => {
        let Lb, Qb;
        const Yb = requestAnimationFrame((() => {
          Qb = setTimeout((() => {
            Qb = void 0;
            const Yb = bb();
            Lb = "function" === typeof Yb ? Yb : void 0
          }), 0)
        }));
        return () => {
          var bb;
          cancelAnimationFrame(Yb), clearTimeout(Qb), null === (bb = Lb) || void 0 === bb || bb()
        }
      }), Lb)
    }
  },
  8595: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(40);

    function Hb(bb, Lb) {
      var Qb;
      const [Hb, Sb] = (0, Yb.useState)(null !== (Qb = Vb.j.getItem(bb)) && void 0 !== Qb ? Qb : Lb);
      return [Hb, Lb => {
        Vb.j.setItem(bb, Lb), Sb(Lb)
      }]
    }
  },
  36845: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      e: () => Fb
    });
    var Yb = Qb(10957),
      Vb = Qb(30),
      Hb = Qb(1804),
      Sb = Qb(36826),
      rb = Qb(36835);
    const fb = "bedwarsShopKey";
    let mb = null;

    function Ab(bb, Lb) {
      const Qb = (0, rb.t)(bb, (bb => (0, Sb.c)(Lb, bb, (0, Yb.d)(bb, null))));
      JSON.stringify(Qb) !== JSON.stringify(mb) && (mb = Qb, Vb.i.YF(fb, Qb, !0))
    }

    function Fb() {
      return (0, Hb.h)(fb, mb)
    }
  },
  36835: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      g: () => Hb,
      h: () => fb,
      i: () => Xb,
      l: () => mb,
      n: () => rb,
      r: () => Gb,
      t: () => kb,
      u: () => wb,
      v: () => Fb
    });
    var Yb = Qb(36843),
      Vb = Qb(36826);
    const Hb = {
        columns: 6,
        maxRows: 3
      },
      Sb = {
        columns: 4,
        maxRows: 4
      };

    function rb(bb) {
      return Object.keys(bb).some((Lb => !!bb[Lb].bedwars))
    }

    function fb(bb) {
      const Lb = [],
        Qb = [];
      for (const Yb of (0, Vb.j)(bb)) {
        const Vb = bb[Yb].bedwars;
        Vb ? Lb.push({
          categoryKey: Yb,
          tab: Vb.tab
        }) : Qb.push({
          categoryKey: Yb,
          tab: null
        })
      }
      return [...Lb, ...Qb]
    }

    function mb(bb) {
      return fb(bb).map((bb => {
        let {
          categoryKey: Lb
        } = bb;
        return Lb
      }))
    }

    function Ab(bb, Lb) {
      var Qb, Yb;
      return null !== (Qb = null === (Yb = fb(bb).find((bb => bb.tab === Lb))) || void 0 === Yb ? void 0 : Yb.categoryKey) && void 0 !== Qb ? Qb : null
    }

    function Fb(bb, Lb) {
      const Qb = bb.bedwars;
      return null !== Qb && void 0 !== Qb && Qb.lost ? "lost" : !1 === bb.canBuy || null !== Qb && void 0 !== Qb && Qb.tiers && Qb.tiers.owned >= Qb.tiers.total ? "done" : Lb ? "buy" : "short"
    }

    function wb(bb) {
      return (0, Vb.j)(bb).filter((Lb => {
        var Qb;
        return !(null !== (Qb = bb[Lb].bedwars) && void 0 !== Qb && Qb.board)
      }))
    }

    function Xb(bb) {
      const Lb = [];
      for (const Vb of Yb.h)
        for (const Yb in bb) {
          var Qb;
          (null === (Qb = bb[Yb].bedwars) || void 0 === Qb ? void 0 : Qb.board) === Vb && Lb.push({
            stat: Vb,
            itemKey: Yb
          })
        }
      return Lb
    }

    function Gb(bb, Lb) {
      let {
        columns: Qb
      } = Lb, Yb = 1;
      for (const {
          categoryKey: Vb,
          tab: Hb
        }
        of fb(bb)) {
        if (null === Hb) continue;
        const Lb = bb[Vb].items,
          Sb = Math.ceil(wb(Lb).length / Qb);
        Yb = Math.max(Yb, Xb(Lb).length > 0 ? Sb + 1 : Sb)
      }
      return Yb
    }

    function Tb(bb, Lb) {
      const Qb = Ab(bb, "quickBuy");
      return null !== Qb && Object.values(bb[Qb].items).some(Lb)
    }

    function kb(bb, Lb) {
      if (!rb(bb)) return null;
      const Qb = function(bb) {
        return null !== Ab(bb, "quickBuy") ? "quickBuy" : null !== Ab(bb, "upgrades") ? "upgrades" : null
      }(bb);
      return {
        opens: Qb && Ab(bb, Qb),
        goldDot: Tb(bb, Lb)
      }
    }
  },
  36691: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      d: () => Yb
    });
    const Yb = "image/jpeg",
      Vb = "jpg"
  },
  36700: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      e: () => mb,
      f: () => Ab
    });
    var Yb = Qb(2113),
      Vb = Qb(5281),
      Hb = Qb(111),
      Sb = Qb(2184),
      rb = Qb(36691);

    function fb() {
      return !(0, Hb.isMobileApp)() || Yb.appBridge.supports("photos")
    }
    async function mb(bb) {
      var Lb, Qb;
      if ((0, Hb.isMobileApp)()) {
        const {
          saved: Lb
        } = await Yb.appBridge.request("photos.save", {
          data: await (0, Vb.d)(bb),
          mimeType: rb.d
        });
        return Lb ? "saved" : "denied"
      }
      return (0, Hb.isIOS)() && null !== (Lb = (Qb = navigator).canShare) && void 0 !== Lb && Lb.call(Qb, {
        files: [bb]
      }) ? Ab(bb) : ((0, Sb.b)(bb, bb.name), "saved")
    }
    async function Ab(bb) {
      try {
        return await navigator.share({
          files: [bb]
        }), "shared"
      } catch (Lb) {
        if (Lb instanceof DOMException && "AbortError" === Lb.name) return "Hb";
        if (Lb instanceof DOMException && "NotAllowedError" === Lb.name) return "needsTap";
        throw Lb
      }
    }
  },
  36677: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Gb,
      d: () => Tb,
      h: () => kb,
      k: () => ib
    });
    var Yb = Qb(23),
      Vb = Qb(36647),
      Hb = Qb(2025),
      Sb = Qb(36682);
    const rb = 64,
      fb = 8;
    async function mb(bb) {
      try {
        const Lb = await createImageBitmap(bb, {
          resizeWidth: rb,
          resizeHeight: rb,
          resizeQuality: "high"
        });
        try {
          const bb = document.createElement("canvas");
          bb.width = rb, bb.height = rb;
          const Qb = bb.getContext("2d", {
            willReadFrequently: !0
          });
          return Qb.drawImage(Lb, 0, 0, rb, rb),
            function(bb) {
              for (let Lb = 0; Lb < bb.length; Lb += 4)
                if (bb[Lb] > fb || bb[Lb + 1] > fb || bb[Lb + 2] > fb) return !1;
              return !0
            }(Qb.getImageData(0, 0, rb, rb).data)
        } finally {
          Lb.close()
        }
      } catch (Lb) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Lb), !1
      }
    }
    var Ab = Qb(36691);
    const Fb = 8294400,
      wb = .92,
      Xb = 3;
    class Gb extends Error {
      constructor(bb) {
        super(`The photo came out blank ${bb} times`), this.name = "BlankPhotoError"
      }
    }

    function Tb() {
      (0, Hb.f)(), Yb.c.set({
        screenshotMode: !0
      })
    }

    function kb() {
      Yb.c.set({
        screenshotMode: !1
      })
    }
    async function ib() {
      const bb = performance.now(),
        Lb = await async function(bb, Lb) {
          let Qb = 0;
          for (; Qb < Xb;) {
            let Vb;
            try {
              Vb = await bb()
            } catch (Yb) {
              if (0 === Qb) throw Yb;
              return {
                outcome: "failed",
                error: Yb,
                blanks: Qb
              }
            }
            if (!await Lb(Vb)) return {
              outcome: "saved",
              blob: Vb,
              blanks: Qb
            };
            Qb++
          }
          return {
            outcome: "refused",
            blanks: Qb
          }
        }((async () => {
          const {
            width: bb,
            height: Lb,
            scale: Qb
          } = function(bb, Lb, Qb) {
            const Yb = Math.max(1, bb),
              Vb = Math.max(1, Lb),
              Hb = Math.min(Math.max(1, Qb), Math.sqrt(Fb / (Yb * Vb)));
            return {
              width: Math.round(Yb * Hb),
              height: Math.round(Vb * Hb),
              scale: Hb
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Vb.devTools.capturePhoto(bb, Lb, {
            scale: Qb,
            type: Ab.d,
            quality: wb
          })).blob
        }), mb);
      if (Lb.blanks > 0) {
        const Yb = (0, Sb.b)();
        Qb.e(347).then((() => Qb(45166))).then((Qb => {
          let {
            reportBlankPhoto: Vb
          } = Qb;
          Vb(Lb.blanks, Lb.outcome, bb, Yb)
        })).catch((bb => {
          console.warn("Screenshot mode: couldn't report a blank photo", bb)
        }))
      }
      switch (Lb.outcome) {
        case "saved":
          return new File([Lb.blob], function(bb) {
            const Lb = bb => String(bb).padStart(2, "0"),
              Qb = `${bb.getFullYear()}${Lb(bb.getMonth()+1)}${Lb(bb.getDate())}`,
              Yb = `${Lb(bb.getHours())}${Lb(bb.getMinutes())}${Lb(bb.getSeconds())}`;
            return `bloxd-${Qb}-${Yb}.${Ab.b}`
          }(new Date), {
            type: Ab.d
          });
        case "refused":
          throw new Gb(Lb.blanks);
        case "failed":
          throw Lb.error
      }
    }
  },
  36826: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      c: () => Hb,
      e: () => Vb,
      f: () => fb,
      j: () => Sb
    });
    var Yb = Qb(745);

    function Vb(bb, Lb) {
      return !(0, Yb.I)(Lb) && !(0, Yb.I)(bb) && Lb in bb
    }

    function Hb(bb, Lb, Qb) {
      var Vb, Hb;
      return (isNaN(Qb) || (0, Yb.I)(Lb.currency) || !(0, Yb.I)(bb) && Lb.currency in bb && Qb <= bb[Lb.currency].amount) && (null === (Vb = Lb.canBuy) || void 0 === Vb || Vb) && !(null !== (Hb = Lb.hidden) && void 0 !== Hb && Hb)
    }

    function Sb(bb) {
      return bb ? Object.keys(bb).sort(((Lb, Qb) => {
        var Yb, Vb, Hb, Sb;
        const rb = (null !== (Yb = null === (Vb = bb[Qb]) || void 0 === Vb ? void 0 : Vb.sortPriority) && void 0 !== Yb ? Yb : 0) - (null !== (Hb = null === (Sb = bb[Lb]) || void 0 === Sb ? void 0 : Sb.sortPriority) && void 0 !== Hb ? Hb : 0);
        return 0 !== rb ? rb : Lb.localeCompare(Qb)
      })) : []
    }
    const rb = 3e3,
      fb = "openShopOnCategory"
  },
  36893: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    const Yb = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Vb = {
        ...Yb,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Hb = {
        player: Yb,
        store: Vb,
        showcase: {
          ...Vb,
          target: [0, 1.9, 0]
        }
      }
  },
  36650: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = new Set(["chunkBorders"])
  },
  36647: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      ALL_DEV_TOOLS: () => Sb,
      coreDevTools: () => mb,
      devTools: () => fb
    });
    var Yb = Qb(1050),
      Vb = Qb(1589),
      Hb = Qb(36650);
    const Sb = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function rb() {
      const {
        noaDevTools: bb
      } = await Qb.e(303).then((() => Qb(45164)));
      return bb
    }
    const fb = new class {
        constructor() {
          this.loadHost = rb, this.tools = Sb
        }
        setHost(bb) {
          this.tools = null === bb ? Sb : bb.tools, this.loadHost = null === bb ? rb : async () => bb
        }
        supports(bb) {
          return this.tools.has(bb)
        }
        async downloadScene(bb, Lb) {
          const Qb = await this.loadHost();
          await Qb.downloadScene(bb, Lb)
        }
        async setAmbientLightIntensity(bb) {
          const Lb = await this.loadHost();
          await Lb.setAmbientLightIntensity(bb)
        }
        async capturePhoto(bb, Lb, Qb) {
          return (await this.loadHost()).capturePhoto(bb, Lb, Qb)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      mb = {
        tools: Hb.c,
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
    Yb.I && fb.setHost(mb), (0, Vb.cb)((() => {
      fb.setHost(mb)
    }))
  },
  36889: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      f: () => mb
    });
    var Yb = Qb(1933),
      Vb = Qb(36893);

    function Hb(bb) {
      var Lb;
      return {
        ...Vb.c.store,
        yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
      }
    }

    function Sb(bb, Lb) {
      bb instanceof Promise ? bb.then(Lb).catch((bb => {
        console.error("Couldn't open the preview", bb)
      })) : Lb(bb)
    }
    class rb {
      constructor(bb) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Sb(bb, (bb => {
          this.closed ? bb.close() : (this.opened = bb, null !== this.size && bb.resize(this.size.width, this.size.height), null !== this.view && bb.show(this.view))
        }))
      }
      show(bb) {
        var Lb;
        this.view = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.show(bb)
      }
      resize(bb, Lb) {
        var Qb;
        this.size = {
          width: bb,
          height: Lb
        }, null === (Qb = this.opened) || void 0 === Qb || Qb.resize(bb, Lb)
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
      }
    }
    class fb {
      constructor(bb) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
          if (this.closed) bb.close();
          else {
            this.opened = bb, null !== this.size && bb.resize(...this.size);
            for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
            null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
      }
      setCosmetic(bb, Lb) {
        var Qb;
        this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
      }
      setNametag(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.setNametag(bb)
      }
      playEmote(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.playEmote(bb)
      }
      setArmour(bb) {
        var Lb;
        this.armour = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setArmour(bb)
      }
      setParked(bb) {
        var Lb;
        this.parked = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setParked(bb)
      }
      setStill(bb) {
        var Lb;
        this.still = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setStill(bb)
      }
      setOrbit(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.setOrbit(bb)
      }
      resetCamera() {
        var bb;
        null === (bb = this.opened) || void 0 === bb || bb.resetCamera()
      }
      async untilDrawn(bb) {
        var Lb;
        await this.ready, await (null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.untilDrawn(bb))
      }
      resize() {
        for (var bb, Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        this.size = Qb, null === (bb = this.opened) || void 0 === bb || bb.resize(...Qb)
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
      }
    }
    const mb = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(bb) {
        this.host = bb
      }
      setDefaultHost(bb) {
        this.makeDefault = bb
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(bb) {
        return new rb(this.current().openMob(bb))
      }
      openPet(bb) {
        return new rb(this.current().openPet(bb))
      }
      openMobLineup(bb) {
        return new rb(this.current().openMobLineup(bb))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(bb, Lb) {
        return new fb(this.current().openCharacter(bb, Lb))
      }
    }
  },
  36881: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.e,
      e: () => Yb.f
    });
    var Yb = Qb(36889);
    class Vb {
      constructor(bb) {
        this.load = bb, this.loaded = null, this.loading = null
      }
      run(bb) {
        return null !== this.loaded ? bb(this.loaded) : (this.loading ??= this.load().then((bb => (this.loaded = bb, bb)), (bb => {
          throw this.loading = null, bb
        })), this.loading.then(bb))
      }
    }
    class Hb {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(348), Qb.e(294), Qb.e(311), Qb.e(325), Qb.e(328), Qb.e(100), Qb.e(285), Qb.e(124), Qb.e(300), Qb.e(227), Qb.e(145), Qb.e(99), Qb.e(191)]).then((() => Qb(45183))))), this.characterScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(180), Qb.e(348), Qb.e(294), Qb.e(311), Qb.e(325), Qb.e(328), Qb.e(100), Qb.e(285), Qb.e(124), Qb.e(300), Qb.e(227), Qb.e(273), Qb.e(145), Qb.e(99), Qb.e(312), Qb.e(189)]).then((() => Qb(45288)))))
      }
      openMob(bb) {
        return this.mobScene.run((Lb => Lb.openMobPreview(bb)))
      }
      openPet(bb) {
        return this.mobScene.run((Lb => Lb.openPetPreview(bb)))
      }
      openMobLineup(bb) {
        return this.mobScene.run((Lb => Lb.openMobLineupPreview(bb)))
      }
      openCharacter(bb, Lb) {
        return this.characterScene.run((Qb => Qb.openCharacterPreview(bb, Lb)))
      }
    }
    Yb.f.setDefaultHost((() => new Hb))
  },
  36682: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      d: () => Vb
    });
    let Yb = null;

    function Vb() {
      Yb = performance.now()
    }

    function Hb() {
      return Yb
    }
  },
  36843: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      h: () => Vb
    });
    const Yb = "bedwarsQuickBuy",
      Vb = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);