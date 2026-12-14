export const id = 185;
export const ids = [185];
export const modules = {
  11939: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      f: () => ap,
      j: () => jp,
      l: () => Ip
    });
    var Zp = gp(11907),
      Tp = gp(4344);
    const zp = [{
        id: "shop",
        key: ".TouchInventoryKey.ShopKey",
        x: "--touch-shop-onscreen-x",
        y: "--touch-shop-onscreen-y",
        on: "--touch-shop-onscreen-on"
      }, {
        id: "bag",
        key: ".TouchInventoryKey.BagKey",
        x: "--touch-bag-onscreen-x",
        y: "--touch-bag-onscreen-y",
        on: null
      }],
      Op = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Dp(pp) {
      return zp.find((op => pp.matches(op.key)))
    }

    function ap(pp) {
      var op, gp;
      return null !== (op = null === (gp = Dp(pp)) || void 0 === gp ? void 0 : gp.id) && void 0 !== op ? op : null
    }

    function Bp(pp) {
      const op = pp.getBoundingClientRect(),
        gp = function(pp) {
          var op;
          const gp = Dp(pp),
            Zp = null === (op = pp.parentElement) || void 0 === op ? void 0 : op.style;
          return gp && Zp ? {
            x: parseFloat(Zp.getPropertyValue(gp.x)) || 0,
            y: parseFloat(Zp.getPropertyValue(gp.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(pp);
      return {
        left: op.left - gp.x,
        top: op.top - gp.y,
        right: op.right - gp.x,
        bottom: op.bottom - gp.y,
        width: op.width,
        height: op.height,
        move: gp
      }
    }

    function Ip(pp, op) {
      return pp.classList.contains((0, Tp.I)(op))
    }

    function lp(pp, op) {
      return ["hotbar", "inventory", op].some((op => pp.classList.contains((0, Tp.I)(op)) || "" !== pp.style.getPropertyValue((0, Tp.O)(op))))
    }

    function bp(pp) {
      return Math.abs(pp) < 1 ? 0 : Math.round(pp)
    }

    function jp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(pp) {
        var op;
        const gp = pp.defaultView;
        if (!gp || !pp.body) return null;
        let Zp = qp.get(pp);
        null !== (op = Zp) && void 0 !== op && op.isConnected || (Zp = pp.createElement("div"), Zp.setAttribute("aria-hidden", "true"), Zp.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", pp.body.appendChild(Zp), qp.set(pp, Zp));
        const Tp = Zp.getBoundingClientRect();
        if (Tp.width <= 0 || Tp.height <= 0) return null;
        return {
          top: Tp.top,
          right: gp.innerWidth - Tp.right,
          bottom: gp.innerHeight - Tp.bottom,
          left: Tp.left
        }
      }(pp);
      const gp = pp.querySelector(Op),
        Tp = pp.defaultView;
      if (!gp || !Tp || null === op || gp.classList.contains("InventoryOpen") || gp.closest(".TouchInventoryOpen") || gp.querySelector("[data-pressing]")) return;
      const Dp = (0, Zp.K)(Tp.innerWidth, Tp.innerHeight, op),
        ap = zp.map((op => {
          var Zp;
          const Tp = gp.querySelector(op.key),
            zp = Tp ? Bp(Tp) : null;
          return {
            vars: op,
            was: null !== (Zp = null === zp || void 0 === zp ? void 0 : zp.move) && void 0 !== Zp ? Zp : {
              x: 0,
              y: 0
            },
            box: zp && zp.width > 0 && zp.height > 0 ? zp : null,
            placed: lp(pp.documentElement, op.id),
            ownMove: Ip(pp.documentElement, op.id)
          }
        })),
        [jp, Cp] = ap,
        ip = jp.box && Cp.box && !jp.ownMove && !Cp.ownMove && (jp.placed || Cp.placed) && jp.box.left < Cp.box.right && Cp.box.left < jp.box.right ? (0, Zp.N)([jp.box, Cp.box]) : null;
      for (const {
          vars: zp,
          was: Op,
          box: Bp,
          placed: Ip
        }
        of ap) {
        let pp = {
          x: 0,
          y: 0
        };
        if (Ip && !Bp) continue;
        const op = null !== ip && void 0 !== ip ? ip : Ip ? Bp : null;
        if (op) {
          const gp = (0, Zp.M)(op, Dp);
          pp = {
            x: bp(gp.x),
            y: bp(gp.y)
          }
        }
        pp.x === Op.x && pp.y === Op.y || (0 === pp.x && 0 === pp.y ? (gp.style.removeProperty(zp.x), gp.style.removeProperty(zp.y), zp.on && gp.style.removeProperty(zp.on)) : (gp.style.setProperty(zp.x, `${pp.x}px`), gp.style.setProperty(zp.y, `${pp.y}px`), zp.on && gp.style.setProperty(zp.on, "1")))
      }
    }
    const qp = new WeakMap
  },
  11930: (pp, op, gp) => {
    gp.d(op, {
      A: () => Vp,
      B: () => ip,
      C: () => qp,
      E: () => Ip,
      I: () => Cp,
      K: () => Fp,
      L: () => Ap,
      N: () => lp,
      b: () => Tp,
      d: () => zp,
      f: () => Up,
      i: () => ap,
      k: () => Dp,
      n: () => Op,
      o: () => vp,
      p: () => bp,
      s: () => Rp,
      w: () => Bp
    });
    var Zp = gp(11935);
    const Tp = 6,
      zp = 4,
      Op = ["HudMove-inventory", "HudLocked-inventory"],
      Dp = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
      ap = [...Op, "HudMove-shop", "HudMove-bag"];

    function Bp(pp) {
      return pp.contains("TouchHotbar") && !pp.contains("TouchHotbarKeysAbove") && !Op.some((op => pp.contains(op)))
    }

    function Ip(pp) {
      let {
        left: op,
        right: gp,
        height: Zp,
        rowTop: Op,
        besideBottom: Dp,
        obstacles: ap
      } = pp;
      const Bp = ap.filter((pp => pp.left < gp + Tp && pp.right > op - Tp));
      let Ip = Dp;
      for (let Tp = 0; Tp <= Bp.length; Tp++) {
        const pp = Bp.filter((pp => pp.top < Ip + zp && pp.bottom > Ip - Zp - zp));
        if (0 === pp.length) break;
        Ip = Math.min(...pp.map((pp => pp.top))) - zp
      }
      return Ip === Dp ? null : Math.ceil(Op - Ip)
    }

    function lp(pp) {
      let {
        start: op,
        end: gp,
        width: Zp,
        zoneRight: zp
      } = pp;
      const Op = Math.max(0, Math.floor(gp - op - Zp));
      return null === zp ? 0 : Math.min(Op, Math.max(0, Math.ceil(zp + Tp - op)))
    }

    function bp(pp) {
      var op;
      const gp = pp.querySelector(".JoystickZone"),
        Zp = null === gp || void 0 === gp ? void 0 : gp.getBoundingClientRect();
      if (!gp || !Zp || 0 === Zp.width) return null;
      const Tp = null === (op = gp.parentElement) || void 0 === op ? void 0 : op.getBoundingClientRect();
      return Tp && Tp.width > 0 ? Math.min(Zp.right, Tp.left + Tp.width * jp) : Zp.right
    }
    const jp = .35;

    function qp(pp) {
      return Array.from(pp.children).filter((pp => !pp.classList.contains("HotBarRow")))
    }

    function Cp(pp, op, gp, Zp) {
      let Tp = pp;
      for (let zp = 0; zp < op.length; zp++) {
        const pp = gp(Tp),
          zp = op.filter((op => op.left < pp.right && op.right > pp.left && op.top < pp.bottom && op.bottom > pp.top));
        if (0 === zp.length) break;
        Tp = Zp(Math.min(...zp.map((pp => pp.top))))
      }
      return Tp
    }

    function ip(pp) {
      return function(pp) {
        const op = [],
          gp = (pp, Zp) => {
            const Tp = pp.getBoundingClientRect();
            if (Tp.width > 0 && Tp.height > 0) op.push(pp);
            else if (Zp < 2)
              for (const op of Array.from(pp.children)) gp(op, Zp + 1)
          };
        for (const Zp of pp) gp(Zp, 0);
        return op
      }(qp(pp).flatMap((pp => pp.classList.contains("AuraBarWrapper") ? [] : pp.classList.contains("BottomScreenStatBarList") ? Array.from(pp.children) : [pp]))).filter((pp => !pp.matches(Up)))
    }
    const Up = "[data-over-keys]",
      rp = 8;

    function dp(pp, op, gp) {
      const Zp = (pp.top + pp.bottom) / 2;
      let Tp = pp.bottom;
      for (let Op = 0; Op <= op.length; Op++) {
        const gp = Tp - (pp.bottom - pp.top),
          zp = op.filter((op => op.left < pp.right && op.right > pp.left && op.top < Tp + rp && op.bottom > gp));
        if (0 === zp.length) break;
        const Op = zp.reduce(((pp, op) => op.top < pp.top ? op : pp));
        if (Op.top < Zp && Op.bottom < pp.bottom) return 0;
        Tp = Op.top - rp
      }
      const zp = Math.ceil(pp.bottom - Tp);
      return pp.top - zp < gp ? 0 : zp
    }

    function Vp(pp) {
      const op = pp.querySelector(".BottomMiddleElements"),
        gp = op ? Array.from(op.querySelectorAll(Up)) : [];
      if (0 === gp.length || pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Tp = Array.from(pp.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Zp.f).filter((pp => null !== pp));
      for (const Zp of gp) {
        const pp = Zp.getBoundingClientRect(),
          op = parseFloat(Zp.style.getPropertyValue("--over-keys-lift")) || 0,
          gp = pp.width > 0 ? dp({
            left: pp.left,
            top: pp.top + op,
            right: pp.right,
            bottom: pp.bottom + op
          }, Tp, 0) : 0;
        gp !== op && (0 === gp ? Zp.style.removeProperty("--over-keys-lift") : Zp.style.setProperty("--over-keys-lift", `${gp}px`))
      }
    }

    function vp(pp, op) {
      var gp;
      const Zp = null === (gp = pp.querySelector(":scope > .AuraBarWrapper")) || void 0 === gp ? void 0 : gp.getBoundingClientRect();
      return (Zp && Zp.height > 0 ? Zp.top : op) - zp
    }
    const Sp = ".BottomScreenMessage, [data-passing-over-row]";

    function Rp(pp, op, gp, Zp, Tp) {
      const zp = pp => pp.map((pp => pp.getBoundingClientRect())),
        Op = Ip({
          ...gp,
          obstacles: zp(gp.obstacles.filter((pp => !pp.matches(Sp))))
        }),
        Dp = op.ownerDocument.defaultView,
        ap = `${null===Dp||void 0===Dp?void 0:Dp.innerWidth}x${null===Dp||void 0===Dp?void 0:Dp.innerHeight}:${Zp}:${Math.round(gp.rowTop)}`,
        Bp = pp.get(op),
        lp = (null === Bp || void 0 === Bp ? void 0 : Bp.at) === ap ? (bp = Bp.rise, jp = Op, null === bp ? jp : null === jp ? bp : Math.max(bp, jp)) : Op;
      var bp, jp;
      const qp = Ip({
        ...gp,
        besideBottom: null === lp ? gp.besideBottom : gp.rowTop - lp,
        obstacles: zp(gp.obstacles)
      });
      return Tp && pp.set(op, {
        at: ap,
        rise: lp
      }), null !== qp && void 0 !== qp ? qp : lp
    }

    function Fp(pp, op, gp, Zp) {
      var Tp;
      return (null === op || void 0 === op ? void 0 : op.shift) !== gp.shift && pp.style.setProperty(Zp.shift, `${gp.shift}px`), (null === op || void 0 === op ? void 0 : op.rise) !== gp.rise && Ap(pp, Zp.riseClass, Zp.rise, gp.rise), (null !== (Tp = null === op || void 0 === op ? void 0 : op.shift) && void 0 !== Tp ? Tp : 0) !== gp.shift
    }

    function Ap(pp, op, gp, Zp) {
      pp.classList.toggle(op, null !== Zp), null === Zp ? pp.style.removeProperty(gp) : pp.style.setProperty(gp, `${Zp}px`)
    }
  },
  11927: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      d: () => lp
    });
    var Zp = gp(11930),
      Tp = gp(4344),
      zp = gp(11939);
    const Op = new WeakMap,
      Dp = new WeakMap,
      ap = new WeakMap,
      Bp = 1.9,
      Ip = "(orientation: portrait) and (max-width: 600px)";

    function lp(pp) {
      bp(pp) && bp(pp)
    }

    function bp(pp) {
      var op, gp, lp;
      const bp = pp.documentElement,
        jp = bp.classList;
      if (!jp.contains("TouchHotbar") || !jp.contains("TouchHotbarKeysAbove") || Zp.n.some((pp => jp.contains(pp))) || !1 !== (null === (op = pp.defaultView) || void 0 === op || null === (gp = op.matchMedia) || void 0 === gp ? void 0 : gp.call(op, Ip).matches)) return !1;
      const qp = pp.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Cp = null === qp || void 0 === qp ? void 0 : qp.closest(".BottomMiddleElements"),
        ip = null === qp || void 0 === qp ? void 0 : qp.parentElement,
        Up = null === ip || void 0 === ip ? void 0 : ip.querySelector(".HotBarGameItemsContainer");
      if (!qp || !Cp || !ip || !Up || Cp.classList.contains("TouchInventoryOpen") || qp.querySelector("[data-pressing]")) return !1;
      const rp = function(pp, op) {
          const gp = pp.getBoundingClientRect();
          if (0 === gp.width) return null;
          const Zp = [gp, ...Array.from(pp.children).filter((pp => {
            const gp = (0, zp.f)(pp);
            return null !== gp && !(0, zp.l)(op, gp)
          })).map((pp => (0, zp.b)(pp))).filter((pp => pp.width > 0))];
          return {
            left: Math.min(...Zp.map((pp => pp.left))),
            top: Math.min(...Zp.map((pp => pp.top))),
            right: Math.max(...Zp.map((pp => pp.right))),
            bottom: Math.max(...Zp.map((pp => pp.bottom)))
          }
        }(qp, bp),
        dp = Dp.get(Cp),
        Vp = {
          shift: 0,
          rise: null
        };
      let vp = 0;
      if (rp) {
        var Sp;
        const op = Up.getBoundingClientRect(),
          gp = rp.right - rp.left,
          Dp = rp.bottom - rp.top;
        Vp.shift = (0, Zp.N)({
          start: op.left,
          end: op.right,
          width: gp,
          zoneRight: (0, Zp.p)(pp)
        });
        const ap = ip.getBoundingClientRect().top,
          Ip = (0, Zp.o)(Cp, ap),
          lp = (0, Zp.B)(Cp).filter((pp => !pp.classList.contains("BottomScreenMessage"))),
          jp = op.left + Vp.shift;
        if (Vp.rise = (0, Zp.s)(Op, Cp, {
            left: jp,
            right: jp + gp,
            height: Dp,
            rowTop: ap,
            besideBottom: Ip,
            obstacles: lp
          }, `${Math.round(op.left)}+${Vp.shift}:${Math.round(gp)}x${Math.round(Dp)}`, (null !== (Sp = null === dp || void 0 === dp ? void 0 : dp.shift) && void 0 !== Sp ? Sp : 0) === Vp.shift), (0, zp.l)(bp, "shop") || (0, zp.l)(bp, "bag")) {
          const op = Bp * (0, Tp.T)(pp),
            gp = null !== Vp.rise ? ap - Vp.rise : ap - Zp.d - (qp.classList.contains("NoAuraBar") ? 0 : op);
          vp = Math.round(ap - Zp.d - op - gp)
        }
      }
      return Dp.set(Cp, Vp), (null !== (lp = ap.get(Cp)) && void 0 !== lp ? lp : 0) !== vp && (0 === vp ? Cp.style.removeProperty("--touch-keys-above-moved-drop") : Cp.style.setProperty("--touch-keys-above-moved-drop", `${vp}px`), ap.set(Cp, vp)), (0, Zp.K)(Cp, dp, Vp, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11941: (pp, op, gp) => {
    gp.d(op, {
      e: () => yp,
      g: () => Mp
    });
    var Zp = gp(64),
      Tp = gp(20),
      zp = gp(11907),
      Op = gp(4344),
      Dp = gp(11935),
      ap = gp(6167),
      Bp = gp(1432),
      Ip = gp(11930),
      lp = gp(11939),
      bp = gp(11927);
    const jp = 8,
      qp = 10,
      Cp = 6.5;

    function ip(pp) {
      var op, gp, Zp, Tp;
      const zp = pp.querySelector(".BottomMiddleElements"),
        Op = null === zp || void 0 === zp || null === (op = zp.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === op ? void 0 : op.getBoundingClientRect();
      if (!zp || !Op || 0 === Op.width || zp.classList.contains("TouchInventoryOpen")) return;
      const ap = null === (gp = zp.querySelector(":scope > .AuraBarWrapper")) || void 0 === gp ? void 0 : gp.getBoundingClientRect(),
        Bp = parseFloat(null !== (Zp = null === (Tp = pp.defaultView) || void 0 === Tp ? void 0 : Tp.getComputedStyle(pp.documentElement).fontSize) && void 0 !== Zp ? Zp : "") || 16,
        lp = [...(0, Ip.B)(zp), ...Array.from(zp.querySelectorAll(Ip.f)), ...Array.from(zp.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((pp => pp.classList.contains("TouchInventoryKey") ? (0, Dp.f)(pp) : pp.getBoundingClientRect())).filter((pp => null !== pp && pp.right > pp.left && pp.bottom > pp.top)),
        bp = ap && ap.height > 0 ? null : function(pp) {
          let {
            slotsLeft: op,
            slotsRight: gp,
            slotsTop: Zp,
            reach: Tp,
            minRoom: zp,
            boxes: Op
          } = pp, Dp = gp + jp;
          for (const Bp of Op) Bp.left < gp && Bp.right > op && Bp.top < Zp && Bp.bottom > Zp - Tp && (Dp = Math.min(Dp, Bp.left));
          const ap = Math.floor(Dp - jp - op);
          return ap >= zp ? ap : null
        }({
          slotsLeft: Op.left,
          slotsRight: Op.right,
          slotsTop: Op.top,
          reach: Cp * Bp,
          minRoom: qp * Bp,
          boxes: lp
        }),
        ip = null === bp ? "" : `${bp}px`;
      zp.style.getPropertyValue("--selected-name-room") !== ip && (0, Ip.L)(zp, "NameOverSlots", "--selected-name-room", bp)
    }
    var Up = gp(11949);

    function rp(pp) {
      var op, gp, Zp, Tp;
      let zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : op => (0, Ip.E)({
        ...pp,
        ...op
      });
      if (pp.shopMoved) return {
        overSlots: !0,
        shift: (0, Ip.N)({
          start: pp.slotsLeft,
          end: pp.slotsRight,
          width: pp.width,
          zoneRight: pp.zoneRight
        }),
        rise: null
      };
      const Op = null !== (op = pp.endLift) && void 0 !== op ? op : 0,
        Dp = Math.min(null !== (gp = pp.roomWidth) && void 0 !== gp ? gp : pp.width, pp.width),
        ap = Math.min(null !== (Zp = pp.roomHeight) && void 0 !== Zp ? Zp : pp.height, pp.height),
        Bp = Op > 0 || Dp !== pp.width || ap !== pp.height,
        lp = {
          left: pp.endRight - Dp,
          right: pp.endRight,
          height: ap,
          besideBottom: pp.endBottom,
          judge: Bp
        },
        bp = function(pp, op, gp, Zp) {
          const Tp = Ip.b;
          return vp(pp, op, gp, Zp, pp.touchKeys, Tp, (pp => ({
            left: op.left - Tp,
            top: pp - op.height - Tp,
            right: op.right + Tp,
            bottom: pp + Tp
          })))
        }(pp, lp, zp(lp), zp);
      if (!Bp) return {
        overSlots: !1,
        shift: 0,
        rise: dp(pp, Vp(pp, lp, bp, zp))
      };
      const jp = pp.endBottom - Op,
        qp = null === bp ? jp : Math.min(jp, pp.rowTop - bp),
        Cp = {
          left: pp.endRight - pp.width,
          right: pp.endRight,
          height: pp.height,
          besideBottom: qp
        },
        ip = qp === jp ? zp(Cp) : null !== (Tp = zp(Cp)) && void 0 !== Tp ? Tp : Math.ceil(pp.rowTop - qp);
      return {
        overSlots: !1,
        shift: 0,
        rise: dp(pp, Vp(pp, Cp, ip, zp))
      }
    }

    function dp(pp, op) {
      return null === op ? null : Math.min(op, Math.max(0, Math.floor(pp.rowTop - pp.height)))
    }

    function Vp(pp, op, gp, Zp) {
      var Tp;
      const zp = op.right - Math.max(pp.width, Sp);
      return vp(pp, op, gp, Zp, null !== (Tp = pp.keyFaces) && void 0 !== Tp ? Tp : [], Ip.d, (gp => ({
        left: zp,
        top: gp - Math.max(pp.height, Sp),
        right: op.right,
        bottom: gp
      })))
    }

    function vp(pp, op, gp, Zp, Tp, zp, Op) {
      return (0, Ip.I)(gp, Tp, (gp => Op(null === gp ? op.besideBottom : pp.rowTop - gp)), (gp => {
        var Tp;
        const Op = gp - zp;
        return null !== (Tp = Zp({
          ...op,
          besideBottom: Op,
          judge: !0
        })) && void 0 !== Tp ? Tp : Math.ceil(pp.rowTop - Op)
      }))
    }
    const Sp = 36,
      Rp = 6,
      Fp = new WeakMap,
      Ap = new WeakMap;

    function yp(pp) {
      let {
        inGame: op = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      sp(pp) && sp(pp), (0, bp.d)(pp), (0, Up.b)(pp), op && (0, lp.j)(pp), (0, Ip.A)(pp), ip(pp)
    }

    function sp(pp) {
      var op, gp, Zp;
      const Tp = pp.documentElement.classList,
        zp = (0, lp.l)(pp.documentElement, "shop");
      if (!(0, Ip.w)(Tp) || zp && (null === (op = pp.defaultView) || void 0 === op || null === (gp = op.matchMedia) || void 0 === gp || !gp.call(op, Bp.b).matches)) return !1;
      const Op = pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Dp = null === Op || void 0 === Op ? void 0 : Op.parentElement,
        ap = null === Op || void 0 === Op ? void 0 : Op.closest(".BottomMiddleElements"),
        bp = null === ap || void 0 === ap ? void 0 : ap.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Op || !Dp || !ap || !bp || ap.classList.contains("TouchInventoryOpen")) return !1;
      const jp = Op.getBoundingClientRect(),
        qp = function(pp) {
          const op = pp.querySelector(".BagKey"),
            gp = op.offsetHeight;
          if (0 === gp) return null;
          const Zp = pp.getBoundingClientRect(),
            Tp = Math.max(0, op.getBoundingClientRect().height - gp);
          return {
            right: Zp.right,
            bottom: Zp.bottom - gp - Rp,
            lift: Tp
          }
        }(Dp);
      if (0 === jp.width || null === qp) return !1;
      const Cp = bp.getBoundingClientRect(),
        ip = Dp.getBoundingClientRect().top,
        Up = Fp.get(ap),
        dp = (0, Ip.B)(ap),
        Vp = rp({
          slotsLeft: Cp.left,
          slotsRight: Cp.right,
          width: jp.width,
          height: jp.height,
          roomWidth: Op.offsetWidth || jp.width,
          roomHeight: Op.offsetHeight || jp.height,
          zoneRight: (0, Ip.p)(pp),
          rowTop: ip,
          obstacles: [],
          endRight: qp.right,
          endBottom: qp.bottom,
          endLift: qp.lift,
          touchKeys: kp(pp),
          keyFaces: Jp(pp),
          shopMoved: zp
        }, (pp => {
          var op, gp;
          return (0, Ip.s)(Ap, ap, {
            ...pp,
            rowTop: ip,
            obstacles: dp
          }, `end ${Math.round(qp.bottom-pp.besideBottom)}:${Math.round(pp.right-pp.left)}x${Math.round(pp.height)}`, !(null !== (op = pp.judge) && void 0 !== op && op) && !(null !== (gp = null === Up || void 0 === Up ? void 0 : Up.overSlots) && void 0 !== gp && gp))
        }));
      Fp.set(ap, Vp), (null === Up || void 0 === Up ? void 0 : Up.overSlots) !== Vp.overSlots && ap.classList.toggle("ShopOverSlots", Vp.overSlots);
      return (0, Ip.K)(ap, Up, Vp, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Zp = null === Up || void 0 === Up ? void 0 : Up.overSlots) && void 0 !== Zp && Zp) !== Vp.overSlots
    }

    function Jp(pp) {
      return Array.from(pp.querySelectorAll(Lp)).flatMap((pp => {
        const op = pp.firstElementChild ? (0, Dp.b)(pp) : null;
        return op && op.right > op.left && op.bottom > op.top ? [op] : []
      }))
    }
    const Lp = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function kp(pp) {
      return Array.from(pp.querySelectorAll(Lp)).flatMap((pp => {
        const op = pp.getBoundingClientRect();
        return op.width > 0 && op.height > 0 ? [(0, zp.l)(op)] : []
      }))
    }

    function Mp(pp, op, gp) {
      (0, Zp.useLayoutEffect)((() => {
        var op;
        const Zp = null === (op = pp.current) || void 0 === op ? void 0 : op.closest(".BottomMiddleElements");
        if (!Zp || gp) return;
        const zp = new ResizeObserver((() => {
          qp(!1)
        }));
        let Dp = "";
        const Bp = new MutationObserver((pp => {
            const op = (0, Up.d)(pp[0].target);
            op !== Dp && (Dp = op, qp(!1))
          })),
          lp = () => {
            zp.disconnect(), Bp.disconnect();
            const pp = document.querySelector(".JoystickZone"),
              op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".Joystick");
            op && (Dp = (0, Up.d)(op), Bp.observe(op, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const gp of [pp, document.querySelector(".BottomRightElements"), Zp, Zp.querySelector(".HotBarGameItemsContainer"), ...(0, Ip.B)(Zp), ...Zp.querySelectorAll(Ip.f)]) gp && zp.observe(gp)
          };
        let bp = null,
          jp = !1;
        const qp = pp => {
            jp ||= pp, bp ??= requestAnimationFrame((() => {
              bp = null, jp && (jp = !1, lp()), yp(document)
            }))
          },
          Cp = new MutationObserver((() => {
            qp(!0)
          }));
        Cp.observe(Zp, {
          childList: !0
        });
        for (const pp of (0, Ip.C)(Zp)) Cp.observe(pp, {
          childList: !0,
          subtree: !0
        });
        yp(document), lp();
        const ip = () => {
            qp(!0)
          },
          rp = [(0, Tp.f)(Op.f, ip), (0, Tp.f)(ap.c, ip)],
          dp = new MutationObserver((() => {
            qp(!1)
          }));
        return pp.current && dp.observe(pp.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          dp.disconnect(), null !== bp && cancelAnimationFrame(bp), zp.disconnect(), Bp.disconnect(), Cp.disconnect();
          for (const pp of rp) pp()
        }
      }), [pp, op, gp])
    }
  },
  11949: (pp, op, gp) => {
    gp.d(op, {
      b: () => ip,
      d: () => Cp
    });
    var Zp = gp(11907),
      Tp = gp(11930),
      zp = gp(11939),
      Op = gp(11927),
      Dp = gp(6585);
    const ap = 36;

    function Bp(pp, op, gp, zp) {
      var Op, Dp;
      let ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Tp.b;
      if (!op) return {
        x: 0,
        y: 0
      };
      const Bp = {
        left: op.left - ap,
        top: op.top - ap,
        right: op.right + ap,
        bottom: op.bottom + ap
      };
      if (!(0, Zp.s)(pp, Bp, 0)) return {
        x: 0,
        y: 0
      };
      const Ip = [{
          x: 0,
          y: Bp.top - pp.bottom
        }, {
          x: 0,
          y: Bp.bottom - pp.top
        }, {
          x: Bp.left - pp.right,
          y: 0
        }, {
          x: Bp.right - pp.left,
          y: 0
        }].sort(((pp, op) => Math.abs(pp.x) + Math.abs(pp.y) - (Math.abs(op.x) + Math.abs(op.y)))),
        lp = op => ({
          left: pp.left + op.x,
          top: pp.top + op.y,
          right: pp.right + op.x,
          bottom: pp.bottom + op.y
        }),
        bp = pp => {
          const op = lp(pp);
          return op.left >= gp.left && op.top >= gp.top && op.right <= gp.right && op.bottom <= gp.bottom
        },
        jp = null !== (Op = null !== (Dp = Ip.find((pp => bp(pp) && (pp => !zp.some((op => (0, Zp.s)(lp(pp), op, 0))))(pp)))) && void 0 !== Dp ? Dp : Ip.find(bp)) && void 0 !== Op ? Op : Ip[0];
      return {
        x: Math.round(jp.x),
        y: Math.round(jp.y)
      }
    }

    function Ip(pp, op, gp, zp) {
      let Op = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Tp.b;
      if (!op || !(0, Zp.s)(pp, {
          left: op.left - Op,
          top: op.top - Op,
          right: op.right + Op,
          bottom: op.bottom + Op
        }, 0)) return {
        x: 0,
        y: 0
      };
      const Dp = (0, Tp.I)(Math.floor(op.top - Op - pp.bottom), zp, (op => ({
        left: pp.left,
        top: pp.top + op,
        right: pp.right,
        bottom: pp.bottom + op
      })), (op => Math.floor(op - Op - pp.bottom)));
      return pp.top + Dp >= gp.top ? {
        x: 0,
        y: Dp
      } : {
        x: 0,
        y: 0
      }
    }
    const lp = new WeakMap,
      bp = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function jp(pp, op) {
      var gp;
      const Zp = `${op.x},${op.y}`;
      if ((null !== (gp = lp.get(pp)) && void 0 !== gp ? gp : "0,0") !== Zp) {
        lp.set(pp, Zp);
        for (const [gp, Tp] of [
            [bp[0], 0 === op.x ? "" : `${op.x}px`],
            [bp[1], 0 === op.y ? "" : `${op.y}px`],
            [bp[2], "0,0" === Zp ? "" : "1"]
          ]) "" === Tp ? pp.style.removeProperty(gp) : pp.style.setProperty(gp, Tp)
      }
    }
    const qp = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function Cp(pp) {
      const {
        classList: op,
        style: gp
      } = pp, Zp = op.contains("Resting") || op.contains("AutorunHome");
      return [op.contains("Resting"), Zp, gp.display, gp.width, Zp ? gp.transform : "" !== gp.transform].join("|")
    }

    function ip(pp) {
      var op;
      const gp = pp.documentElement.classList,
        Zp = pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        lp = null === Zp || void 0 === Zp ? void 0 : Zp.closest(".BottomMiddleElements"),
        bp = null !== lp && void 0 !== lp ? lp : pp.querySelector(".BottomMiddleElements"),
        Cp = pp.defaultView,
        ip = (0, zp.l)(pp.documentElement, "shop"),
        Up = (0, Tp.w)(gp) && !ip;
      if (!Zp || !lp || !Cp || !gp.contains("TouchHotbar") || ip || !Up && (!gp.contains("TouchHotbarKeysAbove") || !0 !== (null === (op = Cp.matchMedia) || void 0 === op ? void 0 : op.call(Cp, Op.c).matches)) || "hidden" === getComputedStyle(Zp).visibility) return void(bp && jp(bp, {
        x: 0,
        y: 0
      }));
      if (Zp.closest(".InventoryOpen") || pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const rp = function(pp, op) {
        const gp = pp.querySelector(".JoystickZone .Joystick"),
          Zp = null === gp || void 0 === gp ? void 0 : gp.closest(".JoystickZone");
        if (!gp || !Zp) return null;
        const Tp = gp.classList.contains("Resting"),
          zp = Tp && pp.documentElement.classList.contains(Dp.e),
          Op = function(pp) {
            let {
              resting: op,
              shown: gp,
              placed: Zp
            } = pp;
            return op ? gp ? "drawn" : "none" : gp ? Zp ? "hold" : "drawn" : "placeholder"
          }({
            resting: Tp || gp.classList.contains("AutorunHome"),
            shown: !zp && "none" !== op.getComputedStyle(gp).display,
            placed: "" !== gp.style.transform
          });
        if ("hold" === Op || "none" === Op) return "hold" === Op ? "hold" : null;
        const ap = Zp.getBoundingClientRect();
        if (0 === ap.width || 0 === ap.height) return null;
        const Bp = "drawn" === Op && (Tp || gp.classList.contains("AutorunHome")) ? function(pp, op) {
          const gp = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(pp.style.transform),
            Zp = parseFloat(pp.style.width);
          if (!gp || !(Zp > 0)) return null;
          const Tp = op.left + Number(gp[1]),
            zp = op.top + Number(gp[2]);
          return {
            left: Tp,
            top: zp,
            right: Tp + Zp,
            bottom: zp + Zp
          }
        }(gp, ap) : null;
        if (Bp) return Bp;
        if ("drawn" === Op) {
          var Ip;
          const pp = (null !== (Ip = gp.querySelector(".JoystickBase")) && void 0 !== Ip ? Ip : gp).getBoundingClientRect();
          return pp.width > 0 ? {
            left: pp.left,
            top: pp.top,
            right: pp.right,
            bottom: pp.bottom
          } : null
        }
        const lp = parseFloat(gp.style.width);
        if (!(lp > 0)) return null;
        const bp = ap.left + .15 * op.innerWidth,
          jp = ap.top + .5 * op.innerHeight;
        return {
          left: bp,
          top: jp,
          right: bp + lp,
          bottom: jp + lp
        }
      }(pp, Cp);
      if ("hold" === rp) return;
      jp(lp, {
        x: 0,
        y: 0
      });
      const dp = (0, zp.b)(Zp);
      if (0 === dp.width) return;
      const Vp = {
          left: Math.min(dp.left, dp.right - ap),
          top: Math.min(dp.top, dp.bottom - ap),
          right: dp.right,
          bottom: dp.bottom
        },
        vp = pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Sp = vp && "hidden" !== getComputedStyle(vp).visibility ? (0, zp.b)(vp) : null,
        Rp = Sp && Sp.width > 0 && Sp.height > 0 ? [{
          left: Sp.left,
          top: Math.min(Sp.top, Sp.bottom - ap),
          right: Math.max(Sp.right, Sp.left + ap),
          bottom: Sp.bottom
        }] : [],
        Fp = Up ? (0, Tp.B)(lp) : [],
        Ap = Rp.concat(Array.from(pp.querySelectorAll(qp)).concat(Fp).flatMap((pp => {
          const op = pp.getBoundingClientRect();
          return op.width > 0 && op.height > 0 ? [{
            left: op.left,
            top: op.top,
            right: op.right,
            bottom: op.bottom
          }] : []
        })));
      jp(lp, (Up ? Ip : Bp)(Vp, rp, {
        left: 0,
        top: 0,
        right: Cp.innerWidth,
        bottom: Cp.innerHeight
      }, Ap))
    }
  },
  11935: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp,
      f: () => lp,
      h: () => Cp
    });
    var Zp = gp(64),
      Tp = gp(20),
      zp = gp(11907),
      Op = gp(4344),
      Dp = gp(11922),
      ap = gp(11913),
      Bp = gp(6167);

    function Ip(pp) {
      const op = pp.getBoundingClientRect();
      return op.width > 0 && op.height > 0 ? (0, zp.l)(op) : null
    }

    function lp(pp) {
      if (pp.classList.contains("TouchInventoryKey") && pp.classList.contains("Hidden")) return null;
      const op = pp.ownerDocument.documentElement.classList,
        gp = pp.classList.contains("ShopKey") ? "HudHide-shop" : pp.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== gp && (op.contains(gp) || op.contains("HudHide-inventory")) ? null : Ip(pp)
    }

    function bp(pp) {
      const op = Ip(pp),
        gp = pp.firstElementChild;
      if (null === op) return null;
      const {
        x: Zp,
        y: Tp
      } = (0, zp.e)(op), Op = gp.offsetWidth / 2, Dp = gp.offsetHeight / 2;
      return {
        left: Zp - Op,
        top: Tp - Dp,
        right: Zp + Op,
        bottom: Tp + Dp
      }
    }
    const jp = `.TouchInventoryKey, .TouchSprintKey, ${Op.c}`;

    function qp(pp, op) {
      const gp = op.map((op => {
        const gp = pp.ownerDocument.createElement("div");
        return gp.className = `TouchSlotProbe TouchSlot${op}`, {
          slot: op,
          probe: gp
        }
      }));
      pp.append(...gp.map((pp => {
        let {
          probe: op
        } = pp;
        return op
      })));
      try {
        const Zp = gp.map((pp => {
          let {
            slot: op,
            probe: gp
          } = pp;
          return {
            slot: op,
            face: Ip(gp)
          }
        }));
        if (Zp.every((pp => {
            let {
              face: op
            } = pp;
            return null === op
          }))) return null;
        const Tp = [...pp.querySelectorAll(":scope > .TouchKeyHit")].filter((pp => pp.classList.contains("BoostKey") || !op.some((op => pp.classList.contains(`TouchSlot${op}`))))).map(bp),
          Op = [...pp.ownerDocument.querySelectorAll(jp)].map(lp);
        return function(pp, op) {
          const gp = [...op],
            Zp = [],
            Tp = [];
          for (const {
              face: Dp,
              slot: Bp
            }
            of pp) null !== Dp && (gp.some((pp => (0, zp.s)(Dp, pp, ap.d))) ? Tp.push(Bp) : (Zp.push(Bp), gp.push(Dp)));
          const Op = [...Zp, ...Tp];
          return pp.map((pp => {
            let {
              slot: op,
              face: gp
            } = pp;
            return null === gp ? op : Op.shift()
          }))
        }(Zp, [...Tp, ...Op].filter((pp => null !== pp)))
      } finally {
        for (const {
            probe: pp
          }
          of gp) pp.remove()
      }
    }

    function Cp(pp, op) {
      const [gp, zp] = (0, Zp.useState)((() => (0, Dp.j)(pp)));
      return (0, Zp.useLayoutEffect)((() => {
        var gp;
        const Zp = op.current;
        if (!Zp) return;
        const ap = (0, Dp.j)(pp),
          Ip = () => {
            const pp = qp(Zp, ap);
            zp((op => {
              const gp = null !== pp && void 0 !== pp ? pp : op.length === ap.length ? op : ap;
              return gp.join() === op.join() ? op : gp
            }))
          };
        Ip(), window.addEventListener("resize", Ip);
        const lp = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Ip);
        null === lp || void 0 === lp || lp.observe(null !== (gp = Zp.closest(".BottomRightElements")) && void 0 !== gp ? gp : Zp);
        const bp = [(0, Tp.f)(Op.f, Ip), (0, Tp.f)(Bp.c, Ip), (0, Tp.f)(Op.u, Ip)];
        return () => {
          window.removeEventListener("resize", Ip), null === lp || void 0 === lp || lp.disconnect();
          for (const pp of bp) pp()
        }
      }), [pp, op]), gp.length === (0, Dp.j)(pp).length ? gp : (0, Dp.j)(pp)
    }
  },
  11907: (pp, op, gp) => {
    gp.d(op, {
      A: () => Op,
      B: () => ip,
      F: () => lp,
      G: () => ap,
      J: () => bp,
      K: () => Bp,
      M: () => qp,
      N: () => zp,
      e: () => Tp,
      i: () => Dp,
      l: () => Zp,
      p: () => Cp,
      s: () => jp,
      w: () => Ip
    });
    const Zp = pp => ({
      left: pp.left,
      top: pp.top,
      right: pp.right,
      bottom: pp.bottom
    });

    function Tp(pp) {
      return {
        x: (pp.left + pp.right) / 2,
        y: (pp.top + pp.bottom) / 2
      }
    }

    function zp(pp) {
      return 0 === pp.length ? null : pp.reduce(((pp, op) => ({
        left: Math.min(pp.left, op.left),
        top: Math.min(pp.top, op.top),
        right: Math.max(pp.right, op.right),
        bottom: Math.max(pp.bottom, op.bottom)
      })))
    }

    function Op(pp, op) {
      const gp = Math.max(0, (op - (pp.right - pp.left)) / 2),
        Zp = Math.max(0, (op - (pp.bottom - pp.top)) / 2);
      return {
        left: pp.left - gp,
        top: pp.top - Zp,
        right: pp.right + gp,
        bottom: pp.bottom + Zp
      }
    }

    function Dp(pp, op) {
      return op.x >= pp.left && op.x <= pp.right && op.y >= pp.top && op.y <= pp.bottom
    }

    function ap(pp, op, gp) {
      let Zp = null,
        zp = 1 / 0;
      for (const {
          id: Tp,
          box: Op
        }
        of op) {
        const op = (Op.right - Op.left) * (Op.bottom - Op.top);
        Dp(Op, pp) && op < zp && (zp = op, Zp = Tp)
      }
      if (null !== Zp) return Zp;
      let ap = 1 / 0;
      for (const {
          id: Bp,
          box: Ip
        }
        of op) {
        if (!Dp(Op(Ip, gp), pp)) continue;
        const op = Tp(Ip),
          zp = Math.hypot(pp.x - op.x, pp.y - op.y);
        zp < ap && (ap = zp, Zp = Bp)
      }
      return Zp
    }

    function Bp(pp, op, gp) {
      return {
        left: gp.left,
        top: gp.top,
        right: pp - gp.right,
        bottom: op - gp.bottom
      }
    }

    function Ip(pp, op, gp, Zp) {
      const Tp = (pp, op, gp) => Math.max(Math.min(op, 0), Math.min(Math.max(gp, 0), pp));
      return {
        x: Tp(op, Zp.left - pp.left, Zp.right - pp.right),
        y: Tp(gp, Zp.top - pp.top, Zp.bottom - pp.bottom)
      }
    }

    function lp(pp, op, gp, Zp, Tp) {
      const zp = pp.dx * Zp + op,
        Op = pp.dy * Tp + gp,
        Dp = pp => Math.max(-1, Math.min(1, pp));
      return {
        dx: Dp(zp / Zp),
        dy: Dp(Op / Tp)
      }
    }

    function bp(pp, op, gp, Zp) {
      return op <= 0 || gp <= 0 ? 1 : Math.max(.05, Math.min(1, pp / op, Zp / gp))
    }

    function jp(pp, op, gp) {
      return Math.min(pp.right, op.right) - Math.max(pp.left, op.left) > gp && Math.min(pp.bottom, op.bottom) - Math.max(pp.top, op.top) > gp
    }

    function qp(pp, op) {
      const gp = (pp, op, gp, Zp) => op - pp > Zp - gp ? gp - pp > op - Zp ? Zp - op : gp - pp : pp < gp ? gp - pp : op > Zp ? Zp - op : 0;
      return {
        x: gp(pp.left, pp.right, op.left, op.right),
        y: gp(pp.top, pp.bottom, op.top, op.bottom)
      }
    }

    function Cp(pp, op, gp) {
      return jp(pp, {
        left: 0,
        top: 0,
        right: op,
        bottom: gp
      }, 0)
    }

    function ip(pp, op) {
      let {
        avoid: gp = null,
        bounds: Zp = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Tp = 0, zp = 1 / 0;
      return pp.forEach(((pp, Op) => {
        const Dp = op.filter((op => jp(pp, op, 0))).length,
          ap = null !== Zp && (pp.left < Zp.left || pp.top < Zp.top || pp.right > Zp.right || pp.bottom > Zp.bottom),
          Bp = Dp + (gp && jp(pp, gp, 0) ? 1e3 : 0) + (ap ? 1e6 : 0);
        Bp < zp && (Tp = Op, zp = Bp)
      })), Tp
    }
  },
  11905: (pp, op, gp) => {
    gp.d(op, {
      C: () => Bp,
      D: () => jp,
      F: () => bp,
      I: () => lp,
      b: () => Dp,
      e: () => Vp,
      g: () => dp,
      h: () => rp,
      l: () => ap,
      n: () => qp,
      q: () => Ip,
      u: () => Sp,
      y: () => vp
    });
    var Zp = gp(11907),
      Tp = gp(4291);
    const zp = {
        sprint: "joystick",
        quickChat: "chat",
        jump: "cluster",
        crouch: "cluster",
        attack: "cluster",
        use: "cluster",
        extra: "cluster",
        game: "cluster",
        zoom: "cluster",
        drop: "cluster",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(Tp.E.map((pp => [pp, "menu"])))
      },
      Op = pp => Tp.v.filter((op => zp[op] === pp)),
      Dp = new Set(Op("cluster")),
      ap = new Set(Op("inventory")),
      Bp = pp => "inventory" === pp || ap.has(pp),
      Ip = pp => {
        const op = zp[pp];
        return void 0 === op ? [] : [op, ...Ip(op)]
      },
      lp = pp => [pp, ...Ip(pp)],
      bp = (pp, op, gp) => "bag" === pp && op ? gp("inventory") ? ["inventory"] : gp("shop") ? [pp, "shop"] : [pp] : [pp],
      jp = (pp, op, gp, Tp) => {
        const zp = pp => {
          const zp = op[pp],
            {
              x: Op,
              y: Dp
            } = zp && Tp(pp) ? (0, Zp.M)(zp, gp) : {
              x: 0,
              y: 0
            };
          return zp && {
            left: zp.left + Op,
            top: zp.top + Dp,
            right: zp.right + Op,
            bottom: zp.bottom + Dp
          }
        };
        return pp.flatMap((pp => {
          const Op = op[pp];
          if ("inventory" !== pp || !Op || Op.right - Op.left <= gp.right - gp.left && Op.bottom - Op.top <= gp.bottom - gp.top) return [pp];
          const [Dp, ap] = [zp("shop"), zp("bag")];
          return Dp && ap && !(0, Zp.s)(Dp, ap, 0) ? ["shop", "bag"].filter(Tp) : [pp]
        }))
      },
      qp = new Map([
        ["cluster", Dp],
        ["inventory", ap]
      ]),
      Cp = ["cluster"],
      ip = [...Cp, ...Tp.v.filter((pp => !Cp.includes(pp) && !zp[pp]))],
      Up = pp => [pp, ...Op(pp).flatMap(Up)],
      rp = ip.flatMap(Up).map((pp => ({
        id: pp,
        label: `hudLayout:${pp}`,
        ...Tp.t[pp],
        parent: zp[pp]
      }))),
      dp = Object.fromEntries(rp.map((pp => [pp.id, pp]))),
      Vp = "data-hud-el";

    function vp(pp, op, gp, Zp) {
      const Tp = gp(function(pp, op) {
          return "attack" !== pp || op ? dp[pp].label : "hudLayout:attackContext"
        }(pp, op)),
        zp = Zp[pp];
      return zp ? gp("hudLayout:slotWithKey", {
        slot: Tp,
        key: zp
      }) : Tp
    }

    function Sp(pp, op, gp, Zp) {
      return pp.map((pp => vp(pp, op, gp, Zp))).join(", ")
    }
  },
  11922: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap,
      e: () => Op,
      f: () => zp,
      j: () => Dp,
      m: () => jp,
      n: () => Ip,
      r: () => bp,
      v: () => lp,
      w: () => Bp
    });
    var Zp = gp(1407),
      Tp = gp(4291);
    const zp = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Op = {
        J: "jump",
        C: "crouch",
        A: "attack",
        P: "attack",
        U: "use",
        X: "extra",
        G: "game",
        Z: "zoom",
        D: "drop"
      };

    function Dp(pp) {
      return pp ? ["X"] : ["P", "X"]
    }
    const ap = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      legacyRow: Zp.c ? null : Object.freeze({
        rowIcons: Tp.E,
        pinnedIcons: Object.freeze({
          rightOfCamera: null,
          leftEnd: null
        })
      })
    });

    function Bp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const gp = pp.querySelector(".InGameUi .TouchComponentsButtons");
      if (!gp) return ap;
      const Zp = {},
        Tp = {};
      for (const ap of zp) {
        const pp = gp.querySelector(`.TouchSlot${ap} > .TouchKey`);
        if (pp) {
          var Op, Dp;
          Zp[ap] = pp.cloneNode(!0);
          const op = (null !== (Op = null === (Dp = pp.querySelector(".TouchKeyLabel")) || void 0 === Dp ? void 0 : Dp.textContent) && void 0 !== Op ? Op : "").split(/\s+/).filter((pp => !/[\d\xd7]/.test(pp))).join(" ");
          op && (Tp[ap] = op)
        }
      }
      const Bp = op => {
          const gp = pp.querySelector(`.InGameUi ${op}`);
          return null !== gp && !gp.classList.contains("Hidden")
        },
        Ip = [...pp.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((pp => pp.cloneNode(!0)));
      return {
        faces: Object.keys(Zp).length > 0 ? Zp : null,
        names: Tp,
        shop: Bp(".TouchInventoryKey.ShopKey"),
        bag: Bp(".TouchInventoryKey.BagKey"),
        sprint: Bp(".TouchSprintHit"),
        items: Ip.length > 0 ? Ip : null,
        legacyRow: op
      }
    }

    function Ip(pp, op) {
      const {
        faces: gp
      } = pp;
      return null === gp || zp.some((pp => Op[pp] === op && void 0 !== gp[pp]))
    }

    function lp(pp, op) {
      const gp = {};
      for (const Zp of [...Dp(op), "G"]) {
        const op = pp.names[Zp];
        op && (gp[Op[Zp]] = op)
      }
      return gp
    }

    function bp(pp, op) {
      const {
        faces: gp
      } = pp;
      if (null === gp) return [];
      const Zp = new Set(Object.keys(gp).map((pp => Op[pp])));
      return Dp(op).filter((pp => !Zp.has(Op[pp])))
    }

    function jp(pp, op) {
      pp.replaceChildren(...[...op.childNodes].map((pp => pp.cloneNode(!0))))
    }
  },
  11913: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      f: () => Ip
    });
    var Zp = gp(11907),
      Tp = gp(11905),
      zp = gp(4291),
      Op = gp(4338);
    const Dp = 2,
      ap = new Set(["effects"]),
      Bp = (pp, op, gp) => {
        const Zp = (0, Tp.q)(op).includes(pp) ? pp : (0, Tp.q)(pp).includes(op) ? op : null;
        if (null === Zp || "joystick" === Zp || "chat" === Zp) return !1;
        const Dp = Zp === pp ? op : pp;
        if ("menu" === Zp) return (0, Op.H)(Dp, gp.hudElements[Dp]);
        if ("hotbar" !== Zp || !(0, Tp.C)(Dp)) return !0;
        if ((0, zp.N)(gp.hudElements[Dp]) || (0, zp.N)(gp.hudElements.inventory)) return !1;
        return !(gp.hudLocked.includes(Dp) || gp.hudLocked.includes("inventory")) || (0, zp.K)(gp.hudElements.hotbar)
      };

    function Ip(pp, op, gp) {
      let Ip = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const lp = pp => (0, Tp.I)(pp).some((pp => (0, zp.q)(gp.hudElements, pp) || (0, Op.D)(pp, gp, Ip)));
      if (lp(pp) || ap.has(pp)) return [];
      const bp = pp => {
          var op, Zp;
          return "shop" === pp && 1 !== (null !== (op = null === (Zp = gp.hudElements.bag) || void 0 === Zp ? void 0 : Zp[2]) && void 0 !== op ? op : 1) || (0, Tp.I)(pp).some((pp => void 0 !== gp.hudElements[pp]))
        },
        jp = Tp.n.get(pp),
        qp = op.filter((op => {
          let {
            id: gp
          } = op;
          return jp ? jp.has(gp) && !lp(gp) : gp === pp
        })),
        Cp = new Set;
      for (const Tp of op) Tp.id === pp || null !== jp && void 0 !== jp && jp.has(Tp.id) || Cp.has(Tp.id) || lp(Tp.id) || ap.has(Tp.id) || qp.some((pp => {
        let {
          id: op,
          box: zp
        } = pp;
        return !Bp(op, Tp.id, gp) && (bp(op) || bp(Tp.id)) && (0, Zp.s)(zp, Tp.box, Dp)
      })) && Cp.add(Tp.id);
      return [...Cp]
    }
  },
  9364: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      h: () => lp
    });
    var Zp = gp(64);
    const Tp = "data-tab-swipe-ignore",
      zp = {
        [Tp]: ""
      },
      Op = 60,
      Dp = 2.5,
      ap = 700,
      Bp = 24,
      Ip = `input, textarea, select, [contenteditable], [${Tp}]`;

    function lp(pp, op, gp) {
      const Tp = (0, Zp.useRef)(gp);
      Tp.current = gp, (0, Zp.useEffect)((() => {
        const gp = pp.current;
        if (!op || null === gp) return;
        let Zp = null;
        const zp = pp => {
            Zp = null;
            const op = pp.touches[0];
            1 !== pp.touches.length || !(pp.target instanceof Element) || op.clientX < Bp || op.clientX > window.innerWidth - Bp || null !== pp.target.closest(Ip) || (Zp = {
              x: op.clientX,
              y: op.clientY,
              time: pp.timeStamp,
              target: pp.target
            })
          },
          lp = pp => {
            const op = Zp;
            if (Zp = null, null === op || pp.touches.length > 0 || pp.timeStamp - op.time > ap) return;
            const zp = pp.changedTouches[0],
              Bp = zp.clientX - op.x,
              Ip = zp.clientY - op.y;
            Math.abs(Bp) >= Op && Math.abs(Bp) >= Dp * Math.abs(Ip) && ! function(pp, op) {
              for (let gp = pp; null !== gp && gp !== op; gp = gp.parentElement)
                if (gp.scrollWidth > gp.clientWidth + 1) {
                  const pp = getComputedStyle(gp).overflowX;
                  if ("auto" === pp || "scroll" === pp) return !0
                } return !1
            }(op.target, gp) && Tp.current(Bp < 0 ? 1 : -1)
          },
          bp = () => {
            Zp = null
          };
        return gp.addEventListener("touchstart", zp, {
          passive: !0
        }), gp.addEventListener("touchend", lp, {
          passive: !0
        }), gp.addEventListener("touchcancel", bp, {
          passive: !0
        }), () => {
          gp.removeEventListener("touchstart", zp), gp.removeEventListener("touchend", lp), gp.removeEventListener("touchcancel", bp)
        }
      }), [pp, op])
    }
  },
  11594: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      f: () => Zp
    });
    const Zp = "controllerOpenKeyboard",
      Tp = "controllerKeyboardVisible"
  },
  11725: (pp, op, gp) => {
    gp.d(op, {
      e: () => Up,
      f: () => vp,
      i: () => Vp,
      j: () => dp,
      n: () => Sp,
      p: () => Rp
    });
    var Zp = gp(441),
      Tp = gp(64),
      zp = gp(1946),
      Op = gp(1521),
      Dp = gp(20),
      ap = gp(33),
      Bp = gp(11722);
    const Ip = "quickChatPhrases",
      lp = "quickChatCustomPhrasesChanged",
      bp = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      jp = pp => {
        if ("string" !== typeof pp) return null;
        const op = pp.trim().slice(0, Zp.Tc).trim();
        return "" === op || op.startsWith("/") ? null : op
      },
      qp = pp => {
        const op = {};
        if (!Array.isArray(pp)) return op;
        for (const gp of pp) {
          if (!Array.isArray(gp)) continue;
          const pp = Bp.f.find((pp => bp[pp] === gp[0])),
            Zp = jp(gp[1]);
          void 0 !== pp && null !== Zp && (op[pp] = Zp)
        }
        return op
      };
    let Cp = qp(ap.j.getItem(Ip));
    const ip = () => {
      Cp = qp(ap.j.getItem(Ip))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (pp => {
      pp.key !== ap.j.userKeyToStorageKey(Ip) && null !== pp.key || (ip(), Dp.e.Zl(lp, Cp))
    }));
    const Up = () => Cp,
      rp = pp => {
        Cp = pp;
        const op = (pp => Bp.f.flatMap((op => {
          const gp = pp[op];
          return void 0 === gp ? [] : [
            [bp[op], gp]
          ]
        })))(pp);
        0 === op.length ? ap.j.removeItem(Ip) : ap.j.setItem(Ip, op), Dp.e.Zl(lp, pp)
      },
      dp = (pp, op, gp) => {
        const Zp = jp(op),
          Tp = {
            ...Cp
          };
        null === Zp || Zp === gp ? delete Tp[pp] : Tp[pp] = Zp, Tp[pp] !== Cp[pp] && rp(Tp)
      },
      Vp = pp => {
        if (void 0 !== Cp[pp]) {
          const op = {
            ...Cp
          };
          delete op[pp], rp(op)
        }
      },
      vp = () => {
        Object.keys(Cp).length > 0 && rp({})
      },
      Sp = () => (0, zp.h)(lp, Cp),
      Rp = () => {
        const {
          t: pp
        } = (0, Op.D)(), op = Sp();
        return (0, Tp.useMemo)((() => Bp.f.map((gp => {
          var Zp;
          return null !== (Zp = op[gp]) && void 0 !== Zp ? Zp : pp(gp)
        }))), [pp, op])
      }
  },
  11722: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      f: () => Zp,
      h: () => Tp
    });
    const Zp = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Tp = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(pp) {
          return !(pp - this.lastSendMs < 2e3) && (this.lastSendMs = pp, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      zp = (pp, op, gp) => {
        if (!pp.startsWith("/")) return [];
        const Zp = [];
        for (let Tp = op.length - 1; Tp >= 0 && Zp.length < gp; Tp--) {
          const gp = op[Tp].trim();
          gp.startsWith(pp) && gp !== pp && !Zp.includes(gp) && Zp.push(gp)
        }
        return Zp
      }
  },
  11882: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      c: () => ap
    });
    var Zp = gp(18),
      Tp = gp(1817),
      zp = gp(106);
    const Op = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function Dp() {
      return (0, zp.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ap = new class {
      constructor(pp) {
        this.deps = pp, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(pp, op) {
        var gp;
        if (!this.deps.enabled()) return;
        const Zp = Op[pp],
          Tp = null !== op && void 0 !== op ? op : Zp.pattern;
        if (null === Tp) return void console.warn("No vibration pattern for", pp);
        const zp = this.deps.now();
        zp - this.lastAnyAt < 40 && Zp.priority < this.playingPriority || zp - (null !== (gp = this.lastAt.get(pp)) && void 0 !== gp ? gp : -1 / 0) < Zp.minGapMs || zp < this.playingUntil && Zp.priority < this.playingPriority || (this.lastAt.set(pp, zp), this.lastAnyAt = zp, this.playingUntil = zp + Tp.reduce(((pp, op) => pp + op), 0), this.playingPriority = Zp.priority, this.deps.vibrate(Tp))
      }
    }({
      vibrate: pp => {
        navigator.vibrate([...pp])
      },
      now: () => performance.now(),
      enabled: () => Dp() && Zp.b.get("isTouchScreen") && Zp.b.get("clientEscMenuOptions").vibration && !(0, Tp.f)()
    })
  },
  11791: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      d: () => Tp
    });
    let Zp = null;

    function Tp() {
      Zp = performance.now()
    }

    function zp() {
      return Zp
    }
  },
  11867: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      i: () => Op,
      k: () => Dp,
      n: () => ap
    });
    var Zp = gp(20);
    const Tp = "touchSprintChanged";
    let zp = !0;

    function Op() {
      return zp
    }

    function Dp(pp) {
      pp !== zp && (zp = pp, Zp.e.Zl(Tp, pp))
    }

    function ap(pp, op) {
      return null !== pp && null !== op && pp > op
    }
  },
  11718: (pp, op, gp) => {
    function Zp(pp, op) {
      return !pp.hidden && (op || !pp.isRewardedAd)
    }

    function Tp(pp) {
      return "object" === typeof pp ? pp.option : pp
    }

    function zp(pp, op) {
      var gp;
      if ("dropdown" === (null === (gp = pp.userInput) || void 0 === gp ? void 0 : gp.type) && "object" === typeof pp.userInput.dropdownOptions[0]) {
        for (const gp of pp.userInput.dropdownOptions)
          if (Tp(gp) === op) return "object" === typeof gp ? gp.cost : pp.cost;
        console.error("Didn't find matching option for dropdown item. Item:", pp, "input:", op)
      }
      return pp.cost
    }

    function Op(pp, op, gp) {
      var Zp;
      const Tp = null !== (Zp = gp.excludedPlayers) && void 0 !== Zp ? Zp : [op];
      return pp.filter((pp => !Tp.includes(pp)))
    }
    gp.d(op, {
      c: () => zp,
      d: () => Tp,
      h: () => Op,
      k: () => Zp
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);