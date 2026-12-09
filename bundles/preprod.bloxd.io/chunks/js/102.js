export const id = 102;
export const ids = [102, 247, 248];
export const modules = {
  37434: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(432),
      Rt = ht(37438);

    function At(tt, pt, ht) {
      const At = Object.entries(pt).sort(((tt, pt) => pt[1] - tt[1])),
        bt = (0, Lt.Db)(tt);
      bt.push(tt ? "\n\n" : "\n");
      for (const [Rt, rt] of At) {
        var Ut, Gt, et;
        const tt = null !== (Ut = null === ht || void 0 === ht || null === (Gt = ht[Rt]) || void 0 === Gt ? void 0 : Gt.icon) && void 0 !== Ut ? Ut : `${Rt} Enchantment`;
        bt.push({
          icon: tt,
          style: {
            fontSize: "1.5rem"
          }
        }), bt.push({
          str: `${Rt} ${null!==(et=(0,Lt.P)(rt))&&void 0!==et?et:rt}\n`
        })
      }
      bt.push({
        str: "\n"
      });
      for (const [Lt, rt] of At) {
        var kt, mt, Tt, Ot;
        const tt = null !== (kt = null === ht || void 0 === ht || null === (mt = ht[Lt]) || void 0 === mt ? void 0 : mt.icon) && void 0 !== kt ? kt : `${Lt} Enchantment`,
          pt = null !== (Tt = null === ht || void 0 === ht || null === (Ot = ht[Lt]) || void 0 === Ot ? void 0 : Ot.description) && void 0 !== Tt ? Tt : (0, Rt.m)(Lt);
        bt.push({
          icon: tt,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), bt.push({
          str: pt,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), bt.push({
          str: "\n"
        })
      }
      return bt
    }
  },
  37444: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et,
      e: () => qt,
      f: () => Kt,
      h: () => Gt,
      j: () => it,
      m: () => kt,
      o: () => Tt,
      q: () => ft,
      r: () => mt
    });
    var Lt = ht(424),
      Rt = ht(723),
      At = ht(432),
      bt = ht(3647),
      Ut = ht(37434);

    function Gt(tt, pt) {
      var ht;
      let {
        player: Lt,
        chestOrCreative: Rt
      } = tt;
      var At;
      return pt < Lt.length ? null !== (At = Lt[pt]) && void 0 !== At ? At : null : null !== (ht = Rt[pt - Lt.length]) && void 0 !== ht ? ht : null
    }

    function et(tt) {
      var pt;
      return null !== (pt = tt.amount) && void 0 !== pt ? pt : 0
    }

    function kt(tt) {
      return 0 === tt.button || void 0 === tt.button
    }

    function mt(tt) {
      return !!tt.shiftKey
    }

    function Tt(tt) {
      return "touches" in tt || "touch" === tt.pointerType || "pen" === tt.pointerType
    }
    const Ot = new Set,
      rt = 50;

    function ft(tt, pt) {
      var ht;
      const Lt = null === (ht = tt[pt]) || void 0 === ht ? void 0 : ht.displayName;
      return (0, Rt.I)(Lt) ? "string" !== typeof pt ? "" : (!Ot.has(pt) && Ot.size < rt && (Ot.add(pt), console.warn(`No item called "${pt}", so its hover shows the name as given`)), pt) : Lt
    }

    function Kt(tt, pt, ht) {
      var Gt, et, kt, mt, Tt, Ot, rt, Kt, it, qt, ot, It, Qt, Yt;
      const Bt = tt.attributes,
        Dt = null !== (Gt = null === (et = pt[tt.name]) || void 0 === et ? void 0 : et.rootName) && void 0 !== Gt ? Gt : tt.name,
        Mt = null !== (kt = null !== (mt = Bt.customDisplayName) && void 0 !== mt ? mt : null === (Tt = pt[tt.name]) || void 0 === Tt ? void 0 : Tt.displayName) && void 0 !== kt ? kt : ft(pt, Dt);
      let Ct = Mt;
      const jt = null === (Ot = Bt.customAttributes) || void 0 === Ot ? void 0 : Ot.enchantmentTier;
      jt && (Ct = (0, At.Db)(Mt, {
        colour: At.sb[jt]
      }));
      const lt = null !== (rt = null !== (Kt = null !== (it = function(tt, pt) {
        var ht;
        if (void 0 === tt || null !== (ht = pt.customAttributes) && void 0 !== ht && ht.author) return tt;
        const Rt = (0, Lt.mc)(tt);
        return Rt.every((tt => "string" === typeof tt)) ? tt : Rt.map((tt => "string" === typeof tt ? tt : {
          icon: tt.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Bt.customDescription, Bt)) && void 0 !== it ? it : null === (qt = pt[tt.name]) || void 0 === qt ? void 0 : qt.description) && void 0 !== Kt ? Kt : null === (ot = pt[Dt]) || void 0 === ot ? void 0 : ot.description) && void 0 !== rt ? rt : "";
      let Xt = lt;
      if (null !== (It = Bt.customAttributes) && void 0 !== It && It.enchantments) Xt = (0, Ut.b)(lt, Bt.customAttributes.enchantments, Bt.customAttributes.enchantmentData);
      else if (ht[Dt]) Xt = (0, At.Db)(lt), Xt.push({
        str: "\n"
      }), Xt.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (Qt = Bt.customAttributes) && void 0 !== Qt && Qt.mobSettings) {
        var st, dt;
        const tt = Bt.customAttributes.mobSettings;
        var Wt, ut;
        if (Xt = [], (0, Rt.I)(Bt.customAttributes.health) || (Xt.push({
            str: "\n"
          }), Xt.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Xt.push({
            str: " "
          }), Xt.push({
            str: Bt.customAttributes.health.toString()
          }), (0, Rt.I)(tt.maxHealth) || (Xt.push({
            str: "/"
          }), Xt.push({
            str: tt.maxHealth.toString()
          }))), !(0, Rt.I)(tt.attackDamage) && tt.attackDamage > 0 && (Xt.push({
            str: "\n"
          }), Xt.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Xt.push({
            str: " "
          }), Xt.push({
            str: tt.attackDamage.toString()
          })), !(0, Rt.I)(tt.secondaryAttackDamage) && tt.secondaryAttackDamage > 0 && (Xt.push({
            str: "\n"
          }), Xt.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Xt.push({
            str: " "
          }), Xt.push({
            str: tt.secondaryAttackDamage.toString()
          })), (0, Rt.I)(tt.baseRunningSpeed) || (Xt.push({
            str: "\n"
          }), Xt.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Xt.push({
            str: " "
          }), Xt.push({
            str: tt.baseRunningSpeed.toFixed(2)
          })), "Saddled" === tt.metaInfo) Xt.push({
          str: "\n"
        }), Xt.push({
          str: {
            translationKey: "general:has"
          }
        }), Xt.push({
          str: " "
        }), Xt.push({
          icon: null !== (Wt = null === (ut = tt.tameInfo) || void 0 === ut ? void 0 : ut.saddleItemName) && void 0 !== Wt ? Wt : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Xt.push({
            str: "\n"
          }), Xt.push({
            str: "\n"
          }), tt.petInfo && null !== (st = tt.tameInfo) && void 0 !== st && st.supportsFriendship) {
          const pt = bt.e.getIconsFromFriendshipPoints(tt.petInfo.friendshipPoints);
          for (const tt of pt) Xt.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          Xt.push({
            str: "\n"
          });
          const ht = bt.e.getMobHungerLevel(tt.petInfo.lastFedAt);
          for (const tt of bt.e.hungerLevelIcons[ht]) Xt.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          Xt.push({
            str: " "
          }), Xt.push({
            str: bt.e.hungerLevelTranslations[ht],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (tt.tameInfo && null !== (dt = tt.tameInfo) && void 0 !== dt && dt.supportsFriendship) {
          var Pt, gt;
          let pt = null !== (Pt = tt.tameInfo.likedFoods) && void 0 !== Pt ? Pt : [];
          Xt.push({
            str: "\n"
          }), Xt.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bt.e.feedTextColours[bt.e.MobFoodType.Superliked]
            }
          }), Xt.push({
            str: " "
          }), null !== (gt = tt.petInfo) && void 0 !== gt && gt.superlikedFoodKnown ? (Xt.push({
            icon: tt.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), pt = pt.filter((pt => pt !== tt.petInfo.superlikedFood))) : Xt.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Xt.push({
            str: "\n"
          }), Xt.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bt.e.feedTextColours[bt.e.MobFoodType.Liked]
            }
          }), Xt.push({
            str: " "
          });
          for (const tt of pt) Xt.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          Xt.push({
            str: "\n"
          }), Xt.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bt.e.feedTextColours[bt.e.MobFoodType.Neutral]
            }
          }), Xt.push({
            str: " "
          });
          for (const ht of null !== (Ft = tt.tameInfo.neutralFoods) && void 0 !== Ft ? Ft : []) {
            var Ft;
            Xt.push({
              icon: ht,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Xt.push({
            str: "\n"
          }), Xt.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bt.e.feedTextColours[bt.e.MobFoodType.Disliked]
            }
          }), Xt.push({
            str: " "
          });
          for (const ht of null !== (nt = tt.tameInfo.dislikedFoods) && void 0 !== nt ? nt : []) {
            var nt;
            Xt.push({
              icon: ht,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Xt.length > 0 ? (Xt.shift(), Xt.unshift(...(0, At.Db)(lt))) : Xt = (0, At.Db)(lt)
      }
      return {
        name: Ct,
        desc: Xt,
        fontStyle: null !== (Yt = Bt.customAttributes) && void 0 !== Yt && Yt.author ? "italic" : "normal"
      }
    }

    function it(tt, pt, ht, Lt) {
      const Rt = Gt(tt, ht),
        At = Gt(tt, Lt);
      if (!Rt) return !1;
      const bt = pt[Rt.name].armourReduction,
        Ut = pt[At.name].armourReduction;
      if (Ut === bt) {
        var et, kt, mt, Tt;
        const tt = null !== (et = null === (kt = Rt.attributes.customAttributes) || void 0 === kt ? void 0 : kt.enchantmentTier) && void 0 !== et ? et : "Tier 0",
          pt = null !== (mt = null === (Tt = At.attributes.customAttributes) || void 0 === Tt ? void 0 : Tt.enchantmentTier) && void 0 !== mt ? mt : "Tier 0";
        return parseInt(tt.replace("Tier ", "")) >= parseInt(pt.replace("Tier ", ""))
      }
      return bt > Ut
    }

    function qt(tt) {
      let pt;
      if ("number" === typeof tt) {
        const ht = document.querySelector(`[data-inven-idx="${tt}"]`);
        if (!ht) return null;
        pt = ht.getBoundingClientRect()
      } else pt = tt.getBoundingClientRect();
      return {
        x: pt.left + pt.width / 2,
        y: pt.top + pt.height / 2
      }
    }
  },
  37293: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt,
      g: () => Ot,
      h: () => rt
    });
    var Lt = ht(64),
      Rt = ht(37300),
      At = ht(1605),
      bt = ht(6434),
      Ut = ht(3888),
      Gt = ht(97),
      et = ht(2444),
      kt = ht(1771),
      mt = ht(1504);

    function Tt(tt) {
      let {
        show: pt,
        onClose: ht
      } = tt;
      const {
        requestedGameNameWithVariation: Lt,
        lobbyName: Rt,
        shownLobbyName: At
      } = (0, et.i)("connectedGame"), Tt = (0, Ut.b)(Lt, Rt, !1);
      return Gt.featureFlags.canUseInviteLinks && (0, mt.jsx)(bt.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: pt,
        close: ht,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, mt.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, mt.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, mt.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, mt.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Tt ? (0, mt.jsx)(kt.b, {}) : Tt, (0, mt.jsx)("br", {}), "Lobby Name: ", At, (0, mt.jsx)("br", {}), (0, mt.jsx)("br", {}), (0, mt.jsx)("br", {}), (0, mt.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, mt.jsx)(Ot, {})]
        })
      })
    }

    function Ot() {
      var tt;
      const pt = null !== (tt = rt(Gt.featureFlags.canUseInviteLinks)) && void 0 !== tt ? tt : "Loading Link...";
      return Gt.featureFlags.canUseInviteLinks && (0, mt.jsx)(Rt.b, {
        text: pt
      })
    }

    function rt(tt) {
      const [pt, ht] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (!tt) return;
        let pt = !0;
        return (0, At.w)().then((tt => {
          pt && ht(tt)
        })).catch((tt => {
          console.error("Failed to get invite link:", tt)
        })), () => {
          pt = !1
        }
      }), [tt]), pt
    }
  },
  37406: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(2444),
      Ut = ht(1504);

    function Gt(tt) {
      const pt = Math.floor(tt / 3600),
        ht = Math.floor(tt % 3600 / 60),
        Lt = Math.floor(tt % 60),
        Rt = `${ht.toString().padStart(2,"0")}:${Lt.toString().padStart(2,"0")}`;
      return pt > 0 ? `${pt}:${Rt}` : Rt
    }
    const et = (0, Lt.memo)((function(tt) {
      let {
        className: pt
      } = tt;
      const {
        recording: ht,
        seconds: Lt
      } = (0, bt.i)("replayRecorder");
      return ht ? (0, Ut.jsxs)("div", {
        className: At()("RecordingIndicator", pt),
        "data-camera-keeper": "",
        children: [(0, Ut.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Ut.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Ut.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Gt(Lt)
        })]
      }) : null
    }))
  },
  37541: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1504);
    const bt = 21,
      Ut = 2 * Math.PI * bt;

    function Gt(tt) {
      let {
        tier: pt,
        state: ht,
        progress: Lt,
        size: Gt = "large"
      } = tt;
      const et = Rt()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Gt,
        SeasonPassTierNodeLarge: "large" === Gt,
        SeasonPassTierNodeReached: "reached" === ht,
        SeasonPassTierNodeEarning: "earning" === ht
      });
      if ("earning" !== ht || "large" === Gt) return (0, At.jsx)("span", {
        className: et,
        children: (0, At.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: pt
        })
      });
      const kt = Math.max(0, Math.min(1, Lt));
      return (0, At.jsxs)("span", {
        className: et,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * kt),
        children: [(0, At.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, At.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, At.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: bt
          }), (0, At.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: bt,
            strokeDasharray: `${kt*Ut} ${Ut}`,
            transform: "rotate(-90 28 28)"
          }), (0, At.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, At.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: pt
        })]
      })
    }
  },
  37300: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(4871),
      Rt = ht(1418),
      At = ht(4913),
      bt = ht(1762),
      Ut = ht(1504);

    function Gt(tt) {
      let {
        text: pt,
        shareLabel: ht
      } = tt;
      const {
        t: Gt
      } = (0, Rt.A)(), [et, kt] = (0, At.h)(), mt = void 0 !== ht && (0, At.e)();
      return (0, Ut.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ut.jsx)("div", {
          className: "CopyTextRowText",
          children: pt
        }), (0, Ut.jsx)(bt.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            mt ? (0, At.f)(pt, {
              useShareSheet: !0,
              onOutcome: tt => {
                "copied" === tt && kt()
              }
            }) : ((0, Lt.h)(pt).catch((tt => {
              console.error("Failed to copy text:", tt)
            })), kt())
          },
          disabled: et,
          children: et ? Gt("general:copied") : mt ? ht : Gt("general:copy")
        })]
      })
    }
  },
  37544: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(64);

    function Rt(tt, pt) {
      (0, Lt.useLayoutEffect)((() => {
        let pt, ht;
        const Lt = requestAnimationFrame((() => {
          ht = setTimeout((() => {
            ht = void 0;
            const Lt = tt();
            pt = "function" === typeof Lt ? Lt : void 0
          }), 0)
        }));
        return () => {
          var tt;
          cancelAnimationFrame(Lt), clearTimeout(ht), null === (tt = pt) || void 0 === tt || tt()
        }
      }), pt)
    }
  },
  8963: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(64),
      Rt = ht(39);

    function At(tt, pt) {
      var ht;
      const [At, bt] = (0, Lt.useState)(null !== (ht = Rt.g.getItem(tt)) && void 0 !== ht ? ht : pt);
      return [At, pt => {
        Rt.g.setItem(tt, pt), bt(pt)
      }]
    }
  },
  37477: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      h: () => mt
    });
    var Lt = ht(11389),
      Rt = ht(26),
      At = ht(1760),
      bt = ht(37453),
      Ut = ht(37463);
    const Gt = "bedwarsShopKey";
    let et = null;

    function kt(tt, pt) {
      const ht = (0, Ut.s)(tt, (tt => (0, bt.f)(pt, tt, (0, Lt.c)(tt, null))));
      JSON.stringify(ht) !== JSON.stringify(et) && (et = ht, Rt.m.bm(Gt, ht, !0))
    }

    function mt() {
      return (0, At.i)(Gt, et)
    }
  },
  37463: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => mt,
      b: () => bt,
      e: () => At,
      i: () => Gt,
      k: () => Ot,
      m: () => et,
      n: () => Ut,
      r: () => rt,
      s: () => Kt,
      w: () => Tt
    });
    var Lt = ht(37469),
      Rt = ht(37453);
    const At = {
        columns: 6,
        maxRows: 3
      },
      bt = {
        columns: 4,
        maxRows: 4
      };

    function Ut(tt) {
      return Object.keys(tt).some((pt => !!tt[pt].bedwars))
    }

    function Gt(tt) {
      const pt = [],
        ht = [];
      for (const Lt of (0, Rt.k)(tt)) {
        const Rt = tt[Lt].bedwars;
        Rt ? pt.push({
          categoryKey: Lt,
          tab: Rt.tab
        }) : ht.push({
          categoryKey: Lt,
          tab: null
        })
      }
      return [...pt, ...ht]
    }

    function et(tt) {
      return Gt(tt).map((tt => {
        let {
          categoryKey: pt
        } = tt;
        return pt
      }))
    }

    function kt(tt, pt) {
      var ht, Lt;
      return null !== (ht = null === (Lt = Gt(tt).find((tt => tt.tab === pt))) || void 0 === Lt ? void 0 : Lt.categoryKey) && void 0 !== ht ? ht : null
    }

    function mt(tt, pt) {
      const ht = tt.bedwars;
      return null !== ht && void 0 !== ht && ht.lost ? "lost" : !1 === tt.canBuy || null !== ht && void 0 !== ht && ht.tiers && ht.tiers.owned >= ht.tiers.total ? "done" : pt ? "buy" : "short"
    }

    function Tt(tt) {
      return (0, Rt.k)(tt).filter((pt => {
        var ht;
        return !(null !== (ht = tt[pt].bedwars) && void 0 !== ht && ht.board)
      }))
    }

    function Ot(tt) {
      const pt = [];
      for (const Rt of Lt.g)
        for (const Lt in tt) {
          var ht;
          (null === (ht = tt[Lt].bedwars) || void 0 === ht ? void 0 : ht.board) === Rt && pt.push({
            stat: Rt,
            itemKey: Lt
          })
        }
      return pt
    }

    function rt(tt, pt) {
      let {
        columns: ht
      } = pt, Lt = 1;
      for (const {
          categoryKey: Rt,
          tab: At
        }
        of Gt(tt)) {
        if (null === At) continue;
        const pt = tt[Rt].items,
          bt = Math.ceil(Tt(pt).length / ht);
        Lt = Math.max(Lt, Ot(pt).length > 0 ? bt + 1 : bt)
      }
      return Lt
    }

    function ft(tt, pt) {
      const ht = kt(tt, "quickBuy");
      return null !== ht && Object.values(tt[ht].items).some(pt)
    }

    function Kt(tt, pt) {
      if (!Ut(tt)) return null;
      const ht = function(tt) {
        return null !== kt(tt, "quickBuy") ? "quickBuy" : null !== kt(tt, "upgrades") ? "upgrades" : null
      }(tt);
      return {
        opens: ht && kt(tt, ht),
        goldDot: ft(tt, pt)
      }
    }
  },
  37324: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      h: () => Lt
    });
    const Lt = "image/jpeg",
      Rt = "jpg"
  },
  37331: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      g: () => et,
      j: () => kt
    });
    var Lt = ht(2102),
      Rt = ht(5600),
      At = ht(97),
      bt = ht(2187),
      Ut = ht(37324);

    function Gt() {
      return !(0, At.isMobileApp)() || Lt.appBridge.supports("photos")
    }
    async function et(tt) {
      var pt, ht;
      if ((0, At.isMobileApp)()) {
        const {
          saved: pt
        } = await Lt.appBridge.request("photos.save", {
          data: await (0, Rt.g)(tt),
          mimeType: Ut.h
        });
        return pt ? "saved" : "denied"
      }
      return (0, At.isIOS)() && null !== (pt = (ht = navigator).canShare) && void 0 !== pt && pt.call(ht, {
        files: [tt]
      }) ? kt(tt) : ((0, bt.b)(tt, tt.name), "saved")
    }
    async function kt(tt) {
      try {
        return await navigator.share({
          files: [tt]
        }), "shared"
      } catch (pt) {
        if (pt instanceof DOMException && "AbortError" === pt.name) return "pA";
        if (pt instanceof DOMException && "NotAllowedError" === pt.name) return "needsTap";
        throw pt
      }
    }
  },
  37309: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => rt,
      h: () => ft,
      j: () => Kt,
      l: () => it
    });
    var Lt = ht(22),
      Rt = ht(37269),
      At = ht(1982),
      bt = ht(37318);
    const Ut = 64,
      Gt = 8;
    async function et(tt) {
      try {
        const pt = await createImageBitmap(tt, {
          resizeWidth: Ut,
          resizeHeight: Ut,
          resizeQuality: "high"
        });
        try {
          const tt = document.createElement("canvas");
          tt.width = Ut, tt.height = Ut;
          const ht = tt.getContext("2d", {
            willReadFrequently: !0
          });
          return ht.drawImage(pt, 0, 0, Ut, Ut),
            function(tt) {
              for (let pt = 0; pt < tt.length; pt += 4)
                if (tt[pt] > Gt || tt[pt + 1] > Gt || tt[pt + 2] > Gt) return !1;
              return !0
            }(ht.getImageData(0, 0, Ut, Ut).data)
        } finally {
          pt.close()
        }
      } catch (pt) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", pt), !1
      }
    }
    var kt = ht(37324);
    const mt = 8294400,
      Tt = .92,
      Ot = 3;
    class rt extends Error {
      constructor(tt) {
        super(`The photo came out blank ${tt} times`), this.name = "BlankPhotoError"
      }
    }

    function ft() {
      (0, At.d)(), Lt.b.set({
        screenshotMode: !0
      })
    }

    function Kt() {
      Lt.b.set({
        screenshotMode: !1
      })
    }
    async function it() {
      const tt = performance.now(),
        pt = await async function(tt, pt) {
          let ht = 0;
          for (; ht < Ot;) {
            let Rt;
            try {
              Rt = await tt()
            } catch (Lt) {
              if (0 === ht) throw Lt;
              return {
                outcome: "failed",
                error: Lt,
                blanks: ht
              }
            }
            if (!await pt(Rt)) return {
              outcome: "saved",
              blob: Rt,
              blanks: ht
            };
            ht++
          }
          return {
            outcome: "refused",
            blanks: ht
          }
        }((async () => {
          const {
            width: tt,
            height: pt,
            scale: ht
          } = function(tt, pt, ht) {
            const Lt = Math.max(1, tt),
              Rt = Math.max(1, pt),
              At = Math.min(Math.max(1, ht), Math.sqrt(mt / (Lt * Rt)));
            return {
              width: Math.round(Lt * At),
              height: Math.round(Rt * At),
              scale: At
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Rt.devTools.capturePhoto(tt, pt, {
            scale: ht,
            type: kt.h,
            quality: Tt
          })).blob
        }), et);
      if (pt.blanks > 0) {
        const Lt = (0, bt.c)();
        ht.e(353).then((() => ht(45856))).then((ht => {
          let {
            reportBlankPhoto: Rt
          } = ht;
          Rt(pt.blanks, pt.outcome, tt, Lt)
        })).catch((tt => {
          console.warn("Screenshot mode: couldn't report a blank photo", tt)
        }))
      }
      switch (pt.outcome) {
        case "saved":
          return new File([pt.blob], function(tt) {
            const pt = tt => String(tt).padStart(2, "0"),
              ht = `${tt.getFullYear()}${pt(tt.getMonth()+1)}${pt(tt.getDate())}`,
              Lt = `${pt(tt.getHours())}${pt(tt.getMinutes())}${pt(tt.getSeconds())}`;
            return `bloxd-${ht}-${Lt}.${kt.e}`
          }(new Date), {
            type: kt.h
          });
        case "refused":
          throw new rt(pt.blanks);
        case "failed":
          throw pt.error
      }
    }
  },
  37453: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      f: () => At,
      g: () => Rt,
      h: () => Gt,
      k: () => bt
    });
    var Lt = ht(723);

    function Rt(tt, pt) {
      return !(0, Lt.I)(pt) && !(0, Lt.I)(tt) && pt in tt
    }

    function At(tt, pt, ht) {
      var Rt, At;
      return (isNaN(ht) || (0, Lt.I)(pt.currency) || !(0, Lt.I)(tt) && pt.currency in tt && ht <= tt[pt.currency].amount) && (null === (Rt = pt.canBuy) || void 0 === Rt || Rt) && !(null !== (At = pt.hidden) && void 0 !== At && At)
    }

    function bt(tt) {
      return tt ? Object.keys(tt).sort(((pt, ht) => {
        var Lt, Rt, At, bt;
        const Ut = (null !== (Lt = null === (Rt = tt[ht]) || void 0 === Rt ? void 0 : Rt.sortPriority) && void 0 !== Lt ? Lt : 0) - (null !== (At = null === (bt = tt[pt]) || void 0 === bt ? void 0 : bt.sortPriority) && void 0 !== At ? At : 0);
        return 0 !== Ut ? Ut : pt.localeCompare(ht)
      })) : []
    }
    const Ut = 3e3,
      Gt = "openShopOnCategory"
  },
  37549: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      e: () => Ut
    });
    var Lt = ht(64),
      Rt = ht(7015),
      At = ht(97),
      bt = ht(2444);

    function Ut(tt, pt, ht, bt) {
      (0, Lt.useEffect)((() => {
        var Lt;
        const Ut = (0, Rt.c)();
        if (!pt || null === Ut || (0, At.isMobileApp)()) return;
        const Gt = null === (Lt = tt.current) || void 0 === Lt ? void 0 : Lt.querySelector(ht);
        return Gt ? Ut(Gt, bt) : void 0
      }), [tt, pt, ht, bt])
    }

    function Gt(tt) {
      const pt = (0, Lt.useRef)(null);
      return Ut(pt, tt, ".InvenBody", (0, bt.h)("inventory", (tt => null !== tt.chest)) ? "chest" : "inventory"), pt
    }
  },
  7015: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => Rt
    });
    let Lt = null;

    function Rt(tt) {
      Lt = tt
    }

    function At() {
      return Lt
    }
  },
  37510: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    const Lt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Rt = {
        ...Lt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      At = {
        player: Lt,
        store: Rt,
        showcase: {
          ...Rt,
          target: [0, 1.9, 0]
        }
      }
  },
  37272: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    const Lt = new Set(["chunkBorders"])
  },
  37269: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      ALL_DEV_TOOLS: () => bt,
      coreDevTools: () => et,
      devTools: () => Gt
    });
    var Lt = ht(1026),
      Rt = ht(1526),
      At = ht(37272);
    const bt = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Ut() {
      const {
        noaDevTools: tt
      } = await ht.e(309).then((() => ht(45848)));
      return tt
    }
    const Gt = new class {
        constructor() {
          this.loadHost = Ut, this.tools = bt
        }
        setHost(tt) {
          this.tools = null === tt ? bt : tt.tools, this.loadHost = null === tt ? Ut : async () => tt
        }
        supports(tt) {
          return this.tools.has(tt)
        }
        async downloadScene(tt, pt) {
          const ht = await this.loadHost();
          await ht.downloadScene(tt, pt)
        }
        async setAmbientLightIntensity(tt) {
          const pt = await this.loadHost();
          await pt.setAmbientLightIntensity(tt)
        }
        async capturePhoto(tt, pt, ht) {
          return (await this.loadHost()).capturePhoto(tt, pt, ht)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      et = {
        tools: At.b,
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
    Lt.A && Gt.setHost(et), (0, Rt.H)((() => {
      Gt.setHost(et)
    }))
  },
  37503: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => et
    });
    var Lt = ht(1901),
      Rt = ht(37510);

    function At(tt) {
      var pt;
      return {
        ...Rt.e.store,
        yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
      }
    }

    function bt(tt, pt) {
      tt instanceof Promise ? tt.then(pt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : pt(tt)
    }
    class Ut {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var pt;
        this.view = tt, null === (pt = this.opened) || void 0 === pt || pt.show(tt)
      }
      resize(tt, pt) {
        var ht;
        this.size = {
          width: tt,
          height: pt
        }, null === (ht = this.opened) || void 0 === ht || ht.resize(tt, pt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Gt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), bt(tt, (tt => {
          if (this.closed) tt.close();
          else {
            this.opened = tt, null !== this.size && tt.resize(...this.size);
            for (const [pt, ht] of this.cosmetics) tt.setCosmetic(pt, ht);
            null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.parked && tt.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, pt;
        return null !== (tt = null === (pt = this.opened) || void 0 === pt ? void 0 : pt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, pt) {
        var ht;
        this.cosmetics.set(tt, pt), null === (ht = this.opened) || void 0 === ht || ht.setCosmetic(tt, pt)
      }
      setNametag(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.setNametag(tt)
      }
      playEmote(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.playEmote(tt)
      }
      setArmour(tt) {
        var pt;
        this.armour = tt, null === (pt = this.opened) || void 0 === pt || pt.setArmour(tt)
      }
      setParked(tt) {
        var pt;
        this.parked = tt, null === (pt = this.opened) || void 0 === pt || pt.setParked(tt)
      }
      setStill(tt) {
        var pt;
        this.still = tt, null === (pt = this.opened) || void 0 === pt || pt.setStill(tt)
      }
      setOrbit(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var pt;
        await this.ready, await (null === (pt = this.opened) || void 0 === pt ? void 0 : pt.untilDrawn(tt))
      }
      resize() {
        for (var tt, pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        this.size = ht, null === (tt = this.opened) || void 0 === tt || tt.resize(...ht)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const et = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Ut(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ut(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ut(this.current().openMobLineup(tt))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, pt) {
        return new Gt(this.current().openCharacter(tt, pt))
      }
    }
  },
  37499: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt.c,
      g: () => bt,
      j: () => Lt.g
    });
    var Lt = ht(37503);
    class Rt {
      constructor(tt) {
        this.load = tt, this.loaded = null, this.loading = null
      }
      run(tt) {
        return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
          throw this.loading = null, tt
        })), this.loading.then(tt))
      }
    }
    class At {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(354), ht.e(301), ht.e(316), ht.e(331), ht.e(334), ht.e(101), ht.e(289), ht.e(292), ht.e(125), ht.e(229), ht.e(146), ht.e(100), ht.e(191)]).then((() => ht(45871))))), this.characterScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(180), ht.e(325), ht.e(354), ht.e(301), ht.e(316), ht.e(331), ht.e(334), ht.e(101), ht.e(251), ht.e(289), ht.e(292), ht.e(280), ht.e(125), ht.e(229), ht.e(146), ht.e(100), ht.e(317), ht.e(190)]).then((() => ht(45990)))))
      }
      openMob(tt) {
        return this.mobScene.run((pt => pt.openMobPreview(tt)))
      }
      openPet(tt) {
        return this.mobScene.run((pt => pt.openPetPreview(tt)))
      }
      openMobLineup(tt) {
        return this.mobScene.run((pt => pt.openMobLineupPreview(tt)))
      }
      openCharacter(tt, pt) {
        return this.characterScene.run((ht => ht.openCharacterPreview(tt, pt)))
      }
    }

    function bt(tt) {
      return Lt.g.openMobLineup(tt)
    }
    Lt.g.setDefaultHost((() => new At))
  },
  37318: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => Rt
    });
    let Lt = null;

    function Rt() {
      Lt = performance.now()
    }

    function At() {
      return Lt
    }
  },
  37469: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      g: () => Rt
    });
    const Lt = "bedwarsQuickBuy",
      Rt = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);