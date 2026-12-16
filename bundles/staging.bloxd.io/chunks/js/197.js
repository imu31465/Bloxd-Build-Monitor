export const id = 197;
export const ids = [197];
export const modules = {
  12391: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Lw,
      f: () => ow,
      h: () => Qw,
      l: () => Kw
    });
    var Fw = Uw(12354),
      Dw = Uw(4447);
    const uw = [{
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
      jw = ".HotBarContainer.Touch .TouchInventoryKeys";

    function pw(ww) {
      return uw.find((Pw => ww.matches(Pw.key)))
    }

    function ow(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = pw(ww)) || void 0 === Uw ? void 0 : Uw.id) && void 0 !== Pw ? Pw : null
    }

    function Lw(ww) {
      const Pw = ww.getBoundingClientRect(),
        Uw = function(ww) {
          var Pw;
          const Uw = pw(ww),
            Fw = null === (Pw = ww.parentElement) || void 0 === Pw ? void 0 : Pw.style;
          return Uw && Fw ? {
            x: parseFloat(Fw.getPropertyValue(Uw.x)) || 0,
            y: parseFloat(Fw.getPropertyValue(Uw.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(ww);
      return {
        left: Pw.left - Uw.x,
        top: Pw.top - Uw.y,
        right: Pw.right - Uw.x,
        bottom: Pw.bottom - Uw.y,
        width: Pw.width,
        height: Pw.height,
        move: Uw
      }
    }

    function Kw(ww, Pw) {
      return ww.classList.contains((0, Dw.B)(Pw))
    }

    function tw(ww, Pw) {
      return ["hotbar", "inventory", Pw].some((Pw => ww.classList.contains((0, Dw.B)(Pw)) || "" !== ww.style.getPropertyValue((0, Dw.G)(Pw))))
    }

    function ew(ww) {
      return Math.abs(ww) < 1 ? 0 : Math.round(ww)
    }

    function Qw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ww) {
        var Pw;
        const Uw = ww.defaultView;
        if (!Uw || !ww.body) return null;
        let Fw = hw.get(ww);
        null !== (Pw = Fw) && void 0 !== Pw && Pw.isConnected || (Fw = ww.createElement("div"), Fw.setAttribute("aria-hidden", "true"), Fw.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", ww.body.appendChild(Fw), hw.set(ww, Fw));
        const Dw = Fw.getBoundingClientRect();
        if (Dw.width <= 0 || Dw.height <= 0) return null;
        return {
          top: Dw.top,
          right: Uw.innerWidth - Dw.right,
          bottom: Uw.innerHeight - Dw.bottom,
          left: Dw.left
        }
      }(ww);
      const Uw = ww.querySelector(jw),
        Dw = ww.defaultView;
      if (!Uw || !Dw || null === Pw || Uw.classList.contains("InventoryOpen") || Uw.closest(".TouchInventoryOpen") || Uw.querySelector("[data-pressing]")) return;
      const pw = (0, Fw.E)(Dw.innerWidth, Dw.innerHeight, Pw),
        ow = uw.map((Pw => {
          var Fw;
          const Dw = Uw.querySelector(Pw.key),
            uw = Dw ? Lw(Dw) : null;
          return {
            vars: Pw,
            was: null !== (Fw = null === uw || void 0 === uw ? void 0 : uw.move) && void 0 !== Fw ? Fw : {
              x: 0,
              y: 0
            },
            box: uw && uw.width > 0 && uw.height > 0 ? uw : null,
            placed: tw(ww.documentElement, Pw.id),
            ownMove: Kw(ww.documentElement, Pw.id)
          }
        })),
        [Qw, Ew] = ow,
        Zw = Qw.box && Ew.box && !Qw.ownMove && !Ew.ownMove && (Qw.placed || Ew.placed) && Qw.box.left < Ew.box.right && Ew.box.left < Qw.box.right ? (0, Fw.L)([Qw.box, Ew.box]) : null;
      for (const {
          vars: uw,
          was: jw,
          box: Lw,
          placed: Kw
        }
        of ow) {
        let ww = {
          x: 0,
          y: 0
        };
        if (Kw && !Lw) continue;
        const Pw = null !== Zw && void 0 !== Zw ? Zw : Kw ? Lw : null;
        if (Pw) {
          const Uw = (0, Fw.I)(Pw, pw);
          ww = {
            x: ew(Uw.x),
            y: ew(Uw.y)
          }
        }
        ww.x === jw.x && ww.y === jw.y || (0 === ww.x && 0 === ww.y ? (Uw.style.removeProperty(uw.x), Uw.style.removeProperty(uw.y), uw.on && Uw.style.removeProperty(uw.on)) : (Uw.style.setProperty(uw.x, `${ww.x}px`), Uw.style.setProperty(uw.y, `${ww.y}px`), uw.on && Uw.style.setProperty(uw.on, "1")))
      }
    }
    const hw = new WeakMap
  },
  12379: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => sw,
      E: () => Zw,
      G: () => hw,
      J: () => Kw,
      N: () => Ew,
      R: () => dw,
      S: () => Hw,
      U: () => tw,
      e: () => Dw,
      h: () => uw,
      i: () => gw,
      m: () => ow,
      o: () => pw,
      p: () => jw,
      q: () => aw,
      t: () => ew,
      w: () => lw,
      y: () => Lw
    });
    var Fw = Uw(12383);
    const Dw = 6,
      uw = 4,
      jw = ["HudMove-inventory", "HudLocked-inventory"],
      pw = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
      ow = [...jw, "HudMove-shop", "HudMove-bag"];

    function Lw(ww) {
      return ww.contains("TouchHotbar") && !ww.contains("TouchHotbarKeysAbove") && !jw.some((Pw => ww.contains(Pw)))
    }

    function Kw(ww) {
      let {
        left: Pw,
        right: Uw,
        height: Fw,
        rowTop: jw,
        besideBottom: pw,
        obstacles: ow
      } = ww;
      const Lw = ow.filter((ww => ww.left < Uw + Dw && ww.right > Pw - Dw));
      let Kw = pw;
      for (let Dw = 0; Dw <= Lw.length; Dw++) {
        const ww = Lw.filter((ww => ww.top < Kw + uw && ww.bottom > Kw - Fw - uw));
        if (0 === ww.length) break;
        Kw = Math.min(...ww.map((ww => ww.top))) - uw
      }
      return Kw === pw ? null : Math.ceil(jw - Kw)
    }

    function tw(ww) {
      let {
        start: Pw,
        end: Uw,
        width: Fw,
        zoneRight: uw
      } = ww;
      const jw = Math.max(0, Math.floor(Uw - Pw - Fw));
      return null === uw ? 0 : Math.min(jw, Math.max(0, Math.ceil(uw + Dw - Pw)))
    }

    function ew(ww) {
      var Pw;
      const Uw = ww.querySelector(".JoystickZone"),
        Fw = null === Uw || void 0 === Uw ? void 0 : Uw.getBoundingClientRect();
      if (!Uw || !Fw || 0 === Fw.width) return null;
      const Dw = null === (Pw = Uw.parentElement) || void 0 === Pw ? void 0 : Pw.getBoundingClientRect();
      return Dw && Dw.width > 0 ? Math.min(Fw.right, Dw.left + Dw.width * Qw) : Fw.right
    }
    const Qw = .35;

    function hw(ww) {
      return Array.from(ww.children).filter((ww => !ww.classList.contains("HotBarRow")))
    }

    function Ew(ww, Pw, Uw, Fw) {
      let Dw = ww;
      for (let uw = 0; uw < Pw.length; uw++) {
        const ww = Uw(Dw),
          uw = Pw.filter((Pw => Pw.left < ww.right && Pw.right > ww.left && Pw.top < ww.bottom && Pw.bottom > ww.top));
        if (0 === uw.length) break;
        Dw = Fw(Math.min(...uw.map((ww => ww.top))))
      }
      return Dw
    }

    function Zw(ww) {
      return function(ww) {
        const Pw = [],
          Uw = (ww, Fw) => {
            const Dw = ww.getBoundingClientRect();
            if (Dw.width > 0 && Dw.height > 0) Pw.push(ww);
            else if (Fw < 2)
              for (const Pw of Array.from(ww.children)) Uw(Pw, Fw + 1)
          };
        for (const Fw of ww) Uw(Fw, 0);
        return Pw
      }(hw(ww).flatMap((ww => ww.classList.contains("AuraBarWrapper") ? [] : ww.classList.contains("BottomScreenStatBarList") ? Array.from(ww.children) : [ww]))).filter((ww => !ww.matches(gw)))
    }
    const gw = "[data-over-keys]",
      Ww = 8;

    function nw(ww, Pw, Uw) {
      const Fw = (ww.top + ww.bottom) / 2;
      let Dw = ww.bottom;
      for (let jw = 0; jw <= Pw.length; jw++) {
        const Uw = Dw - (ww.bottom - ww.top),
          uw = Pw.filter((Pw => Pw.left < ww.right && Pw.right > ww.left && Pw.top < Dw + Ww && Pw.bottom > Uw));
        if (0 === uw.length) break;
        const jw = uw.reduce(((ww, Pw) => Pw.top < ww.top ? Pw : ww));
        if (jw.top < Fw && jw.bottom < ww.bottom) return 0;
        Dw = jw.top - Ww
      }
      const uw = Math.ceil(ww.bottom - Dw);
      return ww.top - uw < Uw ? 0 : uw
    }

    function sw(ww) {
      const Pw = ww.querySelector(".BottomMiddleElements"),
        Uw = Pw ? Array.from(Pw.querySelectorAll(gw)) : [];
      if (0 === Uw.length || ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Dw = Array.from(ww.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Fw.h).filter((ww => null !== ww));
      for (const Fw of Uw) {
        const ww = Fw.getBoundingClientRect(),
          Pw = parseFloat(Fw.style.getPropertyValue("--over-keys-lift")) || 0,
          Uw = ww.width > 0 ? nw({
            left: ww.left,
            top: ww.top + Pw,
            right: ww.right,
            bottom: ww.bottom + Pw
          }, Dw, 0) : 0;
        Uw !== Pw && (0 === Uw ? Fw.style.removeProperty("--over-keys-lift") : Fw.style.setProperty("--over-keys-lift", `${Uw}px`))
      }
    }

    function aw(ww, Pw) {
      var Uw;
      const Fw = null === (Uw = ww.querySelector(":scope > .AuraBarWrapper")) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect();
      return (Fw && Fw.height > 0 ? Fw.top : Pw) - uw
    }
    const Aw = ".BottomScreenMessage, [data-passing-over-row]";

    function lw(ww, Pw, Uw, Fw, Dw) {
      const uw = ww => ww.map((ww => ww.getBoundingClientRect())),
        jw = Kw({
          ...Uw,
          obstacles: uw(Uw.obstacles.filter((ww => !ww.matches(Aw))))
        }),
        pw = Pw.ownerDocument.defaultView,
        ow = `${null===pw||void 0===pw?void 0:pw.innerWidth}x${null===pw||void 0===pw?void 0:pw.innerHeight}:${Fw}:${Math.round(Uw.rowTop)}`,
        Lw = ww.get(Pw),
        tw = (null === Lw || void 0 === Lw ? void 0 : Lw.at) === ow ? (ew = Lw.rise, Qw = jw, null === ew ? Qw : null === Qw ? ew : Math.max(ew, Qw)) : jw;
      var ew, Qw;
      const hw = Kw({
        ...Uw,
        besideBottom: null === tw ? Uw.besideBottom : Uw.rowTop - tw,
        obstacles: uw(Uw.obstacles)
      });
      return Dw && ww.set(Pw, {
        at: ow,
        rise: tw
      }), null !== hw && void 0 !== hw ? hw : tw
    }

    function dw(ww, Pw, Uw, Fw) {
      var Dw;
      return (null === Pw || void 0 === Pw ? void 0 : Pw.shift) !== Uw.shift && ww.style.setProperty(Fw.shift, `${Uw.shift}px`), (null === Pw || void 0 === Pw ? void 0 : Pw.rise) !== Uw.rise && Hw(ww, Fw.riseClass, Fw.rise, Uw.rise), (null !== (Dw = null === Pw || void 0 === Pw ? void 0 : Pw.shift) && void 0 !== Dw ? Dw : 0) !== Uw.shift
    }

    function Hw(ww, Pw, Uw, Fw) {
      ww.classList.toggle(Pw, null !== Fw), null === Fw ? ww.style.removeProperty(Uw) : ww.style.setProperty(Uw, `${Fw}px`)
    }
  },
  12376: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tw
    });
    var Fw = Uw(12379),
      Dw = Uw(4447),
      uw = Uw(1448),
      jw = Uw(12391);
    const pw = new WeakMap,
      ow = new WeakMap,
      Lw = new WeakMap,
      Kw = 1.9;

    function tw(ww) {
      ew(ww) && ew(ww)
    }

    function ew(ww) {
      var Pw, Uw, tw;
      const ew = ww.documentElement,
        Qw = ew.classList;
      if (!Qw.contains("TouchHotbar") || !Qw.contains("TouchHotbarKeysAbove") || Fw.p.some((ww => Qw.contains(ww))) || !1 !== (null === (Pw = ww.defaultView) || void 0 === Pw || null === (Uw = Pw.matchMedia) || void 0 === Uw ? void 0 : Uw.call(Pw, uw.g).matches)) return !1;
      const hw = ww.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Ew = null === hw || void 0 === hw ? void 0 : hw.closest(".BottomMiddleElements"),
        Zw = null === hw || void 0 === hw ? void 0 : hw.parentElement,
        gw = null === Zw || void 0 === Zw ? void 0 : Zw.querySelector(".HotBarGameItemsContainer");
      if (!hw || !Ew || !Zw || !gw || Ew.classList.contains("TouchInventoryOpen") || hw.querySelector("[data-pressing]")) return !1;
      const Ww = function(ww, Pw) {
          const Uw = ww.getBoundingClientRect();
          if (0 === Uw.width) return null;
          const Fw = [Uw, ...Array.from(ww.children).filter((ww => {
            const Uw = (0, jw.f)(ww);
            return null !== Uw && !(0, jw.l)(Pw, Uw)
          })).map((ww => (0, jw.b)(ww))).filter((ww => ww.width > 0))];
          return {
            left: Math.min(...Fw.map((ww => ww.left))),
            top: Math.min(...Fw.map((ww => ww.top))),
            right: Math.max(...Fw.map((ww => ww.right))),
            bottom: Math.max(...Fw.map((ww => ww.bottom)))
          }
        }(hw, ew),
        nw = ow.get(Ew),
        sw = {
          shift: 0,
          rise: null
        };
      let aw = 0;
      if (Ww) {
        var Aw;
        const Pw = gw.getBoundingClientRect(),
          Uw = Ww.right - Ww.left,
          uw = Ww.bottom - Ww.top;
        sw.shift = (0, Fw.U)({
          start: Pw.left,
          end: Pw.right,
          width: Uw,
          zoneRight: (0, Fw.t)(ww)
        });
        const ow = Zw.getBoundingClientRect().top,
          Lw = (0, Fw.q)(Ew, ow),
          tw = (0, Fw.E)(Ew).filter((ww => !ww.classList.contains("BottomScreenMessage"))),
          Qw = Pw.left + sw.shift;
        if (sw.rise = (0, Fw.w)(pw, Ew, {
            left: Qw,
            right: Qw + Uw,
            height: uw,
            rowTop: ow,
            besideBottom: Lw,
            obstacles: tw
          }, `${Math.round(Pw.left)}+${sw.shift}:${Math.round(Uw)}x${Math.round(uw)}`, (null !== (Aw = null === nw || void 0 === nw ? void 0 : nw.shift) && void 0 !== Aw ? Aw : 0) === sw.shift), (0, jw.l)(ew, "shop") || (0, jw.l)(ew, "bag")) {
          const Pw = Kw * (0, Dw.K)(ww),
            Uw = null !== sw.rise ? ow - sw.rise : ow - Fw.h - (hw.classList.contains("NoAuraBar") ? 0 : Pw);
          aw = Math.round(ow - Fw.h - Pw - Uw)
        }
      }
      return ow.set(Ew, sw), (null !== (tw = Lw.get(Ew)) && void 0 !== tw ? tw : 0) !== aw && (0 === aw ? Ew.style.removeProperty("--touch-keys-above-moved-drop") : Ew.style.setProperty("--touch-keys-above-moved-drop", `${aw}px`), Lw.set(Ew, aw)), (0, Fw.R)(Ew, nw, sw, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12400: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => qw,
      e: () => Yw
    });
    var Fw = Uw(76),
      Dw = Uw(25),
      uw = Uw(12354),
      jw = Uw(4447),
      pw = Uw(12383),
      ow = Uw(6312),
      Lw = Uw(1448),
      Kw = Uw(12379),
      tw = Uw(12391);
    const ew = 6;
    var Qw = Uw(12376);
    const hw = 8,
      Ew = 10,
      Zw = 6.5;

    function gw(ww) {
      var Pw, Uw, Fw, Dw;
      const uw = ww.querySelector(".BottomMiddleElements"),
        jw = null === uw || void 0 === uw || null === (Pw = uw.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Pw ? void 0 : Pw.getBoundingClientRect();
      if (!uw || !jw || 0 === jw.width || uw.classList.contains("TouchInventoryOpen")) return;
      const ow = null === (Uw = uw.querySelector(":scope > .AuraBarWrapper")) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect(),
        Lw = parseFloat(null !== (Fw = null === (Dw = ww.defaultView) || void 0 === Dw ? void 0 : Dw.getComputedStyle(ww.documentElement).fontSize) && void 0 !== Fw ? Fw : "") || 16,
        tw = [...(0, Kw.E)(uw), ...Array.from(uw.querySelectorAll(Kw.i)), ...Array.from(uw.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ww => ww.classList.contains("TouchInventoryKey") ? (0, pw.h)(ww) : ww.getBoundingClientRect())).filter((ww => null !== ww && ww.right > ww.left && ww.bottom > ww.top)),
        ew = ow && ow.height > 0 ? null : function(ww) {
          let {
            slotsLeft: Pw,
            slotsRight: Uw,
            slotsTop: Fw,
            reach: Dw,
            minRoom: uw,
            boxes: jw
          } = ww, pw = Uw + hw;
          for (const Lw of jw) Lw.left < Uw && Lw.right > Pw && Lw.top < Fw && Lw.bottom > Fw - Dw && (pw = Math.min(pw, Lw.left));
          const ow = Math.floor(pw - hw - Pw);
          return ow >= uw ? ow : null
        }({
          slotsLeft: jw.left,
          slotsRight: jw.right,
          slotsTop: jw.top,
          reach: Zw * Lw,
          minRoom: Ew * Lw,
          boxes: tw
        }),
        Qw = null === ew ? "" : `${ew}px`;
      uw.style.getPropertyValue("--selected-name-room") !== Qw && (0, Kw.S)(uw, "NameOverSlots", "--selected-name-room", ew)
    }
    var Ww = Uw(12408);

    function nw(ww) {
      var Pw, Uw, Fw, Dw;
      let uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pw => (0, Kw.J)({
        ...ww,
        ...Pw
      });
      if (ww.shopMoved) return {
        overSlots: !0,
        shift: (0, Kw.U)({
          start: ww.slotsLeft,
          end: ww.slotsRight,
          width: ww.width,
          zoneRight: ww.zoneRight
        }),
        rise: null
      };
      const jw = null !== (Pw = ww.endLift) && void 0 !== Pw ? Pw : 0,
        pw = Math.min(null !== (Uw = ww.roomWidth) && void 0 !== Uw ? Uw : ww.width, ww.width),
        ow = Math.min(null !== (Fw = ww.roomHeight) && void 0 !== Fw ? Fw : ww.height, ww.height),
        Lw = jw > 0 || pw !== ww.width || ow !== ww.height,
        tw = {
          left: ww.endRight - pw,
          right: ww.endRight,
          height: ow,
          besideBottom: ww.endBottom,
          judge: Lw
        },
        ew = function(ww, Pw, Uw, Fw) {
          const Dw = Kw.e;
          return Aw(ww, Pw, Uw, Fw, ww.touchKeys, Dw, (ww => ({
            left: Pw.left - Dw,
            top: ww - Pw.height - Dw,
            right: Pw.right + Dw,
            bottom: ww + Dw
          })))
        }(ww, tw, uw(tw), uw);
      if (!Lw) return {
        overSlots: !1,
        shift: 0,
        rise: sw(ww, aw(ww, tw, ew, uw))
      };
      const Qw = ww.endBottom - jw,
        hw = null === ew ? Qw : Math.min(Qw, ww.rowTop - ew),
        Ew = {
          left: ww.endRight - ww.width,
          right: ww.endRight,
          height: ww.height,
          besideBottom: hw
        },
        Zw = hw === Qw ? uw(Ew) : null !== (Dw = uw(Ew)) && void 0 !== Dw ? Dw : Math.ceil(ww.rowTop - hw);
      return {
        overSlots: !1,
        shift: 0,
        rise: sw(ww, aw(ww, Ew, Zw, uw))
      }
    }

    function sw(ww, Pw) {
      return null === Pw ? null : Math.min(Pw, Math.max(0, Math.floor(ww.rowTop - ww.height)))
    }

    function aw(ww, Pw, Uw, Fw) {
      var Dw;
      const uw = Pw.right - Math.max(ww.width, lw);
      return Aw(ww, Pw, Uw, Fw, null !== (Dw = ww.keyFaces) && void 0 !== Dw ? Dw : [], Kw.h, (Uw => ({
        left: uw,
        top: Uw - Math.max(ww.height, lw),
        right: Pw.right,
        bottom: Uw
      })))
    }

    function Aw(ww, Pw, Uw, Fw, Dw, uw, jw) {
      return (0, Kw.N)(Uw, Dw, (Uw => jw(null === Uw ? Pw.besideBottom : ww.rowTop - Uw)), (Uw => {
        var Dw;
        const jw = Uw - uw;
        return null !== (Dw = Fw({
          ...Pw,
          besideBottom: jw,
          judge: !0
        })) && void 0 !== Dw ? Dw : Math.ceil(ww.rowTop - jw)
      }))
    }
    const lw = 36,
      dw = new WeakMap,
      Hw = new WeakMap;

    function qw(ww) {
      let {
        inGame: Pw = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Mw(ww) && Mw(ww), (0, Qw.e)(ww), (0, Ww.d)(ww), Pw && (0, tw.h)(ww), (0, Kw.A)(ww), gw(ww)
    }

    function Mw(ww) {
      var Pw, Uw;
      const Fw = ww.documentElement.classList,
        Dw = (0, tw.l)(ww.documentElement, "shop"),
        uw = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        jw = null === uw || void 0 === uw ? void 0 : uw.parentElement,
        pw = null === uw || void 0 === uw ? void 0 : uw.closest(".BottomMiddleElements"),
        ow = null === pw || void 0 === pw ? void 0 : pw.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!uw || !jw || !pw || !ow || pw.classList.contains("TouchInventoryOpen")) return !1;
      const Qw = dw.get(pw);
      if (function(ww, Pw) {
          var Uw;
          return !(!ww.contains("TouchHotbar") || !ww.contains("TouchHotbarBagOnly")) && (Kw.p.some((Pw => ww.contains(Pw))) || ww.contains("HudMove-shop") && !0 === (null === Pw || void 0 === Pw || null === (Uw = Pw.matchMedia) || void 0 === Uw ? void 0 : Uw.call(Pw, Lw.g).matches))
        }(Fw, ww.defaultView)) return mw(pw, Qw, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, Kw.y)(Fw) || Dw && (null === (Pw = ww.defaultView) || void 0 === Pw || null === (Uw = Pw.matchMedia) || void 0 === Uw || !Uw.call(Pw, Lw.c).matches)) return !1;
      const hw = uw.getBoundingClientRect(),
        Ew = function(ww) {
          const Pw = ww.querySelector(".BagKey"),
            Uw = Pw.offsetHeight;
          if (0 === Uw) return null;
          const Fw = ww.getBoundingClientRect(),
            Dw = Math.max(0, Pw.getBoundingClientRect().height - Uw);
          return {
            right: Fw.right,
            bottom: Fw.bottom - Uw - ew,
            lift: Dw
          }
        }(jw);
      if (0 === hw.width || null === Ew) return !1;
      const Zw = ow.getBoundingClientRect(),
        gw = jw.getBoundingClientRect().top,
        Ww = (0, Kw.E)(pw),
        sw = nw({
          slotsLeft: Zw.left,
          slotsRight: Zw.right,
          width: hw.width,
          height: hw.height,
          roomWidth: uw.offsetWidth || hw.width,
          roomHeight: uw.offsetHeight || hw.height,
          zoneRight: (0, Kw.t)(ww),
          rowTop: gw,
          obstacles: [],
          endRight: Ew.right,
          endBottom: Ew.bottom,
          endLift: Ew.lift,
          touchKeys: zw(ww),
          keyFaces: fw(ww),
          shopMoved: Dw
        }, (ww => {
          var Pw, Uw;
          return (0, Kw.w)(Hw, pw, {
            ...ww,
            rowTop: gw,
            obstacles: Ww
          }, `end ${Math.round(Ew.bottom-ww.besideBottom)}:${Math.round(ww.right-ww.left)}x${Math.round(ww.height)}`, !(null !== (Pw = ww.judge) && void 0 !== Pw && Pw) && !(null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw.overSlots) && void 0 !== Uw && Uw))
        }));
      return mw(pw, Qw, sw)
    }

    function mw(ww, Pw, Uw) {
      var Fw;
      dw.set(ww, Uw), (null === Pw || void 0 === Pw ? void 0 : Pw.overSlots) !== Uw.overSlots && ww.classList.toggle("ShopOverSlots", Uw.overSlots);
      return (0, Kw.R)(ww, Pw, Uw, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Fw = null === Pw || void 0 === Pw ? void 0 : Pw.overSlots) && void 0 !== Fw && Fw) !== Uw.overSlots
    }

    function fw(ww) {
      return Array.from(ww.querySelectorAll(Bw)).flatMap((ww => {
        const Pw = ww.firstElementChild ? (0, pw.d)(ww) : null;
        return Pw && Pw.right > Pw.left && Pw.bottom > Pw.top ? [Pw] : []
      }))
    }
    const Bw = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function zw(ww) {
      return Array.from(ww.querySelectorAll(Bw)).flatMap((ww => {
        const Pw = ww.getBoundingClientRect();
        return Pw.width > 0 && Pw.height > 0 ? [(0, uw.i)(Pw)] : []
      }))
    }

    function Yw(ww, Pw, Uw) {
      (0, Fw.useLayoutEffect)((() => {
        var Pw;
        const Fw = null === (Pw = ww.current) || void 0 === Pw ? void 0 : Pw.closest(".BottomMiddleElements");
        if (!Fw || Uw) return;
        const uw = new ResizeObserver((() => {
          hw(!1)
        }));
        let pw = "";
        const Lw = new MutationObserver((ww => {
            const Pw = (0, Ww.e)(ww[0].target);
            Pw !== pw && (pw = Pw, hw(!1))
          })),
          tw = () => {
            uw.disconnect(), Lw.disconnect();
            const ww = document.querySelector(".JoystickZone"),
              Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".Joystick");
            Pw && (pw = (0, Ww.e)(Pw), Lw.observe(Pw, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const Uw of [ww, document.querySelector(".BottomRightElements"), Fw, Fw.querySelector(".HotBarGameItemsContainer"), ...(0, Kw.E)(Fw), ...Fw.querySelectorAll(Kw.i)]) Uw && uw.observe(Uw)
          };
        let ew = null,
          Qw = !1;
        const hw = ww => {
            Qw ||= ww, ew ??= requestAnimationFrame((() => {
              ew = null, Qw && (Qw = !1, tw()), qw(document)
            }))
          },
          Ew = new MutationObserver((() => {
            hw(!0)
          }));
        Ew.observe(Fw, {
          childList: !0
        });
        for (const ww of (0, Kw.G)(Fw)) Ew.observe(ww, {
          childList: !0,
          subtree: !0
        });
        qw(document), tw();
        const Zw = () => {
            hw(!0)
          },
          gw = [(0, Dw.o)(jw.f, Zw), (0, Dw.o)(ow.b, Zw)],
          nw = new MutationObserver((() => {
            hw(!1)
          }));
        return ww.current && nw.observe(ww.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          nw.disconnect(), null !== ew && cancelAnimationFrame(ew), uw.disconnect(), Lw.disconnect(), Ew.disconnect();
          for (const ww of gw) ww()
        }
      }), [ww, Pw, Uw])
    }
  },
  12408: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw,
      e: () => Ew
    });
    var Fw = Uw(12354),
      Dw = Uw(12379),
      uw = Uw(12391),
      jw = Uw(1448),
      pw = Uw(6878);
    const ow = 36;

    function Lw(ww, Pw, Uw, uw) {
      var jw, pw;
      let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dw.e;
      if (!Pw) return {
        x: 0,
        y: 0
      };
      const Lw = {
        left: Pw.left - ow,
        top: Pw.top - ow,
        right: Pw.right + ow,
        bottom: Pw.bottom + ow
      };
      if (!(0, Fw.l)(ww, Lw, 0)) return {
        x: 0,
        y: 0
      };
      const Kw = [{
          x: 0,
          y: Lw.top - ww.bottom
        }, {
          x: 0,
          y: Lw.bottom - ww.top
        }, {
          x: Lw.left - ww.right,
          y: 0
        }, {
          x: Lw.right - ww.left,
          y: 0
        }].sort(((ww, Pw) => Math.abs(ww.x) + Math.abs(ww.y) - (Math.abs(Pw.x) + Math.abs(Pw.y)))),
        tw = Pw => ({
          left: ww.left + Pw.x,
          top: ww.top + Pw.y,
          right: ww.right + Pw.x,
          bottom: ww.bottom + Pw.y
        }),
        ew = ww => {
          const Pw = tw(ww);
          return Pw.left >= Uw.left && Pw.top >= Uw.top && Pw.right <= Uw.right && Pw.bottom <= Uw.bottom
        },
        Qw = null !== (jw = null !== (pw = Kw.find((ww => ew(ww) && (ww => !uw.some((Pw => (0, Fw.l)(tw(ww), Pw, 0))))(ww)))) && void 0 !== pw ? pw : Kw.find(ew)) && void 0 !== jw ? jw : Kw[0];
      return {
        x: Math.round(Qw.x),
        y: Math.round(Qw.y)
      }
    }

    function Kw(ww, Pw, Uw, uw) {
      let jw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dw.e;
      if (!Pw || !(0, Fw.l)(ww, {
          left: Pw.left - jw,
          top: Pw.top - jw,
          right: Pw.right + jw,
          bottom: Pw.bottom + jw
        }, 0)) return {
        x: 0,
        y: 0
      };
      const pw = (0, Dw.N)(Math.floor(Pw.top - jw - ww.bottom), uw, (Pw => ({
        left: ww.left,
        top: ww.top + Pw,
        right: ww.right,
        bottom: ww.bottom + Pw
      })), (Pw => Math.floor(Pw - jw - ww.bottom)));
      return ww.top + pw >= Uw.top ? {
        x: 0,
        y: pw
      } : {
        x: 0,
        y: 0
      }
    }
    const tw = new WeakMap,
      ew = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Qw(ww, Pw) {
      var Uw;
      const Fw = `${Pw.x},${Pw.y}`;
      if ((null !== (Uw = tw.get(ww)) && void 0 !== Uw ? Uw : "0,0") !== Fw) {
        tw.set(ww, Fw);
        for (const [Uw, Dw] of [
            [ew[0], 0 === Pw.x ? "" : `${Pw.x}px`],
            [ew[1], 0 === Pw.y ? "" : `${Pw.y}px`],
            [ew[2], "0,0" === Fw ? "" : "1"]
          ]) "" === Dw ? ww.style.removeProperty(Uw) : ww.style.setProperty(Uw, Dw)
      }
    }
    const hw = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function Ew(ww) {
      const {
        classList: Pw,
        style: Uw
      } = ww, Fw = Pw.contains("Resting") || Pw.contains("AutorunHome");
      return [Pw.contains("Resting"), Fw, Uw.display, Uw.width, Fw ? Uw.transform : "" !== Uw.transform].join("|")
    }

    function Zw(ww) {
      var Pw;
      const Uw = ww.documentElement.classList,
        Fw = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        tw = null === Fw || void 0 === Fw ? void 0 : Fw.closest(".BottomMiddleElements"),
        ew = null !== tw && void 0 !== tw ? tw : ww.querySelector(".BottomMiddleElements"),
        Ew = ww.defaultView,
        Zw = (0, uw.l)(ww.documentElement, "shop"),
        gw = (0, Dw.y)(Uw) && !Zw;
      if (!Fw || !tw || !Ew || !Uw.contains("TouchHotbar") || Zw || !gw && (!Uw.contains("TouchHotbarKeysAbove") || !0 !== (null === (Pw = Ew.matchMedia) || void 0 === Pw ? void 0 : Pw.call(Ew, jw.g).matches)) || "hidden" === getComputedStyle(Fw).visibility) return void(ew && Qw(ew, {
        x: 0,
        y: 0
      }));
      if (Fw.closest(".InventoryOpen") || ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Ww = function(ww, Pw) {
        const Uw = ww.querySelector(".JoystickZone .Joystick"),
          Fw = null === Uw || void 0 === Uw ? void 0 : Uw.closest(".JoystickZone");
        if (!Uw || !Fw) return null;
        const Dw = Uw.classList.contains("Resting"),
          uw = Dw && ww.documentElement.classList.contains(pw.d),
          jw = function(ww) {
            let {
              resting: Pw,
              shown: Uw,
              placed: Fw
            } = ww;
            return Pw ? Uw ? "drawn" : "none" : Uw ? Fw ? "hold" : "drawn" : "placeholder"
          }({
            resting: Dw || Uw.classList.contains("AutorunHome"),
            shown: !uw && "none" !== Pw.getComputedStyle(Uw).display,
            placed: "" !== Uw.style.transform
          });
        if ("hold" === jw || "none" === jw) return "hold" === jw ? "hold" : null;
        const ow = Fw.getBoundingClientRect();
        if (0 === ow.width || 0 === ow.height) return null;
        const Lw = "drawn" === jw && (Dw || Uw.classList.contains("AutorunHome")) ? function(ww, Pw) {
          const Uw = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(ww.style.transform),
            Fw = parseFloat(ww.style.width);
          if (!Uw || !(Fw > 0)) return null;
          const Dw = Pw.left + Number(Uw[1]),
            uw = Pw.top + Number(Uw[2]);
          return {
            left: Dw,
            top: uw,
            right: Dw + Fw,
            bottom: uw + Fw
          }
        }(Uw, ow) : null;
        if (Lw) return Lw;
        if ("drawn" === jw) {
          var Kw;
          const ww = (null !== (Kw = Uw.querySelector(".JoystickBase")) && void 0 !== Kw ? Kw : Uw).getBoundingClientRect();
          return ww.width > 0 ? {
            left: ww.left,
            top: ww.top,
            right: ww.right,
            bottom: ww.bottom
          } : null
        }
        const tw = parseFloat(Uw.style.width);
        if (!(tw > 0)) return null;
        const ew = ow.left + .15 * Pw.innerWidth,
          Qw = ow.top + .5 * Pw.innerHeight;
        return {
          left: ew,
          top: Qw,
          right: ew + tw,
          bottom: Qw + tw
        }
      }(ww, Ew);
      if ("hold" === Ww) return;
      Qw(tw, {
        x: 0,
        y: 0
      });
      const nw = (0, uw.b)(Fw);
      if (0 === nw.width) return;
      const sw = {
          left: Math.min(nw.left, nw.right - ow),
          top: Math.min(nw.top, nw.bottom - ow),
          right: nw.right,
          bottom: nw.bottom
        },
        aw = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Aw = aw && "hidden" !== getComputedStyle(aw).visibility ? (0, uw.b)(aw) : null,
        lw = Aw && Aw.width > 0 && Aw.height > 0 ? [{
          left: Aw.left,
          top: Math.min(Aw.top, Aw.bottom - ow),
          right: Math.max(Aw.right, Aw.left + ow),
          bottom: Aw.bottom
        }] : [],
        dw = gw ? (0, Dw.E)(tw) : [],
        Hw = lw.concat(Array.from(ww.querySelectorAll(hw)).concat(dw).flatMap((ww => {
          const Pw = ww.getBoundingClientRect();
          return Pw.width > 0 && Pw.height > 0 ? [{
            left: Pw.left,
            top: Pw.top,
            right: Pw.right,
            bottom: Pw.bottom
          }] : []
        })));
      Qw(tw, (gw ? Kw : Lw)(sw, Ww, {
        left: 0,
        top: 0,
        right: Ew.innerWidth,
        bottom: Ew.innerHeight
      }, Hw))
    }
  },
  12414: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(1182),
      uw = Uw(1448),
      jw = Uw(1938),
      pw = Uw(4447),
      ow = Uw(12379);

    function Lw(ww, Pw) {
      return parseFloat(getComputedStyle(ww.documentElement).getPropertyValue(Pw))
    }

    function Kw(ww) {
      var Pw, Uw;
      if (Lw(ww, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const Fw = ww.defaultView;
      return (!0 === (null === Fw || void 0 === Fw || null === (Pw = Fw.matchMedia) || void 0 === Pw ? void 0 : Pw.call(Fw, uw.c).matches) || !0 === (null === Fw || void 0 === Fw || null === (Uw = Fw.matchMedia) || void 0 === Uw ? void 0 : Uw.call(Fw, uw.g).matches)) && !ww.documentElement.classList.contains(pw.j) && Lw(ww, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function tw(ww) {
      var Pw, Uw;
      const Fw = ww.documentElement.classList;
      return ow.m.some((ww => Fw.contains(ww))) || !0 !== (null === (Pw = ww.defaultView) || void 0 === Pw || null === (Uw = Pw.matchMedia) || void 0 === Uw ? void 0 : Uw.call(Pw, uw.c).matches) ? null : Lw(ww, "--touch-hotbar-open-ends-spare") >= 0 ? "ends" : "above"
    }

    function ew(ww) {
      const Pw = (0, Dw.k)(((ww, Pw) => `${ww}:${(0,uw.k)(ww,Pw)?"portrait":"landscape"}`)),
        [Uw, ow] = (0, Fw.useState)((() => Kw(document))),
        [Lw, ew] = (0, Fw.useState)((() => tw(document)));
      return (0, Fw.useLayoutEffect)((() => {
        ow(Kw(document))
      }), [Pw]), (0, Fw.useLayoutEffect)((() => {
        ew(tw(document))
      }), [Pw, ww]), (0, jw.i)(pw.f, (() => {
        ow(Kw(document)), ew(tw(document))
      })), "bagOnly" === Uw && ww && Lw ? Lw : Uw
    }
  },
  12383: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      h: () => tw,
      i: () => Ew
    });
    var Fw = Uw(76),
      Dw = Uw(25),
      uw = Uw(12354),
      jw = Uw(4447),
      pw = Uw(12367),
      ow = Uw(12362),
      Lw = Uw(6312);

    function Kw(ww) {
      const Pw = ww.getBoundingClientRect();
      return Pw.width > 0 && Pw.height > 0 ? (0, uw.i)(Pw) : null
    }

    function tw(ww) {
      if (ww.classList.contains("TouchInventoryKey") && ww.classList.contains("Hidden")) return null;
      const Pw = ww.ownerDocument.documentElement.classList,
        Uw = ww.classList.contains("ShopKey") ? "HudHide-shop" : ww.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Uw && (Pw.contains(Uw) || Pw.contains("HudHide-inventory")) ? null : Kw(ww)
    }

    function ew(ww) {
      const Pw = Kw(ww),
        Uw = ww.firstElementChild;
      if (null === Pw) return null;
      const {
        x: Fw,
        y: Dw
      } = (0, uw.b)(Pw), jw = Uw.offsetWidth / 2, pw = Uw.offsetHeight / 2;
      return {
        left: Fw - jw,
        top: Dw - pw,
        right: Fw + jw,
        bottom: Dw + pw
      }
    }
    const Qw = `.TouchInventoryKey, .TouchSprintKey, ${jw.e}`;

    function hw(ww, Pw) {
      const Uw = Pw.map((Pw => {
        const Uw = ww.ownerDocument.createElement("div");
        return Uw.className = `TouchSlotProbe TouchSlot${Pw}`, {
          slot: Pw,
          probe: Uw
        }
      }));
      ww.append(...Uw.map((ww => {
        let {
          probe: Pw
        } = ww;
        return Pw
      })));
      try {
        const Fw = Uw.map((ww => {
          let {
            slot: Pw,
            probe: Uw
          } = ww;
          return {
            slot: Pw,
            face: Kw(Uw)
          }
        }));
        if (Fw.every((ww => {
            let {
              face: Pw
            } = ww;
            return null === Pw
          }))) return null;
        const Dw = [...ww.querySelectorAll(":scope > .TouchKeyHit")].filter((ww => ww.classList.contains("BoostKey") || !Pw.some((Pw => ww.classList.contains(`TouchSlot${Pw}`))))).map(ew),
          jw = [...ww.ownerDocument.querySelectorAll(Qw)].map(tw);
        return function(ww, Pw) {
          const Uw = [...Pw],
            Fw = [],
            Dw = [];
          for (const {
              face: pw,
              slot: Lw
            }
            of ww) null !== pw && (Uw.some((ww => (0, uw.l)(pw, ww, ow.c))) ? Dw.push(Lw) : (Fw.push(Lw), Uw.push(pw)));
          const jw = [...Fw, ...Dw];
          return ww.map((ww => {
            let {
              slot: Pw,
              face: Uw
            } = ww;
            return null === Uw ? Pw : jw.shift()
          }))
        }(Fw, [...Dw, ...jw].filter((ww => null !== ww)))
      } finally {
        for (const {
            probe: ww
          }
          of Uw) ww.remove()
      }
    }

    function Ew(ww, Pw) {
      const [Uw, uw] = (0, Fw.useState)((() => (0, pw.k)(ww)));
      return (0, Fw.useLayoutEffect)((() => {
        var Uw;
        const Fw = Pw.current;
        if (!Fw) return;
        const ow = (0, pw.k)(ww),
          Kw = () => {
            const ww = hw(Fw, ow);
            uw((Pw => {
              const Uw = null !== ww && void 0 !== ww ? ww : Pw.length === ow.length ? Pw : ow;
              return Uw.join() === Pw.join() ? Pw : Uw
            }))
          };
        Kw(), window.addEventListener("resize", Kw);
        const tw = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Kw);
        null === tw || void 0 === tw || tw.observe(null !== (Uw = Fw.closest(".BottomRightElements")) && void 0 !== Uw ? Uw : Fw);
        const ew = [(0, Dw.o)(jw.f, Kw), (0, Dw.o)(Lw.b, Kw), (0, Dw.o)(jw.u, Kw)];
        return () => {
          window.removeEventListener("resize", Kw), null === tw || void 0 === tw || tw.disconnect();
          for (const ww of ew) ww()
        }
      }), [ww, Pw]), Uw.length === (0, pw.k)(ww).length ? Uw : (0, pw.k)(ww)
    }
  },
  12354: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => ew,
      E: () => Lw,
      I: () => hw,
      L: () => uw,
      b: () => Dw,
      f: () => pw,
      i: () => Fw,
      k: () => Ew,
      l: () => Qw,
      n: () => Kw,
      r: () => jw,
      u: () => Zw,
      w: () => tw,
      y: () => ow
    });
    const Fw = ww => ({
      left: ww.left,
      top: ww.top,
      right: ww.right,
      bottom: ww.bottom
    });

    function Dw(ww) {
      return {
        x: (ww.left + ww.right) / 2,
        y: (ww.top + ww.bottom) / 2
      }
    }

    function uw(ww) {
      return 0 === ww.length ? null : ww.reduce(((ww, Pw) => ({
        left: Math.min(ww.left, Pw.left),
        top: Math.min(ww.top, Pw.top),
        right: Math.max(ww.right, Pw.right),
        bottom: Math.max(ww.bottom, Pw.bottom)
      })))
    }

    function jw(ww, Pw) {
      const Uw = Math.max(0, (Pw - (ww.right - ww.left)) / 2),
        Fw = Math.max(0, (Pw - (ww.bottom - ww.top)) / 2);
      return {
        left: ww.left - Uw,
        top: ww.top - Fw,
        right: ww.right + Uw,
        bottom: ww.bottom + Fw
      }
    }

    function pw(ww, Pw) {
      return Pw.x >= ww.left && Pw.x <= ww.right && Pw.y >= ww.top && Pw.y <= ww.bottom
    }

    function ow(ww, Pw, Uw) {
      let Fw = null,
        uw = 1 / 0;
      for (const {
          id: Dw,
          box: jw
        }
        of Pw) {
        const Pw = (jw.right - jw.left) * (jw.bottom - jw.top);
        pw(jw, ww) && Pw < uw && (uw = Pw, Fw = Dw)
      }
      if (null !== Fw) return Fw;
      let ow = 1 / 0;
      for (const {
          id: Lw,
          box: Kw
        }
        of Pw) {
        if (!pw(jw(Kw, Uw), ww)) continue;
        const Pw = Dw(Kw),
          uw = Math.hypot(ww.x - Pw.x, ww.y - Pw.y);
        uw < ow && (ow = uw, Fw = Lw)
      }
      return Fw
    }

    function Lw(ww, Pw, Uw) {
      return {
        left: Uw.left,
        top: Uw.top,
        right: ww - Uw.right,
        bottom: Pw - Uw.bottom
      }
    }

    function Kw(ww, Pw, Uw, Fw) {
      const Dw = (ww, Pw, Uw) => Math.max(Math.min(Pw, 0), Math.min(Math.max(Uw, 0), ww));
      return {
        x: Dw(Pw, Fw.left - ww.left, Fw.right - ww.right),
        y: Dw(Uw, Fw.top - ww.top, Fw.bottom - ww.bottom)
      }
    }

    function tw(ww, Pw, Uw, Fw, Dw) {
      const uw = ww.dx * Fw + Pw,
        jw = ww.dy * Dw + Uw,
        pw = ww => Math.max(-1, Math.min(1, ww));
      return {
        dx: pw(uw / Fw),
        dy: pw(jw / Dw)
      }
    }

    function ew(ww, Pw, Uw, Fw) {
      return Pw <= 0 || Uw <= 0 ? 1 : Math.max(.05, Math.min(1, ww / Pw, Fw / Uw))
    }

    function Qw(ww, Pw, Uw) {
      return Math.min(ww.right, Pw.right) - Math.max(ww.left, Pw.left) > Uw && Math.min(ww.bottom, Pw.bottom) - Math.max(ww.top, Pw.top) > Uw
    }

    function hw(ww, Pw) {
      const Uw = (ww, Pw, Uw, Fw) => Pw - ww > Fw - Uw ? Uw - ww > Pw - Fw ? Fw - Pw : Uw - ww : ww < Uw ? Uw - ww : Pw > Fw ? Fw - Pw : 0;
      return {
        x: Uw(ww.left, ww.right, Pw.left, Pw.right),
        y: Uw(ww.top, ww.bottom, Pw.top, Pw.bottom)
      }
    }

    function Ew(ww, Pw, Uw) {
      return Qw(ww, {
        left: 0,
        top: 0,
        right: Pw,
        bottom: Uw
      }, 0)
    }

    function Zw(ww, Pw) {
      let {
        avoid: Uw = null,
        bounds: Fw = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Dw = 0, uw = 1 / 0;
      return ww.forEach(((ww, jw) => {
        const pw = Pw.filter((Pw => Qw(ww, Pw, 0))).length,
          ow = null !== Fw && (ww.left < Fw.left || ww.top < Fw.top || ww.right > Fw.right || ww.bottom > Fw.bottom),
          Lw = pw + (Uw && Qw(ww, Uw, 0) ? 1e3 : 0) + (ow ? 1e6 : 0);
        Lw < uw && (Dw = jw, uw = Lw)
      })), Dw
    }
  },
  12345: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Qw,
      E: () => ew,
      F: () => tw,
      d: () => pw,
      f: () => sw,
      g: () => nw,
      k: () => Ww,
      o: () => ow,
      p: () => hw,
      t: () => Kw,
      v: () => Aw,
      y: () => aw,
      z: () => Lw
    });
    var Fw = Uw(12354),
      Dw = Uw(4367);
    const uw = {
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
        ...Object.fromEntries(Dw.F.map((ww => [ww, "menu"])))
      },
      jw = ww => Dw.z.filter((Pw => uw[Pw] === ww)),
      pw = new Set(jw("cluster")),
      ow = new Set(jw("inventory")),
      Lw = ww => "inventory" === ww || ow.has(ww),
      Kw = ww => {
        const Pw = uw[ww];
        return void 0 === Pw ? [] : [Pw, ...Kw(Pw)]
      },
      tw = ww => [ww, ...Kw(ww)],
      ew = (ww, Pw, Uw) => "bag" === ww && Pw ? Uw("inventory") ? ["inventory"] : Uw("shop") ? [ww, "shop"] : [ww] : [ww],
      Qw = (ww, Pw, Uw, Dw) => {
        const uw = ww => {
          const uw = Pw[ww],
            {
              x: jw,
              y: pw
            } = uw && Dw(ww) ? (0, Fw.I)(uw, Uw) : {
              x: 0,
              y: 0
            };
          return uw && {
            left: uw.left + jw,
            top: uw.top + pw,
            right: uw.right + jw,
            bottom: uw.bottom + pw
          }
        };
        return ww.flatMap((ww => {
          const jw = Pw[ww];
          if ("inventory" !== ww || !jw || jw.right - jw.left <= Uw.right - Uw.left && jw.bottom - jw.top <= Uw.bottom - Uw.top) return [ww];
          const [pw, ow] = [uw("shop"), uw("bag")];
          return pw && ow && !(0, Fw.l)(pw, ow, 0) ? ["shop", "bag"].filter(Dw) : [ww]
        }))
      },
      hw = new Map([
        ["cluster", pw],
        ["inventory", ow]
      ]),
      Ew = ["cluster"],
      Zw = [...Ew, ...Dw.z.filter((ww => !Ew.includes(ww) && !uw[ww]))],
      gw = ww => [ww, ...jw(ww).flatMap(gw)],
      Ww = Zw.flatMap(gw).map((ww => ({
        id: ww,
        label: `hudLayout:${ww}`,
        ...Dw.y[ww],
        parent: uw[ww]
      }))),
      nw = Object.fromEntries(Ww.map((ww => [ww.id, ww]))),
      sw = "data-hud-el";

    function aw(ww, Pw, Uw, Fw) {
      const Dw = Uw(function(ww, Pw) {
          return "attack" !== ww || Pw ? nw[ww].label : "hudLayout:attackContext"
        }(ww, Pw)),
        uw = Fw[ww];
      return uw ? Uw("hudLayout:slotWithKey", {
        slot: Dw,
        key: uw
      }) : Dw
    }

    function Aw(ww, Pw, Uw, Fw) {
      return ww.map((ww => aw(ww, Pw, Uw, Fw))).join(", ")
    }
  },
  12367: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Lw,
      b: () => ow,
      e: () => jw,
      i: () => uw,
      k: () => pw,
      o: () => Qw,
      r: () => Kw,
      t: () => ew,
      w: () => tw
    });
    var Fw = Uw(1401),
      Dw = Uw(4367);
    const uw = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      jw = {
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

    function pw(ww) {
      return ww ? ["X"] : ["P", "X"]
    }
    const ow = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      legacyRow: Fw.b ? null : Object.freeze({
        rowIcons: Dw.F,
        pinnedIcons: Object.freeze({
          rightOfCamera: null,
          leftEnd: null
        })
      })
    });

    function Lw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Uw = ww.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Uw) return ow;
      const Fw = {},
        Dw = {};
      for (const ow of uw) {
        const ww = Uw.querySelector(`.TouchSlot${ow} > .TouchKey`);
        if (ww) {
          var jw, pw;
          Fw[ow] = ww.cloneNode(!0);
          const Pw = (null !== (jw = null === (pw = ww.querySelector(".TouchKeyLabel")) || void 0 === pw ? void 0 : pw.textContent) && void 0 !== jw ? jw : "").split(/\s+/).filter((ww => !/[\d\xd7]/.test(ww))).join(" ");
          Pw && (Dw[ow] = Pw)
        }
      }
      const Lw = Pw => {
          const Uw = ww.querySelector(`.InGameUi ${Pw}`);
          return null !== Uw && !Uw.classList.contains("Hidden")
        },
        Kw = [...ww.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ww => ww.cloneNode(!0)));
      return {
        faces: Object.keys(Fw).length > 0 ? Fw : null,
        names: Dw,
        shop: Lw(".TouchInventoryKey.ShopKey"),
        bag: Lw(".TouchInventoryKey.BagKey"),
        sprint: Lw(".TouchSprintHit"),
        items: Kw.length > 0 ? Kw : null,
        legacyRow: Pw
      }
    }

    function Kw(ww, Pw) {
      const {
        faces: Uw
      } = ww;
      return null === Uw || uw.some((ww => jw[ww] === Pw && void 0 !== Uw[ww]))
    }

    function tw(ww, Pw) {
      const Uw = {};
      for (const Fw of [...pw(Pw), "G"]) {
        const Pw = ww.names[Fw];
        Pw && (Uw[jw[Fw]] = Pw)
      }
      return Uw
    }

    function ew(ww, Pw) {
      const {
        faces: Uw
      } = ww;
      if (null === Uw) return [];
      const Fw = new Set(Object.keys(Uw).map((ww => jw[ww])));
      return pw(Pw).filter((ww => !Fw.has(jw[ww])))
    }

    function Qw(ww, Pw) {
      ww.replaceChildren(...[...Pw.childNodes].map((ww => ww.cloneNode(!0))))
    }
  },
  12362: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      f: () => Kw
    });
    var Fw = Uw(12354),
      Dw = Uw(12345),
      uw = Uw(4367),
      jw = Uw(4441);
    const pw = 2,
      ow = new Set(["effects"]),
      Lw = (ww, Pw, Uw) => {
        const Fw = (0, Dw.t)(Pw).includes(ww) ? ww : (0, Dw.t)(ww).includes(Pw) ? Pw : null;
        if (null === Fw || "joystick" === Fw || "chat" === Fw) return !1;
        const pw = Fw === ww ? Pw : ww;
        if ("menu" === Fw) return (0, jw.B)(pw, Uw.hudElements[pw]);
        if ("hotbar" !== Fw || !(0, Dw.z)(pw)) return !0;
        if ((0, uw.P)(Uw.hudElements[pw]) || (0, uw.P)(Uw.hudElements.inventory)) return !1;
        return !(Uw.hudLocked.includes(pw) || Uw.hudLocked.includes("inventory")) || (0, uw.L)(Uw.hudElements.hotbar)
      };

    function Kw(ww, Pw, Uw) {
      let Kw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const tw = ww => (0, Dw.F)(ww).some((ww => (0, uw.w)(Uw.hudElements, ww) || (0, jw.x)(ww, Uw, Kw)));
      if (tw(ww) || ow.has(ww)) return [];
      const ew = ww => {
          var Pw, Fw;
          return "shop" === ww && 1 !== (null !== (Pw = null === (Fw = Uw.hudElements.bag) || void 0 === Fw ? void 0 : Fw[2]) && void 0 !== Pw ? Pw : 1) || (0, Dw.F)(ww).some((ww => void 0 !== Uw.hudElements[ww]))
        },
        Qw = Dw.p.get(ww),
        hw = Pw.filter((Pw => {
          let {
            id: Uw
          } = Pw;
          return Qw ? Qw.has(Uw) && !tw(Uw) : Uw === ww
        })),
        Ew = new Set;
      for (const Dw of Pw) Dw.id === ww || null !== Qw && void 0 !== Qw && Qw.has(Dw.id) || Ew.has(Dw.id) || tw(Dw.id) || ow.has(Dw.id) || hw.some((ww => {
        let {
          id: Pw,
          box: uw
        } = ww;
        return !Lw(Pw, Dw.id, Uw) && (ew(Pw) || ew(Dw.id)) && (0, Fw.l)(uw, Dw.box, pw)
      })) && Ew.add(Dw.id);
      return [...Ew]
    }
  },
  9719: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => tw
    });
    var Fw = Uw(76);
    const Dw = "data-tab-swipe-ignore",
      uw = {
        [Dw]: ""
      },
      jw = 60,
      pw = 2.5,
      ow = 700,
      Lw = 24,
      Kw = `input, textarea, select, [contenteditable], [${Dw}]`;

    function tw(ww, Pw, Uw) {
      const Dw = (0, Fw.useRef)(Uw);
      Dw.current = Uw, (0, Fw.useEffect)((() => {
        const Uw = ww.current;
        if (!Pw || null === Uw) return;
        let Fw = null;
        const uw = ww => {
            Fw = null;
            const Pw = ww.touches[0];
            1 !== ww.touches.length || !(ww.target instanceof Element) || Pw.clientX < Lw || Pw.clientX > window.innerWidth - Lw || null !== ww.target.closest(Kw) || (Fw = {
              x: Pw.clientX,
              y: Pw.clientY,
              time: ww.timeStamp,
              target: ww.target
            })
          },
          tw = ww => {
            const Pw = Fw;
            if (Fw = null, null === Pw || ww.touches.length > 0 || ww.timeStamp - Pw.time > ow) return;
            const uw = ww.changedTouches[0],
              Lw = uw.clientX - Pw.x,
              Kw = uw.clientY - Pw.y;
            Math.abs(Lw) >= jw && Math.abs(Lw) >= pw * Math.abs(Kw) && ! function(ww, Pw) {
              for (let Uw = ww; null !== Uw && Uw !== Pw; Uw = Uw.parentElement)
                if (Uw.scrollWidth > Uw.clientWidth + 1) {
                  const ww = getComputedStyle(Uw).overflowX;
                  if ("auto" === ww || "scroll" === ww) return !0
                } return !1
            }(Pw.target, Uw) && Dw.current(Lw < 0 ? 1 : -1)
          },
          ew = () => {
            Fw = null
          };
        return Uw.addEventListener("touchstart", uw, {
          passive: !0
        }), Uw.addEventListener("touchend", tw, {
          passive: !0
        }), Uw.addEventListener("touchcancel", ew, {
          passive: !0
        }), () => {
          Uw.removeEventListener("touchstart", uw), Uw.removeEventListener("touchend", tw), Uw.removeEventListener("touchcancel", ew)
        }
      }), [ww, Pw])
    }
  },
  12018: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      e: () => Fw
    });
    const Fw = "controllerOpenKeyboard",
      Dw = "controllerKeyboardVisible"
  },
  12147: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => gw,
      h: () => aw,
      j: () => sw,
      n: () => nw,
      r: () => Aw,
      s: () => lw
    });
    var Fw = Uw(472),
      Dw = Uw(76),
      uw = Uw(1938),
      jw = Uw(1527),
      pw = Uw(25),
      ow = Uw(36),
      Lw = Uw(12145);
    const Kw = "quickChatPhrases",
      tw = "quickChatCustomPhrasesChanged",
      ew = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Qw = ww => {
        if ("string" !== typeof ww) return null;
        const Pw = ww.trim().slice(0, Fw.Tc).trim();
        return "" === Pw || Pw.startsWith("/") ? null : Pw
      },
      hw = ww => {
        const Pw = {};
        if (!Array.isArray(ww)) return Pw;
        for (const Uw of ww) {
          if (!Array.isArray(Uw)) continue;
          const ww = Lw.e.find((ww => ew[ww] === Uw[0])),
            Fw = Qw(Uw[1]);
          void 0 !== ww && null !== Fw && (Pw[ww] = Fw)
        }
        return Pw
      };
    let Ew = hw(ow.h.getItem(Kw));
    const Zw = () => {
      Ew = hw(ow.h.getItem(Kw))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ww => {
      ww.key !== ow.h.userKeyToStorageKey(Kw) && null !== ww.key || (Zw(), pw.l.Kt(tw, Ew))
    }));
    const gw = () => Ew,
      Ww = ww => {
        Ew = ww;
        const Pw = (ww => Lw.e.flatMap((Pw => {
          const Uw = ww[Pw];
          return void 0 === Uw ? [] : [
            [ew[Pw], Uw]
          ]
        })))(ww);
        0 === Pw.length ? ow.h.removeItem(Kw) : ow.h.setItem(Kw, Pw), pw.l.Kt(tw, ww)
      },
      nw = (ww, Pw, Uw) => {
        const Fw = Qw(Pw),
          Dw = {
            ...Ew
          };
        null === Fw || Fw === Uw ? delete Dw[ww] : Dw[ww] = Fw, Dw[ww] !== Ew[ww] && Ww(Dw)
      },
      sw = ww => {
        if (void 0 !== Ew[ww]) {
          const Pw = {
            ...Ew
          };
          delete Pw[ww], Ww(Pw)
        }
      },
      aw = () => {
        Object.keys(Ew).length > 0 && Ww({})
      },
      Aw = () => (0, uw.m)(tw, Ew),
      lw = () => {
        const {
          t: ww
        } = (0, jw.F)(), Pw = Aw();
        return (0, Dw.useMemo)((() => Lw.e.map((Uw => {
          var Fw;
          return null !== (Fw = Pw[Uw]) && void 0 !== Fw ? Fw : ww(Uw)
        }))), [ww, Pw])
      }
  },
  12145: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      e: () => Fw,
      f: () => Dw
    });
    const Fw = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Dw = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(ww) {
          return !(ww - this.lastSendMs < 2e3) && (this.lastSendMs = ww, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      uw = (ww, Pw, Uw) => {
        if (!ww.startsWith("/")) return [];
        const Fw = [];
        for (let Dw = Pw.length - 1; Dw >= 0 && Fw.length < Uw; Dw--) {
          const Uw = Pw[Dw].trim();
          Uw.startsWith(ww) && Uw !== ww && !Fw.includes(Uw) && Fw.push(Uw)
        }
        return Fw
      }
  },
  12322: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      h: () => ow
    });
    var Fw = Uw(18),
      Dw = Uw(1784),
      uw = Uw(127);
    const jw = {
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

    function pw() {
      return (0, uw.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ow = new class {
      constructor(ww) {
        this.deps = ww, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ww, Pw) {
        var Uw;
        if (!this.deps.enabled()) return;
        const Fw = jw[ww],
          Dw = null !== Pw && void 0 !== Pw ? Pw : Fw.pattern;
        if (null === Dw) return void console.warn("No vibration pattern for", ww);
        const uw = this.deps.now();
        uw - this.lastAnyAt < 40 && Fw.priority < this.playingPriority || uw - (null !== (Uw = this.lastAt.get(ww)) && void 0 !== Uw ? Uw : -1 / 0) < Fw.minGapMs || uw < this.playingUntil && Fw.priority < this.playingPriority || (this.lastAt.set(ww, uw), this.lastAnyAt = uw, this.playingUntil = uw + Dw.reduce(((ww, Pw) => ww + Pw), 0), this.playingPriority = Fw.priority, this.deps.vibrate(Dw))
      }
    }({
      vibrate: ww => {
        navigator.vibrate([...ww])
      },
      now: () => performance.now(),
      enabled: () => pw() && Fw.d.get("isTouchScreen") && Fw.d.get("clientEscMenuOptions").vibration && !(0, Dw.g)()
    })
  },
  12199: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      f: () => Dw
    });
    let Fw = null;

    function Dw() {
      Fw = performance.now()
    }

    function uw() {
      return Fw
    }
  },
  12307: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      f: () => jw,
      h: () => pw,
      l: () => ow
    });
    var Fw = Uw(25);
    const Dw = "touchSprintChanged";
    let uw = !0;

    function jw() {
      return uw
    }

    function pw(ww) {
      ww !== uw && (uw = ww, Fw.l.Kt(Dw, ww))
    }

    function ow(ww, Pw) {
      return null !== ww && null !== Pw && ww > Pw
    }
  },
  12138: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return !ww.hidden && (Pw || !ww.isRewardedAd)
    }

    function Dw(ww) {
      return "object" === typeof ww ? ww.option : ww
    }

    function uw(ww, Pw) {
      var Uw;
      if ("dropdown" === (null === (Uw = ww.userInput) || void 0 === Uw ? void 0 : Uw.type) && "object" === typeof ww.userInput.dropdownOptions[0]) {
        for (const Uw of ww.userInput.dropdownOptions)
          if (Dw(Uw) === Pw) return "object" === typeof Uw ? Uw.cost : ww.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ww, "input:", Pw)
      }
      return ww.cost
    }

    function jw(ww, Pw, Uw) {
      var Fw;
      const Dw = null !== (Fw = Uw.excludedPlayers) && void 0 !== Fw ? Fw : [Pw];
      return ww.filter((ww => !Dw.includes(ww)))
    }
    Uw.d(Pw, {
      c: () => uw,
      d: () => Dw,
      e: () => jw,
      i: () => Fw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);