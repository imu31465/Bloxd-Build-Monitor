export const id = 154;
export const ids = [154, 232, 233];
export const modules = {
  35938: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(388),
      sr = tr(35944);

    function Kr(rr, Lr, tr) {
      const Kr = Object.entries(Lr).sort(((rr, Lr) => Lr[1] - rr[1])),
        Cr = (0, pr.Jb)(rr);
      Cr.push(rr ? "\n\n" : "\n");
      for (const [sr, Br] of Kr) {
        var br, kr, Sr;
        const rr = null !== (br = null === tr || void 0 === tr || null === (kr = tr[sr]) || void 0 === kr ? void 0 : kr.icon) && void 0 !== br ? br : `${sr} Enchantment`;
        Cr.push({
          icon: rr,
          style: {
            fontSize: "1.5rem"
          }
        }), Cr.push({
          str: `${sr} ${null!==(Sr=(0,pr.X)(Br))&&void 0!==Sr?Sr:Br}\n`
        })
      }
      Cr.push({
        str: "\n"
      });
      for (const [pr, Br] of Kr) {
        var Rr, Nr, yr, qr;
        const rr = null !== (Rr = null === tr || void 0 === tr || null === (Nr = tr[pr]) || void 0 === Nr ? void 0 : Nr.icon) && void 0 !== Rr ? Rr : `${pr} Enchantment`,
          Lr = null !== (yr = null === tr || void 0 === tr || null === (qr = tr[pr]) || void 0 === qr ? void 0 : qr.description) && void 0 !== yr ? yr : (0, sr.m)(pr);
        Cr.push({
          icon: rr,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Cr.push({
          str: Lr,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Cr.push({
          str: "\n"
        })
      }
      return Cr
    }
  },
  35949: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      e: () => vr,
      h: () => er,
      i: () => kr,
      m: () => Zr,
      o: () => Rr,
      s: () => yr,
      t: () => ar,
      x: () => Nr
    });
    var pr = tr(375),
      sr = tr(674),
      Kr = tr(388),
      Cr = tr(3180),
      br = tr(35938);

    function kr(rr, Lr) {
      var tr;
      let {
        player: pr,
        chestOrCreative: sr
      } = rr;
      var Kr;
      return Lr < pr.length ? null !== (Kr = pr[Lr]) && void 0 !== Kr ? Kr : null : null !== (tr = sr[Lr - pr.length]) && void 0 !== tr ? tr : null
    }

    function Sr(rr) {
      var Lr;
      return null !== (Lr = rr.amount) && void 0 !== Lr ? Lr : 0
    }

    function Rr(rr) {
      return 0 === rr.button || void 0 === rr.button
    }

    function Nr(rr) {
      return !!rr.shiftKey
    }

    function yr(rr) {
      return "touches" in rr || "touch" === rr.pointerType || "pen" === rr.pointerType
    }
    const qr = new Set,
      Br = 50;

    function ar(rr, Lr) {
      var tr;
      const pr = null === (tr = rr[Lr]) || void 0 === tr ? void 0 : tr.displayName;
      return (0, sr.R)(pr) ? "string" !== typeof Lr ? "" : (!qr.has(Lr) && qr.size < Br && (qr.add(Lr), console.warn(`No item called "${Lr}", so its hover shows the name as given`)), Lr) : pr
    }

    function er(rr, Lr, tr) {
      var kr, Sr, Rr, Nr, yr, qr, Br, er, Zr, vr, wr, xr, jr, gr;
      const cr = rr.attributes,
        lr = null !== (kr = null === (Sr = Lr[rr.name]) || void 0 === Sr ? void 0 : Sr.rootName) && void 0 !== kr ? kr : rr.name,
        fr = null !== (Rr = null !== (Nr = cr.customDisplayName) && void 0 !== Nr ? Nr : null === (yr = Lr[rr.name]) || void 0 === yr ? void 0 : yr.displayName) && void 0 !== Rr ? Rr : ar(Lr, lr);
      let ur = fr;
      const Hr = null === (qr = cr.customAttributes) || void 0 === qr ? void 0 : qr.enchantmentTier;
      Hr && (ur = (0, Kr.Jb)(fr, {
        colour: Kr.Bb[Hr]
      }));
      const Er = null !== (Br = null !== (er = null !== (Zr = function(rr, Lr) {
        var tr;
        if (void 0 === rr || null !== (tr = Lr.customAttributes) && void 0 !== tr && tr.author) return rr;
        const sr = (0, pr._b)(rr);
        return sr.every((rr => "string" === typeof rr)) ? rr : sr.map((rr => "string" === typeof rr ? rr : {
          icon: rr.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(cr.customDescription, cr)) && void 0 !== Zr ? Zr : null === (vr = Lr[rr.name]) || void 0 === vr ? void 0 : vr.description) && void 0 !== er ? er : null === (wr = Lr[lr]) || void 0 === wr ? void 0 : wr.description) && void 0 !== Br ? Br : "";
      let Yr = Er;
      if (null !== (xr = cr.customAttributes) && void 0 !== xr && xr.enchantments) Yr = (0, br.c)(Er, cr.customAttributes.enchantments, cr.customAttributes.enchantmentData);
      else if (tr[lr]) Yr = (0, Kr.Jb)(Er), Yr.push({
        str: "\n"
      }), Yr.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (jr = cr.customAttributes) && void 0 !== jr && jr.mobSettings) {
        var Fr, ir;
        const rr = cr.customAttributes.mobSettings;
        var nr, Dr;
        if (Yr = [], (0, sr.R)(cr.customAttributes.health) || (Yr.push({
            str: "\n"
          }), Yr.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Yr.push({
            str: " "
          }), Yr.push({
            str: cr.customAttributes.health.toString()
          }), (0, sr.R)(rr.maxHealth) || (Yr.push({
            str: "/"
          }), Yr.push({
            str: rr.maxHealth.toString()
          }))), !(0, sr.R)(rr.attackDamage) && rr.attackDamage > 0 && (Yr.push({
            str: "\n"
          }), Yr.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Yr.push({
            str: " "
          }), Yr.push({
            str: rr.attackDamage.toString()
          })), !(0, sr.R)(rr.secondaryAttackDamage) && rr.secondaryAttackDamage > 0 && (Yr.push({
            str: "\n"
          }), Yr.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Yr.push({
            str: " "
          }), Yr.push({
            str: rr.secondaryAttackDamage.toString()
          })), (0, sr.R)(rr.baseRunningSpeed) || (Yr.push({
            str: "\n"
          }), Yr.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Yr.push({
            str: " "
          }), Yr.push({
            str: rr.baseRunningSpeed.toFixed(2)
          })), "Saddled" === rr.metaInfo) Yr.push({
          str: "\n"
        }), Yr.push({
          str: {
            translationKey: "general:has"
          }
        }), Yr.push({
          str: " "
        }), Yr.push({
          icon: null !== (nr = null === (Dr = rr.tameInfo) || void 0 === Dr ? void 0 : Dr.saddleItemName) && void 0 !== nr ? nr : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Yr.push({
            str: "\n"
          }), Yr.push({
            str: "\n"
          }), rr.petInfo && null !== (Fr = rr.tameInfo) && void 0 !== Fr && Fr.supportsFriendship) {
          const Lr = Cr.e.getIconsFromFriendshipPoints(rr.petInfo.friendshipPoints);
          for (const rr of Lr) Yr.push({
            icon: rr,
            style: {
              fontSize: "1.5em"
            }
          });
          Yr.push({
            str: "\n"
          });
          const tr = Cr.e.getMobHungerLevel(rr.petInfo.lastFedAt);
          for (const rr of Cr.e.hungerLevelIcons[tr]) Yr.push({
            icon: rr,
            style: {
              fontSize: "1.5em"
            }
          });
          Yr.push({
            str: " "
          }), Yr.push({
            str: Cr.e.hungerLevelTranslations[tr],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (rr.tameInfo && null !== (ir = rr.tameInfo) && void 0 !== ir && ir.supportsFriendship) {
          var Tr, Jr;
          let Lr = null !== (Tr = rr.tameInfo.likedFoods) && void 0 !== Tr ? Tr : [];
          Yr.push({
            str: "\n"
          }), Yr.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Cr.e.feedTextColours[Cr.e.MobFoodType.Superliked]
            }
          }), Yr.push({
            str: " "
          }), null !== (Jr = rr.petInfo) && void 0 !== Jr && Jr.superlikedFoodKnown ? (Yr.push({
            icon: rr.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Lr = Lr.filter((Lr => Lr !== rr.petInfo.superlikedFood))) : Yr.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Yr.push({
            str: "\n"
          }), Yr.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Cr.e.feedTextColours[Cr.e.MobFoodType.Liked]
            }
          }), Yr.push({
            str: " "
          });
          for (const rr of Lr) Yr.push({
            icon: rr,
            style: {
              fontSize: "1.5em"
            }
          });
          Yr.push({
            str: "\n"
          }), Yr.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Cr.e.feedTextColours[Cr.e.MobFoodType.Neutral]
            }
          }), Yr.push({
            str: " "
          });
          for (const tr of null !== (Wr = rr.tameInfo.neutralFoods) && void 0 !== Wr ? Wr : []) {
            var Wr;
            Yr.push({
              icon: tr,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Yr.push({
            str: "\n"
          }), Yr.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Cr.e.feedTextColours[Cr.e.MobFoodType.Disliked]
            }
          }), Yr.push({
            str: " "
          });
          for (const tr of null !== (Pr = rr.tameInfo.dislikedFoods) && void 0 !== Pr ? Pr : []) {
            var Pr;
            Yr.push({
              icon: tr,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Yr.length > 0 ? (Yr.shift(), Yr.unshift(...(0, Kr.Jb)(Er))) : Yr = (0, Kr.Jb)(Er)
      }
      return {
        name: ur,
        desc: Yr,
        fontStyle: null !== (gr = cr.customAttributes) && void 0 !== gr && gr.author ? "italic" : "normal"
      }
    }

    function Zr(rr, Lr, tr, pr) {
      const sr = kr(rr, tr),
        Kr = kr(rr, pr);
      if (!sr) return !1;
      const Cr = Lr[sr.name].armourReduction,
        br = Lr[Kr.name].armourReduction;
      if (br === Cr) {
        var Sr, Rr, Nr, yr;
        const rr = null !== (Sr = null === (Rr = sr.attributes.customAttributes) || void 0 === Rr ? void 0 : Rr.enchantmentTier) && void 0 !== Sr ? Sr : "Tier 0",
          Lr = null !== (Nr = null === (yr = Kr.attributes.customAttributes) || void 0 === yr ? void 0 : yr.enchantmentTier) && void 0 !== Nr ? Nr : "Tier 0";
        return parseInt(rr.replace("Tier ", "")) >= parseInt(Lr.replace("Tier ", ""))
      }
      return Cr > br
    }

    function vr(rr) {
      let Lr;
      if ("number" === typeof rr) {
        const tr = document.querySelector(`[data-inven-idx="${rr}"]`);
        if (!tr) return null;
        Lr = tr.getBoundingClientRect()
      } else Lr = rr.getBoundingClientRect();
      return {
        x: Lr.left + Lr.width / 2,
        y: Lr.top + Lr.height / 2
      }
    }
  },
  35831: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => er,
      g: () => Zr,
      k: () => vr
    });
    var pr = tr(72),
      sr = tr(5427),
      Kr = tr(1317),
      Cr = tr(4030),
      br = tr(1678),
      kr = tr(1423);

    function Sr(rr) {
      let {
        text: Lr
      } = rr;
      const {
        t: tr
      } = (0, Kr.z)(), [pr, Sr] = (0, Cr.j)();
      return (0, kr.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, kr.jsx)("div", {
          className: "CopyTextRowText",
          children: Lr
        }), (0, kr.jsx)(br.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, sr.c)(Lr).catch((rr => {
              console.error("Failed to copy text:", rr)
            })), Sr()
          },
          disabled: pr,
          children: tr(pr ? "general:copied" : "general:copy")
        })]
      })
    }
    var Rr = tr(1504),
      Nr = tr(5671),
      yr = tr(3516),
      qr = tr(107),
      Br = tr(2282),
      ar = tr(1548);

    function er(rr) {
      let {
        show: Lr,
        onClose: tr
      } = rr;
      const {
        requestedGameNameWithVariation: pr,
        lobbyName: sr,
        shownLobbyName: Kr
      } = (0, Br.i)("connectedGame"), Cr = (0, yr.e)(pr, sr, !1);
      return qr.featureFlags.canUseInviteLinks && (0, kr.jsx)(Nr.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Lr,
        close: tr,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, kr.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, kr.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, kr.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, kr.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Cr ? (0, kr.jsx)(ar.e, {}) : Cr, (0, kr.jsx)("br", {}), "Lobby Name: ", Kr, (0, kr.jsx)("br", {}), (0, kr.jsx)("br", {}), (0, kr.jsx)("br", {}), (0, kr.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, kr.jsx)(Zr, {})]
        })
      })
    }

    function Zr() {
      var rr;
      const Lr = null !== (rr = vr(qr.featureFlags.canUseInviteLinks)) && void 0 !== rr ? rr : "Loading Link...";
      return qr.featureFlags.canUseInviteLinks && (0, kr.jsx)(Sr, {
        text: Lr
      })
    }

    function vr(rr) {
      const [Lr, tr] = (0, pr.useState)(null);
      return (0, pr.useEffect)((() => {
        if (!rr) return;
        let Lr = !0;
        return (0, Rr.v)().then((rr => {
          Lr && tr(rr)
        })).catch((rr => {
          console.error("Failed to get invite link:", rr)
        })), () => {
          Lr = !1
        }
      }), [rr]), Lr
    }
  },
  35913: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(2282),
      br = tr(1423);

    function kr(rr) {
      const Lr = Math.floor(rr / 3600),
        tr = Math.floor(rr % 3600 / 60),
        pr = Math.floor(rr % 60),
        sr = `${tr.toString().padStart(2,"0")}:${pr.toString().padStart(2,"0")}`;
      return Lr > 0 ? `${Lr}:${sr}` : sr
    }
    const Sr = (0, pr.memo)((function(rr) {
      let {
        className: Lr
      } = rr;
      const {
        recording: tr,
        clipping: pr,
        seconds: sr
      } = (0, Cr.i)("replayRecorder");
      return tr || pr ? (0, br.jsxs)("div", {
        className: Kr()("RecordingIndicator", {
          RecordingIndicatorClipping: !tr
        }, Lr),
        "data-camera-keeper": "",
        children: [(0, br.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, br.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: tr ? "REC" : "CLIP"
        }), tr && (0, br.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: kr(sr)
        })]
      }) : null
    }))
  },
  36051: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1423);
    const Cr = 21,
      br = 2 * Math.PI * Cr;

    function kr(rr) {
      let {
        tier: Lr,
        state: tr,
        progress: pr,
        size: kr = "large"
      } = rr;
      const Sr = sr()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === kr,
        SeasonPassTierNodeLarge: "large" === kr,
        SeasonPassTierNodeReached: "reached" === tr,
        SeasonPassTierNodeEarning: "earning" === tr
      });
      if ("earning" !== tr || "large" === kr) return (0, Kr.jsx)("span", {
        className: Sr,
        children: (0, Kr.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Lr
        })
      });
      const Rr = Math.max(0, Math.min(1, pr));
      return (0, Kr.jsxs)("span", {
        className: Sr,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Rr),
        children: [(0, Kr.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Kr.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Kr.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Cr
          }), (0, Kr.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Cr,
            strokeDasharray: `${Rr*br} ${br}`,
            transform: "rotate(-90 28 28)"
          }), (0, Kr.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Kr.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Lr
        })]
      })
    }
  },
  7860: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(50);

    function Kr(rr, Lr) {
      var tr;
      const [Kr, Cr] = (0, pr.useState)(null !== (tr = sr.h.getItem(rr)) && void 0 !== tr ? tr : Lr);
      return [Kr, Lr => {
        sr.h.setItem(rr, Lr), Cr(Lr)
      }]
    }
  },
  35970: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      e: () => Nr
    });
    var pr = tr(10199),
      sr = tr(33),
      Kr = tr(1669),
      Cr = tr(35952),
      br = tr(35967);
    const kr = "bedwarsShopKey";
    let Sr = null;

    function Rr(rr, Lr) {
      const tr = (0, br.w)(rr, (rr => (0, Cr.f)(Lr, rr, (0, pr.b)(rr, null))));
      JSON.stringify(tr) !== JSON.stringify(Sr) && (Sr = tr, sr.l.qN(kr, tr, !0))
    }

    function Nr() {
      return (0, Kr.g)(kr, Sr)
    }
  },
  35967: (rr, Lr, tr) => {
    tr.d(Lr, {
      h: () => Kr,
      e: () => Cr,
      j: () => kr,
      n: () => yr,
      o: () => br,
      s: () => qr,
      w: () => ar,
      A: () => Nr,
      B: () => Rr
    });
    const pr = ["damage", "protection", "generator"];
    var sr = tr(35952);
    const Kr = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      Cr = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function br(rr) {
      const Lr = Object.keys(rr);
      return Lr.length > 0 && Lr.every((Lr => !!rr[Lr].bedwars))
    }

    function kr(rr) {
      const Lr = [];
      for (const tr of (0, sr.o)(rr)) {
        const pr = rr[tr].bedwars;
        pr && Lr.push({
          categoryKey: tr,
          tab: pr.tab
        })
      }
      return Lr
    }

    function Sr(rr, Lr) {
      var tr, pr;
      return null !== (tr = null === (pr = kr(rr).find((rr => rr.tab === Lr))) || void 0 === pr ? void 0 : pr.categoryKey) && void 0 !== tr ? tr : null
    }

    function Rr(rr, Lr) {
      const tr = rr.bedwars;
      return null !== tr && void 0 !== tr && tr.lost ? "lost" : !1 === rr.canBuy || null !== tr && void 0 !== tr && tr.tiers && tr.tiers.owned >= tr.tiers.total ? "done" : Lr ? "buy" : "short"
    }

    function Nr(rr) {
      return (0, sr.o)(rr).filter((Lr => {
        var tr;
        return !(null !== (tr = rr[Lr].bedwars) && void 0 !== tr && tr.board)
      }))
    }

    function yr(rr) {
      const Lr = [];
      for (const sr of pr)
        for (const pr in rr) {
          var tr;
          const Kr = rr[pr].bedwars;
          (null === Kr || void 0 === Kr || null === (tr = Kr.board) || void 0 === tr ? void 0 : tr.stat) === sr && Kr.tiers && Lr.push({
            stat: sr,
            itemKey: pr,
            prices: Kr.board.prices,
            owned: Kr.tiers.owned
          })
        }
      return Lr
    }

    function qr(rr, Lr) {
      let {
        columns: tr,
        boardRows: pr
      } = Lr, sr = 1;
      for (const {
          categoryKey: Kr
        }
        of kr(rr)) {
        const Lr = rr[Kr].items,
          Cr = Math.ceil(Nr(Lr).length / tr);
        sr = Math.max(sr, yr(Lr).length > 0 ? Cr + pr : Cr)
      }
      return sr
    }

    function Br(rr, Lr) {
      const tr = Sr(rr, "quickBuy");
      return null !== tr && Object.values(rr[tr].items).some(Lr)
    }

    function ar(rr, Lr) {
      if (!br(rr)) return null;
      const tr = function(rr) {
        return null !== Sr(rr, "quickBuy") ? "quickBuy" : null !== Sr(rr, "upgrades") ? "upgrades" : null
      }(rr);
      return {
        opens: tr && Sr(rr, tr),
        goldDot: Br(rr, Lr)
      }
    }
  },
  35842: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      e: () => pr
    });
    const pr = "image/jpeg",
      sr = "jpg"
  },
  35848: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr,
      e: () => Sr,
      f: () => Rr
    });
    var pr = tr(1928),
      sr = tr(4766),
      Kr = tr(107),
      Cr = tr(2017),
      br = tr(35842);

    function kr() {
      return !(0, Kr.isMobileApp)() || pr.b.supports("photos")
    }
    async function Sr(rr) {
      var Lr, tr;
      if ((0, Kr.isMobileApp)()) {
        const {
          saved: Lr
        } = await pr.b.request("photos.save", {
          data: await (0, sr.i)(rr),
          mimeType: br.e
        });
        return Lr ? "saved" : "denied"
      }
      return (0, Kr.isIOS)() && null !== (Lr = (tr = navigator).canShare) && void 0 !== Lr && Lr.call(tr, {
        files: [rr]
      }) ? Rr(rr) : ((0, Cr.b)(rr, rr.name), "saved")
    }
    async function Rr(rr) {
      try {
        return await navigator.share({
          files: [rr]
        }), "shared"
      } catch (Lr) {
        if (Lr instanceof DOMException && "AbortError" === Lr.name) return "Dr";
        if (Lr instanceof DOMException && "NotAllowedError" === Lr.name) return "needsTap";
        throw Lr
      }
    }
  },
  35834: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Br,
      i: () => ar,
      l: () => er,
      o: () => Zr
    });
    var pr = tr(26),
      sr = tr(35808),
      Kr = tr(1864),
      Cr = tr(35840);
    const br = 64,
      kr = 8;
    async function Sr(rr) {
      try {
        const Lr = await createImageBitmap(rr, {
          resizeWidth: br,
          resizeHeight: br,
          resizeQuality: "high"
        });
        try {
          const rr = document.createElement("canvas");
          rr.width = br, rr.height = br;
          const tr = rr.getContext("2d", {
            willReadFrequently: !0
          });
          return tr.drawImage(Lr, 0, 0, br, br),
            function(rr) {
              for (let Lr = 0; Lr < rr.length; Lr += 4)
                if (rr[Lr] > kr || rr[Lr + 1] > kr || rr[Lr + 2] > kr) return !1;
              return !0
            }(tr.getImageData(0, 0, br, br).data)
        } finally {
          Lr.close()
        }
      } catch (Lr) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Lr), !1
      }
    }
    var Rr = tr(35842);
    const Nr = 8294400,
      yr = .92,
      qr = 3;
    class Br extends Error {
      constructor(rr) {
        super(`The photo came out blank ${rr} times`), this.name = "BlankPhotoError"
      }
    }

    function ar() {
      (0, Kr.h)(), pr.d.set({
        screenshotMode: !0
      })
    }

    function er() {
      pr.d.set({
        screenshotMode: !1
      })
    }
    async function Zr() {
      const rr = performance.now(),
        Lr = await async function(rr, Lr) {
          let tr = 0;
          for (; tr < qr;) {
            let sr;
            try {
              sr = await rr()
            } catch (pr) {
              if (0 === tr) throw pr;
              return {
                outcome: "failed",
                error: pr,
                blanks: tr
              }
            }
            if (!await Lr(sr)) return {
              outcome: "saved",
              blob: sr,
              blanks: tr
            };
            tr++
          }
          return {
            outcome: "refused",
            blanks: tr
          }
        }((async () => {
          const {
            width: rr,
            height: Lr,
            scale: tr
          } = function(rr, Lr, tr) {
            const pr = Math.max(1, rr),
              sr = Math.max(1, Lr),
              Kr = Math.min(Math.max(1, tr), Math.sqrt(Nr / (pr * sr)));
            return {
              width: Math.round(pr * Kr),
              height: Math.round(sr * Kr),
              scale: Kr
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await sr.devTools.capturePhoto(rr, Lr, {
            scale: tr,
            type: Rr.e,
            quality: yr
          })).blob
        }), Sr);
      if (Lr.blanks > 0) {
        const pr = (0, Cr.d)();
        tr.e(322).then((() => tr(43663))).then((tr => {
          let {
            reportBlankPhoto: sr
          } = tr;
          sr(Lr.blanks, Lr.outcome, rr, pr)
        })).catch((rr => {
          console.warn("Screenshot mode: couldn't report a blank photo", rr)
        }))
      }
      switch (Lr.outcome) {
        case "saved":
          return new File([Lr.blob], function(rr) {
            const Lr = rr => String(rr).padStart(2, "0"),
              tr = `${rr.getFullYear()}${Lr(rr.getMonth()+1)}${Lr(rr.getDate())}`,
              pr = `${Lr(rr.getHours())}${Lr(rr.getMinutes())}${Lr(rr.getSeconds())}`;
            return `bloxd-${tr}-${pr}.${Rr.b}`
          }(new Date), {
            type: Rr.e
          });
        case "refused":
          throw new Br(Lr.blanks);
        case "failed":
          throw Lr.error
      }
    }
  },
  35952: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Kr,
      i: () => sr,
      k: () => kr,
      o: () => Cr
    });
    var pr = tr(674);

    function sr(rr, Lr) {
      return !(0, pr.R)(Lr) && !(0, pr.R)(rr) && Lr in rr
    }

    function Kr(rr, Lr, tr) {
      var sr, Kr;
      return (isNaN(tr) || (0, pr.R)(Lr.currency) || !(0, pr.R)(rr) && Lr.currency in rr && tr <= rr[Lr.currency].amount) && (null === (sr = Lr.canBuy) || void 0 === sr || sr) && !(null !== (Kr = Lr.hidden) && void 0 !== Kr && Kr)
    }

    function Cr(rr) {
      return rr ? Object.keys(rr).sort(((Lr, tr) => {
        var pr, sr, Kr, Cr;
        const br = (null !== (pr = null === (sr = rr[tr]) || void 0 === sr ? void 0 : sr.sortPriority) && void 0 !== pr ? pr : 0) - (null !== (Kr = null === (Cr = rr[Lr]) || void 0 === Cr ? void 0 : Cr.sortPriority) && void 0 !== Kr ? Kr : 0);
        return 0 !== br ? br : Lr.localeCompare(tr)
      })) : []
    }
    const br = 3e3,
      kr = "openShopOnCategory"
  },
  35811: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    const pr = new Set(["chunkBorders"])
  },
  35808: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      ALL_DEV_TOOLS: () => Cr,
      coreDevTools: () => Sr,
      devTools: () => kr
    });
    var pr = tr(693),
      sr = tr(1437),
      Kr = tr(35811);
    const Cr = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function br() {
      const {
        noaDevTools: rr
      } = await tr.e(284).then((() => tr(43656)));
      return rr
    }
    const kr = new class {
        constructor() {
          this.loadHost = br, this.tools = Cr
        }
        setHost(rr) {
          this.tools = null === rr ? Cr : rr.tools, this.loadHost = null === rr ? br : async () => rr
        }
        supports(rr) {
          return this.tools.has(rr)
        }
        async downloadScene(rr, Lr) {
          const tr = await this.loadHost();
          await tr.downloadScene(rr, Lr)
        }
        async setAmbientLightIntensity(rr) {
          const Lr = await this.loadHost();
          await Lr.setAmbientLightIntensity(rr)
        }
        async capturePhoto(rr, Lr, tr) {
          return (await this.loadHost()).capturePhoto(rr, Lr, tr)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Sr = {
        tools: Kr.b,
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
    pr.E && kr.setHost(Sr), (0, sr.M)((() => {
      kr.setHost(Sr)
    }))
  },
  36017: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => sr,
      k: () => Nr
    });
    var pr = tr(1781);

    function sr(rr) {
      var Lr;
      return {
        ...br.store,
        yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
      }
    }
    const Kr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Cr = {
        ...Kr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      br = {
        player: Kr,
        store: Cr,
        showcase: {
          ...Cr,
          target: [0, 1.9, 0]
        }
      };

    function kr(rr, Lr) {
      rr instanceof Promise ? rr.then(Lr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Lr(rr)
    }
    class Sr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Lr;
        this.view = rr, null === (Lr = this.opened) || void 0 === Lr || Lr.show(rr)
      }
      resize(rr, Lr) {
        var tr;
        this.size = {
          width: rr,
          height: Lr
        }, null === (tr = this.opened) || void 0 === tr || tr.resize(rr, Lr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Lr) {
        var tr;
        null === (tr = this.opened) || void 0 === tr || tr.setCosmetic(rr, Lr)
      }
      setNametag(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setNametag(rr)
      }
      playEmote(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.playEmote(rr)
      }
      setOrbit(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Lr;
        await this.ready, await (null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        this.size = tr, null === (rr = this.opened) || void 0 === rr || rr.resize(...tr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const Nr = new class {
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
        return new Sr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new Sr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new Sr(this.current().openMobLineup(rr))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Lr) {
        return new Rr(this.current().openCharacter(rr, Lr))
      }
    }
  },
  36010: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.e,
      g: () => pr.g,
      i: () => pr.k
    });
    var pr = tr(36017);
    class sr {
      constructor(rr) {
        this.load = rr, this.loaded = null, this.loading = null
      }
      run(rr) {
        return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
          throw this.loading = null, rr
        })), this.loading.then(rr))
      }
    }
    class Kr {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291), tr.e(306), tr.e(309), tr.e(95), tr.e(268), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(94), tr.e(186)]).then((() => tr(43676))))), this.characterScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(177), tr.e(275), tr.e(291), tr.e(306), tr.e(309), tr.e(95), tr.e(236), tr.e(268), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(94), tr.e(292), tr.e(185)]).then((() => tr(43782)))))
      }
      openMob(rr) {
        return this.mobScene.run((Lr => Lr.openMobPreview(rr)))
      }
      openPet(rr) {
        return this.mobScene.run((Lr => Lr.openPetPreview(rr)))
      }
      openMobLineup(rr) {
        return this.mobScene.run((Lr => Lr.openMobLineupPreview(rr)))
      }
      openCharacter(rr, Lr) {
        return this.characterScene.run((tr => tr.openCharacterPreview(rr, Lr)))
      }
    }
    pr.k.setDefaultHost((() => new Kr))
  },
  35840: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      g: () => sr
    });
    let pr = null;

    function sr() {
      pr = performance.now()
    }

    function Kr() {
      return pr
    }
  },
  36044: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      e: () => Rr,
      i: () => Nr,
      k: () => Sr,
      o: () => kr
    });
    var pr = tr(1378),
      sr = tr(3846),
      Kr = tr(1781);
    const Cr = pr.t.filter((rr => !Kr.g.includes(rr)));

    function br(rr, Lr) {
      return Cr.includes(rr) && "string" === typeof Lr && (0, sr.f)(rr, Lr)
    }

    function kr(rr) {
      const Lr = {};
      for (const tr of Cr) {
        const pr = rr[tr];
        void 0 !== pr && br(tr, pr) && (Lr[tr] = pr)
      }
      return Lr
    }

    function Sr(rr) {
      return 0 === Object.keys(rr).length
    }

    function Rr(rr, Lr) {
      return Object.entries(rr).every((rr => {
        let [tr, pr] = rr;
        return Lr[tr] === pr
      }))
    }

    function Nr(rr, Lr) {
      return Rr(rr, Lr) && Rr(Lr, rr)
    }

    function yr(rr, Lr, tr) {
      return rr.some(((rr, pr) => pr !== tr && !Sr(rr) && Nr(rr, Lr)))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);