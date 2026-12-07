export const id = 184;
export const ids = [184];
export const modules = {
  11112: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => Gb,
      D: () => wb,
      G: () => fb,
      H: () => Xb,
      K: () => xb,
      L: () => zb,
      O: () => mb,
      e: () => Vb,
      g: () => Hb,
      i: () => Tb,
      m: () => Sb,
      n: () => lb,
      p: () => Ab,
      t: () => sb,
      u: () => rb,
      y: () => ab
    });
    var Yb = Qb(11104);
    const Vb = 6,
      Hb = 4,
      Sb = ["HudMove-inventory", "HudLocked-inventory"];

    function rb(bb) {
      return bb.contains("TouchHotbar") && !bb.contains("TouchHotbarKeysAbove") && !Sb.some((Lb => bb.contains(Lb)))
    }

    function fb(bb) {
      let {
        left: Lb,
        right: Qb,
        height: Yb,
        rowTop: Sb,
        besideBottom: rb,
        obstacles: fb
      } = bb;
      const mb = fb.filter((bb => bb.left < Qb + Vb && bb.right > Lb - Vb));
      let Ab = rb;
      for (let Vb = 0; Vb <= mb.length; Vb++) {
        const bb = mb.filter((bb => bb.top < Ab + Hb && bb.bottom > Ab - Yb - Hb));
        if (0 === bb.length) break;
        Ab = Math.min(...bb.map((bb => bb.top))) - Hb
      }
      return Ab === rb ? null : Math.ceil(Sb - Ab)
    }

    function mb(bb) {
      let {
        start: Lb,
        end: Qb,
        width: Yb,
        zoneRight: Hb
      } = bb;
      const Sb = Math.max(0, Math.floor(Qb - Lb - Yb));
      return null === Hb ? 0 : Math.min(Sb, Math.max(0, Math.ceil(Hb + Vb - Lb)))
    }

    function Ab(bb) {
      var Lb;
      const Qb = bb.querySelector(".JoystickZone"),
        Yb = null === Qb || void 0 === Qb ? void 0 : Qb.getBoundingClientRect();
      if (!Qb || !Yb || 0 === Yb.width) return null;
      const Vb = null === (Lb = Qb.parentElement) || void 0 === Lb ? void 0 : Lb.getBoundingClientRect();
      return Vb && Vb.width > 0 ? Math.min(Yb.right, Vb.left + Vb.width * Fb) : Yb.right
    }
    const Fb = .35;

    function wb(bb) {
      return Array.from(bb.children).filter((bb => !bb.classList.contains("HotBarRow")))
    }

    function Xb(bb, Lb, Qb, Yb) {
      let Vb = bb;
      for (let Hb = 0; Hb < Lb.length; Hb++) {
        const bb = Qb(Vb),
          Hb = Lb.filter((Lb => Lb.left < bb.right && Lb.right > bb.left && Lb.top < bb.bottom && Lb.bottom > bb.top));
        if (0 === Hb.length) break;
        Vb = Yb(Math.min(...Hb.map((bb => bb.top))))
      }
      return Vb
    }

    function Gb(bb) {
      return function(bb) {
        const Lb = [],
          Qb = (bb, Yb) => {
            const Vb = bb.getBoundingClientRect();
            if (Vb.width > 0 && Vb.height > 0) Lb.push(bb);
            else if (Yb < 2)
              for (const Lb of Array.from(bb.children)) Qb(Lb, Yb + 1)
          };
        for (const Yb of bb) Qb(Yb, 0);
        return Lb
      }(wb(bb).flatMap((bb => bb.classList.contains("AuraBarWrapper") ? [] : bb.classList.contains("BottomScreenStatBarList") ? Array.from(bb.children) : [bb]))).filter((bb => !bb.matches(Tb)))
    }
    const Tb = "[data-over-keys]",
      kb = 8;

    function ib(bb, Lb, Qb) {
      const Yb = (bb.top + bb.bottom) / 2;
      let Vb = bb.bottom;
      for (let Sb = 0; Sb <= Lb.length; Sb++) {
        const Qb = Vb - (bb.bottom - bb.top),
          Hb = Lb.filter((Lb => Lb.left < bb.right && Lb.right > bb.left && Lb.top < Vb + kb && Lb.bottom > Qb));
        if (0 === Hb.length) break;
        const Sb = Hb.reduce(((bb, Lb) => Lb.top < bb.top ? Lb : bb));
        if (Sb.top < Yb && Sb.bottom < bb.bottom) return 0;
        Vb = Sb.top - kb
      }
      const Hb = Math.ceil(bb.bottom - Vb);
      return bb.top - Hb < Qb ? 0 : Hb
    }

    function ab(bb) {
      const Lb = bb.querySelector(".BottomMiddleElements"),
        Qb = Lb ? Array.from(Lb.querySelectorAll(Tb)) : [];
      if (0 === Qb.length || bb.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Vb = Array.from(bb.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Yb.h).filter((bb => null !== bb));
      for (const Yb of Qb) {
        const bb = Yb.getBoundingClientRect(),
          Lb = parseFloat(Yb.style.getPropertyValue("--over-keys-lift")) || 0,
          Qb = bb.width > 0 ? ib({
            left: bb.left,
            top: bb.top + Lb,
            right: bb.right,
            bottom: bb.bottom + Lb
          }, Vb, 0) : 0;
        Qb !== Lb && (0 === Qb ? Yb.style.removeProperty("--over-keys-lift") : Yb.style.setProperty("--over-keys-lift", `${Qb}px`))
      }
    }

    function lb(bb, Lb) {
      var Qb;
      const Yb = null === (Qb = bb.querySelector(":scope > .AuraBarWrapper")) || void 0 === Qb ? void 0 : Qb.getBoundingClientRect();
      return (Yb && Yb.height > 0 ? Yb.top : Lb) - Hb
    }
    const Nb = ".BottomScreenMessage, [data-passing-over-row]";

    function sb(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb => bb.map((bb => bb.getBoundingClientRect())),
        Sb = fb({
          ...Qb,
          obstacles: Hb(Qb.obstacles.filter((bb => !bb.matches(Nb))))
        }),
        rb = Lb.ownerDocument.defaultView,
        mb = `${null===rb||void 0===rb?void 0:rb.innerWidth}x${null===rb||void 0===rb?void 0:rb.innerHeight}:${Yb}:${Math.round(Qb.rowTop)}`,
        Ab = bb.get(Lb),
        Fb = (null === Ab || void 0 === Ab ? void 0 : Ab.at) === mb ? (wb = Ab.rise, Xb = Sb, null === wb ? Xb : null === Xb ? wb : Math.max(wb, Xb)) : Sb;
      var wb, Xb;
      const Gb = fb({
        ...Qb,
        besideBottom: null === Fb ? Qb.besideBottom : Qb.rowTop - Fb,
        obstacles: Hb(Qb.obstacles)
      });
      return Vb && bb.set(Lb, {
        at: mb,
        rise: Fb
      }), null !== Gb && void 0 !== Gb ? Gb : Fb
    }

    function xb(bb, Lb, Qb, Yb) {
      var Vb;
      return (null === Lb || void 0 === Lb ? void 0 : Lb.shift) !== Qb.shift && bb.style.setProperty(Yb.shift, `${Qb.shift}px`), (null === Lb || void 0 === Lb ? void 0 : Lb.rise) !== Qb.rise && zb(bb, Yb.riseClass, Yb.rise, Qb.rise), (null !== (Vb = null === Lb || void 0 === Lb ? void 0 : Lb.shift) && void 0 !== Vb ? Vb : 0) !== Qb.shift
    }

    function zb(bb, Lb, Qb, Yb) {
      bb.classList.toggle(Lb, null !== Yb), null === Yb ? bb.style.removeProperty(Qb) : bb.style.setProperty(Qb, `${Yb}px`)
    }
  },
  11120: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      h: () => Ab
    });
    var Yb = Qb(11112);
    const Vb = new WeakMap,
      Hb = new WeakMap,
      Sb = new WeakMap,
      rb = new WeakMap,
      fb = "(orientation: portrait) and (max-width: 600px)";

    function mb(bb, Lb) {
      const Qb = bb.getBoundingClientRect();
      if (0 === Qb.width) return null;
      const Yb = [Qb, ...Array.from(bb.children).filter((bb => !(bb => Lb.contains(bb.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(bb))).map((bb => bb.getBoundingClientRect())).filter((bb => bb.width > 0))];
      return {
        left: Math.min(...Yb.map((bb => bb.left))),
        top: Math.min(...Yb.map((bb => bb.top))),
        right: Math.max(...Yb.map((bb => bb.right))),
        bottom: Math.max(...Yb.map((bb => bb.bottom)))
      }
    }

    function Ab(bb) {
      Fb(bb) && Fb(bb)
    }

    function Fb(bb) {
      var Lb, Qb, Ab;
      const Fb = bb.documentElement.classList;
      if (!Fb.contains("TouchHotbar") || !Fb.contains("TouchHotbarKeysAbove") || Yb.m.some((bb => Fb.contains(bb))) || !1 !== (null === (Lb = bb.defaultView) || void 0 === Lb || null === (Qb = Lb.matchMedia) || void 0 === Qb ? void 0 : Qb.call(Lb, fb).matches)) return !1;
      const wb = bb.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Xb = null === wb || void 0 === wb ? void 0 : wb.closest(".BottomMiddleElements"),
        Gb = null === wb || void 0 === wb ? void 0 : wb.parentElement,
        Tb = null === Gb || void 0 === Gb ? void 0 : Gb.querySelector(".HotBarGameItemsContainer");
      if (!wb || !Xb || !Gb || !Tb || Xb.classList.contains("TouchInventoryOpen") || wb.querySelector("[data-pressing]")) return !1;
      const kb = mb(wb, Fb),
        ib = Sb.get(Xb),
        ab = {
          shift: 0,
          rise: null
        };
      let lb = 0;
      if (kb) {
        var Nb;
        const Lb = Tb.getBoundingClientRect(),
          Qb = kb.right - kb.left,
          Sb = kb.bottom - kb.top;
        ab.shift = (0, Yb.O)({
          start: Lb.left,
          end: Lb.right,
          width: Qb,
          zoneRight: (0, Yb.p)(bb)
        });
        const rb = Gb.getBoundingClientRect().top,
          fb = (0, Yb.n)(Xb, rb),
          mb = (0, Yb.C)(Xb).filter((bb => !bb.classList.contains("BottomScreenMessage"))),
          Ab = (null !== (Nb = null === ib || void 0 === ib ? void 0 : ib.shift) && void 0 !== Nb ? Nb : 0) === ab.shift,
          wb = (bb, Vb) => {
            const Hb = Lb.left + Vb;
            return (0, Yb.t)(bb, Xb, {
              left: Hb,
              right: Hb + Qb,
              height: Sb,
              rowTop: rb,
              besideBottom: fb,
              obstacles: mb
            }, `${Math.round(Lb.left)}+${Vb}:${Math.round(Qb)}x${Math.round(Sb)}`, Ab)
          };
        if (ab.rise = wb(Vb, ab.shift), 0 !== ab.shift && (Fb.contains("HudMove-shop") || Fb.contains("HudMove-bag"))) {
          const bb = bb => null === bb ? fb : rb - bb;
          lb = Math.round(bb(wb(Hb, 0)) - bb(ab.rise))
        }
      }
      return Sb.set(Xb, ab), (null !== (Ab = rb.get(Xb)) && void 0 !== Ab ? Ab : 0) !== lb && (0 === lb ? Xb.style.removeProperty("--touch-keys-above-moved-drop") : Xb.style.setProperty("--touch-keys-above-moved-drop", `${lb}px`), rb.set(Xb, lb)), (0, Yb.K)(Xb, ib, ab, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11098: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => gb,
      f: () => Mb
    });
    var Yb = Qb(73),
      Vb = Qb(30),
      Hb = Qb(11082),
      Sb = Qb(3961),
      rb = Qb(11104),
      fb = Qb(5472),
      mb = Qb(1395),
      Ab = Qb(11112),
      Fb = Qb(11120);
    const wb = 8,
      Xb = 10,
      Gb = 6.5;

    function Tb(bb) {
      var Lb, Qb, Yb, Vb;
      const Hb = bb.querySelector(".BottomMiddleElements"),
        Sb = null === Hb || void 0 === Hb || null === (Lb = Hb.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Lb ? void 0 : Lb.getBoundingClientRect();
      if (!Hb || !Sb || 0 === Sb.width || Hb.classList.contains("TouchInventoryOpen")) return;
      const fb = null === (Qb = Hb.querySelector(":scope > .AuraBarWrapper")) || void 0 === Qb ? void 0 : Qb.getBoundingClientRect(),
        mb = parseFloat(null !== (Yb = null === (Vb = bb.defaultView) || void 0 === Vb ? void 0 : Vb.getComputedStyle(bb.documentElement).fontSize) && void 0 !== Yb ? Yb : "") || 16,
        Fb = [...(0, Ab.C)(Hb), ...Array.from(Hb.querySelectorAll(Ab.i)), ...Array.from(Hb.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((bb => bb.classList.contains("TouchInventoryKey") ? (0, rb.h)(bb) : bb.getBoundingClientRect())).filter((bb => null !== bb && bb.right > bb.left && bb.bottom > bb.top)),
        Tb = fb && fb.height > 0 ? null : function(bb) {
          let {
            slotsLeft: Lb,
            slotsRight: Qb,
            slotsTop: Yb,
            reach: Vb,
            minRoom: Hb,
            boxes: Sb
          } = bb, rb = Qb + wb;
          for (const mb of Sb) mb.left < Qb && mb.right > Lb && mb.top < Yb && mb.bottom > Yb - Vb && (rb = Math.min(rb, mb.left));
          const fb = Math.floor(rb - wb - Lb);
          return fb >= Hb ? fb : null
        }({
          slotsLeft: Sb.left,
          slotsRight: Sb.right,
          slotsTop: Sb.top,
          reach: Gb * mb,
          minRoom: Xb * mb,
          boxes: Fb
        }),
        kb = null === Tb ? "" : `${Tb}px`;
      Hb.style.getPropertyValue("--selected-name-room") !== kb && (0, Ab.L)(Hb, "NameOverSlots", "--selected-name-room", Tb)
    }
    var kb = Qb(11127);

    function ib(bb) {
      var Lb, Qb, Yb, Vb;
      let Hb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lb => (0, Ab.G)({
        ...bb,
        ...Lb
      });
      if (bb.shopMoved) {
        const Lb = (0, Ab.O)({
            start: bb.slotsLeft,
            end: bb.slotsRight,
            width: bb.width,
            zoneRight: bb.zoneRight
          }),
          Qb = bb.slotsLeft + Lb;
        return {
          overSlots: !0,
          shift: Lb,
          rise: Hb({
            overSlots: !0,
            left: Qb,
            right: Qb + bb.width,
            height: bb.height,
            besideBottom: bb.besideBottom
          })
        }
      }
      const Sb = null !== (Lb = bb.endLift) && void 0 !== Lb ? Lb : 0,
        rb = Math.min(null !== (Qb = bb.roomWidth) && void 0 !== Qb ? Qb : bb.width, bb.width),
        fb = Math.min(null !== (Yb = bb.roomHeight) && void 0 !== Yb ? Yb : bb.height, bb.height),
        mb = Sb > 0 || rb !== bb.width || fb !== bb.height,
        Fb = {
          overSlots: !1,
          left: bb.endRight - rb,
          right: bb.endRight,
          height: fb,
          besideBottom: bb.endBottom,
          judge: mb
        },
        wb = function(bb, Lb, Qb, Yb) {
          const Vb = Ab.e;
          return Nb(bb, Lb, Qb, Yb, bb.touchKeys, Vb, (bb => ({
            left: Lb.left - Vb,
            top: bb - Lb.height - Vb,
            right: Lb.right + Vb,
            bottom: bb + Vb
          })))
        }(bb, Fb, Hb(Fb), Hb);
      if (!mb) return {
        overSlots: !1,
        shift: 0,
        rise: ab(bb, lb(bb, Fb, wb, Hb))
      };
      const Xb = bb.endBottom - Sb,
        Gb = null === wb ? Xb : Math.min(Xb, bb.rowTop - wb),
        Tb = {
          overSlots: !1,
          left: bb.endRight - bb.width,
          right: bb.endRight,
          height: bb.height,
          besideBottom: Gb
        },
        kb = Gb === Xb ? Hb(Tb) : null !== (Vb = Hb(Tb)) && void 0 !== Vb ? Vb : Math.ceil(bb.rowTop - Gb);
      return {
        overSlots: !1,
        shift: 0,
        rise: ab(bb, lb(bb, Tb, kb, Hb))
      }
    }

    function ab(bb, Lb) {
      return null === Lb ? null : Math.min(Lb, Math.max(0, Math.floor(bb.rowTop - bb.height)))
    }

    function lb(bb, Lb, Qb, Yb) {
      var Vb;
      const Hb = Lb.right - Math.max(bb.width, sb);
      return Nb(bb, Lb, Qb, Yb, null !== (Vb = bb.keyFaces) && void 0 !== Vb ? Vb : [], Ab.g, (Qb => ({
        left: Hb,
        top: Qb - Math.max(bb.height, sb),
        right: Lb.right,
        bottom: Qb
      })))
    }

    function Nb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      return (0, Ab.H)(Qb, Vb, (Qb => Sb(null === Qb ? Lb.besideBottom : bb.rowTop - Qb)), (Qb => {
        var Vb;
        const Sb = Qb - Hb;
        return null !== (Vb = Yb({
          ...Lb,
          besideBottom: Sb,
          judge: !0
        })) && void 0 !== Vb ? Vb : Math.ceil(bb.rowTop - Sb)
      }))
    }
    const sb = 36,
      xb = 6,
      zb = new WeakMap,
      Pb = new WeakMap;

    function gb(bb) {
      Jb(bb) && Jb(bb), (0, Fb.h)(bb), (0, kb.e)(bb), (0, Ab.y)(bb), Tb(bb)
    }

    function Jb(bb) {
      var Lb, Qb, Yb;
      const Vb = bb.documentElement.classList;
      if (!(0, Ab.u)(Vb) || Vb.contains("HudMove-shop") && (null === (Lb = bb.defaultView) || void 0 === Lb || null === (Qb = Lb.matchMedia) || void 0 === Qb || !Qb.call(Lb, mb.d).matches)) return !1;
      const Hb = bb.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Sb = null === Hb || void 0 === Hb ? void 0 : Hb.parentElement,
        rb = null === Hb || void 0 === Hb ? void 0 : Hb.closest(".BottomMiddleElements"),
        fb = null === rb || void 0 === rb ? void 0 : rb.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Hb || !Sb || !rb || !fb || rb.classList.contains("TouchInventoryOpen")) return !1;
      const Fb = Hb.getBoundingClientRect(),
        wb = function(bb, Lb) {
          var Qb;
          const Yb = Lb.querySelector(".BagKey");
          if (bb.documentElement.classList.contains("TouchHotbarHasBag") && Yb) {
            const bb = Lb.getBoundingClientRect(),
              Qb = Yb.offsetHeight,
              Vb = Math.max(0, Yb.getBoundingClientRect().height - Qb);
            return Qb > 0 ? {
              right: bb.right,
              bottom: bb.bottom - Qb - xb,
              lift: Vb
            } : null
          }
          const Vb = bb.querySelector(".HotBarContainer.Touch .HotBarArrow.Next"),
            Hb = null === Vb || void 0 === Vb || null === (Qb = Vb.querySelector(":scope > .UiItemIcon")) || void 0 === Qb ? void 0 : Qb.getBoundingClientRect();
          return Vb && Hb && Hb.height > 0 ? {
            right: Vb.getBoundingClientRect().right,
            bottom: Hb.top - xb,
            lift: 0
          } : null
        }(bb, Sb);
      if (0 === Fb.width || null === wb) return !1;
      const Xb = fb.getBoundingClientRect(),
        Gb = Sb.getBoundingClientRect().top,
        Tb = zb.get(rb),
        kb = (0, Ab.C)(rb),
        ab = ib({
          slotsLeft: Xb.left,
          slotsRight: Xb.right,
          width: Fb.width,
          height: Fb.height,
          roomWidth: Hb.offsetWidth || Fb.width,
          roomHeight: Hb.offsetHeight || Fb.height,
          zoneRight: (0, Ab.p)(bb),
          rowTop: Gb,
          besideBottom: (0, Ab.n)(rb, Gb),
          obstacles: [],
          endRight: wb.right,
          endBottom: wb.bottom,
          endLift: wb.lift,
          touchKeys: pb(bb),
          keyFaces: eb(bb),
          shopMoved: Vb.contains("HudMove-shop")
        }, (bb => {
          var Lb;
          const {
            overSlots: Qb,
            judge: Yb = !1
          } = bb, Vb = Math.round(bb.left - Xb.left);
          return (0, Ab.t)(Pb, rb, {
            ...bb,
            rowTop: Gb,
            obstacles: kb
          }, `${Qb?`slots ${Vb}`:`end ${Math.round(wb.bottom-bb.besideBottom)}`}:${Math.round(bb.right-bb.left)}x${Math.round(bb.height)}`, !Yb && (null !== (Lb = null === Tb || void 0 === Tb ? void 0 : Tb.overSlots) && void 0 !== Lb && Lb) === Qb && (!Qb || (null === Tb || void 0 === Tb ? void 0 : Tb.shift) === Vb))
        }));
      zb.set(rb, ab), (null === Tb || void 0 === Tb ? void 0 : Tb.overSlots) !== ab.overSlots && rb.classList.toggle("ShopOverSlots", ab.overSlots);
      return (0, Ab.K)(rb, Tb, ab, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Yb = null === Tb || void 0 === Tb ? void 0 : Tb.overSlots) && void 0 !== Yb && Yb) !== ab.overSlots
    }

    function eb(bb) {
      return Array.from(bb.querySelectorAll(Kb)).flatMap((bb => {
        const Lb = bb.firstElementChild ? (0, rb.e)(bb) : null;
        return Lb && Lb.right > Lb.left && Lb.bottom > Lb.top ? [Lb] : []
      }))
    }
    const Kb = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function pb(bb) {
      return Array.from(bb.querySelectorAll(Kb)).flatMap((bb => {
        const Lb = bb.getBoundingClientRect();
        return Lb.width > 0 && Lb.height > 0 ? [(0, Hb.k)(Lb)] : []
      }))
    }

    function Mb(bb, Lb, Qb) {
      (0, Yb.useLayoutEffect)((() => {
        var Lb;
        const Yb = null === (Lb = bb.current) || void 0 === Lb ? void 0 : Lb.closest(".BottomMiddleElements");
        if (!Yb || Qb) return;
        const Hb = new ResizeObserver((() => {
          Gb(!1)
        }));
        let rb = "";
        const mb = new MutationObserver((bb => {
            const Lb = (0, kb.g)(bb[0].target);
            Lb !== rb && (rb = Lb, Gb(!1))
          })),
          Fb = () => {
            Hb.disconnect(), mb.disconnect();
            const bb = document.querySelector(".JoystickZone"),
              Lb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".Joystick");
            Lb && (rb = (0, kb.g)(Lb), mb.observe(Lb, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const Qb of [bb, document.querySelector(".BottomRightElements"), Yb, Yb.querySelector(".HotBarGameItemsContainer"), ...(0, Ab.C)(Yb), ...Yb.querySelectorAll(Ab.i)]) Qb && Hb.observe(Qb)
          };
        let wb = null,
          Xb = !1;
        const Gb = bb => {
            Xb ||= bb, wb ??= requestAnimationFrame((() => {
              wb = null, Xb && (Xb = !1, Fb()), gb(document)
            }))
          },
          Tb = new MutationObserver((() => {
            Gb(!0)
          }));
        Tb.observe(Yb, {
          childList: !0
        });
        for (const bb of (0, Ab.D)(Yb)) Tb.observe(bb, {
          childList: !0,
          subtree: !0
        });
        gb(document), Fb();
        const ib = () => {
            Gb(!0)
          },
          ab = [(0, Vb.j)(Sb.f, ib), (0, Vb.j)(fb.e, ib)],
          lb = new MutationObserver((() => {
            Gb(!1)
          }));
        return bb.current && lb.observe(bb.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          lb.disconnect(), null !== wb && cancelAnimationFrame(wb), Hb.disconnect(), mb.disconnect(), Tb.disconnect();
          for (const bb of ab) bb()
        }
      }), [bb, Lb, Qb])
    }
  },
  11127: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Tb,
      g: () => Gb
    });
    var Yb = Qb(11082),
      Vb = Qb(11112),
      Hb = Qb(11120),
      Sb = Qb(5961);
    const rb = 36;

    function fb(bb, Lb, Qb, Hb) {
      var Sb, rb;
      let fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Vb.e;
      if (!Lb) return {
        x: 0,
        y: 0
      };
      const mb = {
        left: Lb.left - fb,
        top: Lb.top - fb,
        right: Lb.right + fb,
        bottom: Lb.bottom + fb
      };
      if (!(0, Yb.o)(bb, mb, 0)) return {
        x: 0,
        y: 0
      };
      const Ab = [{
          x: 0,
          y: mb.top - bb.bottom
        }, {
          x: 0,
          y: mb.bottom - bb.top
        }, {
          x: mb.left - bb.right,
          y: 0
        }, {
          x: mb.right - bb.left,
          y: 0
        }].sort(((bb, Lb) => Math.abs(bb.x) + Math.abs(bb.y) - (Math.abs(Lb.x) + Math.abs(Lb.y)))),
        Fb = Lb => ({
          left: bb.left + Lb.x,
          top: bb.top + Lb.y,
          right: bb.right + Lb.x,
          bottom: bb.bottom + Lb.y
        }),
        wb = bb => {
          const Lb = Fb(bb);
          return Lb.left >= Qb.left && Lb.top >= Qb.top && Lb.right <= Qb.right && Lb.bottom <= Qb.bottom
        },
        Xb = null !== (Sb = null !== (rb = Ab.find((bb => wb(bb) && (bb => !Hb.some((Lb => (0, Yb.o)(Fb(bb), Lb, 0))))(bb)))) && void 0 !== rb ? rb : Ab.find(wb)) && void 0 !== Sb ? Sb : Ab[0];
      return {
        x: Math.round(Xb.x),
        y: Math.round(Xb.y)
      }
    }

    function mb(bb, Lb, Qb, Hb) {
      let Sb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Vb.e;
      if (!Lb || !(0, Yb.o)(bb, {
          left: Lb.left - Sb,
          top: Lb.top - Sb,
          right: Lb.right + Sb,
          bottom: Lb.bottom + Sb
        }, 0)) return {
        x: 0,
        y: 0
      };
      const rb = (0, Vb.H)(Math.floor(Lb.top - Sb - bb.bottom), Hb, (Lb => ({
        left: bb.left,
        top: bb.top + Lb,
        right: bb.right,
        bottom: bb.bottom + Lb
      })), (Lb => Math.floor(Lb - Sb - bb.bottom)));
      return bb.top + rb >= Qb.top ? {
        x: 0,
        y: rb
      } : {
        x: 0,
        y: 0
      }
    }
    const Ab = new WeakMap,
      Fb = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function wb(bb, Lb) {
      var Qb;
      const Yb = `${Lb.x},${Lb.y}`;
      if ((null !== (Qb = Ab.get(bb)) && void 0 !== Qb ? Qb : "0,0") !== Yb) {
        Ab.set(bb, Yb);
        for (const [Qb, Vb] of [
            [Fb[0], 0 === Lb.x ? "" : `${Lb.x}px`],
            [Fb[1], 0 === Lb.y ? "" : `${Lb.y}px`],
            [Fb[2], "0,0" === Yb ? "" : "1"]
          ]) "" === Vb ? bb.style.removeProperty(Qb) : bb.style.setProperty(Qb, Vb)
      }
    }
    const Xb = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".HotBarContainer.Touch .HotBarArrow", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function Gb(bb) {
      const {
        classList: Lb,
        style: Qb
      } = bb, Yb = Lb.contains("Resting") || Lb.contains("AutorunHome");
      return [Lb.contains("Resting"), Yb, Qb.display, Qb.width, Yb ? Qb.transform : "" !== Qb.transform].join("|")
    }

    function Tb(bb) {
      var Lb;
      const Qb = bb.documentElement.classList,
        Yb = bb.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Ab = null === Yb || void 0 === Yb ? void 0 : Yb.closest(".BottomMiddleElements"),
        Fb = null !== Ab && void 0 !== Ab ? Ab : bb.querySelector(".BottomMiddleElements"),
        Gb = bb.defaultView,
        Tb = (0, Vb.u)(Qb) && !Qb.contains("HudMove-shop");
      if (!Yb || !Ab || !Gb || !Qb.contains("TouchHotbar") || !Tb && (!Qb.contains("TouchHotbarKeysAbove") || !0 !== (null === (Lb = Gb.matchMedia) || void 0 === Lb ? void 0 : Lb.call(Gb, Hb.d).matches)) || "hidden" === getComputedStyle(Yb).visibility) return void(Fb && wb(Fb, {
        x: 0,
        y: 0
      }));
      if (Yb.closest(".InventoryOpen") || bb.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const kb = function(bb, Lb) {
        const Qb = bb.querySelector(".JoystickZone .Joystick"),
          Yb = null === Qb || void 0 === Qb ? void 0 : Qb.closest(".JoystickZone");
        if (!Qb || !Yb) return null;
        const Vb = Qb.classList.contains("Resting"),
          Hb = Vb && bb.documentElement.classList.contains(Sb.b),
          rb = function(bb) {
            let {
              resting: Lb,
              shown: Qb,
              placed: Yb
            } = bb;
            return Lb ? Qb ? "drawn" : "none" : Qb ? Yb ? "hold" : "drawn" : "placeholder"
          }({
            resting: Vb || Qb.classList.contains("AutorunHome"),
            shown: !Hb && "none" !== Lb.getComputedStyle(Qb).display,
            placed: "" !== Qb.style.transform
          });
        if ("hold" === rb || "none" === rb) return "hold" === rb ? "hold" : null;
        const fb = Yb.getBoundingClientRect();
        if (0 === fb.width || 0 === fb.height) return null;
        const mb = "drawn" === rb && (Vb || Qb.classList.contains("AutorunHome")) ? function(bb, Lb) {
          const Qb = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(bb.style.transform),
            Yb = parseFloat(bb.style.width);
          if (!Qb || !(Yb > 0)) return null;
          const Vb = Lb.left + Number(Qb[1]),
            Hb = Lb.top + Number(Qb[2]);
          return {
            left: Vb,
            top: Hb,
            right: Vb + Yb,
            bottom: Hb + Yb
          }
        }(Qb, fb) : null;
        if (mb) return mb;
        if ("drawn" === rb) {
          var Ab;
          const bb = (null !== (Ab = Qb.querySelector(".JoystickBase")) && void 0 !== Ab ? Ab : Qb).getBoundingClientRect();
          return bb.width > 0 ? {
            left: bb.left,
            top: bb.top,
            right: bb.right,
            bottom: bb.bottom
          } : null
        }
        const Fb = parseFloat(Qb.style.width);
        if (!(Fb > 0)) return null;
        const wb = fb.left + .15 * Lb.innerWidth,
          Xb = fb.top + .5 * Lb.innerHeight;
        return {
          left: wb,
          top: Xb,
          right: wb + Fb,
          bottom: Xb + Fb
        }
      }(bb, Gb);
      if ("hold" === kb) return;
      wb(Ab, {
        x: 0,
        y: 0
      });
      const ib = Yb.getBoundingClientRect();
      if (0 === ib.width) return;
      const ab = {
          left: Math.min(ib.left, ib.right - rb),
          top: Math.min(ib.top, ib.bottom - rb),
          right: ib.right,
          bottom: ib.bottom
        },
        lb = bb.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Nb = lb && "hidden" !== getComputedStyle(lb).visibility ? lb.getBoundingClientRect() : null,
        sb = Nb && Nb.width > 0 && Nb.height > 0 ? [{
          left: Nb.left,
          top: Math.min(Nb.top, Nb.bottom - rb),
          right: Math.max(Nb.right, Nb.left + rb),
          bottom: Nb.bottom
        }] : [],
        xb = Tb ? (0, Vb.C)(Ab) : [],
        zb = sb.concat(Array.from(bb.querySelectorAll(Xb)).concat(xb).flatMap((bb => {
          const Lb = bb.getBoundingClientRect();
          return Lb.width > 0 && Lb.height > 0 ? [{
            left: Lb.left,
            top: Lb.top,
            right: Lb.right,
            bottom: Lb.bottom
          }] : []
        })));
      wb(Ab, (Tb ? mb : fb)(ab, kb, {
        left: 0,
        top: 0,
        right: Gb.innerWidth,
        bottom: Gb.innerHeight
      }, zb))
    }
  },
  11104: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      h: () => Fb,
      i: () => Tb
    });
    var Yb = Qb(73),
      Vb = Qb(30),
      Hb = Qb(11082),
      Sb = Qb(3961),
      rb = Qb(11093),
      fb = Qb(11089),
      mb = Qb(5472);

    function Ab(bb) {
      const Lb = bb.getBoundingClientRect();
      return Lb.width > 0 && Lb.height > 0 ? (0, Hb.k)(Lb) : null
    }

    function Fb(bb) {
      if (bb.classList.contains("TouchInventoryKey") && bb.classList.contains("Hidden")) return null;
      const Lb = bb.ownerDocument.documentElement.classList,
        Qb = bb.classList.contains("ShopKey") ? "HudHide-shop" : bb.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Qb && (Lb.contains(Qb) || Lb.contains("HudHide-inventory")) ? null : Ab(bb)
    }

    function wb(bb) {
      const Lb = Ab(bb),
        Qb = bb.firstElementChild;
      if (null === Lb) return null;
      const {
        x: Yb,
        y: Vb
      } = (0, Hb.c)(Lb), Sb = Qb.offsetWidth / 2, rb = Qb.offsetHeight / 2;
      return {
        left: Yb - Sb,
        top: Vb - rb,
        right: Yb + Sb,
        bottom: Vb + rb
      }
    }
    const Xb = `.TouchInventoryKey, .TouchSprintKey, ${Sb.e}`;

    function Gb(bb, Lb) {
      const Qb = Lb.map((Lb => {
        const Qb = bb.ownerDocument.createElement("div");
        return Qb.className = `TouchSlotProbe TouchSlot${Lb}`, {
          slot: Lb,
          probe: Qb
        }
      }));
      bb.append(...Qb.map((bb => {
        let {
          probe: Lb
        } = bb;
        return Lb
      })));
      try {
        const Yb = Qb.map((bb => {
          let {
            slot: Lb,
            probe: Qb
          } = bb;
          return {
            slot: Lb,
            face: Ab(Qb)
          }
        }));
        if (Yb.every((bb => {
            let {
              face: Lb
            } = bb;
            return null === Lb
          }))) return null;
        const Vb = [...bb.querySelectorAll(":scope > .TouchKeyHit")].filter((bb => bb.classList.contains("BoostKey") || !Lb.some((Lb => bb.classList.contains(`TouchSlot${Lb}`))))).map(wb),
          Sb = [...bb.ownerDocument.querySelectorAll(Xb)].map(Fb);
        return function(bb, Lb) {
          const Qb = [...Lb],
            Yb = [],
            Vb = [];
          for (const {
              face: rb,
              slot: mb
            }
            of bb) null !== rb && (Qb.some((bb => (0, Hb.o)(rb, bb, fb.e))) ? Vb.push(mb) : (Yb.push(mb), Qb.push(rb)));
          const Sb = [...Yb, ...Vb];
          return bb.map((bb => {
            let {
              slot: Lb,
              face: Qb
            } = bb;
            return null === Qb ? Lb : Sb.shift()
          }))
        }(Yb, [...Vb, ...Sb].filter((bb => null !== bb)))
      } finally {
        for (const {
            probe: bb
          }
          of Qb) bb.remove()
      }
    }

    function Tb(bb, Lb) {
      const [Qb, Hb] = (0, Yb.useState)((() => (0, rb.l)(bb)));
      return (0, Yb.useLayoutEffect)((() => {
        var Qb;
        const Yb = Lb.current;
        if (!Yb) return;
        const fb = (0, rb.l)(bb),
          Ab = () => {
            const bb = Gb(Yb, fb);
            Hb((Lb => {
              const Qb = null !== bb && void 0 !== bb ? bb : Lb.length === fb.length ? Lb : fb;
              return Qb.join() === Lb.join() ? Lb : Qb
            }))
          };
        Ab(), window.addEventListener("resize", Ab);
        const Fb = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Ab);
        null === Fb || void 0 === Fb || Fb.observe(null !== (Qb = Yb.closest(".BottomRightElements")) && void 0 !== Qb ? Qb : Yb);
        const wb = [(0, Vb.j)(Sb.f, Ab), (0, Vb.j)(mb.e, Ab), (0, Vb.j)(Sb.m, Ab)];
        return () => {
          window.removeEventListener("resize", Ab), null === Fb || void 0 === Fb || Fb.disconnect();
          for (const bb of wb) bb()
        }
      }), [bb, Lb]), Qb.length === (0, rb.l)(bb).length ? Qb : (0, rb.l)(bb)
    }
  },
  11082: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => fb,
      E: () => wb,
      H: () => mb,
      J: () => Gb,
      M: () => Hb,
      c: () => Vb,
      g: () => rb,
      k: () => Yb,
      m: () => Tb,
      o: () => Xb,
      r: () => Ab,
      u: () => Sb,
      x: () => kb,
      y: () => Fb
    });
    const Yb = bb => ({
      left: bb.left,
      top: bb.top,
      right: bb.right,
      bottom: bb.bottom
    });

    function Vb(bb) {
      return {
        x: (bb.left + bb.right) / 2,
        y: (bb.top + bb.bottom) / 2
      }
    }

    function Hb(bb) {
      return 0 === bb.length ? null : bb.reduce(((bb, Lb) => ({
        left: Math.min(bb.left, Lb.left),
        top: Math.min(bb.top, Lb.top),
        right: Math.max(bb.right, Lb.right),
        bottom: Math.max(bb.bottom, Lb.bottom)
      })))
    }

    function Sb(bb, Lb) {
      const Qb = Math.max(0, (Lb - (bb.right - bb.left)) / 2),
        Yb = Math.max(0, (Lb - (bb.bottom - bb.top)) / 2);
      return {
        left: bb.left - Qb,
        top: bb.top - Yb,
        right: bb.right + Qb,
        bottom: bb.bottom + Yb
      }
    }

    function rb(bb, Lb) {
      return Lb.x >= bb.left && Lb.x <= bb.right && Lb.y >= bb.top && Lb.y <= bb.bottom
    }

    function fb(bb, Lb, Qb) {
      let Yb = null,
        Hb = 1 / 0;
      for (const {
          id: Vb,
          box: Sb
        }
        of Lb) {
        const Lb = (Sb.right - Sb.left) * (Sb.bottom - Sb.top);
        rb(Sb, bb) && Lb < Hb && (Hb = Lb, Yb = Vb)
      }
      if (null !== Yb) return Yb;
      let fb = 1 / 0;
      for (const {
          id: mb,
          box: Ab
        }
        of Lb) {
        if (!rb(Sb(Ab, Qb), bb)) continue;
        const Lb = Vb(Ab),
          Hb = Math.hypot(bb.x - Lb.x, bb.y - Lb.y);
        Hb < fb && (fb = Hb, Yb = mb)
      }
      return Yb
    }

    function mb(bb, Lb, Qb) {
      return {
        left: Qb.left,
        top: Qb.top,
        right: bb - Qb.right,
        bottom: Lb - Qb.bottom
      }
    }

    function Ab(bb, Lb, Qb, Yb) {
      const Vb = (bb, Lb, Qb) => Math.max(Math.min(Lb, 0), Math.min(Math.max(Qb, 0), bb));
      return {
        x: Vb(Lb, Yb.left - bb.left, Yb.right - bb.right),
        y: Vb(Qb, Yb.top - bb.top, Yb.bottom - bb.bottom)
      }
    }

    function Fb(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.dx * Yb + Lb,
        Sb = bb.dy * Vb + Qb,
        rb = bb => Math.max(-1, Math.min(1, bb));
      return {
        dx: rb(Hb / Yb),
        dy: rb(Sb / Vb)
      }
    }

    function wb(bb, Lb, Qb, Yb) {
      return Lb <= 0 || Qb <= 0 ? 1 : Math.max(.05, Math.min(1, bb / Lb, Yb / Qb))
    }

    function Xb(bb, Lb, Qb) {
      return Math.min(bb.right, Lb.right) - Math.max(bb.left, Lb.left) > Qb && Math.min(bb.bottom, Lb.bottom) - Math.max(bb.top, Lb.top) > Qb
    }

    function Gb(bb, Lb) {
      const Qb = (bb, Lb, Qb, Yb) => Lb - bb > Yb - Qb ? Qb - bb > Lb - Yb ? Yb - Lb : Qb - bb : bb < Qb ? Qb - bb : Lb > Yb ? Yb - Lb : 0;
      return {
        x: Qb(bb.left, bb.right, Lb.left, Lb.right),
        y: Qb(bb.top, bb.bottom, Lb.top, Lb.bottom)
      }
    }

    function Tb(bb, Lb, Qb) {
      return Xb(bb, {
        left: 0,
        top: 0,
        right: Lb,
        bottom: Qb
      }, 0)
    }

    function kb(bb, Lb) {
      let {
        avoid: Qb = null,
        bounds: Yb = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Vb = 0, Hb = 1 / 0;
      return bb.forEach(((bb, Sb) => {
        const rb = Lb.filter((Lb => Xb(bb, Lb, 0))).length,
          fb = null !== Yb && (bb.left < Yb.left || bb.top < Yb.top || bb.right > Yb.right || bb.bottom > Yb.bottom),
          mb = rb + (Qb && Xb(bb, Qb, 0) ? 1e3 : 0) + (fb ? 1e6 : 0);
        mb < Hb && (Vb = Sb, Hb = mb)
      })), Vb
    }
  },
  11077: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => wb,
      D: () => Fb,
      b: () => rb,
      c: () => Nb,
      d: () => lb,
      h: () => ab,
      i: () => fb,
      l: () => Gb,
      p: () => Ab,
      q: () => xb,
      s: () => sb,
      u: () => mb,
      w: () => Xb
    });
    var Yb = Qb(11082),
      Vb = Qb(3879);
    const Hb = {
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
        arrows: "hotbar",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(Vb.G.map((bb => [bb, "menu"])))
      },
      Sb = bb => Vb.z.filter((Lb => Hb[Lb] === bb)),
      rb = new Set(Sb("cluster")),
      fb = new Set(Sb("inventory")),
      mb = bb => "inventory" === bb || fb.has(bb),
      Ab = bb => {
        const Lb = Hb[bb];
        return void 0 === Lb ? [] : [Lb, ...Ab(Lb)]
      },
      Fb = bb => [bb, ...Ab(bb)],
      wb = (bb, Lb, Qb) => "bag" === bb && Lb ? Qb("inventory") ? ["inventory"] : Qb("shop") ? [bb, "shop"] : [bb] : [bb],
      Xb = (bb, Lb, Qb, Vb) => {
        const Hb = bb => {
          const Hb = Lb[bb],
            {
              x: Sb,
              y: rb
            } = Hb && Vb(bb) ? (0, Yb.J)(Hb, Qb) : {
              x: 0,
              y: 0
            };
          return Hb && {
            left: Hb.left + Sb,
            top: Hb.top + rb,
            right: Hb.right + Sb,
            bottom: Hb.bottom + rb
          }
        };
        return bb.flatMap((bb => {
          const Sb = Lb[bb];
          if ("inventory" !== bb || !Sb || Sb.right - Sb.left <= Qb.right - Qb.left && Sb.bottom - Sb.top <= Qb.bottom - Qb.top) return [bb];
          const [rb, fb] = [Hb("shop"), Hb("bag")];
          return rb && fb && !(0, Yb.o)(rb, fb, 0) ? ["shop", "bag"].filter(Vb) : [bb]
        }))
      },
      Gb = new Map([
        ["cluster", rb],
        ["inventory", fb]
      ]),
      Tb = ["cluster"],
      kb = [...Tb, ...Vb.z.filter((bb => !Tb.includes(bb) && !Hb[bb]))],
      ib = bb => [bb, ...Sb(bb).flatMap(ib)],
      ab = kb.flatMap(ib).map((bb => ({
        id: bb,
        label: `hudLayout:${bb}`,
        ...Vb.x[bb],
        parent: Hb[bb]
      }))),
      lb = Object.fromEntries(ab.map((bb => [bb.id, bb]))),
      Nb = "data-hud-el";

    function sb(bb, Lb, Qb, Yb) {
      const Vb = Qb(function(bb, Lb) {
          return "attack" !== bb || Lb ? lb[bb].label : "hudLayout:attackContext"
        }(bb, Lb)),
        Hb = Yb[bb];
      return Hb ? Qb("hudLayout:slotWithKey", {
        slot: Vb,
        key: Hb
      }) : Vb
    }

    function xb(bb, Lb, Qb, Yb) {
      return bb.map((bb => sb(bb, Lb, Qb, Yb))).join(", ")
    }
  },
  11093: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      g: () => Hb,
      j: () => Vb,
      l: () => Sb,
      n: () => wb,
      r: () => mb,
      s: () => Fb,
      w: () => Ab,
      z: () => fb
    });
    var Yb = Qb(3879);
    const Vb = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Hb = {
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

    function Sb(bb) {
      return bb ? ["X"] : ["P", "X"]
    }
    const rb = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: Yb.G,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function fb(bb, Lb, Qb) {
      const Yb = bb.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Yb) return rb;
      const Hb = {},
        Sb = {};
      for (const rb of Vb) {
        const bb = Yb.querySelector(`.TouchSlot${rb} > .TouchKey`);
        if (bb) {
          var fb, mb;
          Hb[rb] = bb.cloneNode(!0);
          const Lb = (null !== (fb = null === (mb = bb.querySelector(".TouchKeyLabel")) || void 0 === mb ? void 0 : mb.textContent) && void 0 !== fb ? fb : "").split(/\s+/).filter((bb => !/[\d\xd7]/.test(bb))).join(" ");
          Lb && (Sb[rb] = Lb)
        }
      }
      const Ab = Lb => {
          const Qb = bb.querySelector(`.InGameUi ${Lb}`);
          return null !== Qb && !Qb.classList.contains("Hidden")
        },
        Fb = [...bb.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((bb => bb.cloneNode(!0)));
      return {
        faces: Object.keys(Hb).length > 0 ? Hb : null,
        names: Sb,
        shop: Ab(".TouchInventoryKey.ShopKey"),
        bag: Ab(".TouchInventoryKey.BagKey"),
        sprint: Ab(".TouchSprintHit"),
        items: Fb.length > 0 ? Fb : null,
        rowIcons: Lb,
        pinnedIcons: Qb
      }
    }

    function mb(bb, Lb) {
      const {
        faces: Qb
      } = bb;
      return null === Qb || Vb.some((bb => Hb[bb] === Lb && void 0 !== Qb[bb]))
    }

    function Ab(bb, Lb) {
      const Qb = {};
      for (const Yb of [...Sb(Lb), "G"]) {
        const Lb = bb.names[Yb];
        Lb && (Qb[Hb[Yb]] = Lb)
      }
      return Qb
    }

    function Fb(bb, Lb) {
      const {
        faces: Qb
      } = bb;
      if (null === Qb) return [];
      const Yb = new Set(Object.keys(Qb).map((bb => Hb[bb])));
      return Sb(Lb).filter((bb => !Yb.has(Hb[bb])))
    }

    function wb(bb, Lb) {
      bb.replaceChildren(...[...Lb.childNodes].map((bb => bb.cloneNode(!0))))
    }
  },
  11089: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      g: () => Ab
    });
    var Yb = Qb(11082),
      Vb = Qb(11077),
      Hb = Qb(3879),
      Sb = Qb(3945);
    const rb = 2,
      fb = new Set(["effects"]),
      mb = (bb, Lb, Qb) => {
        const Yb = (0, Vb.p)(Lb).includes(bb) ? bb : (0, Vb.p)(bb).includes(Lb) ? Lb : null;
        if (null === Yb || "joystick" === Yb || "chat" === Yb) return !1;
        const rb = Yb === bb ? Lb : bb;
        if ("menu" === Yb) return (0, Sb.C)(rb, Qb.hudElements[rb]);
        if ("hotbar" !== Yb || !(0, Vb.u)(rb)) return !0;
        if ((0, Hb.O)(Qb.hudElements[rb]) || (0, Hb.O)(Qb.hudElements.inventory)) return !1;
        return !(Qb.hudLocked.includes(rb) || Qb.hudLocked.includes("inventory")) || (0, Hb.M)(Qb.hudElements.hotbar)
      };

    function Ab(bb, Lb, Qb, Ab) {
      const Fb = bb => (0, Vb.D)(bb).some((bb => (0, Hb.t)(Qb.hudElements, bb) || (0, Sb.z)(bb, Qb, Ab)));
      if (Fb(bb) || fb.has(bb)) return [];
      const wb = bb => {
          var Lb, Yb;
          return "shop" === bb && 1 !== (null !== (Lb = null === (Yb = Qb.hudElements.bag) || void 0 === Yb ? void 0 : Yb[2]) && void 0 !== Lb ? Lb : 1) || (0, Vb.D)(bb).some((bb => void 0 !== Qb.hudElements[bb]))
        },
        Xb = Vb.l.get(bb),
        Gb = Lb.filter((Lb => {
          let {
            id: Qb
          } = Lb;
          return Xb ? Xb.has(Qb) && !Fb(Qb) : Qb === bb
        })),
        Tb = new Set;
      for (const Vb of Lb) Vb.id === bb || null !== Xb && void 0 !== Xb && Xb.has(Vb.id) || Tb.has(Vb.id) || Fb(Vb.id) || fb.has(Vb.id) || Gb.some((bb => {
        let {
          id: Lb,
          box: Hb
        } = bb;
        return !mb(Lb, Vb.id, Qb) && (wb(Lb) || wb(Vb.id)) && (0, Yb.o)(Hb, Vb.box, rb)
      })) && Tb.add(Vb.id);
      return [...Tb]
    }
  },
  10871: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      c: () => Yb
    });
    const Yb = "controllerOpenKeyboard",
      Vb = "controllerKeyboardVisible"
  },
  10968: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => ib,
      g: () => sb,
      i: () => Nb,
      j: () => lb,
      n: () => xb,
      o: () => zb
    });
    var Yb = Qb(445),
      Vb = Qb(73),
      Hb = Qb(1804),
      Sb = Qb(1477),
      rb = Qb(30),
      fb = Qb(40),
      mb = Qb(10961);
    const Ab = "quickChatPhrases",
      Fb = "quickChatCustomPhrasesChanged",
      wb = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Xb = bb => {
        if ("string" !== typeof bb) return null;
        const Lb = bb.trim().slice(0, Yb.jd).trim();
        return "" === Lb || Lb.startsWith("/") ? null : Lb
      },
      Gb = bb => {
        const Lb = {};
        if (!Array.isArray(bb)) return Lb;
        for (const Qb of bb) {
          if (!Array.isArray(Qb)) continue;
          const bb = mb.f.find((bb => wb[bb] === Qb[0])),
            Yb = Xb(Qb[1]);
          void 0 !== bb && null !== Yb && (Lb[bb] = Yb)
        }
        return Lb
      };
    let Tb = Gb(fb.j.getItem(Ab));
    const kb = () => {
      Tb = Gb(fb.j.getItem(Ab))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (bb => {
      bb.key !== fb.j.userKeyToStorageKey(Ab) && null !== bb.key || (kb(), rb.i.YF(Fb, Tb))
    }));
    const ib = () => Tb,
      ab = bb => {
        Tb = bb;
        const Lb = (bb => mb.f.flatMap((Lb => {
          const Qb = bb[Lb];
          return void 0 === Qb ? [] : [
            [wb[Lb], Qb]
          ]
        })))(bb);
        0 === Lb.length ? fb.j.removeItem(Ab) : fb.j.setItem(Ab, Lb), rb.i.YF(Fb, bb)
      },
      lb = (bb, Lb, Qb) => {
        const Yb = Xb(Lb),
          Vb = {
            ...Tb
          };
        null === Yb || Yb === Qb ? delete Vb[bb] : Vb[bb] = Yb, Vb[bb] !== Tb[bb] && ab(Vb)
      },
      Nb = bb => {
        if (void 0 !== Tb[bb]) {
          const Lb = {
            ...Tb
          };
          delete Lb[bb], ab(Lb)
        }
      },
      sb = () => {
        Object.keys(Tb).length > 0 && ab({})
      },
      xb = () => (0, Hb.h)(Fb, Tb),
      zb = () => {
        const {
          t: bb
        } = (0, Sb.F)(), Lb = xb();
        return (0, Vb.useMemo)((() => mb.f.map((Qb => {
          var Yb;
          return null !== (Yb = Lb[Qb]) && void 0 !== Yb ? Yb : bb(Qb)
        }))), [bb, Lb])
      }
  },
  10961: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      f: () => Yb,
      g: () => Vb
    });
    const Yb = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Vb = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(bb) {
          return !(bb - this.lastSendMs < 2e3) && (this.lastSendMs = bb, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Hb = (bb, Lb, Qb) => {
        if (!bb.startsWith("/")) return [];
        const Yb = [];
        for (let Vb = Lb.length - 1; Vb >= 0 && Yb.length < Qb; Vb--) {
          const Qb = Lb[Vb].trim();
          Qb.startsWith(bb) && Qb !== bb && !Yb.includes(Qb) && Yb.push(Qb)
        }
        return Yb
      }
  },
  11067: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => fb
    });
    var Yb = Qb(23),
      Vb = Qb(1676),
      Hb = Qb(111);
    const Sb = {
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

    function rb() {
      return (0, Hb.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fb = new class {
      constructor(bb) {
        this.deps = bb, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(bb, Lb) {
        var Qb;
        if (!this.deps.enabled()) return;
        const Yb = Sb[bb],
          Vb = null !== Lb && void 0 !== Lb ? Lb : Yb.pattern;
        if (null === Vb) return void console.warn("No vibration pattern for", bb);
        const Hb = this.deps.now();
        Hb - this.lastAnyAt < 40 && Yb.priority < this.playingPriority || Hb - (null !== (Qb = this.lastAt.get(bb)) && void 0 !== Qb ? Qb : -1 / 0) < Yb.minGapMs || Hb < this.playingUntil && Yb.priority < this.playingPriority || (this.lastAt.set(bb, Hb), this.lastAnyAt = Hb, this.playingUntil = Hb + Vb.reduce(((bb, Lb) => bb + Lb), 0), this.playingPriority = Yb.priority, this.deps.vibrate(Vb))
      }
    }({
      vibrate: bb => {
        navigator.vibrate([...bb])
      },
      now: () => performance.now(),
      enabled: () => rb() && Yb.c.get("isTouchScreen") && Yb.c.get("clientEscMenuOptions").vibration && !(0, Vb.f)()
    })
  },
  11061: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      g: () => Sb,
      i: () => rb,
      j: () => fb
    });
    var Yb = Qb(30);
    const Vb = "touchSprintChanged";
    let Hb = !0;

    function Sb() {
      return Hb
    }

    function rb(bb) {
      bb !== Hb && (Hb = bb, Yb.i.YF(Vb, bb))
    }

    function fb(bb, Lb) {
      return null !== bb && null !== Lb && bb > Lb
    }
  },
  10957: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return !bb.hidden && (Lb || !bb.isRewardedAd)
    }

    function Vb(bb) {
      return "object" === typeof bb ? bb.option : bb
    }

    function Hb(bb, Lb) {
      var Qb;
      if ("dropdown" === (null === (Qb = bb.userInput) || void 0 === Qb ? void 0 : Qb.type) && "object" === typeof bb.userInput.dropdownOptions[0]) {
        for (const Qb of bb.userInput.dropdownOptions)
          if (Vb(Qb) === Lb) return "object" === typeof Qb ? Qb.cost : bb.cost;
        console.error("Didn't find matching option for dropdown item. Item:", bb, "input:", Lb)
      }
      return bb.cost
    }

    function Sb(bb, Lb, Qb) {
      var Yb;
      const Vb = null !== (Yb = Qb.excludedPlayers) && void 0 !== Yb ? Yb : [Lb];
      return bb.filter((bb => !Vb.includes(bb)))
    }
    Qb.d(Lb, {
      d: () => Hb,
      e: () => Vb,
      f: () => Sb,
      j: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);