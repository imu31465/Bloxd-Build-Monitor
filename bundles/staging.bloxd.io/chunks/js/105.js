export const id = 105;
export const ids = [105, 255, 256];
export const modules = {
  37476: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx
    });
    var Kx = Hx(468),
      rx = Hx(37483);

    function vx(xx, Ex, Hx) {
      const vx = Object.entries(Ex).sort(((xx, Ex) => Ex[1] - xx[1])),
        Bx = (0, Kx.sb)(xx);
      Bx.push(xx ? "\n\n" : "\n");
      for (const [rx, Zx] of vx) {
        var ox, fx, cx;
        const xx = null !== (ox = null === Hx || void 0 === Hx || null === (fx = Hx[rx]) || void 0 === fx ? void 0 : fx.icon) && void 0 !== ox ? ox : `${rx} Enchantment`;
        Bx.push({
          icon: xx,
          style: {
            fontSize: "1.5rem"
          }
        }), Bx.push({
          str: `${rx} ${null!==(cx=(0,Kx.K)(Zx))&&void 0!==cx?cx:Zx}\n`
        })
      }
      Bx.push({
        str: "\n"
      });
      for (const [Kx, Zx] of vx) {
        var Tx, px, hx, Px;
        const xx = null !== (Tx = null === Hx || void 0 === Hx || null === (px = Hx[Kx]) || void 0 === px ? void 0 : px.icon) && void 0 !== Tx ? Tx : `${Kx} Enchantment`,
          Ex = null !== (hx = null === Hx || void 0 === Hx || null === (Px = Hx[Kx]) || void 0 === Px ? void 0 : Px.description) && void 0 !== hx ? hx : (0, rx.f)(Kx);
        Bx.push({
          icon: xx,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Bx.push({
          str: Ex,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Bx.push({
          str: "\n"
        })
      }
      return Bx
    }
  },
  37487: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => jx,
      D: () => px,
      c: () => cx,
      f: () => dx,
      j: () => Yx,
      n: () => fx,
      r: () => Sx,
      v: () => Tx,
      w: () => hx
    });
    var Kx = Hx(452),
      rx = Hx(735),
      vx = Hx(468),
      Bx = Hx(3712),
      ox = Hx(37476);

    function fx(xx, Ex) {
      var Hx;
      let {
        player: Kx,
        chestOrCreative: rx
      } = xx;
      var vx;
      return Ex < Kx.length ? null !== (vx = Kx[Ex]) && void 0 !== vx ? vx : null : null !== (Hx = rx[Ex - Kx.length]) && void 0 !== Hx ? Hx : null
    }

    function cx(xx) {
      var Ex;
      return null !== (Ex = xx.amount) && void 0 !== Ex ? Ex : 0
    }

    function Tx(xx) {
      return 0 === xx.button || void 0 === xx.button
    }

    function px(xx) {
      return !!xx.shiftKey
    }

    function hx(xx) {
      return "touches" in xx || "touch" === xx.pointerType || "pen" === xx.pointerType
    }
    const Px = new Set,
      Zx = 50;

    function jx(xx, Ex) {
      var Hx;
      const Kx = null === (Hx = xx[Ex]) || void 0 === Hx ? void 0 : Hx.displayName;
      return (0, rx.F)(Kx) ? "string" !== typeof Ex ? "" : (!Px.has(Ex) && Px.size < Zx && (Px.add(Ex), console.warn(`No item called "${Ex}", so its hover shows the name as given`)), Ex) : Kx
    }

    function Yx(xx, Ex, Hx) {
      var fx, cx, Tx, px, hx, Px, Zx, Yx, Sx, dx, Gx, ux, ax, Rx;
      const tx = xx.attributes,
        Ax = null !== (fx = null === (cx = Ex[xx.name]) || void 0 === cx ? void 0 : cx.rootName) && void 0 !== fx ? fx : xx.name,
        bx = null !== (Tx = null !== (px = tx.customDisplayName) && void 0 !== px ? px : null === (hx = Ex[xx.name]) || void 0 === hx ? void 0 : hx.displayName) && void 0 !== Tx ? Tx : jx(Ex, Ax);
      let Qx = bx;
      const nx = null === (Px = tx.customAttributes) || void 0 === Px ? void 0 : Px.enchantmentTier;
      nx && (Qx = (0, vx.sb)(bx, {
        colour: vx.mb[nx]
      }));
      const wx = null !== (Zx = null !== (Yx = null !== (Sx = function(xx, Ex) {
        var Hx;
        if (void 0 === xx || null !== (Hx = Ex.customAttributes) && void 0 !== Hx && Hx.author) return xx;
        const rx = (0, Kx.hc)(xx);
        return rx.every((xx => "string" === typeof xx)) ? xx : rx.map((xx => "string" === typeof xx ? xx : {
          icon: xx.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(tx.customDescription, tx)) && void 0 !== Sx ? Sx : null === (dx = Ex[xx.name]) || void 0 === dx ? void 0 : dx.description) && void 0 !== Yx ? Yx : null === (Gx = Ex[Ax]) || void 0 === Gx ? void 0 : Gx.description) && void 0 !== Zx ? Zx : "";
      let Dx = wx;
      if (null !== (ux = tx.customAttributes) && void 0 !== ux && ux.enchantments) Dx = (0, ox.d)(wx, tx.customAttributes.enchantments, tx.customAttributes.enchantmentData);
      else if (Hx[Ax]) Dx = (0, vx.sb)(wx), Dx.push({
        str: "\n"
      }), Dx.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (ax = tx.customAttributes) && void 0 !== ax && ax.mobSettings) {
        var Fx, Xx;
        const xx = tx.customAttributes.mobSettings;
        var qx, gx;
        if (Dx = [], (0, rx.F)(tx.customAttributes.health) || (Dx.push({
            str: "\n"
          }), Dx.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Dx.push({
            str: " "
          }), Dx.push({
            str: tx.customAttributes.health.toString()
          }), (0, rx.F)(xx.maxHealth) || (Dx.push({
            str: "/"
          }), Dx.push({
            str: xx.maxHealth.toString()
          }))), !(0, rx.F)(xx.attackDamage) && xx.attackDamage > 0 && (Dx.push({
            str: "\n"
          }), Dx.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Dx.push({
            str: " "
          }), Dx.push({
            str: xx.attackDamage.toString()
          })), !(0, rx.F)(xx.secondaryAttackDamage) && xx.secondaryAttackDamage > 0 && (Dx.push({
            str: "\n"
          }), Dx.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Dx.push({
            str: " "
          }), Dx.push({
            str: xx.secondaryAttackDamage.toString()
          })), (0, rx.F)(xx.baseRunningSpeed) || (Dx.push({
            str: "\n"
          }), Dx.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Dx.push({
            str: " "
          }), Dx.push({
            str: xx.baseRunningSpeed.toFixed(2)
          })), "Saddled" === xx.metaInfo) Dx.push({
          str: "\n"
        }), Dx.push({
          str: {
            translationKey: "general:has"
          }
        }), Dx.push({
          str: " "
        }), Dx.push({
          icon: null !== (qx = null === (gx = xx.tameInfo) || void 0 === gx ? void 0 : gx.saddleItemName) && void 0 !== qx ? qx : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Dx.push({
            str: "\n"
          }), Dx.push({
            str: "\n"
          }), xx.petInfo && null !== (Fx = xx.tameInfo) && void 0 !== Fx && Fx.supportsFriendship) {
          const Ex = Bx.c.getIconsFromFriendshipPoints(xx.petInfo.friendshipPoints);
          for (const xx of Ex) Dx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          Dx.push({
            str: "\n"
          });
          const Hx = Bx.c.getMobHungerLevel(xx.petInfo.lastFedAt);
          for (const xx of Bx.c.hungerLevelIcons[Hx]) Dx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          Dx.push({
            str: " "
          }), Dx.push({
            str: Bx.c.hungerLevelTranslations[Hx],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (xx.tameInfo && null !== (Xx = xx.tameInfo) && void 0 !== Xx && Xx.supportsFriendship) {
          var Vx, Ix;
          let Ex = null !== (Vx = xx.tameInfo.likedFoods) && void 0 !== Vx ? Vx : [];
          Dx.push({
            str: "\n"
          }), Dx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Bx.c.feedTextColours[Bx.c.MobFoodType.Superliked]
            }
          }), Dx.push({
            str: " "
          }), null !== (Ix = xx.petInfo) && void 0 !== Ix && Ix.superlikedFoodKnown ? (Dx.push({
            icon: xx.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Ex = Ex.filter((Ex => Ex !== xx.petInfo.superlikedFood))) : Dx.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Dx.push({
            str: "\n"
          }), Dx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Bx.c.feedTextColours[Bx.c.MobFoodType.Liked]
            }
          }), Dx.push({
            str: " "
          });
          for (const xx of Ex) Dx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          Dx.push({
            str: "\n"
          }), Dx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Bx.c.feedTextColours[Bx.c.MobFoodType.Neutral]
            }
          }), Dx.push({
            str: " "
          });
          for (const Hx of null !== (lx = xx.tameInfo.neutralFoods) && void 0 !== lx ? lx : []) {
            var lx;
            Dx.push({
              icon: Hx,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Dx.push({
            str: "\n"
          }), Dx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Bx.c.feedTextColours[Bx.c.MobFoodType.Disliked]
            }
          }), Dx.push({
            str: " "
          });
          for (const Hx of null !== (yx = xx.tameInfo.dislikedFoods) && void 0 !== yx ? yx : []) {
            var yx;
            Dx.push({
              icon: Hx,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Dx.length > 0 ? (Dx.shift(), Dx.unshift(...(0, vx.sb)(wx))) : Dx = (0, vx.sb)(wx)
      }
      return {
        name: Qx,
        desc: Dx,
        fontStyle: null !== (Rx = tx.customAttributes) && void 0 !== Rx && Rx.author ? "italic" : "normal"
      }
    }

    function Sx(xx, Ex, Hx, Kx) {
      const rx = fx(xx, Hx),
        vx = fx(xx, Kx);
      if (!rx) return !1;
      const Bx = Ex[rx.name].armourReduction,
        ox = Ex[vx.name].armourReduction;
      if (ox === Bx) {
        var cx, Tx, px, hx;
        const xx = null !== (cx = null === (Tx = rx.attributes.customAttributes) || void 0 === Tx ? void 0 : Tx.enchantmentTier) && void 0 !== cx ? cx : "Tier 0",
          Ex = null !== (px = null === (hx = vx.attributes.customAttributes) || void 0 === hx ? void 0 : hx.enchantmentTier) && void 0 !== px ? px : "Tier 0";
        return parseInt(xx.replace("Tier ", "")) >= parseInt(Ex.replace("Tier ", ""))
      }
      return Bx > ox
    }

    function dx(xx) {
      let Ex;
      if ("number" === typeof xx) {
        const Hx = document.querySelector(`[data-inven-idx="${xx}"]`);
        if (!Hx) return null;
        Ex = Hx.getBoundingClientRect()
      } else Ex = xx.getBoundingClientRect();
      return {
        x: Ex.left + Ex.width / 2,
        y: Ex.top + Ex.height / 2
      }
    }
  },
  37344: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Px,
      f: () => Zx,
      j: () => jx
    });
    var Kx = Hx(1475),
      rx = Hx(76),
      vx = Hx(37348),
      Bx = Hx(1632),
      ox = Hx(6412),
      fx = Hx(3970),
      cx = Hx(113),
      Tx = Hx(2487),
      px = Hx(1781),
      hx = Hx(1482);

    function Px(xx) {
      let {
        show: Ex,
        onClose: Hx
      } = xx;
      const {
        requestedGameNameWithVariation: rx,
        lobbyName: vx,
        shownLobbyName: Bx
      } = (0, Tx.m)("connectedGame"), Px = (0, fx.d)(rx, vx, !1);
      return cx.featureFlags.canUseInviteLinks && (0, hx.jsx)(ox.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Ex,
        close: Hx,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, hx.jsxs)(Kx.b, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, hx.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, hx.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, hx.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Px ? (0, hx.jsx)(px.d, {}) : Px, (0, hx.jsx)("br", {}), "Lobby Name: ", Bx, (0, hx.jsx)("br", {}), (0, hx.jsx)("br", {}), (0, hx.jsx)("br", {}), (0, hx.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, hx.jsx)(Zx, {})]
        })
      })
    }

    function Zx() {
      var xx;
      const Ex = null !== (xx = jx(cx.featureFlags.canUseInviteLinks)) && void 0 !== xx ? xx : "Loading Link...";
      return cx.featureFlags.canUseInviteLinks && (0, hx.jsx)(vx.e, {
        text: Ex
      })
    }

    function jx(xx) {
      const [Ex, Hx] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        if (!xx) return;
        let Ex = !0;
        return (0, Bx.z)().then((xx => {
          Ex && Hx(xx)
        })).catch((xx => {
          console.error("Failed to get invite link:", xx)
        })), () => {
          Ex = !1
        }
      }), [xx]), Ex
    }
  },
  37446: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(2487),
      ox = Hx(1482);

    function fx(xx) {
      const Ex = Math.floor(xx / 3600),
        Hx = Math.floor(xx % 3600 / 60),
        Kx = Math.floor(xx % 60),
        rx = `${Hx.toString().padStart(2,"0")}:${Kx.toString().padStart(2,"0")}`;
      return Ex > 0 ? `${Ex}:${rx}` : rx
    }
    const cx = (0, Kx.memo)((function(xx) {
      let {
        className: Ex
      } = xx;
      const {
        recording: Hx,
        seconds: Kx
      } = (0, Bx.m)("replayRecorder");
      return Hx ? (0, ox.jsxs)("div", {
        className: vx()("RecordingIndicator", Ex),
        "data-camera-keeper": "",
        children: [(0, ox.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, ox.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, ox.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: fx(Kx)
        })]
      }) : null
    }))
  },
  37610: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1482);
    const Bx = 21,
      ox = 2 * Math.PI * Bx;

    function fx(xx) {
      let {
        tier: Ex,
        state: Hx,
        progress: Kx,
        size: fx = "large"
      } = xx;
      const cx = rx()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === fx,
        SeasonPassTierNodeLarge: "large" === fx,
        SeasonPassTierNodeReached: "reached" === Hx,
        SeasonPassTierNodeEarning: "earning" === Hx
      });
      if ("earning" !== Hx || "large" === fx) return (0, vx.jsx)("span", {
        className: cx,
        children: (0, vx.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Ex
        })
      });
      const Tx = Math.max(0, Math.min(1, Kx));
      return (0, vx.jsxs)("span", {
        className: cx,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Tx),
        children: [(0, vx.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, vx.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, vx.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Bx
          }), (0, vx.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Bx,
            strokeDasharray: `${Tx*ox} ${ox}`,
            transform: "rotate(-90 28 28)"
          }), (0, vx.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, vx.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Ex
        })]
      })
    }
  },
  37348: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx
    });
    var Kx = Hx(4953),
      rx = Hx(1391),
      vx = Hx(4991),
      Bx = Hx(1772),
      ox = Hx(1482);

    function fx(xx) {
      let {
        text: Ex,
        shareLabel: Hx
      } = xx;
      const {
        t: fx
      } = (0, rx.J)(), [cx, Tx] = (0, vx.h)(), px = void 0 !== Hx && (0, vx.b)();
      return (0, ox.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, ox.jsx)("div", {
          className: "CopyTextRowText",
          children: Ex
        }), (0, ox.jsx)(Bx.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            px ? (0, vx.f)(Ex, {
              useShareSheet: !0,
              onOutcome: xx => {
                "copied" === xx && Tx()
              }
            }) : ((0, Kx.j)(Ex).catch((xx => {
              console.error("Failed to copy text:", xx)
            })), Tx())
          },
          disabled: cx,
          children: cx ? fx("general:copied") : px ? Hx : fx("general:copy")
        })]
      })
    }
  },
  8996: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(42);

    function vx(xx, Ex) {
      var Hx;
      const [vx, Bx] = (0, Kx.useState)(null !== (Hx = rx.j.getItem(xx)) && void 0 !== Hx ? Hx : Ex);
      return [vx, Ex => {
        rx.j.setItem(xx, Ex), Bx(Ex)
      }]
    }
  },
  37520: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx,
      g: () => px
    });
    var Kx = Hx(11457),
      rx = Hx(30),
      vx = Hx(1766),
      Bx = Hx(37491),
      ox = Hx(37505);
    const fx = "bedwarsShopKey";
    let cx = null;

    function Tx(xx, Ex) {
      const Hx = (0, ox.v)(xx, (xx => (0, Bx.f)(Ex, xx, (0, Kx.c)(xx, null))));
      JSON.stringify(Hx) !== JSON.stringify(cx) && (cx = Hx, rx.l.ap(fx, Hx, !0))
    }

    function px() {
      return (0, vx.j)(fx, cx)
    }
  },
  37505: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => px,
      d: () => Bx,
      h: () => vx,
      k: () => fx,
      l: () => Px,
      o: () => cx,
      q: () => ox,
      t: () => Zx,
      v: () => Yx,
      w: () => hx
    });
    var Kx = Hx(37511),
      rx = Hx(37491);
    const vx = {
        columns: 6,
        maxRows: 3
      },
      Bx = {
        columns: 4,
        maxRows: 4
      };

    function ox(xx) {
      return Object.keys(xx).some((Ex => !!xx[Ex].bedwars))
    }

    function fx(xx) {
      const Ex = [],
        Hx = [];
      for (const Kx of (0, rx.n)(xx)) {
        const rx = xx[Kx].bedwars;
        rx ? Ex.push({
          categoryKey: Kx,
          tab: rx.tab
        }) : Hx.push({
          categoryKey: Kx,
          tab: null
        })
      }
      return [...Ex, ...Hx]
    }

    function cx(xx) {
      return fx(xx).map((xx => {
        let {
          categoryKey: Ex
        } = xx;
        return Ex
      }))
    }

    function Tx(xx, Ex) {
      var Hx, Kx;
      return null !== (Hx = null === (Kx = fx(xx).find((xx => xx.tab === Ex))) || void 0 === Kx ? void 0 : Kx.categoryKey) && void 0 !== Hx ? Hx : null
    }

    function px(xx, Ex) {
      const Hx = xx.bedwars;
      return null !== Hx && void 0 !== Hx && Hx.lost ? "lost" : !1 === xx.canBuy || null !== Hx && void 0 !== Hx && Hx.tiers && Hx.tiers.owned >= Hx.tiers.total ? "done" : Ex ? "buy" : "short"
    }

    function hx(xx) {
      return (0, rx.n)(xx).filter((Ex => {
        var Hx;
        return !(null !== (Hx = xx[Ex].bedwars) && void 0 !== Hx && Hx.board)
      }))
    }

    function Px(xx) {
      const Ex = [];
      for (const rx of Kx.d)
        for (const Kx in xx) {
          var Hx;
          (null === (Hx = xx[Kx].bedwars) || void 0 === Hx ? void 0 : Hx.board) === rx && Ex.push({
            stat: rx,
            itemKey: Kx
          })
        }
      return Ex
    }

    function Zx(xx, Ex) {
      let {
        columns: Hx
      } = Ex, Kx = 1;
      for (const {
          categoryKey: rx,
          tab: vx
        }
        of fx(xx)) {
        if (null === vx) continue;
        const Ex = xx[rx].items,
          Bx = Math.ceil(hx(Ex).length / Hx);
        Kx = Math.max(Kx, Px(Ex).length > 0 ? Bx + 1 : Bx)
      }
      return Kx
    }

    function jx(xx, Ex) {
      const Hx = Tx(xx, "quickBuy");
      return null !== Hx && Object.values(xx[Hx].items).some(Ex)
    }

    function Yx(xx, Ex) {
      if (!ox(xx)) return null;
      const Hx = function(xx) {
        return null !== Tx(xx, "quickBuy") ? "quickBuy" : null !== Tx(xx, "upgrades") ? "upgrades" : null
      }(xx);
      return {
        opens: Hx && Tx(xx, Hx),
        goldDot: jx(xx, Ex)
      }
    }
  },
  37358: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      f: () => Kx
    });
    const Kx = "image/jpeg",
      rx = "jpg"
  },
  37367: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx,
      i: () => cx,
      k: () => Tx
    });
    var Kx = Hx(2125),
      rx = Hx(5664),
      vx = Hx(113),
      Bx = Hx(2199),
      ox = Hx(37358);

    function fx() {
      return !(0, vx.isMobileApp)() || Kx.appBridge.supports("photos")
    }
    async function cx(xx) {
      var Ex, Hx;
      if ((0, vx.isMobileApp)()) {
        const {
          saved: Ex
        } = await Kx.appBridge.request("photos.save", {
          data: await (0, rx.h)(xx),
          mimeType: ox.f
        });
        return Ex ? "saved" : "denied"
      }
      return (0, vx.isIOS)() && null !== (Ex = (Hx = navigator).canShare) && void 0 !== Ex && Ex.call(Hx, {
        files: [xx]
      }) ? Tx(xx) : ((0, Bx.c)(xx, xx.name), "saved")
    }
    async function Tx(xx) {
      try {
        return await navigator.share({
          files: [xx]
        }), "shared"
      } catch (Ex) {
        if (Ex instanceof DOMException && "AbortError" === Ex.name) return "SK";
        if (Ex instanceof DOMException && "NotAllowedError" === Ex.name) return "needsTap";
        throw Ex
      }
    }
  },
  37350: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Zx,
      g: () => jx,
      j: () => Yx,
      l: () => Sx
    });
    var Kx = Hx(25),
      rx = Hx(37328),
      vx = Hx(1987),
      Bx = Hx(37352);
    const ox = 64,
      fx = 8;
    async function cx(xx) {
      try {
        const Ex = await createImageBitmap(xx, {
          resizeWidth: ox,
          resizeHeight: ox,
          resizeQuality: "high"
        });
        try {
          const xx = document.createElement("canvas");
          xx.width = ox, xx.height = ox;
          const Hx = xx.getContext("2d", {
            willReadFrequently: !0
          });
          return Hx.drawImage(Ex, 0, 0, ox, ox),
            function(xx) {
              for (let Ex = 0; Ex < xx.length; Ex += 4)
                if (xx[Ex] > fx || xx[Ex + 1] > fx || xx[Ex + 2] > fx) return !1;
              return !0
            }(Hx.getImageData(0, 0, ox, ox).data)
        } finally {
          Ex.close()
        }
      } catch (Ex) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Ex), !1
      }
    }
    var Tx = Hx(37358);
    const px = 8294400,
      hx = .92,
      Px = 3;
    class Zx extends Error {
      constructor(xx) {
        super(`The photo came out blank ${xx} times`), this.name = "BlankPhotoError"
      }
    }

    function jx() {
      (0, vx.i)(), Kx.d.set({
        screenshotMode: !0
      })
    }

    function Yx() {
      Kx.d.set({
        screenshotMode: !1
      })
    }
    async function Sx() {
      const xx = performance.now(),
        Ex = await async function(xx, Ex) {
          let Hx = 0;
          for (; Hx < Px;) {
            let rx;
            try {
              rx = await xx()
            } catch (Kx) {
              if (0 === Hx) throw Kx;
              return {
                outcome: "failed",
                error: Kx,
                blanks: Hx
              }
            }
            if (!await Ex(rx)) return {
              outcome: "saved",
              blob: rx,
              blanks: Hx
            };
            Hx++
          }
          return {
            outcome: "refused",
            blanks: Hx
          }
        }((async () => {
          const {
            width: xx,
            height: Ex,
            scale: Hx
          } = function(xx, Ex, Hx) {
            const Kx = Math.max(1, xx),
              rx = Math.max(1, Ex),
              vx = Math.min(Math.max(1, Hx), Math.sqrt(px / (Kx * rx)));
            return {
              width: Math.round(Kx * vx),
              height: Math.round(rx * vx),
              scale: vx
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await rx.devTools.capturePhoto(xx, Ex, {
            scale: Hx,
            type: Tx.f,
            quality: hx
          })).blob
        }), cx);
      if (Ex.blanks > 0) {
        const Kx = (0, Bx.e)();
        Hx.e(321).then((() => Hx(42616))).then((Hx => {
          let {
            reportBlankPhoto: rx
          } = Hx;
          rx(Ex.blanks, Ex.outcome, xx, Kx)
        })).catch((xx => {
          console.warn("Screenshot mode: couldn't report a blank photo", xx)
        }))
      }
      switch (Ex.outcome) {
        case "saved":
          return new File([Ex.blob], function(xx) {
            const Ex = xx => String(xx).padStart(2, "0"),
              Hx = `${xx.getFullYear()}${Ex(xx.getMonth()+1)}${Ex(xx.getDate())}`,
              Kx = `${Ex(xx.getHours())}${Ex(xx.getMinutes())}${Ex(xx.getSeconds())}`;
            return `bloxd-${Hx}-${Kx}.${Tx.d}`
          }(new Date), {
            type: Tx.f
          });
        case "refused":
          throw new Zx(Ex.blanks);
        case "failed":
          throw Ex.error
      }
    }
  },
  37491: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      f: () => vx,
      i: () => rx,
      j: () => fx,
      n: () => Bx
    });
    var Kx = Hx(735);

    function rx(xx, Ex) {
      return !(0, Kx.F)(Ex) && !(0, Kx.F)(xx) && Ex in xx
    }

    function vx(xx, Ex, Hx) {
      var rx, vx;
      return (isNaN(Hx) || (0, Kx.F)(Ex.currency) || !(0, Kx.F)(xx) && Ex.currency in xx && Hx <= xx[Ex.currency].amount) && (null === (rx = Ex.canBuy) || void 0 === rx || rx) && !(null !== (vx = Ex.hidden) && void 0 !== vx && vx)
    }

    function Bx(xx) {
      return xx ? Object.keys(xx).sort(((Ex, Hx) => {
        var Kx, rx, vx, Bx;
        const ox = (null !== (Kx = null === (rx = xx[Hx]) || void 0 === rx ? void 0 : rx.sortPriority) && void 0 !== Kx ? Kx : 0) - (null !== (vx = null === (Bx = xx[Ex]) || void 0 === Bx ? void 0 : Bx.sortPriority) && void 0 !== vx ? vx : 0);
        return 0 !== ox ? ox : Ex.localeCompare(Hx)
      })) : []
    }
    const ox = 3e3,
      fx = "openShopOnCategory"
  },
  37613: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      e: () => ox
    });
    var Kx = Hx(76),
      rx = Hx(7024),
      vx = Hx(113),
      Bx = Hx(2487);

    function ox(xx, Ex, Hx, Bx) {
      (0, Kx.useEffect)((() => {
        var Kx;
        const ox = (0, rx.c)();
        if (!Ex || null === ox || (0, vx.isMobileApp)()) return;
        const fx = null === (Kx = xx.current) || void 0 === Kx ? void 0 : Kx.querySelector(Hx);
        return fx ? ox(fx, Bx) : void 0
      }), [xx, Ex, Hx, Bx])
    }

    function fx(xx) {
      const Ex = (0, Kx.useRef)(null);
      return ox(Ex, xx, ".InvenBody", (0, Bx.l)("inventory", (xx => null !== xx.chest)) ? "chest" : "inventory"), Ex
    }
  },
  7024: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      d: () => rx
    });
    let Kx = null;

    function rx(xx) {
      Kx = xx
    }

    function vx() {
      return Kx
    }
  },
  37567: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    const Kx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      rx = {
        ...Kx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vx = {
        player: Kx,
        store: rx,
        showcase: {
          ...rx,
          target: [0, 1.9, 0]
        }
      }
  },
  37331: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = new Set(["chunkBorders"])
  },
  37328: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      coreDevTools: () => rx,
      devTools: () => vx
    });
    var Kx = Hx(1520);
    const rx = {
      tools: Hx(37331).e,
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
    const vx = new class {
      constructor() {
        this.host = rx
      }
      setHost(xx) {
        this.host = null !== xx && void 0 !== xx ? xx : rx
      }
      supports(xx) {
        return this.host.tools.has(xx)
      }
      downloadScene(xx, Ex) {
        return this.host.downloadScene(xx, Ex)
      }
      setAmbientLightIntensity(xx) {
        return this.host.setAmbientLightIntensity(xx)
      }
      capturePhoto(xx, Ex, Hx) {
        return this.host.capturePhoto(xx, Ex, Hx)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Kx.P)((() => {
      vx.setHost(rx)
    }))
  },
  37564: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => cx
    });
    var Kx = Hx(1891),
      rx = Hx(37567);

    function vx(xx) {
      var Ex;
      return {
        ...rx.c.store,
        yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
      }
    }

    function Bx(xx, Ex) {
      xx instanceof Promise ? xx.then(Ex).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Ex(xx)
    }
    class ox {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Ex;
        this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
      }
      resize(xx, Ex) {
        var Hx;
        this.size = {
          width: xx,
          height: Ex
        }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class fx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
          if (this.closed) xx.close();
          else {
            this.opened = xx, null !== this.size && xx.resize(...this.size);
            for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
            null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Ex) {
        var Hx;
        this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
      }
      setNametag(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
      }
      playEmote(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
      }
      setArmour(xx) {
        var Ex;
        this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
      }
      setParked(xx) {
        var Ex;
        this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
      }
      setStill(xx) {
        var Ex;
        this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
      }
      setOrbit(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Ex;
        await this.ready, await (null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.untilDrawn(xx))
      }
      resize() {
        for (var xx, Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        this.size = Hx, null === (xx = this.opened) || void 0 === xx || xx.resize(...Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const cx = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(xx) {
        this.host = xx
      }
      setDefaultHost(xx) {
        this.makeDefault = xx
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(xx) {
        return new ox(this.current().openMob(xx))
      }
      openPet(xx) {
        return new ox(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new ox(this.current().openMobLineup(xx))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Ex) {
        return new fx(this.current().openCharacter(xx, Ex))
      }
    }
  },
  37555: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx.c,
      g: () => Bx,
      k: () => Kx.f
    });
    var Kx = Hx(37564);
    class rx {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class vx {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204), Hx.e(103), Hx.e(323), Hx.e(121), Hx.e(284)]).then((() => Hx(42630))))), this.characterScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(196), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(260), Hx.e(130), Hx.e(293), Hx.e(125), Hx.e(241), Hx.e(154), Hx.e(204), Hx.e(103), Hx.e(323), Hx.e(121), Hx.e(203)]).then((() => Hx(43617)))))
      }
      openMob(xx) {
        return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
      }
      openCharacter(xx, Ex) {
        return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
      }
    }

    function Bx(xx) {
      return Kx.f.openMobLineup(xx)
    }
    Kx.f.setDefaultHost((() => new vx))
  },
  37352: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      i: () => rx
    });
    let Kx = null;

    function rx() {
      Kx = performance.now()
    }

    function vx() {
      return Kx
    }
  },
  37511: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx,
      d: () => rx
    });
    const Kx = "bedwarsQuickBuy",
      rx = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);