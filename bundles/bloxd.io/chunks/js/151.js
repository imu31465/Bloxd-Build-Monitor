export const id = 151;
export const ids = [151, 223, 224];
export const modules = {
  35974: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx
    });
    var rx = Ox(409),
      Kx = Ox(35978);

    function hx(xx, Hx, Ox) {
      const hx = Object.entries(Hx).sort(((xx, Hx) => Hx[1] - xx[1])),
        cx = (0, rx.vb)(xx);
      cx.push(xx ? "\n\n" : "\n");
      for (const [Kx, Ix] of hx) {
        var Jx, tx, Sx;
        const xx = null !== (Jx = null === Ox || void 0 === Ox || null === (tx = Ox[Kx]) || void 0 === tx ? void 0 : tx.icon) && void 0 !== Jx ? Jx : `${Kx} Enchantment`;
        cx.push({
          icon: xx,
          style: {
            fontSize: "1.5rem"
          }
        }), cx.push({
          str: `${Kx} ${null!==(Sx=(0,rx.Q)(Ix))&&void 0!==Sx?Sx:Ix}\n`
        })
      }
      cx.push({
        str: "\n"
      });
      for (const [rx, Ix] of hx) {
        var Dx, ox, ix, Xx;
        const xx = null !== (Dx = null === Ox || void 0 === Ox || null === (ox = Ox[rx]) || void 0 === ox ? void 0 : ox.icon) && void 0 !== Dx ? Dx : `${rx} Enchantment`,
          Hx = null !== (ix = null === Ox || void 0 === Ox || null === (Xx = Ox[rx]) || void 0 === Xx ? void 0 : Xx.description) && void 0 !== ix ? ix : (0, Kx.l)(rx);
        cx.push({
          icon: xx,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), cx.push({
          str: Hx,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), cx.push({
          str: "\n"
        })
      }
      return cx
    }
  },
  35981: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx,
      f: () => fx,
      i: () => Nx,
      m: () => tx,
      p: () => Ax,
      q: () => Dx,
      r: () => ix,
      s: () => jx,
      u: () => ox
    });
    var rx = Ox(390),
      Kx = Ox(730),
      hx = Ox(409),
      cx = Ox(3220),
      Jx = Ox(35974);

    function tx(xx, Hx) {
      var Ox;
      let {
        player: rx,
        chestOrCreative: Kx
      } = xx;
      var hx;
      return Hx < rx.length ? null !== (hx = rx[Hx]) && void 0 !== hx ? hx : null : null !== (Ox = Kx[Hx - rx.length]) && void 0 !== Ox ? Ox : null
    }

    function Sx(xx) {
      var Hx;
      return null !== (Hx = xx.amount) && void 0 !== Hx ? Hx : 0
    }

    function Dx(xx) {
      return 0 === xx.button || void 0 === xx.button
    }

    function ox(xx) {
      return !!xx.shiftKey
    }

    function ix(xx) {
      return "touches" in xx || "touch" === xx.pointerType || "pen" === xx.pointerType
    }
    const Xx = new Set,
      Ix = 50;

    function jx(xx, Hx) {
      var Ox;
      const rx = null === (Ox = xx[Hx]) || void 0 === Ox ? void 0 : Ox.displayName;
      return (0, Kx.O)(rx) ? "string" !== typeof Hx ? "" : (!Xx.has(Hx) && Xx.size < Ix && (Xx.add(Hx), console.warn(`No item called "${Hx}", so its hover shows the name as given`)), Hx) : rx
    }

    function Nx(xx, Hx, Ox) {
      var tx, Sx, Dx, ox, ix, Xx, Ix, Nx, Ax, fx, Tx, ax, Px, zx;
      const Wx = xx.attributes,
        Yx = null !== (tx = null === (Sx = Hx[xx.name]) || void 0 === Sx ? void 0 : Sx.rootName) && void 0 !== tx ? tx : xx.name,
        Fx = null !== (Dx = null !== (ox = Wx.customDisplayName) && void 0 !== ox ? ox : null === (ix = Hx[xx.name]) || void 0 === ix ? void 0 : ix.displayName) && void 0 !== Dx ? Dx : jx(Hx, Yx);
      let ux = Fx;
      const dx = null === (Xx = Wx.customAttributes) || void 0 === Xx ? void 0 : Xx.enchantmentTier;
      dx && (ux = (0, hx.vb)(Fx, {
        colour: hx.pb[dx]
      }));
      const Gx = null !== (Ix = null !== (Nx = null !== (Ax = function(xx, Hx) {
        var Ox;
        if (void 0 === xx || null !== (Ox = Hx.customAttributes) && void 0 !== Ox && Ox.author) return xx;
        const Kx = (0, rx._b)(xx);
        return Kx.every((xx => "string" === typeof xx)) ? xx : Kx.map((xx => "string" === typeof xx ? xx : {
          icon: xx.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Wx.customDescription, Wx)) && void 0 !== Ax ? Ax : null === (fx = Hx[xx.name]) || void 0 === fx ? void 0 : fx.description) && void 0 !== Nx ? Nx : null === (Tx = Hx[Yx]) || void 0 === Tx ? void 0 : Tx.description) && void 0 !== Ix ? Ix : "";
      let bx = Gx;
      if (null !== (ax = Wx.customAttributes) && void 0 !== ax && ax.enchantments) bx = (0, Jx.e)(Gx, Wx.customAttributes.enchantments, Wx.customAttributes.enchantmentData);
      else if (Ox[Yx]) bx = (0, hx.vb)(Gx), bx.push({
        str: "\n"
      }), bx.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (Px = Wx.customAttributes) && void 0 !== Px && Px.mobSettings) {
        var Mx, Qx;
        const xx = Wx.customAttributes.mobSettings;
        var mx, sx;
        if (bx = [], (0, Kx.O)(Wx.customAttributes.health) || (bx.push({
            str: "\n"
          }), bx.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), bx.push({
            str: " "
          }), bx.push({
            str: Wx.customAttributes.health.toString()
          }), (0, Kx.O)(xx.maxHealth) || (bx.push({
            str: "/"
          }), bx.push({
            str: xx.maxHealth.toString()
          }))), !(0, Kx.O)(xx.attackDamage) && xx.attackDamage > 0 && (bx.push({
            str: "\n"
          }), bx.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), bx.push({
            str: " "
          }), bx.push({
            str: xx.attackDamage.toString()
          })), !(0, Kx.O)(xx.secondaryAttackDamage) && xx.secondaryAttackDamage > 0 && (bx.push({
            str: "\n"
          }), bx.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), bx.push({
            str: " "
          }), bx.push({
            str: xx.secondaryAttackDamage.toString()
          })), (0, Kx.O)(xx.baseRunningSpeed) || (bx.push({
            str: "\n"
          }), bx.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), bx.push({
            str: " "
          }), bx.push({
            str: xx.baseRunningSpeed.toFixed(2)
          })), "Saddled" === xx.metaInfo) bx.push({
          str: "\n"
        }), bx.push({
          str: {
            translationKey: "general:has"
          }
        }), bx.push({
          str: " "
        }), bx.push({
          icon: null !== (mx = null === (sx = xx.tameInfo) || void 0 === sx ? void 0 : sx.saddleItemName) && void 0 !== mx ? mx : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (bx.push({
            str: "\n"
          }), bx.push({
            str: "\n"
          }), xx.petInfo && null !== (Mx = xx.tameInfo) && void 0 !== Mx && Mx.supportsFriendship) {
          const Hx = cx.c.getIconsFromFriendshipPoints(xx.petInfo.friendshipPoints);
          for (const xx of Hx) bx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          bx.push({
            str: "\n"
          });
          const Ox = cx.c.getMobHungerLevel(xx.petInfo.lastFedAt);
          for (const xx of cx.c.hungerLevelIcons[Ox]) bx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          bx.push({
            str: " "
          }), bx.push({
            str: cx.c.hungerLevelTranslations[Ox],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (xx.tameInfo && null !== (Qx = xx.tameInfo) && void 0 !== Qx && Qx.supportsFriendship) {
          var nx, lx;
          let Hx = null !== (nx = xx.tameInfo.likedFoods) && void 0 !== nx ? nx : [];
          bx.push({
            str: "\n"
          }), bx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: cx.c.feedTextColours[cx.c.MobFoodType.Superliked]
            }
          }), bx.push({
            str: " "
          }), null !== (lx = xx.petInfo) && void 0 !== lx && lx.superlikedFoodKnown ? (bx.push({
            icon: xx.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Hx = Hx.filter((Hx => Hx !== xx.petInfo.superlikedFood))) : bx.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), bx.push({
            str: "\n"
          }), bx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: cx.c.feedTextColours[cx.c.MobFoodType.Liked]
            }
          }), bx.push({
            str: " "
          });
          for (const xx of Hx) bx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          bx.push({
            str: "\n"
          }), bx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: cx.c.feedTextColours[cx.c.MobFoodType.Neutral]
            }
          }), bx.push({
            str: " "
          });
          for (const Ox of null !== (ex = xx.tameInfo.neutralFoods) && void 0 !== ex ? ex : []) {
            var ex;
            bx.push({
              icon: Ox,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          bx.push({
            str: "\n"
          }), bx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: cx.c.feedTextColours[cx.c.MobFoodType.Disliked]
            }
          }), bx.push({
            str: " "
          });
          for (const Ox of null !== (px = xx.tameInfo.dislikedFoods) && void 0 !== px ? px : []) {
            var px;
            bx.push({
              icon: Ox,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        bx.length > 0 ? (bx.shift(), bx.unshift(...(0, hx.vb)(Gx))) : bx = (0, hx.vb)(Gx)
      }
      return {
        name: ux,
        desc: bx,
        fontStyle: null !== (zx = Wx.customAttributes) && void 0 !== zx && zx.author ? "italic" : "normal"
      }
    }

    function Ax(xx, Hx, Ox, rx) {
      const Kx = tx(xx, Ox),
        hx = tx(xx, rx);
      if (!Kx) return !1;
      const cx = Hx[Kx.name].armourReduction,
        Jx = Hx[hx.name].armourReduction;
      if (Jx === cx) {
        var Sx, Dx, ox, ix;
        const xx = null !== (Sx = null === (Dx = Kx.attributes.customAttributes) || void 0 === Dx ? void 0 : Dx.enchantmentTier) && void 0 !== Sx ? Sx : "Tier 0",
          Hx = null !== (ox = null === (ix = hx.attributes.customAttributes) || void 0 === ix ? void 0 : ix.enchantmentTier) && void 0 !== ox ? ox : "Tier 0";
        return parseInt(xx.replace("Tier ", "")) >= parseInt(Hx.replace("Tier ", ""))
      }
      return cx > Jx
    }

    function fx(xx) {
      let Hx;
      if ("number" === typeof xx) {
        const Ox = document.querySelector(`[data-inven-idx="${xx}"]`);
        if (!Ox) return null;
        Hx = Ox.getBoundingClientRect()
      } else Hx = xx.getBoundingClientRect();
      return {
        x: Hx.left + Hx.width / 2,
        y: Hx.top + Hx.height / 2
      }
    }
  },
  35850: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Nx,
      i: () => Ax,
      m: () => fx
    });
    var rx = Ox(64),
      Kx = Ox(5412),
      hx = Ox(1360),
      cx = Ox(3999),
      Jx = Ox(1778),
      tx = Ox(1484);

    function Sx(xx) {
      let {
        text: Hx
      } = xx;
      const {
        t: Ox
      } = (0, hx.D)(), [rx, Sx] = (0, cx.g)();
      return (0, tx.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, tx.jsx)("div", {
          className: "CopyTextRowText",
          children: Hx
        }), (0, tx.jsx)(Jx.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, Kx.b)(Hx).catch((xx => {
              console.error("Failed to copy text:", xx)
            })), Sx()
          },
          disabled: rx,
          children: Ox(rx ? "general:copied" : "general:copy")
        })]
      })
    }
    var Dx = Ox(1595),
      ox = Ox(5633),
      ix = Ox(3520),
      Xx = Ox(99),
      Ix = Ox(2355),
      jx = Ox(1636);

    function Nx(xx) {
      let {
        show: Hx,
        onClose: Ox
      } = xx;
      const {
        requestedGameNameWithVariation: rx,
        lobbyName: Kx,
        shownLobbyName: hx
      } = (0, Ix.i)("connectedGame"), cx = (0, ix.b)(rx, Kx, !1);
      return Xx.featureFlags.canUseInviteLinks && (0, tx.jsx)(ox.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Hx,
        close: Ox,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, tx.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, tx.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, tx.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, tx.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === cx ? (0, tx.jsx)(jx.c, {}) : cx, (0, tx.jsx)("br", {}), "Lobby Name: ", hx, (0, tx.jsx)("br", {}), (0, tx.jsx)("br", {}), (0, tx.jsx)("br", {}), (0, tx.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, tx.jsx)(Ax, {})]
        })
      })
    }

    function Ax() {
      var xx;
      const Hx = null !== (xx = fx(Xx.featureFlags.canUseInviteLinks)) && void 0 !== xx ? xx : "Loading Link...";
      return Xx.featureFlags.canUseInviteLinks && (0, tx.jsx)(Sx, {
        text: Hx
      })
    }

    function fx(xx) {
      const [Hx, Ox] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        if (!xx) return;
        let Hx = !0;
        return (0, Dx.y)().then((xx => {
          Hx && Ox(xx)
        })).catch((xx => {
          console.error("Failed to get invite link:", xx)
        })), () => {
          Hx = !1
        }
      }), [xx]), Hx
    }
  },
  36074: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => nx,
      e: () => lx,
      h: () => px,
      l: () => ex
    });
    var rx = Ox(64),
      Kx = Ox(390),
      hx = Ox(3633),
      cx = Ox(1778),
      Jx = Ox(1641),
      tx = Ox(1360),
      Sx = Ox(17),
      Dx = Ox(2355),
      ox = Ox(5268),
      ix = Ox(36081),
      Xx = Ox(36120);
    const Ix = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function jx(xx, Hx) {
      const Ox = 0 === xx.kills ? null : Hx(1 === xx.kills && xx.finalKill ? "postMatch:potgFinalKill" : Ix[Math.min(xx.kills, Ix.length - 1)]);
      if (0 === xx.beds) return null !== Ox && void 0 !== Ox ? Ox : "";
      if (null === Ox) return 1 === xx.beds ? Hx("postMatch:potgBedBreak") : Hx("postMatch:potgBedBreaks", {
        count: String(xx.beds)
      });
      const rx = 1 === xx.beds ? Hx("postMatch:potgBedBreakJoined") : Hx("postMatch:potgBedBreaks", {
        count: String(xx.beds)
      });
      return Hx("postMatch:potgKillsAndBeds", {
        kills: Ox,
        beds: rx
      })
    }
    var Nx = Ox(36127),
      Ax = Ox(1770),
      fx = Ox(36131),
      Tx = Ox(3735),
      ax = Ox(5308),
      Px = Ox(21);
    const zx = "--below-hud",
      Wx = `.InGameUi .${fx.j}`,
      Yx = [`${Wx} .UiRequests`, `${Wx} .${ax.c}`, ".InGameUi .ChatInputWrapper"],
      Fx = [".InGameUi .Chat"],
      ux = "data-hidden-under-hud";

    function dx(xx, Hx) {
      (0, rx.useLayoutEffect)((() => {
        const Ox = xx.current;
        if (!Hx || null === Ox) return;
        const rx = new ResizeObserver((() => {
          cx()
        }));
        let Kx = [];

        function hx(xx) {
          return xx.map((xx => document.querySelector(xx))).filter((xx => null !== xx))
        }

        function cx() {
          var xx;
          const Hx = function() {
              const xx = hx(Yx),
                Hx = [...xx, ...hx(Fx)];
              for (const Ox of Hx) Kx.includes(Ox) || rx.observe(Ox);
              for (const Ox of Kx) Hx.includes(Ox) || rx.unobserve(Ox);
              return Kx = Hx, xx
            }(),
            cx = Ox.offsetParent;
          if (Ox.style.removeProperty(zx), Ox.removeAttribute(ux), null === cx) return;
          const Jx = Ox.getBoundingClientRect(),
            tx = cx.getBoundingClientRect(),
            Sx = function(xx, Hx, Ox) {
              const rx = Hx.filter((Hx => Hx.height > 0 && Hx.left < xx.right && Hx.right > xx.left));
              let Kx = xx.top,
                hx = !1;
              for (let cx = 0; cx <= rx.length; cx++) {
                const Hx = Kx + xx.height,
                  Ox = rx.filter((xx => xx.top < Hx && xx.bottom + fx.b > Kx));
                if (0 === Ox.length) break;
                Kx = Math.max(...Ox.map((xx => xx.bottom + fx.b))), hx = !0
              }
              return hx ? Math.ceil(Kx - Ox.top) : null
            }(Jx, Hx.map((xx => xx.getBoundingClientRect())), tx);
          if (null === Sx) return;
          Ox.style.setProperty(zx, `${Sx}px`);
          const Dx = null === (xx = document.querySelector(".InGameUi .JoystickBase")) || void 0 === xx ? void 0 : xx.getBoundingClientRect(),
            ox = tx.top + Sx;
          (void 0 !== Dx && Dx.height > 0 && Dx.left < Jx.right && Dx.right > Jx.left && Dx.top < ox + Jx.height && Dx.bottom > ox || Sx + Jx.height > .5 * tx.height + fx.b) && Ox.setAttribute(ux, "")
        }
        rx.observe(Ox);
        const Jx = document.querySelector(Wx);
        null !== Jx && rx.observe(Jx), cx();
        const tx = setInterval(cx, 1e3);
        window.addEventListener("resize", cx);
        const Sx = (0, Px.m)(Tx.f, cx);
        return () => {
          rx.disconnect(), clearInterval(tx), window.removeEventListener("resize", cx), Sx(), Ox.style.removeProperty(zx), Ox.removeAttribute(ux)
        }
      }), [xx, Hx])
    }
    Ox(2374);
    var Gx = Ox(1484);
    let bx = null;
    const Mx = new Set;

    function Qx(xx) {
      bx = xx;
      for (const Hx of Mx) Hx()
    }

    function mx() {
      const xx = ex(),
        Hx = function() {
          const [xx, Hx] = (0, rx.useState)(bx);
          return (0, rx.useEffect)((() => {
            const xx = () => {
              Hx(bx)
            };
            return Mx.add(xx), xx(), () => {
              Mx.delete(xx)
            }
          }), []), xx
        }(),
        Ox = (0, Nx.f)(),
        Kx = (0, ox.h)(),
        hx = null !== (0, Dx.i)("replay"),
        {
          isUiHidden: cx
        } = (0, Sx.k)(["isUiHidden"]);
      return null === xx || Hx === xx.key || Ox || Kx || hx || cx ? null : xx
    }

    function sx() {
      const {
        isTouchScreen: xx,
        openEverythingMenuName: Hx
      } = (0, Sx.k)(["isTouchScreen", "openEverythingMenuName"]);
      return !xx && null !== Hx && Hx !== Kx.m.SHOP
    }
    const nx = (0, rx.memo)((function() {
      const xx = mx(),
        Hx = sx(),
        Ox = null !== xx && !Hx,
        Kx = (0, rx.useRef)(null);
      return dx(Kx, Ox), Ox ? (0, Gx.jsx)("div", {
        ref: Kx,
        className: "MatchReplayCardStandalone",
        children: (0, Gx.jsx)(px, {
          offer: xx,
          escHint: !0,
          close: () => {
            Qx(xx.key)
          }
        })
      }) : null
    }));

    function lx() {
      const xx = mx(),
        Hx = sx(),
        {
          crosshairGameView: Ox
        } = (0, Sx.k)(["crosshairGameView"]);
      return null === xx || !Hx || Ox ? null : (0, Gx.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Gx.jsx)(px, {
          offer: xx,
          close: () => {
            Qx(xx.key)
          }
        })
      })
    }

    function ex() {
      const xx = (0, hx.k)("matchReplay");
      return null !== xx && (0, ix.e)(xx.key) ? null : xx
    }

    function px(xx) {
      let {
        offer: Hx,
        close: Ox,
        escHint: rx = !1
      } = xx;
      const {
        t: Kx
      } = (0, tx.D)(), hx = (0, Ax.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: Dx
      } = (0, Sx.k)(["isTouchScreen"]);
      return (0, Gx.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== Hx.play && (0, Gx.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Gx.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Kx("postMatch:playOfTheGame", {
              name: Hx.play.name
            })
          }), (0, Gx.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: jx(Hx.play, Kx)
          })]
        }), (0, Gx.jsxs)(cx.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, ix.k)(Hx.key).catch(Xx.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [rx && hx && !Dx && (0, Gx.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, Gx.jsx)(Jx.e, {
            name: "play"
          }), " ", null !== Hx.play ? Kx("postMatch:watch") : Kx("postMatch:watchMatch")]
        }), void 0 !== Ox && (0, Gx.jsx)(cx.j, {
          className: "MatchReplayCardClose",
          onClick: Ox,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36127: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      f: () => Jx
    });
    var rx = Ox(64),
      Kx = Ox(1502);
    let hx = !1;
    const cx = new Kx.e;

    function Jx() {
      const [xx, Hx] = (0, rx.useState)(hx);
      return (0, rx.useEffect)((() => (Hx(hx), cx.add(Hx))), []), xx
    }

    function tx(xx) {
      xx !== hx && (hx = xx, cx.forEach((Hx => {
        Hx(xx)
      })))
    }
  },
  35950: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(2355),
      Jx = Ox(1484);

    function tx(xx) {
      const Hx = Math.floor(xx / 3600),
        Ox = Math.floor(xx % 3600 / 60),
        rx = Math.floor(xx % 60),
        Kx = `${Ox.toString().padStart(2,"0")}:${rx.toString().padStart(2,"0")}`;
      return Hx > 0 ? `${Hx}:${Kx}` : Kx
    }
    const Sx = (0, rx.memo)((function(xx) {
      let {
        className: Hx
      } = xx;
      const {
        recording: Ox,
        clipping: rx,
        seconds: Kx
      } = (0, cx.i)("replayRecorder");
      return Ox || rx ? (0, Jx.jsxs)("div", {
        className: hx()("RecordingIndicator", {
          RecordingIndicatorClipping: !Ox
        }, Hx),
        "data-camera-keeper": "",
        children: [(0, Jx.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Jx.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: Ox ? "REC" : "CLIP"
        }), Ox && (0, Jx.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: tx(Kx)
        })]
      }) : null
    }))
  },
  36105: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(2318),
      Kx = Ox(1662);
    async function hx() {
      if (null === rx.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await Kx.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36120: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      g: () => Jx,
      h: () => cx
    });
    var rx = Ox(1662),
      Kx = Ox(10452);
    const hx = "Failed to load recording";

    function cx(xx, Hx, Ox) {
      var hx;
      console.error(Hx), rx.NotificationProvider.showAlertPopup({
        title: xx,
        subtitle: null !== (hx = (0, Kx.i)(Hx)) && void 0 !== hx ? hx : Ox,
        confirmText: "OK"
      })
    }

    function Jx(xx) {
      cx(hx, xx, Kx.d.cantOpen.text)
    }
  },
  36089: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ix,
      f: () => ox,
      j: () => Xx
    });
    var rx = Ox(64),
      Kx = Ox(2318),
      hx = Ox(36098),
      cx = Ox(409);
    const Jx = "Someone";
    class tx {
      constructor(xx, Hx) {
        this.found = xx, this.scope = Hx, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = xx.me, this.myTeam = null === xx.me ? void 0 : xx.teams.get(xx.me), this.subject = xx.ownRecording || "me" === Hx ? xx.me : null
      }
      shows(xx) {
        const {
          me: Hx,
          myTeam: Ox
        } = this, rx = "me" === this.scope;
        switch (xx.kind) {
          case "kill":
            return !rx || xx.killer === Hx || xx.victim === Hx;
          case "death":
            return !rx || xx.victim === Hx;
          case "bed":
            return !rx || xx.breaker === Hx || xx.team === Ox;
          case "feed":
            return !rx || xx.actor === Hx || xx.targetId === Hx;
          case "armour":
            return !rx && !this.found.ownRecording || xx.player === Hx;
          case "upgrade":
            return !rx && !this.found.ownRecording || xx.team === Ox
        }
      }
      marker(xx) {
        const {
          subject: Hx
        } = this, Ox = null === Hx ? void 0 : this.myTeam;
        switch (xx.kind) {
          case "kill": {
            const Ox = xx.streak > 0 ? ` \xb7 ${xx.streak} kill streak` : "",
              rx = `${xx.finalKill?"Final kill: ":""}${this.name(xx.killer)} eliminated ${this.name(xx.victim,"you")}${Ox}`;
            if (xx.victim === Hx) return {
              xi: xx.xi,
              icon: "skull",
              tone: "bad",
              label: rx
            };
            const Kx = xx.finalKill ? "star" : xx.streak > 0 ? "fire" : "swords";
            return {
              xi: xx.xi,
              icon: Kx,
              tone: xx.killer === Hx ? "good" : "neutral",
              label: rx
            }
          }
          case "death":
            return {
              xi: xx.xi, icon: "skull", tone: xx.victim === Hx ? "bad" : "neutral", label: `${this.name(xx.victim)} died`
            };
          case "bed": {
            var rx;
            const Kx = null === xx.breaker ? null !== (rx = xx.breakerName) && void 0 !== rx ? rx : "Something" : this.name(xx.breaker),
              hx = xx.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,cx.N)(xx.team)} bed`,
              Jx = xx.team === Ox ? "bad" : xx.breaker === Hx && null !== Hx ? "good" : "neutral";
            return {
              xi: xx.xi,
              icon: "hammer",
              tone: Jx,
              label: `${Kx} broke ${hx}`
            }
          }
          case "feed": {
            const Hx = null === xx.targetId ? xx.targetName : this.name(xx.targetId, "you"),
              Ox = null === Hx ? "" : ` \u2192 ${Hx}`,
              rx = "" === xx.withItem ? "" : ` (${xx.withItem})`;
            return {
              xi: xx.xi,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(xx.actor)}${Ox}${rx}`
            }
          }
          case "armour":
            return {
              xi: xx.xi, icon: "shield", tone: xx.player === Hx ? "good" : "neutral", label: `${this.name(xx.player)} got ${xx.material} armour`
            };
          case "upgrade": {
            const Hx = xx.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,cx.N)(xx.team)} team`;
            return {
              xi: xx.xi,
              icon: "angles-up",
              tone: xx.team === Ox ? "good" : "neutral",
              label: `${Hx} upgraded armour to ${xx.tier}`
            }
          }
        }
      }
      name(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return xx === this.me && this.found.ownRecording ? Hx : this.found.names.get(xx) || Jx
      }
    }
    var Sx = Ox(1502);
    const Dx = new class {
      constructor(xx, Hx, Ox) {
        this.scan = xx, this.replayId = Hx, this.playbackMark = Ox, this.listeners = new Sx.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(xx, Hx) {
        var Ox, rx;
        const Kx = ++this.opens;
        this.opening.add(Kx), this.crop = null;
        const hx = this.startScan(xx, Kx);
        try {
          await Hx()
        } catch (Sx) {
          var cx;
          throw this.opening.delete(Kx), null === (cx = this.scanning.get(Kx)) || void 0 === cx || cx.abort(), this.showSettled(), Sx
        }
        this.opening.delete(Kx);
        const Jx = this.replayId(),
          tx = this.playbackMark();
        null !== Jx && Kx > (null !== (Ox = null === (rx = this.settled) || void 0 === rx ? void 0 : rx.open) && void 0 !== Ox ? Ox : this.shownOpen) && (this.settled = {
          open: Kx,
          replayId: Jx,
          scan: hx,
          openedMark: tx
        }), this.showSettled()
      }
      noteCrop(xx, Hx, Ox) {
        var rx;
        const Kx = (null === (rx = this.shown) || void 0 === rx ? void 0 : rx.replayId) === xx ? this.shown : null;
        this.crop = Kx && {
          fromId: xx,
          scan: Kx.scan,
          crops: [...Kx.crops, {
            start: Hx,
            end: Ox
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(xx) {
        const {
          crop: Hx
        } = this;
        null !== Hx && null !== xx && xx !== Hx.fromId && (this.crop = null, this.show(xx, Hx.scan, Hx.crops, null))
      }
      momentsFor(xx) {
        return null !== this.shown && this.shown.replayId === xx ? this.shown.moments : null
      }
      scopeFor(xx) {
        return null !== this.shown && this.shown.replayId === xx ? this.shown.scan.scope : null
      }
      openedMarkFor(xx) {
        return null !== this.shown && this.shown.replayId === xx ? this.shown.openedMark : null
      }
      chooseScope(xx, Hx) {
        var Ox;
        (null === (Ox = this.shown) || void 0 === Ox ? void 0 : Ox.replayId) === xx && (this.shown.scan.scope = Hx, this.changed())
      }
      subscribe(xx) {
        return this.listeners.add(xx)
      }
      startScan(xx, Hx) {
        const Ox = {
            found: null,
            scope: null
          },
          rx = new AbortController;
        return this.scanning.set(Hx, rx), this.scan(xx, rx.signal).then((xx => {
          var Hx;
          Ox.found = xx, (null === (Hx = this.shown) || void 0 === Hx ? void 0 : Hx.scan) === Ox && this.show(this.shown.replayId, Ox, this.shown.crops, this.shown.openedMark)
        }), (xx => {
          console.error(xx)
        })).finally((() => {
          this.scanning.delete(Hx)
        })), Ox
      }
      showSettled() {
        const {
          settled: xx
        } = this;
        if (null !== xx && ![...this.opening].some((Hx => Hx > xx.open)) && (this.settled = null, this.replayId() === xx.replayId)) {
          for (const [Hx, Ox] of this.scanning) Hx < xx.open && Ox.abort();
          this.shownOpen = xx.open, this.show(xx.replayId, xx.scan, [], xx.openedMark)
        }
      }
      show(xx, Hx, Ox, rx) {
        const Kx = Hx.found && Ox.reduce(((xx, Hx) => function(xx, Hx, Ox) {
          const rx = xx.moments.filter((xx => xx.xi >= Hx && xx.xi <= Ox)).map((xx => ({
            ...xx,
            xi: xx.xi - Hx
          })));
          return {
            ...xx,
            moments: rx
          }
        }(xx, Hx.start, Hx.end)), Hx.found);
        this.shown = {
          replayId: xx,
          scan: Hx,
          crops: Ox,
          moments: Kx,
          openedMark: rx
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((xx => {
          xx()
        }))
      }
    }((async function(xx, Hx) {
      var rx;
      if (xx.byteLength > (null !== (rx = (0, hx.c)().maxBytes) && void 0 !== rx ? rx : 1 / 0)) return null;
      const Kx = xx.slice(),
        cx = await Ox.e(242).then((() => Ox(43787)));
      if (Hx.aborted) return null;
      const Jx = new cx.default;
      return new Promise(((xx, Ox) => {
        Hx.addEventListener("abort", (() => {
          Jx.terminate(), xx(null)
        })), Jx.onmessage = Hx => {
          Jx.terminate(), xx(Hx.data)
        }, Jx.onerror = xx => {
          Jx.terminate(), Ox(new Error(`Reading the replay's moments failed: ${xx.message}`))
        }, Jx.postMessage(Kx, [Kx.buffer])
      }))
    }), (() => {
      var xx, Hx;
      return null !== (xx = null === (Hx = Kx.gameBridge.latest("replay")) || void 0 === Hx ? void 0 : Hx.id) && void 0 !== xx ? xx : null
    }), (() => {
      var xx, Hx;
      return null !== (xx = null === (Hx = Kx.gameBridge.latest("replayEdits")) || void 0 === Hx ? void 0 : Hx.playbackMark) && void 0 !== xx ? xx : null
    }));

    function ox(xx, Hx) {
      return Dx.open(xx, (() => (0, hx.c)().open(xx, Hx)))
    }

    function ix(xx, Hx, Ox) {
      Dx.noteCrop(xx, Hx, Ox)
    }

    function Xx(xx) {
      const [, Hx] = (0, rx.useReducer)((xx => xx + 1), 0);
      (0, rx.useEffect)((() => (Hx(), Dx.subscribe(Hx))), []), (0, rx.useEffect)((() => {
        Dx.noteReplayId(xx)
      }), [xx]);
      const Ox = Dx.momentsFor(xx),
        Kx = Dx.openedMarkFor(xx),
        hx = Dx.scopeFor(xx),
        cx = null === Ox || null === Ox.me ? "all" : null !== hx && void 0 !== hx ? hx : Ox.ownRecording ? "me" : "all",
        Sx = (0, rx.useMemo)((() => null === Ox ? [] : function(xx, Hx) {
          const Ox = new tx(xx, null === xx.me ? "all" : Hx);
          return xx.moments.filter((xx => Ox.shows(xx))).map((xx => Ox.marker(xx)))
        }(Ox, cx)), [Ox, cx]),
        ox = (0, rx.useCallback)((Hx => {
          null !== xx && Dx.chooseScope(xx, Hx)
        }), [xx]);
      return (0, rx.useMemo)((() => {
        if (null === Ox || 0 === Ox.moments.length) return null;
        const xx = null === Ox.me ? null : Ox.ownRecording ? "Me" : Ox.names.get(Ox.me) || Jx,
          Hx = Ox.ownRecording ? null : Kx;
        return {
          markers: Sx,
          followed: xx,
          scope: cx,
          onScopeChange: ox,
          gameMark: Hx
        }
      }), [Ox, Sx, ox, Kx, cx])
    }
  },
  36081: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Ix,
      h: () => jx,
      k: () => Nx
    });
    var rx = Ox(2318),
      Kx = Ox(2336),
      hx = Ox(10446),
      cx = Ox(10452),
      Jx = Ox(5268),
      tx = Ox(36089),
      Sx = Ox(36105),
      Dx = Ox(36111),
      ox = Ox(1975);
    let ix = !1;
    const Xx = new Set;

    function Ix(xx) {
      return Xx.has(xx)
    }
    async function jx(xx) {
      await Tx(await (0, hx.b)(xx))
    }
    async function Nx(xx) {
      if (!ix && Ax(xx)) {
        ix = !0;
        try {
          if (!await (0, Sx.b)() || !Ax(xx)) return;
          const Ox = await (0, hx.b)(xx).catch((Hx => {
            var Ox;
            Hx instanceof Error && Hx.message === cx.d.matchNotKept.text && (Xx.add(xx), (null === (Ox = Kx.b.values.matchReplay) || void 0 === Ox ? void 0 : Ox.key) === xx && Kx.b.apply({
              matchReplay: null
            }));
            throw Hx
          }));
          if (!Ax(xx)) return;
          (0, ox.d)();
          const {
            pathname: rx,
            search: Jx
          } = window.location;
          rx.startsWith("/play/") && (0, Dx.g)(rx + Jx);
          try {
            await Tx(Ox)
          } catch (Hx) {
            throw fx() && (0, Dx.g)("/"), Hx
          }
        } finally {
          ix = !1
        }
      }
    }

    function Ax(xx) {
      var Hx;
      return (null === (Hx = Kx.b.values.matchReplay) || void 0 === Hx ? void 0 : Hx.key) === xx && fx() && !(0, Jx.e)()
    }

    function fx() {
      const {
        websocketUrl: xx,
        replay: Hx
      } = rx.gameBridge.latest("connectedGame");
      return null !== xx && !Hx
    }
    async function Tx(xx) {
      (0, Jx.f)(!0), await (0, tx.f)(xx.bytes, xx.source), rx.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36069: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(1484);
    const cx = 21,
      Jx = 2 * Math.PI * cx;

    function tx(xx) {
      let {
        tier: Hx,
        state: Ox,
        progress: rx,
        size: tx = "large"
      } = xx;
      const Sx = Kx()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === tx,
        SeasonPassTierNodeLarge: "large" === tx,
        SeasonPassTierNodeReached: "reached" === Ox,
        SeasonPassTierNodeEarning: "earning" === Ox
      });
      if ("earning" !== Ox || "large" === tx) return (0, hx.jsx)("span", {
        className: Sx,
        children: (0, hx.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Hx
        })
      });
      const Dx = Math.max(0, Math.min(1, rx));
      return (0, hx.jsxs)("span", {
        className: Sx,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Dx),
        children: [(0, hx.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, hx.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, hx.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: cx
          }), (0, hx.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: cx,
            strokeDasharray: `${Dx*Jx} ${Jx}`,
            transform: "rotate(-90 28 28)"
          }), (0, hx.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, hx.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Hx
        })]
      })
    }
  },
  35970: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(5638),
      Kx = Ox(5646);

    function hx(xx) {
      let {
        children: Hx,
        showing: Ox,
        globallyUniqueKey: hx,
        alwaysMountChildren: cx = !1,
        doGameplayStartStopOnShow: Jx = !0,
        keepsMovement: tx = !1
      } = xx;
      return (0, Kx.b)(!0, Ox, hx, tx), (0, rx.c)(Jx, Ox), Ox || cx ? Hx : null
    }
  },
  36131: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      f: () => tx,
      j: () => Sx,
      n: () => Dx,
      o: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(4603),
      hx = Ox(3735),
      cx = Ox(21);
    const Jx = 8,
      tx = "InGameHeaderContainer",
      Sx = "TopRightElements";

    function Dx(xx) {
      const [Hx] = (0, Kx.e)(), [Ox, hx] = (0, rx.useState)(!1);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const Hx = document.querySelector(`.${tx}`),
          Ox = document.querySelector(`.${Sx}`),
          rx = () => {
            const rx = xx.getBoundingClientRect(),
              Kx = Hx ? Hx.getBoundingClientRect().right : 0,
              cx = Ox ? Ox.getBoundingClientRect().left : window.innerWidth,
              tx = rx.left < Kx + Jx,
              Sx = rx.right > cx - Jx;
            hx(tx || Sx)
          };
        rx();
        const Kx = new ResizeObserver(rx);
        return Kx.observe(xx), Hx && Kx.observe(Hx), Ox && Kx.observe(Ox), () => {
          Kx.disconnect()
        }
      }), [xx, Hx]), Ox
    }
    const ox = `.InGameUi .${tx}`,
      ix = [ox, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xx = 1e3;

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Kx, tx] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const rx = new ResizeObserver((() => {
          Sx()
        }));
        rx.observe(xx), Hx && Hx !== xx && rx.observe(Hx);
        let Kx = [];

        function Sx() {
          var hx, cx, Sx;
          const Dx = xx.getBoundingClientRect(),
            Xx = function() {
              const xx = ix.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              for (const Hx of xx) Kx.includes(Hx) || rx.observe(Hx);
              for (const Hx of Kx) xx.includes(Hx) || rx.unobserve(Hx);
              return Kx = xx, xx
            }(),
            Ix = Xx.filter((xx => {
              const Hx = xx.getBoundingClientRect();
              return Hx.width > 0 && Hx.height > 0 && Dx.left < Hx.right + Jx && Dx.right > Hx.left - Jx
            }));
          if (0 === Ix.length && !Ox) return void tx(null);
          const jx = Xx.find((xx => xx.matches(ox))),
            Nx = Math.max(null !== (hx = null === jx || void 0 === jx ? void 0 : jx.getBoundingClientRect().bottom) && void 0 !== hx ? hx : 0, ...Ix.map((xx => xx.getBoundingClientRect().bottom))),
            Ax = null !== (cx = null === Hx || void 0 === Hx || null === (Sx = Hx.offsetParent) || void 0 === Sx ? void 0 : Sx.getBoundingClientRect().top) && void 0 !== cx ? cx : 0;
          tx(Math.ceil(Nx + Jx / 2) - Math.round(Ax))
        }
        const Dx = setInterval(Sx, Xx);
        Sx(), window.addEventListener("resize", Sx);
        const Ix = (0, cx.m)(hx.f, Sx);
        return () => {
          rx.disconnect(), clearInterval(Dx), window.removeEventListener("resize", Sx), Ix()
        }
      }), [xx, Hx, Ox]), Kx
    }
  },
  7900: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(29);

    function hx(xx, Hx) {
      var Ox;
      const [hx, cx] = (0, rx.useState)(null !== (Ox = Kx.g.getItem(xx)) && void 0 !== Ox ? Ox : Hx);
      return [hx, Hx => {
        Kx.g.setItem(xx, Hx), cx(Hx)
      }]
    }
  },
  35872: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      e: () => rx
    });
    const rx = "image/jpeg",
      Kx = "jpg"
  },
  35876: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      d: () => Sx,
      f: () => Dx
    });
    var rx = Ox(2033),
      Kx = Ox(4718),
      hx = Ox(99),
      cx = Ox(2098),
      Jx = Ox(35872);

    function tx() {
      return !(0, hx.isMobileApp)() || rx.c.supports("photos")
    }
    async function Sx(xx) {
      var Hx, Ox;
      if ((0, hx.isMobileApp)()) {
        const {
          saved: Hx
        } = await rx.c.request("photos.save", {
          data: await (0, Kx.e)(xx),
          mimeType: Jx.e
        });
        return Hx ? "saved" : "denied"
      }
      return (0, hx.isIOS)() && null !== (Hx = (Ox = navigator).canShare) && void 0 !== Hx && Hx.call(Ox, {
        files: [xx]
      }) ? Dx(xx) : ((0, cx.e)(xx, xx.name), "saved")
    }
    async function Dx(xx) {
      try {
        return await navigator.share({
          files: [xx]
        }), "shared"
      } catch (Hx) {
        if (Hx instanceof DOMException && "AbortError" === Hx.name) return "rH";
        if (Hx instanceof DOMException && "NotAllowedError" === Hx.name) return "needsTap";
        throw Hx
      }
    }
  },
  35859: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Ix,
      e: () => jx,
      i: () => Nx,
      m: () => Ax
    });
    var rx = Ox(17),
      Kx = Ox(35840),
      hx = Ox(1975),
      cx = Ox(35867);
    const Jx = 64,
      tx = 8;
    async function Sx(xx) {
      try {
        const Hx = await createImageBitmap(xx, {
          resizeWidth: Jx,
          resizeHeight: Jx,
          resizeQuality: "high"
        });
        try {
          const xx = document.createElement("canvas");
          xx.width = Jx, xx.height = Jx;
          const Ox = xx.getContext("2d", {
            willReadFrequently: !0
          });
          return Ox.drawImage(Hx, 0, 0, Jx, Jx),
            function(xx) {
              for (let Hx = 0; Hx < xx.length; Hx += 4)
                if (xx[Hx] > tx || xx[Hx + 1] > tx || xx[Hx + 2] > tx) return !1;
              return !0
            }(Ox.getImageData(0, 0, Jx, Jx).data)
        } finally {
          Hx.close()
        }
      } catch (Hx) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Hx), !1
      }
    }
    var Dx = Ox(35872);
    const ox = 8294400,
      ix = .92,
      Xx = 3;
    class Ix extends Error {
      constructor(xx) {
        super(`The photo came out blank ${xx} times`), this.name = "BlankPhotoError"
      }
    }

    function jx() {
      (0, hx.d)(), rx.b.set({
        screenshotMode: !0
      })
    }

    function Nx() {
      rx.b.set({
        screenshotMode: !1
      })
    }
    async function Ax() {
      const xx = performance.now(),
        Hx = await async function(xx, Hx) {
          let Ox = 0;
          for (; Ox < Xx;) {
            let Kx;
            try {
              Kx = await xx()
            } catch (rx) {
              if (0 === Ox) throw rx;
              return {
                outcome: "failed",
                error: rx,
                blanks: Ox
              }
            }
            if (!await Hx(Kx)) return {
              outcome: "saved",
              blob: Kx,
              blanks: Ox
            };
            Ox++
          }
          return {
            outcome: "refused",
            blanks: Ox
          }
        }((async () => {
          const {
            width: xx,
            height: Hx,
            scale: Ox
          } = function(xx, Hx, Ox) {
            const rx = Math.max(1, xx),
              Kx = Math.max(1, Hx),
              hx = Math.min(Math.max(1, Ox), Math.sqrt(ox / (rx * Kx)));
            return {
              width: Math.round(rx * hx),
              height: Math.round(Kx * hx),
              scale: hx
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Kx.devTools.capturePhoto(xx, Hx, {
            scale: Ox,
            type: Dx.e,
            quality: ix
          })).blob
        }), Sx);
      if (Hx.blanks > 0) {
        const rx = (0, cx.e)();
        Ox.e(315).then((() => Ox(43655))).then((Ox => {
          let {
            reportBlankPhoto: Kx
          } = Ox;
          Kx(Hx.blanks, Hx.outcome, xx, rx)
        })).catch((xx => {
          console.warn("Screenshot mode: couldn't report a blank photo", xx)
        }))
      }
      switch (Hx.outcome) {
        case "saved":
          return new File([Hx.blob], function(xx) {
            const Hx = xx => String(xx).padStart(2, "0"),
              Ox = `${xx.getFullYear()}${Hx(xx.getMonth()+1)}${Hx(xx.getDate())}`,
              rx = `${Hx(xx.getHours())}${Hx(xx.getMinutes())}${Hx(xx.getSeconds())}`;
            return `bloxd-${Ox}-${rx}.${Dx.b}`
          }(new Date), {
            type: Dx.e
          });
        case "refused":
          throw new Ix(Hx.blanks);
        case "failed":
          throw Hx.error
      }
    }
  },
  10446: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => jx,
      c: () => Ix,
      e: () => Xx,
      i: () => ix
    });
    const rx = {
      reason: "matchNotKept"
    };
    const Kx = "replays/m/",
      hx = "A-Za-z0-9_",
      cx = new RegExp(`^${Kx.replace(/\//g,"\\/")}\\d{8}\\/[${hx}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Jx = Ox(170),
      tx = Ox(1824),
      Sx = Ox(107),
      Dx = Ox(1294),
      ox = Ox(10452);

    function ix() {
      const xx = Sx.currentUrl.getSearchParam(Sx.MATCH_REPLAY_PARAM);
      return null === xx ? null : (Sx.currentUrl.removeSearchParam(Sx.MATCH_REPLAY_PARAM), function(xx) {
        return "string" === typeof xx && cx.test(xx)
      }(xx) ? xx : null)
    }

    function Xx() {
      return Sx.currentUrl.getSearchParam(Sx.MATCH_REPLAY_PARAM)
    }

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xx();
      if (null === Hx) return xx;
      const Ox = new URL(xx, window.location.origin);
      return Ox.searchParams.set(Sx.MATCH_REPLAY_PARAM, Hx), Ox.pathname + Ox.search + Ox.hash
    }
    async function jx(xx) {
      (0, ox.h)(ox.d.matchDownloading);
      try {
        return {
          bytes: await tx.b.getMatchReplay(await Dx.userContextManager.getCurrentUserContext(), xx),
          source: {
            fileName: xx.slice(xx.lastIndexOf("/") + 1)
          }
        }
      } catch (Ox) {
        const xx = Ox instanceof Jx.c && 435 === Ox.httpCode && ("object" === typeof(Hx = Ox.responseBody) && null !== Hx && Hx.reason === rx.reason) ? ox.d.matchNotKept : ox.d.matchDownloadFailed;
        throw new Error(xx.text, {
          cause: Ox
        })
      } finally {
        (0, ox.f)(ox.d.matchDownloading)
      }
      var Hx
    }
  },
  35843: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    const rx = new Set(["chunkBorders"])
  },
  35840: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ALL_DEV_TOOLS: () => cx,
      coreDevTools: () => Sx,
      devTools: () => tx
    });
    var rx = Ox(769),
      Kx = Ox(1510),
      hx = Ox(35843);
    const cx = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Jx() {
      const {
        noaDevTools: xx
      } = await Ox.e(277).then((() => Ox(43648)));
      return xx
    }
    const tx = new class {
        constructor() {
          this.loadHost = Jx, this.tools = cx
        }
        setHost(xx) {
          this.tools = null === xx ? cx : xx.tools, this.loadHost = null === xx ? Jx : async () => xx
        }
        supports(xx) {
          return this.tools.has(xx)
        }
        async downloadScene(xx, Hx) {
          const Ox = await this.loadHost();
          await Ox.downloadScene(xx, Hx)
        }
        async setAmbientLightIntensity(xx) {
          const Hx = await this.loadHost();
          await Hx.setAmbientLightIntensity(xx)
        }
        async capturePhoto(xx, Hx, Ox) {
          return (await this.loadHost()).capturePhoto(xx, Hx, Ox)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Sx = {
        tools: hx.c,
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
    rx.G && tx.setHost(Sx), (0, Kx.M)((() => {
      tx.setHost(Sx)
    }))
  },
  36047: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => Kx,
      i: () => ox
    });
    var rx = Ox(1898);

    function Kx(xx) {
      var Hx;
      return {
        ...Jx.store,
        yaw: Jx.store.yaw + (null !== (Hx = rx.d[xx].previewYaw) && void 0 !== Hx ? Hx : 0)
      }
    }
    const hx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      cx = {
        ...hx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Jx = {
        player: hx,
        store: cx,
        showcase: {
          ...cx,
          target: [0, 1.9, 0]
        }
      };

    function tx(xx, Hx) {
      xx instanceof Promise ? xx.then(Hx).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Hx(xx)
    }
    class Sx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Hx;
        this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
      }
      resize(xx, Hx) {
        var Ox;
        this.size = {
          width: xx,
          height: Hx
        }, null === (Ox = this.opened) || void 0 === Ox || Ox.resize(xx, Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class Dx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Hx) {
        var Ox;
        null === (Ox = this.opened) || void 0 === Ox || Ox.setCosmetic(xx, Hx)
      }
      setNametag(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setNametag(xx)
      }
      playEmote(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.playEmote(xx)
      }
      setOrbit(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Hx;
        await this.ready, await (null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.untilDrawn(xx))
      }
      resize() {
        for (var xx, Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        this.size = Ox, null === (xx = this.opened) || void 0 === xx || xx.resize(...Ox)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const ox = new class {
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
        return new Sx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Sx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Sx(this.current().openMobLineup(xx))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Hx) {
        return new Dx(this.current().openCharacter(xx, Hx))
      }
    }
  },
  36041: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx.e,
      d: () => rx.g,
      h: () => rx.i
    });
    var rx = Ox(36047);
    class Kx {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class hx {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(268), Ox.e(285), Ox.e(299), Ox.e(302), Ox.e(92), Ox.e(261), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(91), Ox.e(181)]).then((() => Ox(43679))))), this.characterScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(173), Ox.e(268), Ox.e(285), Ox.e(299), Ox.e(302), Ox.e(92), Ox.e(227), Ox.e(261), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(91), Ox.e(286), Ox.e(180)]).then((() => Ox(43778)))))
      }
      openMob(xx) {
        return this.mobScene.run((Hx => Hx.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((Hx => Hx.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((Hx => Hx.openMobLineupPreview(xx)))
      }
      openCharacter(xx, Hx) {
        return this.characterScene.run((Ox => Ox.openCharacterPreview(xx, Hx)))
      }
    }
    rx.i.setDefaultHost((() => new hx))
  },
  7981: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      e: () => hx
    });
    var rx = Ox(29);
    const Kx = "shaderPack";
    async function hx() {
      var xx;
      let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (xx = await rx.e.getItem(Kx, Hx)) && void 0 !== xx ? xx : null
    }
  },
  36111: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      d: () => hx,
      g: () => Kx
    });
    let rx = "/";

    function Kx(xx) {
      rx = xx
    }

    function hx() {
      return rx
    }
    let cx = !1;
    async function Jx(xx, Hx) {
      if (!cx) {
        cx = !0;
        try {
          const [{
            reloadBloxd: rx
          }, {
            NotificationProvider: Kx
          }] = await Promise.all([Promise.resolve().then((() => Ox(2082))), Promise.resolve().then((() => Ox(1662)))]);
          if (!xx || !0 === await Kx.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void rx(Hx)
        } catch (rx) {
          console.error("Leaving the replay failed", rx)
        }
        cx = !1
      }
    }
  },
  35867: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      h: () => Kx
    });
    let rx = null;

    function Kx() {
      rx = performance.now()
    }

    function hx() {
      return rx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);