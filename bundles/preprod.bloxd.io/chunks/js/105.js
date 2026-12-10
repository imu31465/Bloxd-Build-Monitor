export const id = 105;
export const ids = [105, 248, 249];
export const modules = {
  37387: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    var mr = or(423),
      xr = or(37396);

    function Vr(rr, Wr, or) {
      const Vr = Object.entries(Wr).sort(((rr, Wr) => Wr[1] - rr[1])),
        Zr = (0, mr.Bb)(rr);
      Zr.push(rr ? "\n\n" : "\n");
      for (const [xr, Br] of Vr) {
        var dr, Rr, gr;
        const rr = null !== (dr = null === or || void 0 === or || null === (Rr = or[xr]) || void 0 === Rr ? void 0 : Rr.icon) && void 0 !== dr ? dr : `${xr} Enchantment`;
        Zr.push({
          icon: rr,
          style: {
            fontSize: "1.5rem"
          }
        }), Zr.push({
          str: `${xr} ${null!==(gr=(0,mr.S)(Br))&&void 0!==gr?gr:Br}\n`
        })
      }
      Zr.push({
        str: "\n"
      });
      for (const [mr, Br] of Vr) {
        var Xr, nr, Sr, Er;
        const rr = null !== (Xr = null === or || void 0 === or || null === (nr = or[mr]) || void 0 === nr ? void 0 : nr.icon) && void 0 !== Xr ? Xr : `${mr} Enchantment`,
          Wr = null !== (Sr = null === or || void 0 === or || null === (Er = or[mr]) || void 0 === Er ? void 0 : Er.description) && void 0 !== Sr ? Sr : (0, xr.g)(mr);
        Zr.push({
          icon: rr,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Zr.push({
          str: Wr,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Zr.push({
          str: "\n"
        })
      }
      return Zr
    }
  },
  37404: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      h: () => Dr,
      j: () => Ur,
      k: () => Rr,
      l: () => zr,
      o: () => Xr,
      s: () => Sr,
      w: () => Nr,
      x: () => nr
    });
    var mr = or(412),
      xr = or(699),
      Vr = or(423),
      Zr = or(3665),
      dr = or(37387);

    function Rr(rr, Wr) {
      var or;
      let {
        player: mr,
        chestOrCreative: xr
      } = rr;
      var Vr;
      return Wr < mr.length ? null !== (Vr = mr[Wr]) && void 0 !== Vr ? Vr : null : null !== (or = xr[Wr - mr.length]) && void 0 !== or ? or : null
    }

    function gr(rr) {
      var Wr;
      return null !== (Wr = rr.amount) && void 0 !== Wr ? Wr : 0
    }

    function Xr(rr) {
      return 0 === rr.button || void 0 === rr.button
    }

    function nr(rr) {
      return !!rr.shiftKey
    }

    function Sr(rr) {
      return "touches" in rr || "touch" === rr.pointerType || "pen" === rr.pointerType
    }
    const Er = new Set,
      Br = 50;

    function Nr(rr, Wr) {
      var or;
      const mr = null === (or = rr[Wr]) || void 0 === or ? void 0 : or.displayName;
      return (0, xr.E)(mr) ? "string" !== typeof Wr ? "" : (!Er.has(Wr) && Er.size < Br && (Er.add(Wr), console.warn(`No item called "${Wr}", so its hover shows the name as given`)), Wr) : mr
    }

    function Ur(rr, Wr, or) {
      var Rr, gr, Xr, nr, Sr, Er, Br, Ur, zr, Dr, pr, Kr, Lr, lr;
      const Qr = rr.attributes,
        Fr = null !== (Rr = null === (gr = Wr[rr.name]) || void 0 === gr ? void 0 : gr.rootName) && void 0 !== Rr ? Rr : rr.name,
        ar = null !== (Xr = null !== (nr = Qr.customDisplayName) && void 0 !== nr ? nr : null === (Sr = Wr[rr.name]) || void 0 === Sr ? void 0 : Sr.displayName) && void 0 !== Xr ? Xr : Nr(Wr, Fr);
      let Cr = ar;
      const Ar = null === (Er = Qr.customAttributes) || void 0 === Er ? void 0 : Er.enchantmentTier;
      Ar && (Cr = (0, Vr.Bb)(ar, {
        colour: Vr.tb[Ar]
      }));
      const fr = null !== (Br = null !== (Ur = null !== (zr = function(rr, Wr) {
        var or;
        if (void 0 === rr || null !== (or = Wr.customAttributes) && void 0 !== or && or.author) return rr;
        const xr = (0, mr._b)(rr);
        return xr.every((rr => "string" === typeof rr)) ? rr : xr.map((rr => "string" === typeof rr ? rr : {
          icon: rr.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Qr.customDescription, Qr)) && void 0 !== zr ? zr : null === (Dr = Wr[rr.name]) || void 0 === Dr ? void 0 : Dr.description) && void 0 !== Ur ? Ur : null === (pr = Wr[Fr]) || void 0 === pr ? void 0 : pr.description) && void 0 !== Br ? Br : "";
      let wr = fr;
      if (null !== (Kr = Qr.customAttributes) && void 0 !== Kr && Kr.enchantments) wr = (0, dr.c)(fr, Qr.customAttributes.enchantments, Qr.customAttributes.enchantmentData);
      else if (or[Fr]) wr = (0, Vr.Bb)(fr), wr.push({
        str: "\n"
      }), wr.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (Lr = Qr.customAttributes) && void 0 !== Lr && Lr.mobSettings) {
        var Or, kr;
        const rr = Qr.customAttributes.mobSettings;
        var hr, cr;
        if (wr = [], (0, xr.E)(Qr.customAttributes.health) || (wr.push({
            str: "\n"
          }), wr.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), wr.push({
            str: " "
          }), wr.push({
            str: Qr.customAttributes.health.toString()
          }), (0, xr.E)(rr.maxHealth) || (wr.push({
            str: "/"
          }), wr.push({
            str: rr.maxHealth.toString()
          }))), !(0, xr.E)(rr.attackDamage) && rr.attackDamage > 0 && (wr.push({
            str: "\n"
          }), wr.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), wr.push({
            str: " "
          }), wr.push({
            str: rr.attackDamage.toString()
          })), !(0, xr.E)(rr.secondaryAttackDamage) && rr.secondaryAttackDamage > 0 && (wr.push({
            str: "\n"
          }), wr.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), wr.push({
            str: " "
          }), wr.push({
            str: rr.secondaryAttackDamage.toString()
          })), (0, xr.E)(rr.baseRunningSpeed) || (wr.push({
            str: "\n"
          }), wr.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), wr.push({
            str: " "
          }), wr.push({
            str: rr.baseRunningSpeed.toFixed(2)
          })), "Saddled" === rr.metaInfo) wr.push({
          str: "\n"
        }), wr.push({
          str: {
            translationKey: "general:has"
          }
        }), wr.push({
          str: " "
        }), wr.push({
          icon: null !== (hr = null === (cr = rr.tameInfo) || void 0 === cr ? void 0 : cr.saddleItemName) && void 0 !== hr ? hr : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (wr.push({
            str: "\n"
          }), wr.push({
            str: "\n"
          }), rr.petInfo && null !== (Or = rr.tameInfo) && void 0 !== Or && Or.supportsFriendship) {
          const Wr = Zr.b.getIconsFromFriendshipPoints(rr.petInfo.friendshipPoints);
          for (const rr of Wr) wr.push({
            icon: rr,
            style: {
              fontSize: "1.5em"
            }
          });
          wr.push({
            str: "\n"
          });
          const or = Zr.b.getMobHungerLevel(rr.petInfo.lastFedAt);
          for (const rr of Zr.b.hungerLevelIcons[or]) wr.push({
            icon: rr,
            style: {
              fontSize: "1.5em"
            }
          });
          wr.push({
            str: " "
          }), wr.push({
            str: Zr.b.hungerLevelTranslations[or],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (rr.tameInfo && null !== (kr = rr.tameInfo) && void 0 !== kr && kr.supportsFriendship) {
          var br, Gr;
          let Wr = null !== (br = rr.tameInfo.likedFoods) && void 0 !== br ? br : [];
          wr.push({
            str: "\n"
          }), wr.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Zr.b.feedTextColours[Zr.b.MobFoodType.Superliked]
            }
          }), wr.push({
            str: " "
          }), null !== (Gr = rr.petInfo) && void 0 !== Gr && Gr.superlikedFoodKnown ? (wr.push({
            icon: rr.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Wr = Wr.filter((Wr => Wr !== rr.petInfo.superlikedFood))) : wr.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), wr.push({
            str: "\n"
          }), wr.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Zr.b.feedTextColours[Zr.b.MobFoodType.Liked]
            }
          }), wr.push({
            str: " "
          });
          for (const rr of Wr) wr.push({
            icon: rr,
            style: {
              fontSize: "1.5em"
            }
          });
          wr.push({
            str: "\n"
          }), wr.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Zr.b.feedTextColours[Zr.b.MobFoodType.Neutral]
            }
          }), wr.push({
            str: " "
          });
          for (const or of null !== (tr = rr.tameInfo.neutralFoods) && void 0 !== tr ? tr : []) {
            var tr;
            wr.push({
              icon: or,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          wr.push({
            str: "\n"
          }), wr.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Zr.b.feedTextColours[Zr.b.MobFoodType.Disliked]
            }
          }), wr.push({
            str: " "
          });
          for (const or of null !== (er = rr.tameInfo.dislikedFoods) && void 0 !== er ? er : []) {
            var er;
            wr.push({
              icon: or,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        wr.length > 0 ? (wr.shift(), wr.unshift(...(0, Vr.Bb)(fr))) : wr = (0, Vr.Bb)(fr)
      }
      return {
        name: Cr,
        desc: wr,
        fontStyle: null !== (lr = Qr.customAttributes) && void 0 !== lr && lr.author ? "italic" : "normal"
      }
    }

    function zr(rr, Wr, or, mr) {
      const xr = Rr(rr, or),
        Vr = Rr(rr, mr);
      if (!xr) return !1;
      const Zr = Wr[xr.name].armourReduction,
        dr = Wr[Vr.name].armourReduction;
      if (dr === Zr) {
        var gr, Xr, nr, Sr;
        const rr = null !== (gr = null === (Xr = xr.attributes.customAttributes) || void 0 === Xr ? void 0 : Xr.enchantmentTier) && void 0 !== gr ? gr : "Tier 0",
          Wr = null !== (nr = null === (Sr = Vr.attributes.customAttributes) || void 0 === Sr ? void 0 : Sr.enchantmentTier) && void 0 !== nr ? nr : "Tier 0";
        return parseInt(rr.replace("Tier ", "")) >= parseInt(Wr.replace("Tier ", ""))
      }
      return Zr > dr
    }

    function Dr(rr) {
      let Wr;
      if ("number" === typeof rr) {
        const or = document.querySelector(`[data-inven-idx="${rr}"]`);
        if (!or) return null;
        Wr = or.getBoundingClientRect()
      } else Wr = rr.getBoundingClientRect();
      return {
        x: Wr.left + Wr.width / 2,
        y: Wr.top + Wr.height / 2
      }
    }
  },
  37237: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Sr,
      c: () => Er,
      f: () => Br
    });
    var mr = or(68),
      xr = or(37246),
      Vr = or(1574),
      Zr = or(6268),
      dr = or(3877),
      Rr = or(103),
      gr = or(2376),
      Xr = or(1743),
      nr = or(1425);

    function Sr(rr) {
      let {
        show: Wr,
        onClose: or
      } = rr;
      const {
        requestedGameNameWithVariation: mr,
        lobbyName: xr,
        shownLobbyName: Vr
      } = (0, gr.j)("connectedGame"), Sr = (0, dr.b)(mr, xr, !1);
      return Rr.featureFlags.canUseInviteLinks && (0, nr.jsx)(Zr.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Wr,
        close: or,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, nr.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, nr.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, nr.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, nr.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Sr ? (0, nr.jsx)(Xr.d, {}) : Sr, (0, nr.jsx)("br", {}), "Lobby Name: ", Vr, (0, nr.jsx)("br", {}), (0, nr.jsx)("br", {}), (0, nr.jsx)("br", {}), (0, nr.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, nr.jsx)(Er, {})]
        })
      })
    }

    function Er() {
      var rr;
      const Wr = null !== (rr = Br(Rr.featureFlags.canUseInviteLinks)) && void 0 !== rr ? rr : "Loading Link...";
      return Rr.featureFlags.canUseInviteLinks && (0, nr.jsx)(xr.e, {
        text: Wr
      })
    }

    function Br(rr) {
      const [Wr, or] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        if (!rr) return;
        let Wr = !0;
        return (0, Vr.x)().then((rr => {
          Wr && or(rr)
        })).catch((rr => {
          console.error("Failed to get invite link:", rr)
        })), () => {
          Wr = !1
        }
      }), [rr]), Wr
    }
  },
  37352: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(2376),
      dr = or(1425);

    function Rr(rr) {
      const Wr = Math.floor(rr / 3600),
        or = Math.floor(rr % 3600 / 60),
        mr = Math.floor(rr % 60),
        xr = `${or.toString().padStart(2,"0")}:${mr.toString().padStart(2,"0")}`;
      return Wr > 0 ? `${Wr}:${xr}` : xr
    }
    const gr = (0, mr.memo)((function(rr) {
      let {
        className: Wr
      } = rr;
      const {
        recording: or,
        seconds: mr
      } = (0, Zr.j)("replayRecorder");
      return or ? (0, dr.jsxs)("div", {
        className: Vr()("RecordingIndicator", Wr),
        "data-camera-keeper": "",
        children: [(0, dr.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, dr.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, dr.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Rr(mr)
        })]
      }) : null
    }))
  },
  37524: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1425);
    const Zr = 21,
      dr = 2 * Math.PI * Zr;

    function Rr(rr) {
      let {
        tier: Wr,
        state: or,
        progress: mr,
        size: Rr = "large"
      } = rr;
      const gr = xr()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Rr,
        SeasonPassTierNodeLarge: "large" === Rr,
        SeasonPassTierNodeReached: "reached" === or,
        SeasonPassTierNodeEarning: "earning" === or
      });
      if ("earning" !== or || "large" === Rr) return (0, Vr.jsx)("span", {
        className: gr,
        children: (0, Vr.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Wr
        })
      });
      const Xr = Math.max(0, Math.min(1, mr));
      return (0, Vr.jsxs)("span", {
        className: gr,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Xr),
        children: [(0, Vr.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Vr.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Vr.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Zr
          }), (0, Vr.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Zr,
            strokeDasharray: `${Xr*dr} ${dr}`,
            transform: "rotate(-90 28 28)"
          }), (0, Vr.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Vr.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Wr
        })]
      })
    }
  },
  37246: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr
    });
    var mr = or(4904),
      xr = or(1329),
      Vr = or(4936),
      Zr = or(1733),
      dr = or(1425);

    function Rr(rr) {
      let {
        text: Wr,
        shareLabel: or
      } = rr;
      const {
        t: Rr
      } = (0, xr.v)(), [gr, Xr] = (0, Vr.j)(), nr = void 0 !== or && (0, Vr.c)();
      return (0, dr.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, dr.jsx)("div", {
          className: "CopyTextRowText",
          children: Wr
        }), (0, dr.jsx)(Zr.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            nr ? (0, Vr.f)(Wr, {
              useShareSheet: !0,
              onOutcome: rr => {
                "copied" === rr && Xr()
              }
            }) : ((0, mr.f)(Wr).catch((rr => {
              console.error("Failed to copy text:", rr)
            })), Xr())
          },
          disabled: gr,
          children: gr ? Rr("general:copied") : nr ? or : Rr("general:copy")
        })]
      })
    }
  },
  8793: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(68),
      xr = or(37);

    function Vr(rr, Wr) {
      var or;
      const [Vr, Zr] = (0, mr.useState)(null !== (or = xr.g.getItem(rr)) && void 0 !== or ? or : Wr);
      return [Vr, Wr => {
        xr.g.setItem(rr, Wr), Zr(Wr)
      }]
    }
  },
  37439: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Xr,
      g: () => nr
    });
    var mr = or(11297),
      xr = or(25),
      Vr = or(1725),
      Zr = or(37412),
      dr = or(37425);
    const Rr = "bedwarsShopKey";
    let gr = null;

    function Xr(rr, Wr) {
      const or = (0, dr.t)(rr, (rr => (0, Zr.h)(Wr, rr, (0, mr.b)(rr, null))));
      JSON.stringify(or) !== JSON.stringify(gr) && (gr = or, xr.l.Un(Rr, or, !0))
    }

    function nr() {
      return (0, Vr.i)(Rr, gr)
    }
  },
  37425: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => nr,
      d: () => Zr,
      e: () => Vr,
      g: () => Rr,
      i: () => Er,
      m: () => gr,
      q: () => dr,
      r: () => Br,
      t: () => Ur,
      x: () => Sr
    });
    var mr = or(37434),
      xr = or(37412);
    const Vr = {
        columns: 6,
        maxRows: 3
      },
      Zr = {
        columns: 4,
        maxRows: 4
      };

    function dr(rr) {
      return Object.keys(rr).some((Wr => !!rr[Wr].bedwars))
    }

    function Rr(rr) {
      const Wr = [],
        or = [];
      for (const mr of (0, xr.n)(rr)) {
        const xr = rr[mr].bedwars;
        xr ? Wr.push({
          categoryKey: mr,
          tab: xr.tab
        }) : or.push({
          categoryKey: mr,
          tab: null
        })
      }
      return [...Wr, ...or]
    }

    function gr(rr) {
      return Rr(rr).map((rr => {
        let {
          categoryKey: Wr
        } = rr;
        return Wr
      }))
    }

    function Xr(rr, Wr) {
      var or, mr;
      return null !== (or = null === (mr = Rr(rr).find((rr => rr.tab === Wr))) || void 0 === mr ? void 0 : mr.categoryKey) && void 0 !== or ? or : null
    }

    function nr(rr, Wr) {
      const or = rr.bedwars;
      return null !== or && void 0 !== or && or.lost ? "lost" : !1 === rr.canBuy || null !== or && void 0 !== or && or.tiers && or.tiers.owned >= or.tiers.total ? "done" : Wr ? "buy" : "short"
    }

    function Sr(rr) {
      return (0, xr.n)(rr).filter((Wr => {
        var or;
        return !(null !== (or = rr[Wr].bedwars) && void 0 !== or && or.board)
      }))
    }

    function Er(rr) {
      const Wr = [];
      for (const xr of mr.i)
        for (const mr in rr) {
          var or;
          (null === (or = rr[mr].bedwars) || void 0 === or ? void 0 : or.board) === xr && Wr.push({
            stat: xr,
            itemKey: mr
          })
        }
      return Wr
    }

    function Br(rr, Wr) {
      let {
        columns: or
      } = Wr, mr = 1;
      for (const {
          categoryKey: xr,
          tab: Vr
        }
        of Rr(rr)) {
        if (null === Vr) continue;
        const Wr = rr[xr].items,
          Zr = Math.ceil(Sr(Wr).length / or);
        mr = Math.max(mr, Er(Wr).length > 0 ? Zr + 1 : Zr)
      }
      return mr
    }

    function Nr(rr, Wr) {
      const or = Xr(rr, "quickBuy");
      return null !== or && Object.values(rr[or].items).some(Wr)
    }

    function Ur(rr, Wr) {
      if (!dr(rr)) return null;
      const or = function(rr) {
        return null !== Xr(rr, "quickBuy") ? "quickBuy" : null !== Xr(rr, "upgrades") ? "upgrades" : null
      }(rr);
      return {
        opens: or && Xr(rr, or),
        goldDot: Nr(rr, Wr)
      }
    }
  },
  37271: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      e: () => mr
    });
    const mr = "image/jpeg",
      xr = "jpg"
  },
  37280: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      e: () => gr,
      g: () => Xr
    });
    var mr = or(2031),
      xr = or(5559),
      Vr = or(103),
      Zr = or(2106),
      dr = or(37271);

    function Rr() {
      return !(0, Vr.isMobileApp)() || mr.appBridge.supports("photos")
    }
    async function gr(rr) {
      var Wr, or;
      if ((0, Vr.isMobileApp)()) {
        const {
          saved: Wr
        } = await mr.appBridge.request("photos.save", {
          data: await (0, xr.d)(rr),
          mimeType: dr.e
        });
        return Wr ? "saved" : "denied"
      }
      return (0, Vr.isIOS)() && null !== (Wr = (or = navigator).canShare) && void 0 !== Wr && Wr.call(or, {
        files: [rr]
      }) ? Xr(rr) : ((0, Zr.d)(rr, rr.name), "saved")
    }
    async function Xr(rr) {
      try {
        return await navigator.share({
          files: [rr]
        }), "shared"
      } catch (Wr) {
        if (Wr instanceof DOMException && "AbortError" === Wr.name) return "uW";
        if (Wr instanceof DOMException && "NotAllowedError" === Wr.name) return "needsTap";
        throw Wr
      }
    }
  },
  37255: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Br,
      h: () => Nr,
      i: () => Ur,
      j: () => zr
    });
    var mr = or(20),
      xr = or(37214),
      Vr = or(1920),
      Zr = or(37262);
    const dr = 64,
      Rr = 8;
    async function gr(rr) {
      try {
        const Wr = await createImageBitmap(rr, {
          resizeWidth: dr,
          resizeHeight: dr,
          resizeQuality: "high"
        });
        try {
          const rr = document.createElement("canvas");
          rr.width = dr, rr.height = dr;
          const or = rr.getContext("2d", {
            willReadFrequently: !0
          });
          return or.drawImage(Wr, 0, 0, dr, dr),
            function(rr) {
              for (let Wr = 0; Wr < rr.length; Wr += 4)
                if (rr[Wr] > Rr || rr[Wr + 1] > Rr || rr[Wr + 2] > Rr) return !1;
              return !0
            }(or.getImageData(0, 0, dr, dr).data)
        } finally {
          Wr.close()
        }
      } catch (Wr) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Wr), !1
      }
    }
    var Xr = or(37271);
    const nr = 8294400,
      Sr = .92,
      Er = 3;
    class Br extends Error {
      constructor(rr) {
        super(`The photo came out blank ${rr} times`), this.name = "BlankPhotoError"
      }
    }

    function Nr() {
      (0, Vr.f)(), mr.d.set({
        screenshotMode: !0
      })
    }

    function Ur() {
      mr.d.set({
        screenshotMode: !1
      })
    }
    async function zr() {
      const rr = performance.now(),
        Wr = await async function(rr, Wr) {
          let or = 0;
          for (; or < Er;) {
            let xr;
            try {
              xr = await rr()
            } catch (mr) {
              if (0 === or) throw mr;
              return {
                outcome: "failed",
                error: mr,
                blanks: or
              }
            }
            if (!await Wr(xr)) return {
              outcome: "saved",
              blob: xr,
              blanks: or
            };
            or++
          }
          return {
            outcome: "refused",
            blanks: or
          }
        }((async () => {
          const {
            width: rr,
            height: Wr,
            scale: or
          } = function(rr, Wr, or) {
            const mr = Math.max(1, rr),
              xr = Math.max(1, Wr),
              Vr = Math.min(Math.max(1, or), Math.sqrt(nr / (mr * xr)));
            return {
              width: Math.round(mr * Vr),
              height: Math.round(xr * Vr),
              scale: Vr
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await xr.devTools.capturePhoto(rr, Wr, {
            scale: or,
            type: Xr.e,
            quality: Sr
          })).blob
        }), gr);
      if (Wr.blanks > 0) {
        const mr = (0, Zr.b)();
        or.e(316).then((() => or(42450))).then((or => {
          let {
            reportBlankPhoto: xr
          } = or;
          xr(Wr.blanks, Wr.outcome, rr, mr)
        })).catch((rr => {
          console.warn("Screenshot mode: couldn't report a blank photo", rr)
        }))
      }
      switch (Wr.outcome) {
        case "saved":
          return new File([Wr.blob], function(rr) {
            const Wr = rr => String(rr).padStart(2, "0"),
              or = `${rr.getFullYear()}${Wr(rr.getMonth()+1)}${Wr(rr.getDate())}`,
              mr = `${Wr(rr.getHours())}${Wr(rr.getMinutes())}${Wr(rr.getSeconds())}`;
            return `bloxd-${or}-${mr}.${Xr.c}`
          }(new Date), {
            type: Xr.e
          });
        case "refused":
          throw new Br(Wr.blanks);
        case "failed":
          throw Wr.error
      }
    }
  },
  37412: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      h: () => Vr,
      i: () => xr,
      m: () => Rr,
      n: () => Zr
    });
    var mr = or(699);

    function xr(rr, Wr) {
      return !(0, mr.E)(Wr) && !(0, mr.E)(rr) && Wr in rr
    }

    function Vr(rr, Wr, or) {
      var xr, Vr;
      return (isNaN(or) || (0, mr.E)(Wr.currency) || !(0, mr.E)(rr) && Wr.currency in rr && or <= rr[Wr.currency].amount) && (null === (xr = Wr.canBuy) || void 0 === xr || xr) && !(null !== (Vr = Wr.hidden) && void 0 !== Vr && Vr)
    }

    function Zr(rr) {
      return rr ? Object.keys(rr).sort(((Wr, or) => {
        var mr, xr, Vr, Zr;
        const dr = (null !== (mr = null === (xr = rr[or]) || void 0 === xr ? void 0 : xr.sortPriority) && void 0 !== mr ? mr : 0) - (null !== (Vr = null === (Zr = rr[Wr]) || void 0 === Zr ? void 0 : Zr.sortPriority) && void 0 !== Vr ? Vr : 0);
        return 0 !== dr ? dr : Wr.localeCompare(or)
      })) : []
    }
    const dr = 3e3,
      Rr = "openShopOnCategory"
  },
  37530: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr,
      d: () => dr
    });
    var mr = or(68),
      xr = or(6835),
      Vr = or(103),
      Zr = or(2376);

    function dr(rr, Wr, or, Zr) {
      (0, mr.useEffect)((() => {
        var mr;
        const dr = (0, xr.e)();
        if (!Wr || null === dr || (0, Vr.isMobileApp)()) return;
        const Rr = null === (mr = rr.current) || void 0 === mr ? void 0 : mr.querySelector(or);
        return Rr ? dr(Rr, Zr) : void 0
      }), [rr, Wr, or, Zr])
    }

    function Rr(rr) {
      const Wr = (0, mr.useRef)(null);
      return dr(Wr, rr, ".InvenBody", (0, Zr.h)("inventory", (rr => null !== rr.chest)) ? "chest" : "inventory"), Wr
    }
  },
  6835: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      g: () => xr
    });
    let mr = null;

    function xr(rr) {
      mr = rr
    }

    function Vr() {
      return mr
    }
  },
  37486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    const mr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      xr = {
        ...mr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Vr = {
        player: mr,
        store: xr,
        showcase: {
          ...xr,
          target: [0, 1.9, 0]
        }
      }
  },
  37222: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = new Set(["chunkBorders"])
  },
  37214: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      coreDevTools: () => xr,
      devTools: () => Vr
    });
    var mr = or(1443);
    const xr = {
      tools: or(37222).e,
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
    const Vr = new class {
      constructor() {
        this.host = xr
      }
      setHost(rr) {
        this.host = null !== rr && void 0 !== rr ? rr : xr
      }
      supports(rr) {
        return this.host.tools.has(rr)
      }
      downloadScene(rr, Wr) {
        return this.host.downloadScene(rr, Wr)
      }
      setAmbientLightIntensity(rr) {
        return this.host.setAmbientLightIntensity(rr)
      }
      capturePhoto(rr, Wr, or) {
        return this.host.capturePhoto(rr, Wr, or)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, mr.T)((() => {
      Vr.setHost(xr)
    }))
  },
  37478: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => gr
    });
    var mr = or(1856),
      xr = or(37486);

    function Vr(rr) {
      var Wr;
      return {
        ...xr.c.store,
        yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
      }
    }

    function Zr(rr, Wr) {
      rr instanceof Promise ? rr.then(Wr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Wr(rr)
    }
    class dr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Zr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Wr;
        this.view = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.show(rr)
      }
      resize(rr, Wr) {
        var or;
        this.size = {
          width: rr,
          height: Wr
        }, null === (or = this.opened) || void 0 === or || or.resize(rr, Wr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), Zr(rr, (rr => {
          if (this.closed) rr.close();
          else {
            this.opened = rr, null !== this.size && rr.resize(...this.size);
            for (const [Wr, or] of this.cosmetics) rr.setCosmetic(Wr, or);
            null !== this.armour && rr.setArmour(this.armour), this.still && rr.setStill(!0), this.parked && rr.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Wr) {
        var or;
        this.cosmetics.set(rr, Wr), null === (or = this.opened) || void 0 === or || or.setCosmetic(rr, Wr)
      }
      setNametag(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setNametag(rr)
      }
      playEmote(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.playEmote(rr)
      }
      setArmour(rr) {
        var Wr;
        this.armour = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setArmour(rr)
      }
      setParked(rr) {
        var Wr;
        this.parked = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setParked(rr)
      }
      setStill(rr) {
        var Wr;
        this.still = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setStill(rr)
      }
      setOrbit(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Wr;
        await this.ready, await (null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        this.size = or, null === (rr = this.opened) || void 0 === rr || rr.resize(...or)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const gr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new dr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new dr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new dr(this.current().openMobLineup(rr))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Wr) {
        return new Rr(this.current().openCharacter(rr, Wr))
      }
    }
  },
  37476: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr.c,
      f: () => Zr,
      j: () => mr.d
    });
    var mr = or(37478);
    class xr {
      constructor(rr) {
        this.load = rr, this.loaded = null, this.loading = null
      }
      run(rr) {
        return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
          throw this.loading = null, rr
        })), this.loading.then(rr))
      }
    }
    class Vr {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198), or.e(103), or.e(318), or.e(121), or.e(277)]).then((() => or(42472))))), this.characterScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(190), or.e(319), or.e(299), or.e(298), or.e(104), or.e(253), or.e(284), or.e(129), or.e(287), or.e(125), or.e(233), or.e(153), or.e(198), or.e(103), or.e(318), or.e(121), or.e(197)]).then((() => or(43432)))))
      }
      openMob(rr) {
        return this.mobScene.run((Wr => Wr.openMobPreview(rr)))
      }
      openPet(rr) {
        return this.mobScene.run((Wr => Wr.openPetPreview(rr)))
      }
      openMobLineup(rr) {
        return this.mobScene.run((Wr => Wr.openMobLineupPreview(rr)))
      }
      openCharacter(rr, Wr) {
        return this.characterScene.run((or => or.openCharacterPreview(rr, Wr)))
      }
    }

    function Zr(rr) {
      return mr.d.openMobLineup(rr)
    }
    mr.d.setDefaultHost((() => new Vr))
  },
  37262: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      c: () => xr
    });
    let mr = null;

    function xr() {
      mr = performance.now()
    }

    function Vr() {
      return mr
    }
  },
  37434: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      i: () => xr
    });
    const mr = "bedwarsQuickBuy",
      xr = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);